
"use client"

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { User, ShieldCheck, Mail, Bell, Shield } from "lucide-react";
import { useUser, useDoc, useFirestore } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const { data: profile, loading } = useDoc(user ? `users/${user.uid}` : null);
  
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    displayName: ""
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        displayName: profile.displayName || ""
      });
    }
  }, [profile]);

  const handleSave = async () => {
    if (!user || !db) return;
    setIsSaving(true);
    try {
      await setDoc(doc(db, "users", user.uid), {
        displayName: formData.displayName,
        email: user.email,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      
      toast({
        title: "Profile Updated",
        description: "Your identity details have been synchronized.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: error.message || "Could not save profile changes.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return (
    <div className="max-w-4xl mx-auto px-6 py-12 flex items-center justify-center min-h-[50vh]">
      <p className="animate-pulse text-neutral-400 font-headline font-bold uppercase tracking-widest text-xs">Retrieving Identity Context...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
      <div className="flex items-center gap-4 mb-2">
        <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center border-2 border-neutral-100 shadow-lg">
          <User className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold">User Identity</h1>
          <p className="text-neutral-500 font-medium">Manage your personal enterprise credentials.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm overflow-hidden">
            <CardHeader className="bg-neutral-50/50 p-8 border-b border-neutral-50">
              <CardTitle className="text-lg font-headline font-bold">Account Context</CardTitle>
              <CardDescription>Enterprise account and identity details</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Display Name</Label>
                <Input 
                  value={formData.displayName} 
                  onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                  className="rounded-xl h-12 bg-neutral-50 border-neutral-100" 
                  placeholder="e.g. Alexander Hamilton"
                />
              </div>
              <div className="space-y-2 opacity-60">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Federated Email</Label>
                <div className="h-12 flex items-center px-4 bg-neutral-100 rounded-xl text-sm font-medium text-neutral-500">
                  {user?.email || "anonymous@enterprise.com"}
                </div>
              </div>
              <Button 
                onClick={handleSave} 
                disabled={isSaving}
                className="w-full bg-black text-white hover:bg-neutral-800 rounded-2xl h-12 font-bold shadow-lg"
              >
                {isSaving ? "Saving..." : "Update Identity"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm bg-neutral-900 text-white overflow-hidden relative">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center gap-2 text-indigo-400 mb-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Sovereign Profile</span>
              </div>
              <CardTitle className="text-xl font-headline font-bold">Identity Integrity</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6 relative z-10">
              <p className="text-sm text-neutral-400 leading-relaxed">
                Your profile data is encrypted and used exclusively to propagate your federated identity during enterprise orchestrations.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-3 h-3 text-indigo-400" />
                  </div>
                  <p className="text-[11px] font-medium text-neutral-300">Verified Email Scoping</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Shield className="w-3 h-3 text-indigo-400" />
                  </div>
                  <p className="text-[11px] font-medium text-neutral-300">Audit Provenance Enabled</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
