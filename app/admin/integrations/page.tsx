"use client"

import { useState } from "react";
import { INTEGRATED_APPS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Link2, Search, Plus, ShieldCheck, Zap, Lock, Cpu, Database, Server, Workflow, Factory, Briefcase, Scale, Layout, Fingerprint, Code2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function IntegrationsPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredApps = INTEGRATED_APPS.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    app.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleConnect = (app: string) => {
    toast({
      title: "Connector Handshake",
      description: `Initializing standardized ${app} connector module...`,
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ERP': return <Database className="w-6 h-6" />;
      case 'PLM': return <Workflow className="w-6 h-6" />;
      case 'MES': return <Factory className="w-6 h-6" />;
      case 'SCADA': return <Cpu className="w-6 h-6" />;
      case 'Procurement': return <Zap className="w-6 h-6" />;
      case 'HR': return <Briefcase className="w-6 h-6" />;
      case 'Legal': return <Scale className="w-6 h-6" />;
      case 'Workspace': return <Layout className="w-6 h-6" />;
      default: return <Server className="w-6 h-6" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
        <div className="space-y-2">
          <h1 className="text-4xl font-headline font-bold text-neutral-900 tracking-tight">Connector Layer</h1>
          <p className="text-neutral-500 text-lg font-medium">Standardized interfaces for any enterprise application.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input 
              placeholder="Search connectors..." 
              className="pl-10 rounded-2xl h-12 bg-neutral-50 border-neutral-100" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <AddIntegrationDialog />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 xl:gap-12">
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredApps.map((app) => (
            <Card key={app.name} className="border-neutral-100 hover:border-black transition-all group overflow-hidden bg-white shadow-sm hover:shadow-xl rounded-[2rem]">
              <CardHeader className="flex flex-row items-center gap-4 p-8 pb-4">
                <div className="w-14 h-14 rounded-2xl bg-neutral-900 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                  {getCategoryIcon(app.category)}
                </div>
                <div>
                  <CardTitle className="text-xl font-headline font-bold">{app.name}</CardTitle>
                  <CardDescription className="text-xs font-bold text-neutral-400 uppercase tracking-widest">{app.category} API Bridge</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="px-8 pb-8 space-y-6">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-neutral-50 text-[10px] uppercase font-bold text-neutral-500 px-3 py-1">
                    {app.protocol} Interface
                  </Badge>
                  <Badge variant="outline" className={`text-[10px] uppercase font-bold px-3 py-1 ${
                    app.status === 'Synced' ? 'border-green-200 text-green-600 bg-green-50' : 
                    app.status === 'Available' ? 'border-neutral-200 text-neutral-400' : 
                    'border-orange-200 text-orange-600 bg-orange-50'
                  }`}>
                    {app.status}
                  </Badge>
                </div>
                <div className="p-4 bg-neutral-900 text-white rounded-xl border border-neutral-800">
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-3 h-3 text-indigo-400" />
                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">MCP Interface Detected</span>
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-mono">
                    authenticate();<br/>
                    read(query);<br/>
                    write(data);<br/>
                    listSchema();
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${app.status === 'Synced' ? 'bg-green-500 animate-pulse' : 'bg-neutral-200'}`} />
                    <span className="text-xs text-neutral-400 font-bold uppercase tracking-tight">
                      {app.status === 'Synced' ? 'Online' : 'Pending'}
                    </span>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleConnect(app.name)}
                    className="rounded-xl font-bold text-xs h-10 px-4 border-neutral-200 hover:bg-black hover:text-white transition-all"
                  >
                    <Link2 className="w-3 h-3 mr-2" /> {app.status === 'Synced' ? 'Inspect' : 'Register'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-8">
          <Card className="rounded-[2rem] border-none bg-neutral-900 text-white p-8 shadow-2xl overflow-hidden relative">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-green-400" />
                <h3 className="font-headline font-bold text-lg">Connector Protocol</h3>
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Connectors are self-contained swappable modules. Adding a new app doesn't require rewriting Ultimatum.
              </p>
              <ul className="space-y-4">
                <RequirementItem 
                  icon={<Zap className="w-4 h-4" />}
                  title="REST/GraphQL Priority"
                  desc="Safely interfaces via versioned corporate APIs."
                />
                <RequirementItem 
                  icon={<Database className="w-4 h-4" />}
                  title="Schema Reflection"
                  desc="Connectors broadcast their data objects to AI."
                />
                <RequirementItem 
                  icon={<Lock className="w-4 h-4" />}
                  title="Unified Auth"
                  desc="mTLS and OAuth handled at the connector level."
                />
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function RequirementItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <li className="flex gap-4">
      <div className="shrink-0 mt-1 p-2 bg-white/10 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs text-neutral-400">{desc}</p>
      </div>
    </li>
  );
}

function AddIntegrationDialog() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Connector Registered",
        description: "Standardized interface created and registered in global registry.",
      });
    }, 1500);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-black text-white hover:bg-neutral-800 rounded-2xl h-12 px-8 font-bold shadow-xl transition-all active:scale-95 gap-2">
          <Plus className="w-5 h-5" /> Add Connector
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-10 border-none shadow-2xl">
        <DialogHeader className="space-y-3 mb-8">
          <DialogTitle className="text-2xl font-headline font-bold tracking-tight">Register New Connector</DialogTitle>
          <DialogDescription className="text-neutral-500 font-medium leading-relaxed">
            Upload your API specification (OpenAPI/GraphQL). Ultimatum will generate the standardized connector module.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[11px] font-bold uppercase text-neutral-400 tracking-widest">Application Name</Label>
              <Input id="name" placeholder="e.g., Salesforce CRM" className="rounded-xl h-12 bg-neutral-50 border-neutral-100 focus:border-black transition-all" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="endpoint" className="text-[11px] font-bold uppercase text-neutral-400 tracking-widest">Base API URL</Label>
              <Input id="endpoint" placeholder="https://api.enterprise.com/v1" className="rounded-xl h-12 bg-neutral-50 border-neutral-100 focus:border-black transition-all" required />
            </div>
          </div>

          <DialogFooter className="pt-6">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-black text-white hover:bg-neutral-800 rounded-2xl h-14 font-bold text-lg shadow-xl"
            >
              {isSubmitting ? "Generating Connector..." : "Generate & Register"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
