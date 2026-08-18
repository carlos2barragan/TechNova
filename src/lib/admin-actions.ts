"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/dal";
import { productSchema } from "@/lib/validations";

export type ProductFormState = {
  errors?: { [key: string]: string[] };
  message?: string;
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createProduct(
  _state: ProductFormState | undefined,
  formData: FormData
): Promise<ProductFormState> {
  await requireAdmin();

  const validated = productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug") || slugify(String(formData.get("name") ?? "")),
    description: formData.get("description"),
    price: formData.get("price"),
    image: formData.get("image"),
    categoryId: formData.get("categoryId"),
    stock: formData.get("stock"),
    featured: formData.get("featured") === "on",
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }

  const data = validated.data;

  try {
    await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: data.price,
        image: data.image,
        categoryId: data.categoryId,
        stock: data.stock,
        featured: data.featured ?? false,
      },
    });
  } catch {
    return { message: "No se pudo crear el producto (¿slug duplicado?)" };
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  return { message: "Producto creado" };
}

export async function updateProduct(
  _state: ProductFormState | undefined,
  formData: FormData
): Promise<ProductFormState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");

  const validated = productSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    price: formData.get("price"),
    image: formData.get("image"),
    categoryId: formData.get("categoryId"),
    stock: formData.get("stock"),
    featured: formData.get("featured") === "on",
  });

  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }

  const data = validated.data;

  try {
    await prisma.product.update({
      where: { id },
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: data.price,
        image: data.image,
        categoryId: data.categoryId,
        stock: data.stock,
        featured: data.featured ?? false,
      },
    });
  } catch {
    return { message: "No se pudo actualizar el producto" };
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  return { message: "Producto actualizado" };
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.product.delete({ where: { id } }).catch(() => {});
  revalidatePath("/admin/products");
  revalidatePath("/products");
}
