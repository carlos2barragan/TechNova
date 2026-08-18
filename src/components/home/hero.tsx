"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: "easeOut" as const },
  }),
};

const brands = [
  "Apple",
  "Samsung",
  "Sony",
  "LG",
  "Dell",
  "Logitech",
  "JBL",
  "Philips",
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b bg-gradient-to-b from-muted/60 to-background"
    >
      {/* Fondos animados */}
      <motion.div
        aria-hidden
        style={{ y: blobY }}
        className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.15, 1], x: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-32 top-1/3 size-[28rem] rounded-full bg-violet-500/15 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.2, 1], x: [0, -24, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-0 left-1/3 size-72 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="container relative mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <motion.span
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-1.5 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <Sparkles className="size-3.5 text-primary" />
            Nuevas ofertas cada semana
          </motion.span>

          <motion.h1
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="mt-5 text-4xl font-bold tracking-tight md:text-6xl"
          >
            Tecnología que{" "}
            <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
              impulsa tu día
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-5 max-w-md text-lg text-muted-foreground"
          >
            Laptops, audio, smartphones y periféricos seleccionados. Envío
            rápido y pago seguro con Stripe.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-7 flex flex-wrap gap-3"
          >
            <Link href="/products" className={buttonVariants({ size: "lg" })}>
              Ver catálogo
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <Link
              href="/login"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Crear cuenta
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="relative hidden aspect-[4/3] md:block"
        >
          <motion.div
            style={{ y: imageY }}
            className="relative h-full w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-foreground/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=80&auto=format&fit=crop"
              alt="Laptop destacada"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-5 rounded-xl border bg-background/90 px-4 py-3 shadow-lg backdrop-blur"
          >
            <p className="text-xs text-muted-foreground">Pago 100% seguro</p>
            <p className="font-semibold">Vía Stripe</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee de marcas */}
      <div className="relative border-t bg-background/50 py-4">
        <div className="marquee">
          <div className="marquee__track">
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={i}
                className="mx-8 text-sm font-semibold uppercase tracking-widest text-muted-foreground"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
