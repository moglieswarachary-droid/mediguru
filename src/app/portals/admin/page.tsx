'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Activity,
  Building2,
  Users,
  Shield,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileCheck,
  Search,
  Sliders,
} from 'lucide-react';
import { runFacilityIngestionBatch, DuplicateMatchResult } from '@/lib/hfr-sync-engine';
import { HealthcareFacility } from '@/types';

export default function AdminPortal() {
  const { facilities, setFacilities, addAuditLog, currentSession, t } = useApp();

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncReport, setSyncReport] = useState<string | null>(null);

  // Duplicate Review Queue State
  const [reviewQueue, setReviewQueue] = useState<
    { record: Partial<HealthcareFacility>; match: DuplicateMatchResult }[]
  >([
    {
      record: {
        name: 'AIIMS Ansari Nagar OPD Extension Clinic',
        state: 'Delhi',
        district: 'South Delhi',
        pincode: '110029',
        latitude: 28.5674,
        longitude: 77.2105,
        facilityType: 'AIIMS',
      },
      match: {
        isDuplicate: true,
        confidenceScorePercent: 88,
        matchReason: 'Proximity within 120m and high name token overlap with existing AIIMS New Delhi',
        existingFacilityId: 'fac-aiims-delhi',
        existingFacilityName: 'All India Institute of Medical Sciences (AIIMS)',
      },
    },
  ]);

  const handleTriggerHfrSync = () => {
    setIsSyncing(true);

    setTimeout(() => {
      // Simulate raw batch incoming records from National ABDM Health Facility Registry
      const incomingRaw: Partial<HealthcareFacility>[] = [
        {
          name: 'NIMS University Hospital Branch',
          state: 'Telangana',
          district: 'Hyderabad',
          pincode: '500082',
          latitude: 17.4245,
          longitude: 78.4531,
          facilityType: 'STATE_GOVT_HOSPITAL',
        },
        {
          name: 'Central Railway Divisional Hospital, Kalyan',
          state: 'Maharashtra',
          district: 'Thane',
          pincode: '421301',
          latitude: 19.2437,
          longitude: 73.1355,
          facilityType: 'CENTRAL_GOVT_HOSPITAL',
          hfrId: 'IN-MH-RLY-994',
        },
      ];

      const { batchReport, newValidRecords, reviewQueue: newDuplicates } = runFacilityIngestionBatch(
        'ABDM_HFR_OFFICIAL',
        incomingRaw,
        facilities
      );

      if (newValidRecords.length > 0) {
        setFacilities((prev) => [...prev, ...newValidRecords]);
      }
      setReviewQueue((prev) => [...prev, ...newDuplicates]);
      setSyncReport(batchReport.logSummary);
      setIsSyncing(false);

      addAuditLog({
        userId: currentSession.id,
        userName: currentSession.name,
        userRole: 'HEALTH_ADMINISTRATOR',
        action: 'VIEW_RECORD',
        resourceType: 'HFR_SYNC',
        resourceId: batchReport.id,
        details: batchReport.logSummary,
        ipAddress: '127.0.0.1',
      });
    }, 1200);
  };

  const handleResolveDuplicate = (index: number, action: 'MERGE' | 'DISCARD' | 'KEEP_SEPARATE') => {
    const item = reviewQueue[index];
    if (action === 'KEEP_SEPARATE') {
      const newFac: HealthcareFacility = {
        id: `fac-rev-${Date.now()}`,
        name: item.record.name || 'Verified Branch Facility',
        hfrId: `IN-REV-${Math.floor(100000 + Math.random() * 900000)}`,
        facilityType: item.record.facilityType || 'DISTRICT_HOSPITAL',
        ownership: 'GOVERNMENT',
        verificationStatus: 'OFFICIAL_HFR_VERIFIED',
        verificationSource: 'Admin Reviewed Official Ingestion',
        lastVerifiedDate: new Date().toISOString().split('T')[0],
        country: 'India',
        state: item.record.state || 'Delhi',
        district: item.record.district || 'Central',
        subDistrictCity: item.record.district || 'City',
        locality: 'Main Branch',
        pincode: item.record.pincode || '110001',
        address: `${item.record.name}, ${item.record.state}`,
        latitude: item.record.latitude || 28.5,
        longitude: item.record.longitude || 77.2,
        phone: '+91-11-2338-0000',
        emergencyHelpline: '108',
        email: 'info@facility.gov.in',
        emergencyAvailable24x7: true,
        totalBeds: 120,
        availableBeds: 28,
        icuBedsTotal: 15,
        icuBedsAvailable: 3,
        oxygenSupportedBeds: 60,
        ventilatorsAvailable: 4,
        ambulanceAvailable: true,
        bloodBankAvailable: true,
        pharmacy24x7: true,
        diagnosticServices: ['X-Ray', 'Pathology Lab', 'ECG'],
        specialties: ['General Medicine', 'Trauma'],
        departments: ['Emergency', 'OPD'],
        empanelledSchemes: ['AB-PMJAY'],
        cashlessInsurancePartners: ['Star Health'],
        operatingHours: '24x7',
        rating: 4.6,
      };
      setFacilities((prev) => [...prev, newFac]);
    }
    setReviewQueue((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-100 border border-primary-200 flex items-center justify-center text-primary-800">
              <Activity className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  National Health Registry & HFR Synchronization Console
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  ABDM NHA DIVISION
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Admin: <strong>Dr. Sandeep Aggarwal</strong> (Director - ABDM Healthcare Registries)
              </p>
            </div>
          </div>

          <button
            disabled={isSyncing}
            onClick={handleTriggerHfrSync}
            className="px-5 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-colors shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Ingesting from ABDM HFR Registry...' : 'Trigger ABDM HFR Sync'}</span>
          </button>
        </div>

        {/* Sync Status Banner */}
        {syncReport && (
          <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-2xl text-xs text-emerald-950 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <p className="font-medium">{syncReport}</p>
          </div>
        )}

        {/* State Analytics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-primary-600" /> Total Ingested Facilities
            </span>
            <p className="text-2xl font-bold text-slate-900">{facilities.length} Centers</p>
            <span className="text-[11px] text-emerald-600 font-semibold">100% ABDM / State Verified</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-600" /> Active Patients Registered
            </span>
            <p className="text-2xl font-bold text-emerald-600">14.8 Lakhs</p>
            <span className="text-[11px] text-slate-500 font-semibold">Unique Human-Readable IDs</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-blue-600" /> PM-JAY Empanelled
            </span>
            <p className="text-2xl font-bold text-blue-600">27,840 Hospitals</p>
            <span className="text-[11px] text-slate-500 font-semibold">Universal Senior Coverage</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" /> Duplicate Review Queue
            </span>
            <p className="text-2xl font-bold text-amber-600">{reviewQueue.length} Flagged</p>
            <span className="text-[11px] text-amber-700 font-semibold">Awaiting Human Confirmation</span>
          </div>
        </div>

        {/* Duplicate Hospital Resolution Queue */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                Fuzzy Duplicate Facility Detection & Resolution Queue
              </h3>
              <p className="text-xs text-slate-500">
                Prevents duplicate entries in national registry using Levenshtein token similarity and coordinate proximity algorithms.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              {reviewQueue.length} Candidates Pending Review
            </span>
          </div>

          {reviewQueue.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="font-bold text-slate-700">All duplicate facility records have been resolved.</p>
              <p>The registry is clean and in full sync with the ABDM Health Facility Registry.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviewQueue.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-amber-800 bg-amber-200 px-2 py-0.5 rounded">
                        Confidence Score: {item.match.confidenceScorePercent}% Overlap
                      </span>
                      <h4 className="font-bold text-sm text-slate-900 mt-1">
                        Candidate: {item.record.name}
                      </h4>
                      <p className="text-slate-600 text-[11px]">
                        Location: {item.record.district}, {item.record.state} - {item.record.pincode}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                      Existing Match: <strong>{item.match.existingFacilityName}</strong>
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-amber-200 text-amber-950 font-medium text-[11px]">
                    Match Reason: {item.match.matchReason}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-amber-200">
                    <button
                      onClick={() => handleResolveDuplicate(idx, 'KEEP_SEPARATE')}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                    >
                      ✓ Approve as Valid Distinct Facility
                    </button>
                    <button
                      onClick={() => handleResolveDuplicate(idx, 'MERGE')}
                      className="px-3.5 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs"
                    >
                      Merge into Existing Facility
                    </button>
                    <button
                      onClick={() => handleResolveDuplicate(idx, 'DISCARD')}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs"
                    >
                      Discard Duplicate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
