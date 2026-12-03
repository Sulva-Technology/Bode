/**
 * Every image on the site is referenced by key from this file.
 *
 * To swap in a real photo: put the file in /public/images and change one line, e.g.
 *   heroPortrait: { src: "/images/hero-portrait.jpg", width: 1600, height: 2000, ... }
 * Keep width/height equal to the real file's pixel size (or its ratio).
 *
 * `ratio`, `minSize` and `usedOn` describe the photo brief; generate-placeholders.mjs
 * reads them to draw the placeholder SVGs.
 */
export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  ratio: string;
  minSize: string;
  usedOn: string;
}

export const media = {
  heroPortrait: { src: "/placeholders/heroPortrait.svg", width: 1600, height: 2000, ratio: "4:5", minSize: "1600×2000", usedOn: "Home hero, OG image" },
  aboutPortrait: { src: "/placeholders/aboutPortrait.svg", width: 1500, height: 2000, ratio: "3:4", minSize: "1500×2000", usedOn: "About hero" },

  statementPill1: { src: "/placeholders/statementPill1.svg", width: 600, height: 400, ratio: "3:2", minSize: "600×400", usedOn: "Home statement" },
  statementPill2: { src: "/placeholders/statementPill2.svg", width: 600, height: 400, ratio: "3:2", minSize: "600×400", usedOn: "Home statement" },
  statementPill3: { src: "/placeholders/statementPill3.svg", width: 600, height: 400, ratio: "3:2", minSize: "600×400", usedOn: "Home statement" },

  chapter1: { src: "/placeholders/chapter1.svg", width: 1200, height: 1500, ratio: "4:5", minSize: "1200×1500", usedOn: "About chapter I" },
  chapter2: { src: "/placeholders/chapter2.svg", width: 1200, height: 1500, ratio: "4:5", minSize: "1200×1500", usedOn: "About chapter II" },
  chapter3: { src: "/placeholders/chapter3.svg", width: 1200, height: 1500, ratio: "4:5", minSize: "1200×1500", usedOn: "About chapter III" },
  chapter4: { src: "/placeholders/chapter4.svg", width: 1200, height: 1500, ratio: "4:5", minSize: "1200×1500", usedOn: "About chapter IV" },

  candid01: { src: "/placeholders/candid01.svg", width: 1280, height: 1600, ratio: "4:5", minSize: "1600 long edge", usedOn: "About gallery" },
  candid02: { src: "/placeholders/candid02.svg", width: 1600, height: 1067, ratio: "3:2", minSize: "1600 long edge", usedOn: "About gallery" },
  candid03: { src: "/placeholders/candid03.svg", width: 1600, height: 1067, ratio: "3:2", minSize: "1600 long edge", usedOn: "About gallery" },
  candid04: { src: "/placeholders/candid04.svg", width: 1280, height: 1600, ratio: "4:5", minSize: "1600 long edge", usedOn: "About gallery" },
  candid05: { src: "/placeholders/candid05.svg", width: 1280, height: 1600, ratio: "4:5", minSize: "1600 long edge", usedOn: "About gallery" },
  candid06: { src: "/placeholders/candid06.svg", width: 1600, height: 1067, ratio: "3:2", minSize: "1600 long edge", usedOn: "About gallery" },

  milestone01: { src: "/placeholders/milestone01.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },
  milestone02: { src: "/placeholders/milestone02.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },
  milestone03: { src: "/placeholders/milestone03.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },
  milestone04: { src: "/placeholders/milestone04.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },
  milestone05: { src: "/placeholders/milestone05.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },
  milestone06: { src: "/placeholders/milestone06.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },
  milestone07: { src: "/placeholders/milestone07.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },
  milestone08: { src: "/placeholders/milestone08.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Journey timeline" },

  hobby01: { src: "/placeholders/hobby01.svg", width: 1000, height: 1000, ratio: "1:1", minSize: "1000×1000", usedOn: "About, off the clock" },
  hobby02: { src: "/placeholders/hobby02.svg", width: 1000, height: 1000, ratio: "1:1", minSize: "1000×1000", usedOn: "About, off the clock" },
  hobby03: { src: "/placeholders/hobby03.svg", width: 1000, height: 1000, ratio: "1:1", minSize: "1000×1000", usedOn: "About, off the clock" },

  project1Cover: { src: "/placeholders/project1Cover.svg", width: 2400, height: 1350, ratio: "16:9", minSize: "2400×1350", usedOn: "Work, project hero, OG" },
  project1Gallery01: { src: "/placeholders/project1Gallery01.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800 long edge", usedOn: "Project 1 gallery" },
  project1Gallery02: { src: "/placeholders/project1Gallery02.svg", width: 1440, height: 1800, ratio: "4:5", minSize: "1800 long edge", usedOn: "Project 1 gallery" },
  project1Gallery03: { src: "/placeholders/project1Gallery03.svg", width: 1800, height: 1013, ratio: "16:9", minSize: "1800 long edge", usedOn: "Project 1 gallery" },
  project1Gallery04: { src: "/placeholders/project1Gallery04.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800 long edge", usedOn: "Project 1 gallery" },
  project1Gallery05: { src: "/placeholders/project1Gallery05.svg", width: 1440, height: 1800, ratio: "4:5", minSize: "1800 long edge", usedOn: "Project 1 gallery" },
  project1Gallery06: { src: "/placeholders/project1Gallery06.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800 long edge", usedOn: "Project 1 gallery" },

  project2Cover: { src: "/placeholders/project2Cover.svg", width: 2400, height: 1350, ratio: "16:9", minSize: "2400×1350", usedOn: "Work, project hero, OG" },
  project2Gallery01: { src: "/placeholders/project2Gallery01.svg", width: 1440, height: 1800, ratio: "4:5", minSize: "1800 long edge", usedOn: "Project 2 gallery" },
  project2Gallery02: { src: "/placeholders/project2Gallery02.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800 long edge", usedOn: "Project 2 gallery" },
  project2Gallery03: { src: "/placeholders/project2Gallery03.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800 long edge", usedOn: "Project 2 gallery" },
  project2Gallery04: { src: "/placeholders/project2Gallery04.svg", width: 1800, height: 1013, ratio: "16:9", minSize: "1800 long edge", usedOn: "Project 2 gallery" },
  project2Gallery05: { src: "/placeholders/project2Gallery05.svg", width: 1440, height: 1800, ratio: "4:5", minSize: "1800 long edge", usedOn: "Project 2 gallery" },

  project3Cover: { src: "/placeholders/project3Cover.svg", width: 2400, height: 1350, ratio: "16:9", minSize: "2400×1350", usedOn: "Work, project hero, OG" },
  project3Gallery01: { src: "/placeholders/project3Gallery01.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800 long edge", usedOn: "Project 3 gallery" },
  project3Gallery02: { src: "/placeholders/project3Gallery02.svg", width: 1440, height: 1800, ratio: "4:5", minSize: "1800 long edge", usedOn: "Project 3 gallery" },
  project3Gallery03: { src: "/placeholders/project3Gallery03.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800 long edge", usedOn: "Project 3 gallery" },
  project3Gallery04: { src: "/placeholders/project3Gallery04.svg", width: 1800, height: 1013, ratio: "16:9", minSize: "1800 long edge", usedOn: "Project 3 gallery" },

  testimonialAvatar01: { src: "/placeholders/testimonialAvatar01.svg", width: 400, height: 400, ratio: "1:1", minSize: "400×400", usedOn: "Testimonials" },
  testimonialAvatar02: { src: "/placeholders/testimonialAvatar02.svg", width: 400, height: 400, ratio: "1:1", minSize: "400×400", usedOn: "Testimonials" },
  testimonialAvatar03: { src: "/placeholders/testimonialAvatar03.svg", width: 400, height: 400, ratio: "1:1", minSize: "400×400", usedOn: "Testimonials" },

  visionHero: { src: "/placeholders/visionHero.svg", width: 2400, height: 1350, ratio: "16:9", minSize: "2400×1350", usedOn: "Vision hero" },

  community01: { src: "/placeholders/community01.svg", width: 1600, height: 1067, ratio: "3:2", minSize: "1600×1067", usedOn: "Impact, community" },
  community02: { src: "/placeholders/community02.svg", width: 1600, height: 1067, ratio: "3:2", minSize: "1600×1067", usedOn: "Impact, community" },

  talk01: { src: "/placeholders/talk01.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Impact, speaking hover" },
  talk02: { src: "/placeholders/talk02.svg", width: 1200, height: 800, ratio: "3:2", minSize: "1200×800", usedOn: "Impact, speaking hover" },

  closingSceneDesktop: { src: "/placeholders/closingSceneDesktop.svg", width: 2400, height: 1029, ratio: "21:9", minSize: "2400×1029", usedOn: "Closing scene (desktop)" },
  closingSceneMobile: { src: "/placeholders/closingSceneMobile.svg", width: 1200, height: 1500, ratio: "4:5", minSize: "1200×1500", usedOn: "Closing scene (mobile)" },

  menuHome: { src: "/placeholders/menuHome.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, Home" },
  menuAbout: { src: "/placeholders/menuAbout.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, About" },
  menuWork: { src: "/placeholders/menuWork.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, Work" },
  menuVision: { src: "/placeholders/menuVision.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, Vision" },
  menuImpact: { src: "/placeholders/menuImpact.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, Impact" },
  menuPress: { src: "/placeholders/menuPress.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, Press" },
  menuJournal: { src: "/placeholders/menuJournal.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, Journal" },
  menuContact: { src: "/placeholders/menuContact.svg", width: 1000, height: 1250, ratio: "4:5", minSize: "1000×1250", usedOn: "Menu preview, Contact" },

  pressHeadshot01: { src: "/placeholders/pressHeadshot01.svg", width: 2000, height: 2500, ratio: "4:5", minSize: "2000×2500", usedOn: "Press kit" },
  pressHeadshot02: { src: "/placeholders/pressHeadshot02.svg", width: 2000, height: 2500, ratio: "4:5", minSize: "2000×2500", usedOn: "Press kit" },
  pressHeadshot03: { src: "/placeholders/pressHeadshot03.svg", width: 2000, height: 2500, ratio: "4:5", minSize: "2000×2500", usedOn: "Press kit" },

  post1Cover: { src: "/placeholders/post1Cover.svg", width: 2400, height: 1350, ratio: "16:9", minSize: "2400×1350", usedOn: "Journal post 1, OG" },
  post1Image01: { src: "/placeholders/post1Image01.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800×1200", usedOn: "Journal post 1 body" },
  post2Cover: { src: "/placeholders/post2Cover.svg", width: 2400, height: 1350, ratio: "16:9", minSize: "2400×1350", usedOn: "Journal post 2, OG" },
  post2Image01: { src: "/placeholders/post2Image01.svg", width: 1800, height: 1200, ratio: "3:2", minSize: "1800×1200", usedOn: "Journal post 2 body" },

  logo01: { src: "/placeholders/logo01.svg", width: 240, height: 80, ratio: "3:1", minSize: "SVG", usedOn: "Proof strip logos" },
  logo02: { src: "/placeholders/logo02.svg", width: 240, height: 80, ratio: "3:1", minSize: "SVG", usedOn: "Proof strip logos" },
  logo03: { src: "/placeholders/logo03.svg", width: 240, height: 80, ratio: "3:1", minSize: "SVG", usedOn: "Proof strip logos" },
  logo04: { src: "/placeholders/logo04.svg", width: 240, height: 80, ratio: "3:1", minSize: "SVG", usedOn: "Proof strip logos" },
  logo05: { src: "/placeholders/logo05.svg", width: 240, height: 80, ratio: "3:1", minSize: "SVG", usedOn: "Proof strip logos" },
  logo06: { src: "/placeholders/logo06.svg", width: 240, height: 80, ratio: "3:1", minSize: "SVG", usedOn: "Proof strip logos" },
} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof media;
