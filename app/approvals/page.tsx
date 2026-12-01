
'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, ShieldAlert, Check, X, Clock, User, ArrowRight, Info, AlertTriangle, ShieldCheck } from "lucide-react";
import { MOCK_APPROVALS } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function ApprovalsPage() {
  const { toast } = useToast();
  const [approvals, setApprovals] = useState(MOCK_APPROVALS);

  const handleDecision = (id: string, decision: 'approve' | 'reject') => {
    toast({
      title: decision === 'approve' ? "Orchestration Approved" : "Request Rejected",
      description: decision === 'approve' 
        ? "Executing authoritative write-back handshake..." 
        : "Staged payload purged. Requester notified.",
      variant: decision === 'reject' ? "destructive" : "default"
    });
    setApprovals(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="px-2 py-0.5 border-amber-200 bg-amber-50 text-amber-600 font-bold text-[9px] uppercase tracking-widest">
              Human-in-the-Loop Governance
            </Badge>
          </div>
          <h1 className="text-3xl font-headline font-bold">Authoritative Approvals</h1>
          <p className="text-neutral-500 font-medium">Review and authorize pending write-back mutations across enterprise SoRs.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Pending Verification</p>
            <p className="text-2xl font-bold text-neutral-900">{approvals.length} Actions</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {approvals.length > 0 ? (
          approvals.map((app) => (
            <Card key={app.id} className="border-neutral-100 rounded-[2.5rem] shadow-sm overflow-hidden group hover:shadow-xl transition-all bg-white ring-1 ring-neutral-200/50">
              <div className="flex flex-col lg:flex-row">
                <div className="p-8 lg:w-2/3 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        app.risk === 'Critical' ? 'bg-red-50 text-red-600' :
                        app.risk === 'High' ? 'bg-orange-50 text-orange-600' : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        <ShieldAlert className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-headline font-bold text-neutral-900">{app.action}</h3>
                        <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{app.system}</p>
                      </div>
                    </div>
                    <Badge className={`${
                      app.risk === 'Critical' ? 'bg-red-600' :
                      app.risk === 'High' ? 'bg-orange-600' : 'bg-indigo-600'
                    } text-[9px] font-bold uppercase tracking-widest`}>
                      {app.risk} Risk
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-neutral-50 p-6 rounded-3xl border border-neutral-100">
                    <div className="space-y-4">
                      <div>
                        <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Requester Identity</p>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-neutral-200 flex items-center justify-center">
                            <User className="w-3 h-3 text-neutral-500" />
                          </div>
                          <span className="text-sm font-bold text-neutral-700">{app.requester}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">Time of Request</p>
                        <div className="flex items-center gap-2 text-neutral-500">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="text-xs font-medium">{app.timestamp}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Payload Delta</p>
                      <div className="space-y-2 p-4 bg-white rounded-2xl border border-neutral-100 font-mono text-[10px]">
                        {Object.entries(app.data).map(([k, v]) => (
                          <div key={k} className="flex justify-between">
                            <span className="text-neutral-400">{k}:</span>
                            <span className="text-neutral-900 font-bold">{String(v)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/3 bg-neutral-50/50 p-8 flex flex-col justify-center gap-4 border-l border-neutral-50">
                  <div className="p-4 bg-white rounded-2xl border border-neutral-100 flex gap-3 shadow-sm mb-2">
                    <Info className="w-4 h-4 text-indigo-500 shrink-0" />
                    <p className="text-[10px] text-neutral-500 font-medium leading-relaxed">
                      Approving this will instantly propagate the user's federated identity to the target system API.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      onClick={() => handleDecision(app.id, 'reject')}
                      variant="outline" 
                      className="rounded-2xl h-14 border-red-100 text-red-600 hover:bg-red-50 font-bold gap-2"
                    >
                      <X className="w-4 h-4" /> Reject
                    </Button>
                    <Button 
                      onClick={() => handleDecision(app.id, 'approve')}
                      className="rounded-2xl h-14 bg-black text-white hover:bg-neutral-800 font-bold gap-2 shadow-xl"
                    >
                      <Check className="w-4 h-4" /> Approve
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-green-50 rounded-[2.5rem] flex items-center justify-center">
              <ShieldCheck className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-xl font-headline font-bold">Queue Clean</h2>
            <p className="text-neutral-500 max-w-xs">All authoritative mutations have been verified and processed.</p>
          </div>
        )}
      </div>

      <div className="p-8 bg-neutral-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-4 max-w-xl">
          <div className="flex items-center gap-2 text-indigo-400">
            <AlertTriangle className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Safety Protocol 4.0</span>
          </div>
          <h2 className="text-2xl font-headline font-bold">Risk-Scoped Sovereignty</h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Approvals are required for all non-trivial write-back operations. High-risk actions demand a verified administrative handshake to ensure enterprise stability.
          </p>
        </div>
        <Button variant="secondary" className="rounded-xl font-bold h-12 px-8 relative z-10">
          Governance Dashboard
        </Button>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
}
