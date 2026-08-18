import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout-client";

export const metadata: Metadata = { title: "Finalizar compra" };

export default async function CheckoutPage(
  props: PageProps<"/checkout">
) {
  const searchParams = await props.searchParams;
  const canceled = searchParams.canceled === "true";

  return <CheckoutClient canceled={canceled} />;
}
