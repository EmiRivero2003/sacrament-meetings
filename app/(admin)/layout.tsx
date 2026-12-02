import type { ReactNode } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { logoutAdmin } from "@/app/admin-login/logout";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-5">
          <h2 className="text-xl font-bold text-slate-900">
            Meeting Administration
          </h2>

          <div className="flex items-center gap-4">
            <Link
              href="/meetings"
              className="text-sm font-medium text-blue-700 hover:underline"
            >
              Public Meetings
            </Link>

            <form action={logoutAdmin}>
              <button
                type="submit"
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}
