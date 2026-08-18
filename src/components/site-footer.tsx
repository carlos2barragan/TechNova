import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto flex flex-col gap-4 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <div>
          <p className="font-semibold text-foreground">TechNova</p>
          <p className="mt-1 max-w-sm">
            Tienda online de tecnología. Laptops, audio, smartphones y
            periféricos al mejor precio.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/products" className="hover:text-foreground">
            Productos
          </Link>
          <Link href="/account/orders" className="hover:text-foreground">
            Mis pedidos
          </Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-medium text-foreground">Contacto</p>
          <span>hola@technova.dev</span>
          <span>+52 55 0000 0000</span>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} TechNova. Proyecto de demostración.
      </div>
    </footer>
  );
}
