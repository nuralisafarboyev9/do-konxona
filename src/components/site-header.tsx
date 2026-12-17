import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./cart-provider";

export function SiteHeader() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-primary">
          do'konxona<span className="text-accent">.</span>
        </Link>
        <Link
          to="/savat"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <ShoppingBag className="size-4" aria-hidden />
          Savat
          <span
            data-testid="cart-count"
            className="grid min-w-6 place-items-center rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground"
          >
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}
