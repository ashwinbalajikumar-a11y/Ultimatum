'use client';

import { useTheme } from 'next-themes';
import { Sun, Moon, Laptop, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#161822] border border-slate-300 dark:border-[#212634]" />
    );
  }

  const currentIcon = () => {
    if (theme === 'dark') {
      return <Moon className="w-4 h-4 text-blue-400" />;
    }
    if (theme === 'light') {
      return <Sun className="w-4 h-4 text-amber-500" />;
    }
    return <Laptop className="w-4 h-4 text-slate-500 dark:text-slate-400" />;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 rounded-lg border-slate-200 dark:border-[#212634] bg-white dark:bg-[#111319] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#161822] transition-colors"
          title={`Theme: ${theme || 'system'}`}
        >
          {currentIcon()}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36 rounded-xl border border-slate-200 dark:border-[#212634] bg-white dark:bg-[#111319] p-1 shadow-lg text-xs">
        <DropdownMenuItem
          onClick={() => setTheme('light')}
          className="flex items-center justify-between px-2.5 py-1.5 rounded-lg cursor-pointer text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#161822]"
        >
          <div className="flex items-center gap-2">
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span>Light</span>
          </div>
          {theme === 'light' && <Check className="w-3.5 h-3.5 text-blue-500" />}
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme('dark')}
          className="flex items-center justify-between px-2.5 py-1.5 rounded-lg cursor-pointer text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#161822]"
        >
          <div className="flex items-center gap-2">
            <Moon className="w-3.5 h-3.5 text-blue-400" />
            <span>Dark</span>
          </div>
          {theme === 'dark' && <Check className="w-3.5 h-3.5 text-blue-500" />}
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme('system')}
          className="flex items-center justify-between px-2.5 py-1.5 rounded-lg cursor-pointer text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#161822]"
        >
          <div className="flex items-center gap-2">
            <Laptop className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>System</span>
          </div>
          {theme === 'system' && <Check className="w-3.5 h-3.5 text-blue-500" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
