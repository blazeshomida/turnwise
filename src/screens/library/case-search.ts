/** A case stands alone; ?set= or ?repertoire= says where it was opened from. */
export interface CaseSearch {
  set?: string | undefined;
  repertoire?: string | undefined;
}

function text(value: unknown) {
  return typeof value === "string" && value !== "" ? value : undefined;
}

export function validateCaseSearch(search: Record<string, unknown>): CaseSearch {
  return { set: text(search["set"]), repertoire: text(search["repertoire"]) };
}
