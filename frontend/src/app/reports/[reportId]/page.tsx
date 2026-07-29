import { ArrowRight, CheckCircle2, Clock3, Video } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ReportPage({ params }: PageProps<"/reports/[reportId]">) {
  const { reportId } = await params;

  return (
    <main>
      <div className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-start">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Report {reportId}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Naughty or Nice</h1>
          <p className="mt-2 text-muted-foreground">Squeex with Hanner · Minecraft · YouTube</p>
        </div>
        <Badge variant="secondary" className="sm:ml-auto">Draft</Badge>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Video className="size-4" />Source found</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">1 stream · 5:47:29</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><CheckCircle2 className="size-4" />Data collected</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">Chat and stream metadata are ready.</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Clock3 className="size-4" />Next step</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground">Review the source data before processing.</CardContent>
        </Card>
      </div>

      <div className="mt-8 flex justify-end">
        <Link href={`/reports/${reportId}/review`} className={buttonVariants({ size: "lg" })}>
          Review data <ArrowRight data-icon="inline-end" />
        </Link>
      </div>
    </main>
  );
}
