
export default function DashboardPage() {
  return (
    <div>
      <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#163b2b" }}>
        Welcome to Dashboard!
      </h1>

      <p style={{ marginTop: "12px", color: "#555" }}>
        This is your dashboard page.
      </p>

      <div
        style={{
          marginTop: "24px",
          padding: "20px",
          backgroundColor: "#f0f7f3",
          borderRadius: "12px",
        }}
      >
        <h2 style={{ fontSize: "20px", fontWeight: "bold" }}>
          Dashboard Overview
        </h2>
        <p style={{ marginTop: "8px" }}>
          Here you can manage your profile, settings and activities.
        </p>
      </div>
    </div>
  );
}
