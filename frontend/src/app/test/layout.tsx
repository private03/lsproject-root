import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Component Test Ground",
  description: "A development page for testing reusable interface components",
};

export default function TestLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-3 border-b px-6">
        <p className="text-lg font-semibold">Component Test Ground</p>
      </header>

      <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 sm:px-8 lg:px-10">
        {children}
      </div>
    </>
  );
}
