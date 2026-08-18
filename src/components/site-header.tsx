import Link from "next/link";
import { Suspense } from "react";
import { SearchBar } from "@/components/search-bar";
import { CartButton } from "@/components/cart-button";
import { UserMenu, UserMenuSkeleton } from "@/components/user-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            T
          </span>
          <span>TechNova</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/products" className="hover:text-foreground/70">
            Productos
          </Link>
          <Link href="/products?category=audio" className="hover:text-foreground/70">
            Audio
          </Link>
          <Link href="/products?category=laptops" className="hover:text-foreground/70">
            Laptops
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden sm:block">
            <SearchBar />
          </div>
          <CartButton />
          <Suspense fallback={<UserMenuSkeleton />}>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
