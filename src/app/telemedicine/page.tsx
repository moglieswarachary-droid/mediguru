'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Stethoscope,
  Video,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  MessageSquare,
  Shield,
  AlertTriangle,
  FileText,
  User,
  Plus,
  Send,
  CheckCircle2,
} from 'lucide-react';

export default function TelemedicinePage() {
  const { activePatient, addEncounter, currentSession, t } = useApp();

  const [isCallActive, setIsCallActive] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [consentAcknowledged, setConsentAcknowledged] = useState(true);

  // Live Consultation Form State
  const [symptoms, setSymptoms] = useState('Mild recurring throat irritation and low grade fever (99.2F) for 2 days');
  const [provisionalDiagnosis, setProvisionalDiagnosis] = useState('Acute Viral Pharyngitis (Mild, Upper Respiratory)');
  const [prescriptions, setPrescriptions] = useState([
    { medicationName: 'Paracetamol 650mg Tab', dosage: '650 mg', frequency: '1-0-1 (SOS after food)', durationDays: 3, instructions: 'Take when fever > 99.5F' },
    { medicationName: 'Warm Saline Gargles', dosage: '3 times daily', frequency: 'Morning, Noon, Night', durationDays: 5, instructions: 'Dissolve 1/2 tsp salt in warm water' },
  ]);
  const [newMed, setNewMed] = useState({ name: '', dosage: '', frequency: '1-0-1', duration: 3, instructions: '' });

  const handleAddMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMed.name) return;
    setPrescriptions([
      ...prescriptions,
      {
        medicationName: newMed.name,
        dosage: newMed.dosage || '1 Tab',
        frequency: newMed.frequency,
        durationDays: newMed.duration,
        instructions: newMed.instructions || 'As advised',
      },
    ]);
    setNewMed({ name: '', dosage: '', frequency: '1-0-1', duration: 3, instructions: '' });
  };

  const handleCompleteConsultation = () => {
    addEncounter({
      encounterNumber: `TELE-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
      patientId: activePatient.id,
      patientName: activePatient.fullName,
      patientIdentifier: activePatient.patientIdentifier,
      hospitalId: 'fac-aiims-delhi',
      hospitalName: 'AIIMS Tele-Health Digital Consultation Center',
      department: 'Telemedicine & Family Medicine',
      doctorId: 'doc-aiims-01',
      doctorName: 'Prof. Dr. V. K. Paul, MD',
      doctorSpecialty: 'Senior RMP Consultant',
      doctorRmpNumber: 'MCI-DL-29481',
      visitDate: new Date().toISOString(),
      encounterType: 'TELECONSULT',
      reasonForVisit: 'Tele-consultation for acute symptoms',
      symptoms: [symptoms],
      vitals: {
        bloodPressure: '124/80 mmHg',
        pulseRate: 76,
        respiratoryRate: 16,
        temperatureF: 99.2,
        spO2Percent: 99,
        weightKg: activePatient.age > 30 ? 76 : 60,
        heightCm: 172,
        bmi: 25.1,
        recordedAt: new Date().toISOString(),
      },
      clinicalObservations: 'Patient oriented in tele-video review. No acute respiratory distress, no stridor, no cyanosis. Hydration fair. Telemedicine practice guidelines adhered.',
      provisionalDiagnosis,
      investigationsOrdered: ['Complete Blood Count (CBC) if fever persists > 72h'],
      prescriptions,
      status: 'COMPLETED',
    });

    setIsCallActive(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header & NMC RMP Telemedicine Guidelines Notice */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-primary-100 border border-primary-200 flex items-center justify-center text-primary-700">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold font-display text-slate-900">
                  National Telemedicine Consultation Suite
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  NMC RMP COMPLIANT
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Registered Medical Practitioner: <strong>Prof. Dr. V. K. Paul</strong> (RMP Registration: MCI-DL-29481)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Informed Consent Verified
            </span>
          </div>
        </div>

        {/* Telemedicine Video Room & Encounter Logger Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Cols: Video Interface & Controls */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-3xl overflow-hidden bg-slate-950 aspect-[16/10] sm:aspect-[16/9] shadow-2xl border-2 border-slate-800 flex flex-col justify-between p-4 sm:p-6">
              {/* Top Video Status Overlay */}
              <div className="flex items-center justify-between z-10">
                <div className="bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-white text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="font-bold">LIVE TELECONSULTATION</span>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-emerald-400 text-xs font-mono">
                  AES-256 E2EE Encrypted
                </div>
              </div>

              {/* Central Video View Simulation */}
              <div className="absolute inset-0 flex items-center justify-center">
                {isVideoOn ? (
                  <div className="text-center space-y-2">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-primary-600 to-healing-600 text-white flex items-center justify-center mx-auto shadow-2xl">
                      <User className="w-12 h-12 sm:w-16 sm:h-16" />
                    </div>
                    <p className="text-white font-bold text-sm">
                      {activePatient.fullName} (Patient Video Feed)
                    </p>
                    <p className="text-xs text-slate-400 font-mono">
                      PID: {activePatient.patientIdentifier}
                    </p>
                  </div>
                ) : (
                  <div className="text-center text-slate-500">
                    <VideoOff className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-xs">Camera Feed Muted</p>
                  </div>
                )}
              </div>

              {/* Picture-in-Picture Doctor Preview */}
              <div className="absolute bottom-20 right-4 w-28 h-20 sm:w-36 sm:h-24 rounded-2xl bg-slate-800 border-2 border-white/20 shadow-xl overflow-hidden flex items-center justify-center z-10">
                <div className="text-center text-white text-[10px]">
                  <Stethoscope className="w-5 h-5 mx-auto text-primary-400" />
                  <span>Dr. V.K. Paul (RMP)</span>
                </div>
              </div>

              {/* Bottom Video Controls Bar */}
              <div className="z-10 bg-slate-900/90 backdrop-blur-md rounded-2xl p-3 border border-white/10 flex items-center justify-center gap-3 max-w-md mx-auto">
                <button
                  onClick={() => setIsMicOn(!isMicOn)}
                  className={`p-3 rounded-2xl text-white font-bold transition-colors ${
                    isMicOn ? 'bg-slate-800 hover:bg-slate-700' : 'bg-red-600'
                  }`}
                  aria-label="Toggle Microphone"
                >
                  {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className={`p-3 rounded-2xl text-white font-bold transition-colors ${
                    isVideoOn ? 'bg-slate-800 hover:bg-slate-700' : 'bg-red-600'
                  }`}
                  aria-label="Toggle Video"
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>

                <button
                  onClick={handleCompleteConsultation}
                  className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Sign & Complete Consult</span>
                </button>
              </div>
            </div>

            {/* Clinical Escalation Disclaimer */}
            <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p>
                <strong>In-Person Escalation Rule:</strong> Under Indian Telemedicine Practice Guidelines, if the patient develops chest tightness, severe breathlessness, or persistent high fever &gt; 102°F, immediately recommend an in-person emergency hospital visit.
              </p>
            </div>
          </div>

          {/* Right 5 Cols: Live Encounter & e-Prescription Logger */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Live Clinical Encounter Note
                </h3>
                <p className="text-xs text-slate-500">
                  Patient: {activePatient.fullName} ({activePatient.bloodGroup})
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-primary-700 bg-primary-50 px-2 py-1 rounded-md">
                TELECONSULT OPD
              </span>
            </div>

            {/* Symptoms Input */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Patient Symptoms</label>
              <textarea
                rows={2}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium"
              />
            </div>

            {/* Diagnosis Input */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Provisional Clinical Diagnosis</label>
              <input
                type="text"
                value={provisionalDiagnosis}
                onChange={(e) => setProvisionalDiagnosis(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800"
              />
            </div>

            {/* Current Prescriptions List */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700">Prescribed Medications</label>
              <div className="space-y-2">
                {prescriptions.map((med, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                    <div>
                      <strong className="text-slate-900 block">{med.medicationName}</strong>
                      <span className="text-slate-500 text-[11px]">
                        {med.dosage} • {med.frequency} • {med.durationDays} Days ({med.instructions})
                      </span>
                    </div>
                    <span className="text-emerald-600 text-xs font-bold font-mono">RX</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add New Medication Form */}
            <form onSubmit={handleAddMed} className="p-3 bg-primary-50/50 rounded-2xl border border-primary-100 space-y-2 text-xs">
              <span className="font-bold text-primary-900 block text-[11px]">Add Medication to e-Prescription</span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Medicine Name (e.g. Azithromycin)"
                  value={newMed.name}
                  onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                  className="p-2 rounded-lg border border-slate-200 bg-white font-medium"
                />
                <input
                  type="text"
                  placeholder="Dosage (e.g. 500mg)"
                  value={newMed.dosage}
                  onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                  className="p-2 rounded-lg border border-slate-200 bg-white font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Frequency (e.g. 1-0-0)"
                  value={newMed.frequency}
                  onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })}
                  className="p-2 rounded-lg border border-slate-200 bg-white font-medium"
                />
                <input
                  type="text"
                  placeholder="Instructions (e.g. after meals)"
                  value={newMed.instructions}
                  onChange={(e) => setNewMed({ ...newMed, instructions: e.target.value })}
                  className="p-2 rounded-lg border border-slate-200 bg-white font-medium"
                />
              </div>
              <button
                type="submit"
                className="w-full py-1.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs"
              >
                + Add To Prescription
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
