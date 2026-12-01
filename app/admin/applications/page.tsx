"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Plus, 
  ExternalLink, 
  Cpu, 
  Database, 
  Workflow, 
  ShieldCheck, 
  Factory,
  Settings2,
  Activity,
  ArrowRight
} from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const APPS = [
  { name: "SAP S/4HANA", category: "ERP", status: "Connected", icon: Database, desc: "Core authoritative system for finance and logistics." },
  { name: "Salesforce CRM", category: "CRM", status: "Connected", icon: Workflow, desc: "Customer relationship and engagement bridge." },
  { name: "Rockwell FactoryTalk", category: "MES", status: "Connected", icon: Factory, desc: "Production execution and shop floor control." },
];

export default function ApplicationsPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [apps, setApps] = useState(APPS);
  const [isProvisioning, setIsProvisioning] = useState(false);

  const filtered = apps.filter(app => 
    app.name.toLowerCase().includes(search.toLowerCase()) || 
    app.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleProvision = (newApp: any) => {
    const appEntry = {
      name: newApp.name,
      category: newApp.category,
      status: "Provisioning",
      icon: Database,
      desc: `New ${newApp.category} bridge registered for target endpoint.`
    };
    setApps([...apps, appEntry]);
    setIsProvisioning(false);
    toast({
      title: "Bridge Provisioned",
      description: `Authoritative tunnel established for ${newApp.name}. Schema discovery initiated.`,
    });
  };

  const handleManage = (appName: string) => {
    toast({
      title: `${appName} Diagnostics`,
      description: "Verifying mTLS certificates and federated identity context...",
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="px-2 py-0.5 border-green-200 bg-green-50 text-green-600 font-bold text-[9px] uppercase tracking-widest">
              Authoritative Control Plane
            </Badge>
          </div>
          <h1 className="text-3xl font-headline font-bold">Enterprise Authority Scoping</h1>
          <p className="text-neutral-500 font-medium">Provision and manage secure bridges to authoritative Systems of Record.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bridges..." 
              className="pl-10 w-64 rounded-xl border-neutral-200 shadow-none focus:border-black transition-all"
            />
          </div>
          <ProvisionBridgeDialog 
            isOpen={isProvisioning}
            onOpenChange={setIsProvisioning}
            onSubmit={handleProvision}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((app) => (
          <Card key={app.name} className="border-neutral-100 rounded-[2.5rem] hover:shadow-xl transition-all group overflow-hidden bg-white shadow-sm ring-1 ring-neutral-200/50">
            <CardHeader className="p-8 pb-4 flex flex-row items-start justify-between">
              <div className="w-14 h-14 bg-neutral-50 rounded-2xl flex items-center justify-center text-neutral-900 group-hover:scale-110 transition-transform shadow-sm">
                <app.icon className="w-7 h-7" />
              </div>
              <Badge variant="outline" className={`text-[9px] font-bold uppercase ${
                app.status === 'Connected' ? 'border-green-200 text-green-600 bg-green-50' : 
                app.status === 'Provisioning' ? 'border-blue-200 text-blue-600 bg-blue-50 animate-pulse' :
                'border-neutral-200 text-neutral-500'
              }`}>
                {app.status}
              </Badge>
            </CardHeader>
            <CardContent className="p-8 pt-2 space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-headline font-bold text-neutral-900">{app.name}</h3>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">{app.category}</p>
              </div>
              <p className="text-sm text-neutral-500 leading-relaxed min-h-[40px]">{app.desc}</p>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button 
                  variant="outline" 
                  className="rounded-xl font-bold text-[10px] uppercase tracking-tighter h-10 gap-2 border-neutral-100 hover:bg-neutral-50"
                  onClick={() => handleManage(app.name)}
                >
                  <Settings2 className="w-3.5 h-3.5" /> Manage
                </Button>
                <Link href="/admin/builder" className="w-full">
                  <Button 
                    variant="outline" 
                    className="w-full rounded-xl font-bold text-[10px] uppercase tracking-tighter h-10 gap-2 border-neutral-100 hover:bg-neutral-50"
                  >
                    <Workflow className="w-3.5 h-3.5" /> Map Schema
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="p-12 bg-neutral-900 rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
        <div className="space-y-4 max-w-xl relative z-10">
          <div className="flex items-center gap-2 text-indigo-400">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Sovereignty Scoping Layer</span>
          </div>
          <h2 className="text-2xl font-headline font-bold">Scoped Enterprise Context</h2>
          <p className="text-neutral-400 leading-relaxed">
            Ultimatum is limited to the authoritative bridges explicitly provisioned. All AI discovery and mutation occurs strictly within these scoped systems under federated identity tokens.
          </p>
          <div className="flex items-center gap-6 pt-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[10px] font-bold text-neutral-300 uppercase">mTLS Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500" />
              <span className="text-[10px] font-bold text-neutral-300 uppercase">RBAC Verified</span>
            </div>
          </div>
        </div>
        <Button variant="secondary" className="rounded-2xl font-bold px-8 h-14 whitespace-nowrap shadow-lg relative z-10 gap-2">
          Audit Permissions <ArrowRight className="w-4 h-4" />
        </Button>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      </div>
    </div>
  );
}

function ProvisionBridgeDialog({ isOpen, onOpenChange, onSubmit }: any) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("ERP");
  const [endpoint, setEndpoint] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !endpoint) return;
    onSubmit({ name, category, endpoint });
    setName("");
    setEndpoint("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-black text-white hover:bg-neutral-800 rounded-2xl h-12 px-8 font-bold shadow-xl transition-all active:scale-95 gap-2">
          <Plus className="w-5 h-5" /> Provision Bridge
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-10 border-none shadow-2xl">
        <DialogHeader className="space-y-3 mb-8">
          <div className="w-12 h-12 bg-neutral-900 rounded-2xl flex items-center justify-center text-white mb-2 shadow-lg">
            <Database className="w-6 h-6" />
          </div>
          <DialogTitle className="text-2xl font-headline font-bold tracking-tight text-neutral-900">Provision Authority Bridge</DialogTitle>
          <DialogDescription className="text-neutral-500 font-medium leading-relaxed">
            Register a new secure tunnel to an authoritative System of Record. Ultimatum will automatically discover schema objects and mTLS requirements.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bridge-name" className="text-[11px] font-bold uppercase text-neutral-400 tracking-widest">Target System Name</Label>
              <Input 
                id="bridge-name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. ServiceNow ITSM" 
                className="rounded-xl h-12 bg-neutral-50 border-neutral-100 focus:border-black transition-all" 
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-[11px] font-bold uppercase text-neutral-400 tracking-widest">System Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="rounded-xl h-12 bg-neutral-50 border-neutral-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ERP">ERP Authority</SelectItem>
                  <SelectItem value="CRM">CRM Authority</SelectItem>
                  <SelectItem value="MES">MES Authority</SelectItem>
                  <SelectItem value="PLM">PLM / Engineering</SelectItem>
                  <SelectItem value="ITSM">IT Services</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="endpoint-url" className="text-[11px] font-bold uppercase text-neutral-400 tracking-widest">Authoritative API Endpoint</Label>
              <Input 
                id="endpoint-url" 
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                placeholder="https://api.enterprise.com/v1" 
                className="rounded-xl h-12 bg-neutral-50 border-neutral-100 focus:border-black transition-all" 
                required 
              />
            </div>
          </div>

          <DialogFooter className="pt-6">
            <Button 
              type="submit" 
              className="w-full bg-black text-white hover:bg-neutral-800 rounded-2xl h-14 font-bold text-lg shadow-xl"
            >
              Establish Authoritative Tunnel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
