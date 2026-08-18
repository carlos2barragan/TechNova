"use client";

import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  current: string;
  params: Record<string, string>;
};

export function SortSelect({ current, params }: Props) {
  const router = useRouter();

  function onValueChange(value: string | null) {
    if (!value) return;
    const next = new URLSearchParams(params);
    if (value === "relevancia") {
      next.delete("sort");
    } else {
      next.set("sort", value);
    }
    router.push(`/products?${next.toString()}`);
  }

  return (
    <Select value={current} onValueChange={onValueChange}>
      <SelectTrigger className="w-44">
        <SelectValue placeholder="Ordenar por" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="relevancia">Relevancia</SelectItem>
        <SelectItem value="precio-asc">Precio: menor a mayor</SelectItem>
        <SelectItem value="precio-desc">Precio: mayor a menor</SelectItem>
        <SelectItem value="nuevos">Más recientes</SelectItem>
      </SelectContent>
    </Select>
  );
}
