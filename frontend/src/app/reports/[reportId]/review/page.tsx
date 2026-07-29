import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fields = [
  ["Title", "Naughty or Nice w/ Hanner (Minecraft and PEAK Winter Update)"],
  ["Channel", "Squeex"],
  ["Platform", "YouTube"],
  ["Published", "December 30, 2025"],
  ["Duration", "5:47:29"],
  ["Category", "Gaming"],
];

export default async function ReviewPage({ params }: PageProps<"/reports/[reportId]/review">) {
  const { reportId } = await params;

  return (
    <main className="mx-auto w-full max-w-4xl">
      <div className="mb-8">
        <p className="text-sm font-medium text-primary">Step 2 of 3</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Verify data</h1>
        <p className="mt-2 text-muted-foreground">Confirm the source details before starting the analysis.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><CheckCircle2 className="size-5 text-success" />Stream detected</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          {fields.map(([label, value]) => (
            <div className={label === "Title" ? "space-y-2 sm:col-span-2" : "space-y-2"} key={label}>
              <Label htmlFor={label.toLowerCase()}>{label}</Label>
              <Input id={label.toLowerCase()} defaultValue={value} />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="mt-8 flex items-center justify-between">
        <Link href={`/reports/${reportId}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
          <ArrowLeft data-icon="inline-start" /> Back
        </Link>
        <Link href={`/reports/${reportId}/processing`} className={buttonVariants({ size: "lg" })}>
          Start analysis <ArrowRight data-icon="inline-end" />
        </Link>
      </div>
    </main>
  );
}
