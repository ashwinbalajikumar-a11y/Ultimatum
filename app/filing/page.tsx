'use client';

import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FolderTree, 
  UploadCloud, 
  FileText, 
  ShieldCheck, 
  Database, 
  HardDrive, 
  CheckCircle2, 
  Loader2, 
  X,
  AlertTriangle,
  ArrowRight,
  Monitor,
  FolderOpen
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { organizeFiles, type FilingDecision } from "@/ai/flows/ultimatum-file-organizer";
import { StorageAuthority } from "@/services/storage-connector";
import { useUser } from "@/firebase";

export default function FilingHubPage() {
  const { toast } = useToast();
  const { user } = useUser();
  const [files, setFiles] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [decisions, setDecisions] = useState<FilingDecision[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploaded = e.target.files;
    if (!uploaded) return;

    Array.from(uploaded).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFiles(prev => [...prev, {
          file,
          name: file.name,
          type: file.type,
          preview: reader.result as string
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleOrganize = async () => {
    if (!files.length || !user) return;
    setIsProcessing(true);
    setDecisions([]);

    try {
      const payload = files.map(f => ({
        fileName: f.name,
        contentType: f.type,
        contentPreview: f.preview,
        userId: user.uid
      }));

      const result = await organizeFiles(payload);
      setDecisions(result.decisions);

      // Execute storage simulation
      for (const dec of result.decisions) {
        if (dec.targetSystem === 'SharePoint') await StorageAuthority.saveToSharePoint(dec.fileName, dec.suggestedPath);
        if (dec.targetSystem === 'Teams') await StorageAuthority.saveToTeams(dec.fileName, dec.suggestedPath);
        if (dec.targetSystem === 'Local') await StorageAuthority.saveToLocal(dec.fileName, dec.suggestedPath);
      }

      toast({
        title: "Digital Filing Complete",
        description: `Successfully organized ${result.decisions.length} files across authoritative systems.`,
      });
      setFiles([]);
    } catch (err) {
      console.error(err);
      toast({ variant: "destructive", title: "Archival Failure", description: "The AI archivist could not verify the storage handshake." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 text-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <Badge variant="outline" className="px-1.5 py-0 border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold text-[9px] uppercase tracking-wider rounded">
              Automated Archival Layer
            </Badge>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Digital Filing Hub</h1>
          <p className="text-xs text-slate-500 font-normal">AI-driven document classification and multi-system storage routing.</p>
        </div>

        <div className="flex items-center gap-2">
          <input type="file" multiple hidden ref={fileInputRef} onChange={handleFileChange} />
          <Button 
            onClick={() => fileInputRef.current?.click()}
            variant="outline" 
            className="rounded-lg font-semibold border-slate-300 h-8 px-3.5 gap-2 text-xs text-slate-700 hover:bg-slate-100"
          >
            <UploadCloud className="w-4 h-4 text-slate-600" />
            <span>Stage Files</span>
          </Button>
          <Button 
            onClick={handleOrganize}
            disabled={isProcessing || files.length === 0}
            className="rounded-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white h-8 px-4 shadow-xs gap-2 text-xs transition-colors"
          >
            {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <FolderTree className="w-4 h-4" />}
            <span>Save & Organize</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-slate-200/90 rounded-xl shadow-xs bg-white overflow-hidden min-h-[300px]">
            <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
              <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-blue-600" />
                <span>Staging Area</span>
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Documents waiting for AI archival analysis and placement rules.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4">
              {files.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {files.map((f, i) => (
                    <div key={i} className="relative group bg-slate-50 rounded-xl p-3 border border-slate-200/80 aspect-square flex flex-col items-center justify-center text-center gap-2">
                      <div className="w-10 h-10 bg-white rounded-lg shadow-xs border border-slate-200 flex items-center justify-center text-slate-500">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-[11px] font-semibold text-slate-700 truncate w-full px-1">{f.name}</p>
                      <button 
                        onClick={() => removeFile(i)}
                        className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove file"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2.5 py-14">
                  <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <p className="font-semibold text-xs text-slate-600">Drop enterprise documents here</p>
                  <p className="text-[11px] text-slate-400">PDFs, CSVs, contracts, or engineering specs</p>
                </div>
              )}
            </CardContent>
          </Card>

          {decisions.length > 0 && (
            <div className="space-y-3 animate-morph">
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
                Archival Execution Report
              </h2>
              <div className="space-y-2">
                {decisions.map((dec, i) => (
                  <div key={i} className="border border-slate-200 rounded-xl p-3.5 bg-white flex items-center justify-between group hover:border-blue-300 transition-all shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        dec.targetSystem === 'SharePoint' ? 'bg-indigo-50 text-indigo-600' :
                        dec.targetSystem === 'Teams' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {dec.targetSystem === 'SharePoint' ? <Database className="w-4 h-4" /> : 
                         dec.targetSystem === 'Teams' ? <Monitor className="w-4 h-4" /> : <HardDrive className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{dec.fileName}</p>
                        <div className="flex items-center gap-1.5 text-[10px]">
                          <span className="font-semibold text-slate-500 uppercase">{dec.category}</span>
                          <span className="text-slate-300">•</span>
                          <span className="font-semibold text-indigo-600 uppercase">{dec.targetSystem}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <div className="hidden md:block">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Routing Logic</p>
                        <p className="text-[11px] text-slate-600 italic max-w-[200px] truncate">{dec.reasoning}</p>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <Card className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg relative overflow-hidden border border-slate-800">
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 text-indigo-400">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="font-bold text-sm text-white">Residency Protocol</h3>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Ultimatum's Archivist enforces strict unidirectional flow for enterprise records and IP.
              </p>
              <ul className="space-y-2.5">
                <ResidencyRule icon={<Database className="w-4 h-4" />} label="Corporate IP" target="SharePoint Only" />
                <ResidencyRule icon={<Monitor className="w-4 h-4" />} label="Team Collab" target="MS Teams" />
                <ResidencyRule icon={<HardDrive className="w-4 h-4" />} label="Personal Admin" target="Local Drive" />
              </ul>
              <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-semibold text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <span>Zero Corporate Data on Local Systems</span>
              </div>
            </div>
          </Card>

          <Card className="border-slate-200 rounded-xl p-4 space-y-3 bg-white shadow-xs">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Storage Authorities
            </h3>
            <div className="space-y-2">
              <StorageStat label="SharePoint Hub" status="Verified" color="text-indigo-600" />
              <StorageStat label="Teams API" status="Synced" color="text-blue-600" />
              <StorageStat label="Local Handshake" status="Active" color="text-emerald-600" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ResidencyRule({ icon, label, target }: any) {
  return (
    <li className="flex items-center justify-between text-xs">
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-white/5 rounded text-indigo-400">{icon}</div>
        <span className="font-medium text-slate-300">{label}</span>
      </div>
      <Badge variant="outline" className="text-[9px] border-white/10 text-slate-300 uppercase px-1.5 py-0">{target}</Badge>
    </li>
  );
}

function StorageStat({ label, status, color }: any) {
  return (
    <div className="flex items-center justify-between p-2.5 bg-slate-50/70 border border-slate-100 rounded-lg">
      <span className="text-xs font-semibold text-slate-700">{label}</span>
      <span className={`text-[10px] font-bold uppercase ${color}`}>{status}</span>
    </div>
  );
}
