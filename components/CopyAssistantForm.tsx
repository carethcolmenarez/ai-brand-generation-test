"use client";

import { useState } from "react";

export default function CopyAssistantForm() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"generate" | "refine">("generate");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOutput("");
    if (!input.trim()) {
      setError("Please enter some copy or a description");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: input.trim(),
          mode,
          voiceGuidelines: {
            tone: "professional, clear, and engaging",
            targetAudience: "general",
          },
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to generate copy");
        setLoading(false);
        return;
      }

      setOutput(data.output ?? "");
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-zinc-100">Copy Assistant</h1>
      <p className="text-zinc-400">
        Generate or refine marketing copy aligned with your brand voice.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-zinc-300">Mode</label>
          <select
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
            value={mode}
            onChange={(e) => setMode(e.target.value as "generate" | "refine")}
          >
            <option value="generate">Generate new copy</option>
            <option value="refine">Refine existing copy</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-zinc-300">
            {mode === "generate" ? "Brief or description" : "Copy to refine"}
          </label>
          <textarea
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm min-h-[120px] text-zinc-100 placeholder-zinc-500 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
            placeholder={
              mode === "generate"
                ? "Describe what you need: product, audience, tone..."
                : "Paste your copy here..."
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium hover:bg-cyan-500 disabled:opacity-50 transition-colors"
        >
          {loading ? "Generating..." : mode === "generate" ? "Generate Copy" : "Refine Copy"}
        </button>

        {error && <p className="text-sm text-red-400">{error}</p>}
      </form>

      {output && (
        <div>
          <span className="block text-sm font-medium mb-2 text-zinc-300">Result</span>
          <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-lg text-sm text-zinc-300 whitespace-pre-wrap">{output}</div>
        </div>
      )}
    </div>
  );
}
