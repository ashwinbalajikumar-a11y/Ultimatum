
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Box, 
  Workflow, 
  Database, 
  Zap, 
  Lock, 
  ArrowRight, 
  Settings2,
  Cpu,
  ShieldCheck,
  Server,
  Sparkles,
  AlertTriangle,
  Layers,
  BookOpen
} from "lucide-react";
import Link from "next/link";

export default function AdminHubPage() {
  const ADMIN_TILES = [
    { name: "System Architecture", href: "/admin/architecture", icon: BookOpen, desc: "Visual whitepaper of the 5-layer orchestration framework", color: "text-indigo-600 bg-indigo-50" },
    { name: "AI Settings", href: "/admin/ai", icon: Sparkles, desc: "Configure global LLM providers and BYOK credentials", color: "text-primary bg-primary/5" },
    { name: "Applications", href: "/admin/applications", icon: Box, desc: "Connect ERP, PLM, and MES systems", color: "text-blue-600 bg-blue-50" },
    { name: "No-Code Builder", href: "/admin/builder", icon: Layers, desc: "Visual drag-and-drop schema mapping interface", color: "text-purple-600 bg-purple-50" },
    { name: "Error Vault & DLQ", href: "/admin/errors", icon: AlertTriangle, desc: "Central error matrix, diagnostics, and write back retry logs", color: "text-red-600 bg-red-50" },
    { name: "Integrations", href: "/admin/integrations", icon: Workflow, desc: "Manage authoritative protocol handshakes", color: "text-emerald-600 bg-emerald-50" },
    { name: "Knowledge", href: "/admin/knowledge", icon: Database, desc: "Map semantic enterprise data silos", color: "text-indigo-600 bg-indigo-50" },
    { name: "Automations", href: "/admin/automations", icon: Zap, desc: "Define autonomous execution policies", color: "text-amber-600 bg-amber-50" },
    { name: "Security & Matrix", href: "/admin/security", icon: Lock, desc: "Access matrix & role-based governance", color: "text-rose-600 bg-rose-50" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-neutral-900">System Administration</h1>
          <p className="text-neutral-500 font-medium">Global governance, visual mappings, and trust telemetry for the Ultimatum stack.</p>
        </div>
        <Badge variant="outline" className="w-fit px-4 py-1.5 rounded-full border-green-200 text-green-600 bg-green-50 font-bold gap-2">
          <ShieldCheck className="w-3 h-3" /> Admin Auth: Verified
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Gateways", val: "12/12", icon: Server, color: "text-green-600" },
          { label: "DLQ Intercepts", val: "3 Pending", icon: AlertTriangle, color: "text-amber-600" },
          { label: "Autonomous Tasks", val: "1,248", icon: Zap, color: "text-indigo-600" },
          { label: "Core Sync Health", val: "99.85%", icon: Cpu, color: "text-emerald-600" },
        ].map((stat) => (
          <Card key={stat.label} className="border-neutral-100 shadow-sm rounded-2xl bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-neutral-50 rounded-xl">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-neutral-900">{stat.val}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-6">
        <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-widest px-2">Management & Integration Architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADMIN_TILES.map((tile) => (
            <Link key={tile.name} href={tile.href}>
              <Card className="border-neutral-100 rounded-[2rem] hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer h-full bg-white">
                <CardContent className="p-8 space-y-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${tile.color}`}>
                    <tile.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-headline font-bold text-neutral-900">{tile.name}</h3>
                      {tile.name.includes("DLQ") && (
                        <Badge className="bg-red-100 text-red-700 hover:bg-red-100 text-[8px] font-bold uppercase rounded px-1.5">Action Required</Badge>
                      )}
                    </div>
                    <p className="text-xs text-neutral-500 font-medium leading-relaxed mt-1">{tile.desc}</p>
                  </div>
                  <div className="pt-2 flex items-center text-[10px] font-bold text-neutral-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    Configure Module <ArrowRight className="ml-2 w-3 h-3" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Card className="bg-neutral-900 rounded-[2.5rem] p-10 text-white overflow-hidden relative">
        <div className="relative z-10 space-y-4 max-w-xl">
          <div className="flex items-center gap-2 text-indigo-400">
            <Settings2 className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Platform Sovereignty Layer</span>
          </div>
          <h2 className="text-2xl font-headline font-bold">Immutable System Control</h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            These administration panels control real-time schema reflections, dead-letter queue backoffs, and cross-application translation parameters. Modifications apply synchronously across all scoped enterprise environments.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      </Card>
    </div>
  );
}
