import type { Book } from "@/types/book";
import BookCard from "./BookCard";

interface BookGridProps {
  books: Book[];
}

export default function BookGrid({ books }: BookGridProps) {
  if (!books.length) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-[#b08d57]/20 bg-[#faf7f0] px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#4b2e22] text-[#d9bb7b]">
          <span className="text-2xl">📚</span>
        </div>

        <h3 className="mt-5 text-xl font-bold text-[#35251b]">
          کتابی پیدا نشد
        </h3>

        <p className="mt-2 max-w-md text-sm leading-7 text-[#75685b]">
          جستجوی دیگری امتحان کن؛ شاید کتابی که دنبالش هستی با عنوان دیگری در
          کتابخانه ثبت شده باشد.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
