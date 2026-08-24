'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import DigitalHealthCard from '@/components/ehr/DigitalHealthCard';
import {
  Heart,
  Activity,
  FileText,
  Shield,
  Clock,
  Calendar,
  AlertCircle,
  Pill,
  Download,
  Plus,
  Trash2,
  Lock,
  Upload,
  CheckCircle2,
  Phone,
  Droplet,
} from 'lucide-react';

export default function PatientPortal() {
  const { activePatient, encounters, consents, revokeConsent, addConsent, t } = useApp();

  const [activeTab, setActiveTab] = useState<'CARD' | 'EHR' | 'VITALS' | 'PRESCRIPTIONS' | 'CONSENTS' | 'DOCUMENTS'>('CARD');

  // Medical Document Upload with OCR Architecture Simulation
  const [uploadedDocs, setUploadedDocs] = useState<{
    id: string;
    name: string;
    type: string;
    sizeMb: number;
    date: string;
    ocrExtracted: string;
    ocrConfirmed: boolean;
  }[]>([
    {
      id: 'doc-1',
      name: 'Lipid_Profile_Report_AIIMS_2026.pdf',
      type: 'LAB_REPORT',
      sizeMb: 1.2,
      date: '2026-08-18',
      ocrExtracted: 'Total Cholesterol: 184 mg/dL. Triglycerides: 142 mg/dL. HDL: 46 mg/dL. LDL: 109 mg/dL. Impression: Desirable lipid profile within target parameters.',
      ocrConfirmed: true,
    },
    {
      id: 'doc-2',
      name: 'HbA1c_Glycated_Hemoglobin.pdf',
      type: 'LAB_REPORT',
      sizeMb: 0.8,
      date: '2026-08-18',
      ocrExtracted: 'HbA1c: 6.4%. Estimated Average Glucose (eAG): 137 mg/dL. Impression: Good glycemic control under oral hypoglycemic agents.',
      ocrConfirmed: true,
    },
  ]);

  const [newConsentRequester, setNewConsentRequester] = useState('');
  const [newConsentPurpose, setNewConsentPurpose] = useState<'TREATMENT' | 'EMERGENCY_CARE' | 'INSURANCE_CLAIM'>('TREATMENT');

  const handleGrantConsent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConsentRequester) return;
    addConsent({
      patientId: activePatient.id,
      requesterType: 'DOCTOR',
      requesterId: `req-${Date.now()}`,
      requesterName: newConsentRequester,
      facilityName: 'Authorized Medical Facility',
      purpose: newConsentPurpose,
      dataScope: ['DIAGNOSIS', 'PRESCRIPTIONS', 'LAB_REPORTS', 'ALLERGIES', 'ADMISSION_HISTORY'],
      durationHours: 72,
      expiresAt: new Date(Date.now() + 72 * 3600000).toISOString(),
      status: 'ACTIVE',
    });
    setNewConsentRequester('');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Patient Profile Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-primary-600 to-healing-600 text-white flex items-center justify-center text-xl font-bold shadow-md">
              {activePatient.fullName.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  {activePatient.fullName}
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  {activePatient.patientIdentifier}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Age: <strong>{activePatient.age} yrs</strong> • Gender: <strong>{activePatient.gender}</strong> • Blood Group: <strong className="text-red-600">{activePatient.bloodGroup}</strong> • ABHA: <strong className="font-mono text-slate-700">{activePatient.abhaAddress}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-emerald-600" /> AB-PMJAY Empanelled
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar border-b border-slate-200">
          {[
            { id: 'CARD', label: 'Digital Health Card', icon: Shield },
            { id: 'EHR', label: `Clinical Encounters (${encounters.length})`, icon: FileText },
            { id: 'VITALS', label: 'Vitals & Chronic Profile', icon: Activity },
            { id: 'PRESCRIPTIONS', label: 'Active e-Prescriptions', icon: Pill },
            { id: 'CONSENTS', label: `Consent Manager (${consents.filter((c) => c.status === 'ACTIVE').length})`, icon: Lock },
            { id: 'DOCUMENTS', label: `Document Vault (${uploadedDocs.length})`, icon: Upload },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: Digital Health Card */}
        {activeTab === 'CARD' && (
          <div className="py-4">
            <DigitalHealthCard patient={activePatient} />
          </div>
        )}

        {/* Tab 2: Clinical Encounters Timeline */}
        {activeTab === 'EHR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-800">
                Longitudinal Medical Encounters & Hospital Visits
              </h3>
              <span className="text-xs text-slate-500">Immutable Audit Protected</span>
            </div>

            <div className="space-y-4">
              {encounters.map((enc) => (
                <div key={enc.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-md bg-primary-100 text-primary-800">
                          {enc.encounterType}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-600">
                          {enc.encounterNumber}
                        </span>
                      </div>
                      <h4 className="font-bold text-base text-slate-900 mt-1">
                        {enc.hospitalName}
                      </h4>
                      <p className="text-xs text-slate-500">
                        Consultant: <strong>{enc.doctorName}</strong> ({enc.doctorSpecialty}) • RMP Reg: {enc.doctorRmpNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-700">
                        {new Date(enc.visitDate).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                      <span className="block text-[10px] text-emerald-600 font-bold">✓ Signed & Verified</span>
                    </div>
                  </div>

                  {/* Encounter Content */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                      <span className="font-bold text-slate-700 block uppercase text-[10px]">Reason for Visit & Symptoms</span>
                      <p className="text-slate-800 font-medium">{enc.reasonForVisit}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {enc.symptoms.map((s, i) => (
                          <span key={i} className="bg-white px-2 py-0.5 rounded border text-[11px] text-slate-600">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                      <span className="font-bold text-slate-700 block uppercase text-[10px]">Provisional Diagnosis</span>
                      <p className="text-slate-900 font-bold text-sm">{enc.provisionalDiagnosis}</p>
                      {enc.icd10Code && (
                        <p className="text-[11px] font-mono text-primary-700">ICD-10 Code: {enc.icd10Code}</p>
                      )}
                      <p className="text-slate-600 text-[11px] mt-1">{enc.clinicalObservations}</p>
                    </div>
                  </div>

                  {/* Vitals Bar */}
                  <div className="bg-primary-50/50 p-3 rounded-2xl border border-primary-100 grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Blood Pressure</span>
                      <strong className="text-slate-900 font-bold">{enc.vitals.bloodPressure}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Pulse Rate</span>
                      <strong className="text-slate-900 font-bold">{enc.vitals.pulseRate} bpm</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">SpO2 Level</span>
                      <strong className="text-emerald-700 font-bold">{enc.vitals.spO2Percent}%</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Temperature</span>
                      <strong className="text-slate-900 font-bold">{enc.vitals.temperatureF} °F</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">BMI</span>
                      <strong className="text-slate-900 font-bold">{enc.vitals.bmi}</strong>
                    </div>
                  </div>

                  {/* Prescriptions List */}
                  {enc.prescriptions.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 block uppercase text-[10px]">Prescribed Medicines (Rx)</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {enc.prescriptions.map((p, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                            <strong className="text-slate-900 block">{p.medicationName}</strong>
                            <p className="text-slate-600 text-[11px] mt-0.5">
                              {p.dosage} • {p.frequency} • {p.durationDays} Days ({p.instructions})
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Vitals & Chronic Conditions */}
        {activeTab === 'VITALS' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Chronic Conditions */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary-600" />
                Active Chronic Conditions
              </h3>
              <div className="space-y-3">
                {activePatient.chronicConditions.map((cond, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <strong className="text-slate-900 text-sm block">{cond.condition}</strong>
                      <span className="text-slate-500 text-[11px]">Diagnosed in {cond.diagnosedYear} • ICD-10: {cond.icd10Code || 'N/A'}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      {cond.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Allergies Profile */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-emergency-600" />
                Documented Allergies
              </h3>
              <div className="space-y-3">
                {activePatient.allergies.map((allergy, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-red-50/50 border border-red-200 text-xs flex items-start justify-between">
                    <div>
                      <strong className="text-red-950 text-sm block">{allergy.allergen}</strong>
                      <span className="text-red-800 text-[11px] block mt-0.5">Reaction: {allergy.reaction}</span>
                      <span className="text-slate-400 text-[10px]">Diagnosed: {allergy.diagnosedDate}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold">
                      {allergy.severity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Active e-Prescriptions */}
        {activeTab === 'PRESCRIPTIONS' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Pill className="w-4 h-4 text-healing-600" />
              Active Prescribed Medications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activePatient.currentMedications.map((med, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900 text-sm">{med.name}</strong>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-mono font-bold text-[10px]">
                      ACTIVE
                    </span>
                  </div>
                  <p className="text-slate-600">
                    Dosage: <strong>{med.dosage}</strong> • Frequency: <strong>{med.frequency}</strong>
                  </p>
                  <p className="text-slate-400 text-[11px]">
                    Prescribed by: {med.prescribedBy} • Since: {med.startDate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Dynamic Consent Center */}
        {activeTab === 'CONSENTS' && (
          <div className="space-y-6">
            {/* Grant New Consent Box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary-600" />
                Grant New Healthcare Data Consent Token
              </h3>
              <form onSubmit={handleGrantConsent} className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <input
                  type="text"
                  placeholder="Doctor Name or Hospital (e.g. Dr. Rajesh Kumar)"
                  value={newConsentRequester}
                  onChange={(e) => setNewConsentRequester(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  required
                />
                <select
                  value={newConsentPurpose}
                  onChange={(e) => setNewConsentPurpose(e.target.value as any)}
                  className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                >
                  <option value="TREATMENT">Medical Treatment</option>
                  <option value="EMERGENCY_CARE">Emergency Care</option>
                  <option value="INSURANCE_CLAIM">Insurance Claim Verification</option>
                </select>
                <button
                  type="submit"
                  className="py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold transition-colors"
                >
                  + Grant Temporary 72h Access
                </button>
              </form>
            </div>

            {/* Active Consents List */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-800">
                Active & Historical Consents (ABDM Consent Manager Specification)
              </h3>
              <div className="space-y-3">
                {consents.map((consent) => (
                  <div key={consent.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-slate-900 text-sm">{consent.requesterName}</strong>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            consent.status === 'ACTIVE'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {consent.status}
                        </span>
                      </div>
                      <p className="text-slate-500 mt-1">
                        Purpose: <strong>{consent.purpose}</strong> • Facility: {consent.facilityName}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {consent.dataScope.map((scope, idx) => (
                          <span key={idx} className="bg-white px-2 py-0.5 rounded border text-[10px] text-slate-600">
                            {scope}
                          </span>
                        ))}
                      </div>
                    </div>

                    {consent.status === 'ACTIVE' && (
                      <button
                        onClick={() => revokeConsent(consent.id)}
                        className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold border border-red-200 transition-colors shrink-0"
                      >
                        Revoke Access
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Medical Document Vault & OCR Preview */}
        {activeTab === 'DOCUMENTS' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <Upload className="w-4 h-4 text-primary-600" />
                    Medical Document Vault & OCR Text Extraction Engine
                  </h3>
                  <p className="text-xs text-slate-500">
                    Uploaded documents undergo automated optical character recognition (OCR) with mandatory human clinical confirmation.
                  </p>
                </div>
                <button
                  onClick={() => alert('Secure file upload dialog opened.')}
                  className="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs"
                >
                  + Upload Report (PDF/Image)
                </button>
              </div>

              <div className="space-y-4 pt-2">
                {uploadedDocs.map((doc) => (
                  <div key={doc.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-5 h-5 text-primary-600" />
                        <div>
                          <strong className="text-slate-900 text-sm">{doc.name}</strong>
                          <span className="text-slate-500 text-[11px] block">
                            Size: {doc.sizeMb} MB • Uploaded: {doc.date}
                          </span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        ✓ OCR VERIFIED
                      </span>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-slate-200 font-mono text-[11px] text-slate-700">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block font-sans mb-1">
                        Extracted Clinical Data (OCR Preview)
                      </span>
                      {doc.ocrExtracted}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
