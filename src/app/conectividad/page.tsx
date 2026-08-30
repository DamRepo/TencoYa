import { redirect } from "next/navigation";

// La raíz de la categoría sin nada después no tiene contenido propio — la
// página de categoría real ya existe en /categorias/[slug] (Fase C de la
// expansión de taxonomía: decisión explícita de no duplicarla).
export default function PaginaConectividad() {
  redirect("/categorias/conectividad");
}
