"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ShieldAlert, Fingerprint, Lock, ShieldCheck } from "lucide-react";

export default function SecurityPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold">Security & Access Governance</h1>
          <p className="text-neutral-500 font-medium">Control federated identity propagation and native system RBAC mapping.</p>
        </div>
        <div className="flex items-center gap-3 bg-green-50 px-4 py-2 rounded-2xl border border-green-100 shadow-sm">
          <Fingerprint className="w-5 h-5 text-green-600" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Active Guard</span>
            <span className="text-xs font-bold text-green-900">Federated Handshake: ON</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-neutral-100 rounded-[2.5rem] shadow-sm overflow-hidden">
          <CardHeader className="p-8 border-b border-neutral-50 bg-neutral-50/30">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline font-bold">Access Matrix</CardTitle>
                <CardDescription>Roles mapped to authoritative system access via native RBAC.</CardDescription>
              </div>
              <Badge variant="outline" className="border-indigo-100 bg-indigo-50 text-indigo-600 font-bold uppercase text-[9px]">
                Syncing with SSO
              </Badge>
            </div>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-8">System Role</TableHead>
                <TableHead>ERP (SAP)</TableHead>
                <TableHead>PLM</TableHead>
                <TableHead>MES</TableHead>
                <TableHead>Finance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AccessRow role="General User" erp="Read-Only" plm="Limited" mes="Limited" fin="Deny" />
              <AccessRow role="Engineer" erp="Limited" plm="Write-Back" mes="Read" fin="Deny" />
              <AccessRow role="Manager" erp="Operational" plm="Read" mes="Full" fin="Limited" />
              <AccessRow role="System Admin" erp="Full Control" plm="Full Control" mes="Full Control" fin="Full Control" />
            </TableBody>
          </Table>
          <div className="p-6 bg-indigo-50/30 text-indigo-700 text-xs font-medium flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Ultimatum propagates user identity tokens to target systems for native authorization.
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm bg-neutral-900 text-white overflow-hidden relative">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center gap-2 text-indigo-400 mb-2">
                <Lock className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Sovereignty Protocol</span>
              </div>
              <CardTitle className="text-xl font-headline font-bold">Identity Integrity</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-4 text-xs text-neutral-400 leading-relaxed">
              <p>
                Unlike standard bots, <strong>Ultimatum</strong> does not use static API keys for business operations.
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 w-5 h-5 rounded bg-white/10 flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-green-400" />
                  </div>
                  <p><strong>Zero-Elevated Privileges:</strong> AI only acts as the logged-in user.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="shrink-0 w-5 h-5 rounded bg-white/10 flex items-center justify-center">
                    <ShieldAlert className="w-3 h-3 text-amber-400" />
                  </div>
                  <p><strong>Native Enforcement:</strong> Denials occur inside the target system, not just the UI.</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="p-6 bg-neutral-50 border border-neutral-100 rounded-[2rem] text-[10px] font-bold text-neutral-400 uppercase tracking-widest leading-loose">
            "Every write operation requires a verified identity handshake across mTLS or OAuth scopes."
          </div>
        </div>
      </div>
    </div>
  );
}

function AccessRow({ role, erp, plm, mes, fin }: any) {
  return (
    <TableRow className="hover:bg-neutral-50/50">
      <TableCell className="font-bold pl-8 text-neutral-900">{role}</TableCell>
      <TableCell><StatusBadge status={erp} /></TableCell>
      <TableCell><StatusBadge status={plm} /></TableCell>
      <TableCell><StatusBadge status={mes} /></TableCell>
      <TableCell><StatusBadge status={fin} /></TableCell>
    </TableRow>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isDeny = status === 'Deny' || status === 'No';
  const isFull = status === 'Full Control' || status === 'Write-Back';
  
  const colors = 
    isFull ? 'bg-green-50 text-green-600 border-green-100' :
    isDeny ? 'bg-red-50 text-red-500 border-red-100' :
    'bg-neutral-50 text-neutral-500 border-neutral-100';
  
  return (
    <Badge variant="outline" className={`text-[9px] font-bold uppercase ${colors}`}>
      {status}
    </Badge>
  );
}
