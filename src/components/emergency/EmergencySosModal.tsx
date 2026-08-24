'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { EmergencyEvent } from '@/types';
import {
  AlertTriangle,
  Phone,
  Navigation,
  Clock,
  Shield,
  Activity,
  Heart,
  Truck,
  CheckCircle2,
  X,
  Volume2,
} from 'lucide-react';

export default function EmergencySosModal() {
  const { activeSosEvent, triggerEmergencySos, cancelActiveSos, t, currentSession } = useApp();

  const [selectedType, setSelectedType] = useState<EmergencyEvent['emergencyType']>('ROAD_ACCIDENT');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [userCoords, setUserCoords] = useState({ lat: 17.4243, lon: 78.4529 });
  const [addressInput, setAddressInput] = useState('NH-44 Corridor / Punjagutta Highway Junction');

  // GPS Acquisition on Mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      });
    }
  }, []);

  // Countdown timer for SOS Trigger
  useEffect(() => {
    let timer: any;
    if (countdown !== null && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      setCountdown(null);
      // Trigger SOS
      triggerEmergencySos({
        emergencyType: selectedType,
        latitude: userCoords.lat,
        longitude: userCoords.lon,
        locationAddress: addressInput,
        landmark: 'Near Highway Milestone / Main Junction',
      });
    }
    return () => clearTimeout(timer);
  }, [countdown, selectedType, userCoords, addressInput, triggerEmergencySos]);

  const emergencyTypes: { type: EmergencyEvent['emergencyType']; label: string; icon: any; desc: string }[] = [
    { type: 'ROAD_ACCIDENT', label: t.emergency.roadAccident, icon: Truck, desc: 'Vehicle collision, trauma, highway injury' },
    { type: 'CARDIAC_STROKE', label: t.emergency.cardiacEmergency, icon: Heart, desc: 'Chest pain, sudden weakness, stroke' },
    { type: 'TRAUMA', label: t.emergency.traumaEmergency, icon: AlertTriangle, desc: 'Severe blood loss, fractures, falls' },
    { type: 'MATERNAL_EMERGENCY', label: t.emergency.maternalEmergency, icon: Activity, desc: 'Labor complication, acute distress' },
    { type: 'FIRE_BURN', label: t.emergency.burnEmergency, icon: AlertTriangle, desc: 'Burn injuries, electrocution' },
    { type: 'RESPIRATORY', label: t.emergency.respiratoryEmergency, icon: Activity, desc: 'Severe breathing difficulty, choking' },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* If an Emergency SOS is Currently Active */}
      {activeSosEvent ? (
        <div className="rounded-3xl bg-slate-900 text-white border-2 border-emergency-500 shadow-2xl p-6 sm:p-8 space-y-6 animate-pulse-emergency">
          {/* Active Incident Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emergency-600 flex items-center justify-center text-white shadow-lg animate-bounce">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                    EMERGENCY SOS ACTIVE
                  </h2>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emergency-500 text-white">
                    {activeSosEvent.incidentNumber}
                  </span>
                </div>
                <p className="text-xs text-emergency-300 font-medium mt-0.5">
                  108 Emergency Medical Services & Level-1 Trauma Grid Alerted
                </p>
              </div>
            </div>

            <button
              onClick={cancelActiveSos}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
            >
              Cancel / Resolve Alert
            </button>
          </div>

          {/* Golden Hour Countdown Banner */}
          <div className="bg-emergency-950/60 border border-emergency-500/40 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-emergency-400 animate-spin" />
              <div>
                <h4 className="text-sm font-bold text-white">
                  Golden Hour Life-Support Countdown Active
                </h4>
                <p className="text-xs text-emergency-200">
                  Critical medical care delivery target: under 60 minutes from incident.
                </p>
              </div>
            </div>
            <div className="text-right font-mono">
              <span className="text-2xl sm:text-3xl font-bold text-emergency-400">
                54:20
              </span>
              <span className="text-[10px] text-slate-400 block">Remaining</span>
            </div>
          </div>

          {/* Responder Dispatch Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Dispatched Ambulance Card */}
            <div className="bg-white/10 rounded-2xl p-5 border border-white/10 backdrop-blur-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Truck className="w-4 h-4" /> Dispatched ALS Ambulance
                </span>
                <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                  EN ROUTE
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-mono">
                  {activeSosEvent.assignedAmbulanceNumber}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  EMT Crew: K. Ramesh Goud (Senior EMT-P) • Contact: +91-98490-10801
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Estimated Arrival (ETA):</span>
                <strong className="text-emerald-400 font-bold text-sm">~{activeSosEvent.etaAmbulanceMin} Minutes</strong>
              </div>
              <a
                href="tel:108"
                className="w-full mt-2 flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Dispatched Pilot</span>
              </a>
            </div>

            {/* Designated Trauma Center Card */}
            <div className="bg-white/10 rounded-2xl p-5 border border-white/10 backdrop-blur-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-300 flex items-center gap-1.5">
                  <Activity className="w-4 h-4" /> Designated Trauma Center
                </span>
                <span className="text-xs font-bold bg-primary-500/20 text-primary-300 border border-primary-500/40 px-2 py-0.5 rounded-full">
                  PRE-ALERTED
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white leading-tight">
                  {activeSosEvent.assignedHospitalName}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Trauma ICU Ward Ready • Resuscitation Bay Reserved
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400">Emergency Helpline:</span>
                <strong className="text-primary-300 font-mono">108 / +91-40-2348-9000</strong>
              </div>
              <button
                onClick={() => {
                  window.open(`https://www.google.com/maps/dir/?api=1&destination=${activeSosEvent.latitude},${activeSosEvent.longitude}`, '_blank');
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-md transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Open Trauma Route in GPS Maps</span>
              </button>
            </div>
          </div>

          {/* Incident Timeline Telemetry */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Live Incident Telemetry & Audit Stream
            </h4>
            <div className="space-y-2">
              {activeSosEvent.timeline.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs">
                  <span className="text-[10px] font-mono text-slate-400 shrink-0 mt-0.5">
                    {item.time}
                  </span>
                  <div className="flex-1">
                    <p className="text-slate-200 font-medium">{item.event}</p>
                    <span className="text-[10px] text-slate-400">Actor: {item.actor}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Emergency SOS Trigger Screen */
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-lg space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emergency-100 border border-emergency-200 flex items-center justify-center text-emergency-600">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  {t.emergency.title}
                </h2>
                <p className="text-xs text-slate-500">
                  {t.emergency.subtitle}
                </p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <span className="text-[10px] font-mono text-slate-400 uppercase">GPS Gateway</span>
              <p className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> High Precision Lock
              </p>
            </div>
          </div>

          {/* Location & GPS Info */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <Navigation className="w-4 h-4 text-primary-600 shrink-0" />
              <div>
                <span className="text-slate-500 font-medium block">Current Incident Coordinates</span>
                <span className="font-mono font-bold text-slate-800">
                  Lat: {userCoords.lat.toFixed(5)}, Lon: {userCoords.lon.toFixed(5)} ({addressInput})
                </span>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-primary-700 bg-primary-100 px-3 py-1 rounded-full shrink-0">
              Nearest 108 Base: ~4.2 km
            </span>
          </div>

          {/* Incident Type Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
              {t.emergency.selectType}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {emergencyTypes.map((item) => (
                <div
                  key={item.type}
                  onClick={() => setSelectedType(item.type)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    selectedType === item.type
                      ? 'bg-emergency-50 border-emergency-500 shadow-md ring-2 ring-emergency-500/20'
                      : 'bg-white border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon
                      className={`w-5 h-5 ${
                        selectedType === item.type ? 'text-emergency-600' : 'text-slate-500'
                      }`}
                    />
                    <h4 className="font-bold text-xs text-slate-900">{item.label}</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 pl-7">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Trigger Button & 3-Second Abort Controller */}
          <div className="pt-4 border-t border-slate-100 text-center space-y-3">
            {countdown !== null ? (
              <div className="bg-emergency-900 text-white rounded-3xl p-6 space-y-4 animate-pulse">
                <h3 className="text-xl font-bold font-display">
                  TRANSMITTING EMERGENCY SOS IN {countdown}s...
                </h3>
                <p className="text-xs text-emergency-200">
                  Transmitting GPS telemetry to National 108 Emergency Command.
                </p>
                <button
                  onClick={() => setCountdown(null)}
                  className="px-6 py-3 rounded-2xl bg-white text-emergency-900 font-bold text-sm shadow-xl hover:bg-slate-100 transition-colors"
                >
                  {t.emergency.cancelCount} (Abort Transmission)
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCountdown(3)}
                className="w-full sm:w-auto px-10 py-5 rounded-3xl bg-emergency-600 hover:bg-emergency-700 text-white font-extrabold text-lg sm:text-xl shadow-2xl shadow-emergency-600/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 mx-auto"
              >
                <AlertTriangle className="w-6 h-6 animate-bounce" />
                <span>{t.emergency.triggerSos}</span>
              </button>
            )}

            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Safety Verification: Hold button to trigger. A 3-second safety window is provided to cancel accidental triggers.
            </p>
          </div>

          {/* Quick Helpline Numbers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-center text-xs">
            <a
              href="tel:108"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold"
            >
              📞 Ambulance: 108
            </a>
            <a
              href="tel:112"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold"
            >
              🚨 National: 112
            </a>
            <a
              href="tel:14555"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold"
            >
              📑 PM-JAY: 14555
            </a>
            <a
              href="tel:1075"
              className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold"
            >
              🏥 Health: 1075
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
