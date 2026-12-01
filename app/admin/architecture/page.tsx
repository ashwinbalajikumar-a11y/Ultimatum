
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Layers, 
  MessageSquare, 
  Share2, 
  ShieldAlert, 
  Zap, 
  ArrowRight,
  ShieldCheck,
  Code2,
  Database
} from "lucide-react";

const LAYERS = [
  {
    id: "L1",
    name: "UI & Presentation Layer",
    tech: "Next.js 15, Tailwind, ShadCN",
    desc: "The entry point for multimodal commands. Handles user session context and displays the architectural audit trail.",
    icon: LayoutGridIcon,
    color: "bg-blue-50 text-blue-600 border-blue-100"
  },
  {
    id: "L2",
    name: "Conversation & Intent Engine",
    tech: "Genkit, Handlebars, LLM",
    desc: "Parses natural language into business entities. Filters noise and ensures intent is identified before routing.",
    icon: MessageSquare,
    color: "bg-indigo-50 text-indigo-600 border-indigo-100"
  },
  {
    id: "L3",
    name: "AI Tool Router",
    tech: "Dynamic Tool Registry",
    desc: "Maps identified intents to authorized enterprise connectors. Prevents the AI from accessing unmapped or unauthorized systems.",
    icon: Share2,
    color: "bg-purple-50 text-purple-600 border-purple-100"
  },
  {
    id: "L4",
    name: "Policy & Execution Engine",
    tech: "Federated RBAC, mTLS Handshake",
    desc: "The security gate. Validates user identity against native system permissions. If the user can't write to SAP, the AI can't either.",
    icon: ShieldAlert,
    color: "bg-amber-50 text-amber-600 border-amber-100"
  },
  {
    id: "L5",
    name: "Integration Platform",
    tech: "Dialect Translation (SQL/REST)",
    desc: "The final handshake. Translates business data into system-specific dialects and executes the authoritative mutation.",
    icon: Zap,
    color: "bg-green-50 text-green-600 border-green-100"
  }
];

function LayoutGridIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  )
}

export default function ArchitecturePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="px-2 py-0.5 border-primary/20 bg-primary/5 text-primary font-bold text-[9px] uppercase tracking-widest">
            Whitepaper & Blueprint
          </Badge>
        </div>
        <h1 className="text-4xl font-headline font-bold">Ultimatum Architecture</h1>
        <p className="text-neutral-500 text-lg max-w-2xl">
          A vendor-neutral, 5-layer orchestration plane designed for high-trust enterprise environments.
        </p>
      </div>

      <div className="relative space-y-4">
        {LAYERS.map((layer, idx) => (
          <div key={layer.id} className="relative">
            <Card className="border-neutral-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-all bg-white relative z-10">
              <div className="flex flex-col md:flex-row">
                <div className="p-8 md:w-1/4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-neutral-50 bg-neutral-50/30">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-sm ${layer.color}`}>
                    <layer.icon className="w-8 h-8" />
                  </div>
                  <span className="text-sm font-bold text-neutral-400">LAYER {idx + 1}</span>
                </div>
                <div className="p-8 md:w-3/4 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-xl font-headline font-bold text-neutral-900">{layer.name}</h3>
                    <Badge variant="secondary" className="font-mono text-[10px] bg-neutral-100">{layer.tech}</Badge>
                  </div>
                  <p className="text-neutral-600 leading-relaxed font-medium">{layer.desc}</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Implementation
                  </div>
                </div>
              </div>
            </Card>
            {idx < LAYERS.length - 1 && (
              <div className="flex justify-center h-8 relative z-0">
                <div className="w-px bg-neutral-100 h-full" />
                <ArrowRight className="absolute top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-200 rotate-90" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
        <Card className="rounded-[2.5rem] border-none bg-neutral-900 text-white p-10 relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <Code2 className="w-8 h-8 text-indigo-400" />
              <h3 className="text-2xl font-headline font-bold">Dialect Translation</h3>
            </div>
            <p className="text-neutral-400 leading-relaxed">
              Ultimatum decouples business logic from system backend schemas. Admins map concepts once, and the engine handles translation to SQL, REST, OpcUA, or Cypher dynamically.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/10 rounded-full blur-[80px]" />
        </Card>

        <Card className="rounded-[2.5rem] border-none bg-neutral-100 p-10 relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-headline font-bold text-neutral-900">Zero-Trust Auth</h3>
            </div>
            <p className="text-neutral-500 leading-relaxed">
              Every operation requires a federated identity handshake. The system does not rely on global API keys, ensuring an immutable audit trail with verified user provenance.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
