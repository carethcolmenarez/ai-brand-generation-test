"use client";

import { useState, useEffect } from "react";

interface PromptTemplate {
  id: string;
  name: string;
  template: string;
  variables: string[];
}

export default function ImageGeneratorForm() {
  const [templates, setTemplates] = useState<PromptTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null);
  const [variables, setVariables] = useState<Record<string, string>>({});
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [resolution, setResolution] = useState("2K");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultImageUrl, setResultImageUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/prompts")
      .then((res) => res.json())
      .then(setTemplates)
      .catch(() => setTemplates([]));
  }, []);

  useEffect(() => {
    if (selectedTemplate) {
      const vars: Record<string, string> = {};
      selectedTemplate.variables.forEach((v) => {
        vars[v] = "";
      });
      setVariables(vars);
    }
  }, [selectedTemplate?.id]);

  const buildPrompt = () => {
    if (!selectedTemplate) return prompt;
    let built = selectedTemplate.template;
    Object.entries(variables).forEach(([key, val]) => {
      built = built.replace(new RegExp(`\\{${key}\\}`, "g"), val || `[${key}]`);
    });
    return built;
  };

  const pollStatus = async (taskId: string) => {
    const maxAttempts = 60;
    for (let i = 0; i < maxAttempts; i++) {
      const res = await fetch(`/api/nanobanana/status?taskId=${encodeURIComponent(taskId)}`);
      const data = await res.json();

      if (data.resultImageUrl) {
        setResultImageUrl(data.resultImageUrl);
        setLoading(false);
        return;
      }
      if (data.successFlag === 2 || data.successFlag === 3) {
        setError(data.errorMessage ?? "Generation failed");
        setLoading(false);
        return;
      }

      await new Promise((r) => setTimeout(r, 5000));
    }
    setError("Timeout waiting for image");
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResultImageUrl(null);
    const finalPrompt = buildPrompt();
    if (!finalPrompt.trim()) {
      setError("Please enter or build a prompt");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/nanobanana/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: finalPrompt,
          aspectRatio,
          resolution,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to start generation");
        setLoading(false);
        return;
      }

      if (data.taskId) {
        await pollStatus(data.taskId);
      }
    } catch (err) {
      setError("Network error");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-zinc-100">Image Generator</h1>
      <p className="text-zinc-400">
        Generate brand-aligned photography using predefined prompt templates.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-zinc-300">Prompt Template</label>
          <select
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
            value={selectedTemplate?.id ?? ""}
            onChange={(e) => {
              const t = templates.find((x) => x.id === e.target.value);
              setSelectedTemplate(t ?? null);
            }}
          >
            <option value="">Select a template</option>
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {selectedTemplate &&
          selectedTemplate.variables.map((v) => (
            <div key={v}>
              <label className="block text-sm font-medium mb-1 capitalize text-zinc-300">
                {v.replace(/_/g, " ")}
              </label>
              <input
                type="text"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
                placeholder={`Enter ${v}`}
                value={variables[v] ?? ""}
                onChange={(e) => setVariables((prev) => ({ ...prev, [v]: e.target.value }))}
              />
            </div>
          ))}

        {selectedTemplate?.id === "custom" && (
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-300">Custom Prompt</label>
            <textarea
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm min-h-[100px] text-zinc-100 placeholder-zinc-500 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
              placeholder="Describe the image you want to generate..."
              value={variables.custom ?? ""}
              onChange={(e) => setVariables((prev) => ({ ...prev, custom: e.target.value }))}
            />
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-300">Aspect Ratio</label>
            <select
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
            >
              <option value="1:1">1:1</option>
              <option value="16:9">16:9</option>
              <option value="9:16">9:16</option>
              <option value="2:3">2:3</option>
              <option value="3:2">3:2</option>
              <option value="3:4">3:4</option>
              <option value="4:3">4:3</option>
              <option value="4:5">4:5</option>
              <option value="5:4">5:4</option>
              <option value="21:9">21:9</option>
              <option value="auto">Auto</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-300">Resolution</label>
            <select
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 outline-none transition-colors"
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
            >
              <option value="1K">1K</option>
              <option value="2K">2K</option>
              <option value="4K">4K</option>
            </select>
          </div>
        </div>

        {buildPrompt() && (
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-300">Final Prompt</label>
            <p className="text-sm text-zinc-300 bg-zinc-900/80 border border-zinc-800 p-3 rounded-lg">{buildPrompt()}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium hover:bg-cyan-500 disabled:opacity-50 transition-colors"
        >
          {loading ? "Generating..." : "Generate Image"}
        </button>

        {error && <p className="text-sm text-red-400">{error}</p>}
      </form>

      {resultImageUrl && (
        <div className="mt-4">
          <span className="block text-sm font-medium mb-2 text-zinc-300">Generated Image</span>
          <img
            src={resultImageUrl}
            alt="Generated"
            className="max-w-full rounded-lg border border-zinc-800"
          />
        </div>
      )}
    </div>
  );
}
