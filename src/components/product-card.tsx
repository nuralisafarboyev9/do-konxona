import { Link } from "@tanstack/react-router";
import { Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { formatPrice, type Product } from "@/lib/products";
import { useCart } from "./cart-provider";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lift">
      <Link
        to="/mahsulot/$id"
        params={{ id: product.id }}
        className="grid aspect-square place-items-center text-7xl transition-transform group-hover:scale-105"
        style={{ backgroundColor: `var(--tile-${product.category.tile})` }}
        aria-label={product.name}
      >
        <span aria-hidden>{product.emoji}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="truncate">{product.category.name}</span>
          <span className="inline-flex shrink-0 items-center gap-1">
            <Star className="size-3 fill-accent text-accent" aria-hidden />
            {product.rating.toFixed(1)}
          </span>
        </div>
        <Link
          to="/mahsulot/$id"
          params={{ id: product.id }}
          className="line-clamp-2 min-h-10 text-sm font-medium leading-5 hover:text-primary"
        >
          {product.name}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="font-display text-base font-bold">{formatPrice(product.price)}</span>
          <button
            type="button"
            onClick={() => {
              add(product.id);
              toast.success(`${product.name} savatga qo'shildi`);
            }}
            aria-label={`${product.name} — savatga qo'shish`}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}
