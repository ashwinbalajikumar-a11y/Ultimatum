'use client';

import { 
  Shield, 
  MessageSquare, 
  Home, 
  ClipboardCheck, 
  FolderTree, 
  Activity, 
  BookOpen, 
  Settings, 
  Sparkles, 
  CheckSquare, 
  Network,
  Users,
  Compass,
  FileQuestion,
  Layers,
  Box,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function SidebarNav() {
  const pathname = usePathname();

  const primaryItems = [
    { name: "Chat & Notebook", href: "/requests", icon: MessageSquare, badge: "AI" },
    { name: "Command Center", href: "/", icon: Home },
    { name: "Approvals", href: "/approvals", icon: ClipboardCheck },
    { name: "Filing Hub", href: "/filing", icon: FolderTree },
    { name: "Audit Trails", href: "/activity", icon: Activity },
    { name: "Knowledge", href: "/learning", icon: BookOpen },
    { name: "Admin Suite", href: "/admin", icon: Settings },
  ];

  const secondaryItems = [
    { name: "AI Router (BYOK)", href: "/admin/ai", icon: Sparkles },
    { name: "Connectors", href: "/admin/applications", icon: Box },
    { name: "No-Code Builder", href: "/admin/builder", icon: Layers },
  ];

  return (
    <aside className="w-56 shrink-0 bg-[#0c0e14] border-r border-[#191d26] hidden md:flex flex-col justify-between py-3 px-2 select-none min-h-screen text-[12px]">
      <div className="space-y-4">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 pt-1 pb-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-sm text-white tracking-tight">
              PlanFlow
            </span>
            <span className="text-[10px] text-blue-400 font-mono bg-blue-950/70 border border-blue-800/60 px-1 py-0.2 rounded">
              Ultimatum
            </span>
          </Link>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="System Connected" />
        </div>

        {/* Primary Navigation */}
        <div className="space-y-0.5">
          {primaryItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link key={item.name} href={item.href}>
                <div
                  className={cn(
                    "flex items-center justify-between px-2.5 py-1.5 rounded-md font-medium text-xs transition-colors",
                    isActive
                      ? "bg-[#2563eb] text-white font-semibold shadow-xs"
                      : "text-slate-400 hover:text-slate-100 hover:bg-[#151922]"
                  )}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <item.icon className={cn("w-3.5 h-3.5 shrink-0", isActive ? "text-white" : "text-slate-400")} />
                    <span className="truncate">{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={cn(
                      "text-[9px] font-mono px-1 py-0.2 rounded font-semibold",
                      isActive ? "bg-white/20 text-white" : "bg-blue-900/50 text-blue-300 border border-blue-800/60"
                    )}>
                      {item.badge}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Enterprise Tools Section */}
        <div className="pt-3 border-t border-[#191d26]">
          <p className="px-2.5 pb-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            Quick Connectors
          </p>
          <div className="space-y-0.5">
            {secondaryItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={cn(
                      "flex items-center gap-2.5 px-2.5 py-1.5 rounded-md font-medium text-xs transition-colors",
                      isActive
                        ? "bg-[#1d2331] text-blue-400 font-semibold border border-blue-800/40"
                        : "text-slate-400 hover:text-slate-100 hover:bg-[#151922]"
                    )}
                  >
                    <item.icon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Support */}
      <div className="px-2 pt-3 border-t border-[#191d26] space-y-1">
        <Link href="/learning" className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-slate-400 hover:text-slate-200 hover:bg-[#151922] transition-colors">
          <FileQuestion className="w-3.5 h-3.5" />
          <span>User Manuals</span>
        </Link>
        <div className="px-2 text-[10px] text-slate-500 font-mono">
          Node: Ultimatum-3006
        </div>
      </div>
    </aside>
  );
}
