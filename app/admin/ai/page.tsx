
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Shield, Key, Sparkles, Eye, EyeOff, Save, ShieldCheck, Cpu, ArrowLeft, Globe, Terminal } from "lucide-react";
import { useUser, useDoc, useFirestore } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const PROVIDERS = [
  { id: "google-genai", name: "Google AI (Gemini)", models: ["googleai/gemini-2.5-flash", "googleai/gemini-2.0-pro-exp", "googleai/gemini-1.5-pro"] },
  { id: "openai", name: "OpenAI (GPT)", models: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo"] },
  { id: "anthropic", name: "Anthropic (Claude)", models: ["claude-3-5-sonnet-latest", "claude-3-opus-latest"] },
  { id: "mistral", name: "Mistral AI", models: ["mistral-large-latest", "pixtral-large-latest"] },
  { id: "local-ollama", name: "Ollama (Local)", models: ["llama3.2", "mistral", "phi3"] },
  { id: "custom-openai", name: "Custom (OpenAI Compatible)", models: ["custom-model-v1"] },
];

export default function AIAdminSettingsPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const { data: profile, loading } = useDoc(user ? `users/${user.uid}` : null);
  
  const [showKey, setShowKey] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    provider: "google-genai",
    model: "googleai/gemini-2.5-flash",
    apiKey: "",
    baseUrl: ""
  });

  useEffect(() => {
    if (profile?.aiSettings) {
      setFormData({
        provider: profile.aiSettings.provider || "google-genai",
        model: profile.aiSettings.model || "googleai/gemini-2.5-flash",
        apiKey: profile.aiSettings.apiKey || "",
        baseUrl: profile.aiSettings.baseUrl || ""
      });
    }
  }, [profile]);

  const currentModels = PROVIDERS.find(p => p.id === formData.provider)?.models || [];

  const handleSave = async () => {
    if (!user || !db) return;
    setIsSaving(true);
    try {
      await setDoc(doc(db, "users", user.uid), {
        aiSettings: formData,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      
      toast({
        title: "AI Backbone Persistent",
        description: "Enterprise bridge updated with new model intelligence.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Configuration Failed",
        description: error.message || "Could not save AI settings.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex items-center justify-center min-h-[50vh]">
      <p className="animate-pulse text-neutral-400 font-headline font-bold uppercase tracking-widest text-xs">Negotiating Bridge Protocols...</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-headline font-bold">AI Sovereignty Hub</h1>
            <p className="text-neutral-500 font-medium">Define the core intelligence powering your authoritative stack.</p>
          </div>
        </div>
        <Badge variant="outline" className="px-4 py-1 border-primary/20 bg-primary/5 text-primary font-bold uppercase text-[9px]">
          Authoritative Admin Only
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="border-neutral-100 rounded-[2.5rem] shadow-sm overflow-hidden ring-1 ring-neutral-200 bg-white">
            <CardHeader className="bg-neutral-50/50 p-8 border-b border-neutral-100">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-primary" />
                    Intelligence Configuration
                  </CardTitle>
                  <CardDescription>Choose your cloud provider or local infrastructure.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">LLM Provider</Label>
                  <Select 
                    value={formData.provider} 
                    onValueChange={(val) => {
                      const newModels = PROVIDERS.find(p => p.id === val)?.models || [];
                      setFormData({...formData, provider: val, model: newModels[0] || ""});
                    }}
                  >
                    <SelectTrigger className="rounded-xl h-12 bg-neutral-50 border-neutral-100">
                      <SelectValue placeholder="Select Provider" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROVIDERS.map(p => (
                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Model Selector</Label>
                  <Select 
                    value={formData.model} 
                    onValueChange={(val) => setFormData({...formData, model: val})}
                  >
                    <SelectTrigger className="rounded-xl h-12 bg-neutral-50 border-neutral-100">
                      <SelectValue placeholder="Select Model" />
                    </SelectTrigger>
                    <SelectContent>
                      {currentModels.map(m => (
                        <SelectItem key={m} value={m}>{m.split('/').pop()?.toUpperCase() || m}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {(formData.provider === 'local-ollama' || formData.provider === 'custom-openai') && (
                <div className="space-y-2 animate-morph">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Custom Endpoint / Base URL</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input 
                      value={formData.baseUrl}
                      onChange={(e) => setFormData({...formData, baseUrl: e.target.value})}
                      placeholder="http://localhost:11434/v1"
                      className="rounded-xl h-12 bg-neutral-50 border-neutral-100 pl-10"
                    />
                  </div>
                  <p className="text-[10px] text-neutral-400 italic">Point Ultimatum to your local GPU cluster or internal AI proxy.</p>
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Provider API Key (BYOK)</Label>
                <div className="relative">
                  <Input 
                    type={showKey ? "text" : "password"}
                    value={formData.apiKey}
                    onChange={(e) => setFormData({...formData, apiKey: e.target.value})}
                    placeholder="sk-..."
                    className="rounded-xl h-12 bg-neutral-50 border-neutral-100 pr-12 font-mono"
                  />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
                <p className="text-[10px] text-neutral-500 font-medium italic px-1">
                  * Credentials are used only for authenticated handshake at runtime.
                </p>
              </div>

              <Button 
                onClick={handleSave} 
                disabled={isSaving}
                className="w-full bg-black text-white hover:bg-neutral-800 rounded-2xl h-14 font-bold text-lg shadow-xl gap-2 mt-4"
              >
                {isSaving ? "Restructuring Bridge..." : <><Save className="w-5 h-5" /> Persist AI Sovereignty</>}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm bg-neutral-900 text-white overflow-hidden relative">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center gap-2 text-indigo-400 mb-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Enterprise Trust</span>
              </div>
              <CardTitle className="text-xl font-headline font-bold">BYOK Protocol</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6 relative z-10">
              <p className="text-sm text-neutral-400 leading-relaxed">
                Ultimatum operates as a neutral bridge. You bring the intelligence, we provide the authoritative enterprise connectivity.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Terminal className="w-3 h-3 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-neutral-300">Local Sovereignty</p>
                    <p className="text-[9px] text-neutral-500">Run LLMs on-prem with local endpoint support.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Key className="w-3 h-3 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-neutral-300">Zero-Retention Keys</p>
                    <p className="text-[9px] text-neutral-500">Keys propagate through federated identity context only.</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[60px] translate-y-1/2 translate-x-1/2" />
          </Card>
          
          <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-[2rem] text-indigo-700 text-[11px] font-medium italic">
            "Switching models will re-initialize the Genkit factory instantly for all authoritative orchestrations."
          </div>
        </div>
      </div>
    </div>
  );
}
