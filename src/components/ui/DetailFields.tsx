import type { ReactNode } from "react";
export function DetailFields({
  fields,
}: {
  fields: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
      {fields.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
          <dd className="mt-1 break-words text-sm font-medium">
            {value ?? "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
