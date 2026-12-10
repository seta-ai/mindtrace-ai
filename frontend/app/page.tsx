
import Link from "next/link";
import {
  BrainCircuit,
  Network,
  Target,
  ArrowRight,
  Sparkles,
  ChartNoAxesCombined,
  BookOpen,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Understand your mistakes",
    description:
      "Discover the reasoning behind incorrect answers, not just the answers themselves.",
  },
  {
    icon: BrainCircuit,
    title: "Personalised teaching",
    description:
      "Receive explanations and examples designed around your individual learning gaps.",
  },
  {
    icon: Network,
    title: "Visualise your knowledge",
    description:
      "Explore an evolving map of concepts and see how your understanding develops.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1020] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-600 p-2">
            <BrainCircuit size={25} />
          </div>
          <span className="text-xl font-bold tracking-wide">
            MINDTRACE
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#about" className="hover:text-white">About</a>
        </div>

        <Link
          href="/dashboard"
          className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-violet-500"
        >
          Get started
        </Link>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <Sparkles size={15} />
            A new way to understand learning
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Understand how you think.
            <span className="mt-2 block bg-gradient-to-r from-violet-400 to-teal-300 bg-clip-text text-transparent">
              Learn how you grow.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            Learning goes beyond right and wrong answers.
            MINDTRACE AI analyses your reasoning, uncovers
            potential misconceptions and helps you build
            deeper understanding.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-7 py-4 font-semibold transition hover:bg-violet-500"
            >
              Explore your learning journey
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-7 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <Target size={17} className="text-teal-400" />
              Reasoning-first learning
            </span>
            <span className="flex items-center gap-2">
              <Network size={17} className="text-violet-400" />
              Adaptive knowledge maps
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#151D32] p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Your learning profile</p>
                <h2 className="mt-1 text-xl font-semibold">
                  Neural Networks
                </h2>
              </div>
              <div className="rounded-xl bg-teal-400/10 p-3 text-teal-300">
                <BrainCircuit size={26} />
              </div>
            </div>

            <div className="mt-9 space-y-6">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">Neurons and layers</span>
                  <span className="text-teal-300">Understood</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700">
                  <div className="h-2 w-full rounded-full bg-teal-400" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">Weights and biases</span>
                  <span className="text-amber-300">Developing</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700">
                  <div className="h-2 w-2/3 rounded-full bg-amber-400" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-300">Forward propagation</span>
                  <span className="text-violet-300">Learning</span>
                </div>
                <div className="h-2 rounded-full bg-slate-700">
                  <div className="h-2 w-1/3 rounded-full bg-violet-400" />
                </div>
              </div>
            </div>

            <div className="mt-9 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-5">
              <div className="flex items-center gap-2 text-violet-300">
                <Sparkles size={17} />
                <span className="text-sm font-semibold">MINDTRACE insight</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Your answers suggest that you understand
                neurons, but may need more practice with
                how weights influence their connections.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
            More than a score
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Understand the thinking behind every answer.
          </h2>
          <p className="mt-5 leading-7 text-slate-400">
            MINDTRACE helps learners move beyond memorisation
            towards genuine conceptual understanding.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#151D32] p-7 transition hover:-translate-y-1 hover:border-violet-400/40"
              >
                <div className="inline-flex rounded-xl bg-violet-500/10 p-3 text-violet-300">
                  <Icon size={25} />
                </div>
                <h3 className="mt-6 text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-violet-600/20 to-teal-500/10 p-9 md:p-14">
          <BookOpen className="text-violet-300" size={30} />
          <h2 className="mt-5 text-3xl font-bold">
            Learning should reveal more than what you know.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            It should help you discover how you think,
            where your understanding breaks down and
            how to improve.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 MINDTRACE AI. Understand how you think.
      </footer>
    </main>
  );
}
