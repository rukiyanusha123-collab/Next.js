
import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "40px", textAlign: "center" }}>
      <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#163b2b" }}>
        Welcome to My Next.js Website!
      </h1>

      <p style={{ marginTop: "12px", color: "#555" }}>
        Learning reusable layouts in Next.js.
      </p>

      <Link
        href="/dashboard"
        style={{
          display: "inline-block",
          marginTop: "24px",
          padding: "12px 24px",
          backgroundColor: "#163b2b",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Open Dashboard
      </Link>
    </main>
  );
}
