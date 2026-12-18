"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <h1 className="text-3xl font-bold">This page could not load</h1>
      <button className="mt-5 rounded-lg border border-slate-300 px-4 py-2" type="button" onClick={reset}>Try again</button>
    </main>
  );
}
