"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Lock, ShieldCheck, UserCheck, EyeOff, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function SecurityPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="space-y-1">
        <h1 className="text-3xl font-headline font-bold">Security & Access</h1>
        <p className="text-neutral-500 font-medium">Control who can access what information across your enterprise.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-neutral-100 rounded-[2.5rem] shadow-sm overflow-hidden">
          <CardHeader className="p-8 border-b border-neutral-50 bg-neutral-50/30">
            <CardTitle className="text-xl font-headline font-bold">Access Matrix</CardTitle>
            <CardDescription>Roles mapped to authoritative system access</CardDescription>
          </CardHeader>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-8">Role</TableHead>
                <TableHead>ERP</TableHead>
                <TableHead>PLM</TableHead>
                <TableHead>MES</TableHead>
                <TableHead>Finance</TableHead>
                <TableHead>HR</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <AccessRow role="Employee" erp="Limited" plm="Limited" mes="Limited" fin="No" hr="Self" />
              <AccessRow role="Engineer" erp="Limited" plm="Full" mes="Read" fin="No" hr="Self" />
              <AccessRow role="Plant Manager" erp="Operational" plm="Read" mes="Full" fin="Limited" hr="Limited" />
              <AccessRow role="Finance" erp="Financial" plm="No" mes="Limited" fin="Full" hr="Self" />
            </TableBody>
          </Table>
          <div className="p-6 bg-blue-50 text-blue-700 text-xs font-medium text-center">
            Enterprise AI never gives users access to information they are not authorized to see.
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline font-bold">AI Action Policies</CardTitle>
              <CardDescription>Define what AI can actually do</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <PolicyItem level="Answer Only" desc="AI can search and answer." active />
              <PolicyItem level="Recommend" desc="AI can suggest actions." active />
              <PolicyItem level="Prepare" desc="AI can create drafts only." active />
              <PolicyItem level="Execute" desc="Action after authorization." active />
              <PolicyItem level="Automatic" desc="Approved low-risk only." />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function AccessRow({ role, erp, plm, mes, fin, hr }: any) {
  return (
    <TableRow className="hover:bg-neutral-50/50">
      <TableCell className="font-bold pl-8">{role}</TableCell>
      <TableCell><StatusBadge status={erp} /></TableCell>
      <TableCell><StatusBadge status={plm} /></TableCell>
      <TableCell><StatusBadge status={mes} /></TableCell>
      <TableCell><StatusBadge status={fin} /></TableCell>
      <TableCell><StatusBadge status={hr} /></TableCell>
    </TableRow>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors = 
    status === 'Full' || status === 'Financial' || status === 'Operational' ? 'bg-green-50 text-green-600 border-green-100' :
    status === 'No' ? 'bg-red-50 text-red-500 border-red-100' :
    'bg-neutral-50 text-neutral-500 border-neutral-100';
  
  return (
    <Badge variant="outline" className={`text-[9px] font-bold uppercase ${colors}`}>
      {status}
    </Badge>
  );
}

function PolicyItem({ level, desc, active }: any) {
  return (
    <div className={`p-4 rounded-2xl border ${active ? 'border-primary/20 bg-primary/5' : 'border-neutral-100 opacity-50'}`}>
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-bold">{level}</p>
        {active && <CheckCircle2 className="w-4 h-4 text-primary" />}
      </div>
      <p className="text-xs text-neutral-500">{desc}</p>
    </div>
  );
}
