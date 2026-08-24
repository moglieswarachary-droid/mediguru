'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  ShieldCheck,
  Activity,
  AlertTriangle,
  FileText,
  UserCheck,
  Server,
  Lock,
  Globe,
  Database,
  Radio,
} from 'lucide-react';

export default function SuperAdminPortal() {
  const { auditLogs, facilities, ambulances, emergencyIncidents, currentSession } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Superadmin Header */}
        <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-600 to-emerald-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-white">
                  National Healthcare Command & Telemetry Console
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  LEVEL-5 ROOT ADMIN
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Ministry of Health & Family Welfare • National Digital Health Architecture
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>All Pan-India Nodes Operational</span>
          </div>
        </div>

        {/* System Architecture Health Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-primary-600" /> PostgreSQL + PostGIS Cluster
            </span>
            <p className="text-2xl font-bold text-slate-900">0.42 ms latency</p>
            <span className="text-[11px] text-emerald-600 font-semibold">Spatial Indexes Active</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Server className="w-4 h-4 text-emerald-600" /> Redis Pub/Sub Queue
            </span>
            <p className="text-2xl font-bold text-emerald-600">Zero Backlog</p>
            <span className="text-[11px] text-slate-500 font-semibold">Emergency SOS Prioritized</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-blue-600" /> WebSockets Dispatch Hub
            </span>
            <p className="text-2xl font-bold text-blue-600">100% Uptime</p>
            <span className="text-[11px] text-slate-500 font-semibold">Live Highway Telemetry</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-purple-600" /> DPDP Audit Log Stream
            </span>
            <p className="text-2xl font-bold text-purple-600">{auditLogs.length} Events</p>
            <span className="text-[11px] text-emerald-600 font-semibold">Immutable Append-Only</span>
          </div>
        </div>

        {/* Real-time National Audit Log Stream */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary-600" />
                Immutable DPDP & ABDM Access Audit Trail
              </h3>
              <p className="text-xs text-slate-500">
                Full cryptographic traceability of every clinical record view, prescription generation, and break-glass emergency override.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
              Real-time Feed
            </span>
          </div>

          <div className="space-y-2.5">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-400 text-[10px]">{log.timestamp}</span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        log.action === 'BREAK_GLASS_ACCESS'
                          ? 'bg-red-100 text-red-800'
                          : log.action === 'DISPATCH_EMERGENCY'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-primary-100 text-primary-800'
                      }`}
                    >
                      {log.action}
                    </span>
                    <strong className="text-slate-900">{log.userName}</strong>
                    <span className="text-[11px] text-slate-500">({log.userRole})</span>
                  </div>
                  <p className="text-slate-700 font-medium text-[11px] mt-0.5">{log.details}</p>
                </div>

                <div className="text-right font-mono text-[10px] text-slate-400 shrink-0">
                  <span>IP: {log.ipAddress}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
