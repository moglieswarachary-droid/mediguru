'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  HealthcareFacility,
  Patient,
  ClinicalEncounter,
  Ambulance,
  EmergencyEvent,
  RoadSegment,
  ConsentRecord,
  HealthScheme,
  InsuranceClaim,
  AuditLogEntry,
  UserRole,
} from '@/types';
import {
  INITIAL_FACILITIES,
  INITIAL_ROAD_SEGMENTS,
  INITIAL_AMBULANCES,
  INITIAL_PATIENTS,
  INITIAL_ENCOUNTERS,
  INITIAL_SCHEMES,
  INITIAL_CONSENTS,
  INITIAL_AUDIT_LOGS,
} from '@/lib/db-store';
import { UserSession, DEMO_USERS } from '@/lib/auth';
import { Language, translations, TranslationDictionary } from '@/locales';
import { AssistantMessage, generateAssistantResponse } from '@/lib/ai-assistant';
import { findNearestFacilities, findNearestAmbulance } from '@/lib/geospatial';

interface AppContextType {
  // Language & Localization
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;

  // Authentication & Role Session
  currentSession: UserSession;
  switchRole: (role: UserRole) => void;
  logout: () => void;

  // Healthcare Facilities & Geospatial
  facilities: HealthcareFacility[];
  setFacilities: React.Dispatch<React.SetStateAction<HealthcareFacility[]>>;
  roadSegments: RoadSegment[];
  ambulances: Ambulance[];
  setAmbulances: React.Dispatch<React.SetStateAction<Ambulance[]>>;

  // Patient & EHR
  patients: Patient[];
  activePatient: Patient;
  encounters: ClinicalEncounter[];
  addEncounter: (encounter: Omit<ClinicalEncounter, 'id' | 'createdAt'>) => void;
  consents: ConsentRecord[];
  addConsent: (consent: Omit<ConsentRecord, 'id' | 'grantedAt'>) => void;
  revokeConsent: (consentId: string) => void;

  // Emergency SOS & Highway Response
  emergencyIncidents: EmergencyEvent[];
  activeSosEvent: EmergencyEvent | null;
  triggerEmergencySos: (params: {
    emergencyType: EmergencyEvent['emergencyType'];
    latitude: number;
    longitude: number;
    locationAddress: string;
    landmark?: string;
    roadSegmentId?: string;
    tollPlazaId?: string;
  }) => EmergencyEvent;
  cancelActiveSos: () => void;

  // Insurance & Schemes
  schemes: HealthScheme[];
  claims: InsuranceClaim[];
  addClaim: (claim: Omit<InsuranceClaim, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateClaimStatus: (claimId: string, status: InsuranceClaim['status'], approvedAmount?: number) => void;

  // Audit Logs
  auditLogs: AuditLogEntry[];
  addAuditLog: (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void;

  // AI Assistant ("SwasthyaMitra")
  assistantMessages: AssistantMessage[];
  sendAssistantMessage: (text: string) => void;
  isAssistantOpen: boolean;
  setIsAssistantOpen: (open: boolean) => void;
  assistantPosition: { x: number; y: number };
  setAssistantPosition: (pos: { x: number; y: number }) => void;

  // Notification Toasts
  notifications: { id: string; title: string; message: string; type: 'info' | 'success' | 'emergency' | 'warning'; timestamp: string }[];
  dismissNotification: (id: string) => void;
  addNotification: (title: string, message: string, type?: 'info' | 'success' | 'emergency' | 'warning') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [facilities, setFacilities] = useState<HealthcareFacility[]>(INITIAL_FACILITIES);
  const [roadSegments] = useState<RoadSegment[]>(INITIAL_ROAD_SEGMENTS);
  const [ambulances, setAmbulances] = useState<Ambulance[]>(INITIAL_AMBULANCES);
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [encounters, setEncounters] = useState<ClinicalEncounter[]>(INITIAL_ENCOUNTERS);
  const [consents, setConsents] = useState<ConsentRecord[]>(INITIAL_CONSENTS);
  const [schemes] = useState<HealthScheme[]>(INITIAL_SCHEMES);
  const [claims, setClaims] = useState<InsuranceClaim[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [emergencyIncidents, setEmergencyIncidents] = useState<EmergencyEvent[]>([]);
  const [activeSosEvent, setActiveSosEvent] = useState<EmergencyEvent | null>(null);

  // Authentication State
  const [currentSession, setCurrentSession] = useState<UserSession>({
    ...DEMO_USERS.PATIENT,
    token: 'mock-jwt-patient-token',
    expiresAt: Date.now() + 86400000,
  });

  // Assistant State
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantPosition, setAssistantPositionState] = useState({ x: 24, y: 24 });
  const [assistantMessages, setAssistantMessages] = useState<AssistantMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      content: translations.en.assistant.welcomeMsg,
      timestamp: '10:00 AM',
      actionButtons: [
        { label: '🏥 Find Nearest 24x7 ICU', action: 'FIND_HOSPITALS' },
        { label: '📑 Check PM-JAY Eligibility', action: 'CHECK_SCHEMES' },
        { label: '🪪 View Digital Health Card', action: 'VIEW_DIGITAL_CARD' },
      ],
    },
  ]);

  // Notifications State
  const [notifications, setNotifications] = useState<
    { id: string; title: string; message: string; type: 'info' | 'success' | 'emergency' | 'warning'; timestamp: string }[]
  >([
    {
      id: 'notif-1',
      title: 'National Digital Health Platform Live',
      message: 'ABDM Health Facility Registry (HFR) synchronization active with 8 verified state nodes.',
      type: 'info',
      timestamp: 'Just now',
    },
  ]);

  // Load language and assistant position from localStorage on mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('swasthya_lang') as Language;
      if (savedLang && translations[savedLang]) {
        setLanguageState(savedLang);
      }
      const savedPos = localStorage.getItem('swasthya_assistant_pos');
      if (savedPos) {
        setAssistantPositionState(JSON.parse(savedPos));
      }
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('swasthya_lang', lang);
    } catch (e) {}
  };

  const setAssistantPosition = (pos: { x: number; y: number }) => {
    setAssistantPositionState(pos);
    try {
      localStorage.setItem('swasthya_assistant_pos', JSON.stringify(pos));
    } catch (e) {}
  };

  const t = translations[language] || translations.en;

  const switchRole = (role: UserRole) => {
    const demo = DEMO_USERS[role];
    const newSession: UserSession = {
      ...demo,
      token: `mock-jwt-${role.toLowerCase()}-token`,
      expiresAt: Date.now() + 86400000,
    };
    setCurrentSession(newSession);
    addNotification(`Switched Role to ${role.replace(/_/g, ' ')}`, `Signed in as ${demo.name}`, 'info');
  };

  const logout = () => {
    switchRole('PATIENT');
  };

  const addNotification = (
    title: string,
    message: string,
    type: 'info' | 'success' | 'emergency' | 'warning' = 'info'
  ) => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 19)]);
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const addAuditLog = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const log: AuditLogEntry = {
      ...entry,
      id: `aud-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    setAuditLogs((prev) => [log, ...prev]);
  };

  const addEncounter = (enc: Omit<ClinicalEncounter, 'id' | 'createdAt'>) => {
    const newEnc: ClinicalEncounter = {
      ...enc,
      id: `enc-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setEncounters((prev) => [newEnc, ...prev]);
    addNotification('Encounter Created & Signed', `Encounter ${newEnc.encounterNumber} added for ${newEnc.patientName}`, 'success');
    addAuditLog({
      userId: currentSession.id,
      userName: currentSession.name,
      userRole: currentSession.role,
      action: 'GENERATE_PRESCRIPTION',
      resourceType: 'PATIENT_RECORD',
      resourceId: newEnc.patientId,
      details: `Generated clinical encounter ${newEnc.encounterNumber} at ${newEnc.hospitalName}.`,
      ipAddress: '127.0.0.1 (Client App)',
    });
  };

  const addConsent = (consent: Omit<ConsentRecord, 'id' | 'grantedAt'>) => {
    const newConsent: ConsentRecord = {
      ...consent,
      id: `cons-${Date.now()}`,
      grantedAt: new Date().toISOString(),
    };
    setConsents((prev) => [newConsent, ...prev]);
    addNotification('Consent Granted', `Access granted to ${newConsent.requesterName} (${newConsent.purpose})`, 'success');
  };

  const revokeConsent = (consentId: string) => {
    setConsents((prev) =>
      prev.map((c) => (c.id === consentId ? { ...c, status: 'REVOKED' } : c))
    );
    addNotification('Consent Revoked', 'The requested party no longer has access to your health record.', 'warning');
    addAuditLog({
      userId: currentSession.id,
      userName: currentSession.name,
      userRole: currentSession.role,
      action: 'REVOKE_CONSENT',
      resourceType: 'PATIENT_RECORD',
      resourceId: consentId,
      details: `Patient revoked consent token #${consentId}.`,
      ipAddress: '127.0.0.1 (Client App)',
    });
  };

  const addClaim = (claim: Omit<InsuranceClaim, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newClaim: InsuranceClaim = {
      ...claim,
      id: `clm-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setClaims((prev) => [newClaim, ...prev]);
    addNotification('Preauthorization Submitted', `Claim #${newClaim.claimNumber} transmitted to ${newClaim.insuranceProvider}`, 'success');
  };

  const updateClaimStatus = (
    claimId: string,
    status: InsuranceClaim['status'],
    approvedAmount?: number
  ) => {
    setClaims((prev) =>
      prev.map((c) =>
        c.id === claimId
          ? {
              ...c,
              status,
              approvedAmountInr: approvedAmount ?? c.approvedAmountInr,
              updatedAt: new Date().toISOString(),
            }
          : c
      )
    );
    addNotification('Claim Status Updated', `Claim #${claimId} status changed to ${status}`, 'info');
  };

  // Emergency SOS Dispatch Workflow
  const triggerEmergencySos = (params: {
    emergencyType: EmergencyEvent['emergencyType'];
    latitude: number;
    longitude: number;
    locationAddress: string;
    landmark?: string;
    roadSegmentId?: string;
    tollPlazaId?: string;
  }): EmergencyEvent => {
    // 1. PostGIS nearest hospital discovery
    const nearestHospitals = findNearestFacilities(params.latitude, params.longitude, facilities, {
      emergencyOnly: true,
    });
    const assignedHospital = nearestHospitals[0] || facilities[0];

    // 2. PostGIS nearest ambulance dispatch
    const assignedAmbulance = findNearestAmbulance(params.latitude, params.longitude, ambulances, true) || ambulances[0];

    // Update ambulance status to DISPATCHED
    if (assignedAmbulance) {
      setAmbulances((prev) =>
        prev.map((a) =>
          a.id === assignedAmbulance.id
            ? { ...a, status: 'DISPATCHED', activeEmergencyId: `inc-${Date.now()}` }
            : a
        )
      );
    }

    const event: EmergencyEvent = {
      id: `inc-${Date.now()}`,
      incidentNumber: `SOS-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
      callerName: currentSession.name,
      callerPhone: '+91-98765-43210',
      emergencyType: params.emergencyType,
      severity: 'CRITICAL_GOLDEN_HOUR',
      latitude: params.latitude,
      longitude: params.longitude,
      locationAddress: params.locationAddress,
      landmark: params.landmark,
      roadSegmentId: params.roadSegmentId,
      tollPlazaId: params.tollPlazaId,
      status: 'DISPATCHED',
      assignedAmbulanceId: assignedAmbulance?.id,
      assignedAmbulanceNumber: assignedAmbulance?.vehicleNumber,
      assignedHospitalId: assignedHospital?.id,
      assignedHospitalName: assignedHospital?.name,
      patientCount: 1,
      reportedAt: new Date().toISOString(),
      etaAmbulanceMin: (assignedAmbulance as any)?.etaMin || 8,
      goldenHourRemainingMin: 58,
      timeline: [
        {
          time: new Date().toLocaleTimeString(),
          event: 'Emergency SOS Signal Transmitted via SwasthyaSetu GPS Gateway',
          actor: currentSession.name,
        },
        {
          time: new Date().toLocaleTimeString(),
          event: `ALS Ambulance ${assignedAmbulance?.vehicleNumber || '108'} Dispatched (Pilot: ${assignedAmbulance?.driverName || 'EMT Crew'})`,
          actor: '108 Command Dispatch Engine',
        },
        {
          time: new Date().toLocaleTimeString(),
          event: `Trauma Ward Alerted at ${assignedHospital?.name}`,
          actor: 'National Trauma Grid',
        },
      ],
    };

    setEmergencyIncidents((prev) => [event, ...prev]);
    setActiveSosEvent(event);

    addNotification(
      '🚨 EMERGENCY SOS ACTIVATED',
      `Ambulance ${event.assignedAmbulanceNumber} dispatched. Trauma hospital: ${event.assignedHospitalName}`,
      'emergency'
    );

    addAuditLog({
      userId: currentSession.id,
      userName: currentSession.name,
      userRole: currentSession.role,
      action: 'DISPATCH_EMERGENCY',
      resourceType: 'EMERGENCY_INCIDENT',
      resourceId: event.id,
      details: `Emergency SOS #${event.incidentNumber} initiated for ${event.emergencyType} at (${params.latitude}, ${params.longitude}).`,
      ipAddress: '127.0.0.1 (GPS Telemetry)',
    });

    return event;
  };

  const cancelActiveSos = () => {
    if (activeSosEvent) {
      setEmergencyIncidents((prev) =>
        prev.map((e) => (e.id === activeSosEvent.id ? { ...e, status: 'RESOLVED' } : e))
      );
      setActiveSosEvent(null);
      addNotification('SOS Cancelled / Resolved', 'Emergency alert has been marked as resolved.', 'info');
    }
  };

  const sendAssistantMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: AssistantMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setAssistantMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const resp = generateAssistantResponse(text, language, facilities);
      setAssistantMessages((prev) => [...prev, resp]);
    }, 450);
  };

  const activePatient = patients[0];

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        currentSession,
        switchRole,
        logout,
        facilities,
        setFacilities,
        roadSegments,
        ambulances,
        setAmbulances,
        patients,
        activePatient,
        encounters,
        addEncounter,
        consents,
        addConsent,
        revokeConsent,
        schemes,
        claims,
        addClaim,
        updateClaimStatus,
        auditLogs,
        addAuditLog,
        emergencyIncidents,
        activeSosEvent,
        triggerEmergencySos,
        cancelActiveSos,
        assistantMessages,
        sendAssistantMessage,
        isAssistantOpen,
        setIsAssistantOpen,
        assistantPosition,
        setAssistantPosition,
        notifications,
        dismissNotification,
        addNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
