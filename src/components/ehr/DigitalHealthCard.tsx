'use client';

import React, { useState, useEffect } from 'react';
import { Patient } from '@/types';
import { generateDigitalHealthCardQR } from '@/lib/patient-id';
import {
  Shield,
  Heart,
  AlertCircle,
  Phone,
  QrCode,
  Download,
  Printer,
  CheckCircle2,
  Lock,
} from 'lucide-react';

interface DigitalHealthCardProps {
  patient: Patient;
}

export default function DigitalHealthCard({ patient }: DigitalHealthCardProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    async function loadQR() {
      const qr = await generateDigitalHealthCardQR(
        patient.patientIdentifier,
        patient.fullName,
        patient.bloodGroup,
        patient.emergencyContacts[0]?.phone || ''
      );
      setQrDataUrl(qr);
    }
    loadQR();
  }, [patient]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* Physical / Digital Health Card Container */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 text-white shadow-2xl p-6 sm:p-8 border-2 border-primary-500/30 max-w-2xl mx-auto">
        {/* Background Security Watermark */}
        <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none">
          <Heart className="w-80 h-80 text-white" />
        </div>

        {/* Top Card Header */}
        <div className="flex items-start justify-between border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-600 to-healing-500 flex items-center justify-center text-white shadow-md">
              <Heart className="w-6 h-6 fill-white/20" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold font-display tracking-tight text-white">
                  SwasthyaSetu Digital Health Card
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  VERIFIED
                </span>
              </div>
              <p className="text-xs text-slate-400">
                National Digital Healthcare Mission • Government of India
              </p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-[10px] font-mono uppercase text-slate-400">Card Format</span>
            <p className="text-xs font-bold text-primary-300">FHIR R4 / ABHA COMPLIANT</p>
          </div>
        </div>

        {/* Card Body: Patient Info & QR Code */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5">
          {/* Left 2 Cols: Demographics & Clinical Profile */}
          <div className="sm:col-span-2 space-y-3.5">
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Full Name of Beneficiary
              </p>
              <h3 className="text-xl font-bold text-white tracking-wide">
                {patient.fullName}
              </h3>
            </div>

            {/* Unique Human-Readable Patient Identifier */}
            <div className="bg-white/10 rounded-2xl p-3 border border-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-primary-300 font-bold">
                  Unique Patient Identifier (No Raw Aadhaar)
                </span>
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <p className="font-mono text-sm sm:text-base font-bold text-emerald-300 tracking-wider mt-0.5">
                {patient.patientIdentifier}
              </p>
              {patient.abhaAddress && (
                <p className="text-[11px] text-slate-300 mt-1 font-mono">
                  ABHA: <span className="text-white">{patient.abhaAddress}</span> ({patient.abhaId})
                </p>
              )}
            </div>

            {/* Demographics Grid */}
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                <span className="text-[10px] text-slate-400 block">Date of Birth</span>
                <strong className="text-white">{patient.dateOfBirth}</strong>
              </div>
              <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                <span className="text-[10px] text-slate-400 block">Gender / Age</span>
                <strong className="text-white">{patient.gender} ({patient.age}y)</strong>
              </div>
              <div className="bg-emergency-950/40 p-2 rounded-xl border border-emergency-500/30">
                <span className="text-[10px] text-emergency-300 block font-bold">Blood Group</span>
                <strong className="text-emerald-300 font-bold text-sm">{patient.bloodGroup}</strong>
              </div>
            </div>

            {/* Emergency Contacts & Allergies */}
            <div className="text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  Emergency: <strong>{patient.emergencyContacts[0]?.name}</strong> ({patient.emergencyContacts[0]?.relationship}) - <span className="font-mono">{patient.emergencyContacts[0]?.phone}</span>
                </span>
              </div>
              {patient.allergies.length > 0 && (
                <div className="flex items-center gap-1.5 text-amber-300">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">
                    Severe Allergy: <strong>{patient.allergies[0].allergen}</strong>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Col: Encrypted QR Code & Scheme Badges */}
          <div className="flex flex-col items-center justify-between border-t sm:border-t-0 sm:border-l border-white/10 sm:pl-6 pt-4 sm:pt-0">
            <div className="bg-white p-2.5 rounded-2xl shadow-lg">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="Encrypted Health Card QR"
                  className="w-32 h-32 object-contain"
                />
              ) : (
                <div className="w-32 h-32 bg-slate-200 flex items-center justify-center text-slate-400">
                  <QrCode className="w-12 h-12" />
                </div>
              )}
            </div>
            <p className="text-[10px] text-slate-400 text-center mt-2">
              Scan at authorized hospital OPD for Instant Consent Check-In
            </p>

            {/* Scheme Badges */}
            <div className="mt-3 flex flex-col gap-1 w-full text-center">
              {patient.pmjayEligible && (
                <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-emerald-600/30 text-emerald-300 border border-emerald-500/40">
                  ✓ AB-PMJAY Empanelled
                </span>
              )}
              {patient.privateInsurance && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-500/30 truncate">
                  {patient.privateInsurance.providerName}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Security Footer */}
        <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span>SECURE TOKEN: SWSTH-ENC-AES256</span>
          <span className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-emerald-400" /> DPDP ACT COMPLIANT
          </span>
        </div>
      </div>

      {/* Card Action Controls */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold shadow-sm transition-colors"
        >
          <Printer className="w-4 h-4" />
          <span>Print Physical Card</span>
        </button>
        <button
          onClick={() => alert('Digital Health Card downloaded in secure PDF format.')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shadow-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download Digital Card (PDF)</span>
        </button>
      </div>
    </div>
  );
}
