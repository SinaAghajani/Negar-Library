import BookGrid from "@/components/books/BookGrid";
import BookSearch from "@/components/books/BookSearch";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { searchBooks } from "@/lib/api";

const BOOKS_PER_PAGE = 36;

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;

  const query = params.q?.trim() || "";
  const category = params.category?.trim() || "";

  const currentPage = Math.max(1, Number.parseInt(params.page || "1", 10) || 1);

  const searchQuery = query || category || "books";

  const result = await searchBooks(searchQuery, currentPage, BOOKS_PER_PAGE);

  const books = result.books;
  const total = result.total;
  const totalPages = Math.ceil(total / BOOKS_PER_PAGE);

  const createPageUrl = (page: number) => {
    const search = new URLSearchParams();

    if (query) {
      search.set("q", query);
    }

    if (category) {
      search.set("category", category);
    }

    search.set("page", String(page));

    return `/library?${search.toString()}`;
  };

  return (
    <main className="min-h-screen bg-[#f4efe6]">
      <Navbar />

      <section className="bg-[#2b1b14] px-5 pb-16 pt-36 md:px-6 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-xs font-medium tracking-[0.2em] text-[#c8a96b]">
              کتابخانه نگار
            </span>

            <h1 className="text-4xl font-black text-[#f5ead8] md:text-5xl">
              مجموعه کتاب‌ها
            </h1>

            <p className="mt-4 text-sm leading-8 text-[#cfc0ad] md:text-base">
              میان هزاران عنوان کتاب جستجو کن و کتابی را برای سفر به یک جهان
              تازه پیدا کن.
            </p>
          </div>

          <div className="mt-8 max-w-2xl">
            <BookSearch />
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-[#35251b]">
              {query
                ? `نتایج جستجو برای «${query}»`
                : category
                  ? `کتاب‌های «${category}»`
                  : "کتاب‌های پیشنهادی نگار"}
            </h2>

            <p className="mt-2 text-sm text-[#75685b]">
              {query || category
                ? `${total.toLocaleString("fa-IR")} کتاب پیدا شد`
                : "مجموعه‌ای از کتاب‌ها برای شروع یک سفر تازه"}
            </p>
          </div>

          <BookGrid books={books} />

          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-3">
              {currentPage > 1 ? (
                <a
                  href={createPageUrl(currentPage - 1)}
                  className="rounded-xl border border-[#b08d57]/30 bg-[#faf7f0] px-5 py-3 text-sm font-medium text-[#4b2e22] transition hover:border-[#b08d57]/60 hover:bg-[#eee5d6]"
                >
                  ← قبلی
                </a>
              ) : (
                <span className="cursor-not-allowed rounded-xl border border-[#b08d57]/10 px-5 py-3 text-sm text-[#b9aa99]">
                  ← قبلی
                </span>
              )}

              <div className="flex h-11 min-w-11 items-center justify-center rounded-xl bg-[#4b2e22] px-4 text-sm font-bold text-[#f7ead4]">
                {currentPage.toLocaleString("fa-IR")}
              </div>

              {currentPage < totalPages ? (
                <a
                  href={createPageUrl(currentPage + 1)}
                  className="rounded-xl border border-[#b08d57]/30 bg-[#faf7f0] px-5 py-3 text-sm font-medium text-[#4b2e22] transition hover:border-[#b08d57]/60 hover:bg-[#eee5d6]"
                >
                  بعدی →
                </a>
              ) : (
                <span className="cursor-not-allowed rounded-xl border border-[#b08d57]/10 px-5 py-3 text-sm text-[#b9aa99]">
                  بعدی →
                </span>
              )}
            </div>
          )}

          {totalPages > 1 && (
            <p className="mt-4 text-center text-xs text-[#8a7a69]">
              صفحه {currentPage.toLocaleString("fa-IR")} از{" "}
              {totalPages.toLocaleString("fa-IR")}
            </p>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
