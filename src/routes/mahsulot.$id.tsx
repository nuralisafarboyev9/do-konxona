import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag, Star } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/components/cart-provider";
import { ProductCard } from "@/components/product-card";
import { formatPrice, getProduct, products } from "@/lib/products";

export const Route = createFileRoute("/mahsulot/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Mahsulot topilmadi — Do'konxona" }, { name: "robots", content: "noindex" }] };
    const title = `${p.name} — ${formatPrice(p.price)} | Do'konxona`;
    return {
      meta: [
        { title },
        { name: "description", content: p.description },
        { property: "og:title", content: title },
        { property: "og:description", content: p.description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Mahsulot topilmadi</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">
        Do'konga qaytish
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Sahifa ochilmadi</h1>
      <Link to="/" className="mt-6 inline-block text-primary underline">
        Do'konga qaytish
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const similar = products
    .filter((p) => p.category.slug === product.category.slug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="size-4" aria-hidden />
        Barcha mahsulotlar
      </Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div
          className="grid aspect-square place-items-center rounded-3xl text-[10rem]"
          style={{ backgroundColor: `var(--tile-${product.category.tile})` }}
        >
          <span aria-hidden>{product.emoji}</span>
        </div>
        <div className="flex flex-col justify-center">
          <Link
            to="/"
            search={{ bolim: product.category.slug }}
            className="text-sm font-medium text-primary hover:underline"
          >
            {product.category.emoji} {product.category.name}
          </Link>
          <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">{product.name}</h1>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <Star className="size-4 fill-accent text-accent" aria-hidden />
            {product.rating.toFixed(1)} reyting
          </p>
          <p className="mt-5 max-w-md text-muted-foreground">{product.description}</p>
          <p className="mt-6 font-display text-3xl font-bold">{formatPrice(product.price)}</p>
          <button
            type="button"
            onClick={() => {
              add(product.id);
              toast.success(`${product.name} savatga qo'shildi`);
            }}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <ShoppingBag className="size-4" aria-hidden />
            Savatga qo'shish
          </button>
        </div>
      </div>

      <h2 className="mt-16 text-2xl font-bold">Shu bo'limdan</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {similar.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
