import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SiteNav } from "@/components/SiteNav";

export default function NotFound() {
  return (
    <>
      <SiteNav variant="bar" />
      <main id="contenido" style={{ maxWidth: 1200, margin: "0 auto", padding: "64px var(--gutter)" }}>
        <h1 style={{ fontSize: 48, textTransform: "uppercase", marginBottom: 16 }}>No encontrada</h1>
        <p>
          Esta página no existe. <Link href="/">Volver al inicio</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
