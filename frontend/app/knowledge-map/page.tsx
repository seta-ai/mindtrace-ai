
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BrainCircuit,
  ArrowLeft,
  Network,
  Sparkles,
  CheckCircle2,
  Circle,
  AlertCircle,
} from "lucide-react";

const concepts = [
  {
    id: 1,
    name: "Neural Networks",
    status: "understood",
    description:
      "Neural networks are computational models inspired by interconnected neurons. They learn patterns by adjusting parameters.",
    x: 50,
    y: 15,
  },
  {
    id: 2,
    name: "Neurons & Layers",
    status: "understood",
    description:
      "Neurons receive inputs and pass transformed information through layers in a network.",
    x: 23,
    y: 42,
  },
  {
    id: 3,
    name: "Weights & Biases",
    status: "developing",
    description:
      "Weights control the influence of connections, while biases shift the weighted sum before activation.",
    x: 77,
    y: 42,
  },
  {
    id: 4,
    name: "Activation Functions",
    status: "learning",
    description:
      "Activation functions introduce non-linearity, allowing networks to learn complex patterns.",
    x: 23,
    y: 76,
  },
  {
    id: 5,
    name: "Forward Propagation",
    status: "learning",
    description:
      "Forward propagation passes input data through the network to generate a prediction.",
    x: 77,
    y: 76,
  },
];

const statusStyles = {
  understood: {
    color: "border-teal-400 bg-teal-400/10 text-teal-300",
    label: "Understood",
  },
  developing: {
    color: "border-amber-400 bg-amber-400/10 text-amber-300",
    label: "Developing",
  },
  learning: {
    color: "border-violet-400 bg-violet-400/10 text-violet-300",
    label: "Learning",
  },
};

export default function KnowledgeMap() {
  const [selected, setSelected] = useState(3);

  const active = concepts.find((concept) => concept.id === selected)!;

  const icons = {
    understood: CheckCircle2,
    developing: AlertCircle,
    learning: Circle,
  };

  return (
    <main className="min-h-screen bg-[#0B1020] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-600 p-2">
              <BrainCircuit size={23} />
            </div>
            <span className="text-lg font-bold">MINDTRACE</span>
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </nav>

        <header className="mt-14">
          <div className="flex items-center gap-2 text-sm text-violet-300">
            <Network size={17} />
            KNOWLEDGE EXPLORER
          </div>

          <h1 className="mt-4 text-3xl font-bold md:text-4xl">
            Your knowledge, visualised.
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Explore how concepts connect and discover which areas
            need more attention.
          </p>
        </header>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="rounded-3xl border border-white/10 bg-[#151D32] p-5 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-semibold">Neural Networks</h2>
              <span className="text-xs text-slate-500">
                Select a concept to explore
              </span>
            </div>

            <div className="relative mt-8 h-[470px] overflow-hidden rounded-2xl border border-white/5 bg-[#0B1020]">
              <svg className="absolute inset-0 h-full w-full">
                <line x1="50%" y1="22%" x2="23%" y2="39%" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="2" />
                <line x1="50%" y1="22%" x2="77%" y2="39%" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="2" />
                <line x1="23%" y1="48%" x2="23%" y2="73%" stroke="#2DD4BF" strokeOpacity="0.5" strokeWidth="2" />
                <line x1="77%" y1="48%" x2="77%" y2="73%" stroke="#2DD4BF" strokeOpacity="0.5" strokeWidth="2" />
                <line x1="23%" y1="48%" x2="77%" y2="73%" stroke="#8B5CF6" strokeOpacity="0.25" strokeDasharray="5 5" />
              </svg>

              {concepts.map((concept) => {
                const Icon = icons[concept.status as keyof typeof icons];
                const style = statusStyles[concept.status as keyof typeof statusStyles];

                return (
                  <button
                    key={concept.id}
                    onClick={() => setSelected(concept.id)}
                    style={{
                      left: `${concept.x}%`,
                      top: `${concept.y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`absolute z-10 flex w-[130px] flex-col items-center gap-2 rounded-2xl border p-3 text-center transition md:w-[155px] ${
                      style.color
                    } ${
                      selected === concept.id
                        ? "scale-105 shadow-lg shadow-violet-500/20 ring-2 ring-white/30"
                        : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Icon size={22} />
                    <span className="text-xs font-semibold leading-4 md:text-sm">
                      {concept.name}
                    </span>
                    <span className="text-[10px] opacity-70">
                      {style.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-5 text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-teal-400" />
                Understood
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                Developing
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                Learning
              </span>
            </div>
          </section>

          <aside className="rounded-3xl border border-white/10 bg-[#151D32] p-7">
            <div className="flex items-center gap-2 text-violet-300">
              <Sparkles size={19} />
              <span className="text-sm font-semibold">Concept details</span>
            </div>

            <h2 className="mt-7 text-2xl font-bold">{active.name}</h2>

            <span className={`mt-4 inline-block rounded-full border px-3 py-1 text-xs ${
              statusStyles[active.status as keyof typeof statusStyles].color
            }`}>
              {statusStyles[active.status as keyof typeof statusStyles].label}
            </span>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              {active.description}
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Learning recommendation
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {active.status === "understood"
                  ? "Continue building on this concept by exploring its connections to other topics."
                  : "Practise explaining this concept in your own words and test your understanding with another question."}
              </p>
            </div>

            <Link
              href="/learn"
              className="mt-8 flex items-center justify-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
            >
              Practise this topic
            </Link>
          </aside>
        </div>

        <footer className="mt-10 text-center text-xs text-slate-600">
          MINDTRACE AI · Mapping the way you think.
        </footer>
      </div>
    </main>
  );
}
