import { Star } from "lucide-react";
import Link from "next/link";
import { books } from "@/data/books";

export default function FeaturedBooks() {
  const featuredBooks = books.slice(0, 4);

  return (
    <section className="bg-[#f4efe6] px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <span className="mb-3 inline-block text-xs font-medium tracking-[0.2em] text-[#a17d48]">
              پیشنهاد نگار
            </span>

            <h2 className="text-3xl font-black text-[#35251b] md:text-4xl">
              کتاب‌های منتخب
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#75685b]">
              چند انتخاب از میان کتاب‌هایی که ارزش یک بار خواندن و چند بار فکر
              کردن دارند.
            </p>
          </div>

          <Link
            href="/library"
            className="hidden items-center gap-2 text-sm font-medium text-[#795637] transition hover:text-[#4b2e22] sm:flex"
          >
            مشاهده همه
            <span>←</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {featuredBooks.map((book) => (
            <Link key={book.id} href={`/books/${book.id}`} className="group">
              <div className="relative overflow-hidden rounded-2xl bg-[#e7ddcc] shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                <div className="aspect-2/3 overflow-hidden">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                {book.rating > 0 && (
                  <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[#2b1b14]/80 px-2.5 py-1 text-[11px] text-[#f4dfb3] backdrop-blur-sm">
                    <Star size={12} fill="currentColor" />
                    {book.rating}
                  </div>
                )}
              </div>

              <div className="px-1 pt-4">
                <span className="text-[11px] text-[#a17d48]">
                  {book.category}
                </span>

                <h3 className="mt-1 line-clamp-1 text-base font-bold text-[#35251b]">
                  {book.title}
                </h3>

                <p className="mt-1 line-clamp-1 text-xs text-[#75685b]">
                  {book.author}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href="/library"
            className="flex items-center gap-2 rounded-xl border border-[#b08d57]/30 px-5 py-3 text-sm font-medium text-[#795637]"
          >
            مشاهده همه کتاب‌ها
            <span>←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
