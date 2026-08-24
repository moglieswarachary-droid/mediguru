'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { HealthScheme, InsuranceClaim } from '@/types';
import {
  Shield,
  CheckCircle2,
  AlertCircle,
  FileText,
  Building2,
  ExternalLink,
  ChevronRight,
  UserCheck,
  Send,
  Clock,
  IndianRupee,
} from 'lucide-react';

export default function SchemesPage() {
  const { schemes, claims, addClaim, facilities, t, currentSession } = useApp();

  const [selectedScheme, setSelectedScheme] = useState<HealthScheme>(schemes[0]);
  const [eligibilityState, setEligibilityState] = useState({
    state: 'Delhi',
    rationCardType: 'BPL_NFSA',
    seniorCitizen70Plus: true,
    incomeBracket: 'BELOW_1_LAKH',
  });
  const [eligibilityResult, setEligibilityResult] = useState<{
    eligible: boolean;
    schemeName: string;
    reason: string;
    coverageLimit: number;
  } | null>({
    eligible: true,
    schemeName: 'Ayushman Bharat (AB-PMJAY) & Senior Citizen Universal Tier',
    reason: 'Eligible under NFSA Ration Card linkage and Senior Citizen (70+) universal healthcare mandate.',
    coverageLimit: 500000,
  });

  // Pre-authorization form state
  const [preauthForm, setPreauthForm] = useState({
    patientName: 'Rahul Sharma',
    patientIdentifier: 'AIIMS-AX7Q-000184-110029',
    policyNumber: 'PMJAY-DL-9948201',
    insuranceProvider: 'Ayushman Bharat (NHA TPA)',
    tpaName: 'National Health Claims Exchange (NHCX)',
    hospitalId: 'fac-aiims-delhi',
    hospitalName: 'AIIMS New Delhi',
    provisionalDiagnosis: 'Severe Coronary Artery Stenosis - Elective Coronary Angioplasty (PTCA)',
    estimatedCostInr: 125000,
  });

  const handleCheckEligibility = () => {
    if (eligibilityState.seniorCitizen70Plus) {
      setEligibilityResult({
        eligible: true,
        schemeName: 'AB-PMJAY Senior Citizen Universal Top-Up',
        reason: 'Universal coverage of ₹5,00,000 for all citizens aged 70 and above, regardless of income category.',
        coverageLimit: 500000,
      });
    } else if (eligibilityState.rationCardType === 'BPL_NFSA' || eligibilityState.rationCardType === 'WHITE_RATION_CARD') {
      setEligibilityResult({
        eligible: true,
        schemeName: `${selectedScheme.name}`,
        reason: `Eligible under state food security & BPL priority household records for ${selectedScheme.governingBody}.`,
        coverageLimit: selectedScheme.coverageLimitInr || 500000,
      });
    } else {
      setEligibilityResult({
        eligible: false,
        schemeName: selectedScheme.name,
        reason: 'Not found in official SECC 2011 deprivation list. You may apply under state-specific grievance or voluntary private insurance.',
        coverageLimit: 0,
      });
    }
  };

  const handlePreauthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addClaim({
      claimNumber: `CLM-PMJAY-${Date.now().toString().slice(-6)}`,
      patientId: 'pat-rahul-01',
      patientName: preauthForm.patientName,
      patientIdentifier: preauthForm.patientIdentifier,
      policyNumber: preauthForm.policyNumber,
      insuranceProvider: preauthForm.insuranceProvider,
      tpaName: preauthForm.tpaName,
      hospitalId: preauthForm.hospitalId,
      hospitalName: preauthForm.hospitalName,
      admissionDate: new Date().toISOString().split('T')[0],
      expectedDischargeDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      provisionalDiagnosis: preauthForm.provisionalDiagnosis,
      estimatedCostInr: preauthForm.estimatedCostInr,
      claimType: 'CASHLESS_PREAUTH',
      status: 'SUBMITTED',
      documents: [
        { name: 'Initial_Clinical_Encounter_Assessment.pdf', url: '/documents/enc-001.pdf', type: 'CLINICAL_SUMMARY' },
        { name: 'Coronary_Angiogram_Report.pdf', url: '/documents/cag-report.pdf', type: 'DIAGNOSTIC_REPORT' },
      ],
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-primary-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl border border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold font-mono">
                  NATIONAL HEALTH BENEFICIARY PORTAL
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 text-xs font-bold">
                  AYUSHMAN BHARAT & STATE SCHEMES
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold font-display tracking-tight text-white">
                Government Health Schemes & Cashless Pre-Auth
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Check official eligibility for Ayushman Bharat (AB-PMJAY), Dr. YSR / Telangana Aarogyasri, CMCHIS (Tamil Nadu), CGHS, and transmit cashless hospitalization pre-authorizations in real time.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-md shrink-0">
              <Shield className="w-8 h-8 text-emerald-400" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Universal Coverage</span>
                <strong className="text-sm text-white">₹5 Lakhs to ₹10 Lakhs</strong>
                <span className="text-xs text-emerald-400 block">100% Cashless Treatment</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scheme Directory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {schemes.map((scheme) => (
            <div
              key={scheme.id}
              onClick={() => setSelectedScheme(scheme)}
              className={`p-5 rounded-3xl border transition-all cursor-pointer ${
                selectedScheme.id === scheme.id
                  ? 'bg-white border-primary-500 shadow-md ring-2 ring-primary-500/20'
                  : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-md bg-primary-100 text-primary-800">
                  {scheme.schemeCode}
                </span>
                <span className="text-xs font-bold text-emerald-700">
                  {scheme.coverageLimitInr ? `₹${(scheme.coverageLimitInr / 100000).toFixed(0)} Lakhs` : 'Cashless'}
                </span>
              </div>
              <h3 className="font-bold text-sm text-slate-900 mt-2 line-clamp-2">
                {scheme.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                {scheme.governingBody}
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-primary-600 font-semibold">
                <span>View Guidelines</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Eligibility Checker & Pre-Auth Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 6 Cols: Scheme Eligibility Checker */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-600" />
                Scheme Eligibility Evaluation Engine
              </h3>
              <p className="text-xs text-slate-500">
                Check whether your family or senior members are covered under AB-PMJAY or state schemes.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">
                  State / UT of Residence
                </label>
                <select
                  value={eligibilityState.state}
                  onChange={(e) => setEligibilityState({ ...eligibilityState, state: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-800"
                >
                  <option value="Delhi">Delhi (NCT)</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                </select>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Ration Card / Food Security Category
                </label>
                <select
                  value={eligibilityState.rationCardType}
                  onChange={(e) => setEligibilityState({ ...eligibilityState, rationCardType: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-800"
                >
                  <option value="BPL_NFSA">NFSA Priority Household (PHH) / Antyodaya (AAY)</option>
                  <option value="WHITE_RATION_CARD">State White Ration Card (Aarogyasri / CMCHIS)</option>
                  <option value="APL">General Category / APL Ration Card</option>
                  <option value="NONE">No Ration Card</option>
                </select>
              </div>

              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200/60 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-emerald-950">Senior Citizen Tier (Age 70+)</h4>
                  <p className="text-[11px] text-emerald-800">
                    Universal Ayushman Bharat cover regardless of family income tier.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={eligibilityState.seniorCitizen70Plus}
                  onChange={(e) => setEligibilityState({ ...eligibilityState, seniorCitizen70Plus: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </div>

              <button
                onClick={handleCheckEligibility}
                className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                Verify Official Scheme Eligibility
              </button>
            </div>

            {/* Eligibility Result Banner */}
            {eligibilityResult && (
              <div
                className={`p-4 rounded-2xl border ${
                  eligibilityResult.eligible
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2">
                  {eligibilityResult.eligible ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                  )}
                  <h4 className="font-bold text-sm">
                    {eligibilityResult.eligible ? 'ELIGIBILITY CONFIRMED' : 'FURTHER VERIFICATION REQUIRED'}
                  </h4>
                </div>
                <p className="text-xs font-semibold mt-1">{eligibilityResult.schemeName}</p>
                <p className="text-xs mt-0.5 leading-relaxed">{eligibilityResult.reason}</p>
                {eligibilityResult.eligible && (
                  <p className="text-xs font-bold text-emerald-800 mt-2">
                    Coverage Entitlement: ₹{(eligibilityResult.coverageLimit / 100000).toFixed(0)} Lakhs Cashless Hospitalization
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right 6 Cols: Cashless Preauthorization Request Portal */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-600" />
                Cashless Hospitalization Pre-Authorization Form
              </h3>
              <p className="text-xs text-slate-500">
                Hospital administrators and doctors can submit electronic cashless approvals directly to insurers/TPAs.
              </p>
            </div>

            <form onSubmit={handlePreauthSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Patient Name</label>
                  <input
                    type="text"
                    value={preauthForm.patientName}
                    onChange={(e) => setPreauthForm({ ...preauthForm, patientName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Patient Identifier</label>
                  <input
                    type="text"
                    value={preauthForm.patientIdentifier}
                    onChange={(e) => setPreauthForm({ ...preauthForm, patientIdentifier: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Scheme / Policy ID</label>
                  <input
                    type="text"
                    value={preauthForm.policyNumber}
                    onChange={(e) => setPreauthForm({ ...preauthForm, policyNumber: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Estimated Cost (INR)</label>
                  <input
                    type="number"
                    value={preauthForm.estimatedCostInr}
                    onChange={(e) => setPreauthForm({ ...preauthForm, estimatedCostInr: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Admitting Healthcare Facility</label>
                <select
                  value={preauthForm.hospitalId}
                  onChange={(e) => {
                    const fac = facilities.find((f) => f.id === e.target.value);
                    setPreauthForm({
                      ...preauthForm,
                      hospitalId: e.target.value,
                      hospitalName: fac?.name || '',
                    });
                  }}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                >
                  {facilities.map((fac) => (
                    <option key={fac.id} value={fac.id}>
                      {fac.name} ({fac.district}, {fac.state})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Provisional Clinical Diagnosis & Surgery</label>
                <textarea
                  rows={2}
                  value={preauthForm.provisionalDiagnosis}
                  onChange={(e) => setPreauthForm({ ...preauthForm, provisionalDiagnosis: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Cashless Pre-Auth to TPA Desk</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
