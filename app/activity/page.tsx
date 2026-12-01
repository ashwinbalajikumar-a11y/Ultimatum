
"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Terminal, ShieldCheck, Clock, User, ArrowRight, ExternalLink, Filter, EyeOff, ShieldAlert, RotateCcw, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const ACTIVITIES = [
  { id: "1", userId: "admin-123", time: "09:14", user: "Admin", action: "Queried supplier delays", apps: ["SAP", "PLM"], status: "Completed", type: 'read' },
  { id: "2", userId: "admin-123", time: "09:15", user: "Admin", action: "Identified production risk", apps: ["MES", "SAP"], status: "Inferred", type: 'read' },
  { id: "3", userId: "admin-123", time: "09:16", user: "Admin", action: "Proposed delivery update", apps: ["SAP"], status: "Awaiting Approval", type: 'write' },
  { id: "4", userId: "admin-123", time: "09:17", user: "Admin", action: "Approved SAP Write-back", apps: ["SAP"], status: "Verified", type: 'write' },
  { id: "5", userId: "system", time: "09:17", user: "System", action: "SAP Transaction ULTI-45892", apps: ["SAP"], status: "Persisted", type: 'write' },
  { id: "6", userId: "user-789", time: "10:30", user: "Standard User", action: "Checked Inventory Levels", apps: ["MES"], status: "Completed", type: 'read' },
  { id: "7", userId: "user-789", time: "11:15", user: "Standard User", action: "Requested Maintenance: Line 4", apps: ["CMMS"], status: "Drafted", type: 'write' },
];

export default function ActivityPage() {
  const { toast } = useToast();
  const [currentUser, setCurrentUser] = useState({ id: "admin-123", role: "admin", name: "Admin" });

  const toggleUser = () => {
    if (currentUser.role === 'admin') {
      setCurrentUser({ id: "user-789", role: "user", name: "Standard User" });
    } else {
      setCurrentUser({ id: "admin-123", role: "admin", name: "Admin" });
    }
  };

  const handleRollback = (id: string) => {
    toast({
      variant: "destructive",
      title: "Initiating Rollback",
      description: `Reversing transaction ${id} in authoritative stack...`,
    });
  };

  const filteredActivities = ACTIVITIES.filter(act => {
    if (currentUser.role === 'admin') return true;
    return act.userId === currentUser.id;
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className={`px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-widest ${
              currentUser.role === 'admin' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-neutral-50 text-neutral-600'
            }`}>
              {currentUser.role === 'admin' ? 'Global Admin View' : 'Personal View Only'}
            </Badge>
          </div>
          <h1 className="text-3xl font-headline font-bold">Enterprise AI Activity</h1>
          <p className="text-neutral-500 font-medium">Complete traceability of every discovery and system mutation.</p>
        </div>

        <div className="flex items-center gap-4 bg-neutral-50 p-2 rounded-2xl border border-neutral-100 shadow-sm">
          <div className="px-3 border-r border-neutral-200">
            <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Identity Context</p>
            <p className="text-xs font-bold text-neutral-900">{currentUser.name}</p>
          </div>
          <Button 
            onClick={toggleUser} 
            size="sm" 
            variant="ghost" 
            className="rounded-xl font-bold text-[10px] uppercase tracking-tighter gap-2"
          >
            <Filter className="w-3.5 h-3.5" /> Switch Persona
          </Button>
        </div>
      </div>

      <Card className="border-neutral-100 rounded-[2.5rem] shadow-sm overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-neutral-50 bg-neutral-50/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-neutral-900 rounded-xl shadow-lg">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-headline font-bold">
                  {currentUser.role === 'admin' ? 'Global Action Ledger' : 'Personal Activity Ledger'}
                </CardTitle>
                <CardDescription>
                  Verified write-back safety trail for authoritative systems.
                </CardDescription>
              </div>
            </div>
            {currentUser.role === 'admin' && (
              <div className="hidden md:flex items-center gap-2 text-green-600 text-[10px] font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" /> Full Audit Scoped
              </div>
            )}
          </div>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-neutral-50">
              <TableHead className="pl-8">Time</TableHead>
              <TableHead>User Context</TableHead>
              <TableHead>Operation</TableHead>
              <TableHead>Systems</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredActivities.length > 0 ? (
              filteredActivities.map((act) => (
                <TableRow key={act.id} className="group hover:bg-neutral-50/50 border-neutral-50 transition-colors">
                  <TableCell className="pl-8">
                    <div className="flex items-center gap-2 text-xs font-bold text-neutral-400">
                      <Clock className="w-3.5 h-3.5" /> {act.time}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        act.userId === 'system' ? 'bg-neutral-900 text-white' : 'bg-neutral-100'
                      }`}>
                        <User className={`w-4 h-4 ${act.userId === 'system' ? 'text-white' : 'text-neutral-400'}`} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-neutral-900">{act.user}</span>
                        <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-tighter">{act.userId}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-neutral-700">{act.action}</span>
                      <span className={`text-[8px] font-bold uppercase tracking-widest ${act.type === 'write' ? 'text-amber-500' : 'text-indigo-400'}`}>
                        {act.type} interaction
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {act.apps.map(app => (
                        <Badge key={app} variant="secondary" className="bg-neutral-50 text-[9px] font-bold uppercase border-neutral-100">{app}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[9px] font-bold uppercase ${
                      act.status === 'Verified' || act.status === 'Persisted' ? 'border-green-200 text-green-600 bg-green-50' :
                      act.status === 'Awaiting Approval' ? 'border-orange-200 text-orange-600 bg-orange-50' :
                      act.status === 'Inferred' ? 'border-indigo-200 text-indigo-600 bg-indigo-50' :
                      'border-neutral-200 text-neutral-500'
                    }`}>
                      {act.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    {act.type === 'write' && (act.status === 'Persisted' || act.status === 'Verified') ? (
                      <Button 
                        onClick={() => handleRollback(act.id)}
                        variant="ghost" 
                        size="sm" 
                        className="h-8 rounded-lg text-red-500 hover:text-red-600 hover:bg-red-50 font-bold text-[10px] uppercase gap-1.5"
                      >
                        <RotateCcw className="w-3 h-3" /> Rollback
                      </Button>
                    ) : (
                      <span className="text-[9px] font-bold text-neutral-300 uppercase italic">Immutable</span>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-40 text-center">
                  <div className="flex flex-col items-center justify-center text-neutral-400 gap-3">
                    <EyeOff className="w-8 h-8 opacity-20" />
                    <p className="font-headline font-bold text-sm">No activities found for this context.</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <div className="p-8 bg-neutral-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 space-y-4 max-w-xl">
          <div className="flex items-center gap-2 text-indigo-400">
            <ShieldAlert className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Safety Protocol 4.0</span>
          </div>
          <h2 className="text-2xl font-headline font-bold">Write-Back Sovereignty</h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Ultimatum guarantees that every system mutation is logged with user provenance. 
            Non-trivial writes require explicit confirmation, and all verified transactions support instant rollback within the safety window.
          </p>
        </div>
        <div className="relative z-10">
          <Button variant="secondary" className="rounded-xl font-bold h-12 px-8">
            Access Integrity Logs
          </Button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
}
