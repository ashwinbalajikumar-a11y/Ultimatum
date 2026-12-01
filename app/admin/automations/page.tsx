
"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Shield, 
  CheckCircle2, 
  Settings2, 
  Plus, 
  ArrowRight, 
  Activity, 
  AlertCircle,
  ShieldCheck,
  Cpu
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const INITIAL_POLICIES = [
  { action: "Create IT Ticket", category: "ITSM", level: "Automatic", status: "Active" },
  { action: "Update Project Note", category: "Collab", level: "Automatic", status: "Active" },
  { action: "Change Supplier Commitment", category: "ERP", level: "Manager Approval", status: "Governed" },
  { action: "Create Purchase Requisition", category: "Procurement", level: "Procurement Approval", status: "Governed" },
  { action: "Release Purchase Order", category: "Finance", level: "Always Human Approval", status: "Restricted" },
  { action: "Issue Payment", category: "Finance", level: "Always Human Approval", status: "Restricted" },
];

export default function AutomationsPage() {
  const { toast } = useToast();
  const [policies, setPolicies] = useState(INITIAL_POLICIES);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreateAutomation = (data: any) => {
    const newPolicy = {
      action: data.action,
      category: data.category,
      level: data.level,
      status: data.level === 'Automatic' ? 'Active' : data.level.includes('Approval') ? 'Governed' : 'Restricted'
    };
    
    setPolicies([newPolicy, ...policies]);
    setIsDialogOpen(false);
    
    toast({
      title: "Automation Policy Deployed",
      description: `New ${newPolicy.status} protocol established for ${newPolicy.action}.`,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="px-2 py-0.5 border-primary/20 bg-primary/5 text-primary font-bold text-[9px] uppercase tracking-widest">
              Risk Governance Framework
            </Badge>
          </div>
          <h1 className="text-3xl font-headline font-bold text-neutral-900">AI Action & Automations</h1>
          <p className="text-neutral-500 font-medium">Define what the AI can do and monitor autonomous enterprise workflows.</p>
        </div>
        
        <AddAutomationDialog 
          isOpen={isDialogOpen} 
          onOpenChange={setIsDialogOpen} 
          onSubmit={handleCreateAutomation} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-8 border-b border-neutral-50 bg-neutral-50/30">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-headline font-bold">Action Policies</CardTitle>
                  <CardDescription>Verified risk-based execution governance for SoR updates.</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-xs font-bold gap-2 rounded-xl">
                  <Settings2 className="w-3.5 h-3.5" /> Framework Settings
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {policies.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-6 border-b border-neutral-50 last:border-0 hover:bg-neutral-50/20 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                      p.status === 'Active' ? 'bg-green-50 text-green-600' : 
                      p.status === 'Governed' ? 'bg-indigo-50 text-indigo-600' : 'bg-red-50 text-red-600'
                    }`}>
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900">{p.action}</p>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{p.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs font-bold text-neutral-600">{p.level}</p>
                      <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">{p.status}</p>
                    </div>
                    <Button variant="outline" size="icon" className="rounded-xl h-10 w-10 border-neutral-100 hover:bg-black hover:text-white transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-headline font-bold">Automation Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <HealthStat label="Active Tasks" value="1,248" trend="+12%" icon={<Activity className="w-4 h-4" />} />
              <HealthStat label="Success Rate" value="99.8%" trend="Optimal" icon={<CheckCircle2 className="w-4 h-4" />} />
              <HealthStat label="Governed Blocks" value="42" trend="Verified" icon={<Shield className="w-4 h-4" />} />
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 text-white rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-indigo-400 mb-4">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Sovereignty Protocol</span>
              </div>
              <h3 className="text-lg font-headline font-bold mb-4">Risk Scoping</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                Automations at Level 4 (Pre-authorized) are strictly limited to low-risk, high-frequency tasks verified against native RBAC.
              </p>
              <Button variant="secondary" className="w-full rounded-xl font-bold h-12">
                Audit Compliance Logs
              </Button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-[60px]" />
          </Card>
          
          <div className="p-6 bg-amber-50 border border-amber-100 rounded-[2rem] flex gap-3 text-amber-800 text-xs font-medium">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <p className="leading-relaxed">
              <strong>Level 3 Actions:</strong> Any mutation to financial or core logistics records always requires an authoritative identity handshake.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HealthStat({ label, value, trend, icon }: any) {
  return (
    <div className="flex items-center justify-between p-2 rounded-xl hover:bg-neutral-50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-neutral-50 rounded-lg text-neutral-600">
          {icon}
        </div>
        <p className="text-xs font-bold text-neutral-500 uppercase tracking-tight">{label}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-neutral-900">{value}</p>
        <p className="text-[10px] font-bold text-green-600">{trend}</p>
      </div>
    </div>
  );
}

function AddAutomationDialog({ isOpen, onOpenChange, onSubmit }: any) {
  const [action, setAction] = useState("");
  const [category, setCategory] = useState("ERP");
  const [level, setLevel] = useState("Manager Approval");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!action) return;
    onSubmit({ action, category, level });
    setAction("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-black text-white hover:bg-neutral-800 rounded-2xl h-14 px-8 font-bold shadow-xl transition-all active:scale-95 gap-2">
          <Plus className="w-5 h-5" /> Create New Automation
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] p-10 border-none shadow-2xl">
        <DialogHeader className="space-y-3 mb-8">
          <div className="w-12 h-12 bg-neutral-900 rounded-2xl flex items-center justify-center text-white mb-2 shadow-lg">
            <Cpu className="w-6 h-6" />
          </div>
          <DialogTitle className="text-2xl font-headline font-bold tracking-tight">Provision Automation</DialogTitle>
          <DialogDescription className="text-neutral-500 font-medium leading-relaxed">
            Define a new risk-scoped execution policy. Ultimatum will enforce this governance across all authorized bridges.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleFormSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="action" className="text-[11px] font-bold uppercase text-neutral-400 tracking-widest">Action Name</Label>
              <Input 
                id="action" 
                value={action}
                onChange={(e) => setAction(e.target.value)}
                placeholder="e.g., Release Purchase Order" 
                className="rounded-xl h-12 bg-neutral-50 border-neutral-100 focus:border-black transition-all" 
                required 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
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
                    <SelectItem value="ITSM">IT Services</SelectItem>
                    <SelectItem value="Finance">Finance Core</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase text-neutral-400 tracking-widest">Governance Level</Label>
                <Select value={level} onValueChange={setLevel}>
                  <SelectTrigger className="rounded-xl h-12 bg-neutral-50 border-neutral-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Automatic">L4: Automatic</SelectItem>
                    <SelectItem value="Manager Approval">L3: Manager Auth</SelectItem>
                    <SelectItem value="Always Human Approval">L2: Human Required</SelectItem>
                    <SelectItem value="ReadOnly">L1: Read-Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter className="pt-6">
            <Button 
              type="submit" 
              className="w-full bg-black text-white hover:bg-neutral-800 rounded-2xl h-14 font-bold text-lg shadow-xl"
            >
              Deploy Policy Protocol
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
