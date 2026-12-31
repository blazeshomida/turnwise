/** Placeholder sticker colours: a solved top face, white on top. */
const topFace = Array.from({ length: 9 }, (_, index) => index);

const cardClass =
  "flex aspect-[5/4] flex-col justify-between rounded-[18px] bg-foreground/5 p-3 text-start";

/** The compact puzzle preview shows the top face only, not a net. */
export function TopFacePreview() {
  return (
    <span className={cardClass}>
      <span className="text-xs font-medium text-muted-foreground">Preview</span>
      <span className="mx-auto grid size-20 grid-cols-3 gap-1" aria-hidden="true">
        {topFace.map((sticker) => (
          <span key={sticker} className="rounded-[4px] border border-border bg-white" />
        ))}
      </span>
    </span>
  );
}

const averages = ["ao5", "ao12", "ao100", "mean"] as const;

/** Averages card: ao5, ao12, ao100 and mean, empty until solves are saved. */
export function AveragesCard() {
  return (
    <span className={cardClass}>
      <span className="text-xs font-medium text-muted-foreground">Averages</span>
      <span className="grid grid-cols-2 gap-x-3 gap-y-1.5">
        {averages.map((average) => (
          <span key={average} className="flex flex-col">
            <span className="text-[11px] text-muted-foreground">{average}</span>
            <span className="font-mono text-sm tabular-nums">–</span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** A widget slot that isn't built yet. */
export function PlaceholderWidget({ title }: { title: string }) {
  return (
    <span className={cardClass}>
      <span className="text-xs font-medium text-muted-foreground">{title}</span>
      <span className="text-xs text-muted-foreground">Coming later</span>
    </span>
  );
}
