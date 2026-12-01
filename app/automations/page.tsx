"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Zap, Shield, CheckCircle2, Play, Settings2, Plus, ArrowRight, Activity } from "lucide-react";

const POLICIES = [
  { action: "Create IT Ticket", category: "ITSM", level: "Automatic", status: "Active" },
  { action: "Update Project Note", category: "Collab", level: "Automatic", status: "Active" },
  { action: "Change Supplier Commitment", category: "ERP", level: "Manager Approval", status: "Governed" },
  { action: "Create Purchase Requisition", category: "Procurement", level: "Procurement Approval", status: "Governed" },
  { action: "Release Purchase Order", category: "Finance", level: "Always Human Approval", status: "Restricted" },
  { action: "Issue Payment", category: "Finance", level: "Always Human Approval", status: "Restricted" },
];

export default function AutomationsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-neutral-900">AI Action & Automations</h1>
          <p className="text-neutral-500 font-medium">Define what the AI can do and monitor autonomous workflows.</p>
        </div>
        <Button className="bg-black text-white rounded-xl font-bold h-12 px-6 gap-2">
          <Plus className="w-4 h-4" /> Create New Automation
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm">
            <CardHeader className="p-8 border-b border-neutral-50 bg-neutral-50/30">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-headline font-bold">Action Policies</CardTitle>
                  <CardDescription>Risk-based execution governance</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-xs font-bold gap-2">
                  <Settings2 className="w-3.5 h-3.5" /> Manage Framework
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {POLICIES.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-6 border-b border-neutral-50 last:border-0 hover:bg-neutral-50/20 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl ${
                      p.status === 'Active' ? 'bg-green-50 text-green-600' : 
                      p.status === 'Governed' ? 'bg-indigo-50 text-indigo-600' : 'bg-red-50 text-red-600'
                    }`}>
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900">{p.action}</p>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">{p.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs font-bold text-neutral-600">{p.level}</p>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">{p.status}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-lg h-8 w-8 p-0">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-headline font-bold">Automation Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <HealthStat label="Active Tasks" value="1,248" trend="+12%" icon={<Activity className="w-4 h-4" />} />
              <HealthStat label="Success Rate" value="99.8%" trend="Optimal" icon={<CheckCircle2 className="w-4 h-4" />} />
              <HealthStat label="Governed Blocks" value="42" trend="Verified" icon={<Shield className="w-4 h-4" />} />
            </CardContent>
          </Card>

          <Card className="bg-black text-white rounded-[2rem] p-8 shadow-xl">
            <h3 className="text-lg font-headline font-bold mb-4">Implementation Note</h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Automations at Level 4 (Pre-authorized) are strictly limited to low-risk, high-frequency tasks verified against enterprise policy.
            </p>
            <Button variant="secondary" className="w-full rounded-xl font-bold">View Compliance Logs</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

function HealthStat({ label, value, trend, icon }: any) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-neutral-50 rounded-lg text-neutral-600">
          {icon}
        </div>
        <p className="text-xs font-bold text-neutral-500 uppercase tracking-tight">{label}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-neutral-900">{value}</p>
        <p className="text-[10px] font-bold text-green-600">{trend}</p>
      </div>
    </div>
  );
}
