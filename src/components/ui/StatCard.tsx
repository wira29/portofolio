"use client";

import { ReactNode } from "react";
import { GlassCard } from "./Card";
import Counter from "./Counter";
import { Text } from "./Typography";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  value: number;
  label: string;
  suffix?: string;
  icon: LucideIcon;
}

export default function StatCard({ value, label, suffix = "", icon: Icon }: StatCardProps) {
  return (
    <GlassCard className="flex h-full flex-col items-center justify-center space-y-3 p-8 text-center group">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-accent/10 text-primary-accent transition-all duration-500 group-hover:scale-110 group-hover:bg-primary-accent group-hover:text-background shadow-sm">
        <Icon size={28} />
      </div>
      <div className="space-y-1">
        <div className="text-4xl font-bold font-heading text-text-primary">
          <Counter value={value} />
          {suffix}
        </div>
        <Text className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted">{label}</Text>
      </div>
    </GlassCard>
  );
}
