'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Stethoscope,
  FileText,
  User,
  Shield,
  AlertTriangle,
  Pill,
  CheckCircle2,
  Lock,
  Search,
  Plus,
  Eye,
} from 'lucide-react';

export default function DoctorPortal() {
  const { patients, encounters, addEncounter, addAuditLog, currentSession, t } = useApp();

  const [selectedPatient, setSelectedPatient] = useState(patients[0]);
  const [breakGlassReason, setBreakGlassReason] = useState('');
  const [isBreakGlassActive, setIsBreakGlassActive] = useState(false);

  // New Encounter Form State
  const [encounterType, setEncounterType] = useState<'OPD' | 'EMERGENCY' | 'IPD'>('OPD');
  const [reasonForVisit, setReasonForVisit] = useState('');
  const [symptomsInput, setSymptomsInput] = useState('');
  const [bloodPressure, setBloodPressure] = useState('120/80 mmHg');
  const [pulseRate, setPulseRate] = useState(72);
  const [tempF, setTempF] = useState(98.4);
  const [spO2, setSpO2] = useState(99);
  const [provisionalDiagnosis, setProvisionalDiagnosis] = useState('');
  const [icd10, setIcd10] = useState('');
  const [observations, setObservations] = useState('');
  const [prescriptions, setPrescriptions] = useState<{ medicationName: string; dosage: string; frequency: string; durationDays: number; instructions: string }[]>([]);
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('');
  const [medFreq, setMedFreq] = useState('1-0-1');
  const [medDuration, setMedDuration] = useState(5);
  const [medInst, setMedInst] = useState('After meals');

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName) return;
    setPrescriptions([
      ...prescriptions,
      {
        medicationName: medName,
        dosage: medDosage || '1 Tab',
        frequency: medFreq,
        durationDays: medDuration,
        instructions: medInst,
      },
    ]);
    setMedName('');
    setMedDosage('');
  };

  const handleBreakGlassAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!breakGlassReason) return;
    setIsBreakGlassActive(true);
    addAuditLog({
      userId: currentSession.id,
      userName: currentSession.name,
      userRole: 'DOCTOR',
      action: 'BREAK_GLASS_ACCESS',
      resourceType: 'PATIENT_RECORD',
      resourceId: selectedPatient.id,
      details: `EMERGENCY BREAK-GLASS: Access override invoked by ${currentSession.name} (RMP: ${currentSession.doctorRmpNumber || 'MCI-DL-29481'}). Justification: "${breakGlassReason}".`,
      ipAddress: '10.14.88.22',
    });
    alert('Break-Glass Emergency Access Granted. Audit logged with National Health Authority.');
  };

  const handleSaveEncounter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reasonForVisit || !provisionalDiagnosis) return;

    addEncounter({
      encounterNumber: `ENC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
      patientId: selectedPatient.id,
      patientName: selectedPatient.fullName,
      patientIdentifier: selectedPatient.patientIdentifier,
      hospitalId: 'fac-aiims-delhi',
      hospitalName: 'AIIMS New Delhi',
      department: 'Department of Cardiology & Emergency Medicine',
      doctorId: 'doc-aiims-01',
      doctorName: currentSession.name || 'Prof. Dr. V. K. Paul',
      doctorSpecialty: 'Senior RMP Consultant',
      doctorRmpNumber: 'MCI-DL-29481',
      visitDate: new Date().toISOString(),
      encounterType,
      reasonForVisit,
      symptoms: symptomsInput ? symptomsInput.split(',').map((s) => s.trim()) : ['General consult'],
      vitals: {
        bloodPressure,
        pulseRate,
        respiratoryRate: 16,
        temperatureF: tempF,
        spO2Percent: spO2,
        weightKg: 74,
        heightCm: 172,
        bmi: 25.0,
        recordedAt: new Date().toISOString(),
      },
      clinicalObservations: observations || 'Systemic examination normal.',
      provisionalDiagnosis,
      icd10Code: icd10 || 'I10',
      investigationsOrdered: ['Routine Biochemistry', 'Rest ECG'],
      prescriptions,
      status: 'COMPLETED',
    });

    // Reset form
    setReasonForVisit('');
    setProvisionalDiagnosis('');
    setPrescriptions([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Doctor Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary-100 border border-primary-200 flex items-center justify-center text-primary-700">
              <Stethoscope className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  {currentSession.name || 'Prof. Dr. V. K. Paul, MD, DM'}
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  RMP: MCI-DL-29481
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Designated Medical Center: <strong>AIIMS New Delhi</strong> • Senior Clinical Consultant
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600" /> Digital Signature Active
            </span>
          </div>
        </div>

        {/* Break-Glass Emergency Access Override Box */}
        <div className="bg-amber-50 rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-amber-950 flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-700" />
              Emergency Break-Glass Clinical Access Protocol (NMC / ABDM Spec)
            </h3>
            <span className="text-[10px] font-mono text-amber-800 font-bold bg-amber-200/60 px-2 py-0.5 rounded">
              AUDIT MANDATORY
            </span>
          </div>
          <p className="text-xs text-amber-800">
            Allows emergency clinicians to view a patient&apos;s critical allergy & longitudinal records in unconscious / life-threatening situations without pre-existing consent. All break-glass access actions are permanently written to immutable audit logs.
          </p>

          {!isBreakGlassActive ? (
            <form onSubmit={handleBreakGlassAccess} className="flex gap-2 text-xs">
              <input
                type="text"
                placeholder="Enter mandatory clinical justification (e.g. Unconscious polytrauma victim in emergency resuscitation)..."
                value={breakGlassReason}
                onChange={(e) => setBreakGlassReason(e.target.value)}
                className="flex-1 p-2.5 rounded-xl border border-amber-300 bg-white font-medium text-slate-900"
                required
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold shrink-0 transition-colors"
              >
                Invoke Break-Glass Access
              </button>
            </form>
          ) : (
            <div className="p-3 bg-white rounded-xl border border-amber-300 text-xs text-emerald-800 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Break-Glass Override Active for Patient {selectedPatient.fullName} (#{selectedPatient.patientIdentifier})</span>
            </div>
          )}
        </div>

        {/* Clinical Encounter & e-Prescription Generator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 4 Cols: Patient Select & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <User className="w-4 h-4 text-primary-600" />
                Select Patient for Consultation
              </h3>
              <div className="space-y-2">
                {patients.map((pat) => (
                  <div
                    key={pat.id}
                    onClick={() => setSelectedPatient(pat)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      selectedPatient.id === pat.id
                        ? 'bg-primary-50 border-primary-500 shadow-xs'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900 text-xs">{pat.fullName}</strong>
                      <span className="text-[10px] font-bold text-red-600 bg-red-100 px-1.5 py-0.5 rounded">
                        {pat.bloodGroup}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                      {pat.patientIdentifier}
                    </p>
                    <p className="text-[10px] text-slate-600 mt-1">
                      {pat.allergies.length > 0 ? `Allergy: ${pat.allergies[0].allergen}` : 'No known drug allergies'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 8 Cols: Comprehensive Encounter Logger */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary-600" />
                Generate & Sign Clinical Encounter Note
              </h3>
              <p className="text-xs text-slate-500">
                Creates an immutable FHIR R4-aligned encounter containing vitals, ICD-10 provisional diagnosis, and digital e-prescription.
              </p>
            </div>

            <form onSubmit={handleSaveEncounter} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Encounter Type</label>
                  <select
                    value={encounterType}
                    onChange={(e) => setEncounterType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    <option value="OPD">OPD Consultation</option>
                    <option value="EMERGENCY">Emergency / Trauma Triage</option>
                    <option value="IPD">In-Patient Ward Round</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Reason for Visit</label>
                  <input
                    type="text"
                    placeholder="e.g. Chest pain, palpitations on exertion, follow-up"
                    value={reasonForVisit}
                    onChange={(e) => setReasonForVisit(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    required
                  />
                </div>
              </div>

              {/* Vitals Input Row */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-semibold text-[10px] text-slate-500 mb-1">Blood Pressure</label>
                  <input
                    type="text"
                    value={bloodPressure}
                    onChange={(e) => setBloodPressure(e.target.value)}
                    className="w-full p-2 rounded-lg border border-slate-200 bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[10px] text-slate-500 mb-1">Pulse (bpm)</label>
                  <input
                    type="number"
                    value={pulseRate}
                    onChange={(e) => setPulseRate(Number(e.target.value))}
                    className="w-full p-2 rounded-lg border border-slate-200 bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[10px] text-slate-500 mb-1">SpO2 (%)</label>
                  <input
                    type="number"
                    value={spO2}
                    onChange={(e) => setSpO2(Number(e.target.value))}
                    className="w-full p-2 rounded-lg border border-slate-200 bg-white font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[10px] text-slate-500 mb-1">Temp (°F)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={tempF}
                    onChange={(e) => setTempF(Number(e.target.value))}
                    className="w-full p-2 rounded-lg border border-slate-200 bg-white font-bold"
                  />
                </div>
              </div>

              {/* Provisional Diagnosis & ICD-10 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Provisional Clinical Diagnosis</label>
                  <input
                    type="text"
                    placeholder="e.g. Acute Coronary Syndrome, Unstable Angina"
                    value={provisionalDiagnosis}
                    onChange={(e) => setProvisionalDiagnosis(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">ICD-10 Code</label>
                  <input
                    type="text"
                    placeholder="e.g. I20.0"
                    value={icd10}
                    onChange={(e) => setIcd10(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono"
                  />
                </div>
              </div>

              {/* Prescription Items */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block font-bold text-slate-700">Digital e-Prescription (Rx)</label>
                <div className="space-y-2">
                  {prescriptions.map((med, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <strong className="text-slate-900">{med.medicationName}</strong>
                        <span className="text-slate-500 text-[11px] block">
                          {med.dosage} • {med.frequency} • {med.durationDays} Days ({med.instructions})
                        </span>
                      </div>
                      <span className="text-emerald-600 font-bold font-mono">RX</span>
                    </div>
                  ))}
                </div>

                {/* Add Item */}
                <div className="p-3 bg-primary-50/40 rounded-xl border border-primary-100 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    placeholder="Medicine Name"
                    value={medName}
                    onChange={(e) => setMedName(e.target.value)}
                    className="p-2 rounded-lg border border-slate-200 bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Dosage (e.g. 40mg)"
                    value={medDosage}
                    onChange={(e) => setMedDosage(e.target.value)}
                    className="p-2 rounded-lg border border-slate-200 bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Freq (e.g. 1-0-1)"
                    value={medFreq}
                    onChange={(e) => setMedFreq(e.target.value)}
                    className="p-2 rounded-lg border border-slate-200 bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddMedication}
                    className="py-2 rounded-lg bg-primary-600 text-white font-bold text-xs"
                  >
                    + Add Rx
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Digitally Sign & Commit Clinical Encounter</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
