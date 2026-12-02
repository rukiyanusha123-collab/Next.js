
export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section style={{ display: "flex", minHeight: "70vh" }}>
      <aside
        style={{
          width: "220px",
          backgroundColor: "#e5efe9",
          padding: "24px",
          color: "#163b2b",
        }}
      >
        <h2>Dashboard</h2>
        <p>Overview</p>
        <p>Settings</p>
        <p>Profile</p>
      </aside>

      <main style={{ flex: 1, padding: "24px" }}>
        {children}
      </main>
    </section>
  );
}
