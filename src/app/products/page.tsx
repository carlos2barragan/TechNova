import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";
import { SortSelect } from "@/components/sort-select";

export const metadata: Metadata = {
  title: "Productos",
  description: "Explora nuestro catálogo de tecnología.",
};

export default async function ProductsPage(
  props: PageProps<"/products">
) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams.q === "string" ? searchParams.q : "";
  const categorySlug =
    typeof searchParams.category === "string" ? searchParams.category : "";
  const sort = typeof searchParams.sort === "string" ? searchParams.sort : "relevancia";

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  const where = {
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { description: { contains: q } },
          ],
        }
      : {}),
    ...(categorySlug ? { category: { slug: categorySlug } } : {}),
  };

  const orderBy =
    sort === "precio-asc"
      ? [{ price: "asc" as const }]
      : sort === "precio-desc"
        ? [{ price: "desc" as const }]
        : sort === "nuevos"
          ? [{ createdAt: "desc" as const }]
          : [{ featured: "desc" as const }, { createdAt: "desc" as const }];

  const products = await prisma.product.findMany({
    where,
    orderBy,
    include: { category: true },
  });

  const plainParams: Record<string, string> = {};
  if (q) plainParams.q = q;
  if (categorySlug) plainParams.category = categorySlug;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Productos</h1>
        <SortSelect current={sort} params={plainParams} />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/products"
          className={cn(
            "rounded-full border px-3 py-1 text-sm transition-colors",
            !categorySlug && "bg-primary text-primary-foreground"
          )}
        >
          Todos
        </Link>
        {categories.map((cat) => {
          const params = new URLSearchParams();
          if (q) params.set("q", q);
          params.set("category", cat.slug);
          return (
            <Link
              key={cat.id}
              href={`/products?${params.toString()}`}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors",
                categorySlug === cat.slug && "bg-primary text-primary-foreground"
              )}
            >
              {cat.name}
            </Link>
          );
        })}
      </div>

      {q && (
        <p className="mt-4 text-sm text-muted-foreground">
          Resultados para <span className="font-medium">“{q}”</span>
        </p>
      )}

      {products.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">
          No se encontraron productos.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
