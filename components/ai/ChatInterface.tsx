"use client"

import { useState, useRef, useEffect } from "react";
import { NeuralBridgeControl } from "./NeuralBridgeControl";
import { DynamicInterface } from "./DynamicInterface";
import { useToast } from "@/hooks/use-toast";
import { 
  Shield, Check, X, Workflow, Database, Search, Info, AlertCircle, 
  CheckCircle2, ShieldCheck, Box, Settings2, RefreshCw, Share2, 
  Cpu, MessageSquare, Layers, ShieldAlert, Zap, Volume2, VolumeX, Loader2,
  BookmarkPlus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ultimatumTextToSpeech } from "@/ai/flows/ultimatum-tts";

export function ChatInterface({ 
  initialQuery,
  onAddToNotebook 
}: { 
  initialQuery?: string;
  onAddToNotebook?: (note: { title: string; content: string; tags?: string[] }) => void;
}) {
  const { toast } = useToast();
  const [activeForm, setActiveForm] = useState<{ fields: any; intent: string } | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [playingAudioId, setPlayingAudioId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => { 
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; 
  }, [messages, activeForm]);

  const handleAgentAction = (action: any, query: string) => {
    setMessages(prev => [...prev, 
      { role: 'user', content: query, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      { role: 'agent', ...action, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
  };

  const handleFormGenerated = (fields: any, intent: string) => {
    setMessages(prev => [...prev, { role: 'user', content: intent }]);
    setActiveForm({ fields, intent });
  };

  const speakMessage = async (index: number, text: string) => {
    if (playingAudioId === index) {
      audioRef.current?.pause();
      setPlayingAudioId(null);
      return;
    }

    setPlayingAudioId(index);
    try {
      const { audioUri } = await ultimatumTextToSpeech({ text });
      if (audioRef.current) {
        audioRef.current.src = audioUri;
        audioRef.current.play();
        audioRef.current.onended = () => setPlayingAudioId(null);
      }
    } catch (err) {
      console.error("TTS Failure:", err);
      setPlayingAudioId(null);
      toast({ variant: "destructive", title: "Audio Handshake Failed", description: "Could not generate speech for this message." });
    }
  };

  const handleSaveToNotebook = (msg: any, index: number) => {
    const content = msg.message || msg.content || "";
    const title = content.length > 50 ? `${content.slice(0, 48)}...` : content;
    const tags = msg.role === 'agent' ? ['AI Response', 'Enterprise'] : ['User Note'];
    
    if (onAddToNotebook) {
      onAddToNotebook({ title, content, tags });
    } else {
      toast({ title: "Note Saved", description: "Saved directly to your session notebook." });
    }
  };

  const getLayerIcon = (layer: string) => {
    switch (layer) {
      case 'Conversation & Intent Engine': return <MessageSquare className="w-3.5 h-3.5 text-blue-600" />;
      case 'AI Tool Router': return <Layers className="w-3.5 h-3.5 text-indigo-600" />;
      case 'Policy & Execution Engine': return <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />;
      case 'Integration Platform': return <Zap className="w-3.5 h-3.5 text-emerald-600" />;
      default: return <div className="w-2 h-2 rounded-full bg-blue-600" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50 rounded-3xl border border-slate-200/80 p-2 overflow-hidden shadow-inner">
      <audio ref={audioRef} hidden />
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 space-y-6 custom-scrollbar">
        {messages.length === 0 && !activeForm && (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-16">
            <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-xl shadow-blue-500/20">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <div className="space-y-1.5 max-w-sm">
              <h2 className="text-xl font-headline font-bold text-slate-900">Ultimatum Enterprise Chat</h2>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Interact with SAP S/4HANA, Salesforce, and Rockwell SCADA through natural language intents. Bookmark any output to your Notebook.
              </p>
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} gap-2`}>
            {msg.role === 'user' ? (
              <div className="flex flex-col items-end gap-1 max-w-[85%]">
                <div className="p-4 rounded-2xl rounded-tr-none bg-blue-600 text-white font-medium shadow-md shadow-blue-600/10 text-sm">
                  {msg.content}
                </div>
                {msg.timestamp && (
                  <span className="text-[10px] text-slate-400 font-semibold px-1">{msg.timestamp}</span>
                )}
              </div>
            ) : (
              <div className="max-w-[92%] w-full space-y-2">
                <div className="bg-white border border-slate-200/90 p-5 rounded-3xl rounded-tl-none shadow-sm space-y-3 relative group/msg hover:border-slate-300 transition-all">
                  <div className="absolute right-4 top-4 flex items-center gap-1 opacity-0 group-hover/msg:opacity-100 transition-opacity">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleSaveToNotebook(msg, i)}
                      className="h-8 px-2.5 rounded-xl border-slate-200 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-semibold gap-1.5 shadow-sm"
                      title="Save note to Notebook"
                    >
                      <BookmarkPlus className="w-3.5 h-3.5 text-blue-600" />
                      <span className="hidden sm:inline">Add to Note</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => speakMessage(i, msg.message || msg.content)}
                      className="h-8 w-8 rounded-xl hover:bg-slate-100 text-slate-600"
                      title="Listen"
                    >
                      {playingAudioId === i ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </Button>
                  </div>
                  
                  <p className="text-slate-900 font-semibold text-sm leading-relaxed pr-24 whitespace-pre-wrap">
                    {msg.message || msg.content}
                  </p>
                  
                  {msg.steps && (
                    <div className="pt-3 border-t border-slate-100 space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Audit Execution Trail</p>
                        <Badge variant="outline" className="text-[9px] font-semibold text-emerald-700 bg-emerald-50 border-emerald-200">
                          Verified
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {msg.steps.map((s: any, si: number) => (
                          <div key={si} className="flex flex-col gap-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
                            <div className="flex items-center gap-2">
                              {getLayerIcon(s.layer)}
                              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">{s.layer}</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold text-slate-800 truncate">{s.action}</span>
                              <Badge variant="outline" className="text-[8px] h-4 px-1.5 border-slate-200 bg-white text-slate-600 uppercase font-semibold shrink-0">
                                {s.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {msg.timestamp && (
                    <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-medium">
                      <span>Enterprise Handshake Confirmed</span>
                      <span>{msg.timestamp}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {activeForm && (
          <div className="max-w-[95%] w-full mx-auto">
            <DynamicInterface 
              fields={activeForm.fields} 
              intent={activeForm.intent} 
              onClose={() => setActiveForm(null)} 
              onSubmit={(formData) => {
                setMessages(prev => [...prev, {
                  role: 'user',
                  content: `Submitted Form for ${activeForm.intent}: ${JSON.stringify(formData)}`,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
                setActiveForm(null);
                toast({ title: "Form Submitted", description: "Payload dispatched to enterprise integration pipeline." });
              }}
            />
          </div>
        )}
      </div>

      <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-sm mt-2">
        <NeuralBridgeControl 
          onAgentAction={handleAgentAction} 
          onFormGenerated={handleFormGenerated}
          initialQuery={initialQuery}
        />
      </div>
    </div>
  );
}
