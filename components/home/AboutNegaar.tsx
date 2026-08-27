import { BookOpen, Feather, LibraryBig } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "کشف کتاب",
    description: "پیدا کردن کتاب‌هایی که ارزش خواندن دارند",
  },
  {
    icon: Feather,
    title: "شناخت نویسنده",
    description: "آشنایی با نویسندگان و آثار ماندگار",
  },
  {
    icon: LibraryBig,
    title: "کتابخانه شخصی",
    description: "ساخت مجموعه‌ای از کتاب‌های مورد علاقه",
  },
];

export default function AboutNegaar() {
  return (
    <section id="about" className="bg-[#f4efe6] px-5 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-4xl bg-[#2b1b14] px-6 py-14 shadow-[0_20px_60px_rgba(43,27,20,0.12)] md:rounded-[2.5rem] md:px-12 md:py-20">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#b08d57]/10 blur-3xl" />

          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#b08d57]/10 blur-3xl" />

          <div className="absolute right-1/2 top-0 h-px w-1/2 bg-linear-to-l from-transparent via-[#c8a96b]/30 to-transparent" />

          <div className="relative z-10 grid items-center gap-12 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <span className="mb-4 inline-block text-xs font-medium tracking-[0.2em] text-[#c8a96b]">
                درباره کتابخانه نگار
              </span>

              <h2 className="text-3xl font-black leading-[1.4] text-[#f5ead8] md:text-5xl">
                یک کتابخانه،
                <br />
                <span className="text-[#c8a96b]">برای کشف جهان‌های تازه</span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#cfc0ad] md:text-base">
                نگار با یک ایده ساده شکل گرفته است؛ اینکه پیدا کردن یک کتاب خوب،
                خودش بخشی از لذت کتاب‌خوانی باشد. اینجا می‌توانی کتاب‌ها را کشف
                کنی، درباره‌شان بخوانی و شاید کتابی را پیدا کنی که مدت‌ها منتظرش
                بوده‌ای.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-5 border-t border-[#b08d57]/20 pt-7 sm:grid-cols-3">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="group rounded-2xl p-2 transition-colors duration-300 hover:bg-white/5"
                    >
                      <Icon
                        className="mb-3 text-[#c8a96b] transition-transform duration-300 group-hover:-translate-y-1"
                        size={21}
                        strokeWidth={1.7}
                      />

                      <p className="text-xs font-medium text-[#e5d8c5]">
                        {feature.title}
                      </p>

                      <p className="mt-2 text-[11px] leading-6 text-[#9f9181]">
                        {feature.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative hidden h-60 w-60 items-center justify-center md:flex">
              <div className="absolute inset-0 rounded-full border border-[#b08d57]/10" />

              <div className="absolute inset-5 rounded-full border border-[#b08d57]/15" />

              <div className="flex h-40 w-40 items-center justify-center rounded-full border border-[#b08d57]/25 bg-[#f4efe6]/5 shadow-[0_0_60px_rgba(176,141,87,0.08)]">
                <BookOpen
                  size={58}
                  strokeWidth={1}
                  className="text-[#c8a96b]"
                />
              </div>

              <span className="absolute right-2 top-10 h-1.5 w-1.5 rounded-full bg-[#c8a96b]" />

              <span className="absolute bottom-8 left-5 h-1 w-1 rounded-full bg-[#c8a96b]/70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
