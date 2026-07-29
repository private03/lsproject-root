import { LoaderCircle } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress, ProgressLabel } from "@/components/ui/progress";

export default async function ProcessingPage({ params }: PageProps<"/reports/[reportId]/processing">) {
  const { reportId } = await params;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 items-center py-10">
      <Card className="w-full">
        <CardHeader className="text-center">
          <LoaderCircle className="mx-auto mb-3 size-8 animate-spin text-primary" aria-hidden="true" />
          <CardTitle className="text-xl">Analyzing your stream</CardTitle>
          <CardDescription>Mapping moments, clips, audience signals, and recommendations.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Progress value={68}>
            <ProgressLabel>Building report</ProgressLabel>
            <span className="ml-auto text-sm text-muted-foreground tabular-nums">68%</span>
          </Progress>
          <div className="space-y-3 text-sm">
            <p className="flex justify-between"><span>Stream and chat data</span><span className="text-success">Complete</span></p>
            <p className="flex justify-between"><span>Moment and clip analysis</span><span className="text-success">Complete</span></p>
            <p className="flex justify-between"><span>Interpretation and recommendations</span><span className="text-muted-foreground">In progress</span></p>
          </div>
          <div className="flex justify-center border-t pt-5">
            <Link href={`/reports/${reportId}/results`} className={buttonVariants({ variant: "outline" })}>
              Preview completed result
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
