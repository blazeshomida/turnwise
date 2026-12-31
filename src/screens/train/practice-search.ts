/**
 * What a cross-link carries into Practice setup (?set, ?cases, ?repertoire),
 * so the same link reproduces the setup.
 */
export interface PracticeSearch {
  set?: string | undefined;
  cases?: string | undefined;
  repertoire?: string | undefined;
}

function text(value: unknown) {
  return typeof value === "string" && value !== "" ? value : undefined;
}

export function validatePracticeSearch(search: Record<string, unknown>): PracticeSearch {
  return {
    set: text(search["set"]),
    cases: text(search["cases"]),
    repertoire: text(search["repertoire"]),
  };
}

/** Plain words for the carried selection, or undefined when nothing was carried in. */
export function describePracticeSearch({ set, cases, repertoire }: PracticeSearch) {
  const parts = [
    set ? `set ${set}` : undefined,
    cases ? `cases ${cases}` : undefined,
    repertoire ? `repertoire ${repertoire}` : undefined,
  ].filter((part) => part !== undefined);
  return parts.length > 0 ? parts.join(", ") : undefined;
}
