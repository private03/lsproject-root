import type { Metadata } from "next";
import { Plus } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dashboard overview for the application",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-3 border-b px-6">
        <p className="text-lg font-semibold">LS Project / Dashboard</p>

        <Link
          href="/reports/new"
          className={buttonVariants({
            variant: "outline",
            className: "ml-auto",
          })}
        >
          <Plus data-icon="inline-start" />
          New Report
        </Link>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-8 sm:px-8 lg:px-10">
        {children}
      </div>
    </>
  );
}
