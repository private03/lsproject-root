import { Download, Pencil, Sparkles } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const moments = [
  ["00:07:54", "Hanner joins stream", "Collaboration begins"],
  ["01:55:49", "They start Minecraft", "Main gameplay starts"],
  ["02:53:44", "They play Naughty or Nice", "Core challenge segment"],
  ["03:51:38", "Hilarious story from Squeex", "Strong comedy moment"],
  ["04:49:32", "Hilarious story from Hanner", "Strong comedy moment"],
  ["05:47:27", "They play PEAK", "Second gameplay shift"],
];

const clips = [
  ["Squeex keeps making it worse", "TikTok", "squeexcl", "247K", "36.2K", "50"],
  ["Hanner's awkward answer", "YT Shorts", "squeexcl", "247K", "36.2K", "50"],
  ["Naughty or Nice reveal", "TikTok", "SqueexToday", "247K", "36.2K", "50"],
  ["Personal comedy confession", "YT Shorts", "SqueexTV", "247K", "36.2K", "50"],
];

const rankings = [
  ["1", "Squeex keeps making it worse", "TikTok", "Top clip by views", "247K views"],
  ["2", "Hanner's awkward answer", "YT Shorts", "Top engagement", "18% engagement"],
  ["3", "Naughty or Nice reveal", "TikTok", "Fastest early performer", "24.7K views/hr"],
  ["4", "Personal comedy confession", "YT Shorts", "Best repeatable format", "Comedy challenge"],
];

function SectionHeading({
  title,
  description,
  editable = false,
}: {
  title: string;
  description: string;
  editable?: boolean;
}) {
  return (
    <div className="mb-4 flex items-start gap-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{description}</p>
      </div>
      {editable ? (
        <Button variant="ghost" size="sm" className="ml-auto">
          <Pencil data-icon="inline-start" /> Edit
        </Button>
      ) : null}
    </div>
  );
}

export default async function ResultsPage({ params }: PageProps<"/reports/[reportId]/results">) {
  const { reportId } = await params;

  return (
    <main className="space-y-10 pb-10">
      <header className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Report {reportId}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Naughty or Nice</h1>
        </div>
        <div className="flex gap-2 sm:ml-auto">
          <Badge variant="secondary" className="h-8 px-3">Complete</Badge>
          <Button variant="outline"><Download data-icon="inline-start" />Export</Button>
          <Link href="/dashboard" className={buttonVariants()}>
            Done
          </Link>
        </div>
      </header>

      <section aria-labelledby="stream-overview">
        <SectionHeading
          title="Stream Overview"
          description="The identifying information for this stream and the source data used in the report."
        />
        <Card>
          <CardContent className="grid gap-x-8 gap-y-5 pt-1 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Title", "Naughty or Nice w/ Hanner (Minecraft and PEAK Winter Update)"],
              ["Channel", "Squeex"],
              ["Platform", "YouTube"],
              ["Published", "December 30, 2025"],
              ["Duration", "5:47:29"],
              ["Category", "Gaming"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
                <p className="mt-1 text-sm font-medium">{value}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Card size="sm"><CardHeader><CardTitle>Detected Stream Function</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">A collaborative, personality-led comedy session with gameplay as structure.</CardContent></Card>
          <Card size="sm"><CardHeader><CardTitle>Chat Message Volume</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">High participation around prompts, jokes, reveals, and chemistry.</CardContent></Card>
          <Card size="sm"><CardHeader><CardTitle>Major Chat Spikes</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">Prompts, answer reveals, gameplay transitions, and surprise reactions.</CardContent></Card>
        </div>
      </section>

      <section aria-labelledby="moment-map">
        <SectionHeading
          title="Moment Map"
          description="Major segments and turning points within the stream, with the reason each moment mattered."
        />
        <Card className="py-0"><CardContent className="px-0">
          <Table>
            <TableHeader><TableRow><TableHead>Timestamp</TableHead><TableHead>Moment</TableHead><TableHead>Why it mattered</TableHead></TableRow></TableHeader>
            <TableBody>{moments.map(([time, moment, reason]) => <TableRow key={time}><TableCell className="font-mono text-xs">{time}</TableCell><TableCell>{moment}</TableCell><TableCell className="text-muted-foreground">{reason}</TableCell></TableRow>)}</TableBody>
          </Table>
        </CardContent></Card>
      </section>

      <section aria-labelledby="clip-inventory">
        <SectionHeading
          title="Clip Inventory"
          description="Short-form clips connected to the original stream, including their platform, publisher, and performance."
        />
        <Card className="py-0"><CardContent className="px-0">
          <Table>
            <TableHeader><TableRow><TableHead>Clip</TableHead><TableHead>Platform</TableHead><TableHead>Posted by</TableHead><TableHead>Views</TableHead><TableHead>Likes</TableHead><TableHead>Comments</TableHead></TableRow></TableHeader>
            <TableBody>{clips.map((row) => <TableRow key={row[0]}>{row.map((cell, index) => <TableCell className={index > 2 ? "tabular-nums" : undefined} key={`${row[0]}-${index}`}>{cell}</TableCell>)}</TableRow>)}</TableBody>
          </Table>
        </CardContent></Card>
      </section>

      <section aria-labelledby="performance-ranking">
        <SectionHeading
          title="Performance Ranking"
          description="The strongest results from the stream, ranked by the signal each clip performed best on."
        />
        <Card className="py-0"><CardContent className="px-0">
          <Table>
            <TableHeader><TableRow><TableHead>Rank</TableHead><TableHead>Clip</TableHead><TableHead>Platform</TableHead><TableHead>Ranking category</TableHead><TableHead>Key metric</TableHead></TableRow></TableHeader>
            <TableBody>{rankings.map((row) => <TableRow key={row[0]}>{row.map((cell, index) => <TableCell className={index === 0 ? "font-semibold" : undefined} key={`${row[0]}-${index}`}>{cell}</TableCell>)}</TableRow>)}</TableBody>
          </Table>
        </CardContent></Card>
      </section>

      <section aria-labelledby="interpretation">
        <SectionHeading
          title="Interpretation"
          description="A synthesis of the report evidence into a concise view of why the stream performed as it did."
          editable
        />
        <Card className="border-primary/20 bg-primary/[0.03]">
          <CardContent className="space-y-3 leading-7 text-foreground/85">
            <p>This stream performed strongest as a personality-driven comedy session built around collaboration, casual gameplay, and a simple recurring challenge. The “Naughty or Nice” format gave the stream an easy structure while leaving room for unpredictable personal moments and reactions between Squeex and Hanner.</p>
            <p>The strongest short-form opportunity comes from moments where the challenge creates a clear setup, then one creator gives a revealing or ridiculous answer that produces an immediate reaction.</p>
          </CardContent>
        </Card>
      </section>

      <section aria-labelledby="recommendations">
        <SectionHeading
          title="Next-stream Recommendations"
          description="Practical actions derived from the stream overview, moments, clips, and performance signals."
          editable
        />
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="size-5 text-primary" />Core recommendations</CardTitle></CardHeader>
          <CardContent>
            <ul className="list-disc space-y-3 pl-5 text-sm leading-6">
              <li><strong>Repeat the personality-driven challenge format.</strong> Keep the recurring premise while leaving room for personal stories, jokes, and unpredictable reactions.</li>
              <li><strong>Build future segments around clear clip setups.</strong> Use a setup, answer, and reaction so the best moments naturally become short-form clips.</li>
              <li><strong>Keep collaboration central.</strong> The strongest moments came from the chemistry between the creators rather than gameplay alone.</li>
              <li><strong>Clip the funniest confession or reaction moments first.</strong> Prioritize surprising answers and immediate reactions for TikTok and YouTube Shorts.</li>
              <li><strong>Use gameplay as structure, not the entire appeal.</strong> Familiar games should give the stream movement without crowding out conversation.</li>
            </ul>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
