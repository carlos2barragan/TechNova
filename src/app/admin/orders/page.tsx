import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/dal";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "Pedidos" };

const statusLabel: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
  PENDING: { label: "Pendiente", variant: "secondary" },
  PAID: { label: "Pagado", variant: "default" },
  CANCELLED: { label: "Cancelado", variant: "outline" },
};

export default async function AdminOrdersPage() {
  await requireAdmin();

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
      items: { include: { product: { select: { name: true } } } },
    },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Pedidos</h1>

      {orders.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">
          No hay pedidos todavía.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="px-4 py-2">Pedido</th>
                <th className="px-4 py-2">Cliente</th>
                <th className="px-4 py-2">Productos</th>
                <th className="px-4 py-2">Total</th>
                <th className="px-4 py-2">Estado</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t align-top">
                  <td className="px-4 py-2">
                    <p className="font-mono text-xs">
                      #{order.id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("es-MX")}
                    </p>
                  </td>
                  <td className="px-4 py-2">
                    <p>{order.user.name ?? "—"}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.user.email}
                    </p>
                  </td>
                  <td className="px-4 py-2">
                    {order.items.map((i) => (
                      <p key={i.id} className="text-xs">
                        {i.quantity}× {i.product.name}
                      </p>
                    ))}
                  </td>
                  <td className="px-4 py-2 font-medium">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-4 py-2">
                    <Badge
                      variant={statusLabel[order.status]?.variant ?? "secondary"}
                    >
                      {statusLabel[order.status]?.label ?? order.status}
                    </Badge>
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
