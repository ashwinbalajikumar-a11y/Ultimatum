
"use client"

import { MOCK_RECORDS, INTEGRATED_APPS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink, Database, CheckCircle2, ShieldCheck, Terminal } from "lucide-react";

export function SyncLedger() {
  return (
    <div className="bg-white border border-neutral-100 rounded-[2.5rem] p-8 h-full overflow-hidden flex flex-col shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neutral-900 rounded-xl">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-headline font-bold">Enterprise Audit Ledger</h2>
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Verified Propagation History</p>
          </div>
        </div>
        <div className="hidden lg:flex gap-2">
          {INTEGRATED_APPS.slice(0, 3).map(app => (
            <Badge key={app.name} variant="secondary" className="bg-neutral-50 text-[10px] text-neutral-500 border-none px-3 py-1 font-bold">
              {app.name}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="flex-1 overflow-auto custom-scrollbar">
        <Table>
          <TableHeader>
            <TableRow className="border-neutral-50 hover:bg-transparent">
              <TableHead className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Entity / Operation</TableHead>
              <TableHead className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-center">Verification</TableHead>
              <TableHead className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Propagated To</TableHead>
              <TableHead className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-right">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_RECORDS.map((record) => (
              <TableRow key={record.id} className="border-neutral-50 hover:bg-neutral-50/50 cursor-pointer group transition-colors">
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-neutral-900 text-sm group-hover:text-primary transition-colors">{record.name}</span>
                    <span className="text-[10px] text-neutral-400 font-medium">TX-ID: ULTI-{record.id}0029</span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex justify-center">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 rounded-full text-green-600 border border-green-100">
                      <ShieldCheck className="w-3 h-3" />
                      <span className="text-[10px] font-bold uppercase tracking-tight">Verified</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {record.apps.map(app => (
                      <span key={app} className="text-[9px] px-2 py-0.5 bg-neutral-100 rounded-md text-neutral-600 font-bold uppercase">{app}</span>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-xs font-bold text-neutral-400">{record.updatedAt}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
