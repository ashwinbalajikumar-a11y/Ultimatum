
'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Sparkles, Database, ArrowRight, Lightbulb, TrendingUp, History, Info, ShieldCheck, Cpu } from "lucide-react";
import { MOCK_INSIGHTS, MOCK_RECORDS, INTEGRATED_APPS } from "@/lib/mock-data";
import { Progress } from "@/components/ui/progress";

export default function LearningCentrePage() {
  const [activeTab, setActiveTab] = useState<'insights' | 'knowledge'>('insights');

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="px-2 py-0.5 border-indigo-200 bg-indigo-50 text-indigo-600 font-bold text-[9px] uppercase tracking-widest">
              Enterprise Intelligence & Memory
            </Badge>
          </div>
          <h1 className="text-3xl font-headline font-bold">Learning Centre</h1>
          <p className="text-neutral-500 font-medium">Extracting business intelligence from cross-application orchestration logs.</p>
        </div>
        
        <div className="flex bg-neutral-100 p-1 rounded-2xl border border-neutral-200 shadow-sm">
          <Button 
            onClick={() => setActiveTab('insights')}
            variant={activeTab === 'insights' ? 'default' : 'ghost'}
            className={`rounded-xl h-10 font-bold text-xs gap-2 ${activeTab === 'insights' ? 'bg-black text-white shadow-lg' : 'text-neutral-500'}`}
          >
            <Sparkles className="w-4 h-4" /> AI Insights
          </Button>
          <Button 
            onClick={() => setActiveTab('knowledge')}
            variant={activeTab === 'knowledge' ? 'default' : 'ghost'}
            className={`rounded-xl h-10 font-bold text-xs gap-2 ${activeTab === 'knowledge' ? 'bg-black text-white shadow-lg' : 'text-neutral-500'}`}
          >
            <Database className="w-4 h-4" /> Knowledge Base
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {activeTab === 'insights' ? (
            <div className="grid grid-cols-1 gap-6">
              {MOCK_INSIGHTS.map((insight) => (
                <Card key={insight.id} className="border-neutral-100 rounded-[2.5rem] hover:shadow-xl transition-all group overflow-hidden bg-white shadow-sm ring-1 ring-neutral-200/50">
                  <CardHeader className="p-8 pb-4 flex flex-row items-start justify-between">
                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform shadow-sm">
                      <Lightbulb className="w-7 h-7" />
                    </div>
                    <Badge variant="outline" className="text-[9px] font-bold uppercase border-indigo-200 text-indigo-600 bg-indigo-50">
                      {insight.impact} Impact
                    </Badge>
                  </CardHeader>
                  <CardContent className="p-8 pt-2 space-y-6">
                    <div className="space-y-1">
                      <h3 className="text-xl font-headline font-bold text-neutral-900">{insight.title}</h3>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">{insight.category}</p>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed font-medium">{insight.description}</p>
                    <Button variant="ghost" className="rounded-xl font-bold text-[10px] uppercase tracking-widest gap-2 p-0 h-auto hover:bg-transparent hover:text-primary">
                      Explore Correlation <ArrowRight className="w-3 h-3" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-neutral-100 rounded-[2.5rem] shadow-sm overflow-hidden bg-white">
              <CardHeader className="p-8 border-b border-neutral-50 bg-neutral-50/30">
                <CardTitle className="text-xl font-headline font-bold">Authoritative Data Silos</CardTitle>
                <CardDescription>Mapped semantic enterprise data sources.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                {INTEGRATED_APPS.map((app) => (
                  <div key={app.name} className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 border border-neutral-100 hover:bg-white hover:shadow-md transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                        <Database className="w-5 h-5 text-neutral-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-neutral-900">{app.name}</p>
                        <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">{app.category} Hub</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:block text-right">
                        <p className="text-[9px] font-bold text-neutral-400 uppercase">Schema Maturity</p>
                        <Progress value={85} className="h-1.5 w-24 mt-1" />
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar Statistics & Highlights */}
        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2rem] shadow-sm bg-neutral-900 text-white overflow-hidden relative">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center gap-2 text-indigo-400 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Intelligence Velocity</span>
              </div>
              <CardTitle className="text-xl font-headline font-bold">Corporate Memory</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6 relative z-10">
              <p className="text-xs text-neutral-400 leading-relaxed">
                Ultimatum continuously learns from the outcomes of every orchestration, building a refined model of your enterprise logic.
              </p>
              <div className="space-y-4 pt-4 border-t border-white/10">
                <HighlightStat label="Correlations Found" value="1,284" />
                <HighlightStat label="Success Predictive" value="98.2%" />
                <HighlightStat label="Learning Cycles" value="42 / day" />
              </div>
              <Button variant="secondary" className="w-full rounded-xl font-bold h-12 shadow-lg mt-4">
                Full Intelligence Report
              </Button>
            </CardContent>
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[60px] translate-y-1/2 translate-x-1/2" />
          </Card>

          <Card className="border-neutral-100 rounded-[2rem] shadow-sm p-6 space-y-4 bg-white">
            <h3 className="text-sm font-headline font-bold flex items-center gap-2">
              <History className="w-4 h-4 text-neutral-400" />
              Recent Synthesis
            </h3>
            <div className="space-y-3">
              {MOCK_RECORDS.slice(0, 3).map(rec => (
                <div key={rec.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors cursor-pointer group">
                  <div className="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 group-hover:scale-150 transition-transform" />
                  <div>
                    <p className="text-[11px] font-bold text-neutral-700 leading-tight">{rec.name}</p>
                    <p className="text-[9px] text-neutral-400 font-medium uppercase tracking-tighter">{rec.updatedAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          
          <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-[2rem] text-indigo-700 text-[10px] font-medium leading-loose italic flex gap-3">
            <Info className="w-4 h-4 text-indigo-400 shrink-0" />
            "Ultimatum's Learning Centre operates strictly on anonymized orchestration metadata to protect PII while maximizing process efficiency."
          </div>
        </div>
      </div>
    </div>
  );
}

function HighlightStat({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{label}</span>
      <span className="text-xs font-bold text-white">{value}</span>
    </div>
  );
}
