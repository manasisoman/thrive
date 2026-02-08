"use client";

import { Environment, ENVIRONMENT_CONFIGS } from "@/types";
import {
  Briefcase,
  Users,
  Home,
  GraduationCap,
} from "lucide-react";

const iconMap = {
  Briefcase,
  Users,
  Home,
  GraduationCap,
};

interface EnvironmentTabsProps {
  active: Environment;
  onChange: (env: Environment) => void;
  enabledEnvironments?: Environment[];
}

export default function EnvironmentTabs({
  active,
  onChange,
  enabledEnvironments,
}: EnvironmentTabsProps) {
  const configs = enabledEnvironments
    ? ENVIRONMENT_CONFIGS.filter((c) => enabledEnvironments.includes(c.id))
    : ENVIRONMENT_CONFIGS;

  return (
    <div className="flex gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800/50">
      {configs.map((config) => {
        const Icon = iconMap[config.icon as keyof typeof iconMap];
        const isActive = active === config.id;

        return (
          <button
            key={config.id}
            onClick={() => onChange(config.id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
              isActive
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
                : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            <Icon
              size={16}
              style={{ color: isActive ? config.color : undefined }}
            />
            <span className="hidden sm:inline">{config.label}</span>
          </button>
        );
      })}
    </div>
  );
}
