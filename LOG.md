# Project World: Plans and Changes Log

Artifact 1 (Your Portfolio) for the AI course. Built in a web chat with Claude, front end only (HTML, CSS, JavaScript), deployed on GitHub Pages.

## What I set out to build

A portfolio that will be my main long-term site for employers and professors, not just a class hand-in. It needs five artifact cards (title, link, short reflection) that are easy to edit, and I wanted it to feel like an old video game.

## How the work started

I asked Claude to interview me one question at a time before building anything. What came out of it:

- **Audience:** professors now, potential employers later. I do not plan on grad programs.
- **Direction:** I have not picked one job type yet (front end, back end, full stack, or even low-coding roles). I would like a big company and I'd also like remote work. So the site should show range, not a single specialty.
- **Content:** only the five course artifacts for now. I will add my older projects after the class and I'm fine editing the site then.
- **Look:** inspired by the app from Spider-Man: Brand New Day (spideytracker.com). I sent screenshots. What I liked: an interactive map, chunky pixel-art frame, pixel font, badge-style pins, a slide-out menu, and a playful tone.
- **My idea:** every project lives on its own island with its own themed world (an underwater city, a creepy neighborhood, a cyberpunk city), and clicking a pin should zoom into that world with NPCs walking around and talking.

## Decisions

- **Build in layers** so something submittable exists early:
  1. Layer 1 (this version): pixel map, five pins, card popups, slide-out menu, ticker, About panel, log, deployed site.
  2. Layer 2: a reusable "scene" system. Clicking a pin zooms into a full-screen themed world, with the card shown inside it.
  3. Layer 3: build out each world, one per artifact, as I finish that artifact.
- **Original art only.** I'm borrowing the vibe and the mechanics of the Spider-Man tracker (map, pins, HUD, pixel style), not its characters, logos, or art. The hero sprite, pins, and islands are all drawn in code.
- **Custom map, not Google Maps.** A real map needs an API key and billing, which adds risk for a one-week deadline. A drawn map is simpler and looks more like a game.
- **No libraries, no build step.** Plain HTML/CSS/JS so it works on GitHub Pages as is.
- **Cards live in one file (`cards.js`)** so finishing an artifact means editing one entry.
- **Title:** "Project World" for now, until I come up with a better name.
- **Location text:** just "Washington". Contact info can come later.
- **Placeholder ideas:**
  - Artifact 2: a barcode-scanning shelf app for my game and comic collection.
  - Artifact 3: a learning improver that finds sources, explains a topic, builds a study plan, and quizzes me.
  - Artifact 4: a watch-party site for long-distance couples, for me and my partner.
  - Artifact 5: a 2D platform fighter, moved here from Artifact 3 because the course's Artifact 3 needs an AI model working inside the app, and a fighter is a big build.

## What changed along the way

- Moved the fighting game from Artifact 3 to Artifact 5 (see above).
- Replaced the idea of a real world map with a custom pixel map.
- Switched Artifact 3 from the fighter to the learning improver, which actually fits the "AI inside it" requirement.

## Abandoned

- Real Google Maps map (key and billing risk).
- Showing my existing projects on the site for now (planned for after the class).
- Contact email on the site (can add later).

## Where Claude misread or I had to correct it

- Add entries here as I notice them. (Required by the course: where did the AI misread what I wanted?)

## 2026-11-15 — Artifact 5 card and dev log

The Artifact 5 card was still the "Platform Fighter" placeholder from the original
brainstorm. Replaced it with the real build: TomeAndTile, a virtual tabletop built
with two teammates (Henry, John), my part being the monster-stat-block importer and
the video/voice module. Status moved from "rumored" to "shipped" — it's no longer just
an idea, even though the moonshot itself runs through December. Link points at the
team's GitHub repo for now, since nothing is deployed yet. Added two rounds to the
in-site dev log (`devlog.js`) covering the field map's two review passes and the two
new pieces built this round (the image-inspection pipeline, the LiveKit wrapper).

## 2026-11-16 — Extra Artifact card: OS Quest

Added card 6: OS Quest, a TCSS 422 study game I'd already been building all quarter, filed
under the course's "build another artifact" extra-credit option (+0.3 to the final grade).
Linked it to its live GitHub Pages site. Its own repo had 21 commits but no plans/changes log,
so added one there too, then enriched it with detail from a longer technical build log I added
myself. Also logged the extra-labor policy itself into this project's shared `COURSE_GUIDE.md`.
Added a matching dev-log entry (`devlog.js`).

## 2026-11-17 — Status pins, and an island-color fix

Gave every card a status pin (shipped / in-progress / rumored, color-coded) instead of
a flat shipped-or-not, and set Artifact 5 to in-progress (yellow) now that TomeAndTile
is clearly a multi-week build, not something to show as finished. Noticed in the same
pass that Artifact 6's (OS Quest) map island was reusing Artifact 3's color — gave it
its own.

## 2026-11-19 — Fixed the order of two Upkeep dev log entries

Two new Upkeep rounds (the animated-coach PR review/merge, and the mobile fixes before
it) had landed oldest-first in `devlog.js` instead of matching the rest of the log.
Swapped them back to newest-first.

## 2026-11-22 — Kept the Artifact 5 dev log current

Added the week's TomeAndTile round to `devlog.js`: the CI outage that turned out to be
an ordinary merge conflict in the shared dev log file, plus the device-handling and
track-management pull requests for the video module.

## 2026-11-24 — Dev log audit across every artifact

Asked to improve and catch up every artifact's dev log, not just this site's. Went
through each artifact's own repo (Shelf Scanner, Upkeep, CouchCrew, TomeAndTile) and
this site's own `LOG.md`/`devlog.js`, comparing each against its actual git history
instead of trusting what was on disk.

- Found Upkeep's (`artifact-3/`) local clone was just stale — hadn't been fetched since
  Nov 17, so its `LOG.md` looked like it was missing the animated-coach merge and the
  autonomous-animation-toggle round. Fetched/fast-forwarded it and confirmed both were
  already recorded on GitHub; nothing was actually lost, the local copy was just behind.
- Found a real gap: this site's `devlog.js` hadn't been updated with TomeAndTile's
  2026-11-23 round (two real bugs — a duplicate-identity reconnect loop and a "waiting
  for video" state that never showed — both caught by Henry's first live call test
  against LiveKit Cloud). Added that entry.
- Reformatted every `devlog.js` entry into the same multi-line, indented object style.
  Several recent rounds had been appended as a single unbroken line instead of matching
  the format the earlier entries use, which made the file hard to read and risky to
  diff/merge (this is also what caused the real merge conflict in the Nov 19 entry
  above).
- Caught up this file (`LOG.md`) itself, which hadn't gotten an entry since 2026-11-16
  despite several portfolio-only changes landing since then (the status-pin feature and
  the Artifact 6 island-color fix, and a dev-log ordering fix) — added them above.
- Checked artifact-2, artifact-4, and TomeAndTile's own per-person dev log
  (`docs/devlog/aalemany00.md`) the same way; all three were already current with their
  repos' actual commit history, so nothing needed changing there.

## 2026-11-24 — Mini sections in the dev log, one per artifact

The dev log had grown into one long flat list (33 entries across 6 different projects)
and was hard to track — asked for it to be broken into mini sections per artifact
instead.

- Tagged every `devlog.js` entry with which artifact it belongs to (`artifact:` field:
  Project World, Shelf Scanner, Upkeep, CouchCrew, TomeAndTile, or OS Quest). Split the
  one entry that actually covered two different artifacts (a portfolio status-pin
  change and a TomeAndTile PR review, both dated 2026-11-17) into two separate entries
  so each lands in the right section.
- Reworked the dev log panel (`main.js`'s `openDevlog`) to group entries by artifact
  into collapsible `<details>` sections instead of one continuous scroll — each section
  is labeled with the artifact name and its entry count, entries inside stay
  newest-first, and the sections themselves are ordered by whichever project was
  touched most recently (which falls out naturally from grouping-in-place, since the
  underlying array is already newest-first overall). Only the most recently active
  section opens by default; the rest start collapsed.
- Styled the section headers (`style.css`) to match the rest of the site's pixel-button
  look rather than introducing a new UI pattern.
- Verified live (via a local static server, not just by reading the code): all 6
  sections appear with correct counts that sum to the full entry count, only
  TomeAndTile's section is open on load, and clicking another section's header expands
  it in place.

## 2026-12-03 — Added the Think in Spanish card (second Extra Artifact)

Added card id 7 — "Think in Spanish," a second "Extra Artifact: Build
Another Artifact" slot alongside OS Quest (card 6). Title, status
("shipped" — it genuinely runs live), and link
([aalemany00.github.io/think-in-spanish](https://aalemany00.github.io/think-in-spanish/))
are filled in. **Reflection deliberately left blank** — same rule as
every other card's reflection: those are Adrian's own words, not mine to
draft. Left a code comment in `cards.js` naming a few real, log-backed
things to consider mentioning if he wants a starting point (the 21-dialect
picker, the AI tutor's real corrections, shadowing's ElevenLabs voices,
the local-only-by-choice tutor/voice decision, the multi-year roadmap),
not a draft to just sign off on.

Also added a new `caribbean` theme to `main.js`'s `THEMES` (teal/coral),
matching that project's own Puerto Rico dialect palette
(`src/logic/dialectTheme.ts`) rather than reusing one of the 6 existing
themes for an unrelated project. Placed the island at (90, 75) — checked
against every existing pin's coordinates for clearance, no overlap.

**Verified live** via a local static server: the new pin renders with the
correct distinct color, "6 of 7 artifacts shipped" updates in the footer
ticker, and clicking the island opens a card showing "Think in Spanish,"
SHIPPED, the built-in "Reflection coming soon." fallback (confirmed this
is an existing, already-supported empty-reflection state, not a bug), and
a working "VISIT PROJECT" link to the real live site.

**Status:** needs Adrian's own reflection before this is submission-ready
— everything else about the card is real and correct.

## Open items

- [ ] Rewrite the Artifact 1 reflection in my own words (it is a draft in `cards.js`).
- [ ] Put the live GitHub Pages link into the Artifact 1 card (and submit it on Canvas).
- [ ] Write the Think in Spanish (card 7) reflection, in my own words.
- [ ] Submit the Extra Artifact slot(s) on Canvas Unit 10 (OS Quest and/or Think in Spanish) by Dec 13.
- [ ] Pick a better world name than "Project World".
- [ ] Decide which theme goes with which artifact (currently: A2 cyberpunk, A3 ocean, A4 dusk village, A5 dark/moonshot, all tentative).
- [ ] Layer 2: zoom-in scenes.
