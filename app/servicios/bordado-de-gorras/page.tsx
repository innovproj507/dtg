import PaginaServicio, { metadataServicio } from "@/components/PaginaServicio";

// Rutas fijas y no [slug]: el Apache del servidor devolvía 404 en los archivos JS con corchetes.
export const metadata = metadataServicio("bordado-de-gorras");

export default function Page() {
  return <PaginaServicio slug="bordado-de-gorras" />;
}
