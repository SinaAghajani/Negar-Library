import { BookOpen, Github, Instagram, Send } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="rounded-t-[3rem] bg-[#2b1b14] px-5 pb-6 pt-16 text-[#d9cbb8] md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-[#b08d57]/15 pb-12 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b08d57]/40 bg-[#4b2e22] text-[#d7b878]">
                <BookOpen size={20} />
              </div>

              <div>
                <h3 className="font-bold text-[#f4ead7]">کتابخانه نگار</h3>
                <p className="text-[9px] tracking-[0.25em] text-[#a9916e]">
                  NEGAR LIBRARY
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#a99a87]">
              جایی برای کشف کتاب‌ها، نویسندگان و جهان‌هایی که در میان صفحات
              کتاب‌ها منتظر ما هستند.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-[#f4ead7]">دسترسی سریع</h3>

            <div className="flex flex-col items-start gap-3 text-sm text-[#a99a87]">
              <Link href="/" className="transition hover:text-[#d7b878]">
                خانه
              </Link>

              <Link href="/library" className="transition hover:text-[#d7b878]">
                کتابخانه
              </Link>

              <Link
                href="/#categories"
                className="transition hover:text-[#d7b878]"
              >
                دسته‌بندی‌ها
              </Link>

              <Link href="/#about" className="transition hover:text-[#d7b878]">
                درباره نگار
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-[#f4ead7]">
              نگار را دنبال کنید
            </h3>

            <p className="max-w-sm text-sm leading-7 text-[#a99a87]">
              برای آشنایی با کتاب‌های تازه و اتفاقات کتابخانه نگار همراه ما
              باشید.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b08d57]/20 transition hover:border-[#b08d57]/50 hover:text-[#d7b878]"
              >
                <Instagram size={17} />
              </a>

              <a
                href="#"
                aria-label="Telegram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b08d57]/20 transition hover:border-[#b08d57]/50 hover:text-[#d7b878]"
              >
                <Send size={17} />
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b08d57]/20 transition hover:border-[#b08d57]/50 hover:text-[#d7b878]"
              >
                <Github size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-[#8f7f6d] md:flex-row">
          <p>© 2026 کتابخانه نگار. تمامی حقوق محفوظ است.</p>
          <p>ساخته شده برای عاشقان کتاب</p>
        </div>
      </div>
    </footer>
  );
}
