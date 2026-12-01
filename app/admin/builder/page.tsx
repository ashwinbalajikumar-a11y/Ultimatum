
"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Layers, ArrowLeft, Plus, Save, Shuffle, ArrowRight, Code2, Trash2, Info } from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { INTEGRATED_APPS } from "@/lib/mock-data";

interface FieldMapRow {
  id: string;
  businessField: string;
  systemDialectField: string;
  required: boolean;
  transformation: string;
}

export default function NoCodeBuilderPage() {
  const { toast } = useToast();
  const [selectedSystem, setSelectedSystem] = useState(INTEGRATED_APPS[0].name);
  const [connectorName, setConnectorName] = useState("Custom Enterprise Bridge");
  
  const [mappings, setMappings] = useState<FieldMapRow[]>([
    { id: "1", businessField: "orderId", systemDialectField: "EBELN", required: true, transformation: "None" },
    { id: "2", businessField: "supplierCode", systemDialectField: "LIFNR", required: true, transformation: "Uppercase" },
    { id: "3", businessField: "sku", systemDialectField: "MATNR", required: false, transformation: "Trim text" },
    { id: "4", businessField: "quantity", systemDialectField: "MENGE", required: true, transformation: "Int Conversion" },
  ]);

  const addRow = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setMappings([...mappings, { id: newId, businessField: "", systemDialectField: "", required: false, transformation: "None" }]);
  };

  const updateRow = (id: string, key: keyof FieldMapRow, value: any) => {
    setMappings(mappings.map(row => row.id === id ? { ...row, [key]: value } : row));
  };

  const removeRow = (id: string) => {
    if (mappings.length <= 1) {
      toast({
        variant: "destructive",
        title: "Minimum Mapping Required",
        description: "At least one authoritative field mapping must exist in the blueprint.",
      });
      return;
    }
    setMappings(mappings.filter(row => row.id !== id));
  };

  const handleSaveConfig = () => {
    toast({
      title: "Blueprint Compiled",
      description: `Authoritative mapping for ${selectedSystem} has been synchronized to the abstraction layer.`,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="rounded-full bg-neutral-100">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-headline font-bold text-neutral-900">Visual Schema Builder</h1>
            <p className="text-neutral-500 font-medium">Map any number of enterprise fields to business concepts with no code.</p>
          </div>
        </div>
        <Badge variant="secondary" className="bg-purple-100 text-purple-700 font-bold uppercase text-[9px] px-3 py-1">
          MCP Standard v1.0
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-neutral-100 rounded-[2.5rem] shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-neutral-50/50 p-8 border-b border-neutral-100">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-headline font-bold flex items-center gap-2">
                    <Shuffle className="w-5 h-5 text-purple-600" />
                    Field Mapping Workspace
                  </CardTitle>
                  <CardDescription>Establish semantic bridges between your business intent and system data.</CardDescription>
                </div>
                <Badge variant="outline" className="text-[10px] border-purple-200 text-purple-600 bg-purple-50">
                  {mappings.length} Fields Defined
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Target Enterprise App</Label>
                  <Select value={selectedSystem} onValueChange={setSelectedSystem}>
                    <SelectTrigger className="rounded-xl bg-neutral-50 h-12 border-neutral-100 shadow-none">
                      <SelectValue placeholder="Select system" />
                    </SelectTrigger>
                    <SelectContent>
                      {INTEGRATED_APPS.map(app => (
                        <SelectItem key={app.name} value={app.name}>{app.name} ({app.category})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Blueprint Version Alias</Label>
                  <Input 
                    value={connectorName} 
                    onChange={(e) => setConnectorName(e.target.value)}
                    className="rounded-xl bg-neutral-50 h-12 border-neutral-100 shadow-none" 
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-neutral-400 font-bold text-[10px] uppercase tracking-widest px-2 pb-2 border-b border-neutral-50">
                  <span className="w-[35%]">Business Logic Key</span>
                  <span className="w-[35%]">System Backend field</span>
                  <span className="w-[20%]">Rule</span>
                  <span className="w-10"></span>
                </div>

                <ScrollArea className="max-h-[500px] pr-4 -mr-4">
                  <div className="space-y-3">
                    {mappings.map((row) => (
                      <div key={row.id} className="flex items-center gap-3 bg-neutral-50/50 p-3 rounded-2xl border border-neutral-100 group hover:border-purple-200 hover:bg-white transition-all">
                        <div className="w-[35%]">
                          <Input 
                            placeholder="e.g. quantity" 
                            value={row.businessField}
                            onChange={(e) => updateRow(row.id, "businessField", e.target.value)}
                            className="bg-white rounded-xl h-10 text-xs border-neutral-200 shadow-none"
                          />
                        </div>
                        <ArrowRight className="w-3 h-3 text-neutral-300 shrink-0" />
                        <div className="w-[35%]">
                          <Input 
                            placeholder="e.g. MENGE" 
                            value={row.systemDialectField}
                            onChange={(e) => updateRow(row.id, "systemDialectField", e.target.value)}
                            className="bg-white rounded-xl h-10 text-xs border-neutral-200 font-mono shadow-none"
                          />
                        </div>
                        <div className="w-[20%]">
                          <Select value={row.transformation} onValueChange={(val) => updateRow(row.id, "transformation", val)}>
                            <SelectTrigger className="bg-white rounded-xl h-10 text-[10px] border-neutral-200 shadow-none">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="None">Direct</SelectItem>
                              <SelectItem value="Uppercase">UPPER</SelectItem>
                              <SelectItem value="Trim text">Trim</SelectItem>
                              <SelectItem value="Int Conversion">Int</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => removeRow(row.id)} 
                          className="h-10 w-10 text-neutral-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <Button onClick={addRow} variant="outline" className="w-full h-14 rounded-2xl border-dashed border-neutral-200 bg-neutral-50 hover:bg-purple-50 hover:border-purple-200 hover:text-purple-600 transition-all gap-2 font-bold text-xs">
                  <Plus className="w-4 h-4" /> Add Field Mapping
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-neutral-100 rounded-[2.5rem] shadow-sm bg-neutral-900 text-white overflow-hidden relative">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-center gap-2 text-purple-400 mb-2">
                <Code2 className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-widest">Live Abstraction Preview</span>
              </div>
              <CardTitle className="text-xl font-headline font-bold">MCP Blueprint</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-4 relative z-10">
              <p className="text-xs text-neutral-400 leading-relaxed">
                Ultimatum dynamically translates these mappings into an executable schema definition for the Abstraction Layer.
              </p>
              <div className="p-5 bg-black/40 rounded-2xl font-mono text-[10px] text-purple-300 space-y-2 border border-neutral-800 backdrop-blur-sm">
                <div className="text-neutral-500">// {selectedSystem} Mapping</div>
                <p>{"{"}</p>
                <p className="pl-4">"systemId": "{selectedSystem.toLowerCase().replace(' ', '-')}",</p>
                <p className="pl-4">"mappings": [</p>
                {mappings.slice(0, 4).map((m, idx) => (
                  <p key={idx} className="pl-8">{"{"} "{m.businessField || '...' }": "{m.systemDialectField || '...' }" {"}"}{idx < mappings.length - 1 ? ',' : ''}</p>
                ))}
                {mappings.length > 4 && <p className="pl-8 text-neutral-600">... and {mappings.length - 4} more</p>}
                <p className="pl-4">]</p>
                <p>{"{"}</p>
              </div>
              <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
                <Info className="w-3 h-3 text-purple-400 shrink-0" />
                <p className="text-[9px] text-neutral-400">Changes deploy instantly to all federated orchestration tunnels.</p>
              </div>
            </CardContent>
          </Card>

          <Button 
            onClick={handleSaveConfig} 
            className="w-full bg-black hover:bg-neutral-800 text-white rounded-[2rem] h-16 font-bold text-lg shadow-xl gap-3 transition-all active:scale-95"
          >
            <Save className="w-5 h-5" /> Persist Mapping Blueprint
          </Button>
        </div>
      </div>
    </div>
  );
}
