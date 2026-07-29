import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Report",
  description: "Report workspace",
};

export default function ReportSectionLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="flex min-h-full flex-1 bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        {children}
      </div>
    </section>
  );
}
