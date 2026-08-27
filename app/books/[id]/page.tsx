import BookDetails from "@/components/books/BookDetails";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { getBookById } from "@/data/books";
import { getBookDetails } from "@/lib/api";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const localBook = getBookById(id);

  if (localBook) {
    return (
      <main className="min-h-screen bg-[#f4efe6]">
        <div className="bg-[#2b1b14]">
          <Navbar />

          <div className="mx-auto max-w-6xl px-5 pb-8 pt-32 md:px-6">
            <Link
              href="/library"
              className="inline-flex items-center gap-2 text-sm text-[#cfc0ad] transition hover:text-[#d7b878]"
            >
              <span>→</span>
              بازگشت به کتابخانه
            </Link>
          </div>
        </div>

        <BookDetails book={localBook} />

        <Footer />
      </main>
    );
  }

  try {
    const apiBook = await getBookDetails(id);

    return (
      <main className="min-h-screen bg-[#f4efe6]">
        <div className="bg-[#2b1b14]">
          <Navbar />

          <div className="mx-auto max-w-6xl px-5 pb-8 pt-32 md:px-6">
            <Link
              href="/library"
              className="inline-flex items-center gap-2 text-sm text-[#cfc0ad] transition hover:text-[#d7b878]"
            >
              <span>→</span>
              بازگشت به کتابخانه
            </Link>
          </div>
        </div>

        <BookDetails
          book={{
            id: apiBook.id,
            title: apiBook.title,
            author: apiBook.author || "نویسنده نامشخص",
            description: apiBook.description,
            category: apiBook.subjects[0] || "کتاب",
            rating: 0,
            cover: apiBook.cover,
            language: apiBook.language,
            publishYear: apiBook.publishYear,
            isbn: apiBook.isbn,
            source: "openlibrary",
            openLibraryId: apiBook.id,
          }}
        />

        <Footer />
      </main>
    );
  } catch {
    notFound();
  }
}
