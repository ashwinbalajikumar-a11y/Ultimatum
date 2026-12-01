"use client"

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardRedirect() {
  const router = useRouter();
  
  useEffect(() => {
    router.replace("/");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <div className="animate-pulse font-headline font-bold text-neutral-400">
        Redirecting to Authoritative Home...
      </div>
    </div>
  );
}
