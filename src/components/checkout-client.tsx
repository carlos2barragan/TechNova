"use client";

import Image from "next/image";
import Link from "next/link";
import { useTransition, useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";
import { useCart, cartTotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { createCheckoutSession } from "@/lib/checkout-actions";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function CheckoutClient({ canceled }: { canceled?: boolean }) {
  const { items } = useCart();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const total = cartTotal(items);

  function handleCheckout() {
    setError(null);
    startTransition(async () => {
      const result = await createCheckoutSession(
        items.map((i) => ({ productId: i.productId, quantity: i.quantity }))
      );
      if (result?.error) setError(result.error);
    });
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-20 text-center">
        <p className="text-muted-foreground">Tu carrito está vacío.</p>
        <Link href="/products" className={buttonVariants()}>
          Ir a comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Finalizar compra</h1>

      {canceled && (
        <p className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-2 text-sm text-destructive">
          El pago fue cancelado. Puedes intentarlo de nuevo.
        </p>
      )}

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex items-center gap-4 rounded-lg border p-3"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  Cantidad: {item.quantity}
                </p>
              </div>
              <p className="font-medium">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-lg border p-6">
          <h2 className="font-semibold">Resumen</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Envío</span>
              <span>Gratis</span>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          {error && (
            <p className="mt-4 text-sm text-destructive">{error}</p>
          )}

          <Button
            className="mt-6 w-full"
            size="lg"
            onClick={handleCheckout}
            disabled={pending}
          >
            {pending ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <CreditCard className="mr-2 size-4" />
            )}
            {pending ? "Procesando…" : "Pagar con Stripe"}
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Pago seguro procesado por Stripe (modo prueba)
          </p>
        </div>
      </div>
    </div>
  );
}
