import {
  Brain,
  Feather,
  FlaskConical,
  Globe2,
  Heart,
  Landmark,
  ScrollText,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const categories = [
  {
    title: "ادبیات",
    description: "رمان، داستان و شعر",
    icon: Feather,
  },
  {
    title: "فلسفه",
    description: "اندیشه و تفکر",
    icon: ScrollText,
  },
  {
    title: "روانشناسی",
    description: "ذهن و زندگی",
    icon: Brain,
  },
  {
    title: "تاریخ",
    description: "گذشته و تمدن",
    icon: Landmark,
  },
  {
    title: "علم",
    description: "دانش و کشف",
    icon: FlaskConical,
  },
  {
    title: "عاشقانه",
    description: "داستان‌های ماندگار",
    icon: Heart,
  },
  {
    title: "جهان",
    description: "آثار ادبی جهان",
    icon: Globe2,
  },
  {
    title: "کلاسیک",
    description: "آثار جاودانه",
    icon: Sparkles,
  },
];

export default function Categories() {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-[#ebe3d5] px-5 py-20 md:px-6 md:py-28"
    >
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#b08d57]/5 blur-3xl" />

      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#4b2e22]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-medium tracking-[0.2em] text-[#a17d48]">
            قفسه‌های نگار
          </span>

          <h2 className="text-3xl font-black text-[#35251b] md:text-4xl">
            در چه دنیایی می‌خواهی قدم بگذاری؟
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#75685b] md:text-base">
            دسته‌بندی مورد علاقه‌ات را انتخاب کن و میان مجموعه‌ای از کتاب‌ها
            جستجو کن.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                href={`/library?category=${encodeURIComponent(category.title)}`}
                className="group relative overflow-hidden rounded-2xl border border-[#a17d48]/15 bg-[#f7f2e9] p-5 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#a17d48]/40 hover:shadow-[0_15px_35px_rgba(75,46,34,0.12)] md:p-6"
              >
                <div className="absolute right-0 top-0 h-20 w-20 translate-x-6 -translate-y-6 rounded-full bg-[#b08d57]/5 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#4b2e22] text-[#d9bb7b] shadow-md transition-all duration-500 group-hover:scale-105 group-hover:bg-[#5b392b] group-hover:shadow-lg">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>

                  <h3 className="font-bold text-[#35251b] transition-colors duration-300 group-hover:text-[#6d4933]">
                    {category.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#75685b]">
                    {category.description}
                  </p>

                  <div className="mt-4 h-px w-8 bg-[#b08d57]/40 transition-all duration-500 group-hover:w-14" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
