"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, ArrowLeft, RefreshCw, RotateCcw, ShieldCheck, Bell, Slack, Mail, CheckCircle2 } from "lucide-react";
import Link from "next/link";

interface DeadLetterItem {
  id: string;
  system: string;
  user: string;
  errorType: "Auth Failure" | "Schema Mismatch" | "Rate Limit Hit" | "Network Timeout" | "Validation Failure";
  payload: string;
  timestamp: string;
  status: "Parked" | "Retrying" | "Resolved" | "Rolled Back";
}

export default function CentralErrorVaultPage() {
  const { toast } = useToast();
  
  // Multi-channel settings
  const [slackAlert, setSlackAlert] = useState(true);
  const [emailAlert, setEmailAlert] = useState(false);
  const [thresholdCount, setThresholdCount] = useState("3");

  // Dead Letter Queue records
  const [dlq, setDlq] = useState<DeadLetterItem[]>([
    { id: "DLQ-882", system: "SAP S/4HANA", user: "Alexander Hamilton", errorType: "Schema Mismatch", payload: "Column MENGE expected numeric format, received string payload.", timestamp: "12 mins ago", status: "Parked" },
    { id: "DLQ-881", system: "Salesforce CRM", user: "John Doe", errorType: "Auth Failure", payload: "Federated credential signature could not resolve public key handshake.", timestamp: "45 mins ago", status: "Parked" },
    { id: "DLQ-879", system: "Rockwell MES", user: "System Automator", errorType: "Rate Limit Hit", payload: "Core API requests exceeded corporate limit threshold (60/min).", timestamp: "1 hour ago", status: "Parked" },
  ]);

  const handleManualRetry = (id: string) => {
    toast({
      title: "Initiating Backoff Retry",
      description: `Re-dispatching transaction ${id} with dynamic validation pre-pass...`,
    });
    setDlq(prev => prev.map(item => item.id === id ? { ...item, status: "Resolved" } : item));
  };

  const handleForceRollback = (id: string) => {
    toast({
      variant: "destructive",
      title: "Authoritative Rollback Initiated",
      description: `Purging transaction ${id} from staging buffer and alerting federated owner.`,
    });
    setDlq(prev => prev.map(item => item.id === id ? { ...item, status: "Rolled Back" } : item));
  };

  const saveNotificationSettings = () => {
    toast({
      title: "Notification Safeguards Saved",
      description: `Threshold set to ${thresholdCount} sequential anomalies before critical dispatch active.`,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="rounded-full bg-neutral-100">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-headline font-bold text-neutral-900">Error Vault & Dead-Letter Queue</h1>
            <p className="text-neutral-500 font-medium">Intercept failed write-backs, categorize runtime friction, and configure manual releases.</p>
          </div>
        </div>
        <Badge variant="destructive" className="font-bold uppercase text-[9px] px-3 py-1">
          Safety Intercept Microservice
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-neutral-100 rounded-[2.5rem] shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-neutral-50/50 p-8 border-b border-neutral-100">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Dead-Letter Queue (DLQ) Holds
                  </CardTitle>
                  <CardDescription>Staged transactions parked for human evaluation instead of silent drops.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow className="bg-neutral-50/20 hover:bg-transparent">
                  <TableHead className="pl-6 text-[10px] uppercase font-bold text-neutral-400">Transaction Info</TableHead>
                  <TableHead className="text-[10px] uppercase font-bold text-neutral-400">Anomaly Category</TableHead>
                  <TableHead className="text-[10px] uppercase font-bold text-neutral-400">Payload Diagnostics</TableHead>
                  <TableHead className="text-right pr-6 text-[10px] uppercase font-bold text-neutral-400">Control Options</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dlq.map((item) => (
                  <TableRow key={item.id} className="hover:bg-neutral-50/40 border-neutral-100">
                    <TableCell className="pl-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-neutral-900 text-xs">{item.id}</span>
                        <span className="text-[10px] text-neutral-400">{item.system}</span>
                        <span className="text-[9px] font-medium text-neutral-500 italic mt-0.5">{item.user}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[8px] font-bold uppercase ${
                        item.errorType === 'Auth Failure' ? 'border-red-200 text-red-600 bg-red-50' :
                        item.errorType === 'Schema Mismatch' ? 'border-amber-200 text-amber-700 bg-amber-50' :
                        'border-neutral-200 text-neutral-500'
                      }`}>
                        {item.errorType}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-[180px]">
                      <p className="text-[11px] text-neutral-600 font-mono truncate" title={item.payload}>
                        {item.payload}
                      </p>
                      <span className="text-[8px] font-bold text-neutral-400 uppercase tracking-tighter">{item.timestamp}</span>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      {item.status === "Parked" ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <Button 
                            size="sm" 
                            onClick={() => handleManualRetry(item.id)}
                            className="bg-black hover:bg-neutral-800 text-white font-bold text-[9px] uppercase h-7 px-2.5 rounded-lg gap-1"
                          >
                            <RefreshCw className="w-2.5 h-2.5" /> Retry
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleForceRollback(item.id)}
                            className="text-red-600 border-red-100 hover:bg-red-50 font-bold text-[9px] uppercase h-7 px-2 rounded-lg"
                          >
                            Purge
                          </Button>
                        </div>
                      ) : (
                        <Badge variant="outline" className={`text-[9px] uppercase font-bold ${
                          item.status === 'Resolved' ? 'border-green-200 text-green-600 bg-green-50' : 'border-neutral-200 text-neutral-400'
                        }`}>
                          {item.status}
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-6 border-b border-neutral-50">
              <CardTitle className="text-base font-headline font-bold flex items-center gap-2">
                <Bell className="w-4 h-4 text-neutral-700" />
                Notification Gateway Setup
              </CardTitle>
              <CardDescription className="text-xs">Route real-time alerts to external telemetry channels.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-xs font-bold flex items-center gap-1.5 text-neutral-800">
                      <Slack className="w-3.5 h-3.5 text-indigo-500" /> Slack Channel Alert
                    </Label>
                    <p className="text-[10px] text-neutral-400">Stream critical faults to #enterprise-ops</p>
                  </div>
                  <Switch checked={slackAlert} onCheckedChange={setSlackAlert} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-xs font-bold flex items-center gap-1.5 text-neutral-800">
                      <Mail className="w-3.5 h-3.5 text-neutral-500" /> Corporate Email Matrix
                    </Label>
                    <p className="text-[10px] text-neutral-400">Send logs directly to system administrators</p>
                  </div>
                  <Switch checked={emailAlert} onCheckedChange={setEmailAlert} />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-neutral-50">
                <Label className="text-[10px] font-bold uppercase text-neutral-400 tracking-wider">Alert Threshold Filter</Label>
                <div className="flex items-center gap-2">
                  <Input 
                    type="number" 
                    value={thresholdCount}
                    onChange={(e) => setThresholdCount(e.target.value)}
                    className="h-10 rounded-lg text-xs" 
                    placeholder="3" 
                  />
                  <span className="text-[11px] text-neutral-500 font-medium whitespace-nowrap">Sequential failures</span>
                </div>
                <p className="text-[9px] text-neutral-400 italic">Prevents alert flooding by aggregating transient anomalies.</p>
              </div>

              <Button onClick={saveNotificationSettings} className="w-full bg-neutral-900 hover:bg-black text-white rounded-xl h-10 font-bold text-xs">
                Apply Threshold Safeguards
              </Button>
            </CardContent>
          </Card>

          <div className="p-5 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3 text-amber-800 text-xs font-medium">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0" />
            <p className="leading-relaxed">
              <strong>Sovereignty Principle:</strong> Dead-letter states store transactions safely under the original user's identity parameter to enforce consistent RBAC upon manual re-dispatch.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
