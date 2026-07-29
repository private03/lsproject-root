"use client";

import { useState } from "react";
import { Eye, Pencil, Plus, Trash2 } from "lucide-react";

import { ActionMenu } from "@/components/ActionMenu";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { EditableField } from "@/components/EditableField";
import { OptionSelect } from "@/components/OptionSelect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type TestReport = {
  id: number;
  name: string;
  status: string;
  clips: number;
  modified: string;
};

const testReports: TestReport[] = [
  { id: 1, name: "Creator Summary", status: "Completed", clips: 12, modified: "Today" },
  { id: 2, name: "Stream Analysis", status: "Processing", clips: 8, modified: "Yesterday" },
  { id: 3, name: "Weekly Highlights", status: "Needs Review", clips: 24, modified: "Jul 15" },
];

const sortOptions = [
  { value: "modified", label: "Modified" },
  { value: "created", label: "Created" },
  { value: "name", label: "Name" },
];

const filterOptions = [
  { value: "all", label: "All" },
  { value: "completed", label: "Completed" },
  { value: "processing", label: "Processing" },
  { value: "failed", label: "Failed" },
  { value: "review", label: "Needs Review" },
];

export default function TestPage() {
  // State makes the select and action-menu tests interactive.
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [filterBy, setFilterBy] = useState<string | null>("all");
  const [lastAction, setLastAction] = useState("No table action selected yet.");
  const [reportTitle, setReportTitle] = useState("Naughty or Nice Stream Report");
  const [interpretation, setInterpretation] = useState(
    "The stream performed strongest as a personality-driven comedy session. The recurring challenge gave the stream a clear structure while leaving room for spontaneous jokes and audience reactions."
  );

  const columns: DataTableColumn<TestReport>[] = [
    { id: "name", header: "Report Name", cell: (report) => report.name },
    { id: "status", header: "Status", cell: (report) => report.status },
    { id: "clips", header: "Clips", cell: (report) => report.clips },
    { id: "modified", header: "Last Modified", cell: (report) => report.modified },
    {
      id: "actions",
      header: "Actions",
      headerClassName: "w-20 text-right",
      cellClassName: "text-right",
      cell: (report) => (
        <ActionMenu
          ariaLabel={`Actions for ${report.name}`}
          menuLabel="Report actions"
          actions={[
            {
              id: "view",
              label: "View",
              icon: <Eye />,
              onSelect: () => setLastAction(`View: ${report.name}`),
            },
            {
              id: "edit",
              label: "Edit",
              icon: <Pencil />,
              onSelect: () => setLastAction(`Edit: ${report.name}`),
            },
            {
              id: "delete",
              label: "Delete",
              icon: <Trash2 />,
              destructive: true,
              separatorBefore: true,
              onSelect: () => setLastAction(`Delete: ${report.name}`),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-2xl font-semibold">Reusable components</h1>
        <p className="mt-2 text-muted-foreground">
          This route is for development and visual quality control only.
        </p>
      </div>

      <section aria-labelledby="field-test-heading">
        <h2 id="field-test-heading" className="text-lg font-semibold">
          Label and input
        </h2>
        <div className="mt-4 grid max-w-lg grid-cols-[7rem_minmax(0,1fr)] items-center gap-4">
          <Label htmlFor="test-report-name">Report Name</Label>
          <Input id="test-report-name" placeholder="Enter report name" />
        </div>
      </section>

      <section aria-labelledby="button-test-heading">
        <h2 id="button-test-heading" className="text-lg font-semibold">
          Button variants
        </h2>
        <div className="mt-4 flex flex-wrap items-end gap-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Text only</p>
            <Button variant="outline">New Report</Button>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Icon and text</p>
            <Button variant="outline">
              <Plus data-icon="inline-start" />
              New Report
            </Button>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Icon only</p>
            <Button variant="outline" size="icon" aria-label="Create new report">
              <Plus />
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="select-test-heading">
        <h2 id="select-test-heading" className="text-lg font-semibold">
          Sort and filter selects
        </h2>
        <div className="mt-4 flex flex-wrap gap-4">
          <OptionSelect
            label="Sort By:"
            options={sortOptions}
            value={sortBy}
            onValueChange={setSortBy}
          />
          <OptionSelect
            label="Filter By:"
            options={filterOptions}
            value={filterBy}
            onValueChange={setFilterBy}
          />
        </div>
      </section>

      <section aria-labelledby="editable-test-heading">
        <h2 id="editable-test-heading" className="text-lg font-semibold">
          Locked and editable fields
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Use Edit Here, then test Save, Cancel, Escape, or Command/Ctrl + Enter.
        </p>

        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <EditableField
            label="Report title"
            value={reportTitle}
            onSave={setReportTitle}
            placeholder="Enter a report title"
            required
          />
          <EditableField
            label="Interpretation"
            value={interpretation}
            onSave={setInterpretation}
            mode="textarea"
            placeholder="Enter your interpretation"
            rows={7}
          />

        </div>
      </section>

      <section aria-labelledby="table-test-heading">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="table-test-heading" className="text-lg font-semibold">
              Data table and action menu
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{lastAction}</p>
          </div>
        </div>
        <DataTable
          className="mt-4"
          columns={columns}
          data={testReports}
          getRowKey={(report) => report.id}
          caption="Example report information for component testing."
        />
      </section>
    </div>
  );
}
