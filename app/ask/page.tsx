"use client"

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ChatInterface } from "@/components/ai/ChatInterface";
import { ShieldCheck, Info, AlertCircle, Database, Sparkles, Loader2 } from "lucide-react";
import { useUser, useDoc } from "@/firebase";
import { Badge } from "@/components/ui/badge";

function AskContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const { user } = useUser();
  const { data: profile } = useDoc(user ? `users/${user.uid}` : null);
  
  const isCustomModel = !!profile?.aiSettings?.apiKey;

  return (
    <div className="max-w-4xl mx-auto w-full px-6 py-12 flex flex-col h-[calc(100vh-4rem)]">
      {/* HUD Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-100">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-primary font-bold">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-headline">Ask Enterprise AI</span>
          </div>
          <div className="flex items-center gap-4 text-neutral-400">
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" />
              <span className="text-[9px] font-bold uppercase tracking-widest">12/12 Systems Live</span>
            </div>
            {isCustomModel && (
              <Badge variant="outline" className="h-5 px-2 bg-indigo-50 text-indigo-600 border-indigo-100 font-bold uppercase text-[8px] gap-1">
                <Sparkles className="w-2.5 h-2.5" /> Custom Model Active
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Secure Handshake Verified</span>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <ChatInterface initialQuery={initialQuery} />
      </div>

      <div className="mt-8 flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-neutral-400">
            <Info className="w-3 h-3" />
            <span className="text-[9px] font-bold uppercase tracking-tighter">Data Freshness: &lt; 1 min</span>
          </div>
          <div className="flex items-center gap-1.5 text-neutral-400">
            <AlertCircle className="w-3 h-3" />
            <span className="text-[9px] font-bold uppercase tracking-tighter">Governance: Level 4 Active</span>
          </div>
        </div>
        <p className="text-[9px] text-neutral-300 font-bold uppercase tracking-widest">
          Auth: {profile?.displayName || "Standard User"} / Scope: Federated
        </p>
      </div>
    </div>
  );
}

export default function AskAI() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
        </div>
      }
    >
      <AskContent />
    </Suspense>
  );
}
