"use client";

import { useState } from "react";

interface ChecklistItem {
  section: string;
  status: "present" | "missing" | "unclear";
  feedback: string;
}

interface BriefResponse {
  checklist: ChecklistItem[];
  summary: string;
  improvedBrief: string;
}

export default function BriefAssistantForm() {
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BriefResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (!brief.trim()) {
      setError("Please paste a creative brief");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief: brief.trim() }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to analyze brief");
        setLoading(false);
        return;
      }

      setResult(data);
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (status: string) => {
    if (status === "present") return "text-emerald-400";
    if (status === "missing") return "text-red-400";
    return "text-amber-400";
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-zinc-100">Campaign Brief Assistant</h1>
      <p className="text-zinc-400">
        Paste your creative brief for feedback on clarity and completeness.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-zinc-300">Creative Brief</label>
          <textarea
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm min-h-[180px] text-zinc-100 placeholder-zinc-500 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
            placeholder="Paste your creative brief here..."
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium hover:bg-cyan-500 disabled:opacity-50 transition-colors"
        >
          {loading ? "Analyzing..." : "Analyze Brief"}
        </button>

        {error && <p className="text-sm text-red-400">{error}</p>}
      </form>

      {result && (
        <div className="flex flex-col gap-4">
          {result.summary && (
            <div>
              <span className="block text-sm font-medium mb-2 text-zinc-300">Summary</span>
              <p className="text-sm text-zinc-300 bg-zinc-900/80 border border-zinc-800 p-3 rounded-lg">{result.summary}</p>
            </div>
          )}

          {result.checklist && result.checklist.length > 0 && (
            <div>
              <span className="block text-sm font-medium mb-2 text-zinc-300">Checklist</span>
              <ul className="space-y-2">
                {result.checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className={`font-medium capitalize ${statusColor(item.status)}`}>
                      {item.section}:
                    </span>
                    <span className={statusColor(item.status)}>{item.status}</span>
                    <span className="text-zinc-400">— {item.feedback}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.improvedBrief && (
            <div>
              <span className="block text-sm font-medium mb-2 text-zinc-300">Improved Brief</span>
              <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-lg text-sm text-zinc-300 whitespace-pre-wrap">
                {result.improvedBrief}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
