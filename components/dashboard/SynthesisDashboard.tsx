"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Area, AreaChart, XAxis, YAxis } from "recharts";
import { MOCK_CHART_DATA } from "@/lib/mock-data";

export function SynthesisDashboard() {
  const chartConfig = {
    activeTasks: { label: "Active", color: "hsl(var(--primary))" },
    completedTasks: { label: "Completed", color: "hsl(var(--accent))" },
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="glass-panel border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Syncs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">1,284</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="glass-panel border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">App Connectivity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">98.2%</div>
            <p className="text-xs text-muted-foreground">10/10 nodes active</p>
          </CardContent>
        </Card>
        <Card className="glass-panel border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Synthesis Accuracy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">99.9%</div>
            <p className="text-xs text-muted-foreground">AI Verification Pass</p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel border-none glow-indigo overflow-hidden">
        <CardHeader>
          <CardTitle className="text-lg font-headline">Operational Velocity</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] w-full pt-4">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <AreaChart data={MOCK_CHART_DATA}>
              <defs>
                <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis hide />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area type="monotone" dataKey="activeTasks" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorActive)" strokeWidth={3} />
              <Area type="monotone" dataKey="completedTasks" stroke="hsl(var(--accent))" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
