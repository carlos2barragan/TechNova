import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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
      <section className="border-b bg-gradient-to-b from-muted/60 to-background">
        <div className="container mx-auto grid gap-8 px-4 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Tecnología al mejor precio
            </h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Laptops, audio, smartphones y periféricos seleccionados.
              Envío rápido y pago seguro con Stripe.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="/products"
                className={buttonVariants({ size: "lg" })}
              >
                Ver catálogo
                <ArrowRight className="ml-2 size-4" />
              </Link>
              <Link
                href="/login"
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                Crear cuenta
              </Link>
            </div>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl bg-muted md:block">
            <Image
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=80&auto=format&fit=crop"
              alt="Laptop destacada"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Destacados</h2>
          <Link
            href="/products"
            className={cn(buttonVariants({ variant: "ghost" }))}
          >
            Ver todo
            <ArrowRight className="ml-1 size-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold">Categorías</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="rounded-xl border bg-card p-6 text-center font-medium transition-colors hover:bg-muted"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
