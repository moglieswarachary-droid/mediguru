export type UserRole = 
  | 'PATIENT'
  | 'GOVT_HOSPITAL_ADMIN'
  | 'PRIVATE_HOSPITAL_ADMIN'
  | 'DOCTOR'
  | 'NURSE_STAFF'
  | 'AMBULANCE_OPERATOR'
  | 'INSURANCE_PROVIDER'
  | 'HEALTH_ADMINISTRATOR'
  | 'SUPER_ADMIN';

export type FacilityType = 
  | 'AIIMS'
  | 'CENTRAL_GOVT_HOSPITAL'
  | 'STATE_GOVT_HOSPITAL'
  | 'DISTRICT_HOSPITAL'
  | 'PRIMARY_HEALTH_CENTRE'
  | 'COMMUNITY_HEALTH_CENTRE'
  | 'PRIVATE_SUPER_SPECIALTY'
  | 'PRIVATE_MULTI_SPECIALTY'
  | 'PRIVATE_CLINIC'
  | 'DIAGNOSTIC_CENTRE';

export type VerificationStatus = 
  | 'OFFICIAL_HFR_VERIFIED'
  | 'STATE_HEALTH_VERIFIED'
  | 'PENDING_VERIFICATION'
  | 'REJECTED';

export interface HealthcareFacility {
  id: string;
  hfrId?: string; // ABDM Health Facility Registry ID
  name: string;
  facilityType: FacilityType;
  ownership: 'GOVERNMENT' | 'PRIVATE' | 'TRUST_NGO';
  verificationStatus: VerificationStatus;
  verificationSource: string;
  lastVerifiedDate: string;
  isDemo?: boolean;

  // Geographic Hierarchy
  country: 'India';
  state: string;
  district: string;
  subDistrictCity: string;
  locality: string;
  pincode: string;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  emergencyHelpline: string;
  email: string;
  website?: string;

  // Clinical & Emergency Services
  emergencyAvailable24x7: boolean;
  totalBeds: number;
  availableBeds: number;
  icuBedsTotal: number;
  icuBedsAvailable: number;
  oxygenSupportedBeds: number;
  ventilatorsAvailable: number;
  ambulanceAvailable: boolean;
  bloodBankAvailable: boolean;
  bloodGroupAvailability?: Record<string, number>; // e.g. { "O+": 12, "A+": 8, "B+": 15, "AB+": 4, "O-": 3 }
  pharmacy24x7: boolean;
  diagnosticServices: string[]; // ['MRI 3T', 'CT Scan 128 Slice', 'Ultrasound', 'Pathology Lab', 'Cath Lab']
  specialties: string[]; // ['Cardiology', 'Trauma & Emergency', 'Neurology', 'Pediatrics', 'Oncology', 'Orthopedics', 'Nephrology']
  departments: string[];

  // Health Scheme Empanelment
  empanelledSchemes: string[]; // ['AB-PMJAY', 'CGHS', 'ECHS', 'Aarogyasri (AP/TS)', 'CMCHIS (TN)', 'Karunya (KL)', 'Swasthya Sathi (WB)']
  cashlessInsurancePartners: string[]; // ['Star Health', 'HDFC ERGO', 'ICICI Lombard', 'Care Health', 'Niva Bupa']

  operatingHours: string;
  rating: number;
  distanceKm?: number;
  estimatedTravelTimeMin?: number;
}

export interface Patient {
  id: string;
  patientIdentifier: string; // e.g. "KEC-AX7Q-000184-517425"
  abhaId?: string; // e.g. "14-digit ABHA ID"
  abhaAddress?: string; // e.g. "rahul.sharma@abdm"
  fullName: string;
  dateOfBirth: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  phone: string;
  email?: string;
  
  // Geographic Location
  state: string;
  district: string;
  city: string;
  locality: string;
  pincode: string;
  address: string;

  // Emergency & Clinical Profile
  emergencyContacts: {
    name: string;
    relationship: string;
    phone: string;
  }[];
  allergies: {
    allergen: string;
    severity: 'MILD' | 'MODERATE' | 'SEVERE';
    reaction: string;
    diagnosedDate: string;
  }[];
  chronicConditions: {
    condition: string;
    icd10Code?: string;
    diagnosedYear: number;
    status: 'ACTIVE' | 'MANAGED' | 'RESOLVED';
  }[];
  currentMedications: {
    name: string;
    dosage: string;
    frequency: string;
    prescribedBy: string;
    startDate: string;
  }[];

  // Insurance & Schemes
  pmjayBeneficiaryId?: string;
  pmjayEligible: boolean;
  stateSchemeDetails?: {
    schemeName: string;
    cardId: string;
    validUpto: string;
  };
  privateInsurance?: {
    providerName: string;
    policyNumber: string;
    sumInsured: number;
    validUpto: string;
    tpaName: string;
  };

  createdAt: string;
  updatedAt: string;
}

export interface ClinicalEncounter {
  id: string;
  encounterNumber: string;
  patientId: string;
  patientName: string;
  patientIdentifier: string;
  hospitalId: string;
  hospitalName: string;
  department: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorRmpNumber: string;
  visitDate: string;
  encounterType: 'OPD' | 'IPD' | 'EMERGENCY' | 'TELECONSULT';
  
  reasonForVisit: string;
  symptoms: string[];
  vitals: {
    bloodPressure: string; // e.g. "120/80 mmHg"
    pulseRate: number; // bpm
    respiratoryRate: number;
    temperatureF: number;
    spO2Percent: number;
    weightKg: number;
    heightCm: number;
    bmi: number;
    recordedAt: string;
  };
  
  clinicalObservations: string;
  provisionalDiagnosis: string;
  icd10Code?: string;
  investigationsOrdered: string[];
  
  prescriptions: {
    medicationName: string;
    dosage: string;
    frequency: string; // e.g. "1-0-1 after food"
    durationDays: number;
    instructions: string;
  }[];
  
  proceduresDone?: string[];
  admissionDetails?: {
    wardNumber: string;
    bedNumber: string;
    admittedAt: string;
    dischargedAt?: string;
    dischargeSummary?: string;
  };
  
  referralDetails?: {
    referredToFacility: string;
    reasonForReferral: string;
  };
  
  attachments?: {
    id: string;
    fileName: string;
    fileType: string;
    fileSizeMb: number;
    uploadUrl: string;
    documentType: 'LAB_REPORT' | 'IMAGING' | 'DISCHARGE_SUMMARY' | 'PRESCRIPTION';
    extractedOcrData?: string;
    ocrConfirmed: boolean;
  }[];

  status: 'COMPLETED' | 'IN_PROGRESS' | 'CANCELLED';
  createdAt: string;
}

export interface Ambulance {
  id: string;
  vehicleNumber: string;
  ambulanceType: 'BLS' | 'ALS' | 'PATIENT_TRANSPORT' | 'NEONATAL'; // Basic Life Support, Advanced Life Support
  provider: 'GOVT_108' | 'HOSPITAL_OWNED' | 'PRIVATE_SERVICE';
  hospitalAffiliationId?: string;
  hospitalAffiliationName?: string;
  driverName: string;
  driverPhone: string;
  paramedicName: string;
  equipment: string[]; // ['Defibrillator', 'Ventilator', 'Oxygen Cylinder', 'ECG Monitor', 'Spine Board']
  currentLatitude: number;
  currentLongitude: number;
  status: 'AVAILABLE' | 'DISPATCHED' | 'EN_ROUTE_TO_PATIENT' | 'EN_ROUTE_TO_HOSPITAL' | 'OFF_DUTY';
  activeEmergencyId?: string;
  currentLocationName: string;
}

export interface EmergencyEvent {
  id: string;
  incidentNumber: string;
  callerName: string;
  callerPhone: string;
  emergencyType: 'ROAD_ACCIDENT' | 'CARDIAC_STROKE' | 'TRAUMA' | 'MATERNAL_EMERGENCY' | 'FIRE_BURN' | 'RESPIRATORY';
  severity: 'CRITICAL_GOLDEN_HOUR' | 'HIGH' | 'MEDIUM';
  latitude: number;
  longitude: number;
  locationAddress: string;
  landmark?: string;
  roadSegmentId?: string;
  tollPlazaId?: string;
  
  status: 'REPORTED' | 'DISPATCHED' | 'PATIENT_PICKED' | 'ADMITTED_TO_HOSPITAL' | 'RESOLVED' | 'FALSE_ALARM';
  assignedAmbulanceId?: string;
  assignedAmbulanceNumber?: string;
  assignedHospitalId?: string;
  assignedHospitalName?: string;
  
  patientCount: number;
  criticalNotes?: string;
  reportedAt: string;
  etaAmbulanceMin?: number;
  goldenHourRemainingMin?: number;
  timeline: {
    time: string;
    event: string;
    actor: string;
  }[];
}

export interface RoadSegment {
  id: string;
  highwayCode: string; // e.g. "NH-44", "NH-48", "Yamuna Expressway"
  name: string;
  state: string;
  startPoint: string;
  endPoint: string;
  totalLengthKm: number;
  highRiskZonesCount: number;
  smartSensorsActive: boolean;
  tollPlazas: TollPlaza[];
}

export interface TollPlaza {
  id: string;
  name: string;
  highwayCode: string;
  state: string;
  district: string;
  latitude: number;
  longitude: number;
  pincode: string;
  emergencyResponseBoothAvailable: boolean;
  nearestTraumaCenterId: string;
  nearestTraumaCenterName: string;
  nearestTraumaDistanceKm: number;
  smartMonitoringZoneRadiusKm: number;
}

export interface ConsentRecord {
  id: string;
  patientId: string;
  requesterType: 'DOCTOR' | 'HOSPITAL' | 'INSURANCE' | 'RESEARCH';
  requesterId: string;
  requesterName: string;
  facilityName: string;
  purpose: 'TREATMENT' | 'EMERGENCY_CARE' | 'INSURANCE_CLAIM' | 'SECOND_OPINION';
  dataScope: ('DIAGNOSIS' | 'PRESCRIPTIONS' | 'LAB_REPORTS' | 'ALLERGIES' | 'ADMISSION_HISTORY')[];
  durationHours: number;
  grantedAt: string;
  expiresAt: string;
  status: 'ACTIVE' | 'REVOKED' | 'EXPIRED';
  isBreakGlassEmergency?: boolean;
  breakGlassJustification?: string;
}

export interface HealthScheme {
  id: string;
  schemeCode: string; // e.g. "AB_PMJAY", "AAROGYASRI_AP", "CMCHIS_TN", "CGHS"
  name: string;
  officialPortalUrl: string;
  governingBody: string;
  coverageLimitInr: number;
  eligibilityCriteriaSummary: string;
  documentRequired: string[];
  beneficiaryVerificationUrl?: string;
  isNationalScheme: boolean;
  applicableStates: string[];
}

export interface InsuranceClaim {
  id: string;
  claimNumber: string;
  patientId: string;
  patientName: string;
  patientIdentifier: string;
  policyNumber: string;
  insuranceProvider: string;
  tpaName: string;
  hospitalId: string;
  hospitalName: string;
  admissionDate: string;
  expectedDischargeDate: string;
  provisionalDiagnosis: string;
  estimatedCostInr: number;
  approvedAmountInr?: number;
  claimType: 'CASHLESS_PREAUTH' | 'REIMBURSEMENT';
  status: 'SUBMITTED' | 'UNDER_TPA_REVIEW' | 'QUERY_RAISED' | 'APPROVED' | 'SETTLED' | 'REJECTED';
  queries?: string[];
  documents: {
    name: string;
    url: string;
    type: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: 'VIEW_RECORD' | 'MODIFY_RECORD' | 'BREAK_GLASS_ACCESS' | 'GENERATE_PRESCRIPTION' | 'DISPATCH_EMERGENCY' | 'EXPORT_DATA' | 'REVOKE_CONSENT';
  resourceType: 'PATIENT_RECORD' | 'EMERGENCY_INCIDENT' | 'HOSPITAL_DATA' | 'INSURANCE_PREAUTH' | 'HFR_SYNC';
  resourceId: string;
  details: string;
  ipAddress: string;
}

export interface HFRSyncBatch {
  id: string;
  syncSource: 'ABDM_HFR_OFFICIAL' | 'STATE_HEALTH_PORTAL' | 'MANUAL_AUTHORIZED_IMPORT';
  startedAt: string;
  completedAt: string;
  totalFetched: number;
  importedSuccessfully: number;
  updatedRecords: number;
  duplicatesFlaggedForReview: number;
  validationErrorsCount: number;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'FAILED';
  logSummary: string;
}
