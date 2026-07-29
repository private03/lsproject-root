import { ArrowRight, FileUp, Link2 } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function NewReportPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-10 sm:px-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-primary">Reports</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Create a report</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Add a stream source and a few details. You will verify the collected data
          before analysis begins.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Stream details</CardTitle>
          <CardDescription>Use a public VOD or recording URL.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="stream-url">Stream URL</Label>
            <div className="relative">
              <Link2 className="absolute top-2 left-2.5 size-4 text-muted-foreground" aria-hidden="true" />
              <Input id="stream-url" className="pl-9" placeholder="https://youtube.com/watch?v=..." />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="report-name">Report name</Label>
            <Input id="report-name" placeholder="Creator / stream title" />
          </div>
          <div className="rounded-lg border border-dashed bg-muted/40 p-6 text-center">
            <FileUp className="mx-auto size-6 text-muted-foreground" aria-hidden="true" />
            <p className="mt-2 text-sm font-medium">Or upload a recording</p>
            <p className="mt-1 text-xs text-muted-foreground">Video uploads will be supported here.</p>
          </div>
          <div className="flex justify-end border-t pt-5">
            <Link href="/reports/sample-report" className={buttonVariants({ size: "lg" })}>
              Create report
              <ArrowRight data-icon="inline-end" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
