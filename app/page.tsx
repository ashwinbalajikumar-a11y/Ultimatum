"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Database, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Search, 
  RefreshCw, 
  Workflow,
  Sparkles,
  Server,
  Layers,
  Clock,
  Terminal,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { MOCK_RECORDS, INTEGRATED_APPS } from "@/lib/mock-data";

export default function OperationalDashboard() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");

  const suggestions = [
    "Identify production risk in SAP",
    "Update Salesforce lead status",
    "Show machine downtime in Rockwell",
    "Verify SAP transaction integrity"
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-morph text-[12px]">
      {/* Hero Banner */}
      <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md text-blue-200 rounded-full text-xs font-semibold tracking-wide border border-white/10">
            <Sparkles className="w-4 h-4 text-blue-400" /> Layer 2 & 3 AI Neural Orchestrator Online
          </div>
          
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-headline font-bold tracking-tight text-white">
              Enterprise Command Center
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-normal max-w-xl leading-relaxed">
              Unify legacy ERPs, CRM databases, and industrial telemetry with conversational AI, policy-driven RBAC, and real-time execution.
            </p>
          </div>
          
          {/* Natural Language Command Bar */}
          <div className="relative group max-w-xl pt-1">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-5 h-5 text-slate-400 group-focus-within:text-blue-400 transition-colors pointer-events-none" />
              <Input 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Command the bridge... (e.g. 'Update SAP PO 45821 status')" 
                className="h-12 pl-11 pr-28 rounded-xl bg-white/10 backdrop-blur-md border-white/15 text-white placeholder:text-slate-400 focus:bg-white/15 focus:border-blue-400 text-xs transition-all shadow-inner"
              />
              <Link href={`/ask?q=${encodeURIComponent(query)}`} className="absolute right-1.5">
                <Button size="sm" className="h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-all shadow-sm flex items-center gap-1.5">
                  <span>Execute</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            {/* Quick Suggestions Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-[11px] text-slate-400 font-medium">Prompts:</span>
              {suggestions.map((s) => (
                <button 
                  key={s} 
                  onClick={() => setQuery(s)}
                  className="text-[11px] font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md border border-white/10 transition-all text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* KPI Overview Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <SummaryCard 
          label="Authoritative Bridges" 
          value="3" 
          sub="Authorized" 
          icon={<ShieldCheck className="w-6 h-6 text-blue-600" />} 
          href="/admin/applications"
          color="blue"
        />
        <SummaryCard 
          label="Knowledge Objects" 
          value="42" 
          sub="Mapped" 
          icon={<Database className="w-6 h-6 text-indigo-600" />} 
          href="/admin/knowledge"
          color="indigo"
        />
        <SummaryCard 
          label="Actions Today" 
          value="24" 
          sub="Verified" 
          icon={<Zap className="w-6 h-6 text-amber-500" />} 
          href="/activity"
          color="amber"
        />
        <SummaryCard 
          label="Anomalies" 
          value="0" 
          sub="Healthy" 
          icon={<AlertCircle className="w-6 h-6 text-emerald-500" />} 
          href="/admin/errors"
          color="emerald"
        />
      </div>

      {/* Authoritative Health Status Grid */}
      <Card className="border-slate-200/90 rounded-2xl shadow-xs overflow-hidden bg-white">
        <CardHeader className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Server className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-sm font-headline font-bold text-slate-900">Authoritative Bridge Health</CardTitle>
              </div>
              <CardDescription className="text-xs font-normal text-slate-500">
                Continuous native system handshakes with enterprise systems & SCADA gateways
              </CardDescription>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="font-medium text-xs border-slate-200 bg-white hover:bg-slate-50 gap-1.5 h-8 px-3 rounded-lg" 
              onClick={() => toast({ title: "Verifying Bridges", description: "Re-verifying secure federated tunnels..." })}
            >
              <RefreshCw className="w-4 h-4" /> Recheck Endpoints
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          <HealthItem 
            name="SAP S/4HANA" 
            status="Connected" 
            system="ERP Authority" 
            protocol="SQL (Relational)"
            latency="18ms"
          />
          <HealthItem 
            name="Salesforce CRM" 
            status="Connected" 
            system="CRM Authority" 
            protocol="REST (Object Graph)"
            latency="42ms"
          />
          <HealthItem 
            name="Rockwell FactoryTalk" 
            status="Connected" 
            system="MES Authority" 
            protocol="OPC-UA / JSON-Path"
            latency="9ms"
          />
        </CardContent>
      </Card>

      {/* Recent Activity Snapshot & System Features */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Orchestrations */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Recent Orchestration Runs</h3>
                <p className="text-[11px] text-slate-500">Cross-system syncs and audited executions</p>
              </div>
            </div>
            <Link href="/activity">
              <Button variant="ghost" size="sm" className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 h-8 rounded-lg gap-1.5">
                View All <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="space-y-2">
            {MOCK_RECORDS.map((record) => (
              <div 
                key={record.id}
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/40 hover:bg-slate-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {record.name}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <span>TX-{record.id}0029</span>
                      <span>•</span>
                      <span>{record.updatedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="hidden sm:flex gap-1.5">
                    {record.apps.map((app) => (
                      <Badge key={app} variant="secondary" className="text-[10px] bg-white border border-slate-200 text-slate-600 px-1.5 py-0 font-mono">
                        {app}
                      </Badge>
                    ))}
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-medium">
                    {record.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Hub Navigation Cards */}
        <div className="space-y-3">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs space-y-3">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Platform Quick Hubs
            </h3>
            
            <div className="space-y-2">
              <Link href="/approvals" className="block">
                <div className="p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900 group-hover:text-blue-600">Pending Approvals</p>
                      <p className="text-[10px] text-slate-500">3 high-risk actions awaiting sign-off</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>

              <Link href="/filing" className="block">
                <div className="p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900 group-hover:text-blue-600">Filing & Archival Hub</p>
                      <p className="text-[10px] text-slate-500">Autonomous file classifier & organizer</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>

              <Link href="/admin/ai" className="block">
                <div className="p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                      <Workflow className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900 group-hover:text-blue-600">AI Model Router</p>
                      <p className="text-[10px] text-slate-500">BYOK & Genkit orchestration setup</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, sub, icon, href, color }: any) {
  const bgStyles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    indigo: "bg-indigo-50 text-indigo-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <Link href={href}>
      <Card className="border-slate-200/90 rounded-2xl shadow-xs hover:shadow-sm transition-all group bg-white hover:-translate-y-0.5">
        <CardContent className="p-4 flex items-center gap-3.5">
          <div className={`p-3 rounded-xl ${bgStyles[color] || 'bg-slate-50 text-slate-700'} group-hover:scale-105 transition-transform`}>
            {icon}
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-slate-900">{value}</span>
              <span className="text-[11px] font-medium text-slate-500">{sub}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function HealthItem({ name, status, system, protocol, latency }: any) {
  return (
    <div className="flex flex-col justify-between p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/30 hover:bg-slate-50/80 transition-all space-y-2.5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-xs">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-900">{name}</p>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{system}</p>
          </div>
        </div>
        <Badge variant="outline" className="text-[10px] font-semibold border-emerald-200 text-emerald-700 bg-emerald-50 px-2 py-0.5">
          {status}
        </Badge>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-500">
        <span className="font-mono text-[10px]">{protocol}</span>
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-600">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          {latency}
        </div>
      </div>
    </div>
  );
}
