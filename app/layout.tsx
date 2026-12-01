import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase";
import { AppHeader } from "@/components/layout/AppHeader";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: 'Ultimatum | Enterprise Orchestration Platform',
  description: 'AI-Powered Enterprise Command Center & Multi-System Orchestration Engine',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#f8fafc] dark:bg-[#090a0f] text-slate-800 dark:text-slate-200 selection:bg-blue-500/20 overflow-x-hidden w-full text-[12px] leading-relaxed transition-colors duration-150">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <FirebaseClientProvider>
            <div className="min-h-screen flex flex-col w-full bg-[#f8fafc] dark:bg-[#090a0f]">
              <AppHeader />
              <main className="flex-1 w-full max-w-full overflow-x-hidden">
                {children}
              </main>
            </div>
          </FirebaseClientProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
