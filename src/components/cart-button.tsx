"use client";

import { ShoppingCart } from "lucide-react";
import { useCart, cartCount } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";

export function CartButton() {
  const items = useCart((s) => s.items);
  const openCart = useCart((s) => s.openCart);
  const count = cartCount(items);

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative"
      onClick={openCart}
      aria-label="Abrir carrito"
    >
      <ShoppingCart className="size-5" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-primary text-[11px] font-semibold text-primary-foreground">
          {count}
        </span>
      )}
    </Button>
  );
}
