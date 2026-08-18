import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email({ message: "Correo inválido" }),
  password: z.string().min(1, { message: "La contraseña es requerida" }),
});

export const registerSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres" }),
  email: z.string().email({ message: "Correo inválido" }),
  password: z
    .string()
    .min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),
});

export const productSchema = z.object({
  name: z.string().min(2, "El nombre es muy corto"),
  slug: z.string().min(2, "El slug es muy corto"),
  description: z.string().min(10, "La descripción es muy corta"),
  price: z.coerce.number().min(1, "El precio debe ser mayor a 0"),
  image: z.string().url("URL de imagen inválida"),
  categoryId: z.string().min(1, "Selecciona una categoría"),
  stock: z.coerce.number().min(0, "El stock no puede ser negativo"),
  featured: z.boolean().optional(),
});

export type AuthFormState =
  | {
      errors?: { [key: string]: string[] };
      message?: string;
    }
  | undefined;
