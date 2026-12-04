import { cn } from "@/lib/utils";

export function SpecTable({
  table,
  className,
}: {
  table: { caption: string; head: string[]; rows: string[][] };
  className?: string;
}) {
  return (
    <div className={cn("overflow-x-auto rounded-[1.75rem] bg-kraft-wash/60 p-2", className)} tabIndex={0} role="region" aria-label={table.caption}>
      <table className="w-full min-w-[40rem] border-separate border-spacing-y-1.5 text-left">
        <caption className="sr-only">{table.caption}</caption>
        <thead>
          <tr>
            {table.head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 text-sm font-semibold text-ink-soft">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]} className="group">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="semi-condensed rounded-l-2xl bg-paper px-5 py-4 text-lg font-bold text-ink transition-colors group-hover:bg-leaf-wash">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className={cn("tabular bg-paper px-5 py-4 text-ink transition-colors group-hover:bg-leaf-wash", i === row.length - 1 && "rounded-r-2xl")}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
