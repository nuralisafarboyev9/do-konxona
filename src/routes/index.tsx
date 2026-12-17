import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { z } from "zod";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/products";

const searchSchema = z.object({
  q: z.string().optional(),
  bolim: z.string().optional(),
  tartib: z.string().optional(),
});

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Do'konxona — onlayn bozor: 100 dan ortiq mahsulot" },
      {
        name: "description",
        content:
          "Elektronika, kiyim, uy jihozlari, kitoblar, sport va oziq-ovqat — 10 ta bo'limda 100 ta mahsulot. Qidiring, saralang va savatga qo'shing.",
      },
      { property: "og:title", content: "Do'konxona — onlayn bozor: 100 dan ortiq mahsulot" },
      {
        property: "og:description",
        content: "10 ta bo'limda 100 ta mahsulot. Qidiring, saralang va savatga qo'shing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sorts = [
  { value: "", label: "Tavsiya etilgan" },
  { value: "arzon", label: "Avval arzoni" },
  { value: "qimmat", label: "Avval qimmati" },
  { value: "reyting", label: "Reyting bo'yicha" },
];

function Index() {
  const { q = "", bolim = "", tartib = "" } = Route.useSearch();
  const navigate = Route.useNavigate();

  const needle = q.trim().toLowerCase();
  const list = products
    .filter((p) => !bolim || p.category.slug === bolim)
    .filter((p) => !needle || p.name.toLowerCase().includes(needle));
  if (tartib === "arzon") list.sort((a, b) => a.price - b.price);
  else if (tartib === "qimmat") list.sort((a, b) => b.price - a.price);
  else if (tartib === "reyting") list.sort((a, b) => b.rating - a.rating);

  const chip = (active: boolean) =>
    `inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"
    }`;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <section className="relative mt-6 overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
        <div aria-hidden className="pointer-events-none absolute -right-6 -top-4 select-none text-[9rem] leading-none opacity-25 sm:text-[13rem]">
          🧺
        </div>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">Onlayn bozor</p>
        <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">
          Bozorning hamma rastasi — bitta sahifada.
        </h1>
        <p className="mt-4 max-w-md text-base opacity-85">
          {categories.length} ta bo'lim, {products.length} ta mahsulot. Kerakligini toping va savatga soling.
        </p>
        <label className="mt-8 flex max-w-md items-center gap-2 rounded-full bg-background px-4 py-3 text-foreground">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              const value = e.target.value;
              void navigate({
                to: ".",
                search: (prev) => {
                  const { q: _drop, ...rest } = prev;
                  return value ? { ...rest, q: value } : rest;
                },
                replace: true,
              });
            }}
            placeholder="Mahsulot qidirish…"
            aria-label="Mahsulot qidirish"
            className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:text-muted-foreground"
          />
        </label>
      </section>

      <nav aria-label="Bo'limlar" className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2">
        <Link
          to="/"
          search={(prev) => {
            const { bolim: _drop, ...rest } = prev;
            return rest;
          }}
          className={chip(!bolim)}
        >
          Hammasi
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            to="/"
            search={(prev) => ({ ...prev, bolim: c.slug })}
            className={chip(bolim === c.slug)}
          >
            <span aria-hidden>{c.emoji}</span>
            {c.name}
          </Link>
        ))}
      </nav>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">
          {categories.find((c) => c.slug === bolim)?.name ?? "Barcha mahsulotlar"}{" "}
          <span data-testid="product-count" className="text-base font-medium text-muted-foreground">
            {list.length} ta
          </span>
        </h2>
        <select
          value={tartib}
          aria-label="Saralash"
          onChange={(e) => {
            const value = e.target.value;
            void navigate({
              to: ".",
              search: (prev) => {
                const { tartib: _drop, ...rest } = prev;
                return value ? { ...rest, tartib: value } : rest;
              },
            });
          }}
          className="rounded-full border bg-card px-4 py-2 text-sm"
        >
          {sorts.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
