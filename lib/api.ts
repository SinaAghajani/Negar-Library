import type {
    Book,
    OpenLibraryBook,
    OpenLibrarySearchResponse,
    OpenLibraryWork,
} from "@/types/book";

const OPEN_LIBRARY_API = "https://openlibrary.org";

const BOOK_PLACEHOLDER = "/images/book-placeholder.png";

const LANGUAGE_MAP: Record<string, string> = {
    eng: "انگلیسی",
    fre: "فرانسوی",
    fra: "فرانسوی",
    ger: "آلمانی",
    deu: "آلمانی",
    spa: "اسپانیایی",
    ita: "ایتالیایی",
    rus: "روسی",
    ara: "عربی",
    per: "فارسی",
    fas: "فارسی",
};

const CATEGORY_MAP: Record<string, string> = {
    fiction: "داستان",
    literature: "ادبیات",
    philosophy: "فلسفه",
    psychology: "روانشناسی",
    history: "تاریخ",
    science: "علم",
    romance: "عاشقانه",
    classic: "کلاسیک",
    poetry: "شعر",
    biography: "زندگینامه",
    children: "کودک",
    education: "آموزشی",
};

function getBookId(book: OpenLibraryBook) {
    return book.key?.replace("/works/", "") || crypto.randomUUID();
}

function getCover(book: OpenLibraryBook) {
    if (!book.cover_i) {
        return BOOK_PLACEHOLDER;
    }

    return `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`;
}

function getLanguage(language?: string) {
    if (!language) {
        return undefined;
    }

    return LANGUAGE_MAP[language] || language;
}

function getCategory(book: OpenLibraryBook) {
    const subjects = book.subject || [];

    for (const subject of subjects) {
        const normalized = subject.toLowerCase();

        for (const key of Object.keys(CATEGORY_MAP)) {
            if (normalized.includes(key)) {
                return CATEGORY_MAP[key];
            }
        }
    }

    return "کتاب";
}

function normalizeBook(book: OpenLibraryBook): Book {
    return {
        id: getBookId(book),
        title: book.title || "بدون عنوان",
        author: book.author_name?.[0] || "نویسنده نامشخص",
        description:
            "اطلاعات و معرفی این کتاب از کتابخانه Open Library دریافت شده است.",
        category: getCategory(book),
        rating: 0,
        cover: getCover(book),
        publishYear: book.first_publish_year,
        isbn: book.isbn?.[0],
        language: getLanguage(book.language?.[0]),
        source: "openlibrary",
        openLibraryId: book.key?.replace("/works/", ""),
    };
}

function getDescription(work: OpenLibraryWork) {
    if (!work.description) {
        return "توضیحی برای این کتاب در Open Library ثبت نشده است.";
    }

    if (typeof work.description === "string") {
        return work.description;
    }

    return work.description.value || "توضیحی برای این کتاب ثبت نشده است.";
}

export async function searchBooks(
    query: string,
    page = 1,
    limit = 20
) {
    const params = new URLSearchParams({
        q: query,
        page: String(page),
        limit: String(limit),
        fields:
            "key,title,author_name,first_publish_year,cover_i,isbn,language,subject",
    });

    const response = await fetch(
        `${OPEN_LIBRARY_API}/search.json?${params.toString()}`,
        {
            next: {
                revalidate: 3600,
            },
        }
    );

    if (!response.ok) {
        throw new Error("خطا در دریافت اطلاعات کتاب‌ها");
    }

    const data: OpenLibrarySearchResponse = await response.json();

    return {
        books: data.docs.map(normalizeBook),
        total: data.num_found,
        page,
        limit,
    };
}

export async function getBookDetails(id: string) {
    const workId = id.replace("/works/", "").replace("/works", "");

    const response = await fetch(
        `${OPEN_LIBRARY_API}/works/${workId}.json`,
        {
            next: {
                revalidate: 86400,
            },
        }
    );

    if (!response.ok) {
        throw new Error("کتاب پیدا نشد");
    }

    const work: OpenLibraryWork = await response.json();

    const searchParams = new URLSearchParams({
        q: `key:/works/${workId}`,
        limit: "1",
        fields:
            "key,title,author_name,first_publish_year,cover_i,isbn,language,subject",
    });

    const searchResponse = await fetch(
        `${OPEN_LIBRARY_API}/search.json?${searchParams.toString()}`,
        {
            next: {
                revalidate: 86400,
            },
        }
    );

    let edition: OpenLibraryBook | undefined;

    if (searchResponse.ok) {
        const searchData: OpenLibrarySearchResponse =
            await searchResponse.json();

        edition = searchData.docs[0];
    }

    return {
        id: work.key?.replace("/works/", "") || workId,
        title: work.title || edition?.title || "بدون عنوان",
        author: edition?.author_name?.[0] || "نویسنده نامشخص",
        description: getDescription(work),
        subjects: work.subjects || edition?.subject || [],
        cover: work.covers?.[0]
            ? `https://covers.openlibrary.org/b/id/${work.covers[0]}-L.jpg`
            : edition
                ? getCover(edition)
                : BOOK_PLACEHOLDER,
        language: getLanguage(edition?.language?.[0]),
        publishYear: edition?.first_publish_year,
        isbn: edition?.isbn?.[0],
    };
}