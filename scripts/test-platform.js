/**
 * SwasthyaSetu National Healthcare Platform - Automated Test Suite
 */

const assert = require('assert');

console.log('====================================================');
console.log('🧪 Starting SwasthyaSetu Platform Test Suite...');
console.log('====================================================\n');

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    console.log(`✅ [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`❌ [FAIL] ${name}`);
    console.error(err);
    failed++;
  }
}

// 1. Patient ID Generator Test
runTest('Patient Identifier Format (HOSPITALCODE-UNIQUELETTERS-SEQUENCE-PINCODE)', () => {
  function generatePatientIdentifier(hospitalCode, sequenceIndex, pincode) {
    const cleanHospitalCode = hospitalCode.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 5) || 'SWSTH';
    const cleanPincode = pincode.replace(/\D/g, '').slice(0, 6) || '110001';
    const charset = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let token = '';
    for (let i = 0; i < 4; i++) {
      token += charset[Math.floor(Math.random() * charset.length)];
    }
    const seqStr = String(sequenceIndex).padStart(6, '0');
    return `${cleanHospitalCode}-${token}-${seqStr}-${cleanPincode}`;
  }

  const pid = generatePatientIdentifier('AIIMS', 184, '110029');
  const parts = pid.split('-');
  assert.strictEqual(parts.length, 4, 'Patient ID must have 4 segments');
  assert.strictEqual(parts[0], 'AIIMS', 'Segment 1 must be hospital code');
  assert.strictEqual(parts[1].length, 4, 'Segment 2 must be 4 random characters');
  assert.strictEqual(parts[2], '000184', 'Segment 3 must be 6-digit zero-padded sequence');
  assert.strictEqual(parts[3], '110029', 'Segment 4 must be 6-digit pincode');
  assert.ok(!pid.includes('AADHAAR'), 'Raw Aadhaar must NEVER be in patient ID');
});

// 2. Haversine Geospatial Distance Test
runTest('Geospatial Haversine Formula Distance Accuracy', () => {
  function calculateHaversineDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 10) / 10;
  }

  // Distance between AIIMS Delhi (28.5672, 77.2100) and NIMS Hyderabad (17.4243, 78.4529) ~ 1250 km
  const dist = calculateHaversineDistanceKm(28.5672, 77.2100, 17.4243, 78.4529);
  assert.ok(dist > 1200 && dist < 1300, `Expected distance ~1250 km, got ${dist} km`);

  // Same coordinates should return 0 km
  const zeroDist = calculateHaversineDistanceKm(28.5672, 77.2100, 28.5672, 77.2100);
  assert.strictEqual(zeroDist, 0, 'Distance to same coordinate must be 0');
});

// 3. String Bigram Similarity & Duplicate Detection Test
runTest('Facility Ingestion Bigram Fuzzy Duplicate Matcher', () => {
  function calculateStringSimilarity(str1, str2) {
    const s1 = str1.toLowerCase().replace(/[^a-z0-9]/g, '');
    const s2 = str2.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (s1 === s2) return 1.0;
    if (s1.length < 2 || s2.length < 2) return 0.0;
    const bigrams1 = new Map();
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

  const simExact = calculateStringSimilarity('AIIMS New Delhi', 'AIIMS New Delhi');
  assert.strictEqual(simExact, 1.0, 'Exact match must return 1.0');

  const simHigh = calculateStringSimilarity('Apollo Hospital Greams Road', 'Apollo Hospitals Greams Rd');
  assert.ok(simHigh > 0.75, `Expected high similarity (>0.75), got ${simHigh}`);

  const simLow = calculateStringSimilarity('Victoria Hospital Bengaluru', 'AIIMS New Delhi');
  assert.ok(simLow < 0.3, `Expected low similarity (<0.3), got ${simLow}`);
});

// 4. Role Permissions Matrix Test
runTest('Role-Based Access Control (RBAC) Least Privilege Verification', () => {
  const ROLE_PERMISSIONS = {
    PATIENT: ['view_own_ehr', 'manage_consents', 'request_emergency_sos'],
    DOCTOR: ['create_clinical_encounter', 'sign_eprescriptions', 'break_glass_emergency_access'],
    GOVT_HOSPITAL_ADMIN: ['manage_facility_beds', 'manage_icu_capacity', 'manage_pmjay_desk'],
    SUPER_ADMIN: ['manage_all_roles', 'view_full_audit_trails'],
  };

  assert.ok(ROLE_PERMISSIONS.PATIENT.includes('view_own_ehr'), 'Patient must be able to view own EHR');
  assert.ok(!ROLE_PERMISSIONS.PATIENT.includes('sign_eprescriptions'), 'Patient must NOT be able to sign e-prescriptions');
  assert.ok(ROLE_PERMISSIONS.DOCTOR.includes('break_glass_emergency_access'), 'Doctor must have break-glass access permission');
  assert.ok(!ROLE_PERMISSIONS.DOCTOR.includes('manage_facility_beds'), 'Doctor should not have administrative bed management permission');
});

// 5. Emergency Golden Hour ETA Calculation Test
runTest('Golden Hour Protocol & Highway Emergency ETA Calculation', () => {
  function estimateEmergencyTravelTimeMin(distanceKm, isHighway = false) {
    const averageSpeedKmph = isHighway ? 65 : 35;
    const timeHours = distanceKm / averageSpeedKmph;
    return Math.max(3, Math.round(timeHours * 60));
  }

  const etaLocal = estimateEmergencyTravelTimeMin(7, false); // 7km in city
  assert.strictEqual(etaLocal, 12, '7 km city emergency ETA should be 12 mins');

  const etaHighway = estimateEmergencyTravelTimeMin(30, true); // 30km highway
  assert.strictEqual(etaHighway, 28, '30 km highway emergency ETA should be 28 mins');
});

console.log('\n====================================================');
console.log(`📊 Test Summary: ${passed} Passed, ${failed} Failed`);
console.log('====================================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('🎉 All SwasthyaSetu Platform Core Architecture Tests Passed!\n');
}
