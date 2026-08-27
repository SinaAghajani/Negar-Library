export interface Book {
    id: string;
    title: string;
    author: string;
    description: string;
    category: string;
    rating: number;
    cover: string;
    publishYear?: number;
    isbn?: string;
    language?: string;
    source?: "local" | "openlibrary";
    openLibraryId?: string;
}

export interface OpenLibraryBook {
    key?: string;
    title?: string;
    author_name?: string[];
    first_publish_year?: number;
    cover_i?: number;
    isbn?: string[];
    language?: string[];
    subject?: string[];
}

export interface OpenLibrarySearchResponse {
    [x: string]: any;
    numFound: number;
    start: number;
    docs: OpenLibraryBook[];
}

export interface OpenLibraryDescription {
    value?: string;
    type?: string;
}

export interface OpenLibraryWork {
    key?: string;
    title?: string;
    description?: string | OpenLibraryDescription;
    subjects?: string[];
    covers?: number[];
}

export interface OpenLibraryEdition {
    title?: string;
    publishers?: string[];
    publish_date?: string;
    isbn_10?: string[];
    isbn_13?: string[];
    languages?: {
        key?: string;
    }[];
}

export interface OpenLibraryWorkResponse {
    work: OpenLibraryWork;
    edition?: OpenLibraryEdition;
}

