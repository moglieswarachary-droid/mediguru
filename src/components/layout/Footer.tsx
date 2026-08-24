'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShieldCheck, Phone, MapPin, ExternalLink, Globe } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
      {/* Top Helpline Banner */}
      <div className="bg-primary-950/80 border-b border-primary-900/50 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emergency-600/20 border border-emergency-500/40 flex items-center justify-center text-emergency-400">
              <Phone className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <p className="text-white font-bold text-sm sm:text-base">
                National Emergency & Health Helplines (24x7 Toll-Free)
              </p>
              <p className="text-xs text-slate-400">
                Single emergency response for ambulance, police, fire, and trauma care.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono">
            <span className="px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-white font-bold">
              Ambulance: <strong className="text-emerald-400">108</strong>
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-white font-bold">
              National Emergency: <strong className="text-red-400">112</strong>
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-white font-bold">
              PM-JAY Call Center: <strong className="text-blue-400">14555</strong>
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-white font-bold">
              Health Helpline: <strong className="text-amber-400">1075</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Mandate */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-healing-500 flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-white/20" />
              </div>
              <span className="text-xl font-bold font-display text-white tracking-tight">
                SwasthyaSetu
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              SwasthyaSetu is India&apos;s unified national digital healthcare platform designed to connect citizens, hospitals, emergency responders, and schemes into one secure, interoperable health network under ABDM and Digital Personal Data Protection standards.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ABDM Health Facility Registry (HFR) Connected</span>
            </div>
          </div>

          {/* Quick Portals */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Stakeholder Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/portals/patient" className="hover:text-white transition-colors">
                  Patient Health Records
                </Link>
              </li>
              <li>
                <Link href="/portals/govt-hospital" className="hover:text-white transition-colors">
                  Govt Hospitals (HFR)
                </Link>
              </li>
              <li>
                <Link href="/portals/private-hospital" className="hover:text-white transition-colors">
                  Private Hospitals & Empanelment
                </Link>
              </li>
              <li>
                <Link href="/portals/doctor" className="hover:text-white transition-colors">
                  Registered Medical Practitioners (RMP)
                </Link>
              </li>
              <li>
                <Link href="/portals/ambulance" className="hover:text-white transition-colors">
                  108 Ambulance Dispatch Command
                </Link>
              </li>
              <li>
                <Link href="/portals/insurance" className="hover:text-white transition-colors">
                  Insurance & TPA Cashless Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Discovery */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Citizen Healthcare
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/hospitals" className="hover:text-white transition-colors">
                  Hospital & ICU Bed Discovery
                </Link>
              </li>
              <li>
                <Link href="/emergency" className="hover:text-white transition-colors">
                  Emergency SOS (108)
                </Link>
              </li>
              <li>
                <Link href="/highway-response" className="hover:text-white transition-colors">
                  National Highway Smart Response
                </Link>
              </li>
              <li>
                <Link href="/schemes" className="hover:text-white transition-colors">
                  Ayushman Bharat (PM-JAY) Eligibility
                </Link>
              </li>
              <li>
                <Link href="/telemedicine" className="hover:text-white transition-colors">
                  Authorized Telemedicine Room
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Privacy */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Standards & Legal
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <span className="block text-slate-400">ABDM FHIR R4 Specifications</span>
              </li>
              <li>
                <span className="block text-slate-400">DPDP Act Privacy By Design</span>
              </li>
              <li>
                <span className="block text-slate-400">RMP Telemedicine Practice Guidelines</span>
              </li>
              <li>
                <span className="block text-slate-400">National Health Authority Guidelines</span>
              </li>
              <li>
                <Link href="/portals/admin" className="text-primary-400 hover:underline">
                  Health Admin & Sync Portal →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} SwasthyaSetu National Digital Healthcare Platform. All Rights Reserved.</p>
          <p className="text-center sm:text-right max-w-md">
            Official government facility data is ingested via authorized ABDM/State registry synchronization. Data pending official verification is transparently flagged.
          </p>
        </div>
      </div>
    </footer>
  );
}
