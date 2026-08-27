"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

interface BookSearchProps {
  placeholder?: string;
}

export default function BookSearch({
  placeholder = "نام کتاب، نویسنده یا موضوع را جستجو کنید...",
}: BookSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = query.trim();

    if (!value) {
      router.push("/library");
      return;
    }

    router.push(`/library?q=${encodeURIComponent(value)}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center rounded-2xl border border-[#b08d57]/30 bg-[#faf7f0] p-2 shadow-sm transition-all duration-300 focus-within:border-[#b08d57]/60 focus-within:shadow-md"
    >
      <Search className="mr-3 shrink-0 text-[#806b55]" size={21} />

      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-[#2c2118] outline-none placeholder:text-[#9b8d7c]"
      />

      <button
        type="submit"
        className="flex shrink-0 items-center gap-2 rounded-xl bg-[#4b2e22] px-5 py-3 text-sm font-medium text-[#f7ead4] transition-all duration-300 hover:bg-[#5b392b] hover:shadow-md"
      >
        <Search size={16} />
        <span>جستجو</span>
      </button>
    </form>
  );
}
