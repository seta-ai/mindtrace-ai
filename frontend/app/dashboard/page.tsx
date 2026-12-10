
"use client";

import Link from "next/link";
import {
  BrainCircuit,
  LayoutDashboard,
  Network,
  BookOpen,
  Settings,
  Search,
  Bell,
  ArrowUpRight,
  Target,
  Clock,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const topics = [
  { name: "Neural Networks", progress: 85, color: "bg-teal-400" },
  { name: "Machine Learning", progress: 65, color: "bg-violet-400" },
  { name: "Statistics", progress: 42, color: "bg-amber-400" },
];

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#0B1020] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#10172A] p-6 md:flex md:flex-col">
          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-600 p-2">
              <BrainCircuit size={24} />
            </div>
            <span className="text-xl font-bold">MINDTRACE</span>
          </Link>

          <p className="mt-12 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Workspace
          </p>

          <nav className="mt-5 space-y-2">
            <div className="flex items-center gap-3 rounded-xl bg-violet-600/20 px-4 py-3 text-violet-300">
              <LayoutDashboard size={19} />
              <span className="text-sm font-medium">Overview</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-400">
              <Network size={19} />
              <span className="text-sm">Knowledge Map</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-400">
              <BookOpen size={19} />
              <span className="text-sm">My Learning</span>
            </div>
          </nav>

          <div className="mt-auto">
            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-400">
              <Settings size={19} />
              <span className="text-sm">Settings</span>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#151D32] p-4">
              <div className="flex items-center gap-2 text-violet-300">
                <Sparkles size={16} />
                <span className="text-xs font-semibold">MINDTRACE AI</span>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-400">
                Understand your thinking. Improve your learning.
              </p>
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1 p-6 md:p-10">
          <header className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-sm text-slate-400">Your workspace</p>
              <h1 className="mt-1 text-3xl font-bold">Dashboard</h1>
              <p className="mt-2 text-sm text-slate-400">
                Your learning journey, all in one place.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="rounded-xl border border-white/10 p-3 text-slate-400">
                <Search size={19} />
              </button>
              <button className="rounded-xl border border-white/10 p-3 text-slate-400">
                <Bell size={19} />
              </button>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 font-bold">
                M
              </div>
            </div>
          </header>

          <div className="mt-10 rounded-3xl border border-violet-400/20 bg-gradient-to-r from-violet-600/20 to-teal-500/10 p-7 md:p-9">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-sm text-violet-300">
                  <Sparkles size={17} />
                  YOUR LEARNING SPACE
                </div>
                <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                  Every mistake is a clue.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                  Start a learning session to uncover your knowledge gaps
                  and understand the thinking behind your answers.
                </p>
                <Link
                  href="/learn"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500"
                >
                  Start learning
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              <div className="hidden rounded-3xl border border-white/10 bg-[#0B1020]/60 p-7 md:block">
                <BrainCircuit size={75} className="text-violet-300" />
              </div>
            </div>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                label: "Concepts explored",
                value: "12",
                icon: BookOpen,
                detail: "Learning activity",
              },
              {
                label: "Understanding level",
                value: "72%",
                icon: Target,
                detail: "Illustrative progress",
              },
              {
                label: "Learning time",
                value: "4.5h",
                icon: Clock,
                detail: "Time invested",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-[#151D32] p-6"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">{stat.label}</p>
                    <Icon size={20} className="text-violet-300" />
                  </div>
                  <h3 className="mt-5 text-3xl font-bold">{stat.value}</h3>
                  <p className="mt-2 text-xs text-slate-500">{stat.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#151D32] p-7">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Your knowledge</h2>
                <Network size={20} className="text-violet-300" />
              </div>
              <p className="mt-2 text-sm text-slate-400">
                Explore your current understanding by topic.
              </p>

              <div className="mt-8 space-y-7">
                {topics.map((topic) => (
                  <div key={topic.name}>
                    <div className="mb-3 flex justify-between text-sm">
                      <span className="text-slate-300">{topic.name}</span>
                      <span className="text-slate-400">{topic.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-700">
                      <div
                        className={`h-2 rounded-full ${topic.color}`}
                        style={{ width: `${topic.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/knowledge-map"
                className="mt-9 flex items-center justify-between rounded-xl border border-white/10 p-4 text-sm text-violet-300 transition hover:bg-white/5"
              >
                Explore knowledge map
                <ChevronRight size={18} />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#151D32] p-7">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-teal-300" />
                <h2 className="text-lg font-semibold">AI learning insight</h2>
              </div>

              <div className="mt-7 rounded-xl border border-teal-400/20 bg-teal-400/5 p-5">
                <p className="text-sm font-semibold text-teal-300">
                  Potential knowledge gap
                </p>
                <h3 className="mt-3 text-lg font-semibold">
                  Understanding model weights
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Your illustrative learning profile suggests that
                  understanding how weights influence neural network
                  outputs deserves further attention.
                </p>
              </div>

              <Link
                href="/learn"
                className="mt-6 flex items-center justify-between text-sm text-violet-300 hover:text-violet-200"
              >
                Improve your understanding
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <footer className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
            MINDTRACE AI · Understand how you think.
          </footer>
        </section>
      </div>
    </main>
  );
}
