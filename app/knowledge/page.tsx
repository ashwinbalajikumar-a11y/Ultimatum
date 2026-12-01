"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Database, FileText, Zap, ShieldCheck, CheckCircle2, AlertCircle, Clock, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const SOURCES = [
  { group: "Live Business Data", items: [
    { name: "SAP S/4HANA", type: "ERP", updated: "2m ago", status: "Connected", health: "Healthy" },
    { name: "Oracle Fusion", type: "Finance", updated: "1h ago", status: "Connected", health: "Healthy" },
    { name: "MES Core", type: "Production", updated: "Live", status: "Connected", health: "Healthy" },
  ]},
  { group: "Documents", items: [
    { name: "SharePoint", type: "Corporate", updated: "10m ago", status: "Indexed", health: "Healthy" },
    { name: "Engineering Drive", type: "DMS", updated: "4h ago", status: "Indexed", health: "Healthy" },
    { name: "Regulatory Policies", type: "Legal", updated: "1d ago", status: "Indexed", health: "Healthy" },
  ]},
  { group: "Events", items: [
    { name: "Supplier Updates", type: "SCM", updated: "5m ago", status: "Streaming", health: "Healthy" },
    { name: "Maintenance Logs", type: "EAM", updated: "12m ago", status: "Streaming", health: "Healthy" },
  ]}
];

export default function KnowledgePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-headline font-bold text-neutral-900">Enterprise Knowledge</h1>
          <p className="text-neutral-500 font-medium">Manage the sources that feed the AI intelligence layer.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input placeholder="Search knowledge sources..." className="pl-10 rounded-xl" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {SOURCES.map((section) => (
          <div key={section.group} className="space-y-4">
            <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-widest px-2">{section.group}</h2>
            <Card className="border-neutral-100 rounded-[2rem] overflow-hidden shadow-sm">
              <Table>
                <TableHeader className="bg-neutral-50/50">
                  <TableRow>
                    <TableHead className="pl-8">Source Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Permission</TableHead>
                    <TableHead>Last Sync</TableHead>
                    <TableHead className="text-right pr-8">Health</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {section.items.map((item) => (
                    <TableRow key={item.name} className="hover:bg-neutral-50/30">
                      <TableCell className="pl-8 font-bold text-neutral-900">{item.name}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-neutral-100 text-[10px] font-bold text-neutral-500 uppercase">{item.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-medium">
                          <ShieldCheck className="w-3 h-3 text-neutral-400" />
                          {item.status}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium">
                          <Clock className="w-3 h-3" />
                          {item.updated}
                        </div>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <div className="flex items-center justify-end gap-2">
                          <span className="text-[10px] font-bold text-green-600 uppercase tracking-tight">{item.health}</span>
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        ))}
      </div>

      <Card className="bg-neutral-900 rounded-[2.5rem] p-12 text-white overflow-hidden relative">
        <div className="relative z-10 space-y-6 max-w-2xl">
          <h2 className="text-3xl font-headline font-bold">Unify Your Data Silos</h2>
          <p className="text-neutral-400 text-lg leading-relaxed">
            Enterprise AI Hub creates a secure semantic mapping across your disparate systems, 
            allowing for cross-application reasoning without moving your sensitive data.
          </p>
          <div className="flex gap-4">
            <Badge variant="outline" className="border-white/20 text-white/60 px-4 py-1">No Data Duplication</Badge>
            <Badge variant="outline" className="border-white/20 text-white/60 px-4 py-1">Governed Access</Badge>
            <Badge variant="outline" className="border-white/20 text-white/60 px-4 py-1">Live Correlation</Badge>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      </Card>
    </div>
  );
}
