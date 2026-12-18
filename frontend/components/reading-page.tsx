import type { ReactNode } from "react";

export function ReadingPage({
  title,
  intro,
  children,
}: Readonly<{ title: string; intro: string; children: ReactNode }>) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
      <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">{intro}</p>
      <div className="reading-copy mt-9">{children}</div>
    </main>
  );
}
