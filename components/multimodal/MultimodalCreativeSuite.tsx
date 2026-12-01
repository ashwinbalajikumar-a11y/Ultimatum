"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ultimatumImageGeneration } from "@/ai/flows/ultimatum-image-generation";
import { Card, CardContent } from "@/components/ui/card";
import { Image as ImageIcon, Music, Loader2, Download, Play, PlusCircle } from "lucide-react";
import Image from "next/image";

export function MultimodalCreativeSuite() {
  const [prompt, setPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'photo' | 'audio'>('photo');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    try {
      if (activeTab === 'photo') {
        const result = await ultimatumImageGeneration({ description: prompt });
        setGeneratedImage(result.imageUrl);
      }
      // Audio generation mock for this prototype
    } catch (err) {
      console.error("Creative suite failure:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="glass-panel border-none h-full flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-headline font-bold">Multimodal Creative Suite</h2>
        <div className="flex bg-secondary/30 p-1 rounded-lg">
          <Button 
            size="sm" 
            variant={activeTab === 'photo' ? 'secondary' : 'ghost'} 
            onClick={() => setActiveTab('photo')}
            className="text-xs h-7 px-3"
          >
            <ImageIcon className="w-3 h-3 mr-2" /> Photo
          </Button>
          <Button 
            size="sm" 
            variant={activeTab === 'audio' ? 'secondary' : 'ghost'} 
            onClick={() => setActiveTab('audio')}
            className="text-xs h-7 px-3"
          >
            <Music className="w-3 h-3 mr-2" /> Audio
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 min-h-0">
        <div className="relative aspect-video rounded-xl bg-secondary/20 border border-white/5 flex items-center justify-center overflow-hidden group">
          {isGenerating ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-xs text-muted-foreground">Orchestrating pixels...</p>
            </div>
          ) : generatedImage ? (
            <>
              <Image 
                src={generatedImage} 
                alt="Generated" 
                fill 
                className="object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button size="icon" variant="secondary" className="rounded-full"><Download className="w-4 h-4" /></Button>
                <Button size="icon" variant="secondary" className="rounded-full"><PlusCircle className="w-4 h-4" /></Button>
              </div>
            </>
          ) : activeTab === 'audio' ? (
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <Play className="w-6 h-6 text-accent fill-accent" />
              </div>
              <p className="text-xs text-muted-foreground text-center px-4">Audio synthesis active. Generate custom sonic assets for your project.</p>
            </div>
          ) : (
            <div className="text-center p-4">
              <ImageIcon className="w-10 h-10 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-xs text-muted-foreground italic">"A high-tech control room with holograms"</p>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Input 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={activeTab === 'photo' ? "Describe the asset..." : "Describe the mood/sound..."}
            className="bg-secondary/30 border-none text-xs"
          />
          <Button 
            size="sm" 
            disabled={isGenerating} 
            onClick={handleGenerate}
            className="bg-primary text-primary-foreground text-xs"
          >
            {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : "Gen"}
          </Button>
        </div>
      </div>
    </div>
  );
}
