import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/dal";
import { ProductsManager } from "@/components/admin/products-manager";

export const metadata: Metadata = { title: "Gestionar productos" };

export default async function AdminProductsPage() {
  await requireAdmin();

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Gestionar productos</h1>
      <div className="mt-6">
        <ProductsManager products={products} categories={categories} />
      </div>
    </div>
  );
}
