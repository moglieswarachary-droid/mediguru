import { HealthcareFacility, HFRSyncBatch } from '@/types';
import { calculateHaversineDistanceKm } from './geospatial';

export interface DuplicateMatchResult {
  isDuplicate: boolean;
  confidenceScorePercent: number; // 0 to 100
  matchReason: string;
  existingFacilityId: string;
  existingFacilityName: string;
}

/**
 * Calculates string similarity using Dice's bigram coefficient
 */
export function calculateStringSimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase().replace(/[^a-z0-9]/g, '');
  const s2 = str2.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (s1 === s2) return 1.0;
  if (s1.length < 2 || s2.length < 2) return 0.0;

  const bigrams1 = new Map<string, number>();
  for (let i = 0; i < s1.length - 1; i++) {
    const bigram = s1.substring(i, i + 2);
    bigrams1.set(bigram, (bigrams1.get(bigram) || 0) + 1);
  }

  let intersection = 0;
  for (let i = 0; i < s2.length - 1; i++) {
    const bigram = s2.substring(i, i + 2);
    const count = bigrams1.get(bigram) || 0;
    if (count > 0) {
      bigrams1.set(bigram, count - 1);
      intersection++;
    }
  }

  return (2.0 * intersection) / (s1.length - 1 + (s2.length - 1));
}

/**
 * Evaluates whether an incoming facility is a duplicate of an existing record
 */
export function detectFacilityDuplicate(
  incoming: Partial<HealthcareFacility>,
  existingFacilities: HealthcareFacility[]
): DuplicateMatchResult {
  for (const existing of existingFacilities) {
    // 1. Exact match on official ABDM HFR Registry ID
    if (incoming.hfrId && existing.hfrId && incoming.hfrId.toUpperCase() === existing.hfrId.toUpperCase()) {
      return {
        isDuplicate: true,
        confidenceScorePercent: 100,
        matchReason: `Exact ABDM HFR Registry ID match (${existing.hfrId})`,
        existingFacilityId: existing.id,
        existingFacilityName: existing.name,
      };
    }

    // 2. Name similarity + Pincode match
    if (incoming.name && incoming.pincode && existing.pincode === incoming.pincode) {
      const nameSim = calculateStringSimilarity(incoming.name, existing.name);
      if (nameSim >= 0.85) {
        return {
          isDuplicate: true,
          confidenceScorePercent: Math.round(nameSim * 100),
          matchReason: `High name similarity (${Math.round(nameSim * 100)}%) in same pincode ${existing.pincode}`,
          existingFacilityId: existing.id,
          existingFacilityName: existing.name,
        };
      }
    }

    // 3. Geographic proximity (< 0.3 km) + high name similarity (> 0.7)
    if (
      incoming.latitude &&
      incoming.longitude &&
      incoming.name &&
      existing.latitude &&
      existing.longitude
    ) {
      const distanceKm = calculateHaversineDistanceKm(
        incoming.latitude,
        incoming.longitude,
        existing.latitude,
        existing.longitude
      );
      if (distanceKm < 0.35) {
        const nameSim = calculateStringSimilarity(incoming.name, existing.name);
        if (nameSim >= 0.7) {
          return {
            isDuplicate: true,
            confidenceScorePercent: Math.round((nameSim * 0.7 + (1 - distanceKm / 0.35) * 0.3) * 100),
            matchReason: `Proximity within ${Math.round(distanceKm * 1000)}m and similar facility name`,
            existingFacilityId: existing.id,
            existingFacilityName: existing.name,
          };
        }
      }
    }
  }

  return {
    isDuplicate: false,
    confidenceScorePercent: 0,
    matchReason: 'No match found',
    existingFacilityId: '',
    existingFacilityName: '',
  };
}

/**
 * Simulates a batch ingestion run from an official ABDM/State registry
 */
export function runFacilityIngestionBatch(
  source: 'ABDM_HFR_OFFICIAL' | 'STATE_HEALTH_PORTAL' | 'MANUAL_AUTHORIZED_IMPORT',
  incomingRecords: Partial<HealthcareFacility>[],
  existingFacilities: HealthcareFacility[]
): {
  batchReport: HFRSyncBatch;
  newValidRecords: HealthcareFacility[];
  reviewQueue: { record: Partial<HealthcareFacility>; match: DuplicateMatchResult }[];
} {
  let imported = 0;
  let updated = 0;
  let validationErrors = 0;
  const newValidRecords: HealthcareFacility[] = [];
  const reviewQueue: { record: Partial<HealthcareFacility>; match: DuplicateMatchResult }[] = [];

  for (const raw of incomingRecords) {
    // Basic validation
    if (!raw.name || !raw.state || !raw.pincode || !raw.latitude || !raw.longitude) {
      validationErrors++;
      continue;
    }

    const match = detectFacilityDuplicate(raw, existingFacilities);
    if (match.isDuplicate) {
      if (match.confidenceScorePercent === 100) {
        // Direct update
        updated++;
      } else {
        // Send to admin review queue for human confirmation
        reviewQueue.push({ record: raw, match });
      }
    } else {
      imported++;
      const facility: HealthcareFacility = {
        id: `fac-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        name: raw.name,
        hfrId: raw.hfrId || `IN-HFR-${Math.floor(100000 + Math.random() * 900000)}`,
        facilityType: raw.facilityType || 'STATE_GOVT_HOSPITAL',
        ownership: raw.ownership || 'GOVERNMENT',
        verificationStatus: source === 'ABDM_HFR_OFFICIAL' ? 'OFFICIAL_HFR_VERIFIED' : 'STATE_HEALTH_VERIFIED',
        verificationSource: source === 'ABDM_HFR_OFFICIAL' ? 'National Health Authority ABDM Registry' : 'State Health Department Portal',
        lastVerifiedDate: new Date().toISOString().split('T')[0],
        country: 'India',
        state: raw.state,
        district: raw.district || 'District HQ',
        subDistrictCity: raw.subDistrictCity || raw.district || 'City',
        locality: raw.locality || 'Central',
        pincode: raw.pincode,
        address: raw.address || `${raw.locality || ''}, ${raw.district || ''}, ${raw.state} - ${raw.pincode}`,
        latitude: raw.latitude,
        longitude: raw.longitude,
        phone: raw.phone || '+91-11-2338-0000',
        emergencyHelpline: raw.emergencyHelpline || '108',
        email: raw.email || 'info@facility.gov.in',
        emergencyAvailable24x7: raw.emergencyAvailable24x7 ?? true,
        totalBeds: raw.totalBeds || 150,
        availableBeds: raw.availableBeds || 32,
        icuBedsTotal: raw.icuBedsTotal || 20,
        icuBedsAvailable: raw.icuBedsAvailable || 4,
        oxygenSupportedBeds: raw.oxygenSupportedBeds || 80,
        ventilatorsAvailable: raw.ventilatorsAvailable || 6,
        ambulanceAvailable: raw.ambulanceAvailable ?? true,
        bloodBankAvailable: raw.bloodBankAvailable ?? true,
        pharmacy24x7: raw.pharmacy24x7 ?? true,
        diagnosticServices: raw.diagnosticServices || ['X-Ray', 'Pathology Lab', 'Ultrasound', 'ECG'],
        specialties: raw.specialties || ['General Medicine', 'Trauma & Emergency', 'Pediatrics'],
        departments: raw.departments || ['General Medicine', 'Emergency', 'OPD'],
        empanelledSchemes: raw.empanelledSchemes || ['AB-PMJAY'],
        cashlessInsurancePartners: raw.cashlessInsurancePartners || ['Star Health', 'HDFC ERGO', 'ICICI Lombard'],
        operatingHours: '24x7 Emergency / OPD 8:00 AM - 2:00 PM',
        rating: 4.5,
      };
      newValidRecords.push(facility);
    }
  }

  const batchReport: HFRSyncBatch = {
    id: `sync-${Date.now()}`,
    syncSource: source,
    startedAt: new Date(Date.now() - 45000).toISOString(),
    completedAt: new Date().toISOString(),
    totalFetched: incomingRecords.length,
    importedSuccessfully: imported,
    updatedRecords: updated,
    duplicatesFlaggedForReview: reviewQueue.length,
    validationErrorsCount: validationErrors,
    status: 'COMPLETED',
    logSummary: `Sync completed from ${source}: ${imported} imported, ${updated} updated, ${reviewQueue.length} flagged for duplicate resolution, ${validationErrors} schema validation errors.`,
  };

  return { batchReport, newValidRecords, reviewQueue };
}
