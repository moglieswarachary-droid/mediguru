import { UserRole } from '@/types';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  facilityId?: string;
  facilityName?: string;
  doctorRmpNumber?: string;
  patientId?: string;
  patientIdentifier?: string;
  token: string;
  expiresAt: number;
}

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  PATIENT: [
    'view_own_ehr',
    'manage_consents',
    'view_digital_card',
    'book_appointments',
    'request_emergency_sos',
    'upload_medical_documents',
    'view_insurance_claims',
  ],
  GOVT_HOSPITAL_ADMIN: [
    'manage_facility_beds',
    'manage_icu_capacity',
    'manage_blood_bank',
    'manage_doctor_roster',
    'view_facility_encounters',
    'manage_pmjay_desk',
    'view_facility_emergency_queue',
  ],
  PRIVATE_HOSPITAL_ADMIN: [
    'manage_facility_beds',
    'manage_specialties',
    'manage_insurance_empanelment',
    'submit_cashless_preauth',
    'manage_doctor_roster',
    'view_facility_encounters',
  ],
  DOCTOR: [
    'create_clinical_encounter',
    'sign_eprescriptions',
    'view_assigned_patient_ehr',
    'order_investigations',
    'break_glass_emergency_access',
    'telemedicine_consultation',
  ],
  NURSE_STAFF: [
    'record_vitals',
    'triage_patient',
    'update_bed_occupancy',
    'administer_prescribed_medication',
  ],
  AMBULANCE_OPERATOR: [
    'receive_emergency_dispatch',
    'update_gps_telemetry',
    'transmit_in_transit_vitals',
    'view_trauma_center_capacity',
  ],
  INSURANCE_PROVIDER: [
    'view_preauth_requests',
    'approve_cashless_claims',
    'raise_claim_queries',
    'view_hospital_empanelment',
  ],
  HEALTH_ADMINISTRATOR: [
    'view_state_district_analytics',
    'manage_hfr_sync',
    'review_duplicate_facilities',
    'audit_national_health_metrics',
  ],
  SUPER_ADMIN: [
    'manage_all_roles',
    'view_full_audit_trails',
    'system_health_telemetry',
    'manage_hfr_sync',
    'full_administrative_access',
  ],
};

export const DEMO_USERS: Record<UserRole, Omit<UserSession, 'token' | 'expiresAt'>> = {
  PATIENT: {
    id: 'usr-pat-rahul',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@abdm.gov.in',
    role: 'PATIENT',
    patientId: 'pat-rahul-01',
    patientIdentifier: 'AIIMS-AX7Q-000184-110029',
  },
  GOVT_HOSPITAL_ADMIN: {
    id: 'usr-admin-aiims',
    name: 'Dr. D. K. Sharma (Medical Superintendent)',
    email: 'ms@aiims.edu',
    role: 'GOVT_HOSPITAL_ADMIN',
    facilityId: 'fac-aiims-delhi',
    facilityName: 'AIIMS New Delhi',
  },
  PRIVATE_HOSPITAL_ADMIN: {
    id: 'usr-admin-apollo',
    name: 'Ms. Sunita Raman (Operations Director)',
    email: 'operations@apollohospitals.com',
    role: 'PRIVATE_HOSPITAL_ADMIN',
    facilityId: 'fac-apollo-chennai',
    facilityName: 'Apollo Hospital Main, Greams Road, Chennai',
  },
  DOCTOR: {
    id: 'usr-doc-paul',
    name: 'Prof. Dr. V. K. Paul, MD, DM (Cardiology)',
    email: 'vkpaul@aiims.edu',
    role: 'DOCTOR',
    facilityId: 'fac-aiims-delhi',
    facilityName: 'AIIMS New Delhi',
    doctorRmpNumber: 'MCI-DL-29481',
  },
  NURSE_STAFF: {
    id: 'usr-nurse-anita',
    name: 'Sister Anita Roy (Senior Triage Nurse)',
    email: 'anita.roy@aiims.edu',
    role: 'NURSE_STAFF',
    facilityId: 'fac-aiims-delhi',
    facilityName: 'AIIMS Apex Trauma Emergency Ward',
  },
  AMBULANCE_OPERATOR: {
    id: 'usr-amb-operator',
    name: 'K. Ramesh Goud (Senior EMT Pilot - 108)',
    email: 'dispatcher@emri108.gov.in',
    role: 'AMBULANCE_OPERATOR',
    facilityName: '108 GVK EMRI Telangana Highway Command',
  },
  INSURANCE_PROVIDER: {
    id: 'usr-ins-hdfc',
    name: 'Rajesh Nair (Chief TPA Medical Officer)',
    email: 'preauth@hdfcergo.com',
    role: 'INSURANCE_PROVIDER',
    facilityName: 'HDFC ERGO Health Claims & Pre-auth Center',
  },
  HEALTH_ADMINISTRATOR: {
    id: 'usr-admin-nha',
    name: 'Dr. Sandeep Aggarwal (Director - ABDM / NHA)',
    email: 'admin.hfr@nha.gov.in',
    role: 'HEALTH_ADMINISTRATOR',
    facilityName: 'National Health Authority (ABDM HFR Division)',
  },
  SUPER_ADMIN: {
    id: 'usr-superadmin',
    name: 'National Healthcare Command Admin (SwasthyaSetu)',
    email: 'superadmin@swasthyasetu.gov.in',
    role: 'SUPER_ADMIN',
    facilityName: 'Ministry of Health & Family Welfare, New Delhi',
  },
};

export function hasPermission(role: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) || role === 'SUPER_ADMIN';
}
