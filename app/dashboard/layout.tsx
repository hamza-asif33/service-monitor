// app/dashboard/layout.tsx
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b bg-gray-900 text-white">
        <nav className="mx-auto flex max-w-3xl items-center gap-6 p-4">
          <span className="font-bold">Service Monitor</span>
          <Link href="/dashboard" className="hover:underline">
            Dashboard
          </Link>
          <Link href="/api/health" className="hover:underline">
            Health
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl p-4">{children}</main>
    </div>
  );
}