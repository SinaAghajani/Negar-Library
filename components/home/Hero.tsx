"use client";

import { ArrowLeft, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = query.trim();

    if (!value) {
      router.push("/library");
      return;
    }

    router.push(`/library?q=${encodeURIComponent(value)}`);
  }

  return (
    <section className="relative flex min-h-180 items-center overflow-hidden bg-[#2b1b14]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#684936_0%,#3a251b_42%,#21140f_100%)]" />

      <div className="absolute left-1/2 top-0 h-125 w-175 -translate-x-1/2 rounded-full bg-[#c5a36a]/10 blur-[120px]" />

      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#b08d57]/40 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:px-6 md:pb-24 md:pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#b08d57]/30 bg-white/5 px-5 py-2 text-xs text-[#d6bd8e] shadow-lg backdrop-blur-sm md:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8a96b] shadow-[0_0_10px_#c8a96b]" />
            دنیایی از کتاب‌ها، در یک کتابخانه
          </div>

          <h2 className="text-5xl font-black leading-[1.2] tracking-tight text-[#f5ead8] md:text-7xl">
            هر کتاب،
            <br />
            <span className="text-[#c8a96b]">یک جهان تازه</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#cfc0ad] md:text-lg">
            در کتابخانه نگار میان هزاران داستان، اندیشه و تجربه جستجو کن و کتاب
            بعدی خودت را پیدا کن.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 flex max-w-2xl items-center rounded-2xl border border-[#b08d57]/30 bg-[#f8f3e9] p-2 shadow-2xl transition-all duration-300 focus-within:border-[#c8a96b]/60 focus-within:shadow-[0_15px_50px_rgba(0,0,0,0.25)]"
          >
            <Search className="mr-3 shrink-0 text-[#806b55]" size={21} />

            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="نام کتاب، نویسنده یا موضوع..."
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-[#2c2118] outline-none placeholder:text-[#9b8d7c]"
            />

            <button
              type="submit"
              className="flex shrink-0 items-center gap-2 rounded-xl bg-[#4b2e22] px-4 py-3 text-sm font-medium text-[#f7ead4] shadow-md transition-all duration-300 hover:-translate-x-0.5 hover:bg-[#5b392b] hover:shadow-lg md:px-5"
            >
              <span className="hidden sm:inline">جستجو</span>
              <ArrowLeft size={17} />
            </button>
          </form>

          <div className="mt-12 flex justify-center gap-6 text-center sm:gap-10">
            <div>
              <p className="text-2xl font-bold text-[#d5b879]">+۱۰K</p>
              <p className="mt-1 text-xs text-[#a99a87]">کتاب</p>
            </div>

            <div className="h-10 w-px bg-[#b08d57]/20" />

            <div>
              <p className="text-2xl font-bold text-[#d5b879]">+۵K</p>
              <p className="mt-1 text-xs text-[#a99a87]">نویسنده</p>
            </div>

            <div className="h-10 w-px bg-[#b08d57]/20" />

            <div>
              <p className="text-2xl font-bold text-[#d5b879]">+۳۰</p>
              <p className="mt-1 text-xs text-[#a99a87]">دسته‌بندی</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-[#f4efe6] to-transparent" />
    </section>
  );
}
