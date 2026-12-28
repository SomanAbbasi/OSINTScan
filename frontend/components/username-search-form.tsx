"use client";

import { useId, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { validateUsername } from "@/lib/validators";

export function UsernameSearchForm({
  onSearch,
  isLoading,
}: {
  onSearch: (username: string) => void;
  isLoading: boolean;
}) {
  const id = useId();
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const username = input.trim();
    const validation = validateUsername(username);
    if (!validation.isValid) {
      setError(validation.error || "Enter your username.");
      return;
    }
    setError("");
    onSearch(username);
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-950">Your username</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={id}
          value={input}
          onChange={(event) => { setInput(event.target.value); setError(""); }}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={64}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder="Enter a handle you use or used"
          disabled={isLoading}
          className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-offset-2 sm:flex-1"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 font-semibold !text-white hover:bg-indigo-800 disabled:opacity-55 sm:w-auto"
        >
          <Search aria-hidden className="h-4 w-4" /> {isLoading ? "Checking..." : "Check my username"}
        </button>
      </div>
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-red-700">{error}</p>}
    </form>
  );
}
