import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { flags } from "@/content/flags";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { formatDate, isoDate } from "@/lib/format";
import { postReadingTime } from "@/lib/posts";
import { enabledPosts, getPost } from "@/lib/routes";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { whatsappShareUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { Label } from "@/components/ui/Label";
import { Media } from "@/components/ui/Media";
import { RevealImage } from "@/components/motion/RevealImage";
import { RevealText } from "@/components/motion/RevealText";
import { ClosingScene } from "@/components/layout/ClosingScene";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { PostBody } from "@/components/sections/PostBody";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return enabledPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
    type: "article",
    publishedTime: isoDate(String(post.date)),
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = flags.journal ? getPost(slug) : undefined;
  if (!post) notFound();

  const index = enabledPosts.indexOf(post);
  const next = enabledPosts[(index + 1) % enabledPosts.length];
  const url = absoluteUrl(`/journal/${post.slug}`);
  const share = [
    { label: "WhatsApp", icon: "whatsapp" as const, href: whatsappShareUrl(`${post.title} ${url}`) },
    { label: "LinkedIn", icon: "linkedin" as const, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "X", icon: "x" as const, href: `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Notes", path: "/journal" },
            { name: post.title, path: `/journal/${post.slug}` },
          ]),
        ]}
      />
      <ScrollProgress />
      <article aria-labelledby="post-title">
        <header data-hero className="pb-12 pt-[calc(var(--header-h)+4rem)] md:pb-16 lg:pt-[calc(var(--header-h)+6rem)]">
          <Container>
            <Label className="mb-8">
              <TransitionLink href="/journal" className="hover:text-accent">
                DIRECTOR&apos;S NOTES
              </TransitionLink>
            </Label>
            <RevealText as="h1" id="post-title" trigger="intro" className="max-w-[20ch] font-display text-display-l">
              {post.title}
            </RevealText>
            <p className="label-mono mt-10 flex flex-wrap gap-x-6 gap-y-2 text-muted">
              <time dateTime={isoDate(String(post.date))}>{formatDate(String(post.date))}</time>
              <span>{postReadingTime(post)} min read</span>
            </p>
          </Container>
        </header>

        <Container>
          <RevealImage trigger="intro" delay={0.2} className="aspect-[16/9] w-full">
            <Media image={post.cover} fill priority sizes="(min-width: 1600px) 1504px, 100vw" />
          </RevealImage>
        </Container>

        <div className="py-16 md:py-24">
          <Container>
            <PostBody blocks={post.blocks} />

            <aside aria-label="Share this note" className="mx-auto mt-16 flex max-w-[68ch] flex-wrap items-center gap-3 border-t border-line pt-8">
              <p className="label-mono mr-3 text-muted">Share</p>
              {share.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-line px-4 text-small font-medium transition-colors hover:border-fg"
                >
                  <Icon name={item.icon} size={16} />
                  {item.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
              <CopyButton text={url} label="Copy link" what="link to this note" />
            </aside>
          </Container>
        </div>
      </article>

      {next && next.slug !== post.slug ? (
        <section aria-label="Next note" className="border-t border-line">
          <TransitionLink href={`/journal/${next.slug}`} data-cursor="Read" className="group block py-20 md:py-28">
            <Container>
              <Label as="span" className="mb-6 block">
                NEXT NOTE
              </Label>
              <span className="flex items-end justify-between gap-6">
                <span className="block max-w-[20ch] font-display text-h2 transition-transform duration-500 ease-expo lg:group-hover:translate-x-4">
                  {next.title}
                </span>
                <Icon name="arrow-right" size={28} className="shrink-0 transition-colors group-hover:text-accent" />
              </span>
            </Container>
          </TransitionLink>
        </section>
      ) : null}

      <ClosingScene />
    </>
  );
}
