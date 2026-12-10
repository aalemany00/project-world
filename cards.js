// ============================================================
//  PROJECT WORLD - the five artifact cards
//  This is the ONLY file you need to edit when you finish an artifact.
//
//  For each card:
//    status:     "shipped"     -> green pin (finished)
//                "in-progress" -> yellow pin (built, but not done yet)
//                "rumored"     -> red pin (still just an idea)
//    title:      name of what you built
//    link:       URL to what you built ("" if there isn't one yet)
//    reflection: a few sentences on how it went and what you learned
//    idea:       brainstorm text shown while status is "rumored"
//    theme:      colour of the island (see THEMES in main.js)
//    x, y:       pin position on the map, in percent
//
//  Layer 2 (later): each card will also get a "scene" for its
//  zoomed-in world with NPCs. The "theme" key is the hook for that.
// ============================================================

window.SITE = {
  title: "PROJECT WORLD",
  name: "Adrian Alemany",
  tagline: "CS student at UW Tacoma | Java, Python | Washington",
  about: [
    "I write clean, maintainable software that solves real problems. I'm strongest in Java and Python, and I'm learning JavaScript to broaden the tools I bring to a project.",
    "I like working with teams, trading ideas, and iterating. Right now I'm sharpening my fundamentals: testing, debugging, version control, data structures and algorithms.",
    "Outside of code I collect video games and comic books. This site is my map: every artifact I build this quarter gets its own island, and eventually its own world."
  ],
  links: [
    { label: "GITHUB", url: "https://github.com/aalemany00" },
    { label: "LINKEDIN", url: "https://www.linkedin.com/in/adrian-alemany-843321277" }
  ]
};

window.CARDS = [
  {
    id: 1,
    name: "Artifact 1: Your Portfolio",
    status: "shipped",
    title: "Project World (this site)",
    link: "./",
    reflection:
      "I built this in a web chat by starting with an interview instead of a prompt, so the AI knew who the site was for before it wrote any code. I designed the map first, then built it in layers so something submittable existed early. I learned that the clearer my goals were up front, the less I had to fix later.",
    idea: "",
    theme: "hub",
    x: 24, y: 58
  },
  {
    id: 2,
    name: "Artifact 2: Something You Will Use",
    status: "shipped",
    title: "Shelf Scanner",
    link: "https://aalemany00.github.io/shelf-scanner/",
    reflection:
      "I built a PWA that scans a barcode or searches by title to catalog my games, figures, comics, and movies, synced between my phone and laptop with Firebase. The barcode scanning turned out to be the hardest part. A live camera feed looked like it should work but failed on iPhone, so I switched to snapping a single photo and decoding that instead. Looking at how a real comic-tracking site organizes its collection pushed me to add series grouping and Have/Want/Read status to the comics side, which taught me that “it runs” and “it’s actually useful” aren’t the same. I learned to verify things myself rather than assume a library or API worked just because the code looked right. Several of the real bugs only showed up once I tested on an actual phone.",
    idea:
      "Scan a barcode with my phone camera, and it pulls the item's name, info, and cover image, then files it into the right category on a visual bookshelf. Built for my video game and comic collection.",
    theme: "cyber",
    x: 47, y: 30
  },
  {
    id: 3,
    name: "Artifact 3: AI Inside It",
    status: "shipped",
    title: "Upkeep",
    link: "https://aalemany00.github.io/upkeep/",
    reflection:
      "I built a health tracker that logs food, gym, water, steps, weight, and vitamins across devices, with a weekly AI coaching note. Firebase was the most confusing part — I'd barely touched it in Artifact 2, so this time I actually had to understand Auth and Firestore instead of just following steps. The AI coach was trickier: every example I found online ran its AI feedback through a paid API key, and I didn't want to build something that only worked if I kept paying for it. That mattered even more once I realized classmates and friends might use this too — giving everyone their own AI account would mean someone eventually has to pay for it. Claude actually misread me here: it assumed I wanted everyone supplying their own setup, when what I actually wanted was pure convenience — tracking health stuff is already a hassle, and I didn't want to add more friction on top of it. We landed on one script, run by me, that generates everyone's note instead.",
    idea:
      "A health tracker for food/calories/protein, gym workouts, water, steps, weight, and vitamins, synced across devices. Every week, Claude Code reads your logged data (headless, no API key) and writes back a short coaching note on what's working and what to try next.",
    theme: "ocean",
    x: 73, y: 62
  },
  {
    id: 4,
    name: "Artifact 4: For Someone Else",
    status: "shipped",
    title: "CouchCrew",
    link: "https://couch-crew.vercel.app",
    reflection:
      "I built CouchCrew with Henry and John — a watch-party site for people who can't be in the same room: synced YouTube playback, chat, mic/camera, and screen share, all in one link. The real test case is me and my long-distance partner. We split the work into three pieces (rooms/chat, video, watch-sync) and PR'd into one shared repo instead of three separate codebases, which meant actually dealing with collisions — Henry and I independently built the same server endpoint for video rooms on separate branches before either of us knew, and I had to pick one implementation (his, since it handled a race condition mine didn't) and resolve the conflict by hand. The biggest surprise was Daily.co, the video service we picked first: it advertised a free tier but still required a credit card on the account just to use it at all, which I only found out after our video calls started failing in production. Rather than hand a teammate that card risk, I switched the whole team to Jitsi Meet's public server instead, which needs no account at all — a reminder that \"free\" and \"no setup\" aren't the same claim. I also looked into syncing Netflix/Hulu directly and confirmed it's blocked by DRM, so screen-share is the fallback for anything outside YouTube. Once the core worked, I pushed the look further than the assignment needed — a retro drive-in theater shell with genre-based room themes and a few hidden interactions — because a tool I'll actually keep using with my partner should feel like somewhere, not just work.",
    idea: "",
    theme: "dusk",
    x: 60, y: 82
  },
  {
    id: 5,
    name: "Artifact 5: The Moonshot",
    status: "in-progress",
    title: "TomeAndTile",
    link: "https://github.com/Henry-theBinaryBuddies/TomeAndTile",
    reflection:
      "I'm building this one with Henry and John: a virtual tabletop for running D&D sessions, with real-time video, dice, and a map/token renderer, built contracts-first so our three areas (server and rules, the web client, and my piece — importers and the video module) can't drift out of sync with each other. I own integrations and web/media/, so I had Claude build an importer field map for a monster-stat-block tool, a pipeline that inspects uploaded map and token images, and the video/voice client wrapper around LiveKit — which now also handles picking a device, reading track state, and, after Henry's first real call against LiveKit Cloud turned up two real bugs (the same login joining from two browsers fighting over one connection, and a video tile that skipped straight past \"waiting for video\"), classifying a disconnect properly instead of just retrying forever. I then had Claude build the Creature Cauldron importer itself end to end — reading an exported monster file into our creature format, then turning its actions and spells into real abilities — which green CI alone didn't prove safe: Henry's manual review found two real overflow crashes and a couple of inputs the server would've rejected anyway, all from hand-crafted bad input my own tests never thought to try. Most recently, a pull request that had been sitting green went un-mergeable once the main branch moved on without it, and merging it back in surfaced a real bug where a chunk of my video code had silently reverted to an older version — caught only because CI's type-check failed, not because the merge itself flagged anything. Right now, a player can already join a table's scene, see the party's health and conditions update live, take a real turn in a running encounter with attacks, saves, damage and healing actually resolving, and join the table's video/voice call from the browser with a working mic/camera picker — the camera feed itself landing in that call is the next real milestone, not done yet. Henry's since handed out two more end-of-quarter tasks (a demo campaign seed, a real-device call check); I had Claude build what it honestly could on the first and leave the map and the monster data as clearly flagged open items instead of faking either. Since then I had Claude clear two full rounds of Henry's review on both pull requests — ability-id collisions, signed dice strings, and three more real reconnect bugs (a storage read that could throw and silently block joining, a status flag that flashed false mid-backoff, a device refresh that could wipe the list on an all-empty read) — plus two follow-up asks before Henry would merge the video one: stop remembering the camera choice across a reload, and stop one idle browser tab's autosave from undoing a real change made in another tab, the second proven with a test running two clients against one shared storage. Both merged. I reviewed and approved Henry's demo-campaign pull request too, then hit something outside any of our code: GitHub Actions stopped running across the whole repo, which I confirmed through the API and Henry confirmed independently — no pull request can finish merging while a required check can never complete, and I decided against forcing it through with an admin override just to inflate how much looked merged. On the one thing a grader asked me to track this week — whether the camera feed itself reaches the call — I don't have a real answer: this round made joining and reconnecting more reliable, but nobody has confirmed a live camera track actually lands on the other end on a real device, so that stays open instead of getting quietly marked done. Still mid-build, with milestones through December.",
    idea: "",
    theme: "dark",
    x: 84, y: 24
  },
  {
    id: 6,
    name: "Extra Artifact: Build Another Artifact",
    status: "shipped",
    title: "OS Quest",
    link: "https://aalemany00.github.io/os-quest/",
    reflection:
      "A study game for my TCSS 422 (Operating Systems) class: flashcards, quizzes, matching, and two things I actually wanted to see work — a scheduler simulator that computes FIFO/SJF/STCF/RR/MLFQ schedules for real instead of having hand-typed answers, and a step-through race-condition visualizer. I kept adding to it all quarter as new lectures landed instead of building it once and walking away, which is closer to how I actually study than any of my other artifacts. The profile system turned into its own small project — once I realized I'd use this on more than one device, I added export/import, then swapped file-based sync for a copy-paste code because the file picker was more friction than it was worth, then added an optional PIN so a shared-computer profile can't just be clicked open. The most useful bug was a dead-end: the Readings tab had no way back to the hub, which only showed up because I was actually using the thing to study, not just testing that it loaded.",
    idea: "",
    theme: "amber",
    x: 15, y: 20
  },
  {
    id: 7,
    name: "Extra Artifact: Build Another Artifact",
    status: "shipped",
    title: "Think in Spanish",
    link: "https://aalemany00.github.io/think-in-spanish/",
    // TODO (Adrian): write this in your own words — not mine to draft. A few
    // things the log actually backs up, if you want a starting point: the
    // dialect picker covering all 21 Spanish-speaking regions with Puerto
    // Rico/Mexico/Spain built out in real depth; the AI tutor (Groq) that
    // corrected a real ser/tener mistake and turned it into flashcards
    // automatically; real ElevenLabs voices for shadowing (hit ElevenLabs'
    // own paid-plan wall on the Voice Library, worked around it with
    // free-tier Voice Design + premade voices instead of paying); a real
    // multi-year roadmap (7 levels, 45 topics) you asked for after Lesson 1
    // felt too shallow, built level by level with parallel agents and every
    // lesson's Spanish hand-reviewed before merging; Culture, Immersion,
    // Translate, and Journal pillars, plus a Reference quick-grammar/reading
    // list and a private Library of 31 research-backed textbooks/readers/
    // the public-domain FSI Puerto Rico audio course, reachable without the
    // repo ever going public; a dialect-mismatch safeguard that flags
    // Puerto Rico-specific content (lesson examples, library sources,
    // reading-list books) to anyone studying a different dialect, with a
    // real Keep/Remove choice; and a same-day rearchitecture off Firebase
    // Cloud Functions/Storage onto a free Cloudflare Worker + per-device
    // storage once you said no to ever putting a card on file — meaning the
    // tutor, premium voices, and book uploads all ended up genuinely live
    // on the deployed site, not local-only, with zero paid services
    // anywhere.
    reflection: "",
    idea: "",
    theme: "caribbean",
    x: 88, y: 85
  }
];
