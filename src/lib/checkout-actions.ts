"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/dal";
import { stripe } from "@/lib/stripe";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export async function createCheckoutSession(items: { productId: string; quantity: number }[]) {
  const user = await requireUser();

  if (!items.length) {
    return { error: "El carrito está vacío" };
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return {
      error:
        "Stripe no está configurado. Agrega STRIPE_SECRET_KEY en tu .env para habilitar los pagos.",
    };
  }

  const productIds = items.map((i) => i.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
  });

  const lineItems = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) throw new Error("Producto no encontrado");
    return {
      product,
      quantity: item.quantity,
    };
  });

  const total = lineItems.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems.map(({ product, quantity }) => ({
      quantity,
      price_data: {
        currency: "mxn",
        unit_amount: product.price,
        product_data: {
          name: product.name,
          images: [product.image],
        },
      },
    })),
    success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/checkout?canceled=true`,
    metadata: { userId: user.id },
  });

  await prisma.order.create({
    data: {
      userId: user.id,
      total,
      status: "PENDING",
      stripeSessionId: session.id,
      items: {
        create: lineItems.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
          price: product.price,
        })),
      },
    },
  });

  if (session.url) {
    redirect(session.url);
  }

  return { error: "No se pudo crear la sesión de pago" };
}
