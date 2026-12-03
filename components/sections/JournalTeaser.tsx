import { enabledPosts } from "@/lib/routes";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { RevealText } from "@/components/motion/RevealText";
import { PostRows } from "./PostRows";

/** SCENE 08 / From the journal: the latest three notes. Hidden when the journal flag is off. */
export function JournalTeaser() {
  const latest = [...enabledPosts].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 3);
  if (!latest.length) return null;
  return (
    <Section label="SCENE 08 / Director's notes" labelledBy="journal-teaser-title" rule>
      <RevealText as="h2" id="journal-teaser-title" className="mb-12 font-display text-h2 md:mb-16">
        From the journal
      </RevealText>
      <PostRows posts={latest} />
      <div className="mt-12 flex justify-end">
        <Button href="/journal" variant="text" icon="arrow-right">
          All notes
        </Button>
      </div>
    </Section>
  );
}
