'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import InteractiveHospitalMap from '@/components/hospitals/InteractiveHospitalMap';
import {
  Heart,
  Shield,
  PhoneCall,
  Activity,
  AlertTriangle,
  MapPin,
  Search,
  Navigation,
  Truck,
  Building2,
  Stethoscope,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  QrCode,
  Droplet,
  Bed,
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const { t, facilities, ambulances, currentSession, switchRole } = useApp();
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/hospitals?q=${encodeURIComponent(heroSearch)}`);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 px-4 sm:px-6 lg:px-8">
        {/* Background ambient lighting */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-primary-100/40 via-healing-50/20 to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto text-center space-y-8">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-xs text-xs font-semibold text-slate-700 animate-in fade-in slide-in-from-top-4 duration-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{t.hero.badge}</span>
            <span className="text-slate-300">|</span>
            <span className="text-primary-700 font-bold">ABDM Verified</span>
          </div>

          {/* Main Hero Heading & Subtitle */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.15]">
              {t.hero.title}
            </h1>
            <p className="text-sm sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>

          {/* Quick Search & Emergency Trigger Bar */}
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-slate-200/90 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:gap-3">
            <form onSubmit={handleHeroSearch} className="relative flex-1 flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900 font-medium"
              />
            </form>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleHeroSearch}
                className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs sm:text-sm shadow-md transition-colors whitespace-nowrap"
              >
                {t.hero.findNearMe}
              </button>

              <Link
                href="/emergency"
                className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-emergency-600 hover:bg-emergency-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-emergency-600/30 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <AlertTriangle className="w-4 h-4 animate-bounce" />
                <span>SOS (108)</span>
              </Link>
            </div>
          </div>

          {/* Live National Telemetry Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 text-left">
            <div className="bg-white/80 backdrop-blur-md p-4 sm:p-5 rounded-3xl border border-slate-200/70 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {t.hero.statsHospitals}
              </span>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                {facilities.length}+
              </p>
              <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" /> HFR Synchronized
              </span>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-4 sm:p-5 rounded-3xl border border-slate-200/70 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {t.hero.statsBeds}
              </span>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-primary-700 mt-1">
                9,400+
              </p>
              <span className="text-[11px] text-slate-500 font-medium">Real-time ICU & Oxygen</span>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-4 sm:p-5 rounded-3xl border border-slate-200/70 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {t.hero.statsAmbulances}
              </span>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-emerald-700 mt-1">
                {ambulances.length} Active
              </p>
              <span className="text-[11px] text-emerald-600 font-medium">108 ALS GPS Telemetry</span>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-4 sm:p-5 rounded-3xl border border-slate-200/70 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                {t.hero.statsPmjay}
              </span>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                27,800+
              </p>
              <span className="text-[11px] text-primary-700 font-medium">100% Cashless Hospitals</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary-700 font-mono">
            CORE PLATFORM CAPABILITIES
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
            Engineered for India&apos;s National Healthcare Scale
          </h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Strict adherence to ABDM standards, PostGIS geospatial routing, and DPDP Act privacy by design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3 hover:border-primary-300 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-600">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900">
              Verified Facility Ingestion & Discovery
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Official ABDM Health Facility Registry (HFR) data synchronization with duplicate resolution and live ICU/oxygen bed tracking.
            </p>
            <Link href="/hospitals" className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700 pt-2">
              <span>Explore Hospitals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3 hover:border-emerald-300 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900">
              Highway Smart Accident Response
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Geofenced toll plaza monitoring zones and Golden Hour trauma mobilization across NH-44, NH-48, and major expressways.
            </p>
            <Link href="/highway-response" className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 pt-2">
              <span>View Highway Grid</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3 hover:border-blue-300 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <QrCode className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900">
              Human-Readable Patient ID & EHR
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Safe identifier format <code className="text-primary-800 font-bold bg-slate-100 px-1 rounded">FACILITY-TOKEN-SEQ-PIN</code> with zero Aadhaar exposure and FHIR R4 clinical encounters.
            </p>
            <Link href="/portals/patient" className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 pt-2">
              <span>Open Patient EHR</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3 hover:border-amber-300 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <Shield className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-slate-900">
              Ayushman Bharat & Cashless Pre-Auth
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Configurable PM-JAY and state scheme eligibility checker with real-time electronic preauthorization to hospital TPA desks.
            </p>
            <Link href="/schemes" className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700 pt-2">
              <span>Check Eligibility</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Interactive Geospatial Discovery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary-900 via-primary-800 to-slate-900 rounded-4xl p-6 sm:p-10 text-white shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                GEOSPATIAL FACILITY LOCATOR
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-1">
                Discover Verified Hospitals & 24x7 Emergency Centers
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
                Filter by ICU bed availability, oxygen support, blood bank components, and turn-by-turn driving navigation.
              </p>
            </div>
            <Link
              href="/hospitals"
              className="px-5 py-2.5 rounded-2xl bg-white text-slate-900 font-bold text-xs shadow-md hover:bg-slate-100 transition-colors shrink-0"
            >
              Open Fullscreen Discovery Map →
            </Link>
          </div>

          <div className="text-slate-900">
            <InteractiveHospitalMap />
          </div>
        </div>
      </section>

      {/* 4. Unified Stakeholder Portals Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-primary-700 font-mono">
            ROLE-BASED ECOSYSTEM
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
            Dedicated Workspaces for Every Healthcare Stakeholder
          </h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Switch between authorized portals to manage encounters, bed capacities, ambulances, or claims.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { role: 'PATIENT', title: 'Patients & Families', desc: 'Longitudinal EHR, QR health card, e-prescriptions, consent manager', url: '/portals/patient' },
            { role: 'GOVT_HOSPITAL_ADMIN', title: 'Govt Hospitals', desc: 'HFR registry sync, bed occupancy, ICU capacity, PM-JAY desk', url: '/portals/govt-hospital' },
            { role: 'PRIVATE_HOSPITAL_ADMIN', title: 'Private Hospitals', desc: 'NABH empanelment, cashless preauth desk, clinical departments', url: '/portals/private-hospital' },
            { role: 'DOCTOR', title: 'Registered Doctors', desc: 'Clinical encounter signer, e-prescriptions, break-glass emergency override', url: '/portals/doctor' },
            { role: 'AMBULANCE_OPERATOR', title: '108 Ambulance Pilots', desc: 'Live GPS dispatch queue, in-transit telemetry, trauma hospital routing', url: '/portals/ambulance' },
            { role: 'INSURANCE_PROVIDER', title: 'Insurers & TPAs', desc: 'Cashless preauthorization review, claims clearinghouse, settlement audit', url: '/portals/insurance' },
            { role: 'HEALTH_ADMINISTRATOR', title: 'Health Administrators', desc: 'State/district analytics, HFR sync queue, fuzzy duplicate resolution', url: '/portals/admin' },
            { role: 'SUPER_ADMIN', title: 'Super Administrator', desc: 'National system telemetry, cryptographic audit logs, infrastructure health', url: '/portals/superadmin' },
          ].map((item) => (
            <Link
              key={item.role}
              href={item.url}
              onClick={() => switchRole(item.role as any)}
              className="p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-primary-400 hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-2 py-0.5 rounded-md font-mono">
                  {item.role.replace(/_/g, ' ')}
                </span>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-primary-700 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-primary-600 font-bold">
                <span>Open Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
