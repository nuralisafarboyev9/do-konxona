import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, getProduct } from "@/lib/products";

export const Route = createFileRoute("/savat")({
  head: () => ({
    meta: [
      { title: "Savat — Do'konxona" },
      { name: "description", content: "Savatingizdagi mahsulotlar va umumiy summa." },
      { property: "og:title", content: "Savat — Do'konxona" },
      { property: "og:description", content: "Savatingizdagi mahsulotlar va umumiy summa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, total, count, setQty, remove, clear } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <div className="text-7xl" aria-hidden>
          🧺
        </div>
        <h1 className="mt-6 text-3xl font-bold">Savat bo'sh</h1>
        <p className="mt-2 text-muted-foreground">Mahsulotlarni ko'rib chiqing va yoqqanini qo'shing.</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground"
        >
          Do'konga o'tish
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-8">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-4xl font-extrabold">Savat</h1>
        <button type="button" onClick={clear} className="text-sm text-muted-foreground hover:text-destructive">
          Savatni tozalash
        </button>
      </div>

      <ul className="mt-6 divide-y rounded-2xl border bg-card">
        {lines.map((line) => {
          const p = getProduct(line.id);
          if (!p) return null;
          return (
            <li key={p.id} data-testid="cart-line" className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto] sm:items-center">
              <div
                className="grid size-16 shrink-0 place-items-center rounded-xl text-3xl"
                style={{ backgroundColor: `var(--tile-${p.category.tile})` }}
                aria-hidden
              >
                {p.emoji}
              </div>
              <div className="min-w-0">
                <Link to="/mahsulot/$id" params={{ id: p.id }} className="block truncate font-medium hover:text-primary">
                  {p.name}
                </Link>
                <p className="text-sm text-muted-foreground">{formatPrice(p.price)} / dona</p>
              </div>
              <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
                <button
                  type="button"
                  aria-label={`${p.name} — kamaytirish`}
                  onClick={() => setQty(p.id, line.qty - 1)}
                  className="grid size-8 place-items-center rounded-full border hover:border-primary"
                >
                  <Minus className="size-3.5" aria-hidden />
                </button>
                <span className="w-8 text-center font-medium" aria-label="Soni">
                  {line.qty}
                </span>
                <button
                  type="button"
                  aria-label={`${p.name} — ko'paytirish`}
                  onClick={() => setQty(p.id, line.qty + 1)}
                  className="grid size-8 place-items-center rounded-full border hover:border-primary"
                >
                  <Plus className="size-3.5" aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label={`${p.name} — o'chirish`}
                  onClick={() => remove(p.id)}
                  className="ml-2 grid size-8 place-items-center rounded-full text-muted-foreground hover:text-destructive sm:hidden"
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
              <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:justify-end">
                <span className="font-display font-bold">{formatPrice(p.price * line.qty)}</span>
                <button
                  type="button"
                  aria-label={`${p.name} — o'chirish`}
                  onClick={() => remove(p.id)}
                  className="hidden size-8 place-items-center rounded-full text-muted-foreground hover:text-destructive sm:grid"
                >
                  <Trash2 className="size-4" aria-hidden />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary p-6 text-primary-foreground">
        <div>
          <p className="text-sm opacity-80">Jami ({count} dona)</p>
          <p data-testid="cart-total" className="font-display text-3xl font-extrabold">
            {formatPrice(total)}
          </p>
        </div>
        <Link to="/" className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground">
          Xaridni davom ettirish
        </Link>
      </div>
    </div>
  );
}
