'use client';

import React from 'react';
import EmergencySosModal from '@/components/emergency/EmergencySosModal';
import { useApp } from '@/context/AppContext';
import { AlertTriangle, Phone, Radio, Shield } from 'lucide-react';

export default function EmergencyPage() {
  const { t } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Top Emergency Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emergency-100 text-emergency-800 text-xs font-extrabold font-mono border border-emergency-200">
            <Radio className="w-3.5 h-3.5 text-emergency-600 animate-ping" />
            24x7 NATIONAL EMERGENCY GRID (108 / 112)
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900">
            Emergency SOS & Trauma Response Gateway
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Immediate GPS telemetry dispatch to nearest Advanced Life Support (ALS) ambulances and Level-1 trauma centers under the Golden Hour protocol.
          </p>
        </div>

        {/* Emergency Modal / Console */}
        <EmergencySosModal />
      </div>
    </div>
  );
}
