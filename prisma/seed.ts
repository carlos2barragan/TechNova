import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const img = (id: string) =>
  `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`;

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash("admin1234", 10);
  const userPassword = await bcrypt.hash("usuario1234", 10);

  await prisma.user.createMany({
    data: [
      {
        name: "Admin",
        email: "admin@technova.dev",
        passwordHash: adminPassword,
        role: "ADMIN",
      },
      {
        name: "Cliente Demo",
        email: "cliente@technova.dev",
        passwordHash: userPassword,
        role: "USER",
      },
    ],
  });

  const categories = await Promise.all([
    prisma.category.create({
      data: { name: "Laptops", slug: "laptops" },
    }),
    prisma.category.create({
      data: { name: "Audio", slug: "audio" },
    }),
    prisma.category.create({
      data: { name: "Periféricos", slug: "perifericos" },
    }),
    prisma.category.create({
      data: { name: "Smartphones", slug: "smartphones" },
    }),
    prisma.category.create({
      data: { name: "Smart Home", slug: "smart-home" },
    }),
  ]);

  const products = [
    {
      name: "MacBook Pro 14\" M4",
      slug: "macbook-pro-14-m4",
      description:
        "Laptop profesional con chip M4, 16 GB de RAM unificada y pantalla Liquid Retina XDR de 14 pulgadas. Ideal para desarrollo, diseño y edición de video.",
      price: 179900,
      image: img("photo-1496181133206-80ce9b88a853"),
      categoryId: categories[0].id,
      stock: 12,
      featured: true,
    },
    {
      name: "Dell XPS 13 Plus",
      slug: "dell-xps-13-plus",
      description:
        "Ultrabook de 13.4\" con Intel Core i7 de 13ª generación, 16 GB de RAM y SSD de 1 TB. Diseño compacto y teclado táctil futurista.",
      price: 149900,
      image: img("photo-1593642632823-8f785ba67e45"),
      categoryId: categories[0].id,
      stock: 8,
      featured: false,
    },
    {
      name: "Audífonos Sony WH-1000XM5",
      slug: "sony-wh-1000xm5",
      description:
        "Audífonos inalámbricos con cancelación activa de ruido líder en la industria, 30 horas de batería y audio de alta resolución.",
      price: 32999,
      image: img("photo-1505740420928-5e560c06d30e"),
      categoryId: categories[1].id,
      stock: 25,
      featured: true,
    },
    {
      name: "AirPods Pro 2",
      slug: "airpods-pro-2",
      description:
        "Audífonos in-ear con cancelación activa de ruido, audio espacial personalizado y estuche de carga MagSafe.",
      price: 24999,
      image: img("photo-1600294037681-c80b4cb5b434"),
      categoryId: categories[1].id,
      stock: 30,
      featured: false,
    },
    {
      name: "Parlante JBL Charge 5",
      slug: "jbl-charge-5",
      description:
        "Bocina Bluetooth portátil resistente al agua (IP67) con sonido potente y 20 horas de reproducción continua.",
      price: 17999,
      image: img("photo-1608043152269-423dbba4e7e1"),
      categoryId: categories[1].id,
      stock: 18,
      featured: false,
    },
    {
      name: "Teclado Mecánico Keychron K8",
      slug: "keychron-k8",
      description:
        "Teclado mecánico inalámbrico compacto con switches hot-swappable, retroiluminación RGB y compatibilidad Mac/Windows.",
      price: 8999,
      image: img("photo-1587829741301-dc798b83add3"),
      categoryId: categories[2].id,
      stock: 40,
      featured: true,
    },
    {
      name: "Mouse Logitech MX Master 3S",
      slug: "logitech-mx-master-3s",
      description:
        "Mouse ergonómico con sensor de 8K DPI, scroll magnético y conectividad multi-dispositivo. Perfecto para productividad.",
      price: 9999,
      image: img("photo-1527864550417-7fd91fc51a46"),
      categoryId: categories[2].id,
      stock: 35,
      featured: false,
    },
    {
      name: "Monitor LG UltraGear 27\"",
      slug: "lg-ultragear-27",
      description:
        "Monitor gaming QHD de 27 pulgadas con panel Nano IPS, 165 Hz de refresco y 1 ms de respuesta.",
      price: 28999,
      image: img("photo-1527443224154-c4a3942d3acf"),
      categoryId: categories[2].id,
      stock: 15,
      featured: true,
    },
    {
      name: "iPhone 16 Pro",
      slug: "iphone-16-pro",
      description:
        "Smartphone insignia con chip A18 Pro, cámara principal de 48 MP, pantalla ProMotion de 6.3\" y titanio grado aeroespacial.",
      price: 119900,
      image: img("photo-1511707171634-5f897ff02aa9"),
      categoryId: categories[3].id,
      stock: 20,
      featured: true,
    },
    {
      name: "Samsung Galaxy S25 Ultra",
      slug: "samsung-galaxy-s25-ultra",
      description:
        "El Galaxy más potente con S Pen integrado, cámara de 200 MP y Galaxy AI para productividad y fotografía.",
      price: 129900,
      image: img("photo-1610945265064-0e34e5519bbf"),
      categoryId: categories[3].id,
      stock: 16,
      featured: false,
    },
    {
      name: "Google Nest Hub 2ª Gen",
      slug: "google-nest-hub-2",
      description:
        "Pantalla inteligente de 7\" con Google Assistant, control de hogar inteligente y monitoreo de sueño.",
      price: 6999,
      image: img("photo-1558002038-1055907df827"),
      categoryId: categories[4].id,
      stock: 22,
      featured: false,
    },
    {
      name: "Amazon Echo Dot 5ª Gen",
      slug: "amazon-echo-dot-5",
      description:
        "Altavoz inteligente compacto con Alexa, sonido mejorado y control de dispositivos del hogar por voz.",
      price: 3999,
      image: img("photo-1543512214-318c7553f230"),
      categoryId: categories[4].id,
      stock: 50,
      featured: false,
    },
    {
      name: "Bombilla Inteligente Philips Hue",
      slug: "philips-hue-bulb",
      description:
        "Bombilla LED inteligente con 16 millones de colores, control por app, voz y automatizaciones programables.",
      price: 2999,
      image: img("photo-1550985616-10810253b84d"),
      categoryId: categories[4].id,
      stock: 60,
      featured: false,
    },
    {
      name: "SSD Samsung 990 PRO 2TB",
      slug: "ssd-samsung-990-pro-2tb",
      description:
        "Unidad de estado sólido NVMe PCIe 4.0 con velocidades de lectura de hasta 7.450 MB/s para gaming y edición.",
      price: 18999,
      image: img("photo-1597872200969-2b65d56bd16b"),
      categoryId: categories[2].id,
      stock: 28,
      featured: false,
    },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }

  console.log(
    `Seed completado: ${categories.length} categorías, ${products.length} productos, 2 usuarios.`
  );
  console.log("Admin: admin@technova.dev / admin1234");
  console.log("Cliente: cliente@technova.dev / usuario1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
