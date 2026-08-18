import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  stock: number;
  featured: boolean;
  category: { name: string; slug: string };
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group">
      <Card className="overflow-hidden transition-shadow hover:shadow-md">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.featured && (
            <Badge className="absolute left-2 top-2">Destacado</Badge>
          )}
          {product.stock <= 0 && (
            <Badge variant="secondary" className="absolute right-2 top-2">
              Agotado
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {product.category.name}
          </p>
          <h3 className="mt-1 line-clamp-1 font-medium">{product.name}</h3>
          <p className="mt-2 font-semibold">{formatPrice(product.price)}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
