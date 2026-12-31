import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { SearchField } from "@/shell/SearchField";

const scopes = ["All", "Library", "Solves"] as const;

/** /search: the Search tab's landing page, with the field at the top and its scopes. */
export function SearchScreen() {
  return (
    <Screen title="Search">
      <div className="grid gap-3 pt-3">
        <SearchField label="Search Turnwise" placeholder="Cases, algorithms and solves" />
        <fieldset className="flex gap-2">
          <legend className="sr-only">Search scope</legend>
          {scopes.map((scope, index) => (
            <span
              key={scope}
              className={
                index === 0
                  ? "rounded-full bg-foreground px-3 py-1 text-sm text-background"
                  : "rounded-full bg-foreground/6 px-3 py-1 text-sm"
              }
            >
              {scope}
            </span>
          ))}
        </fieldset>
      </div>
      <Placeholder
        purpose="One search across the app: cases and algorithms in Library, and solves in every session, with recent searches before typing and results as you type."
        actions={["Search by name, notation or time", "Change the scope", "Open a result"]}
      />
    </Screen>
  );
}
