'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Truck,
  Activity,
  Navigation,
  Phone,
  Clock,
  Heart,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Radio,
} from 'lucide-react';

export default function AmbulancePortal() {
  const { ambulances, emergencyIncidents, setAmbulances, currentSession, t } = useApp();

  const currentAmbulance = ambulances[0];
  const [currentStatus, setCurrentStatus] = useState<string>(currentAmbulance.status);

  // In-Transit Patient Telemetry
  const [transitVitals, setTransitVitals] = useState({
    bp: '118/76',
    hr: '84',
    spo2: '97',
    gcs: '15/15',
  });

  const handleUpdateStatus = (newStatus: any) => {
    setCurrentStatus(newStatus);
    setAmbulances((prev) =>
      prev.map((a) => (a.id === currentAmbulance.id ? { ...a, status: newStatus } : a))
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emergency-100 border border-emergency-200 flex items-center justify-center text-emergency-700">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  Ambulance Command: {currentAmbulance.vehicleNumber}
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emergency-100 text-emergency-800 border border-emergency-300">
                  {currentAmbulance.ambulanceType} LIFE SUPPORT
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Pilot: <strong>{currentAmbulance.driverName}</strong> • Paramedic: <strong>{currentAmbulance.paramedicName}</strong> • Base: {currentAmbulance.currentLocationName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-emerald-600 animate-pulse" /> Live GPS Gateway Connected
            </span>
          </div>
        </div>

        {/* Dispatch Controls & Status Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 6 Cols: Unit Status & Active Emergency Telemetry */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary-600" />
                Unit Operational Status
              </h3>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { status: 'AVAILABLE', label: '🟢 Available at Base' },
                  { status: 'DISPATCHED', label: '🚨 Dispatched to Scene' },
                  { status: 'EN_ROUTE_TO_HOSPITAL', label: '🏥 Transporting to Hospital' },
                  { status: 'OFF_DUTY', label: '⚪ Off Duty / Maintenance' },
                ].map((item) => (
                  <button
                    key={item.status}
                    onClick={() => handleUpdateStatus(item.status)}
                    className={`p-3 rounded-2xl font-bold border text-left transition-all ${
                      currentStatus === item.status
                        ? 'bg-primary-600 text-white border-primary-700 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* On-Board Medical Equipment Checklist */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Verified On-Board ALS Equipment</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentAmbulance.equipment.map((eq, i) => (
                    <span key={i} className="text-[11px] bg-slate-100 text-slate-800 px-2.5 py-1 rounded-xl border border-slate-200 font-medium">
                      ✓ {eq}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* In-Transit Live Vitals Telemetry */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-600" />
                In-Transit Patient Telemetry to Trauma Ward
              </h3>
              <p className="text-xs text-slate-500">
                Live vitals are continuously streamed to the receiving emergency department.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">BP (mmHg)</span>
                  <input
                    type="text"
                    value={transitVitals.bp}
                    onChange={(e) => setTransitVitals({ ...transitVitals, bp: e.target.value })}
                    className="w-full font-bold text-sm bg-transparent border-b border-slate-300 focus:outline-none"
                  />
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Heart Rate (bpm)</span>
                  <input
                    type="text"
                    value={transitVitals.hr}
                    onChange={(e) => setTransitVitals({ ...transitVitals, hr: e.target.value })}
                    className="w-full font-bold text-sm bg-transparent border-b border-slate-300 focus:outline-none"
                  />
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">SpO2 (%)</span>
                  <input
                    type="text"
                    value={transitVitals.spo2}
                    onChange={(e) => setTransitVitals({ ...transitVitals, spo2: e.target.value })}
                    className="w-full font-bold text-sm bg-transparent border-b border-slate-300 focus:outline-none"
                  />
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Glasgow Coma Scale</span>
                  <input
                    type="text"
                    value={transitVitals.gcs}
                    onChange={(e) => setTransitVitals({ ...transitVitals, gcs: e.target.value })}
                    className="w-full font-bold text-sm bg-transparent border-b border-slate-300 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Active Emergency Queue & Route Navigation */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emergency-600" />
              Active Dispatch Navigation Queue
            </h3>

            <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono text-emerald-400 font-bold">INCIDENT #SOS-2026-88194</span>
                <span className="text-xs bg-emergency-600 px-2 py-0.5 rounded-full font-bold">CRITICAL</span>
              </div>
              <div>
                <h4 className="text-base font-bold text-white">NH-44 Highway Collision (KM 82)</h4>
                <p className="text-xs text-slate-300 mt-0.5">Location: Near Jadcherla Toll Plaza, Mahabubnagar</p>
                <p className="text-xs text-amber-300 mt-1">Caller: 108 Emergency Toll Operator • Victims: 2</p>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => window.open('https://www.google.com/maps', '_blank')}
                  className="flex-1 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Start Turn-By-Turn GPS Route</span>
                </button>
                <a
                  href="tel:108"
                  className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Hospital</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
