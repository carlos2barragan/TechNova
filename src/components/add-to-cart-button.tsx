"use client";

import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart-store";
import { Button } from "@/components/ui/button";

type Props = {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    slug: string;
    stock: number;
  };
  className?: string;
};

export function AddToCartButton({ product, className }: Props) {
  const addItem = useCart((s) => s.addItem);

  function handleAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      slug: product.slug,
    });
    toast.success("Agregado al carrito", {
      description: product.name,
    });
  }

  return (
    <Button
      className={className}
      onClick={handleAdd}
      disabled={product.stock <= 0}
      size="lg"
    >
      <ShoppingCart className="mr-2 size-4" />
      {product.stock <= 0 ? "Agotado" : "Agregar al carrito"}
    </Button>
  );
}
