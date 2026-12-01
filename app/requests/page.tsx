'use client';

import { useState, useEffect } from "react";
import { ChatInterface } from "@/components/ai/ChatInterface";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Send, 
  Clock, 
  ShieldCheck, 
  Database, 
  Search, 
  Filter, 
  ShoppingBag, 
  FlaskConical, 
  Briefcase, 
  Cpu, 
  Building2, 
  ChevronRight,
  FileText,
  Users,
  Settings,
  AlertCircle,
  LayoutGrid,
  BookOpen,
  Plus,
  Trash2,
  Download,
  Copy,
  Sparkles,
  BookmarkCheck,
  Check
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MOCK_RECORDS } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const SERVICE_CATEGORIES = [
  {
    id: "procurement",
    name: "Procurement & Finance",
    icon: ShoppingBag,
    color: "text-amber-700 bg-amber-50 border-amber-200",
    items: [
      "Purchase Request (Approvals, RFP, RFQ)",
      "STO Request",
      "Scrap High Value Materials",
      "Vendor Registration",
      "Identify & Collaborate with Vendor",
      "Budget Planning (Cost Center/AFE)",
      "CAPEX Justification",
      "Single Vendor Justification"
    ]
  },
  {
    id: "operations",
    name: "Operations & Lab",
    icon: FlaskConical,
    color: "text-indigo-700 bg-indigo-50 border-indigo-200",
    items: [
      "Get Inventory from Labs",
      "Submit Sample for Analysis",
      "Material Benchmarking & Testing",
      "Initiate Experiment or Trial",
      "DOE / Extensive Analysis Request",
      "Production Order Request",
      "Engineering Change Management"
    ]
  },
  {
    id: "projects",
    name: "Project & Team",
    icon: Briefcase,
    color: "text-emerald-700 bg-emerald-50 border-emerald-200",
    items: [
      "Start a Project Request",
      "Allocate Personnel for Activity",
      "Team Member Change",
      "URS & Tech Sign-off",
      "Project Kick-off Documentation",
      "Stages & Milestones Approval",
      "Change Request (General Process)"
    ]
  },
  {
    id: "it-legal",
    name: "IT & Compliance",
    icon: Cpu,
    color: "text-blue-700 bg-blue-50 border-blue-200",
    items: [
      "IT Error Handling / Support",
      "Software & Data Access Request",
      "New Software License Request",
      "IP Filing Request",
      "Legal Documents Review",
      "General Data Request"
    ]
  },
  {
    id: "facilities",
    name: "Facilities & Assets",
    icon: Building2,
    color: "text-rose-700 bg-rose-50 border-rose-200",
    items: [
      "WFH / Shift Change Request",
      "Site Tour & Visit Registration",
      "Initiate Company Collaboration",
      "Facility Improvement Request",
      "Equipment Asset Registration",
      "Work Center & Workstation Set",
      "Offline Document Digitization"
    ]
  }
];

interface NotebookEntry {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  tags?: string[];
}

export default function ChatAndNotebookPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [activeIntent, setActiveIntent] = useState<string | null>(null);
  
  // Notebook state persisted in localStorage
  const [notes, setNotes] = useState<NotebookEntry[]>([]);
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [activeTab, setActiveTab] = useState<'chat' | 'notebook'>('chat');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ultimatum_notebook");
      if (saved) {
        setNotes(JSON.parse(saved));
      } else {
        // Initial sample notes inspired by notebook workflow
        const initialNotes: NotebookEntry[] = [
          {
            id: "note-1",
            title: "SAP Purchase Order 45821 Details",
            content: "Supplier: LIFNR-98122\nStatus: STATU-Approved\nMaterial: MATNR-SteelCoil\nVerified via SQL Relational Dialect Layer 5 connector.",
            createdAt: "Today at 05:15 PM",
            tags: ["SAP", "Procurement"]
          },
          {
            id: "note-2",
            title: "FactoryTalk Pressure Thresholds",
            content: "Line 4 fault rate nominal at 450 PSI. Tag_P01 monitored under MES Layer 5 Authority.",
            createdAt: "Yesterday",
            tags: ["Rockwell", "Telemetry"]
          }
        ];
        setNotes(initialNotes);
        localStorage.setItem("ultimatum_notebook", JSON.stringify(initialNotes));
      }
    } catch (e) {
      console.warn("Storage access failed:", e);
    }
  }, []);

  const saveNotesToStorage = (updatedNotes: NotebookEntry[]) => {
    setNotes(updatedNotes);
    try {
      localStorage.setItem("ultimatum_notebook", JSON.stringify(updatedNotes));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  };

  const handleAddManualNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() && !newNoteContent.trim()) return;

    const newEntry: NotebookEntry = {
      id: `note-${Date.now()}`,
      title: newNoteTitle.trim() || "Untitled Note",
      content: newNoteContent.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tags: ["Manual Note"]
    };

    const updated = [newEntry, ...notes];
    saveNotesToStorage(updated);
    setNewNoteTitle("");
    setNewNoteContent("");
    toast({ title: "Note Created", description: "Saved to your notebook." });
  };

  const handleAddFromChat = (item: { title: string; content: string; tags?: string[] }) => {
    const newEntry: NotebookEntry = {
      id: `note-${Date.now()}`,
      title: item.title,
      content: item.content,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tags: item.tags || ["From Chat"]
    };

    const updated = [newEntry, ...notes];
    saveNotesToStorage(updated);
    toast({ 
      title: "Pinned to Notebook", 
      description: `Added "${item.title.slice(0, 30)}..." to your saved notes.` 
    });
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter(n => n.id !== id);
    saveNotesToStorage(updated);
    toast({ title: "Note Deleted", description: "Removed from your notebook." });
  };

  const handleCopyNote = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast({ title: "Copied to Clipboard", description: "Note content copied." });
  };

  const handleExportNotebook = () => {
    const textContent = notes.map(n => `=== ${n.title} (${n.createdAt}) ===\nTags: ${n.tags?.join(", ") || "None"}\n\n${n.content}\n\n`).join("\n");
    const blob = new Blob([textContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ultimatum-notebook-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Notebook Exported", description: "Downloaded all notes as text file." });
  };

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 flex flex-col xl:flex-row gap-6 h-[calc(100vh-4.5rem)]">
      
      {/* Left Column: Enterprise Service Intents */}
      <div className="w-full xl:w-80 flex flex-col gap-4 shrink-0">
        <div className="space-y-1 px-1">
          <div className="flex items-center gap-2 text-blue-700">
            <LayoutGrid className="w-4 h-4" />
            <h2 className="text-lg font-headline font-bold text-slate-900">Service Directory</h2>
          </div>
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Select Pre-configured Intent</p>
        </div>
        
        <Card className="flex-1 min-h-0 border-slate-200/90 rounded-3xl overflow-hidden shadow-sm flex flex-col bg-white">
          <div className="p-3 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <Input 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search intents & services..." 
                className="pl-9 h-9 text-xs rounded-xl border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400"
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-3 space-y-5">
              {SERVICE_CATEGORIES.map((cat) => {
                const matches = cat.items.filter(i => i.toLowerCase().includes(search.toLowerCase()));
                if (search && matches.length === 0) return null;

                return (
                  <div key={cat.id} className="space-y-1.5">
                    <div className="flex items-center gap-2 px-2 py-1">
                      <div className={`p-1.5 rounded-lg border ${cat.color}`}>
                        <cat.icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-slate-800 uppercase tracking-tight">{cat.name}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {matches.map((item) => (
                        <button
                          key={item}
                          onClick={() => {
                            setActiveIntent(item);
                            setActiveTab('chat');
                          }}
                          className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition-all group flex items-center justify-between ${
                            activeIntent === item 
                              ? 'bg-blue-600 text-white shadow-md font-semibold' 
                              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                          }`}
                        >
                          <span className="truncate pr-2">{item}</span>
                          <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${activeIntent === item ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </Card>
      </div>

      {/* Center Column: Chat & Notebook Interface */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <div className="mb-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-3">
            <div className="flex bg-slate-200/80 p-1 rounded-2xl border border-slate-300">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'chat'
                    ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enterprise Chat</span>
              </button>
              <button
                onClick={() => setActiveTab('notebook')}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'notebook'
                    ? 'bg-white text-blue-700 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Saved Notebook</span>
                <Badge className="h-4 px-1.5 text-[9px] bg-blue-100 text-blue-700 font-bold border-0">
                  {notes.length}
                </Badge>
              </button>
            </div>

            {activeIntent && (
              <Badge className="bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold text-xs gap-1.5 py-1">
                <Settings className="w-3 h-3" /> Active: {activeIntent}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="text-[11px] font-bold">Federated Session Secured</span>
          </div>
        </div>

        {/* Tab 1: Chat View */}
        {activeTab === 'chat' ? (
          <div className="flex-1 min-h-0 bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
            <ChatInterface 
              key={activeIntent} 
              initialQuery={activeIntent ? `I need to initiate a ${activeIntent}` : undefined} 
              onAddToNotebook={handleAddFromChat}
            />
          </div>
        ) : (
          /* Tab 2: Notebook View */
          <div className="flex-1 min-h-0 bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-headline font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" /> Enterprise Session Notebook
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Add custom notes or click "Add to Note" on any AI interaction to keep an immutable work log.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleExportNotebook}
                  className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Export Notes (.txt)
                </Button>
              </div>
            </div>

            {/* Quick Add Note Form */}
            <form onSubmit={handleAddManualNote} className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80 space-y-3">
              <div className="flex items-center gap-2">
                <Input 
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  placeholder="Note Title / Subject..."
                  className="h-9 text-xs rounded-xl bg-white border-slate-200 text-slate-900 font-semibold"
                />
                <Button 
                  type="submit" 
                  size="sm"
                  className="h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs gap-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Save Note
                </Button>
              </div>
              <Textarea 
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                placeholder="Write observations, transaction IDs, action items, or formulas to remember..."
                className="text-xs rounded-xl bg-white border-slate-200 text-slate-800 min-h-[70px] resize-none"
              />
            </form>

            {/* Notes List */}
            <ScrollArea className="flex-1">
              {notes.length === 0 ? (
                <div className="text-center py-12 text-slate-400 space-y-2">
                  <BookmarkCheck className="w-10 h-10 mx-auto text-slate-300" />
                  <p className="text-sm font-semibold">Notebook is currently empty.</p>
                  <p className="text-xs">Save insights from the Chat tab or write notes above.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                  {notes.map((note) => (
                    <div 
                      key={note.id}
                      className="p-4 rounded-2xl border border-slate-200/90 bg-white hover:border-blue-300 shadow-sm transition-all space-y-3 flex flex-col justify-between group"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-sm text-slate-900 leading-snug">{note.title}</h4>
                          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleCopyNote(note.content, note.id)}
                              className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
                              title="Copy note"
                            >
                              {copiedId === note.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              onClick={() => handleDeleteNote(note.id)}
                              className="p-1 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600"
                              title="Delete note"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed bg-slate-50/50 p-2.5 rounded-xl border border-slate-100 font-mono">
                          {note.content}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px] text-slate-400 font-medium">
                        <div className="flex gap-1.5">
                          {note.tags?.map((t) => (
                            <Badge key={t} variant="secondary" className="text-[9px] px-1.5 py-0 bg-blue-50 text-blue-700 border-0 font-semibold">
                              {t}
                            </Badge>
                          ))}
                        </div>
                        <span>{note.createdAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        )}
      </div>

      {/* Right Column: Execution History & Quick Notebook Access */}
      <div className="w-full xl:w-80 flex flex-col gap-4 shrink-0">
        <div className="space-y-1 px-1 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-headline font-bold text-slate-900">Execution History</h2>
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Audit Log & Notebook</p>
          </div>
          <Badge className="bg-slate-900 text-white font-bold text-xs">{MOCK_RECORDS.length}</Badge>
        </div>

        <Card className="flex-1 min-h-0 border-slate-200/90 rounded-3xl overflow-hidden shadow-sm flex flex-col bg-slate-50/50">
          <ScrollArea className="flex-1">
            <div className="p-3 space-y-3">
              {MOCK_RECORDS.map((req) => (
                <div 
                  key={req.id} 
                  className="p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-sm transition-all space-y-2 group cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                      {req.name}
                    </p>
                    <div className={`w-2 h-2 rounded-full mt-1 ${
                      req.status === 'Synced' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'
                    }`} />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <div className="flex gap-1">
                      {req.apps.map(app => (
                        <span key={app} className="text-[9px] font-bold px-1.5 py-0.5 bg-slate-100 rounded text-slate-600">
                          {app}
                        </span>
                      ))}
                    </div>
                    <span className="font-semibold text-slate-600">{req.status}</span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
                    <div className="flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3" /> {req.updatedAt}
                    </div>
                    <span className="font-mono font-bold text-slate-400">TX-{req.id}00</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <div className="p-4 bg-gradient-to-br from-slate-900 to-indigo-950 m-2 rounded-2xl text-white space-y-2 shadow-lg border border-slate-800">
            <div className="flex items-center gap-2 text-blue-400">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Enterprise Compliance</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug font-medium">
              Every chat message and notebook entry is timestamped with cryptographic provenance and native RBAC tokens.
            </p>
          </div>
        </Card>
      </div>

    </div>
  );
}
