"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Box, ExternalLink, Cpu, Database, Server, Workflow, ShieldCheck, Factory, Briefcase, Landmark, Scale, Layout } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const APPS = [
  { name: "SAP S/4HANA", category: "ERP", status: "Connected", icon: Database, desc: "Core authoritative system for finance and logistics." },
  { name: "Siemens Teamcenter", category: "PLM", status: "Connected", icon: Workflow, desc: "Engineering BOM and lifecycle management." },
  { name: "Rockwell FactoryTalk", category: "MES", status: "Connected", icon: Factory, desc: "Production execution and shop floor control." },
  { name: "Ignition", category: "SCADA", status: "Available", icon: Cpu, desc: "Industrial automation and real-time sensor data." },
  { name: "SAP Ariba", category: "Procurement", status: "Connected", icon: Landmark, desc: "Spend management and supplier collaboration." },
  { name: "Workday HCM", category: "HR", status: "Setup Required", icon: Briefcase, desc: "Human capital and talent management." },
  { name: "Ironclad", category: "Legal", status: "Available", icon: Scale, desc: "Contract lifecycle management and legal review." },
  { name: "Microsoft 365", category: "Workspace", status: "Connected", icon: Layout, desc: "Office 365, SharePoint, and Teams data." },
  { name: "MuleSoft", category: "Middleware", status: "Connected", icon: Server, desc: "Unified API and integration layer." },
];

export default function ApplicationsPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const filtered = APPS.filter(app => app.name.toLowerCase().includes(search.toLowerCase()) || app.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold">Connect Your Enterprise</h1>
          <p className="text-neutral-500 font-medium">Link MES, ERP, SCADA, and Workplace systems to the Ultimatum layer.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search systems..." 
              className="pl-10 w-64 rounded-xl border-neutral-200"
            />
          </div>
          <Button className="rounded-xl font-bold bg-black text-white hover:bg-neutral-800 gap-2">
            <Plus className="w-4 h-4" /> Register Bridge
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((app) => (
          <Card key={app.name} className="border-neutral-100 rounded-[2rem] hover:shadow-xl transition-all group overflow-hidden">
            <CardHeader className="p-8 pb-4 flex flex-row items-start justify-between">
              <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <app.icon className="w-6 h-6" />
              </div>
              <Badge variant="outline" className={`text-[9px] font-bold uppercase ${
                app.status === 'Connected' ? 'border-green-200 text-green-600 bg-green-50' :
                app.status === 'Available' ? 'border-neutral-200 text-neutral-500' :
                'border-orange-200 text-orange-600 bg-orange-50'
              }`}>
                {app.status}
              </Badge>
            </CardHeader>
            <CardContent className="p-8 pt-2 space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-headline font-bold">{app.name}</h3>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{app.category}</p>
              </div>
              <p className="text-sm text-neutral-500 leading-relaxed min-h-[40px]">{app.desc}</p>
              <div className="pt-4 border-t border-neutral-50">
                <Button 
                  variant={app.status === 'Connected' ? 'outline' : 'default'} 
                  className="w-full rounded-xl font-bold gap-2"
                  onClick={() => toast({ title: `${app.name} Handshake`, description: "Initiating secure Ultimatum protocol..." })}
                >
                  {app.status === 'Connected' ? 'Manage' : 'Connect'} 
                  {app.status !== 'Connected' && <ExternalLink className="w-3 h-3" />}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="p-12 bg-neutral-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-xl">
          <div className="flex items-center gap-2 text-green-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Enterprise Ready</span>
          </div>
          <h2 className="text-2xl font-headline font-bold">Bridge Custom Enterprise Apps</h2>
          <p className="text-neutral-400">
            Ultimatum automatically detects connection parameters from your private API documentation, SQL schemas, or SCADA protocols (OpcUA/MQTT).
          </p>
        </div>
        <Button variant="secondary" className="rounded-xl font-bold px-8 h-14 whitespace-nowrap">
          Start AI Detection
        </Button>
      </div>
    </div>
  );
}
