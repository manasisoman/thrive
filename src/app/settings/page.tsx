"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Environment, ENVIRONMENT_CONFIGS } from "@/types";
import Header from "@/components/Header";
import {
  Briefcase,
  Users,
  Home,
  GraduationCap,
  Check,
  Save,
  Key,
  Info,
  ArrowRight,
} from "lucide-react";

const iconMap = { Briefcase, Users, Home, GraduationCap };

interface Preferences {
  environments: Environment[];
  interests: Record<Environment, string[]>;
}

export default function SettingsPage() {
  const router = useRouter();
  const [preferences, setPreferences] = useState<Preferences>({
    environments: ["work", "social", "family"],
    interests: { work: [], social: [], family: [], school: [] },
  });
  const [saved, setSaved] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(true);
  const [apiKeys, setApiKeys] = useState({
    newsApi: "",
    alphaVantage: "",
    redditClientId: "",
    redditSecret: "",
  });

  useEffect(() => {
    const stored = localStorage.getItem("thrive-preferences");
    if (stored) {
      setPreferences(JSON.parse(stored));
    }
    const storedKeys = localStorage.getItem("thrive-api-keys");
    if (storedKeys) {
      setApiKeys(JSON.parse(storedKeys));
    }
  }, []);

  const toggleEnv = (env: Environment) => {
    setPreferences((prev) => ({
      ...prev,
      environments: prev.environments.includes(env)
        ? prev.environments.filter((e) => e !== env)
        : [...prev.environments, env],
    }));
  };

  const toggleInterest = (env: Environment, interest: string) => {
    setPreferences((prev) => ({
      ...prev,
      interests: {
        ...prev.interests,
        [env]: prev.interests[env].includes(interest)
          ? prev.interests[env].filter((i) => i !== interest)
          : [...prev.interests[env], interest],
      },
    }));
  };

  const handleSave = () => {
    localStorage.setItem("thrive-preferences", JSON.stringify(preferences));
    localStorage.setItem("thrive-api-keys", JSON.stringify(apiKeys));
    setSaved(true);
    setHasUnsavedChanges(false);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Settings
        </h1>

        {/* Environments */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Your Environments
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {ENVIRONMENT_CONFIGS.map((config) => {
              const Icon = iconMap[config.icon as keyof typeof iconMap];
              const selected = preferences.environments.includes(config.id);

              return (
                <button
                  key={config.id}
                  onClick={() => toggleEnv(config.id)}
                  className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all ${
                    selected
                      ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-900/20"
                      : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800/50"
                  }`}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: config.color + "15" }}
                  >
                    <Icon size={20} style={{ color: config.color }} />
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {config.label}
                    </span>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {config.description}
                    </p>
                  </div>
                  {selected && (
                    <Check
                      size={16}
                      className="text-indigo-500 dark:text-indigo-400"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Interests per environment */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Interests by Environment
          </h2>
          <div className="space-y-6">
            {preferences.environments.map((env) => {
              const config = ENVIRONMENT_CONFIGS.find((c) => c.id === env)!;
              return (
                <div
                  key={env}
                  className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700/50 dark:bg-zinc-800/50"
                >
                  <h3
                    className="mb-3 text-sm font-semibold"
                    style={{ color: config.color }}
                  >
                    {config.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {config.defaultInterests.map((interest) => {
                      const selected =
                        preferences.interests[env]?.includes(interest);
                      return (
                        <button
                          key={interest}
                          onClick={() => toggleInterest(env, interest)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                            selected
                              ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
                              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                          }`}
                        >
                          {selected && (
                            <Check size={10} className="mr-1 inline" />
                          )}
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* API Keys */}
        <section className="mb-8">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            <Key size={18} /> API Keys
          </h2>
          <div className="mb-4 flex items-start gap-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-700 dark:bg-blue-900/20 dark:text-blue-300">
            <Info size={14} className="mt-0.5 shrink-0" />
            <span>
              API key support is coming soon. Entering keys here does not yet
              affect live data — Thrive currently uses server-side configuration.
              Keys are stored locally in your browser for future use.
            </span>
          </div>
          <div className="space-y-3">
            {[
              {
                key: "newsApi" as const,
                label: "NewsAPI Key",
                placeholder: "Get from newsapi.org",
              },
              {
                key: "alphaVantage" as const,
                label: "Alpha Vantage Key",
                placeholder: "Get from alphavantage.co",
              },
              {
                key: "redditClientId" as const,
                label: "Reddit Client ID",
                placeholder: "Get from reddit.com/prefs/apps",
              },
              {
                key: "redditSecret" as const,
                label: "Reddit Secret",
                placeholder: "Reddit app secret",
              },
            ].map((field) => (
              <div key={field.key}>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {field.label}
                </label>
                <input
                  type="password"
                  value={apiKeys[field.key]}
                  onChange={(e) =>
                    setApiKeys((prev) => ({
                      ...prev,
                      [field.key]: e.target.value,
                    }))
                  }
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Save */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all ${
              saved
                ? "bg-green-500"
                : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg"
            }`}
          >
            {saved ? (
              <>
                <Check size={16} /> Saved!
              </>
            ) : (
              <>
                <Save size={16} /> Save Preferences
              </>
            )}
          </button>
          {!hasUnsavedChanges && (
            <button
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-6 py-3 text-sm font-semibold text-indigo-600 transition-all hover:bg-indigo-50 dark:border-indigo-800 dark:bg-zinc-800 dark:text-indigo-400 dark:hover:bg-zinc-700"
            >
              Go to Dashboard <ArrowRight size={14} />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
