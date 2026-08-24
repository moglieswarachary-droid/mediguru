'use client';

import React, { useState, useEffect } from 'react';
import { HealthcareFacility } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  MapPin,
  Navigation,
  Phone,
  Bed,
  Activity,
  Shield,
  Search,
  SlidersHorizontal,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Share2,
  Calendar,
  ExternalLink,
  ChevronRight,
  Droplet,
  Wind,
  X,
  User,
  Stethoscope,
  Ticket,
  Printer,
} from 'lucide-react';
import { findNearestFacilities } from '@/lib/geospatial';

interface InteractiveHospitalMapProps {
  initialFacilities?: HealthcareFacility[];
}

export default function InteractiveHospitalMap({ initialFacilities }: InteractiveHospitalMapProps) {
  const { facilities, t, currentSession, addNotification } = useApp();
  const facilityData = initialFacilities || facilities;

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedOwnership, setSelectedOwnership] = useState('ALL');
  const [filterEmergencyOnly, setFilterEmergencyOnly] = useState(false);
  const [filterIcuOnly, setFilterIcuOnly] = useState(false);
  const [filterOxygenOnly, setFilterOxygenOnly] = useState(false);
  const [filterBloodBankOnly, setFilterBloodBankOnly] = useState(false);
  const [filterPmjayOnly, setFilterPmjayOnly] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<HealthcareFacility | null>(facilityData[0] || null);
  const [viewMode, setViewMode] = useState<'MAP' | 'LIST'>('MAP');

  // Booking Modal State
  const [bookingModalFacility, setBookingModalFacility] = useState<HealthcareFacility | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState('Cardiology & Emergency');
  const [selectedDoctor, setSelectedDoctor] = useState('Prof. Dr. V. K. Paul, MD');
  const [bookingDate, setBookingDate] = useState(new Date().toISOString().split('T')[0]);
  const [bookingSlot, setBookingSlot] = useState('09:30 AM - 10:00 AM');
  const [generatedToken, setGeneratedToken] = useState<string | null>(null);

  // Simulated User Location (Default: Hyderabad coordinates, or browser GPS)
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number }>({
    lat: 17.4243,
    lon: 78.4529,
  });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        },
        () => {}
      );
    }
  }, []);

  // Filtered and Distance-Sorted Facilities
  const filteredFacilities = findNearestFacilities(userLocation.lat, userLocation.lon, facilityData, {
    emergencyOnly: filterEmergencyOnly,
    requireIcu: filterIcuOnly,
    requireOxygen: filterOxygenOnly,
    requireBloodBank: filterBloodBankOnly,
    requirePmjay: filterPmjayOnly,
  }).filter((fac) => {
    if (selectedState !== 'ALL' && fac.state !== selectedState) return false;
    if (selectedOwnership !== 'ALL' && fac.ownership !== selectedOwnership) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = fac.name.toLowerCase().includes(q);
      const matchDistrict = fac.district.toLowerCase().includes(q);
      const matchPincode = fac.pincode.includes(q);
      const matchSpecialty = fac.specialties.some((s) => s.toLowerCase().includes(q));
      if (!matchName && !matchDistrict && !matchPincode && !matchSpecialty) return false;
    }
    return true;
  });

  const states = ['ALL', ...Array.from(new Set(facilityData.map((f) => f.state)))];

  const handleOpenTurnByTurnNav = (fac: HealthcareFacility) => {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${fac.latitude},${fac.longitude}&travelmode=driving`;
    window.open(mapsUrl, '_blank');
  };

  const handleShareHospital = (fac: HealthcareFacility) => {
    if (navigator.share) {
      navigator.share({
        title: `${fac.name} - SwasthyaSetu`,
        text: `Verified Healthcare Facility: ${fac.name}, Beds: ${fac.availableBeds}, 24x7 Emergency Helpline: ${fac.emergencyHelpline}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(`${fac.name} - ${fac.address} | Phone: ${fac.phone}`);
      alert('Hospital details copied to clipboard!');
    }
  };

  const handleBookToken = (e: React.FormEvent) => {
    e.preventDefault();
    const token = `TKN-${bookingModalFacility?.name.slice(0, 4).toUpperCase() || 'SWST'}-${Math.floor(100 + Math.random() * 900)}`;
    setGeneratedToken(token);
    addNotification(
      'OPD Appointment Token Generated',
      `Token #${token} confirmed at ${bookingModalFacility?.name} for ${bookingDate} (${bookingSlot}).`,
      'success'
    );
  };

  return (
    <div className="space-y-6">
      {/* Search & Multi-Criteria Filter Header */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by hospital name, specialty (e.g. Cardiology, Trauma), city or pincode..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900"
            />
          </div>

          {/* View Switcher */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setViewMode('MAP')}
              className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl text-xs font-bold transition-colors ${
                viewMode === 'MAP'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Interactive Map
            </button>
            <button
              onClick={() => setViewMode('LIST')}
              className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-2xl text-xs font-bold transition-colors ${
                viewMode === 'LIST'
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              List View ({filteredFacilities.length})
            </button>
          </div>
        </div>

        {/* Quick Filter Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          {/* State Filter */}
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-medium focus:outline-none"
          >
            {states.map((s) => (
              <option key={s} value={s}>
                {s === 'ALL' ? 'All States / UTs' : s}
              </option>
            ))}
          </select>

          {/* Ownership Filter */}
          <select
            value={selectedOwnership}
            onChange={(e) => setSelectedOwnership(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-medium focus:outline-none"
          >
            <option value="ALL">All Ownerships (Govt & Private)</option>
            <option value="GOVERNMENT">Government Facilities Only</option>
            <option value="PRIVATE">Private Empanelled Only</option>
          </select>

          {/* Toggle Chips */}
          <button
            onClick={() => setFilterEmergencyOnly(!filterEmergencyOnly)}
            className={`px-3 py-1.5 rounded-xl font-medium border transition-colors flex items-center gap-1 ${
              filterEmergencyOnly
                ? 'bg-emergency-50 border-emergency-300 text-emergency-800 font-bold'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-emergency-600" />
            <span>24x7 Emergency</span>
          </button>

          <button
            onClick={() => setFilterIcuOnly(!filterIcuOnly)}
            className={`px-3 py-1.5 rounded-xl font-medium border transition-colors flex items-center gap-1 ${
              filterIcuOnly
                ? 'bg-primary-50 border-primary-300 text-primary-800 font-bold'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Bed className="w-3.5 h-3.5 text-primary-600" />
            <span>ICU Beds Available</span>
          </button>

          <button
            onClick={() => setFilterBloodBankOnly(!filterBloodBankOnly)}
            className={`px-3 py-1.5 rounded-xl font-medium border transition-colors flex items-center gap-1 ${
              filterBloodBankOnly
                ? 'bg-red-50 border-red-300 text-red-800 font-bold'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Droplet className="w-3.5 h-3.5 text-red-600" />
            <span>Blood Bank</span>
          </button>

          <button
            onClick={() => setFilterPmjayOnly(!filterPmjayOnly)}
            className={`px-3 py-1.5 rounded-xl font-medium border transition-colors flex items-center gap-1 ${
              filterPmjayOnly
                ? 'bg-healing-50 border-healing-300 text-healing-800 font-bold'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-healing-600" />
            <span>AB-PMJAY Empanelled</span>
          </button>
        </div>
      </div>

      {/* Main Map & Discovery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Hospital List & Selected Card */}
        <div className={`space-y-4 ${viewMode === 'LIST' ? 'lg:col-span-12' : 'lg:col-span-5'}`}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">
              Verified Facilities Found ({filteredFacilities.length})
            </h3>
            <span className="text-xs text-slate-500">Sorted by Nearest Geospatial Distance</span>
          </div>

          <div className="space-y-3.5 max-h-[700px] overflow-y-auto pr-1">
            {filteredFacilities.map((fac) => (
              <div
                key={fac.id}
                onClick={() => setSelectedFacility(fac)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedFacility?.id === fac.id
                    ? 'bg-primary-50/70 border-primary-400 shadow-md ring-2 ring-primary-500/20'
                    : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-xs'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          fac.ownership === 'GOVERNMENT'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {fac.ownership}
                      </span>
                      {fac.verificationStatus === 'OFFICIAL_HFR_VERIFIED' && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-300 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          HFR Verified
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 mt-1 leading-snug">
                      {fac.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{fac.locality}, {fac.district} - {fac.pincode}</span>
                    </p>
                  </div>

                  {/* Distance & ETA Pill */}
                  <div className="text-right shrink-0">
                    <span className="inline-block font-bold text-xs text-primary-700 bg-primary-100/80 px-2 py-1 rounded-xl">
                      {fac.distanceKm} km
                    </span>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      ~{fac.estimatedTravelTimeMin} mins
                    </p>
                  </div>
                </div>

                {/* Live Capacity Indicators */}
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs">
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <span className="text-[10px] text-slate-500 block">Available Beds</span>
                    <strong className="text-slate-900 font-bold">
                      {fac.availableBeds} / {fac.totalBeds}
                    </strong>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <span className="text-[10px] text-slate-500 block">ICU Beds</span>
                    <strong className="text-primary-700 font-bold">
                      {fac.icuBedsAvailable} available
                    </strong>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl">
                    <span className="text-[10px] text-slate-500 block">Oxygen Beds</span>
                    <strong className="text-emerald-700 font-bold">
                      {fac.oxygenSupportedBeds}
                    </strong>
                  </div>
                </div>

                {/* Specialties & Schemes */}
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {fac.specialties.slice(0, 3).map((spec, i) => (
                    <span key={i} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                      {spec}
                    </span>
                  ))}
                  {fac.empanelledSchemes.length > 0 && (
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-semibold">
                      ✓ {fac.empanelledSchemes[0]}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenTurnByTurnNav(fac);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold shadow-xs transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Navigate</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setBookingModalFacility(fac);
                      setGeneratedToken(null);
                    }}
                    className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold transition-colors"
                  >
                    <Ticket className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Book Token</span>
                  </button>

                  <a
                    href={`tel:${fac.phone}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-600" />
                    <span>Call</span>
                  </a>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShareHospital(fac);
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                    aria-label="Share Hospital"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Visual Interactive Map Canvas */}
        {viewMode === 'MAP' && (
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 h-[650px] shadow-sm flex flex-col">
              {/* Map Canvas Header Info Bar */}
              <div className="absolute top-4 left-4 right-4 z-20 bg-white/90 backdrop-blur-md rounded-2xl p-3 border border-slate-200/80 shadow-md flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="font-bold text-slate-800">
                    Live GPS Telemetry & PostGIS Spatial Layer
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 font-mono text-[11px]">
                  <span>User Lat: {userLocation.lat.toFixed(4)}</span>
                  <span>Lon: {userLocation.lon.toFixed(4)}</span>
                </div>
              </div>

              {/* Visual Map Canvas Representation */}
              <div className="flex-1 relative bg-slate-900 overflow-hidden flex items-center justify-center">
                {/* SVG Geospatial Grid & Pins */}
                <svg className="w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0284c7" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* Map Center Overlay with Facility Pins */}
                <div className="absolute inset-0 p-8 flex flex-col items-center justify-center">
                  <div className="relative w-full h-full max-w-lg max-h-[480px] bg-slate-800/60 rounded-3xl border border-slate-700/50 p-6 flex flex-col justify-between backdrop-blur-sm">
                    {/* User Origin Pin */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                      <div className="w-8 h-8 rounded-full bg-primary-500 border-4 border-white shadow-xl flex items-center justify-center text-white animate-pulse">
                        <Navigation className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-white bg-slate-900/90 px-2 py-0.5 rounded-full shadow mt-1">
                        Your Current Location
                      </span>
                    </div>

                    {/* Facility Nodes scattered visually around origin */}
                    {filteredFacilities.slice(0, 6).map((fac, idx) => {
                      const angles = [30, 90, 150, 210, 270, 330];
                      const rad = (angles[idx] * Math.PI) / 180;
                      const distRadius = 110 + idx * 25;
                      const posX = 50 + (Math.cos(rad) * distRadius) / 6;
                      const posY = 50 + (Math.sin(rad) * distRadius) / 6;

                      const isSelected = selectedFacility?.id === fac.id;

                      return (
                        <div
                          key={fac.id}
                          style={{
                            position: 'absolute',
                            left: `${posX}%`,
                            top: `${posY}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                          onClick={() => setSelectedFacility(fac)}
                          className="cursor-pointer group flex flex-col items-center z-20"
                        >
                          <div
                            className={`w-7 h-7 rounded-2xl flex items-center justify-center text-white font-bold text-xs shadow-lg transition-transform group-hover:scale-125 ${
                              isSelected
                                ? 'bg-emergency-600 ring-4 ring-emergency-400 scale-125'
                                : fac.ownership === 'GOVERNMENT'
                                ? 'bg-emerald-600'
                                : 'bg-primary-600'
                            }`}
                          >
                            <MapPin className="w-4 h-4" />
                          </div>
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-md shadow whitespace-nowrap mt-1 ${
                              isSelected
                                ? 'bg-emergency-600 text-white'
                                : 'bg-slate-900/90 text-slate-200 group-hover:bg-primary-600'
                            }`}
                          >
                            {fac.name.split(' ')[0]} ({fac.distanceKm} km)
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Floating Selected Facility Detail Panel */}
                {selectedFacility && (
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-slate-200 shadow-xl z-30 animate-in slide-in-from-bottom-4 duration-150">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-primary-700 bg-primary-100 px-2 py-0.5 rounded-full">
                            {selectedFacility.ownership}
                          </span>
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            ✓ {selectedFacility.verificationStatus}
                          </span>
                        </div>
                        <h4 className="font-bold text-base text-slate-900 mt-1">
                          {selectedFacility.name}
                        </h4>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {selectedFacility.address}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-sm font-bold text-primary-700">
                          {selectedFacility.distanceKm} km
                        </span>
                        <p className="text-xs text-slate-500">
                          ~{selectedFacility.estimatedTravelTimeMin} mins drive
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t border-slate-100 text-xs">
                      <div className="bg-slate-50 p-1.5 rounded-lg text-center">
                        <span className="text-[10px] text-slate-500 block">Available Beds</span>
                        <strong className="text-slate-900">{selectedFacility.availableBeds}</strong>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg text-center">
                        <span className="text-[10px] text-slate-500 block">ICU Beds</span>
                        <strong className="text-primary-700">{selectedFacility.icuBedsAvailable}</strong>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg text-center">
                        <span className="text-[10px] text-slate-500 block">Oxygen Beds</span>
                        <strong className="text-emerald-700">{selectedFacility.oxygenSupportedBeds}</strong>
                      </div>
                      <div className="bg-slate-50 p-1.5 rounded-lg text-center">
                        <span className="text-[10px] text-slate-500 block">Emergency</span>
                        <strong className="text-emergency-700">24x7 Active</strong>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => handleOpenTurnByTurnNav(selectedFacility)}
                        className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors"
                      >
                        <Navigation className="w-4 h-4" />
                        <span>Start GPS Navigation</span>
                      </button>

                      <button
                        onClick={() => {
                          setBookingModalFacility(selectedFacility);
                          setGeneratedToken(null);
                        }}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
                      >
                        <Ticket className="w-4 h-4" />
                        <span>Book OPD Token</span>
                      </button>

                      <a
                        href={`tel:${selectedFacility.phone}`}
                        className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* OPD Token & Appointment Booking Modal */}
      {bookingModalFacility && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-primary-700 bg-primary-50 px-2 py-0.5 rounded font-mono">
                  NATIONAL OPD QUEUE & TOKEN SYSTEM
                </span>
                <h3 className="text-lg font-bold font-display text-slate-900 mt-1">
                  Book Token at {bookingModalFacility.name}
                </h3>
              </div>
              <button
                onClick={() => setBookingModalFacility(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* If Token Generated */}
            {generatedToken ? (
              <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-emerald-950">OPD Consultation Token Confirmed</h4>
                <div className="p-3 bg-white rounded-xl border border-emerald-300 font-mono text-xl font-bold text-emerald-700">
                  {generatedToken}
                </div>
                <p className="text-xs text-emerald-900 leading-snug">
                  Beneficiary: <strong>{currentSession.name}</strong> • Slot: <strong>{bookingSlot}</strong> ({bookingDate}) • Dept: {selectedDepartment}
                </p>
                <button
                  onClick={() => setBookingModalFacility(null)}
                  className="mt-2 w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookToken} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Select Clinical Department</label>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    {bookingModalFacility.specialties.map((spec, i) => (
                      <option key={i} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Consulting Doctor / RMP</label>
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                  >
                    <option value="Prof. Dr. V. K. Paul, MD, DM">Prof. Dr. V. K. Paul, MD, DM (Senior Consultant)</option>
                    <option value="Dr. C. Narsimhan, MD, DM">Dr. C. Narsimhan, MD, DM (Chief Specialist)</option>
                    <option value="Dr. Ramesh Sharma, MS">Dr. Ramesh Sharma, MS (Trauma & Ortho)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Preferred Date</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Time Slot</label>
                    <select
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-medium"
                    >
                      <option value="09:00 AM - 09:30 AM">09:00 AM - 09:30 AM</option>
                      <option value="09:30 AM - 10:00 AM">09:30 AM - 10:00 AM</option>
                      <option value="10:30 AM - 11:00 AM">10:30 AM - 11:00 AM</option>
                      <option value="02:00 PM - 02:30 PM">02:00 PM - 02:30 PM</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Generate Digital OPD Token
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
