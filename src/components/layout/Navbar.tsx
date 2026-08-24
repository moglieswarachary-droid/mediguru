'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Language } from '@/locales';
import { UserRole } from '@/types';
import {
  Heart,
  Shield,
  PhoneCall,
  Activity,
  AlertTriangle,
  Globe,
  User,
  Building2,
  Stethoscope,
  Truck,
  FileText,
  UserCheck,
  ChevronDown,
  Menu,
  X,
  MapPin,
  Sparkles,
  Bell,
  CheckCircle2,
  Trash2,
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const {
    language,
    setLanguage,
    t,
    currentSession,
    switchRole,
    notifications,
    dismissNotification,
  } = useApp();

  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [isNotifMenuOpen, setIsNotifMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const langNames: Record<Language, { label: string; native: string }> = {
    en: { label: 'English', native: 'English' },
    hi: { label: 'Hindi', native: 'हिंदी' },
    te: { label: 'Telugu', native: 'తెలుగు' },
    ta: { label: 'Tamil', native: 'தமிழ்' },
  };

  const rolesList: { role: UserRole; label: string; icon: any; portalUrl: string }[] = [
    { role: 'PATIENT', label: 'Patient Portal', icon: User, portalUrl: '/portals/patient' },
    { role: 'GOVT_HOSPITAL_ADMIN', label: 'Govt Hospital Portal', icon: Building2, portalUrl: '/portals/govt-hospital' },
    { role: 'PRIVATE_HOSPITAL_ADMIN', label: 'Private Hospital Portal', icon: Building2, portalUrl: '/portals/private-hospital' },
    { role: 'DOCTOR', label: 'Doctor & RMP Portal', icon: Stethoscope, portalUrl: '/portals/doctor' },
    { role: 'AMBULANCE_OPERATOR', label: 'Ambulance 108 Dispatch', icon: Truck, portalUrl: '/portals/ambulance' },
    { role: 'INSURANCE_PROVIDER', label: 'Insurance & TPA Desk', icon: Shield, portalUrl: '/portals/insurance' },
    { role: 'HEALTH_ADMINISTRATOR', label: 'State & Health Admin', icon: Activity, portalUrl: '/portals/admin' },
    { role: 'SUPER_ADMIN', label: 'National Super Admin', icon: UserCheck, portalUrl: '/portals/superadmin' },
  ];

  const currentRoleObj = rolesList.find((r) => r.role === currentSession.role) || rolesList[0];

  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-slate-200/80 transition-all">
      {/* Top National Announcement Bar */}
      <div className="bg-slate-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-300 font-medium">
              National Health Authority (NHA) & ABDM Integrated Healthcare Architecture • Helpline: <strong className="text-emerald-300">108 / 112</strong>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-300">
            <span className="text-xs">Digital Personal Data Protection (DPDP) Act Compliant</span>
            <span className="text-emerald-400 font-medium">Pan-India HFR Verified</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-primary-700 via-primary-500 to-healing-500 flex items-center justify-center text-white shadow-md shadow-primary-500/20 group-hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 text-white fill-white/20" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-bold font-display text-slate-900 tracking-tight">
                  {t.brandName}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary-100 text-primary-800 border border-primary-200">
                  National
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium">
                {t.nationalTagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              href="/"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                pathname === '/'
                  ? 'bg-primary-50 text-primary-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              {t.nav.home}
            </Link>
            <Link
              href="/hospitals"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5 ${
                pathname.startsWith('/hospitals')
                  ? 'bg-primary-50 text-primary-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <MapPin className="w-4 h-4 text-primary-600" />
              {t.nav.findHospitals}
            </Link>
            <Link
              href="/highway-response"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5 ${
                pathname.startsWith('/highway-response')
                  ? 'bg-primary-50 text-primary-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Truck className="w-4 h-4 text-amber-600" />
              {t.nav.highwayAccident}
            </Link>
            <Link
              href="/schemes"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5 ${
                pathname.startsWith('/schemes')
                  ? 'bg-primary-50 text-primary-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Shield className="w-4 h-4 text-healing-600" />
              {t.nav.schemes}
            </Link>
            <Link
              href="/telemedicine"
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5 ${
                pathname.startsWith('/telemedicine')
                  ? 'bg-primary-50 text-primary-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Stethoscope className="w-4 h-4 text-primary-600" />
              {t.nav.telemedicine}
            </Link>
          </nav>

          {/* Right Action Tools: Notifications + Language + Portal Switcher + Emergency Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsNotifMenuOpen(!isNotifMenuOpen);
                  setIsLangMenuOpen(false);
                  setIsRoleMenuOpen(false);
                }}
                className="relative p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                aria-label="View Notifications"
              >
                <Bell className="w-4 h-4 text-slate-600" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emergency-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {notifications.length}
                  </span>
                )}
              </button>

              {isNotifMenuOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-slate-200 shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-primary-600" /> Live Platform Alerts
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {notifications.length} Total
                    </span>
                  </div>

                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1 text-xs">
                    {notifications.length === 0 ? (
                      <p className="text-center py-6 text-slate-400">No new notifications</p>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-2.5 rounded-xl border flex items-start justify-between gap-2 ${
                            notif.type === 'emergency'
                              ? 'bg-red-50 border-red-200 text-red-950 font-medium'
                              : notif.type === 'success'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                              : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        >
                          <div>
                            <strong className="block text-[11px] font-bold">{notif.title}</strong>
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{notif.message}</p>
                            <span className="text-[9px] text-slate-400 font-mono mt-1 block">{notif.timestamp}</span>
                          </div>
                          <button
                            onClick={() => dismissNotification(notif.id)}
                            className="text-slate-400 hover:text-slate-600 p-1"
                            aria-label="Dismiss alert"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsLangMenuOpen(!isLangMenuOpen);
                  setIsRoleMenuOpen(false);
                  setIsNotifMenuOpen(false);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm"
                aria-label="Select Language"
              >
                <Globe className="w-4 h-4 text-primary-600" />
                <span className="font-semibold">{langNames[language].native}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-2xl bg-white border border-slate-200 shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                  {(['en', 'hi', 'te', 'ta'] as Language[]).map((langKey) => (
                    <button
                      key={langKey}
                      onClick={() => {
                        setLanguage(langKey);
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm flex items-center justify-between transition-colors ${
                        language === langKey
                          ? 'bg-primary-50 text-primary-700 font-bold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{langNames[langKey].native}</span>
                      <span className="text-[11px] text-slate-400 font-normal">
                        {langNames[langKey].label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Portal & Role Switcher */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsRoleMenuOpen(!isRoleMenuOpen);
                  setIsLangMenuOpen(false);
                  setIsNotifMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-primary-200 bg-primary-50/80 text-primary-900 text-xs sm:text-sm font-medium hover:bg-primary-100/80 transition-colors shadow-sm"
              >
                <currentRoleObj.icon className="w-4 h-4 text-primary-700" />
                <span className="font-semibold hidden md:inline truncate max-w-[120px]">
                  {currentRoleObj.label}
                </span>
                <span className="font-semibold md:hidden">Portal</span>
                <ChevronDown className="w-3.5 h-3.5 text-primary-600" />
              </button>

              {isRoleMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Active User Session
                    </p>
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {currentSession.name}
                    </p>
                    <p className="text-[11px] text-primary-600 font-medium">
                      {currentSession.role.replace(/_/g, ' ')}
                    </p>
                  </div>
                  <div className="py-1">
                    <p className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Switch Role Portal
                    </p>
                    {rolesList.map((item) => (
                      <Link
                        key={item.role}
                        href={item.portalUrl}
                        onClick={() => {
                          switchRole(item.role);
                          setIsRoleMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2.5 transition-colors ${
                          currentSession.role === item.role
                            ? 'bg-primary-50 text-primary-800 font-bold border border-primary-200/60'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <item.icon className="w-4 h-4 text-primary-600" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Global Emergency Button */}
            <Link
              href="/emergency"
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-emergency-600 hover:bg-emergency-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emergency-600/30 hover:scale-105 active:scale-95 transition-all"
            >
              <AlertTriangle className="w-4 h-4 animate-bounce" />
              <span>SOS (108)</span>
            </Link>

            {/* Mobile Nav Toggle */}
            <button
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Toggle navigation"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileNavOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 animate-in slide-in-from-top-4 duration-150">
          <Link
            href="/"
            onClick={() => setIsMobileNavOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {t.nav.home}
          </Link>
          <Link
            href="/hospitals"
            onClick={() => setIsMobileNavOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {t.nav.findHospitals}
          </Link>
          <Link
            href="/highway-response"
            onClick={() => setIsMobileNavOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {t.nav.highwayAccident}
          </Link>
          <Link
            href="/schemes"
            onClick={() => setIsMobileNavOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {t.nav.schemes}
          </Link>
          <Link
            href="/telemedicine"
            onClick={() => setIsMobileNavOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {t.nav.telemedicine}
          </Link>
          <div className="pt-2 border-t border-slate-100">
            <p className="px-3 text-xs font-semibold text-slate-400 uppercase">My Role Portal</p>
            <Link
              href={currentRoleObj.portalUrl}
              onClick={() => setIsMobileNavOpen(false)}
              className="block mt-1 px-3 py-2 rounded-xl text-sm font-bold text-primary-700 bg-primary-50"
            >
              Open {currentRoleObj.label} →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
