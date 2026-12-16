"use client";

import { useState } from "react";
import Image from "next/image";

const tabs = [
  { id: "organize", label: "Organize Applications" },
  { id: "hired", label: "Get Hired" },
  { id: "boards", label: "Manage Boards" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function ImageTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("organize");

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-[1600px] px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Product preview</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">Built for a focused workflow</h2>
          </div>

          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-6 border-b border-border">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative pb-3 text-sm font-medium transition-colors duration-200 ${
                      active ? "text-primary" : "text-muted-foreground hover:text-white"
                    }`}
                  >
                    {tab.label}
                    {active && <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-primary" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mx-auto max-w-5xl overflow-hidden rounded-[16px] border border-border bg-[#22252A] p-2 shadow-xl">
            <div className="overflow-hidden rounded-[10px] border border-border bg-[#1B1D21]">
              {activeTab === "organize" && (
                <Image src="/hero-images/hero1.png" alt="Organize applications board" width={1200} height={800} priority />
              )}
              {activeTab === "hired" && (
                <Image src="/hero-images/hero2.png" alt="Track hiring progress" width={1200} height={800} />
              )}
              {activeTab === "boards" && (
                <Image src="/hero-images/hero3.png" alt="Manage job boards" width={1200} height={800} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}