'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { RoadSegment, TollPlaza, EmergencyEvent } from '@/types';
import {
  Truck,
  AlertTriangle,
  MapPin,
  Activity,
  Shield,
  Clock,
  Radio,
  CheckCircle2,
  Phone,
  Navigation,
  Sparkles,
  Sliders,
} from 'lucide-react';
import { isCoordinateWithinTollZone, findNearestFacilities, findNearestAmbulance } from '@/lib/geospatial';

export default function HighwayResponsePage() {
  const { roadSegments, facilities, ambulances, triggerEmergencySos, t, currentSession } = useApp();

  const [selectedRoad, setSelectedRoad] = useState<RoadSegment>(roadSegments[0]);
  const [selectedToll, setSelectedToll] = useState<TollPlaza>(roadSegments[0].tollPlazas[0]);
  const [incidentSeverity, setIncidentSeverity] = useState<'CRITICAL_GOLDEN_HOUR' | 'HIGH' | 'MEDIUM'>('CRITICAL_GOLDEN_HOUR');
  const [vehicleTypes, setVehicleTypes] = useState('Commercial Bus & Heavy Goods Truck');
  const [victimCount, setVictimCount] = useState(3);
  const [alertSource, setAlertSource] = useState<'SMART_CCTV_AI' | 'TOLL_BOOTH_OPERATOR' | 'IOT_CRASH_SENSOR' | 'CITIZEN_108_CALL'>('SMART_CCTV_AI');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedIncident, setSimulatedIncident] = useState<EmergencyEvent | null>(null);

  // Handle Highway Accident Incident Simulation / Dispatch
  const handleTriggerHighwayIncident = () => {
    setIsSimulating(true);

    setTimeout(() => {
      const incident = triggerEmergencySos({
        emergencyType: 'ROAD_ACCIDENT',
        latitude: selectedToll.latitude,
        longitude: selectedToll.longitude,
        locationAddress: `${selectedRoad.highwayCode} KM ${selectedToll.name}, Near ${selectedToll.district}, ${selectedToll.state}`,
        landmark: `Toll Plaza Monitoring Zone (${selectedToll.smartMonitoringZoneRadiusKm} km radius)`,
        roadSegmentId: selectedRoad.id,
        tollPlazaId: selectedToll.id,
      });

      setSimulatedIncident(incident);
      setIsSimulating(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-primary-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl border border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold font-mono">
                  NHAI & STATE HIGHWAYS TRAUMA GRID
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                  POSTGIS GEOSPATIAL ENGINE
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold font-display tracking-tight text-white">
                Highway Smart Accident Response Architecture
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Autonomous multi-source emergency ingestion (Toll Booths, CCTV AI, IoT crash sensors, connected vehicles, and 108 calls) with geofenced corridor monitoring and rapid Golden Hour trauma mobilization.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-md shrink-0">
              <Radio className="w-8 h-8 text-emerald-400 animate-pulse" />
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Corridor Telemetry</span>
                <strong className="text-sm text-white font-mono">3 Active Expressways</strong>
                <span className="text-xs text-emerald-400 block">Zero-Delay Dispatch</span>
              </div>
            </div>
          </div>
        </div>

        {/* Corridor Selection & Smart Monitoring Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 5 Cols: Configurable Road Segments & Toll Plaza Zones */}
          <div className="lg:col-span-5 space-y-6">
            {/* Road Segment Picker */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary-600" />
                Select National Highway Corridor
              </h3>
              <div className="space-y-2">
                {roadSegments.map((road) => (
                  <div
                    key={road.id}
                    onClick={() => {
                      setSelectedRoad(road);
                      setSelectedToll(road.tollPlazas[0]);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      selectedRoad.id === road.id
                        ? 'bg-primary-50 border-primary-500 shadow-sm ring-2 ring-primary-500/20'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-slate-900 font-mono">
                        {road.highwayCode}
                      </span>
                      <span className="text-xs font-bold text-primary-700 bg-primary-100 px-2 py-0.5 rounded-full">
                        {road.totalLengthKm} km
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-1">{road.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Span: {road.startPoint} ➔ {road.endPoint}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart Toll Plaza Monitoring Zones */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-600" />
                Geofenced Toll Plaza Response Booths
              </h3>
              <div className="space-y-2.5">
                {selectedRoad.tollPlazas.map((toll) => (
                  <div
                    key={toll.id}
                    onClick={() => setSelectedToll(toll)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      selectedToll.id === toll.id
                        ? 'bg-emerald-50 border-emerald-500 shadow-sm ring-2 ring-emerald-500/20'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-slate-900">{toll.name}</h4>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        {toll.smartMonitoringZoneRadiusKm}km Geofence
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Nearest Level-1 Trauma: <strong>{toll.nearestTraumaCenterName}</strong> ({toll.nearestTraumaDistanceKm} km)
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-600 font-mono">
                      <span>Coordinates: {toll.latitude.toFixed(4)}, {toll.longitude.toFixed(4)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Incident Ingestion Simulator & Dispatch Center */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                    <Radio className="w-5 h-5 text-emergency-600 animate-pulse" />
                    Corridor Incident Ingestion Engine
                  </h3>
                  <p className="text-xs text-slate-500">
                    Simulate real-time highway trauma alerts with nearest ALS ambulance & hospital auto-dispatch.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-xl">
                  {selectedToll.name.split(' ')[0]} Active
                </span>
              </div>

              {/* Alert Source Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Incident Telemetry Ingestion Source
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'SMART_CCTV_AI', label: 'CCTV Vision AI', desc: 'Auto Crash Detection' },
                    { id: 'TOLL_BOOTH_OPERATOR', label: 'Toll Operator', desc: 'Manual SOS Booth' },
                    { id: 'IOT_CRASH_SENSOR', label: 'Highway IoT Sensor', desc: 'Impact Barometer' },
                    { id: 'CITIZEN_108_CALL', label: '108 Citizen Call', desc: 'GPS Call Center' },
                  ].map((src) => (
                    <button
                      key={src.id}
                      onClick={() => setAlertSource(src.id as any)}
                      className={`p-2.5 rounded-xl border text-left transition-colors ${
                        alertSource === src.id
                          ? 'bg-primary-50 border-primary-500 font-bold text-primary-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="block font-bold">{src.label}</span>
                      <span className="text-[10px] text-slate-500 font-normal">{src.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Severity & Victims */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    2. Severity & Triage Protocol
                  </label>
                  <select
                    value={incidentSeverity}
                    onChange={(e) => setIncidentSeverity(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800"
                  >
                    <option value="CRITICAL_GOLDEN_HOUR">CRITICAL (Golden Hour Lifesaving Required)</option>
                    <option value="HIGH">HIGH (Major Trauma & Hemorrhage)</option>
                    <option value="MEDIUM">MEDIUM (Minor Collision / Vehicle Damage)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    3. Estimated Victims Requiring Care
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 5, 10].map((num) => (
                      <button
                        key={num}
                        onClick={() => setVictimCount(num)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${
                          victimCount === num
                            ? 'bg-emergency-600 text-white border-emergency-700 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Simulation Trigger Button */}
              <div className="pt-2">
                <button
                  disabled={isSimulating}
                  onClick={handleTriggerHighwayIncident}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-emergency-600 to-emergency-700 hover:from-emergency-700 hover:to-emergency-800 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-emergency-600/30 flex items-center justify-center gap-2.5 transition-all disabled:opacity-50"
                >
                  <AlertTriangle className="w-5 h-5 animate-bounce" />
                  <span>
                    {isSimulating ? 'Processing Geospatial Ingestion...' : 'Transmit Verified Highway Crash Event'}
                  </span>
                </button>
                <p className="text-[11px] text-slate-400 text-center mt-2">
                  Simulates immediate 108 ALS ambulance dispatch from {selectedToll.name} and alerts {selectedToll.nearestTraumaCenterName}.
                </p>
              </div>

              {/* Resulting Incident Dispatch Card */}
              {simulatedIncident && (
                <div className="bg-slate-900 text-white rounded-2xl p-5 border border-emergency-500 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase">
                        CRASH ALERT ACKNOWLEDGED
                      </span>
                      <h4 className="text-base font-bold text-white font-mono">
                        {simulatedIncident.incidentNumber}
                      </h4>
                    </div>
                    <span className="text-xs bg-emergency-600 font-bold px-2.5 py-1 rounded-full text-white">
                      GOLDEN HOUR ACTIVE
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-white/5 p-2.5 rounded-xl">
                      <span className="text-slate-400 block text-[10px]">Dispatched Ambulance</span>
                      <strong className="text-emerald-400 text-sm font-mono">
                        {simulatedIncident.assignedAmbulanceNumber} (ETA ~{simulatedIncident.etaAmbulanceMin}m)
                      </strong>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-xl">
                      <span className="text-slate-400 block text-[10px]">Pre-Alerted Trauma Ward</span>
                      <strong className="text-primary-300 text-xs truncate block">
                        {simulatedIncident.assignedHospitalName}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        window.open(`https://www.google.com/maps/dir/?api=1&destination=${simulatedIncident.latitude},${simulatedIncident.longitude}`, '_blank');
                      }}
                      className="flex-1 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Highway Route Telemetry</span>
                    </button>
                    <a
                      href="tel:108"
                      className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>108 Hotline</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
