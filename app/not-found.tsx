import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeContent: "center",
        gap: 16,
        padding: "var(--gutter)",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "clamp(40px, 8vw, 96px)", fontWeight: 800, letterSpacing: "-0.04em" }}>
        404
      </h1>
      <p>Esta página no existe.</p>
      <Link href="/" style={{ fontWeight: 600 }}>
        Volver a la web
      </Link>
    </main>
  );
}
