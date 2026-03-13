import Link from "next/link";
import AppShell from "@/components/AppShell";

const tools = [
  {
    href: "/image-generator",
    title: "Image Generator",
    description:
      "Brand-aligned photography using predefined prompt templates.",
    icon: (
      <svg
        className="h-8 w-8 text-cyan-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    href: "/copy-assistant",
    title: "Copy Assistant",
    description:
      "Generate or refine marketing copy aligned with your brand voice.",
    icon: (
      <svg
        className="h-8 w-8 text-cyan-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
    ),
  },
  {
    href: "/campaign-brief",
    title: "Campaign Brief Assistant",
    description:
      "Review creative briefs and get guidance on clarity and completeness.",
    icon: (
      <svg
        className="h-8 w-8 text-cyan-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl">
        {/* Hero */}
        <section className="mb-16">
          <h1 className="mb-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
            Brand Generation{" "}
            <span className="text-cyan-400">Platform</span>
          </h1>
          <p className="max-w-2xl text-lg text-zinc-400">
            Generate on-brand results with AI-powered tools for imagery, copy,
            and campaign briefs.
          </p>
        </section>

        {/* Tool cards grid */}
        <section>
          <h2 className="mb-6 text-xl font-medium text-zinc-300">
            Tools
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group block rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all hover:border-cyan-500/50 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)] focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:ring-offset-2 focus:ring-offset-black"
              >
                <div className="mb-4">{tool.icon}</div>
                <h3 className="mb-2 font-medium text-zinc-100 group-hover:text-cyan-400">
                  {tool.title}
                </h3>
                <p className="mb-4 text-sm text-zinc-500">{tool.description}</p>
                <span className="inline-flex items-center text-sm font-medium text-cyan-400 group-hover:underline">
                  Try it now
                  <svg
                    className="ml-1 h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* What's new */}
        <section className="mt-16 border-t border-zinc-800 pt-12">
          <h2 className="mb-6 text-xl font-medium text-zinc-300">
            What&apos;s new
          </h2>
          <div className="space-y-6">
            <article className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-4">
              <h3 className="font-medium text-zinc-200">
                AI-Powered Brand Tools
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                Generate imagery, refine copy, and improve campaign briefs—all
                aligned with your brand voice and guidelines.
              </p>
            </article>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
