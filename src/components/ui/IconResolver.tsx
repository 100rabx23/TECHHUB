"use client";

import {
  Activity,
  Bot,
  Building2,
  Cloud,
  Code2,
  Compass,
  ConciergeBell,
  Cpu,
  Database,
  Factory,
  Globe,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  Layers,
  MessageSquareCode,
  Network,
  PenTool,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const iconMap = {
  Activity,
  Bot,
  Building2,
  Cloud,
  Code2,
  Compass,
  ConciergeBell,
  Cpu,
  Database,
  Factory,
  Globe,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  Layers,
  MessageSquareCode,
  Network,
  PenTool,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sliders,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
};

export type IconName = keyof typeof iconMap;

export function IconResolver({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Component = iconMap[name as IconName] ?? Code2;
  return <Component className={className} aria-hidden="true" />;
}
