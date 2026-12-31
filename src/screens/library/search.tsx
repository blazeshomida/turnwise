import { BackLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { SearchField } from "@/shell/SearchField";

const scopes = ["All", "Cases", "Algorithms", "Sets", "Repertoires"] as const;

/**
 * /library/search: the round Search button, on every screen but the timer, opens a search of the catalog (cases, algorithms, sets and
 * repertoires). Solves are searched inside a session's History instead.
 */
export function CatalogSearchScreen() {
  return (
    <Screen title="Search" back={<BackLink to="/library" label="Library" />}>
      <div className="grid gap-3 pt-3">
        <SearchField label="Search the catalog" placeholder="Cases, algorithms, sets" />
        <fieldset className="flex flex-wrap gap-2">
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
        purpose="Search the catalog: cases, algorithms, sets and your repertoires, with recent searches before typing and results as you type. Solves are searched from a session's History."
        actions={["Search by case name or notation", "Change the scope", "Open a result"]}
      />
    </Screen>
  );
}
