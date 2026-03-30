const systems = [
  {
    title: "Bagong Cabuyao Inter-High Sports Meet Voting Dashboard",
    description: "View the live voting results and rankings.",
    url: "https://voting-nt15.vercel.app",
  },
  {
    title: "Regional Sports Meet Participants Feedback Dashboard",
    description: "Open the feedback monitoring and review system.",
    url: "https://sports-feedback-dashboard.vercel.app",
  },
  {
    title: "Bagong Cabuyao Summer Camp 2026 Registration Dashboard",
    description: "Access the summer camp registration viewer.",
    url: "https://summer-camp-dashboard-nine.vercel.app",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#312e81] px-6 py-12">
      <div className="mx-auto max-w-6xl">
        
        {/* HEADER */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Dashboard Portal
          </h1>

          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            This portal is accessible to everyone. Select a system below to continue.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Authentication will only be required when opening a protected system.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid gap-6 md:grid-cols-3">
          {systems.map((system) => (
            <div
              key={system.title}
              className="flex h-full flex-col rounded-2xl border border-slate-700 bg-slate-800/60 backdrop-blur-md p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h2 className="text-xl font-semibold leading-snug text-white">
                {system.title}
              </h2>

              <p className="mt-3 flex-1 text-sm leading-6 text-slate-300">
                {system.description}
              </p>

              <a
                href={system.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-indigo-500 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-400"
              >
                Open System
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}