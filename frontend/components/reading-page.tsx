import type { ReactNode } from "react";

export function ReadingPage({
  title,
  intro,
  children,
}: Readonly<{ title: string; intro: string; children: ReactNode }>) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <h1 className="text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">{intro}</p>
      <div className="reading-copy mt-9">{children}</div>
    </main>
  );
}
