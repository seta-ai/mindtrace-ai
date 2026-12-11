
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BrainCircuit,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Network,
  Lightbulb,
} from "lucide-react";

export default function LearnPage() {
  const [answer, setAnswer] = useState("");
  const [reasoning, setReasoning] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [diagnosis, setDiagnosis] = useState<{
  detected: boolean;
  misconception: string | null;
  feedback: string;
} | null>(null);
  const [mastery, setMastery] = useState<number | null>(null);

  

const handleSubmit = async () => {
  if (!answer || !reasoning.trim()) return;

  setLoading(true);
  setError("");
  setResult(null);

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/submit-answer",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_id: 1,
          question_id: 2,
          student_answer: answer,
          reasoning: reasoning,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Submission failed.");
    }

    setResult(data.correct);
    setDiagnosis(data.diagnosis);
    setMastery(data.mastery_probability);
    setSubmitted(true);

  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : "Could not connect to the backend."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="min-h-screen bg-[#0B1020] px-6 py-8 text-white">
      <div className="mx-auto max-w-4xl">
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

        <div className="mt-14">
          <div className="flex items-center gap-2 text-sm text-violet-300">
            <Sparkles size={17} />
            LEARNING SESSION
          </div>

          <h1 className="mt-4 text-3xl font-bold md:text-4xl">
            Let's understand how you think.
          </h1>

          <p className="mt-3 text-slate-400">
            Don't just choose an answer. Explain the reasoning behind it.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-[#151D32] p-7 md:p-10">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-300">
              NEURAL NETWORKS
            </span>
            <span className="text-sm text-slate-500">Question 1 of 1</span>
          </div>

          <h2 className="mt-9 text-xl font-semibold leading-relaxed md:text-2xl">
            Imagine a neural network has a connection with a weight of 0.5.
            What happens if that weight increases to 0.9?
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Think about how the connection influences the neuron's
            contribution to the next layer.
          </p>

          <div className="mt-9 space-y-3">
            {[
              "The connection has a stronger influence on the weighted sum.",
              "The neuron automatically becomes twice as powerful.",
              "The network removes the connection.",
              "The activation function stops working.",
            ].map((option, index) => (
              <button
                key={index}
                onClick={() => {
                  setAnswer(option);
                  setSubmitted(false);
                }}
                className={`w-full rounded-xl border p-5 text-left text-sm leading-6 transition ${
                  answer === option
                    ? "border-violet-400 bg-violet-500/10 text-violet-200"
                    : "border-white/10 bg-[#10172A] text-slate-300 hover:border-violet-400/50"
                }`}
              >
                <span className="mr-3 font-semibold text-violet-300">
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </button>
            ))}
          </div>

          <div className="mt-10">
            <div className="flex items-center gap-2">
              <Lightbulb size={19} className="text-amber-300" />
              <h3 className="font-semibold">Explain your reasoning</h3>
            </div>

            <p className="mt-2 text-sm text-slate-400">
              What made you choose this answer? Explain it in your own words.
            </p>

            <textarea
              value={reasoning}
              onChange={(e) => {
                setReasoning(e.target.value);
                setSubmitted(false);
              }}
              placeholder="I think this happens because..."
              rows={5}
              className="mt-4 w-full resize-none rounded-xl border border-white/10 bg-[#10172A] p-5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-violet-400"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!answer || !reasoning.trim()}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-4 font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "Submitting..." : "Analyse my thinking"}
            <ArrowRight size={18} />
          </button>

          {error && (
  <p className="mt-4 text-sm text-red-400">
    {error}
  </p>
)}
          {submitted && (
            <div className="mt-7 rounded-2xl border border-teal-400/20 bg-teal-400/5 p-6">
              <div className="flex items-center gap-2 text-teal-300">
                <CheckCircle2 size={20} />
                <span className="font-semibold">
  {result ? "Correct answer!" : "Answer received!"}
</span>
              </div>
              <div className="mt-4 space-y-4">

  {diagnosis && (
    <div className="rounded-xl border border-violet-400/20 bg-violet-500/10 p-5">

      <div className="flex items-center gap-2 text-violet-300">
        <Sparkles size={18} />
        <span className="font-semibold">
          MINDTRACE Diagnostic Insight
        </span>
      </div>

      {diagnosis.detected ? (
        <>
          <p className="mt-4 text-sm font-semibold text-amber-300">
            Potential misconception detected
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-300">
            {diagnosis.misconception}
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm text-teal-300">
          No known misconception detected.
        </p>
      )}

      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="text-sm font-semibold text-teal-300">
          Personalised feedback
        </p>

        <p className="mt-2 text-sm leading-6 text-slate-300">
          {diagnosis.feedback}
        </p>
      </div>
      {mastery !== null && (
  <div className="mt-6 rounded-xl border border-purple-500/30 bg-purple-500/10 p-5">
    <h3 className="text-lg font-semibold text-white">
      Concept Mastery
    </h3>

    <div className="mt-3 flex items-center justify-between">
      <span className="text-gray-300">
        Your estimated mastery
      </span>

      <span className="text-xl font-bold text-purple-400">
        {(mastery * 100).toFixed(1)}%
      </span>
    </div>

    <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-gray-700">
      <div
        className="h-full rounded-full bg-purple-500 transition-all duration-500"
        style={{ width: `${mastery * 100}%` }}
      />
    </div>

    <p className="mt-3 text-sm text-gray-400">
      Your mastery estimate updates as you answer questions.
    </p>
  </div>
)}
    </div>
  )}

</div>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <Network size={15} />
                Ready for AI analysis integration
              </div>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-xs text-slate-600">
          MINDTRACE AI · Every answer tells a story.
        </p>
      </div>
    </main>
  );
}
