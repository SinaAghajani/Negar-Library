import { BookOpen, Calendar, Globe2, Hash, Star, User } from "lucide-react";
import type { Book } from "@/types/book";

interface BookDetailsProps {
  book: Book;
}

export default function BookDetails({ book }: BookDetailsProps) {
  return (
    <section className="bg-[#f4efe6] px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[280px_1fr] md:gap-14">
          <div>
            <div className="overflow-hidden rounded-2xl bg-[#e7ddcc] shadow-xl">
              <img
                src={book.cover}
                alt={book.title}
                className="aspect-2/3 h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <span className="mb-4 text-sm font-medium text-[#a17d48]">
              {book.category}
            </span>

            <h1 className="text-4xl font-black leading-tight text-[#35251b] md:text-5xl">
              {book.title}
            </h1>

            <p className="mt-4 flex items-center gap-2 text-base text-[#75685b]">
              <User size={18} />
              {book.author || "نویسنده نامشخص"}
            </p>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-[#66584c] md:text-base">
              {book.description || "توضیحی برای این کتاب ثبت نشده است."}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#b08d57]/20 bg-[#faf7f0] p-4">
                <Globe2 size={18} className="mb-3 text-[#a17d48]" />

                <p className="text-xs text-[#8a7a69]">زبان</p>

                <p className="mt-1 text-sm font-bold text-[#35251b]">
                  {book.language || "نامشخص"}
                </p>
              </div>

              <div className="rounded-xl border border-[#b08d57]/20 bg-[#faf7f0] p-4">
                <Calendar size={18} className="mb-3 text-[#a17d48]" />

                <p className="text-xs text-[#8a7a69]">سال انتشار</p>

                <p className="mt-1 text-sm font-bold text-[#35251b]">
                  {book.publishYear || "نامشخص"}
                </p>
              </div>

              <div className="rounded-xl border border-[#b08d57]/20 bg-[#faf7f0] p-4">
                <Star size={18} className="mb-3 text-[#a17d48]" />

                <p className="text-xs text-[#8a7a69]">امتیاز</p>

                <p className="mt-1 text-sm font-bold text-[#35251b]">
                  {book.rating > 0 ? book.rating : "—"}
                </p>
              </div>

              {book.isbn && (
                <div className="rounded-xl border border-[#b08d57]/20 bg-[#faf7f0] p-4">
                  <Hash size={18} className="mb-3 text-[#a17d48]" />

                  <p className="text-xs text-[#8a7a69]">ISBN</p>

                  <p
                    dir="ltr"
                    className="mt-1 truncate text-sm font-bold text-[#35251b]"
                  >
                    {book.isbn}
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-[#b08d57]/20 bg-[#faf7f0] p-4">
                <BookOpen size={18} className="mb-3 text-[#a17d48]" />

                <p className="text-xs text-[#8a7a69]">دسته‌بندی</p>

                <p className="mt-1 text-sm font-bold text-[#35251b]">
                  {book.category || "کتاب"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
