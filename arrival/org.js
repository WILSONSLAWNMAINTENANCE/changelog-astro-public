/* The arrival config of the AstroLog of Wilson's Lawn Maintenance, read by arrival.js (kit v1.7.1).
   Served by this AstroLog itself (https://wilsonslawnmaintenance.github.io/changelog-astro-public/arrival/):
   the site draws its own bar its own way and has no /arrival/ folder to share.

   The business is Jeffrey Wilson's, and the business decides everything said about it. Every fact and
   link here is one the business's own pages already show (wilsonslawnmaintenance.github.io and the
   organisation's profile on GitHub). Nothing about any customer, no prices, and no address of any kind
   is copied onto these pages.
   Turned off on purpose: giving and the pledge, a donate page, Gravatar, any analytics and the pointer
   trail. English only: no language list, so the kit never asks for a language pack.
   Strings shown in the guide and the windows may hold simple HTML. */
(function () {
  var ROOT = "https://wilsonslawnmaintenance.github.io";
  // This AstroLog's own pages, root-relative: the kit is served from the same origin, so these work
  // the same in local preview and on GitHub Pages.
  var LOG = "/changelog-astro-public";
  var GH = "https://github.com/WILSONSLAWNMAINTENANCE";
  var FB = "https://www.facebook.com/WilsonslawnmaintenancePA/";
  var READING = ROOT + "/reading-room-public/";
  var PROCEDURES = GH + "/ops-standard-operating-procedures-public";
  // Shades of the site's own greens, and its sun: the guide's progress mark, one per step.
  var GREENS = ["#65a30d", "#4d7c0f", "#84cc16", "#365314", "#a3e635", "#3f6212", "#bef264", "#f59e0b"];

  // Anyone without a GitHub picture gets the home's own small mark: a sprout over mown rows (the
  // site's favicon). No initials are guessed from a name, and no picture is fetched from anywhere.
  function sproutAvatar() {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" fill="#365314"/>' +
      '<rect y="24" width="8" height="8" fill="#4d7c0f"/><rect x="8" y="24" width="8" height="8" fill="#65a30d"/>' +
      '<rect x="16" y="24" width="8" height="8" fill="#4d7c0f"/><rect x="24" y="24" width="8" height="8" fill="#65a30d"/>' +
      '<g transform="translate(5 2) scale(.92)" fill="none" stroke="#ecfccb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/>' +
      '<path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/>' +
      '<path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></g></svg>'
    );
  }

  // The site follows the visitor's device: a light ground by day, a night ground when the device is
  // dark. These pages start the same way, until the visitor picks a scheme in the drawer.
  var deviceIsDark = false;
  try {
    deviceIsDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  } catch (e) {}

  window.ARRIVAL = {
    org: {
      short: "Wilson's Lawn Maintenance",
      name: "AstroLog",
      motto: "Everything done to the business's home on GitHub, in plain words.",
      about:
        "Wilson's Lawn Maintenance does lawn care in Glen Rock, PA and across York County: mowing, mulch beds, landscaping, firewood, and snow removal when the season turns. The business is Jeffrey Wilson's. Its home on GitHub was set up as a gift by Jeff's brother and is kept ready for the day the business wants it. This record says what was done to that home, and when. The business decides what stays.",
      mark: { src: LOG + "/assets/favicon.svg" },
      home: {
        label: "wilsonslawnmaintenance.github.io",
        href: ROOT + "/",
        text: "The business's front door on GitHub: how to reach it, a check-in for the crew, and what your lawn needs this month.",
      },
      welcomeNote: null,
      welcomePlaceholder: "Kept for the business: a few words of welcome, in its own words.",
    },

    storage: { key: "wilsonslawn-astrolog" },

    // The site's own two grounds: its day (a pale-green ground, lime and deep green) and its night.
    modes: [
      { id: "day", name: "Day", note: "The site's own day: a pale-green ground, deep-green words, lime.", swatch: ["#f7fbf0", "#4d7c0f"], calm: true },
      { id: "night", name: "Night", note: "The site's own night: a dark ground, light words, bright lime.", swatch: ["#0b0f08", "#a3e635"], dark: true },
    ],
    defaultMode: deviceIsDark ? "night" : "day",

    // Reading mode: one tap for Day, nothing moving, more contrast and a comfortable line length.
    reading: { light: "day" },

    news: { sources: [LOG + "/latest.json"] },

    // Nothing drifts behind these pages. Steady only lets menus and windows open with a short movement.
    motions: [
      { id: "still", name: "Still", icon: "pause", note: "Nothing moves unless you touch it." },
      { id: "steady", name: "Steady", icon: "wind", note: "Menus and windows open with a short movement, and a new entry is marked with a brief glow." },
    ],
    defaultMotion: "steady",
    stillMotion: "still",

    // No trail behind the pointer: the site has none either.
    cursor: false,

    wedges: GREENS,

    // No Gravatar for anyone (no domain listed), and no email is ever hashed into a page.
    avatar: { shape: "circle", roleDomains: [], svg: sproutAvatar },

    // No donate page and no pledge: nothing here takes money or books a job.
    essentials: { donate: false },
    give: { enabled: false },

    nav: {
      label: "Wilson's Lawn Maintenance",
      fold: 1100,
      items: [
        { id: "portal", label: "The site", icon: "house-line", href: ROOT + "/", priority: 1, note: "wilsonslawnmaintenance.github.io" },
        { id: "porch", label: "Porch", icon: "door-open", href: LOG + "/", exact: true, priority: 1, note: "This record's front door" },
        { id: "changelog", label: "Changelog", icon: "clock-counter-clockwise", href: LOG + "/changelog", priority: 3, note: "What changed, newest first" },
        { id: "library", label: "Library", icon: "books", href: LOG + "/library", priority: 2, note: "How it works" },
        { id: "ledger", label: "Ledger", icon: "scroll", href: LOG + "/ledger", priority: 2, note: "Every public change, in plain words" },
        { id: "map", label: "Map", icon: "map-trifold", href: LOG + "/map", priority: 2, note: "Every place, with a picture of each" },
        {
          id: "business",
          label: "The business",
          icon: "plant",
          priority: 3,
          items: [
            { id: "contact", label: "Reach the business", icon: "chat-circle-text", href: ROOT + "/", open: "contact", note: "The ways the business already uses" },
            { id: "facebook", label: "Facebook", icon: "facebook-logo", href: FB, note: "The business's own page" },
            { id: "lawn", label: "Your lawn this month", icon: "calendar-blank", href: ROOT + "/lawn/", note: "A month-by-month card, plainly general" },
            { id: "employees", label: "Employees: check in", icon: "clipboard-text", href: ROOT + "/employees/", note: "What to read first, in order" },
          ],
        },
        {
          id: "about",
          label: "About",
          icon: "info",
          priority: 1,
          items: [
            { id: "roadmap", label: "Roadmap", icon: "path", href: LOG + "/roadmap", note: "What could come next. The business's call" },
            { id: "sustainability", label: "Sustainability", icon: "plant", href: LOG + "/sustainability", note: "What keeps these pages running" },
            { id: "reading", label: "Reading room", icon: "stack", href: READING, note: "For visitors: only what an owner lists" },
            { id: "procedures", label: "Procedures", icon: "list-checks", href: PROCEDURES, note: "The procedures listed for visitors" },
            { id: "github", label: "GitHub", icon: "github-logo", href: GH, note: "Wilson's Lawn Maintenance on GitHub" },
          ],
        },
      ],
    },
    footer: {
      label: "Wilson's Lawn Maintenance, all the ways around",
      groups: [
        { label: "Explore", icon: "compass", items: ["portal", "porch", "changelog", "library", "ledger", "map"] },
        { label: "The business", icon: "plant", items: ["contact", "facebook", "lawn", "employees"] },
        { label: "About this record", icon: "wrench", items: ["roadmap", "sustainability", "reading", "procedures", "github", { id: "guide", label: "Welcome guide", icon: "signpost", href: "#welcome", open: "guide" }] },
      ],
      note: "Kept ready as a gift by Jeff's brother. The business decides what stays. Code MIT, words CC BY-SA 4.0. The Wilson's Lawn Maintenance name, logo and tagline are the business's own. Nothing here is needed to book a job.",
    },

    // One window for every way to reach the business: links to its own pages only. No address is
    // copied onto these pages. intercept: false, so a plain link to Facebook goes straight there.
    contact: {
      title: "Reach the business",
      intro: "Call, email or message the way you always have. Every way here opens a page of the business's own, and no address is copied onto these pages.",
      intercept: false,
      paths: [
        { kind: "page", label: "The site: Reach the business", icon: "house-line", href: ROOT + "/", action: "Open the site", note: "The business's own contact lines, on its front door." },
        { kind: "page", label: "Wilson's Lawn Maintenance on Facebook", icon: "facebook-logo", href: FB, action: "Open Facebook" },
        { kind: "github", label: "Wilson's Lawn Maintenance on GitHub", href: GH, action: "Open the business's home on GitHub", note: "The organisation page, and every room of the home." },
      ],
    },

    dock: { scroll: true },

    record: {
      intro: "This AstroLog has two halves.",
      share:
        "Sharing one change? Every entry and every write-up has its own preview card. Paste its link into a message and it arrives with its title and summary. The <strong>Copy a link</strong> button under each one does the copying.",
      changelog: {
        name: "The changelog",
        text: "Every change to the business's site and to its home on GitHub, newest first. Each entry opens with a one-line summary, with the full story folded underneath.",
        href: LOG + "/changelog",
        label: "Read the changelog",
      },
      library: {
        name: "The library",
        text: "Longer write-ups on how these pages are built and why. The changelog says what changed; the library explains how it works.",
        href: LOG + "/library",
        label: "Open the library",
      },
      ledger: {
        name: "The ledger",
        text: "Every public change to the code of the business's home on GitHub, in plain words: grouped by day and by kind, and linked to the change itself. For anyone who'd rather not open GitHub. It refreshes every day.",
        href: LOG + "/ledger",
        label: "Open the ledger",
      },
    },

    sites: {
      portal: {
        name: "wilsonslawnmaintenance.github.io",
        what: "The business's front door on GitHub: how to reach it, a check-in for the crew, and what your lawn needs this month.",
      },
      astrolog: {
        name: "The AstroLog of Wilson's Lawn Maintenance",
        what: "This AstroLog is the plain-words record of everything done to the business's home on GitHub since it was set up: what changed, when, and why.",
      },
    },

    guide: {
      // Six steps and the way back to the site. No community step: these pages name no community.
      order: ["welcome", "record", "search", "light", "motion", "people", "home"],
      light: {
        text: "These pages wear the site's own two grounds: Day, a pale-green ground with deep-green words, and Night, a dark ground with bright lime. They start the way your device is set, and you can choose either here.",
      },
      motion: {
        text: "Choose how much moves, how large the text is, and whether you'd like more contrast for reading.",
      },
      people: {
        text: "Every entry says who did the work. So far that is Christopher W, Jeff's brother, with Alfred (Claude Code), an AI helper. When Jeff or anyone the business invites makes a change, they're credited the way they choose.",
        fine: "Nobody's picture or email is used here: everyone gets the sprout.",
      },
    },
    guideFinale: "You've seen every part. Come in.",

    words: {
      enter: "Come in",
      welcomeAgainNote: "The scheme, motion and contrast can be chosen again at any time: Welcome, at the foot of every page and in the cookie's card, opens this choice again.",
      light: "Scheme",
      drawer: "Scheme & motion",
      lightTitle: "Pick a scheme",
      contact: "Reach the business",
      nothing: "Nothing matches yet. Try a month, a name, or the word scheme.",
      readingNote: "One tap for the calmest page: Day, nothing moving, more contrast and shorter lines. Tap again to go back to how you had it.",
      motionFine: "In the header, the pause button switches motion off and on in one click{reading}.",
      searchActionsHtml: "Actions: type <em>scheme</em>, <em>still</em> or <em>contrast</em> to change how the page looks.",
      guideAgain: "You can open this guide again any time from the scheme and motion drawer, or by pressing ?",
      searchTip: "Anywhere on these pages, any time: every change, write-up and page, and the pages of the business's site.",
    },

    search: {
      sources: [{ url: LOG + "/search.json" }],
      // The pages of the site, by the names on its own bar (wilsonslawnmaintenance.github.io).
      items: [
        { t: "Home", k: "the site", i: "house-line", h: ROOT + "/", pin: true, x: "home front door wilson's lawn maintenance glen rock york county reach the business" },
        { t: "Your lawn this month", k: "the site", i: "calendar-blank", h: ROOT + "/lawn/", pin: true, x: "lawn month season grass south-central pennsylvania card" },
        { t: "Employees: check in", k: "the site", i: "clipboard-text", h: ROOT + "/employees/", x: "employees crew check in read first access" },
        { t: "Wilson's Lawn Maintenance on Facebook", k: "the business's page", i: "facebook-logo", h: FB, x: "facebook page posts photos reach" },
        { t: "Wilson's Lawn Maintenance on GitHub", k: "GitHub", i: "github-logo", h: GH, x: "organisation organization profile repositories code" },
        { t: "The reading room, for visitors", k: "GitHub", i: "stack", h: READING, x: "reading room public pages" },
        { t: "Procedures, for visitors", k: "GitHub", i: "list-checks", h: PROCEDURES, x: "procedures sop how it is done" },
        { t: "How the site is built", k: "GitHub", i: "code", h: GH + "/wilsonslawnmaintenance.github.io", x: "source code website repository site" },
      ],
    },
  };
})();
