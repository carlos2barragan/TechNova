import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import { Reveal, RevealStagger, RevealItem } from "@/components/motion/reveal";

export default async function Home() {
  const [featured, categories] = await Promise.all([
    prisma.product.findMany({
      where: { featured: true },
      take: 4,
      include: { category: true },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <Hero />
      <Stats />

      <section className="container mx-auto px-4 py-16">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Destacados</h2>
            <Link
              href="/products"
              className={buttonVariants({ variant: "ghost" })}
            >
              Ver todo
              <ArrowRight className="ml-1 size-4" />
            </Link>
          </div>
        </Reveal>
        <RevealStagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => (
            <RevealItem key={product.id}>
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      <section className="container mx-auto px-4 py-16">
        <Reveal>
          <h2 className="text-3xl font-bold">Categorías</h2>
        </Reveal>
        <RevealStagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <RevealItem key={cat.id}>
              <Link
                href={`/products?category=${cat.slug}`}
                className="group flex flex-col items-center gap-3 rounded-2xl border bg-card p-8 font-medium transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-xl font-bold text-primary transition-transform duration-300 group-hover:scale-110">
                  {cat.name[0]}
                </span>
                <span>{cat.name}</span>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>
    </>
  );
}
