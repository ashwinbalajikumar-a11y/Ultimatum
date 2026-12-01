
"use client"

import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ultimatumAgentAction, type UltimatumAgentActionOutput } from "@/ai/flows/ultimatum-agent-action";
import { generateDynamicForm, type GenerateDynamicFormOutput } from "@/ai/flows/ultimatum-dynamic-form-generation";
import { Loader2, Send, Paperclip, X, FileText, Film, Mic, MicOff } from "lucide-react";
import { useFirestore, useUser } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

interface Attachment {
  file: File;
  preview: string;
  type: string;
}

interface NeuralBridgeControlProps {
  onFormGenerated: (fields: GenerateDynamicFormOutput, intent: string) => void;
  onAgentAction: (action: UltimatumAgentActionOutput, query: string) => void;
  initialQuery?: string;
}

export function NeuralBridgeControl({ onFormGenerated, onAgentAction, initialQuery }: NeuralBridgeControlProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const processedInitialQuery = useRef(false);
  
  const db = useFirestore();
  const { user } = useUser();

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        setIsRecording(false);
      };

      recognitionRef.current.onerror = () => {
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      setIsRecording(true);
      recognitionRef.current?.start();
    }
  };

  const handleCommand = useCallback(async (forcedQuery?: string) => {
    const finalQuery = forcedQuery || query;
    if ((!finalQuery.trim() && attachments.length === 0) || !user || !db) return;
    
    setIsLoading(true);
    setQuery("");
    setAttachments([]);

    try {
      const lowerQuery = finalQuery.toLowerCase();
      const isCommand = lowerQuery.includes("create") || 
                        lowerQuery.includes("add") || 
                        lowerQuery.includes("new") || 
                        lowerQuery.includes("record") || 
                        lowerQuery.includes("initiate") ||
                        lowerQuery.includes("update status") ||
                        lowerQuery.includes("request");

      if (attachments.length === 0 && isCommand) {
        const form = await generateDynamicForm({ userIntent: finalQuery });
        if (form && form.length > 0) {
          onFormGenerated(form, finalQuery);
          setIsLoading(false);
          return;
        }
      }

      const formattedAttachments = attachments.map(a => ({
        url: a.preview,
        contentType: a.type
      }));

      const response = await ultimatumAgentAction({ 
        command: finalQuery || "Execute multimodal parsing and enterprise mapping.", 
        userId: user.uid,
        attachments: formattedAttachments
      });

      if (response.auditLog && db) {
        addDoc(collection(db, 'orchestration_logs'), {
          ...response.auditLog,
          createdAt: serverTimestamp()
        }).catch(err => console.error("Audit log failure:", err));
      }
      
      onAgentAction(response, finalQuery || "Multimodal Analysis Request");
    } catch (error) {
      console.error("Ultimatum orchestration failure:", error);
    } finally {
      setIsLoading(false);
    }
  }, [query, attachments, user, db, onFormGenerated, onAgentAction]);

  useEffect(() => {
    if (initialQuery && user && db && !processedInitialQuery.current) {
      processedInitialQuery.current = true;
      handleCommand(initialQuery);
    }
  }, [initialQuery, user, db, handleCommand]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachments(prev => [...prev, {
          file,
          preview: reader.result as string,
          type: file.type
        }]);
      };
      reader.readAsDataURL(file);
    });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-4">
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 px-4 animate-morph">
          {attachments.map((at, i) => (
            <div key={i} className="relative group bg-neutral-50 rounded-xl p-2 border border-neutral-100 flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-neutral-200 flex items-center justify-center overflow-hidden">
                {at.type.startsWith('image/') ? (
                  <img src={at.preview} alt="preview" className="w-full h-full object-cover" />
                ) : at.type.startsWith('video/') ? (
                  <Film className="w-4 h-4 text-neutral-500" />
                ) : at.type.startsWith('audio/') ? (
                  <Mic className="w-4 h-4 text-neutral-500" />
                ) : (
                  <FileText className="w-4 h-4 text-neutral-500" />
                )}
              </div>
              <span className="text-[10px] font-bold text-neutral-500 max-w-[80px] truncate">{at.file.name}</span>
              <button 
                onClick={() => removeAttachment(i)}
                className="absolute -top-1 -right-1 bg-neutral-900 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3">
        <div className="pl-4 flex items-center gap-2">
          <input 
            type="file" 
            multiple 
            hidden 
            ref={fileInputRef} 
            onChange={handleFileChange}
            accept="image/*,audio/*,video/*,.pdf,.doc,.docx,.txt"
          />
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-neutral-400 hover:text-black hover:bg-neutral-50 rounded-full"
            onClick={() => fileInputRef.current?.click()}
          >
            <Paperclip className="w-5 h-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleRecording}
            className={`rounded-full transition-all ${isRecording ? 'text-red-500 bg-red-50' : 'text-neutral-400 hover:text-black hover:bg-neutral-50'}`}
          >
            {isRecording ? <MicOff className="w-5 h-5 animate-pulse" /> : <Mic className="w-5 h-5" />}
          </Button>
        </div>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isRecording ? "Listening to enterprise command..." : "Command Ultimatum Orchestrator..."}
          className={`bg-transparent border-none focus-visible:ring-0 text-neutral-900 placeholder:text-neutral-400 h-12 shadow-none text-base font-semibold ${isRecording ? 'italic text-neutral-400' : ''}`}
          onKeyDown={(e) => e.key === "Enter" && handleCommand()}
        />
        <Button
          size="icon"
          disabled={isLoading || (!query.trim() && attachments.length === 0)}
          onClick={() => handleCommand()}
          className="shrink-0 bg-neutral-900 text-white hover:bg-black rounded-3xl h-12 w-12 transition-all active:scale-95 shadow-lg"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </Button>
      </div>
    </div>
  );
}
