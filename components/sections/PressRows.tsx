import type { PressItem } from "@/content/types";
import { externalHref, formatShortDate } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";

/** Hairline-separated rows: outlet, headline, date and an arrow linking out. */
export function PressRows({ items, headingLevel = "h3" }: { items: PressItem[]; headingLevel?: "h3" | "h4" }) {
  const Heading = headingLevel;
  return (
    <ul className="border-t border-line">
      {items.map((item, i) => {
        const href = externalHref(item.url);
        const body = (
          <>
            <span className="label-mono text-muted md:col-span-2">{item.outlet}</span>
            <Heading className="font-display text-h3 transition-transform duration-500 ease-expo md:col-span-5 lg:group-hover:translate-x-4">
              {item.headline}
            </Heading>
            <span className="label-mono text-muted md:col-span-1">
              <time dateTime={item.date}>{formatShortDate(String(item.date))}</time>
            </span>
            <Icon
              name="arrow-up-right"
              size={22}
              className="hidden justify-self-end transition-colors duration-300 group-hover:text-accent md:block"
            />
          </>
        );
        const classes =
          "group grid grid-cols-1 gap-3 border-b border-line py-6 md:grid-cols-[repeat(8,minmax(0,1fr))_auto] md:items-baseline md:gap-6 md:py-8";
        return (
          <li key={i}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
                {body}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <div className={classes}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
