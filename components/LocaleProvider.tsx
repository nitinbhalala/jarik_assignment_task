"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { locales } from "@/i18n/config";

export default function LocaleProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  useEffect(() => {
    const locale = pathname.split("/")[1];
    if (locales.includes(locale as any)) {
      document.documentElement.lang = locale;
    }
  }, [pathname]);

  return <>{children}</>;
}

