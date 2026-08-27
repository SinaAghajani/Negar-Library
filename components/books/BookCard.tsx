import { Star } from "lucide-react";
import Link from "next/link";
import type { Book } from "@/types/book";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link href={`/books/${book.id}`} className="group block">
      <article className="h-full">
        <div className="relative overflow-hidden rounded-2xl bg-[#e7ddcc] shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
          <div className="aspect-2/3 overflow-hidden">
            <img
              src={book.cover}
              alt={book.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>

          {book.rating > 0 && (
            <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[#2b1b14]/85 px-2.5 py-1 text-[11px] text-[#f4dfb3] backdrop-blur-sm">
              <Star size={12} fill="currentColor" />
              {book.rating}
            </div>
          )}
        </div>

        <div className="px-1 pt-4">
          <span className="text-[11px] font-medium text-[#a17d48]">
            {book.category}
          </span>

          <h3 className="mt-1 line-clamp-2 text-base font-bold leading-6 text-[#35251b] transition-colors group-hover:text-[#6b4934]">
            {book.title}
          </h3>

          <p className="mt-1 line-clamp-1 text-xs text-[#75685b]">
            {book.author || "نویسنده نامشخص"}
          </p>

          {book.publishYear && (
            <p className="mt-2 text-[11px] text-[#9a8976]">
              {book.publishYear}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}
