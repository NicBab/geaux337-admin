"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Inbox } from "lucide-react";
import { cn } from "@/lib/class-names";
export type TableColumn<T> = {
  id: string;
  title: string;
  render: (row: T) => ReactNode;
  className?: string;
};
export function DataTable<T extends { id: string }>({
  rows,
  columns,
  href,
  empty = "No matching records",
  label = "Records",
}: {
  rows: T[];
  columns: TableColumn<T>[];
  href?: (row: T) => string;
  empty?: string;
  label?: string;
}) {
  const router = useRouter();
  if (!rows.length)
    return (
      <div className="flex min-h-52 flex-col items-center justify-center gap-2 p-6 text-center">
        <Inbox className="size-8 text-muted-foreground" />
        <p className="text-sm font-medium">{empty}</p>
      </div>
    );
  return (
    <div className="relative overflow-x-auto">
      <table
        aria-label={label}
        className="w-full min-w-[680px] border-collapse text-left text-[13px]"
      >
        <thead className="border-y border-border bg-muted/40 text-[11px] text-muted-foreground">
          <tr>
            {columns.map((c) => (
              <th
                key={c.id}
                scope="col"
                className={cn("px-4 py-3 font-medium", c.className)}
              >
                {c.title}
              </th>
            ))}
            {href && (
              <th scope="col" className="px-4">
                <span className="sr-only">Open record</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr
              key={row.id}
              onClick={href ? () => router.push(href(row)) : undefined}
              className={cn(
                "transition-colors",
                href && "cursor-pointer hover:bg-muted/50",
              )}
            >
              {columns.map((c, i) => (
                <td key={c.id} className={cn("px-4 py-3.5", c.className)}>
                  {i === 0 && href ? (
                    <Link
                      href={href(row)}
                      onClick={(e) => e.stopPropagation()}
                      className="block font-medium hover:text-brand"
                    >
                      {c.render(row)}
                    </Link>
                  ) : (
                    c.render(row)
                  )}
                </td>
              ))}
              {href && (
                <td className="w-12 px-4">
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 text-muted-foreground"
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
