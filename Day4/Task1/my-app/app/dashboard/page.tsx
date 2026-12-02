
"use client";

import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  function handleLogout() {
    document.cookie = "demo-auth=; path=/; max-age=0; SameSite=Lax";
    router.push("/login");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-10 text-center shadow-lg">
        <h1 className="mb-4 text-3xl font-bold text-slate-800">
          Welcome to Dashboard!
        </h1>

        <p className="mb-8 text-slate-500">
          You have successfully logged in.
        </p>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-8 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </main>
  );
}
