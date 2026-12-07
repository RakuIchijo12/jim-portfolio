/**
 * Draws the share cards (the preview a link shows in chats and on social
 * sites) for the home page and every mission, from the site itself: each
 * page opens in a headless browser at a 1200 x 630 frame, the bar, the HUD
 * and the cursor are put away, and the first screen is saved to public/og.
 *
 * Run it against a production build after changing the hero or a mission:
 *
 *   npm run build
 *   npx next start -p 3100
 *   npm run og -- http://localhost:3100
 */
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const base = (process.argv[2] ?? process.env.OG_BASE ?? "http://localhost:3000").replace(/\/$/, "");
const outDir = new URL("../public/og/", import.meta.url);

// The page is laid out at a laptop's width and scaled down to the card, so
// the card shows the same first screen a visitor sees.
const CARD = { width: 1200, height: 630 };
const LAYOUT_WIDTH = 1440;
const scale = CARD.width / LAYOUT_WIDTH;
const viewport = { width: LAYOUT_WIDTH, height: Math.round(CARD.height / scale) };

// Every page in the sitemap gets a card, so a new mission needs no change here.
const sitemap = await fetch(`${base}/sitemap.xml`).then((res) => {
  if (!res.ok) throw new Error(`No sitemap at ${base} (${res.status}). Is the site running?`);
  return res.text();
});
const paths = [...sitemap.matchAll(new RegExp("<loc>([^<]+)</loc>", "g"))].map((match) => new URL(match[1]).pathname);
const fileFor = (path) => (path === "/" ? "home.jpg" : `${path.split("/").filter(Boolean).pop()}.jpg`);

// Put the controls away: a card is a picture, not a page.
const still = `
  .nav, .cursor, .hud, .hud-status, .helpbox, nextjs-portal { display: none !important; }
  html { scrollbar-width: none; }
  * { cursor: none !important; caret-color: transparent !important; }
`;

// A mission's card: the briefing on the left, its cover pinned on the right
// over the sun, instead of the buttons and the stats.
const missionCard = `
  .brief { min-height: 100vh; padding: 0 !important; }
  .brief > .wrap {
    position: relative;
    display: flex;
    min-height: 100vh;
    flex-direction: column;
    justify-content: center;
  }
  .brief__top, .brief__actions, .brief__intel { display: none !important; }
  .brief__grid { display: block !important; width: 50%; }
  .brief__name { font-size: 7.25rem !important; }
  .brief__shot {
    position: absolute !important;
    top: 50%;
    right: 0;
    width: 40rem;
    margin: 0 !important;
    translate: 0 -50%;
    rotate: 2deg;
  }
  .brief > .wrap::after {
    content: "Jimuel Rodado / Software Engineer";
    position: absolute;
    bottom: 2.6rem;
    left: 0;
    padding-left: 2.6rem;
    background: url("/icon.svg") left center / 1.9rem no-repeat;
    color: var(--fg-2);
    font-family: var(--font-display);
    font-size: 0.86rem;
    font-weight: 800;
    letter-spacing: 0.16em;
    line-height: 1.9rem;
    text-transform: uppercase;
  }
`;

/** A long name steps down until its longest word clears the cover. */
function fitName() {
  const name = document.querySelector(".brief__name");
  const shot = document.querySelector(".brief__shot");
  if (!name || !shot) return;
  const limit = shot.getBoundingClientRect().left - 40;
  // Where the letters end, which can be past the heading's own box.
  const textRight = () => {
    let right = 0;
    const walker = document.createTreeWalker(name, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const box of range.getClientRects()) right = Math.max(right, box.right);
    }
    return right;
  };
  for (let size = 116; size >= 64 && textRight() > limit; size -= 4) {
    name.style.setProperty("font-size", `${size}px`, "important");
  }
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport, deviceScaleFactor: scale, colorScheme: "dark" });
await context.addInitScript(() => {
  try {
    sessionStorage.setItem("intro-seen", "1");
    localStorage.setItem("hud", "off");
    localStorage.removeItem("theme");
  } catch {}
});

for (const path of paths) {
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: path.startsWith("/projects/") ? still + missionCard : still });
  await page.evaluate(() => document.fonts.ready);
  if (path.startsWith("/projects/")) await page.evaluate(fitName);
  // Every picture in the frame, a lazy one too once the card moved it into view.
  await page.waitForFunction(
    () =>
      [...document.images]
        .filter((img) => {
          const box = img.getBoundingClientRect();
          return box.width > 0 && box.top < innerHeight && box.bottom > 0;
        })
        .every((img) => img.complete && img.naturalWidth > 0),
    undefined,
    { timeout: 20000 },
  );
  // Let the entrance settle: the lockup, the cover and the stickers.
  await page.waitForTimeout(2600);
  const file = fileURLToPath(new URL(fileFor(path), outDir));
  await page.screenshot({ path: file, type: "jpeg", quality: 86 });
  console.log(`${path} -> public/og/${fileFor(path)}`);
  await page.close();
}

await browser.close();
