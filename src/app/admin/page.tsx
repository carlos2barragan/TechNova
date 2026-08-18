import type { Metadata } from "next";
import Link from "next/link";
import { Package, ShoppingCart, DollarSign, AlertTriangle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/dal";
import { formatPrice } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Panel de administración" };

export default async function AdminPage() {
  await requireAdmin();

  const [productCount, orderCount, paidOrders, lowStock] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      where: { status: "PAID" },
      _sum: { total: true },
    }),
    prisma.product.findMany({
      where: { stock: { lte: 10 } },
      orderBy: { stock: "asc" },
      take: 5,
    }),
  ]);

  const revenue = paidOrders._sum.total ?? 0;

  const stats = [
    {
      label: "Productos",
      value: String(productCount),
      icon: Package,
    },
    {
      label: "Pedidos",
      value: String(orderCount),
      icon: ShoppingCart,
    },
    {
      label: "Ingresos",
      value: formatPrice(revenue),
      icon: DollarSign,
    },
    {
      label: "Stock bajo",
      value: String(lowStock.length),
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Panel de administración</h1>
        <Link href="/admin/products" className={buttonVariants()}>
          Gestionar productos
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-bold">Productos con stock bajo</h2>
      {lowStock.length === 0 ? (
        <p className="mt-4 text-muted-foreground">
          Todos los productos tienen stock suficiente.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="px-4 py-2">Producto</th>
                <th className="px-4 py-2">Stock</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">
                    <span className="font-medium text-destructive">
                      {p.stock}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
