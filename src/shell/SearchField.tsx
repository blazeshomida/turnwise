import { Search } from "lucide-react";

interface SearchFieldProps {
  /** Placeholder text that says what can be searched for. */
  placeholder: string;
  label: string;
}

/**
 * An iOS search field: a rounded field with the Search icon, at the top of a
 * list or the search page. It is a placeholder until search is built.
 */
export function SearchField({ placeholder, label }: SearchFieldProps) {
  return (
    <label className="flex h-10 items-center gap-2 rounded-full bg-foreground/6 px-3 text-muted-foreground focus-within:outline-2 focus-within:outline-ring">
      <Search aria-hidden="true" className="size-4.5 flex-none" />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
      />
    </label>
  );
}
