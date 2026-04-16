import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-6 py-16 text-[#111]">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="rounded-[32px] border border-black/6 bg-white p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.26em] text-black/45">
            Sarvam Hero Lab
          </p>
          <h1 className="font-[Season_Mix] text-5xl font-normal leading-[1.02] tracking-[-0.03em]">
            Scroll morph hero experiment.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-black/62">
            This is a standalone React, Tailwind, and TypeScript sandbox created because the current
            assignment site is plain HTML/CSS and cannot host a shadcn-style Framer Motion component directly.
          </p>
          <div className="mt-8">
            <Link
              href="/demo"
              className="inline-flex rounded-full bg-black px-6 py-3 text-base text-white shadow-[inset_0_0_12px_rgba(255,255,255,0.5)] transition-transform duration-300 hover:scale-[1.02]"
            >
              Open Demo
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
