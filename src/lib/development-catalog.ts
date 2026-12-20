import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
export type DevelopmentCatalog<T> = {
  records: T[];
  preview: boolean;
  unavailable: boolean;
};
export async function readDevelopmentCatalog<T>(
  file: string,
  isRecord: (record: unknown) => record is T,
): Promise<DevelopmentCatalog<T>> {
  if (process.env.NODE_ENV !== "development")
    return { records: [], preview: false, unavailable: true };
  try {
    const input: unknown = JSON.parse(
      await readFile(path.join(process.cwd(), "dev", "fixtures", file), "utf8"),
    );
    if (!Array.isArray(input) || !input.every(isRecord))
      throw new Error("Invalid development catalog");
    return { records: input, preview: true, unavailable: false };
  } catch {
    return { records: [], preview: true, unavailable: true };
  }
}
