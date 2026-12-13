"use client";

import { Search } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const suggestions = [
  ["AI Chat", "/chat"],
  ["PDF Summarizer", "/tools/pdf"],
  ["AI Writer", "/tools/writing"],
  ["Translator", "/tools/translator"],
  ["Resume Builder", "/tools/resume-builder"],
] as const;

export function HomeSearch() {
  const router = useRouter();
  const [term, setTerm] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = term.trim();
    router.push(query ? `/tools?query=${encodeURIComponent(query)}` : "/tools");
  }

  return (
    <div className="home-search-wrap">
      <form className="home-search" onSubmit={submit}>
        <label>
          <Search size={17} />
          <input
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            aria-label="Search AI tools"
            placeholder="Search for AI tools... (e.g. AI Chat, Resume Builder)"
          />
        </label>
        <button type="submit">Search</button>
      </form>
      <div className="home-popular">
        <span><span aria-hidden="true">★</span> Popular:</span>
        {suggestions.map(([label, href]) => <button type="button" key={label} onClick={() => router.push(href)}>{label}</button>)}
      </div>
    </div>
  );
}
