import { getImageProps } from "next/image";
import { media } from "@/content/media";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Parallax } from "@/components/motion/Parallax";
import { RevealText } from "@/components/motion/RevealText";

function sources() {
  const desktop = media[site.closingScene.desktop.key];
  const mobile = media[site.closingScene.mobile.key];
  const shared = { alt: "", sizes: "100vw", quality: 75 as const };
  const d = getImageProps({
    ...shared,
    src: desktop.src,
    width: desktop.width,
    height: desktop.height,
    unoptimized: desktop.src.startsWith("/placeholders/"),
  }).props;
  const m = getImageProps({
    ...shared,
    src: mobile.src,
    width: mobile.width,
    height: mobile.height,
    unoptimized: mobile.src.startsWith("/placeholders/"),
  }).props;
  return { desktop: d.srcSet ?? d.src, mobile: m.srcSet ?? m.src, img: m };
}

/**
 * The shared section before the footer: a full-bleed, art-directed image under a
 * scrim, one headline and WhatsApp as the primary action.
 */
export function ClosingScene() {
  const { desktop, mobile, img } = sources();
  return (
    <section
      aria-labelledby="closing-scene-title"
      data-surface="image"
      className="relative isolate flex min-h-[88svh] items-end overflow-hidden text-on-image lg:min-h-[80svh]"
    >
      <Parallax amount={0} scaleFrom={1.1} className="absolute inset-0 -z-10">
        <picture>
          <source media="(min-width: 48rem)" srcSet={desktop} sizes="100vw" />
          <source srcSet={mobile} sizes="100vw" />
          <img
            src={img.src}
            alt=""
            width={img.width}
            height={img.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
      </Parallax>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-scrim via-scrim to-scrim/20" />

      <div className="container-site w-full py-20 md:py-28">
        <Label className="mb-8 text-on-image-muted">FIN / NEXT SCENE</Label>
        <RevealText as="h2" id="closing-scene-title" className="max-w-[16ch] font-display text-display-l">
          {site.closingCtaHeadline}
        </RevealText>
        <p className="mt-6 max-w-[48ch] text-lead text-on-image-muted">
          I read every message myself and reply {site.responseTime}.
        </p>
        <div className="mt-10 flex flex-col gap-3 md:flex-row">
          <Button href={whatsappUrl()} external variant="on-image-solid" icon="whatsapp" iconPosition="start">
            Chat on WhatsApp
          </Button>
          <Button href="/contact" variant="on-image" icon="arrow-right">
            Send a message
          </Button>
        </div>
      </div>
    </section>
  );
}
