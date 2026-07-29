import type { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

// T represents one row of data. For example, T could be Report or VideoClip.
export type DataTableColumn<T> = {
  // id must be unique within this table. It is not displayed to the user.
  id: string;
  // header is the visible title at the top of the column.
  header: ReactNode;
  // cell decides what this column displays for each row.
  cell: (row: T) => ReactNode;
  // These optional classes can adjust alignment, width, color, or spacing.
  headerClassName?: string;
  cellClassName?: string;
};

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  data: T[];
  // React uses this value to identify each row when the data changes.
  getRowKey: (row: T, index: number) => string | number;
  // A caption describes the table for users and assistive technology.
  caption?: ReactNode;
  emptyMessage?: ReactNode;
  className?: string;
};

export function DataTable<T>({
  columns,
  data,
  getRowKey,
  caption,
  emptyMessage = "No information to display.",
  className,
}: DataTableProps<T>) {
  return (
    // The border and rounded corners belong to the reusable table container.
    <div className={cn("overflow-hidden rounded-lg border", className)}>
      {/* shadcn's Table automatically scrolls horizontally on narrow screens. */}
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}

        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.id} className={column.headerClassName}>
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <TableRow key={getRowKey(row, rowIndex)}>
                {columns.map((column) => (
                  <TableCell key={column.id} className={column.cellClassName}>
                    {column.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            // colSpan stretches the empty message across every column.
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-muted-foreground"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
