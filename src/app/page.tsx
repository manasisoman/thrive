"use client";

import { useRouter } from "next/navigation";
import { Sparkles, Briefcase, Users, Home, GraduationCap, ArrowRight, Zap, MessageCircle, Globe } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      {/* Hero */}
      <div className="mx-auto max-w-5xl px-4 pt-20 pb-16">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25">
            <Sparkles size={28} className="text-white" />
          </div>
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-6xl">
            Thrive
          </h1>
          <p className="mb-2 text-xl font-medium text-zinc-600 dark:text-zinc-400">
            Stay informed. Stay relevant. Always have something to say.
          </p>
          <p className="mb-10 max-w-2xl text-base text-zinc-500 dark:text-zinc-500">
            Your personalized news hub that curates the most important stories,
            trends, and talking points — tailored to every part of your life.
          </p>
          <button
            onClick={() => router.push("/onboarding")}
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:shadow-xl hover:shadow-indigo-500/40"
          >
            Get Started
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
          <button
            onClick={() => router.push("/dashboard")}
            className="mt-4 text-sm font-medium text-zinc-500 underline-offset-4 hover:text-zinc-700 hover:underline dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Skip to dashboard
          </button>
        </div>

        {/* Feature cards */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Briefcase,
              title: "Work",
              desc: "Industry news, market moves, and leadership insights",
              color: "#3B82F6",
            },
            {
              icon: Users,
              title: "Social",
              desc: "Trending topics, pop culture, and viral moments",
              color: "#8B5CF6",
            },
            {
              icon: Home,
              title: "Family",
              desc: "Health, lifestyle, and stories that matter at home",
              color: "#10B981",
            },
            {
              icon: GraduationCap,
              title: "School",
              desc: "Academic trends, campus culture, and study tips",
              color: "#F59E0B",
            },
          ].map((env) => (
            <div
              key={env.title}
              className="group rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-lg dark:border-zinc-700/50 dark:bg-zinc-800/50 dark:hover:border-zinc-600"
            >
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg"
                style={{ backgroundColor: env.color + "15" }}
              >
                <env.icon size={20} style={{ color: env.color }} />
              </div>
              <h3 className="mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {env.title}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {env.desc}
              </p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-24 text-center">
          <h2 className="mb-12 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            How Thrive Works
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: Globe,
                title: "We Aggregate",
                desc: "Pull from news outlets, Twitter, TikTok, Instagram, Reddit, stock markets, and more.",
              },
              {
                icon: Zap,
                title: "We Personalize",
                desc: "Filter and rank what matters to you based on your environments and interests.",
              },
              {
                icon: MessageCircle,
                title: "You Thrive",
                desc: "Get concise talking points you can use at work, with friends, or at the dinner table.",
              },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-900/20">
                  <step.icon
                    size={24}
                    className="text-indigo-600 dark:text-indigo-400"
                  />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-5xl px-4 py-8 text-center text-xs text-zinc-400">
          Thrive — daily personalized nuggets of info to make you thrive at
          work, home, and with friends.
        </div>
      </footer>
    </div>
  );
}
