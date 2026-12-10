// ============================================================
//  DEV LOG - shown in the site under MENU > DEV LOG
//  Newest entry first. Add a new object at the top of the list
//  whenever you make a round of changes.
//
//    date:      "YYYY-MM-DD"
//    title:     short name for the round
//    items:     what happened (decisions, changes, what was built)
//    misreads:  (optional) where the AI misunderstood and I corrected it
// ============================================================

window.DEVLOG = [
  {
    date: "2026-12-09",
    artifact: "Think in Spanish",
    title: "Think in Spanish: rebuilt the whole backend off Firebase Cloud Functions, since I declined ever paying for Blaze",
    items: [
      "Had Claude rearchitect the Groq tutor and ElevenLabs voices off Firebase Cloud Functions and onto a free Cloudflare Worker relay instead, and move file storage from Firebase Storage to per-device IndexedDB, since both Functions and Storage turned out to need the paid Blaze plan just to turn on - and I'd already said no card on file. PDF extraction and OCR now run straight in the browser instead of on a server, since there's no server left holding the file.",
      "Accepted a real, deliberate tradeoff rather than one I got surprised by: an uploaded book now lives only on the device that loaded it, not synced across devices - everything else (progress, profile, book metadata) still syncs through Firestore like before.",
      "Had Claude check Groq's own SDK source before even considering 'call it straight from the browser with my own key' - it hard-blocks that for CORS reasons regardless of whose key it is, so some kind of relay was never avoidable. The only real decision was which free, card-free host to relay through."
    ],
    misreads: []
  },
  {
    date: "2026-12-09",
    artifact: "Think in Spanish",
    title: "Think in Spanish: found real chapter/page citations per roadmap topic, then caught my own AI citing a book's own answer key as a real chapter",
    items: [
      "Added per-topic reading recommendations (\"read these chapters before this topic\"), pulling from both my own uploaded books and the site's existing Library catalog, with Groq writing the actual recommendation off real full-book stats plus 7 excerpts spread across the whole book - never the book's full text, which the free tier's token cap rules out anyway.",
      "Had Claude catch two real bugs before I ever saw this live: the adaptive 'how am I doing' signal was reading the wrong lesson's performance (the one not yet attempted instead of the one I'd just finished), and the plain-code chapter-heading detector had confidently cited a textbook's own Answer Key appendix as if it were a real chapter start. Fixed the heuristic to exclude anything that looks like an appendix rather than ship a citation that was close enough to look right.",
      "Put the real FSI Puerto Rico audio course (public domain, from 1982, sitting unused in my resources folder) to actual use: a listen-along page per unit, plus 7 new Shadowing phrases transcribed straight from its real dialogue and re-voiced with the same ElevenLabs setup instead of the original 1982 tape."
    ],
    misreads: []
  },
  {
    date: "2026-12-09",
    artifact: "Think in Spanish",
    title: "Think in Spanish: three passes adding a dialect-mismatch safeguard across the whole site",
    items: [
      "Had Claude weave real FSI dialogue into 6 of the main lessons as worked examples, then add a Keep/Remove choice whenever a lesson's example is written in Puerto Rican Spanish but the learner is studying a different dialect - the course is only built out in real depth for 3 dialects, and the FSI content is Puerto Rico-specific, so this was a real mismatch risk, not a hypothetical one.",
      "Pointed out the home grammar section (Reference) still recommended books that don't fit my own dialect with no way to act on it, so extended the same Keep/Remove pattern there, and to the Library page (flagging loaded sources that don't match your dialect, with a real 'Remove from this device' button).",
      "Caught a real copy bug along the way ('you're studying Mexican.' - missing the word 'Spanish'), and found the roadmap's own Library-based reading recommendations had no dialect filter at all, meaning a Puerto Rico-specific grammar guide could get cited to a learner studying any dialect. Fixed all three before calling the audit done."
    ],
    misreads: []
  },
  {
    date: "2026-12-05",
    artifact: "TomeAndTile",
    title: "Artifact 5: reviewed and approved a teammate's pull request, then hit a GitHub Actions outage",
    items: [
      "Picking up one of the end-of-quarter tasks from the Nov 29 entry, a teammate opened a pull request for a demo campaign seed and asked me to review it since it builds on my own branch work. Reviewed it properly instead of rubber-stamping it: checked the asset licensing (a Creative Commons map, an SRD-licensed monster set), confirmed the five party tokens and four monsters actually matched their own source files, and read all seven of its own tests before approving it.",
      "Merged main into the branch to clear a 'not up to date with base' block, which pulled in a large amount of unrelated work from the rest of the team - about 119 commits' worth. Pushed that merge, then went to actually merge the pull request and hit something outside anyone's code: GitHub Actions had stopped running across the whole repository. Confirmed it directly through the API (zero workflow runs firing despite several successful pushes) instead of guessing, and a teammate confirmed the same thing independently.",
      "A pull request can't pass a required status check that never runs, so the merge is stuck until Actions comes back or someone with admin rights on the repo merges it by hand - decided against trying to force it through with an admin override myself just to make a check go green, since that doesn't actually fix anything, it just hides that it's broken."
    ],
    misreads: []
  },
  {
    date: "2026-12-03",
    artifact: "TomeAndTile",
    title: "Artifact 5: two more asks before Henry would merge the video module",
    items: [
      "Right as the reconnect/reload pull request was about to merge, Henry added two more conditions. First: stop remembering a player's camera choice across a reload - only the mute should survive, since someone who closed the tab with their camera on was getting it switched back on the next time they joined, even days later in a different campaign. Fixed by never persisting the camera flag at all; a fresh join always starts camera-off, same as before anyone ever touched a toggle.",
      "Second: stop one idle browser tab's autosave from undoing a real change made in a different tab. The module used to write the whole settings object to storage on every state change, so an idle tab could silently overwrite a teammate's actual mute with its own stale copy. Replaced that with a function that re-reads the current stored value immediately before writing, merges in only the one field that changed, and only runs on a real transition (join, mute, leave, a disconnect) instead of every state update.",
      "Proved the fix with a new test that runs two independent clients against one shared fake storage, instead of trusting the description alone - confirmed a mute in one client survives an unrelated change in the other."
    ],
    misreads: []
  },
  {
    date: "2026-12-03",
    artifact: "Think in Spanish",
    title: "Think in Spanish: Lesson 1 felt shallow, so I asked for a real multi-year roadmap instead",
    items: [
      "Tried the first real lesson live and it was just 'write 3-4 sentences' with no real depth - said so, and asked for the site to actually use my own books/workbooks instead of sitting next to them unused. Had Claude flag a real copyright line first: owning a book doesn't license copying its text in, so the plan became linking to a page in my own uploaded file, never extracting its prose.",
      "Had Claude draft a 7-level, 45-topic roadmap (false-beginner through 'living in the language,' with a Puerto Rico-specific track running in parallel) before writing any code, and asked for it to stay easy to follow - only my current level ever shows full topic detail, finished levels collapse to one line.",
      "Built it out level by level with parallel sub-agents, grouping them by real dependency instead of an even split whenever topics build on each other (the subjunctive arc especially), with every lesson's Spanish reviewed by hand before merging - caught a mnemonic for the irregular subjunctive verbs that didn't actually spell out right and cut it rather than ship it as fact. All 45 topics had real lesson content by the end of the day."
    ],
    misreads: []
  },
  {
    date: "2026-12-03",
    artifact: "Think in Spanish",
    title: "Think in Spanish: decided no Blaze, ever - so Tutor Chat stays local-only",
    items: [
      "Went live in two phases specifically to avoid Firebase's paid Blaze plan (Auth/Firestore/static site free now, Cloud Functions and Storage held back) - then found live that Storage itself now needs Blaze just to turn on, which the original two-phase plan hadn't accounted for.",
      "Said plainly: I don't want a card on file. Decided Phase 1, as deployed, is this artifact's real final shape - reading, writing, 14 lessons, Shadowing, Translate, Culture, Immersion, Flashcards, Journal, and Reference, all genuinely live with zero paid dependency anywhere, and Tutor Chat stays a real, working, local-only feature rather than something to fake for the portfolio card.",
      "Had Claude deploy the real Firestore security rules from this session once a stuck interactive prompt in my own terminal got resolved through a device-code OAuth flow instead - Phase 1 is genuinely live now, not just code-ready."
    ],
    misreads: []
  },
  {
    date: "2026-12-02",
    artifact: "TomeAndTile",
    title: "Artifact 5: cleared Henry's second review round on both open pull requests",
    items: [
      "On the Cauldron importer: tracked every issued ability id in a set to catch collisions instead of letting two abilities silently share one id, rejected dice strings with a leading sign that `u32::parse` would otherwise accept quietly, and applied the distance/damage caps that already existed elsewhere in the importer to a save-area size and width that had never been checked at all. Cleaned up abilities left orphaned once resource capping removed what they depended on, and switched several silent-zero fallbacks (negative per-round/per-day limits, a missing multiattack action) to reporting the problem instead of hiding it. 19 new tests.",
      "On the reconnect/reload module: wrapped a raw storage read in a try/catch, since a browser that blocks storage access was making the whole join flow throw instead of failing cleanly; fixed a 'reconnecting' flag that flashed back to false for one tick in the middle of a backoff delay; and added a guard so refreshing the device list with every device id blank doesn't wipe out a real previous selection. 6 new tests.",
      "Both pull requests merged once CI confirmed green on the fixes."
    ],
    misreads: []
  },
  {
    date: "2026-12-02",
    artifact: "Think in Spanish",
    title: "Think in Spanish: told Claude the site felt overwhelming, fixed one problem at a time",
    items: [
      "After trying the live site myself, said plainly it was confusing to navigate, hard to follow a lesson, impossible for a non-Spanish-speaker to even get around, and that I wanted the textbooks actually reachable instead of sitting as local files. Asked for one problem tackled at a time, in depth, instead of one sprawling pass.",
      "Problem 1: the guided stage was quietly showing every pillar (Shadowing, Translate, Culture, Immersion) instead of just the next lesson, since each got added to the nav with no stage check as the site grew - fixed so a day-one learner sees only Home and Lessons.",
      "Problem 2: audited every screen's chrome and fixed the controls a brand-new, non-Spanish-reading user hits immediately - the home screen's own call-to-action button was Spanish-only, so was Tutor Chat's send button - while leaving decorative Spanish headings alone, since those are real exposure, not a navigation barrier.",
      "Problem 3: Immersion and Culture read as one undifferentiated wall of text - added jump-navigation and real section headings instead of deleting any of the actual depth, since the density itself is the point of those two pages."
    ],
    misreads: []
  },
  {
    date: "2026-12-02",
    artifact: "Think in Spanish",
    title: "Think in Spanish: a private textbook library, reachable without the repo ever going public",
    items: [
      "Answered my own question about hiding the site behind a different link: an unlisted URL doesn't actually fix anything, since the repo has to stay public for free GitHub Pages hosting regardless - the real fix is architectural, never committing the files at all.",
      "Had Claude build a Library pillar on Firebase Storage with rules scoped to my own account only (the same pattern Firestore already uses), cataloging 31 items - free OER textbooks, the public-domain FSI audio course, grammar/verb references, readers, and the Puerto Rico diaspora essays - each honestly labeled by its real copyright status.",
      "Tested the whole upload flow on my own machine instead of the sandbox and found two real bugs together: the upload script never actually signed in (so the security rule would've rejected every write), and a leftover placeholder bucket name meant every file genuinely uploaded but the app still 404'd trying to open it. Fixed both and confirmed a real uploaded file actually opens.",
      "Also built a whole new Reference pillar (a grammar quick-reference plus a curated reading list from my own books) and a combined Immersion + Translate addition covering daily-life habits and a bidirectional-translation exercise, after I asked to 'vamp up' the learning beyond pure lessons - had Claude back every habit/method with a real evidence-strength label instead of presenting it all as equally proven."
    ],
    misreads: []
  },
  {
    date: "2026-12-01",
    artifact: "Think in Spanish",
    title: "Think in Spanish: real visual design, a Journal feature, and fixing voices that 'sound robotic'",
    items: [
      "Had ChatGPT mock up the actual visual design (a persistent sidebar, warm paper background, dialect-adaptive colors) from a prompt I wrote, then had Claude build it into the real app - gave every one of the 21 dialects its own accent color, not just the 3 deep ones, keeping a promise made back when the dialect-tier system was first designed.",
      "Built the Culture pillar (real researched history and phrases per deep-tier dialect, gated by one short reflection) and, separately, listened to all the shadowing voices and said they sounded robotic - traced it to the ElevenLabs call never setting real voice-expressiveness options, compared 4 model/settings combos side by side, and picked the one that actually sounded better.",
      "Found a second, bigger ChatGPT mockup on a branch I'd started myself, asked Claude to check what was in it and decide whether to merge it - said build all of it. Got a genuinely new Journal feature (an unscored personal record, kept separate from progress/SRS), a real lessons catalog showing locked/done/current state, and editorial-style reading layouts, and it surfaced a real pre-existing bug in Tutor Chat (a too-tight token limit silently cutting off every reply) while verifying the new layout."
    ],
    misreads: []
  },
  {
    date: "2026-11-30",
    artifact: "Think in Spanish",
    title: "Think in Spanish: ElevenLabs' free tier kept moving the goalposts on real voices",
    items: [
      "The first voice setup (picked straight from ElevenLabs' Voice Library) turned out to need a paid plan just to call via the API - a real platform rule, confirmed live with a real 402 error, not a bug in my own code. Switched to Voice Design instead, which immediately hit its own free-tier cap of 3 voices, ever.",
      "Decided to mix 1 designed voice with 2 free premade voices per dialect instead of paying, so each of the 3 deep-tier dialects (Spain, Mexico, Puerto Rico) ended up with 3 distinct voices. Had Claude round-robin which voice plays by each phrase's position in its own list, after checking the first hash-based approach with a script and finding it lumped 6 of 9 phrases onto the same voice.",
      "Spent a real chunk of this stretch just researching Spanish-learning books, workbooks, dictionaries, audio courses, and readers for my actual level and dialect, verifying every title against a real retailer page instead of trusting a search snippet - found a genuine, recurring gap along the way: almost nothing commercially published exists specifically for Puerto Rican Spanish (no real audio course, no graded reader, no English-learner orthography guide), which later became part of the reason to build the Culture and Reference pillars myself."
    ],
    misreads: []
  },
  {
    date: "2026-11-29",
    artifact: "Think in Spanish",
    title: "Think in Spanish: one real voice per dialect, not one voice for the whole app",
    items: [
      "After I said every dialect should have its own person, had Claude rebuild the single hardcoded ElevenLabs voice into a dialect-keyed map, with a dialect missing a voice just falling back to browser speech instead of erroring out.",
      "Had it use the Claude-in-Chrome extension against my own real ElevenLabs account to find and wire up one voice each for Spain, Mexico, and Puerto Rico - then hit a real wall it couldn't have caught any other way: ElevenLabs returned a flat 'paid plan required,' rejecting all three Voice Library picks from the free API tier."
    ],
    misreads: []
  },
  {
    date: "2026-11-29",
    artifact: "TomeAndTile",
    title: "Artifact 5: a silent merge bug, new end-of-quarter issues, and a seed I left half-built on purpose",
    items: [
      "A pull request that had been sitting green went un-mergeable once the main branch moved past it. Had Claude merge main back in to fix it, which surfaced a real bug CI's type-check caught but the merge itself never flagged: a chunk of the video-panel code had silently reverted to an older version somewhere earlier in that branch's own history, so the merge kept the stale copy instead of main's real one, with no conflict markers to show it. Had Claude diff the merged files directly against main to confirm it and fix it.",
      "Henry opened new end-of-quarter issues; two landed on me - a demo campaign seed for the class showcase, and a real-device video call check once the site is actually deployed. Had Claude build the party and scene for the demo seed (five premade characters, copied exactly from their source files and hand-checked against them), but deliberately left out the map and the monster conversion instead of faking either: the map needs a real licensed image I don't have yet, and the monsters need to actually run through the importer on a machine with a real Rust install, which this setup still doesn't have. Asked on the issue for the map instead of guessing at one."
    ],
    misreads: []
  },
  {
    date: "2026-11-27",
    artifact: "TomeAndTile",
    title: "Artifact 5: Henry's review found two real crashes that clean CI couldn't",
    items: [
      "Once CI went green on the Cauldron importer pull requests, Henry reviewed the code itself and found two real bugs no amount of normal testing had caught: feeding it the smallest or largest possible number in two different spots (an ability-modifier subtraction, a save-bonus addition) made it overflow and crash instead of being rejected cleanly. Also flagged two inputs the importer accepted that the server would have rejected anyway - negative HP, and a blank or 120+ character name.",
      "Had Claude fix all of it: numbers are now range-checked before any arithmetic touches them, out-of-range values get clamped and reported instead of silently kept, and about 16 new tests cover exactly these edge cases."
    ],
    misreads: [
      "Assumed passing tests meant the importer was solid, when really it only proved the five real sample files and the edge cases I'd thought to write were covered - Henry hand-crafted bad input and found real crashes in minutes that my own testing never would have."
    ]
  },
  {
    date: "2026-11-27",
    artifact: "Think in Spanish",
    title: "Think in Spanish: scaffolded the whole app, backend, and dialect coverage in one day",
    items: [
      "Started with real research before any code (comprehension-vs-production studies, spaced repetition, the shadowing method) and a Firebase Auth + Firestore stack matching my other artifacts. Expanded dialect coverage from the original 3 to all 21 Spanish-speaking countries/regions, with 3 built out in real depth (Puerto Rico, Mexico, Spain) and the rest sharing a core curriculum plus their own real accent color and pronunciation notes.",
      "Built the sign-up/onboarding flow and verified it live against real Firebase emulators on my own machine, after the sandbox here turned out to have its own Java/Firestore limitation - caught and fixed a real bug where an unset 'other' field crashed every save.",
      "Built and verified Flashcards (SM-2 spaced repetition) and the Groq-powered Tutor Chat live with a real API key - it suggested mofongo unprompted and caught a genuine ser/tener mistake, which now auto-creates a flashcard instead of just correcting it in the chat.",
      "Built the first 14 lessons and the adaptive home screen (guided mode shows just the next lesson, open mode shows everything as equal choices), plus Shadowing (listen/reveal/record/compare) - walked the full 14-lesson sequence end to end to confirm completion correctly advances the learner from guided to open."
    ],
    misreads: []
  },
  {
    date: "2026-11-26",
    artifact: "TomeAndTile",
    title: "Artifact 5: the Creature Cauldron importer, built end to end across two pull requests",
    items: [
      "Had Claude build tt-cauldron-import from scratch (issue #105): a pure function reading an exported monster file into our Creature format (stats, AC, HP, every movement speed, saves, skills, resistances, condition immunities), with real limits checked up front - file size, nesting depth, string length - so a hostile file can't blow up the parser. Unknown skill names and damage types are reported and dropped instead of guessed at.",
      "Then had it build the second half (issue #106): turning a monster's traits, actions, legendary actions and spellcasting into actual abilities, with built dice strings and targeting shapes, following the project's own mapping document closely instead of guessing at Cauldron's export format.",
      "No Rust compiler anywhere in this setup, so none of this could be compiled or tested locally before pushing - had Claude write it anyway on the understanding it needed a real CI run before being trusted, and fixed what CI caught afterward (two rounds of formatting violations, since the formatter has plenty of rules beyond plain line length, plus two lint warnings)."
    ],
    misreads: []
  },
  {
    date: "2026-11-24",
    artifact: "TomeAndTile",
    title: "Artifact 5: a teammate's merge broke the build, fixed the minimum needed",
    items: [
      "A teammate's video panel work (merged over the weekend) didn't account for the three new failure states and the new required participant fields my duplicate-identity fix had just added, so the moment both existed together on main, the whole web app's type-check broke. Had Claude add only the minimum needed to compile again - the actual wording and behavior for those three failures is still my teammate's call, not mine to redesign.",
      "Verified the full check and test suite still passed before commenting on the pull request, instead of assuming a type-check fix alone was enough."
    ],
    misreads: [
      "A heads-up issue I'd filed as 'no action needed yet' went stale the moment a teammate's panel actually started depending on the interface it warned about - should have followed up the moment that pull request merged instead of waiting for CI to catch it."
    ]
  },
  {
    date: "2026-11-23",
    artifact: "TomeAndTile",
    title: "Artifact 5: two real bugs from Henry's first live call test",
    items: [
      "Henry's first real call against LiveKit Cloud (not the fake-room tests the module shipped with) turned up two real bugs on the open device-handling/track-management pull request, both flagged on his PR review. The module treated LiveKit's 'duplicate identity' disconnect (the same person signed in from two browsers, fighting over one connection) the same as any ordinary dropped connection and kept trying to rejoin - which knocked the other tab offline, which rejoined in turn, 34 disconnects in a few minutes until one tab finally closed. Had Claude classify the disconnect reason into a small set of our own (duplicate identity, removed, room closed, anything else) and only auto-rejoin on the last one - the first three now report a clean failure and leave the call ended instead of looping.",
      "Second bug, same review: a remote participant's video tile could jump straight from 'camera off' to fully showing their feed, skipping the 'waiting for video' state entirely, because the module listened for the event LiveKit fires once video actually arrives but never the earlier one it fires the moment someone turns their camera on. Added the missing event.",
      "8-9 new tests across both fixes, still against the existing fake-room setup, since there's no real LiveKit server to test the actual disconnect codes against yet."
    ],
    misreads: []
  },
  {
    date: "2026-11-21",
    artifact: "TomeAndTile",
    title: "Artifact 5: device handling and track management for the video module",
    items: [
      "Built two more Artifact 5 pull requests for web/media/: device handling (issue #65) lists and remembers a chosen microphone or camera, falls back to another device when the selected one disappears, and re-lists a device kind right after its permission is first granted so it can pick up the real device label instead of a blank one.",
      "Track management (issue #66) adds a way to tell 'camera off' apart from 'camera on but still loading' instead of one flat boolean, a blocked-autoplay state with a way to unblock it (browsers won't auto-play audio without a click), and makes sure every event listener the module registers actually gets removed when a call ends, instead of relying only on a leftover check to make a stale one harmless.",
      "9 new tests across both, 37 total in the module now."
    ],
    misreads: []
  },
  {
    date: "2026-11-19",
    artifact: "TomeAndTile",
    title: "Artifact 5: a merge conflict, not an Actions outage, was blocking CI",
    items: [
      "Both open pull requests (the asset pipeline and the video module) stopped triggering CI at all after I had Claude push fixes for Henry's review, not just running slowly. Had it check the Actions run history and push an empty commit as a diagnostic, then opened an issue for Henry laying out what looked like an Actions outage.",
      "Henry found the real cause in about a minute: both branches had a merge conflict with main in the shared dev log file, and GitHub doesn't run checks on a conflicted pull request at all. Had Claude merge main into both branches and resolve the conflict by keeping every entry from both sides instead of picking one, reordered by when the work actually happened. CI went green on both right after."
    ],
    misreads: [
      "Assumed something was broken on GitHub's end before checking whether the branches were even up to date with main - the actual cause was a lot more ordinary than the theory I had Claude build an issue around."
    ]
  },
  {
    date: "2026-11-17",
    artifact: "TomeAndTile",
    title: "Henry's review on two pull requests",
    items: [
      "Henry reviewed the asset pipeline and video module pull requests from last week. Had Claude fix three lint warnings and an integer-overflow bug in a test for the asset pipeline, and replace a pointless pre-expiry token-renewal timer in the video module with a backoff delay on reconnect instead - catching a bug in that fix itself along the way: resetting the backoff the instant a reconnect succeeds would let a server that drops the call right after accepting it reset to the base delay every single cycle, which defeats the whole point of a backoff."
    ],
    misreads: []
  },
  {
    date: "2026-11-17",
    artifact: "Project World (this site)",
    title: "Status pins, and an island-color fix",
    items: [
      "Set the Artifact 5 card's status to in-progress (yellow pin, not shipped) now that TomeAndTile is clearly a multi-week build, and gave Artifact 6's island its own color instead of reusing Artifact 3's."
    ],
    misreads: []
  },
  {
    date: "2026-11-19",
    artifact: "Upkeep",
    title: "Upkeep round 18: reviewed, fixed, and merged ChatGPT's animated coach",
    items: [
      "Had ChatGPT build a second pull request against the Upkeep repo on its own - a pixel-art coach that actually walks, exercises, stretches, and talks around the dashboard room, built from real uploaded character art instead of one static image. Had Claude review it properly before merging instead of approving it blind.",
      "First review pass caught a real breaking bug: a mangled comment in the service worker file swallowed the line that declares its own file list, so the app's offline install silently failed for every single visitor, every time. Fixed and verified by forcing a clean install and watching it actually cache every file.",
      "Asked Claude point blank what it thought of the animations, then separately noticed myself that one coach (Luna) seemed to be doing a stretch and a guided meditation at the same time, like two different clips got mashed together. Had Claude check that against the actual uploaded art frame by frame instead of guessing, and it turned out nearly every one of the 7 coaches had the same problem - whatever hand-busy frame happened to exist on a character's sheet (holding a tablet, journaling, reading a map) got slapped onto \"exercise\" even when it wasn't a workout at all. Had it rewrite every coach's animation so each one only ever plays one real, consistent motion, each with its own speed instead of one flat speed for every coach and every action.",
      "Asked for a \"stare at the tablet for a beat before putting it away\" pause whenever a coach pulls one out. The change needed to support that variable-length pause ended up orphaning the old per-frame timer every time an activity finished, so every animation after that point ran faster and more erratically the longer the page stayed open - caught it the same day, before it went any further, and had it add back a proper stop condition.",
      "Also caught, by rendering actual side-by-side comparison frames instead of just eyeballing the sprite sheet, that one specific walking frame on Mira's sheet was cropped visibly smaller than her other two - a real registration mistake in the uploaded art, not a CSS bug - which made her visibly shrink-pop every third step. Confirmed none of the other six coaches had the same defect and had just that one bad frame dropped.",
      "One more real bug along the way: the new feature's own stylesheet accidentally undid a mobile background-sizing fix from an earlier round, leaving tan gaps beside the room image on anything wider than a single phone screen - a split-screen window, in particular. Fixed it and checked it at a couple of split-screen-shaped widths before calling it done.",
      "Approved the result and had Claude merge the pull request into Upkeep's main branch, then checked it on an actual mobile width - not just the desktop preview - before considering it finished.",
      "Follow-up the same week: added an on/off toggle for the coach's autonomous wandering/exercise/stretch routine (off parks them at a fixed center spot instead of teleporting; on resumes the normal routine from wherever they are) - a per-device preference, not synced data."
    ],
    misreads: []
  },
  {
    date: "2026-11-17",
    artifact: "Upkeep",
    title: "Upkeep round 17: mobile fixes - Sleep card reverted, Food tab's date box replaced",
    items: [
      "Picked Upkeep back up after a gap and found the project had moved roughly 70 commits since I'd last read its own log, plus a stale duplicate clone of the repo (artifact-3/) sitting next to the real one (upkeep/) that could silently eat an edit without anyone noticing if work landed in the wrong folder - flagged it clearly in the project's own notes instead of quietly working around it.",
      "A previous round had made the Sleep card expand to full width while editing it. Didn't like that - the two time fields already stack vertically, so it never needed the extra room - and had it reverted back to its normal half-size card, the way it looked before.",
      "The Food tab's date box kept running off the right edge on my actual phone no matter how the CSS got adjusted, because iOS Safari's own native date picker has a minimum width that just won't shrink to fit. Gave up patching that control a fourth time and replaced the whole row with a day-by-day header instead (prev/next arrows, a 'jump to today' link) - no native date input left on that tab, so there's nothing left for Safari to size differently."
    ],
    misreads: []
  },
  {
    date: "2026-11-16",
    artifact: "Shelf Scanner",
    title: "Shelf Scanner: mobile polish, a new mascot, and a backdrop I built then pulled",
    items: [
      "Fixed two real mobile bugs, found by actually measuring the page instead of trusting a screenshot (a lesson from earlier rounds - screenshot pixels and the real viewport don't always line up): the category tab strip genuinely overflowed with nothing hinting there was more to scroll to (added a fade+arrow that hides itself once you've scrolled to the end), and the masthead subtitle/footer text were wrapping mid-word at narrow widths.",
      "Swapped the sidebar's old CSS-drawn poster (a gradient sky, a clipped-shape mountain, plain text) for a real travel-poster illustration I had generated - a deliberate one-off exception to this project's own rule against baked AI art, since that rule is about art standing in for a collection that can grow to any size, and this poster was always just decoration, never real data. Caught a crop bug right after shipping it (the box's aspect ratio didn't match the actual square image, so it was slicing off the top and bottom) and fixed that same day.",
      "Replaced the hand-drawn SVG cat mascot in the masthead with a new shopkeeper-cat illustration. The positioning CSS I was given didn't account for two things, both caught by checking real coordinates: it overlapped the sign next to it at first, and it wasn't hidden on mobile the way the old mascot was - fixed both, then nudged it smaller/further left once I actually saw it live.",
      "Tried going further - a full Japanese-shop backdrop (bookshelves + a wooden counter) standing behind the cat, built from two more SVGs that happened to share one coordinate system, so stacking them lined everything up without hand-measuring. Hit the same kind of positioning-drift bug as the mascot (a % offset drifting relative to a fixed-width sibling as the screen narrows) and fixed it the same way. Once it was actually live, didn't like the look of it - reverted the whole thing cleanly with git revert rather than trying to salvage it, back to just the cat on its own.",
      "Asked for everything from this round to make it into both logs, and checking turned up a real gap: git revert reverts everything in a merge, including the plans/changes log entry that came with it - so reverting the backdrop had silently deleted the written record of building it too. Restored that entry (as its own follow-up PR, so the fix is on record) and only then wrote this dev log entry."
    ],
    misreads: [
      "Positioned both the cat and, later, the whole shop backdrop with a % offset assuming the sign box next to them would scale proportionally with the page - it's a fixed-width box, so the percentage drifted into it at narrower screen widths both times. Caught it only by measuring at several real widths instead of just the one width I happened to be looking at when I built it."
    ]
  },
  {
    date: "2026-11-16",
    artifact: "OS Quest",
    title: "Extra Artifact card: OS Quest",
    items: [
      "Found out an extra artifact beyond the required five is worth +0.3 toward the final grade, submitted the same way as any other artifact - a portfolio card with a link and a reflection. OS Quest, a TCSS 422 study game I'd been building on the side all quarter (flashcards, quizzes, a scheduler simulator that actually computes FIFO/SJF/STCF/RR/MLFQ schedules, a race-condition visualizer), already qualified, so it got card 6 on this site instead of being built from scratch.",
      "That repo had 21 commits already pushed but no plans/changes log, which every artifact's own repo is supposed to have - added one (LOG.md) reconstructed from the git history, then enriched it further once I added a longer technical build log (LOG.d) myself and had Claude fold its extra detail (a router bug, two completion-streak bugs, a citation fix caught during a midterm review pass) back into the shorter log.",
      "GitHub Pages for os-quest turned out to already be enabled and working from an earlier push, so the card links straight to the live, playable site instead of just the repo.",
      "Logged the actual extra-labor policy (what earns +0.3, the staged-vs-single-submission options, the proposal/draft/final schedule) into this project's shared COURSE_GUIDE.md once I found the page explaining it, so it's not just sitting in a chat transcript."
    ],
    misreads: []
  },
  {
    date: "2026-11-15",
    artifact: "TomeAndTile",
    title: "Artifact 5: a second pass on the field map, plus the image pipeline and video module",
    items: [
      "A teammate's contract change merged while my Creature Cauldron field-map pull request was still sitting in review, so the first round of corrections was already stale before anyone looked at it again. Had Claude check GitHub for what had actually landed instead of assuming the document still held, and swap every placeholder row for the real field it was waiting on.",
      "Had Claude build the first half of the asset pipeline (issue #33 - inspecting an uploaded map or token image): a function that reads just a file's header to get its format and real dimensions, without decoding the whole image, and rejects anything oversized, malformed, or disguised as an image file. There was no Rust compiler anywhere in my setup to actually run it, so this is checked by careful reading and cross-checked math, not a real test run - said so directly instead of claiming it works.",
      "Had Claude build the video/voice client module (issue #34): wraps LiveKit's client library behind one small interface - join, leave, mute, camera, pick a device, list participants - so the teammate building the video panel never has to touch LiveKit directly and the call provider can be swapped later without touching the panel. Covered with 17 tests against a fake room instead of a real call, since there's no LiveKit server to test against yet either."
    ],
    misreads: []
  },
  {
    date: "2026-11-12",
    artifact: "TomeAndTile",
    title: "Artifact 5 begins: TomeAndTile, with a team",
    items: [
      "Artifact 5 is TomeAndTile, a virtual tabletop for running D&D sessions with real-time video, dice and a map/token renderer, built with two teammates on one shared repo instead of solo. Henry owns the contracts, server and rules engine; John owns the web client; I own the importers (integrations/) and the video/voice module (web/media/) - split by a shared contracts layer so no one's piece can silently drift out of sync with another's.",
      "Had Claude catch up on the whole repo (architecture doc, the team's decision records, my own area's rules) before touching anything, then read a teammate's review on my first real pull request: a field-by-field map from an external monster-stat-block tool to our own data format. Had it apply every correction - wrong counts for which sample files actually use a couple of fields, a rule for a monster with no walking speed, how to combine a dice roll with a zero or negative bonus, and moving a couple of fields off one meant only for licence text."
    ],
    misreads: [
      "Didn't think to re-check GitHub for anything that might have merged since the first round of review fixes before considering the pull request ready again - cost a second round the next time around (see above)."
    ]
  },
  {
    date: "2026-11-08",
    artifact: "CouchCrew",
    title: "One cinema look across every theme, plus a room polish pass (John)",
    items: [
      "John and I had talked about the 7 separate themed rooms not actually reading as a theater - since every theme is now the same cinema scene (marquee frame, pleated curtains that draw back once on entry, seats along the bottom), just tinted by that theme's accent color instead of being its own built environment. The theme cards on the Themes page still show their own distinct poster art, so picking a theme still feels like picking something.",
      "The home entrance is now a single stage sized to fit any window instead of getting cut off on a widescreen monitor, and the room itself fits one screen (picture, controls, link bar, seats) without scrolling on anything from a phone up through a laptop.",
      "A production build broke twice from one missing closing brace in a CSS file - the dev server tolerated it, but Vercel's real build didn't, so a bad PR looked fine locally and failed only once live. New rule going forward: run the real production build before every push, and a failing Vercel check on a PR means don't merge it, don't just eyeball the diff.",
      "Leaving a room now asks 'Leave the room? Yes/No' instead of the old hold-to-leave gesture, which could auto-kick someone out with no actual choice - a real usability bug, not just a nice-to-have.",
      "A shared screen now takes over the main screen instead of sitting as a small extra tile above the seats, with a button to switch your own view between the movie and the share without stopping either one, so switching back doesn't lose sync or audio.",
      "Added a local-only movie volume slider (YouTube/Archive.org only, remembered per device, not synced to the room) and moved per-person call volume into the gap beside each seat instead of sitting on top of people's faces."
    ],
    misreads: []
  },
  {
    date: "2026-11-06",
    artifact: "CouchCrew",
    title: "Real user accounts, a near-miss with Render's ephemeral disk, and a watch-together cleanup",
    items: [
      "Built real user accounts - sign up/in, forgot-password via a security question (no email service is set up for this project), change password, and an account-backed profile - wired so the same name/avatar/bio the app already synced locally now travels with the account, without touching any of the existing room/chat code that reads those fields. Added a password-confirmed delete-account option alongside it.",
      "Added a verified 'developer' badge tied to my actual signed-in email, checked server-side and never trusted from anything the client claims, then replaced the badge chip with a permanent glowing name/avatar everywhere my name shows, since a chip that needs a click to notice wasn't the point.",
      "Found and fixed a real production bug: accounts were being silently wiped on every deploy, because they lived in a SQLite file on the server's own disk, and Render's free tier resets that disk on every redeploy. Confirmed it against Render's own docs instead of guessing, migrated to Turso (a free hosted SQLite service, no card needed), and verified a full server restart no longer loses accounts - cost me my real account one more time before the fix actually reached production, but it's a one-time loss now, not a recurring one.",
      "There was no way to clean up other people's leftover test accounts (the existing delete route needs the target's own password), so built a small admin panel in Settings, gated to my one real account and checked both ways - a non-admin token gets rejected, not just hidden in the UI.",
      "Reworked Home's create/join flow from actually using it: no more an upfront room-code box, no inline custom-code field, a dedicated Create screen that asks for a name and an optional code together, and auto-generated codes are short film titles now instead of random letters.",
      "Added Archive.org as a second, fully legal on-demand watch source (thousands of public-domain films, synced the same way YouTube already is) for anything beyond a plain screen-share, then tightened its search afterward once typing 'jaws' was turning up a fire-department rescue clip before the actual movie."
    ],
    misreads: [
      "Logged the SQLite-file-on-Render's-disk choice as an 'accepted tradeoff' once, early on, and then didn't revisit it - it wasn't a minor tradeoff, it silently deleted every account on every deploy. Worth re-checking an 'accepted tradeoff' against what the hosting platform actually does once a feature is live, not just once at the original decision."
    ]
  },
  {
    date: "2026-11-05",
    artifact: "CouchCrew",
    title: "Room settings drawer, floating chat, profile photos, and a reload bug",
    items: [
      "Pulled the room's cluttered header (theme picker, snack bar, and member list all stacked above the content) into one settings drawer, and turned the chat panel into a floating collapsible bubble instead of a tall box sitting under the screen.",
      "Added real profile photos (resized client-side before they ever leave the device) and a mic/camera device picker, both reachable from the room drawer and now from the nav bar too, so someone can pick their devices before ever joining a room.",
      "Added custom, memorable room codes with auto-suffixing if a code's already taken, and a way to delete old entries from the Recent Rooms list.",
      "Ran a real two-person integration test instead of trusting each piece in isolation, and it surfaced a bug: reloading your own room tab showed yourself a false 'you left the room' message. Traced it to a race between the old socket's disconnect and the new one's reconnect and fixed it with a short grace window - then a second combined test, with a mid-test server restart, turned up a related leak (an orphaned timer that could drop a stray message into a brand-new room), fixed the same session.",
      "Moved theme picking off Home entirely (onto its own tab or a room's settings drawer), added a 160-character bio people can tap a name or photo to read, and dropped the separate Rooms tab since joining by code now lives right on Home.",
      "Henry added a first-visit tips panel (what to do first, worded differently for the leader vs everyone else, dismissible and reopenable from a new ? button) and a leader-settable room display name - the link/code itself never changes, so existing invites keep working either way."
    ],
    misreads: []
  },
  {
    date: "2026-11-04",
    artifact: "CouchCrew",
    title: "Replaced Jitsi with our own video calls, added live streams and a real YouTube search",
    items: [
      "Jitsi kept dropping calls early and wouldn't let us rejoin - it's required a signed-in room creator since 2023, and our rooms are fully anonymous - so Henry built our own direct peer-to-peer WebRTC call instead of reaching for another third-party embed, after Daily.co's hidden card requirement and now Jitsi's hidden session cap both turned out to be real catches, not edge cases.",
      "The very first cross-network test (a laptop on home Wi-Fi, a phone on cellular) failed outright: two devices on different networks usually can't connect with just public STUN servers. Added a TURN relay (Cloudflare's, free up to 1,000 GB/month, no card) as a fallback; checked the real pricing page myself and test-merged the branch against current main before merging, rather than trusting a stale-looking diff at face value.",
      "Added a 5-person room cap after Henry found camera quality degrades badly past 4-5 people in a call regardless of cost - the bandwidth cost itself turned out to be a distant second concern, since it'd take over a month of nonstop calling to come close to the free allowance.",
      "Added real in-app YouTube search (behind an optional free API key), which corrected an earlier call of mine - I'd assumed the YouTube Data API needed a Google Cloud billing account and designed an external search popup around that instead of checking; it only needs a free key.",
      "Added free live-stream support for Twitch and Kick (both have a genuinely free public embed, confirmed against their own docs) and searching either from inside the app, then actually looked into Netflix/Hulu/Prime/Disney+/Tubi too instead of assuming: none of them offer any public embed program at all, by design, so screen-share stays the only way to watch those together."
    ],
    misreads: [
      "Designed the YouTube search feature around a remembered limitation (needing a billing account) instead of re-checking Google's current docs first - it doesn't need one, just a free API key. Worth re-verifying a platform's real current requirements before building around them, not just going on what I assumed from earlier."
    ]
  },
  {
    date: "2026-11-01",
    artifact: "CouchCrew",
    title: "Artifact 4: Jitsi doesn't hold up under real use, logging cleanup",
    items: [
      "Had Henry and me actually test a real two-person call on Jitsi (the provider I'd switched the team to after Daily.co's card requirement) and it fell apart fast: booted off under 15 minutes in, rejoining didn't put us back in the same call, and even a clean session is capped around 95 minutes - too short to watch a movie through, which is the whole point. Looked into why instead of just patching around it: meet.jit.si has required an authenticated room creator since 2023, and CouchCrew's rooms are fully anonymous, so they're getting torn down early as an anti-abuse measure with nothing persistent to rejoin. Second time a 'free, no setup' video provider has had a hidden catch that only showed up under real use (Daily.co's card was the first) - deciding to stop trusting a provider's marketing and build our own peer-to-peer video call instead, since it's a small job for just two people and removes the dependency entirely. That's Henry's file, so it's his call to make, not something I built over him.",
      "Took feedback from past rounds of this log seriously instead of just nodding at it: added a one-line summary to the top of every CouchCrew LOG.md entry (an instructor note on my Shelf Scanner log suggested this once entries pile up), and added a marker separating what existed at today's Nov 1 checkpoint from whatever gets added after it (the same note I got on my Upkeep log, about marking where a submitted version ends and later work begins)."
    ],
    misreads: []
  },
  {
    date: "2026-11-01",
    artifact: "CouchCrew",
    title: "Artifact 4 progress: CouchCrew",
    items: [
      "Teamed up with Henry and John on a watch-party site: rooms you join by code or link, text chat, mic/camera, screen share, and synced YouTube playback, so my long-distance partner and I (and anyone else) can watch something together in one place. Split it three ways - I own rooms/chat/realtime, Henry owns audio/video, John owns the synced player - and PR'd into one shared repo instead of three separate codebases.",
      "That shared-repo choice had a real cost almost immediately: Henry and I each independently built the same server endpoint for video rooms on separate branches before either of us knew. Picked his version, since it handled a create-race condition mine didn't, and resolved the conflict by hand.",
      "Picked Daily.co for video first since it advertised a free tier, then found out the hard way - after our calls started failing in production - that even the free tier needs a credit card on file just to use it at all. Switched the whole team to Jitsi Meet's public server instead, which needs no account, key, or card, ever. Also confirmed directly synced Netflix/Hulu playback is blocked by DRM, so screen-share is the real fallback for anything outside YouTube.",
      "Once the core worked, added a room-leader system (first joiner leads, can hand it off, reassigns automatically if they disconnect) so only one person drives what's playing instead of everyone fighting over it, plus an in-page 'Find on YouTube' popup so nobody has to leave the room and paste a link back in.",
      "Had ChatGPT mock up a retro drive-in theater redesign, then had Claude build it - first pass worked from my written description of the mockup instead of the actual image and looked nothing like it. Said so directly, scoped it down to just get the one reference image right before touching the other 7 genre themes, and the rebuild (hand-coded SVG screen/palms/popcorn art, since there's no image generator here) matched it closely on the second try. Also added genre-based room themes and four hidden easter eggs (snack clicks, marquee mashing, chat trigger words, a hold-to-leave confirm).",
      "Live for the Nov 1 checkpoint at both ends: frontend on Vercel, backend on Render. Full feature set (video, chat, sync, leadership, themes) merged and deployed; mobile pass and final polish still ahead of the Nov 8 due date."
    ],
    misreads: [
      "First redesign pass built from my written description of the ChatGPT mockup instead of the image itself and came out looking nothing like it - had to say plainly 'I wanted you to follow the image 1 to 1' before it actually matched. Lesson carried over from Upkeep's redesign: when I hand over a reference image, use the image, not a summary of it."
    ]
  },
  {
    date: "2026-10-30",
    artifact: "Upkeep",
    title: "Round 16: real-use gym fixes, a sprite-animation detour, and a Gemini experiment that didn't pan out",
    items: [
      "A week of actually logging workouts surfaced five real bugs/gaps: couldn't swap which weekday does which workout type, hold exercises (planks) were tracked as reps instead of time, the coach kept suggesting more reps instead of more weight, a lot of exercises shared the same rep range for no real reason, and exercise search only worked if I already knew the exact name. Fixed all five - plain-code fixes, no AI involved in any of them.",
      "First pass at the day-swap fix added a second dropdown (\"swap with...\") next to the existing day-type picker - overcomplicated. Picking a type from the one dropdown that was already there should just do the swap. Simplified to that.",
      "Exercise descriptions were getting cut off mid-sentence (a leftover 300-character cap from when the catalog was first built). Re-pulled the full text from the source database and made each exercise card collapsible instead of capping anything, so the whole day's plan can be scanned at a glance before expanding into one.",
      "Went looking for better coach-sprite art than my own hand-cropped version. Found two AI-generated packs; picked the one with individually separated poses over the denser sheet (its own README admitted its cells weren't evenly spaced - exactly what had gone wrong with my own crop before). Wrote a small script that keeps only each frame's largest connected block of actual pixels instead of guessing crop boundaries by eye - fixed the bleed problem for good.",
      "Added real sprite-frame animation to the coach (an idle loop, a reaction pose on click) instead of just a CSS wobble on one static image. Three characters' \"thumbs up\" reaction frame turned out to have defects baked into the source art itself (a disconnected hand, a paw clipped by the sprite sheet's own edge) - swapped those three to a clean alternate pose instead of fighting it.",
      "Tried switching the weekly coach note from Claude Code over to Google's free Gemini API, so it'd keep working after my course Claude access runs out. In practice it fought back at every step - model names that 404 for new accounts, a 20-request/day cap on the model that actually worked, no access to the stronger tier at all on the free plan - and even once it ran, the notes were clearly shallower than Claude's (no trend callouts, missed an obvious data-entry typo Claude had caught). Reverted back to Claude rather than trade quality for a hypothetical future-proofing benefit this artifact doesn't actually need.",
      "Added a sleep tracker - log bedtime and wake time, the app computes the duration and shows it against a goal, same treatment as water/steps. Tried adding a 12h/24h display setting for it too, but that ran into a real platform wall (a browser's native time picker follows the OS clock setting, not anything a website can override) and just caused confusion, so I had it pulled back out."
    ],
    misreads: [
      "Assumed a free alternative AI API would be a drop-in swap for Claude - didn't account for free-tier quotas and model availability being this restrictive, or that output quality could differ enough to matter for the app's main feature. Also built the 12h/24h toggle before confirming it could actually control the thing it was supposed to control (the time input itself) - worth checking a feature's real ceiling before building it next time, not just after."
    ]
  },
  {
    date: "2026-10-25",
    artifact: "Upkeep",
    title: "Round 15: Upkeep redesign - real mockups + coach sprites",
    items: [
      "Had ChatGPT mock up a full UI redesign for Upkeep (light/dark themes, sidebar nav, progress-ring dashboard cards, a pixel-art coach). Had Claude implement it in three passes - the first version looked nothing like the mockups because it had worked from the written brief instead of the actual screenshots, so the third pass rebuilt everything directly against the images side by side.",
      "Coach notes were sitting fully expanded on the dashboard and getting too long - made them collapsible, labeled by week so a collapsed one is still identifiable.",
      "Replaced the single generic coach with 5 named characters (Atlas, Pixel, Mira, Rex, Luna), each with their own look and personality. First attempt was Claude hand-drawing pixel art based on my reference sprites - didn't match at all. Fixed by cropping the actual sprite sheet into real images instead of redrawing it.",
      "Added a click-to-motivate feature: clicking the coach plays a short animation and surfaces a line pulled from past coach notes.",
      "Open: a couple of the cropped sprites still carry a sliver of the reference sheet's speech-bubble border - a few automated cleanup attempts made it worse, so I had Claude leave it alone for now rather than risk the art."
    ],
    misreads: [
      "Twice in this round, Claude's first instinct was to generate its own version of something I'd already given it - redrawing the mockup from its own written summary instead of the images, then redrawing the coach characters as pixel art instead of using my actual sprites. Both times the fix was the same: stop generating, start using what I actually gave it."
    ]
  },
  {
    date: "2026-10-22",
    artifact: "Upkeep",
    title: "Artifact 3 shipped: Upkeep",
    items: [
      "Built a health tracker (food/calories/protein, gym workouts, water, steps, weight, vitamins) with Firebase Auth + Firestore sync across devices, matching the stack approach from Shelf Scanner.",
      "The AI piece: a weekly coach note generated by a local script that runs Claude Code headless (`claude -p`, no API key) against a week of logged data, validates the JSON shape that comes back, and writes it to Firestore for the app to display. Chose this over a live in-app chat coach specifically to avoid needing the paid Claude API, which the course says needs instructor sign-off first.",
      "Looked at how two real apps (MuseCoach, overload67.com) handle similar AI-coaching features for ideas on shape, not implementation - landed on a periodic written note, like overload67's weekly note, instead of live chat.",
      "Realized partway through that classmates/friends would use this too, not just me - generalized the coach script to loop over every signed-up user (via Firebase Admin Auth) instead of one hardcoded account, while keeping it a manual script run on my own Claude Code access rather than a public auto-scaling service.",
      "Installed Node.js (wasn't on this machine), wired up a real Firebase project, and ran the coach script for real: it correctly said there wasn't enough data yet rather than inventing detail, which is the validation check working as intended.",
      "Found and fixed a real bug during testing: the auth screen's CSS class had `display: flex` set unconditionally, which silently beat the native `[hidden]` attribute, so hiding it after sign-in never actually worked until an explicit `[hidden] { display: none !important; }` rule was added.",
      "Caught a near-miss while deploying this devlog's own site: almost pushed a stale local copy of Project World over the real GitHub repo, which already had 18 commits of work (this site's own recent rounds) that weren't reflected in the local folder. Recovered by re-cloning the real repo as the source of truth before pushing anything."
    ],
    misreads: [
      "When I said other people would use this, the AI's first instinct was a \"bring your own AI account/API key\" design, which is the opposite of what I wanted - tracking health stuff is already a hassle, and I wanted it to just work for anyone who signs in, not add more setup friction. Fixed by keeping one shared, free mechanism (the script loops over everyone) instead of pushing setup or cost onto other users."
    ]
  },
  {
    date: "2026-10-19",
    artifact: "Shelf Scanner",
    title: "Round 14: sort the Books & Manga shelf",
    items: [
      "Added a sort control above the shelf - Custom order (the existing drag order), Alphabetical, Date added, or Author - each flippable to go the other direction with one button. Remembers the choice per device since it's just how I'm looking at the shelf, not something that needs to sync.",
      "Author didn't exist as a field before this - added it to the add/edit form, and the lookup now pulls it from Open Library automatically on an ISBN search.",
      "Dragging a cover while sorted some other way (like Alphabetical) now adopts whatever order is on screen as the starting point for the drag, then switches back to Custom - so the drop lands exactly where I put it instead of snapping back or doing nothing.",
      "Verified against my real collection: alphabetical correctly put 'It' before 'Wizard's First Rule', flipping the direction reversed it, and dragging while sorted by Date Added correctly switched to Custom and survived a full reload. Removed the one test entry afterward."
    ]
  },
  {
    date: "2026-10-18",
    artifact: "Shelf Scanner",
    title: "Round 13: bigger covers, breathing room between shelf rows",
    items: [
      "Two quick follow-ups after actually using the new shelf for real (Demon Slayer, Wizard's First Rule): the covers read too small, so scaled them up from 64x100px to 92x142px, same proportions. Separately, when a shelf had enough books to wrap to a second row, the row below sat flush against the plank above it - added a gap between wrapped rows so books don't look like they're touching the shelf above them.",
      "Verified both against the real shelf without touching any real entries."
    ]
  },
  {
    date: "2026-10-18",
    artifact: "Shelf Scanner",
    title: "Round 12: visual bookshelf for Books & Manga",
    items: [
      "First real Layer 2 piece - moved Books & Manga off the grid everything else uses and onto something that actually looks like a shelf. Explored a few directions as design mockups first instead of guessing straight into code: a classic wood shelf with loosely leaning covers, a cartridge-rack take on the Famicom theme, a tight packed ledge, and a hybrid.",
      "Looked at Shelfy, a real book-tracking app, for reference and borrowed its tightly-packed, no-gap covers on a wood-plank shelf row - but skipped its decorative mixed-in photos and props since I didn't want random images between my books and manga.",
      "Covers now sit edge to edge on a wood-plank row, split into separate Books and Manga sections instead of one mixed shelf. Since nothing on a saved item recorded which it was, added a Book/Manga toggle when adding or editing one, defaulting from a signal Open Library actually provides for manga editions - always changeable either way.",
      "Added real drag-and-drop reordering: press and hold a cover to pick it up, drag it over another cover in the same section, drop it there. Built this by hand instead of using the browser's built-in drag-and-drop, which doesn't work on touchscreens at all - this only ever runs on a phone.",
      "Comics keeps its old series-grouped grid untouched - this new shelf is Books & Manga only, since 300+ issues of the same comic series doesn't fit a flat packed shelf the way a couple copies of a book does.",
      "Verified against my real collection: searched a real manga ISBN and a real book ISBN and confirmed the toggle defaulted correctly both times, dragged a book into a new position and confirmed it survived a full reload, then removed all the test entries and confirmed Comics, Figures, and Games were untouched."
    ]
  },
  {
    date: "2026-10-18",
    artifact: "Shelf Scanner",
    title: "Round 11: duplicate warning + editing an item",
    items: [
      "With 300+ comics it's easy to scan or search the same thing twice without noticing, so added a non-blocking warning - 'You already have this in your collection' - on the confirm screen and live while typing in manual entry. It still lets you add it anyway, since sometimes a second copy is intentional.",
      "Added an Edit button to every item's detail screen, since before today the only options after saving something were Remove, Move, or toggling its status - no way to fix a typo in the title or swap the cover without deleting and starting over.",
      "Verified both against my real collection: triggered the duplicate warning on a figure I actually own, edited its notes and confirmed the change survived a full reload before reverting it, then added a real test book, confirmed the duplicate warning fired on a second search for it, and removed the test entry."
    ]
  },
  {
    date: "2026-10-18",
    artifact: "Shelf Scanner",
    title: "Round 10: fixed the add-item sync bug",
    items: [
      "Tracked down the bug from last round where adding an item right as sync refreshes could make it vanish - turned out to be two separate bugs, not one.",
      "The sync code was replacing my whole local list with whatever Firestore last sent, with no regard for a change still in flight from the same session - so an add or delete that hadn't finished saving yet could get wiped out or brought back by a refresh that didn't know about it yet. Fixed by tracking in-flight changes and protecting them until their own save actually confirms.",
      "Testing that fix immediately showed the real reason books were vanishing: it wasn't a timing issue at all - the security rules on the shared database still only recognized the old category list and had never been updated for Books, so every single save from that category was being rejected outright, not just sometimes. Added Books to the allowed list and redeployed the rules.",
      "Verified for real this time: added a book, reloaded the page completely, and confirmed it was still there - meaning it actually reached the shared database, not just this one device. Deleted the test entry afterward and reloaded again to confirm the real collection was left clean."
    ]
  },
  {
    date: "2026-10-18",
    artifact: "Shelf Scanner",
    title: "Round 9: split Books & Manga out of Comics",
    items: [
      "Realized I have a plain book collection too, so manga is moving out of Comics into a new Books & Manga category instead of staying lumped in with western comics.",
      "Books & Manga supports all three ways I wanted: scan the barcode (a book's barcode is its ISBN, so this reuses the same Open Library lookup as the typed ISBN search - the general UPC database resolves books badly), type the title in manually, or search by ISBN. Comics goes back to being just western comics, searched by title through ComicVine.",
      "Both categories keep the Have It / Want It / Read It shelves from before - that logic used to be hardcoded to comics only, now it runs off a shared list so adding Books didn't mean duplicating it.",
      "There's no way to tell an existing comic entry was actually manga versus a western comic (both were saved the same way before today), so old items can't be auto-sorted - added a 'Move to Books & Manga' / 'Move to Comics' button on each item so I can reassign the manga ones by hand instead.",
      "Found a real bug while testing, not caused by this change: adding an item right as the phone/laptop sync refreshes can make it vanish if the save hasn't finished yet. Confirmed nothing was actually lost from the real synced collection, and logged it to fix separately later."
    ]
  },
  {
    date: "2026-10-18",
    artifact: "Shelf Scanner",
    title: "Round 8: ISBN search for Comics & Manga",
    items: [
      "Manga and graphic-novel volumes carry a real ISBN-13 barcode on the back cover, separate from the barcode path comics already skip - added a 'Search by ISBN' option next to Enter Manually for that category.",
      "First tried Google Books for the ISBN lookup since it's free and keyless, but its anonymous quota turned out to be exhausted globally (confirmed by hitting its API directly and getting a quota error, not something fixable on my end) - switched to Open Library instead, which is also free and keyless and built specifically for ISBN lookups.",
      "Verified end to end: searched a real ISBN, got back the title, real cover art, and year, added it to the collection, and confirmed it showed up correctly before removing the test entry."
    ]
  },
  {
    date: "2026-10-17",
    artifact: "Shelf Scanner",
    title: "Round 7: comic shelves, collection search, ordering fixes",
    items: [
      "Comics & Manga now has three shelves - Have It / Want It / Read It - instead of one mixed grid, since scrolling 300+ comics in one list to check whether I already own something doesn't work.",
      "Added a search box over every category's grid so I can actually find something already in a large collection instead of scrolling.",
      "Found and fixed two real bugs while testing: ComicVine was sorting issue numbers as text (1, 10, 11, 12, 2...) instead of numerically, and separately was silently cutting off long-running series at the first 100 issues fetched (caught on a 205-issue Green Lantern run) - now paginated up to 500 issues per series.",
      "Centered the category tabs row and relabeled it Comics & Manga, since it looked like manga had been dropped rather than merged in."
    ]
  },
  {
    date: "2026-10-17",
    artifact: "Shelf Scanner",
    title: "Round 6: Shelf Scanner restyle + cache fix",
    items: [
      "Replaced the dark/neon look with a retro Japanese Famicom box-art theme (cream background, Famicom-red header with a sunburst, a bold Japanese-gothic display font, thick black borders, game-cartridge-style grid tiles) - landed on it after previewing several other directions as mockups first and getting feedback on each.",
      "Verified movie barcode scanning actually works with a real Blu-ray UPC, which had never specifically been tested before.",
      "Found and fixed a real bug: the service worker was caching the app cache-first, which kept serving an old stale version of the site even after deploying updates, requiring a manual force-quit-and-reopen of the browser to see changes. Switched it to network-first, which always fetches the latest version when online."
    ]
  },
  {
    date: "2026-10-09",
    artifact: "Project World (this site)",
    title: "Round 4: new character sprite and green background",
    items: [
      "Replaced the guide with the exact sprite image I supplied (cut out of its blue background): big spiky hair, brown glasses, a navy tee, brown shorts, and gray sneakers. He still blinks and looks around; his eyes are redrawn on top of the picture.",
      "Changed the page background to the same dark green as the title plate.",
      "Still to do: sound effects (I will supply the audio), then the zoom-in worlds."
    ],
    misreads: [
      "The AI kept redrawing my character by hand and it never matched the picture I gave it. It only got right when I told it to use the actual image, and to show me a preview before putting it in the site."
    ]
  },
  {
    date: "2026-10-09",
    artifact: "Project World (this site)",
    title: "Round 3: handheld look, new character, intro",
    items: [
      "Changed the colors to an old handheld console: gray shell, dark screen bezel, maroon buttons, green screen text, and a teal background. No more purple or orange.",
      "Made the game screen as wide and tall as the Spidey Tracker's, so it fills the page like theirs does.",
      "Redrew the guide from a reference sprite I picked: skinny, spiky anime hair, big eyes, glasses, and no facial hair.",
      "Gave the guide animation: he blinks and looks around.",
      "Added a boot-up intro: the guide drops in, a welcome message types out, a loading bar fills, then PRESS START.",
      "Still to do: sound effects (I will supply the audio), then the zoom-in worlds."
    ],
    misreads: [
      "The AI copied my selfie too literally and gave the character a beard and a heavier build. I wanted a skinny anime-style character with spiky hair, like the sprite I showed it.",
      "The AI picked purple and orange/gold colors I did not like. I asked for a gray handheld-console look instead."
    ]
  },
  {
    date: "2026-10-09",
    artifact: "Project World (this site)",
    title: "Round 2: feedback after deploying",
    items: [
      "Moved the guide character to the bottom-left corner so his speech bubble stops covering the map.",
      "Redrew the guide to look like me, based on a photo: swept dark hair, tortoiseshell glasses, mustache and goatee, black tee, backpack straps.",
      "GitHub and LinkedIn now live only inside About Me, and I removed them from the menu.",
      "New color scheme (carved wood frame, plum night sky, gold buttons) so it no longer looks like the Spidey Tracker. The map water stays blue.",
      "Added this dev log to the site.",
      "Still to do: sound effects (I will supply the audio), then the zoom-in worlds."
    ],
    misreads: [
      "The AI used the ? button for an About panel. I wanted it to explain how to use the site, so it now opens a how-to panel and About Me lives in the menu."
    ]
  },
  {
    date: "2026-10-08",
    artifact: "Project World (this site)",
    title: "Day 1: interview, plan, and Layer 1",
    items: [
      "Started by having the AI interview me one question at a time: who the site is for (professors now, employers later), what jobs I want (undecided), and what to show (only the five course artifacts for now).",
      "Picked the look: a playful, old-video-game map inspired by the Spidey Tracker app from Spider-Man: Brand New Day. I sent screenshots so the AI could see the pixel frame, pins, and slide-out menu.",
      "Chose a custom drawn map instead of Google Maps to avoid API keys and billing before the deadline.",
      "Agreed on a layered plan: Layer 1 is the map, pins, and cards; Layer 2 is zooming into a themed world per project; Layer 3 is building each world as I finish its artifact.",
      "Moved my platform fighter idea to Artifact 5, because Artifact 3 needs an AI model working inside the app. Artifact 3 became the learning improver.",
      "Built Layer 1: five islands, pins, card popups, a menu, a ticker, and an About panel. Deployed it on GitHub Pages."
    ]
  }
];
