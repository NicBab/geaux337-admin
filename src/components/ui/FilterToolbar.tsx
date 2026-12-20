"use client";
import type { ReactNode } from "react";
import { Search, X } from "lucide-react";
import { Input } from "./Input";
import { Button } from "./Button";
export function FilterToolbar({
  search,
  onSearch,
  placeholder,
  children,
  onClear,
}: {
  search: string;
  onSearch: (value: string) => void;
  placeholder: string;
  children?: ReactNode;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <div className="relative min-w-0 flex-1 basis-56">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          aria-label={placeholder}
          placeholder={placeholder}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="h-10 rounded-xl pl-9"
        />
      </div>
      {children}
      <Button variant="ghost" onClick={onClear}>
        <X className="size-4" />
        Clear
      </Button>
    </div>
  );
}
