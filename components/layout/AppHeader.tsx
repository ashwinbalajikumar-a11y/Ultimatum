'use client';

import { 
  Shield, 
  MessageSquare, 
  FolderTree, 
  ClipboardCheck, 
  BookOpen, 
  Activity, 
  Settings, 
  User, 
  Sparkles, 
  Command, 
  Search, 
  ChevronDown, 
  Lock, 
  Layers, 
  Cpu, 
  Workflow, 
  AlertTriangle, 
  Box, 
  Database 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainNavItems = [
    { name: "Chat & Notebook", href: "/requests", icon: MessageSquare, badge: "AI" },
    { name: "Command Center", href: "/", icon: Shield },
    { name: "Approvals", href: "/approvals", icon: ClipboardCheck },
    { name: "Filing Hub", href: "/filing", icon: FolderTree },
  ];

  const adminSubPages = [
    { name: "Admin Dashboard", href: "/admin", icon: Settings, desc: "Overview & system status" },
    { name: "System Architecture", href: "/admin/architecture", icon: BookOpen, desc: "5-layer framework model" },
    { name: "AI Model Router", href: "/admin/ai", icon: Sparkles, desc: "BYOK & Genkit orchestration" },
    { name: "Enterprise Connectors", href: "/admin/applications", icon: Box, desc: "SAP, Salesforce, Rockwell" },
    { name: "No-Code Builder", href: "/admin/builder", icon: Layers, desc: "Visual schema & intent mapping" },
    { name: "Automations & Policies", href: "/admin/automations", icon: Workflow, desc: "Execution governance policies" },
    { name: "Knowledge Silos", href: "/admin/knowledge", icon: Database, desc: "Semantic domain mappings" },
    { name: "Integrations Platform", href: "/admin/integrations", icon: Cpu, desc: "Live protocol telemetry" },
    { name: "Security & RBAC Matrix", href: "/admin/security", icon: Lock, desc: "Role-based access rules" },
    { name: "Error Vault & DLQ", href: "/admin/errors", icon: AlertTriangle, desc: "Exception retry & DLQ" },
    { name: "Audit & Execution Trail", href: "/activity", icon: Activity, desc: "Complete transaction ledger" },
    { name: "Learning Center", href: "/learning", icon: BookOpen, desc: "Platform tutorials & docs" },
  ];

  const isAdminActive = pathname.startsWith('/admin') || pathname === '/activity' || pathname === '/learning';

  return (
    <header className={cn(
      "h-16 px-6 flex items-center justify-between sticky top-0 z-50 w-full transition-all duration-200 select-none",
      scrolled 
        ? "bg-white/95 dark:bg-[#0c0e14]/95 backdrop-blur-md border-b border-slate-300 dark:border-[#1e222d] shadow-sm" 
        : "bg-white/85 dark:bg-[#0c0e14]/85 backdrop-blur-sm border-b border-slate-200 dark:border-[#191d26]"
    )}>
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-headline font-bold text-base tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                Ultimatum
              </span>
              <Badge variant="outline" className="text-[10px] font-semibold px-1.5 py-0 bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/60 rounded">
                v1.2
              </Badge>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium -mt-0.5 hidden sm:inline">Enterprise Neural Bridge</span>
          </div>
        </Link>
        
        {/* Navigation Bar with Visible Large Icons */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-100 dark:bg-[#13161f] p-1.5 rounded-2xl border border-slate-200/90 dark:border-[#1e222d]">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link key={item.name} href={item.href}>
                <button
                  className={cn(
                    "text-[13px] font-semibold gap-2.5 h-9 px-3.5 rounded-xl transition-all flex items-center whitespace-nowrap",
                    isActive 
                      ? "bg-white dark:bg-[#1a1f2c] text-blue-700 dark:text-blue-400 shadow-sm border border-slate-300 dark:border-[#2a3040] font-bold" 
                      : "text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 hover:bg-white/70 dark:hover:bg-[#161a24]"
                  )}
                >
                  <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400")} />
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="px-1.5 py-0.2 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              </Link>
            );
          })}

          {/* Admin Suite Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "text-[13px] font-semibold gap-2 h-9 px-3.5 rounded-xl transition-all flex items-center whitespace-nowrap",
                  isAdminActive 
                    ? "bg-white dark:bg-[#1a1f2c] text-blue-700 dark:text-blue-400 shadow-sm border border-slate-300 dark:border-[#2a3040] font-bold" 
                    : "text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 hover:bg-white/70 dark:hover:bg-[#161a24]"
                )}
              >
                <Settings className={cn("w-5 h-5 shrink-0", isAdminActive ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400")} />
                <span>Admin Suite</span>
                <ChevronDown className="w-4 h-4 text-slate-500 ml-0.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-2 rounded-2xl bg-white dark:bg-[#111319] border border-slate-200 dark:border-[#1e222d] shadow-xl max-h-[85vh] overflow-y-auto custom-scrollbar">
              <DropdownMenuLabel className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                Enterprise Administration & Pages
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-slate-100 dark:bg-[#1e222d]" />
              <div className="grid grid-cols-1 gap-1 py-1">
                {adminSubPages.map((page) => (
                  <DropdownMenuItem key={page.name} asChild className="p-0">
                    <Link
                      href={page.href}
                      className={cn(
                        "flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#161a24] transition-colors w-full cursor-pointer",
                        pathname === page.href ? "bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/50 dark:border-blue-800/40" : ""
                      )}
                    >
                      <div className="p-2 rounded-lg bg-slate-100 dark:bg-[#1a1f2c] text-slate-700 shrink-0 mt-0.5">
                        <page.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-tight">{page.name}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-normal truncate">{page.desc}</p>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Quick Query Button */}
        <button 
          onClick={() => router.push('/ask')}
          className="hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#13161f] hover:bg-slate-200/70 dark:hover:bg-[#1a1f2c] border border-slate-300 dark:border-[#202532] text-slate-700 dark:text-slate-300 text-xs transition-all"
        >
          <Search className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          <span className="font-semibold">Quick Query...</span>
          <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-[#1c202b] border border-slate-300 dark:border-[#272d3d] rounded text-slate-600 dark:text-slate-400 font-bold">
            <Command className="w-3 h-3" /> K
          </kbd>
        </button>

        {/* Theme Toggle Button */}
        <ThemeToggle />

        <Link href="/requests">
          <Button 
            size="sm" 
            className="rounded-xl font-bold gap-2 h-9 text-xs px-3.5 bg-blue-600 hover:bg-blue-700 text-white shadow-sm border-0 transition-all active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Open Chat</span>
          </Button>
        </Link>

        <Link href="/profile">
          <Button 
            variant="outline" 
            size="sm"
            className={cn(
              "rounded-xl font-bold gap-2 h-9 text-xs px-3 transition-all",
              pathname === '/profile' 
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white" 
                : "border-slate-300 dark:border-[#202532] bg-white dark:bg-[#13161f] hover:bg-slate-100 dark:hover:bg-[#1a1f2c] text-slate-800 dark:text-slate-200"
            )}
          >
            <div className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-700 dark:text-slate-200">
              <User className="w-3.5 h-3.5" />
            </div>
            <span className="hidden sm:inline">Account</span>
          </Button>
        </Link>
      </div>
    </header>
  );
}
