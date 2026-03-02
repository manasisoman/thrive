"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Environment, ENVIRONMENT_CONFIGS } from "@/types";
import {
  Briefcase,
  Users,
  Home,
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
} from "lucide-react";

const iconMap = { Briefcase, Users, Home, GraduationCap };

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selectedEnvs, setSelectedEnvs] = useState<Environment[]>([]);
  const [interests, setInterests] = useState<Record<Environment, string[]>>(
    ENVIRONMENT_CONFIGS.reduce(
      (acc, config) => ({ ...acc, [config.id]: [...config.defaultInterests] }),
      {} as Record<Environment, string[]>
    )
  );

  const toggleEnv = (env: Environment) => {
    setSelectedEnvs((prev) =>
      prev.includes(env) ? prev.filter((e) => e !== env) : [...prev, env]
    );
  };

  const toggleInterest = (env: Environment, interest: string) => {
    setInterests((prev) => ({
      ...prev,
      [env]: prev[env].includes(interest)
        ? prev[env].filter((i) => i !== interest)
        : [...prev[env], interest],
    }));
  };

  const handleFinish = () => {
    // Save preferences to localStorage for now
    localStorage.setItem(
      "thrive-preferences",
      JSON.stringify({ environments: selectedEnvs, interests })
    );
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-zinc-50 to-white px-4 dark:from-zinc-950 dark:to-zinc-900">
      <div className="w-full max-w-xl">
        {/* Progress */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === step
                  ? "w-12 bg-indigo-500"
                  : i < step
                    ? "w-8 bg-indigo-300"
                    : "w-8 bg-zinc-200 dark:bg-zinc-700"
              }`}
            />
          ))}
        </div>

        {/* Step 0: Welcome */}
        {step === 0 && (
          <div className="animate-fade-in text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600">
              <Sparkles size={28} className="text-white" />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
              Welcome to Thrive
            </h1>
            <p className="mb-8 text-base text-zinc-500 dark:text-zinc-400">
              Let&apos;s personalize your experience. We&apos;ll ask a couple
              quick questions to tailor your news feed.
            </p>
            <button
              onClick={() => setStep(1)}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 font-semibold text-white shadow-lg"
            >
              Let&apos;s Go
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        )}

        {/* Step 1: Choose Environments */}
        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="mb-2 text-center text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              Where do you want to thrive?
            </h2>
            <p className="mb-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
              Select the environments where you want to stay informed.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {ENVIRONMENT_CONFIGS.map((config) => {
                const Icon = iconMap[config.icon as keyof typeof iconMap];
                const selected = selectedEnvs.includes(config.id);

                return (
                  <button
                    key={config.id}
                    onClick={() => toggleEnv(config.id)}
                    className={`flex items-start gap-3 rounded-xl border-2 p-4 text-left transition-all ${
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
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {config.label}
                        </span>
                        {selected && (
                          <Check
                            size={16}
                            className="text-indigo-500 dark:text-indigo-400"
                          />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {config.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setStep(0)}
                className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                onClick={() => setStep(2)}
                disabled={selectedEnvs.length === 0}
                className="flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                Next <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Choose Interests */}
        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="mb-2 text-center text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              What interests you?
            </h2>
            <p className="mb-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
              Pick topics for each environment. You can always change these
              later.
            </p>

            <div className="space-y-6">
              {selectedEnvs.map((env) => {
                const config = ENVIRONMENT_CONFIGS.find((c) => c.id === env)!;
                return (
                  <div key={env}>
                    <h3
                      className="mb-2 text-sm font-semibold"
                      style={{ color: config.color }}
                    >
                      {config.label}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {config.defaultInterests.map((interest) => {
                        const selected = interests[env].includes(interest);
                        return (
                          <button
                            key={interest}
                            onClick={() => toggleInterest(env, interest)}
                            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                              selected
                                ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
                                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                            }`}
                          >
                            {selected && <Check size={10} className="mr-1 inline" />}
                            {interest}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                onClick={handleFinish}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg"
              >
                Start Thriving <Sparkles size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
