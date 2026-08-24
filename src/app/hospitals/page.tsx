'use client';

import React from 'react';
import InteractiveHospitalMap from '@/components/hospitals/InteractiveHospitalMap';
import { useApp } from '@/context/AppContext';
import { Building2, Shield, MapPin, CheckCircle2 } from 'lucide-react';

export default function HospitalsPage() {
  const { facilities, t } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-primary-100 text-primary-800 text-xs font-bold font-mono">
                ABDM HEALTH FACILITY REGISTRY (HFR)
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                POSTGIS GEOSPATIAL SEARCH
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 mt-2">
              National Verified Hospital Discovery & Navigation
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mt-1">
              Find official ABDM-verified government and private hospitals with live bed counts, ICU vacancies, oxygen availability, blood banks, and turn-by-turn driving directions.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <div>
              <strong className="text-xs text-emerald-950 block">Authentic Source Sync</strong>
              <span className="text-[11px] text-emerald-800">No Fake Unverified Facilities</span>
            </div>
          </div>
        </div>

        {/* Interactive Map Component */}
        <InteractiveHospitalMap />
      </div>
    </div>
  );
}
