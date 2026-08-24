'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Building2,
  Bed,
  Shield,
  Activity,
  Plus,
  CheckCircle2,
  FileText,
  Clock,
  IndianRupee,
} from 'lucide-react';

export default function PrivateHospitalPortal() {
  const { facilities, claims, addClaim, currentSession, t } = useApp();

  const apolloHospital = facilities.find((f) => f.id === 'fac-apollo-chennai') || facilities[0];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-800">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  {apolloHospital.name}
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  NABH ACCREDITED & HFR
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Category: <strong>{apolloHospital.facilityType}</strong> • {apolloHospital.locality}, {apolloHospital.district}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Cashless Pre-Auth Desk Online
            </span>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-primary-600" /> Operational Beds
            </span>
            <p className="text-2xl font-bold text-slate-900">{apolloHospital.availableBeds} / {apolloHospital.totalBeds}</p>
            <span className="text-[11px] text-emerald-600 font-semibold">Real-time Patient Admissions</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-600" /> ICU Capacity
            </span>
            <p className="text-2xl font-bold text-emerald-600">{apolloHospital.icuBedsAvailable} / {apolloHospital.icuBedsTotal}</p>
            <span className="text-[11px] text-slate-500 font-semibold">Cardiac & Neuro ICU</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-blue-600" /> Insurers Empanelled
            </span>
            <p className="text-2xl font-bold text-blue-600">18 TPAs</p>
            <span className="text-[11px] text-slate-500 font-semibold">100% Cashless Gateway</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-purple-600" /> Pre-Auth Turnaround
            </span>
            <p className="text-2xl font-bold text-purple-600">&lt; 35 mins</p>
            <span className="text-[11px] text-emerald-600 font-semibold">Instant e-Approval</span>
          </div>
        </div>

        {/* Insurance Empanelment & Super Specialties */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Active Cashless Insurance Partners
            </h3>
            <div className="flex flex-wrap gap-2">
              {apolloHospital.cashlessInsurancePartners.map((ins, i) => (
                <span key={i} className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold">
                  ✓ {ins}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Advanced Clinical Specialties
            </h3>
            <div className="flex flex-wrap gap-2">
              {apolloHospital.specialties.map((spec, i) => (
                <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold">
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
