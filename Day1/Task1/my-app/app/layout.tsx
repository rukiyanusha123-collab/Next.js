
import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f5f5ed] text-[#244333]">
        <nav className="flex items-center justify-between bg-[#294b36] px-8 py-5 text-white">
          <h2 className="text-xl font-bold">My Website 🌿</h2>

          <div className="flex gap-6">
            <Link href="/" className="transition hover:text-green-200">
              Home
            </Link>

            <Link href="/about" className="transition hover:text-green-200">
              About
            </Link>

            <Link href="/contact" className="transition hover:text-green-200">
              Contact
            </Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
