import type { CompareRow, Tier } from "@/content/types";
import { Icon } from "../ui/Icon";

interface CompareTableProps {
  tiers: Tier[];
  rows: CompareRow[];
}

function Cell({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <span className="font-display text-h3 font-extrabold">{v}</span>;
  return v ? (
    <Icon name="check" size={22} className="inline-block text-lime" aria-label="Included" />
  ) : (
    <span className="text-mute" aria-label="Not included" role="img">
      —
    </span>
  );
}

/** Compare table (§3.12). Real <table> ≥768px; stacked definition lists on mobile (no horizontal scroll). */
export function CompareTable({ tiers, rows }: CompareTableProps) {
  return (
    <>
      <table data-compare-table="" className="hidden w-full border-collapse text-left md:table">
        <caption className="sr-only">Ticket comparison</caption>
        <thead>
          <tr className="border-b border-line">
            <td className="py-4" />
            {tiers.map((t) => (
              <th key={t.id} scope="col" className={`py-4 text-center font-display text-h3 font-extrabold uppercase ${t.featured ? "text-lime" : ""}`}>
                {t.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-line transition-colors duration-200 hover:bg-surface">
              <th scope="row" className="py-4 pr-4 text-body font-medium text-bone">
                {r.label}
              </th>
              {tiers.map((t) => (
                <td key={t.id} className="py-4 text-center">
                  <Cell v={r.values[t.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-col gap-10 md:hidden" data-compare-list="">
        {tiers.map((t) => (
          <div key={t.id}>
            <h3 className={`mb-3 font-display text-h3 font-extrabold uppercase ${t.featured ? "text-lime" : ""}`}>{t.name}</h3>
            <dl className="border-t border-line">
              {rows.map((r) => (
                <div key={r.label} className="flex items-center justify-between gap-4 border-b border-line py-3">
                  <dt className="text-small text-bone">{r.label}</dt>
                  <dd>
                    <Cell v={r.values[t.id]} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}
