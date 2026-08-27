import type { Book } from "@/types/book";

export const books: Book[] = [
    {
        id: "the-little-prince",
        title: "شازده کوچولو",
        author: "آنتوان دو سنت اگزوپری",
        description:
            "داستانی شاعرانه و فلسفی درباره یک خلبان که در بیابان با شاهزاده‌ای کوچک از سیاره‌ای دور ملاقات می‌کند.",
        cover: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg",
        category: "داستان",
        rating: 4.9,
        language: "فرانسوی",
        year: 1943,
    },
    {
        id: "one-hundred-years-of-solitude",
        title: "صد سال تنهایی",
        author: "گابریل گارسیا مارکز",
        description:
            "روایتی جادویی از چند نسل خانواده بوئندیا در شهر خیالی ماکوندو؛ اثری ماندگار از ادبیات آمریکای لاتین.",
        cover: "https://covers.openlibrary.org/b/isbn/9780060883287-L.jpg",
        category: "رمان",
        rating: 4.8,
        language: "اسپانیایی",
        year: 1967,
    },
    {
        id: "1984",
        title: "۱۹۸۴",
        author: "جورج اورول",
        description:
            "رمانی ضدآرمان‌شهری درباره جامعه‌ای تحت کنترل حکومت تمامیت‌خواه و نظارت دائمی بر زندگی انسان‌ها.",
        cover: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
        category: "کلاسیک",
        rating: 4.8,
        language: "انگلیسی",
        year: 1949,
    },
    {
        id: "pride-and-prejudice",
        title: "غرور و تعصب",
        author: "جین آستن",
        description:
            "رمانی کلاسیک درباره عشق، خانواده، طبقه اجتماعی و قضاوت‌های انسانی در جامعه انگلستان.",
        cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
        category: "رمان",
        rating: 4.7,
        language: "انگلیسی",
        year: 1813,
    },
    {
        id: "the-alchemist",
        title: "کیمیاگر",
        author: "پائولو کوئیلو",
        description:
            "داستان سفر چوپانی جوان که برای یافتن گنجی دوردست، سفری معنوی برای شناخت خود و رؤیاهایش آغاز می‌کند.",
        cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
        category: "فلسفه",
        rating: 4.6,
        language: "پرتغالی",
        year: 1988,
    },
    {
        id: "animal-farm",
        title: "مزرعه حیوانات",
        author: "جورج اورول",
        description:
            "داستانی نمادین درباره انقلاب، قدرت و فساد سیاسی که با زبانی ساده مفاهیمی عمیق را روایت می‌کند.",
        cover: "https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg",
        category: "کلاسیک",
        rating: 4.7,
        language: "انگلیسی",
        year: 1945,
    },
    {
        id: "the-great-gatsby",
        title: "گتسبی بزرگ",
        author: "اف. اسکات فیتزجرالد",
        description:
            "روایتی از عشق، رؤیا، ثروت و فروپاشی رؤیای آمریکایی در دهه ۱۹۲۰.",
        cover: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
        category: "رمان",
        rating: 4.5,
        language: "انگلیسی",
        year: 1925,
    },
    {
        id: "crime-and-punishment",
        title: "جنایت و مکافات",
        author: "فئودور داستایوفسکی",
        description:
            "رمانی روان‌شناختی درباره یک دانشجوی فقیر که پس از ارتکاب جنایت با عذاب وجدان و پیامدهای اخلاقی آن روبه‌رو می‌شود.",
        cover: "https://covers.openlibrary.org/b/isbn/9780486415871-L.jpg",
        category: "فلسفه",
        rating: 4.9,
        language: "روسی",
        year: 1866,
    },
];

export function getBookById(id: string) {
    return books.find((book) => book.id === id);
}