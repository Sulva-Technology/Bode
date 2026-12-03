import { story } from "@/content/story";
import { isPh } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { PinnedTimeline } from "@/components/motion/PinnedTimeline";
import { RevealText } from "@/components/motion/RevealText";

/** SCENE 05 / The journey: a pinned horizontal timeline on desktop, a swipe rail below 1024px. */
export function Journey() {
  const { milestones } = story;
  if (!milestones.length) return null;
  return (
    <section aria-labelledby="journey-title" className="border-t border-line py-20 md:py-28 lg:py-0">
      <PinnedTimeline
        label="Milestones"
        ticks={milestones.map((m) => String(m.year))}
        header={
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Label className="mb-6">SCENE 05 / The journey</Label>
              <RevealText as="h2" id="journey-title" className="font-display text-display-l">
                The journey
              </RevealText>
            </div>
            <p className="label-mono text-muted">{milestones.length} milestones</p>
          </div>
        }
      >
        {milestones.map((milestone, i) => (
          <li
            key={i}
            className="flex w-[78vw] shrink-0 snap-start flex-col border-l border-line pl-4 md:w-[46vw] md:pl-6 lg:w-[30vw] lg:max-w-[32rem]"
          >
            <p className={cn("font-display leading-none", isPh(milestone.year) ? "text-h3" : "text-[clamp(2.5rem,5vw,4.5rem)]")}>
              {String(milestone.year)}
            </p>
            <div className="relative mt-6 aspect-[3/2] w-full overflow-hidden">
              <Media image={milestone.image} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 78vw" />
            </div>
            <h3 className="mt-6 font-display text-h3">{milestone.title}</h3>
            <p className="mt-3 text-muted">{milestone.line}</p>
          </li>
        ))}
      </PinnedTimeline>
    </section>
  );
}
