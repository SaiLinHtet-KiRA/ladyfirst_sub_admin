"use client";

import { tabs } from "@/constant/data";
import { Tabs } from "@/components/Tabs";
import { NavigationFooter } from "@/components/Footer";

export default function NavigationTabs() {
  return (
    <nav className="flex flex-col h-full w-60 shrink-0 bg-sidebar border-r border-border">
      <header className="px-5 py-6 border-b border-border">
        <h1 className="text-base font-semibold text-foreground tracking-tight">
          LadyFirst Admin
        </h1>
        <p className="text-xs text-muted mt-0.5">Dashboard</p>
      </header>

      <section className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {tabs.map((tab) => (
          <Tabs {...tab} key={tab.path} />
        ))}
      </section>

      <NavigationFooter />
    </nav>
  );
}
