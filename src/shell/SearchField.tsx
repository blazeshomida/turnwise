import { Search } from "lucide-react";

interface SearchFieldProps {
  /** Placeholder text that says what can be searched for. */
  placeholder: string;
  label: string;
}

/**
 * An iOS search field: a rounded field with the Search icon that fills its
 * container, at the top of a list or the search page. Its text is 17px, the
 * iOS body size, which also keeps Safari from zooming in on focus (it zooms on
 * any field under 16px), and the whole 44px row focuses the field. It is a
 * placeholder until search is built.
 */
export function SearchField({ placeholder, label }: SearchFieldProps) {
  return (
    <label className="flex h-11 w-full min-w-0 cursor-text items-center gap-2 rounded-full bg-foreground/6 px-3.5 text-muted-foreground focus-within:outline-2 focus-within:outline-ring">
      <Search aria-hidden="true" className="size-5 flex-none" />
      <span className="sr-only">{label}</span>
      <input
        type="search"
        enterKeyHint="search"
        placeholder={placeholder}
        className="h-full w-full min-w-0 flex-1 appearance-none bg-transparent text-[17px] leading-none text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
      />
    </label>
  );
}
