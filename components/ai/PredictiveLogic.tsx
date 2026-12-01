
"use client"

import { useEffect, useState } from "react";
import { ultimatumNextStepSuggestion, type UltimatumNextStepOutput } from "@/ai/flows/ultimatum-next-step-suggestion";
import { INTEGRATED_APPS } from "@/lib/mock-data";
import { Sparkles, ArrowRight, CheckCircle2, Mail, Users, FileEdit } from "lucide-react";
import { Card } from "@/components/ui/card";

export function PredictiveLogic() {
  const [suggestions, setSuggestions] = useState<UltimatumNextStepOutput['suggestions']>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getSuggestions() {
      try {
        const result = await ultimatumNextStepSuggestion({
          currentContext: "User just updated the Client Onboarding record status to 'Awaiting Data'",
          integratedApps: INTEGRATED_APPS.slice(0, 3).map(a => a.name)
        });
        setSuggestions(result.suggestions);
      } catch (err) {
        console.error("Suggestion failure:", err);
      } finally {
        setIsLoading(false);
      }
    }
    getSuggestions();
  }, []);

  const getIcon = (type?: string) => {
    switch (type) {
      case 'email': return <Mail className="w-4 h-4" />;
      case 'assign_task': return <Users className="w-4 h-4" />;
      case 'update_status': return <CheckCircle2 className="w-4 h-4" />;
      default: return <FileEdit className="w-4 h-4" />;
    }
  };

  return (
    <div className="glass-panel border-none h-full space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-headline font-bold">Predictive Logic</h2>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-14 rounded-lg bg-secondary/20 animate-pulse" />
          ))
        ) : (
          suggestions.map((s, idx) => (
            <Card key={idx} className="bg-secondary/30 border-white/5 p-3 hover:bg-secondary/50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${idx === 0 ? 'bg-primary/20 text-primary' : 'bg-muted/30 text-muted-foreground'}`}>
                  {getIcon(s.actionType)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{s.text}</p>
                  <p className="text-[10px] text-muted-foreground italic capitalize">{s.actionType?.replace('_', ' ') || 'Action'}</p>
                </div>
                <ArrowRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
              </div>
            </Card>
          ))
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-white/5">
        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-primary" />
          Status synchronized across 3 apps
        </p>
      </div>
    </div>
  );
}
