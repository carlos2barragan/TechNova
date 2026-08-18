import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ClearCartOnMount } from "@/components/clear-cart-on-mount";

export const metadata: Metadata = { title: "Pago exitoso" };

export default function CheckoutSuccessPage() {
  return (
    <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-20 text-center">
      <ClearCartOnMount />
      <CheckCircle2 className="size-16 text-green-600" />
      <h1 className="text-3xl font-bold">¡Gracias por tu compra!</h1>
      <p className="max-w-md text-muted-foreground">
        Tu pago se procesó correctamente. Recibirás la confirmación por correo
        y podrás ver tu pedido en tu historial.
      </p>
      <div className="mt-4 flex gap-3">
        <Link href="/account/orders" className={buttonVariants()}>
          Ver mis pedidos
        </Link>
        <Link
          href="/products"
          className={buttonVariants({ variant: "outline" })}
        >
          Seguir comprando
        </Link>
      </div>
    </div>
  );
}
