'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Shield,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  IndianRupee,
  Building2,
  Search,
  Clock,
} from 'lucide-react';

export default function InsurancePortal() {
  const { claims, updateClaimStatus, addAuditLog, currentSession, t } = useApp();

  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(claims[0]?.id || null);

  const demoClaims = claims.length > 0 ? claims : [
    {
      id: 'clm-001',
      claimNumber: 'CLM-HDFC-2026-009841',
      patientId: 'pat-rahul-01',
      patientName: 'Rahul Sharma',
      patientIdentifier: 'AIIMS-AX7Q-000184-110029',
      policyNumber: 'HD-HEALTH-2025-99841',
      insuranceProvider: 'HDFC ERGO General Insurance',
      tpaName: 'Medi Assist Insurance TPA',
      hospitalId: 'fac-aiims-delhi',
      hospitalName: 'AIIMS New Delhi',
      admissionDate: '2026-08-24',
      expectedDischargeDate: '2026-08-27',
      provisionalDiagnosis: 'Severe Coronary Artery Stenosis - Elective Angioplasty',
      estimatedCostInr: 125000,
      approvedAmountInr: 120000,
      claimType: 'CASHLESS_PREAUTH' as any,
      status: 'SUBMITTED' as any,
      documents: [
        { name: 'Initial_Clinical_Summary.pdf', url: '/documents/summary.pdf', type: 'SUMMARY' },
        { name: 'Coronary_Angiogram_Report.pdf', url: '/documents/angio.pdf', type: 'DIAGNOSTIC' },
      ],
      createdAt: '2026-08-24T18:00:00Z',
      updatedAt: '2026-08-24T18:00:00Z',
    }
  ];

  const handleApprove = (id: string, amount: number) => {
    updateClaimStatus(id, 'APPROVED', amount);
    addAuditLog({
      userId: currentSession.id,
      userName: currentSession.name,
      userRole: 'INSURANCE_PROVIDER',
      action: 'MODIFY_RECORD',
      resourceType: 'INSURANCE_PREAUTH',
      resourceId: id,
      details: `Approved cashless preauth #${id} for ₹${amount.toLocaleString('en-IN')}.`,
      ipAddress: '10.22.44.18',
    });
  };

  const handleReject = (id: string) => {
    updateClaimStatus(id, 'REJECTED');
    addAuditLog({
      userId: currentSession.id,
      userName: currentSession.name,
      userRole: 'INSURANCE_PROVIDER',
      action: 'MODIFY_RECORD',
      resourceType: 'INSURANCE_PREAUTH',
      resourceId: id,
      details: `Rejected cashless preauth #${id}.`,
      ipAddress: '10.22.44.18',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-800">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  National Health Claims Exchange (NHCX) / TPA Desk
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">
                  CASHLESS CLEARINGHOUSE
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Authorized Insurer Desk: <strong>HDFC ERGO & Medi Assist TPA</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Standard Cashless TAT: &lt; 60 mins
            </span>
          </div>
        </div>

        {/* Claims Table & Review Window */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Claims List */}
          <div className="lg:col-span-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary-600" />
              Incoming Cashless Pre-Authorization Requests ({demoClaims.length})
            </h3>

            <div className="space-y-3">
              {demoClaims.map((claim) => (
                <div
                  key={claim.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <strong className="text-slate-900 text-sm">{claim.patientName}</strong>
                      <span className="font-mono text-slate-500 font-bold">({claim.patientIdentifier})</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          claim.status === 'APPROVED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : claim.status === 'REJECTED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {claim.status}
                      </span>
                    </div>
                    <p className="text-slate-600">
                      Hospital: <strong>{claim.hospitalName}</strong> • Policy: <span className="font-mono">{claim.policyNumber}</span>
                    </p>
                    <p className="text-slate-500 text-[11px]">
                      Diagnosis: {claim.provisionalDiagnosis}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block">Requested Amount</span>
                      <strong className="text-slate-900 text-sm font-mono">
                        ₹{claim.estimatedCostInr.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    {claim.status === 'SUBMITTED' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleApprove(claim.id, claim.estimatedCostInr)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs"
                        >
                          Approve Cashless
                        </button>
                        <button
                          onClick={() => handleReject(claim.id)}
                          className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
