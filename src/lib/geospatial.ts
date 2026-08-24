import { HealthcareFacility, Ambulance, TollPlaza } from '@/types';

/**
 * Calculates Great-Circle Distance (Haversine formula) in kilometers between two coordinates
 */
export function calculateHaversineDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10; // Round to 1 decimal place
}

/**
 * Estimates road travel time in minutes based on distance and emergency speed
 */
export function estimateEmergencyTravelTimeMin(distanceKm: number, isHighway = false): number {
  const averageSpeedKmph = isHighway ? 65 : 35; // km/h
  const timeHours = distanceKm / averageSpeedKmph;
  return Math.max(3, Math.round(timeHours * 60)); // Minimum 3 mins
}

/**
 * Finds nearest facilities sorted by distance, with optional filters
 */
export function findNearestFacilities(
  userLat: number,
  userLon: number,
  facilities: HealthcareFacility[],
  options?: {
    emergencyOnly?: boolean;
    requireIcu?: boolean;
    requireOxygen?: boolean;
    requireBloodBank?: boolean;
    requirePmjay?: boolean;
    maxDistanceKm?: number;
    specialty?: string;
  }
): (HealthcareFacility & { distanceKm: number; estimatedTravelTimeMin: number })[] {
  return facilities
    .map((fac) => {
      const distanceKm = calculateHaversineDistanceKm(userLat, userLon, fac.latitude, fac.longitude);
      const isHighway = distanceKm > 15;
      const estimatedTravelTimeMin = estimateEmergencyTravelTimeMin(distanceKm, isHighway);
      return {
        ...fac,
        distanceKm,
        estimatedTravelTimeMin,
      };
    })
    .filter((fac) => {
      if (options?.maxDistanceKm && fac.distanceKm > options.maxDistanceKm) return false;
      if (options?.emergencyOnly && !fac.emergencyAvailable24x7) return false;
      if (options?.requireIcu && fac.icuBedsAvailable <= 0) return false;
      if (options?.requireOxygen && fac.oxygenSupportedBeds <= 0) return false;
      if (options?.requireBloodBank && !fac.bloodBankAvailable) return false;
      if (options?.requirePmjay && !fac.empanelledSchemes.some((s) => s.includes('PMJAY') || s.includes('PM-JAY')))
        return false;
      if (
        options?.specialty &&
        !fac.specialties.some((s) => s.toLowerCase().includes(options.specialty!.toLowerCase()))
      )
        return false;
      return true;
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

/**
 * Finds nearest available ambulance for emergency dispatch
 */
export function findNearestAmbulance(
  incidentLat: number,
  incidentLon: number,
  ambulances: Ambulance[],
  requireAls = false
): (Ambulance & { distanceKm: number; etaMin: number }) | null {
  const candidates = ambulances
    .filter((amb) => amb.status === 'AVAILABLE')
    .filter((amb) => (requireAls ? amb.ambulanceType === 'ALS' : true))
    .map((amb) => {
      const distanceKm = calculateHaversineDistanceKm(
        incidentLat,
        incidentLon,
        amb.currentLatitude,
        amb.currentLongitude
      );
      const etaMin = estimateEmergencyTravelTimeMin(distanceKm, true);
      return { ...amb, distanceKm, etaMin };
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);

  return candidates.length > 0 ? candidates[0] : null;
}

/**
 * Checks if a coordinate is within a smart accident monitoring zone of a toll plaza
 */
export function isCoordinateWithinTollZone(
  lat: number,
  lon: number,
  tollPlazas: TollPlaza[]
): { inZone: boolean; tollPlaza?: TollPlaza; distanceKm?: number } {
  for (const toll of tollPlazas) {
    const distanceKm = calculateHaversineDistanceKm(lat, lon, toll.latitude, toll.longitude);
    if (distanceKm <= toll.smartMonitoringZoneRadiusKm) {
      return { inZone: true, tollPlaza: toll, distanceKm };
    }
  }
  return { inZone: false };
}

/**
 * PostGIS Query Templates for Production PostgreSQL database
 */
export const POSTGIS_QUERIES = {
  findNearestHospitals: `
    SELECT id, name, facility_type, ownership, latitude, longitude, 
           emergency_available_24x7, available_beds, icu_beds_available,
           ST_Distance(location_geom, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography) / 1000 AS distance_km
    FROM healthcare_facilities
    WHERE ST_DWithin(location_geom, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography, $3 * 1000)
      AND ($4::boolean IS NULL OR emergency_available_24x7 = $4)
      AND ($5::boolean IS NULL OR icu_beds_available > 0)
    ORDER BY distance_km ASC
    LIMIT 20;
  `,
  findNearestAmbulance: `
    SELECT id, vehicle_number, ambulance_type, driver_phone, current_latitude, current_longitude,
           ST_Distance(location_geom, ST_SetSRID(ST_MakePoint($1, $2), 4326)::geography) / 1000 AS distance_km
    FROM ambulances
    WHERE status = 'AVAILABLE'
    ORDER BY distance_km ASC
    LIMIT 1;
  `,
};
