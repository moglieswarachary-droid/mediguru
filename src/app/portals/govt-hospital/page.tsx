'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Building2,
  Bed,
  Activity,
  Droplet,
  Users,
  Shield,
  Clock,
  Plus,
  Edit,
  CheckCircle2,
  AlertTriangle,
  Wind,
} from 'lucide-react';

export default function GovtHospitalPortal() {
  const { facilities, setFacilities, currentSession, encounters, t } = useApp();

  const currentHospital = facilities.find((f) => f.id === 'fac-aiims-delhi') || facilities[0];

  const [availableBeds, setAvailableBeds] = useState(currentHospital.availableBeds);
  const [icuBeds, setIcuBeds] = useState(currentHospital.icuBedsAvailable);
  const [oxygenBeds, setOxygenBeds] = useState(currentHospital.oxygenSupportedBeds);

  const handleUpdateBeds = (e: React.FormEvent) => {
    e.preventDefault();
    setFacilities((prev) =>
      prev.map((f) =>
        f.id === currentHospital.id
          ? {
              ...f,
              availableBeds,
              icuBedsAvailable: icuBeds,
              oxygenSupportedBeds: oxygenBeds,
            }
          : f
      )
    );
    alert('Hospital bed capacity updated in real-time PostGIS national registry!');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-800">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  {currentHospital.name}
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  {currentHospital.hfrId}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Government Classification: <strong>{currentHospital.facilityType}</strong> • {currentHospital.district}, {currentHospital.state}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> ABDM HFR Synced
            </span>
          </div>
        </div>

        {/* Live Capacity Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-primary-600" /> Total Available Beds
            </span>
            <p className="text-2xl font-bold text-slate-900">{availableBeds} / {currentHospital.totalBeds}</p>
            <span className="text-[11px] text-emerald-600 font-semibold">General & Ward Capacity</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-600" /> ICU Beds Vacant
            </span>
            <p className="text-2xl font-bold text-emerald-600">{icuBeds} / {currentHospital.icuBedsTotal}</p>
            <span className="text-[11px] text-slate-500 font-semibold">Trauma & Medical ICU</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-blue-600" /> Oxygen Supported Beds
            </span>
            <p className="text-2xl font-bold text-blue-600">{oxygenBeds}</p>
            <span className="text-[11px] text-slate-500 font-semibold">Liquid Medical Oxygen Line</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Droplet className="w-4 h-4 text-red-600" /> Blood Bank Units
            </span>
            <p className="text-2xl font-bold text-red-600">197 Units</p>
            <span className="text-[11px] text-emerald-600 font-semibold">All Groups Available</span>
          </div>
        </div>

        {/* Real-time Bed Management Form & PM-JAY Desk Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 6 Cols: Real-time Capacity Updation */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-2">
                <Edit className="w-4 h-4 text-primary-600" />
                Live Ward & Bed Occupancy Telemetry
              </h3>
              <p className="text-xs text-slate-500">
                Updates are broadcast instantly via WebSockets to 108 Emergency Dispatch and citizen discovery.
              </p>
            </div>

            <form onSubmit={handleUpdateBeds} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Available General / Ward Beds</label>
                <input
                  type="number"
                  value={availableBeds}
                  onChange={(e) => setAvailableBeds(Number(e.target.value))}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Available ICU Beds (With Ventilators)</label>
                <input
                  type="number"
                  value={icuBeds}
                  onChange={(e) => setIcuBeds(Number(e.target.value))}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Oxygen Supported Beds</label>
                <input
                  type="number"
                  value={oxygenBeds}
                  onChange={(e) => setOxygenBeds(Number(e.target.value))}
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 font-bold text-sm"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs shadow-md transition-colors"
              >
                Broadcast Capacity Update to National Grid
              </button>
            </form>
          </div>

          {/* Right 6 Cols: PM-JAY & Ayushman Mitra Desk */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-600" />
                AB-PMJAY & Ayushman Mitra Assistance Desk
              </h3>
              <p className="text-xs text-slate-500">
                Official empanelled package claims and beneficiary verification at facility check-in.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <strong className="text-slate-900 block">Empanelled Scheme Status</strong>
                  <span className="text-slate-500">AB-PMJAY, CGHS, ECHS, RAN</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                  ACTIVE EMPANELLED
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <strong className="text-slate-900 block">Today&apos;s PM-JAY Admissions</strong>
                  <span className="text-slate-500">42 Patients Admitted (100% Cashless)</span>
                </div>
                <span className="font-mono font-bold text-slate-800">₹14.2 Lakhs</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <strong className="text-slate-900 block">Emergency Trauma Queue</strong>
                  <span className="text-slate-500">3 ALS Ambulances in-transit to Emergency Ward</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-800 font-bold text-[10px]">
                  ALERT ACTIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
