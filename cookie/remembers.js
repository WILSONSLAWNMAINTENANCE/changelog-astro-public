/*
 * What this record of changes remembers: the one list of everything its pages keep on a visitor's device, by its real
 * name in the browser's storage, and every word on the card the cookie in the corner opens. The pattern and its two
 * rules: my-template patterns/the-cookie/README.md (1.1). Everything here is kept by the welcome kit
 * (astro/public/arrival/arrival.js, 1.7), under the key in org.js. Before these pages keep anything new, the name goes
 * here first, and  python3 -I scripts/check-remembers.py .  must still print ok. Written 13 December 2026.
 */
window.REMEMBERS = {
  prefix: "wilsonslawn-astrolog",
  address: "wilsonslawnmaintenance.github.io",
  items: [
    {
      key: "wilsonslawn-astrolog",
      shown: false,
      name: "Your light and motion",
      text: "The light, motion and contrast you chose, reading mode and the size of the words, and that you have seen this record's welcome, so each page arrives the way you left it."
    },
    {
      key: "wilsonslawn-astrolog:visits",
      shown: false,
      name: "Your last visit",
      text: "When these pages were last opened on this device, and what was new then, so the header can show what is new since."
    }
  ],
  answer: {
    key: "wilsonslawn-astrolog:remember",
    shown: true,
    name: "Your answer",
    text: "Kept only if you ask these pages not to remember: the one word “no”. While it is there, they keep nothing else."
  },
  beside: [
    {
      title: "Other pages at this address",
      lead: "The business's site at this address keeps nothing on this device, and neither does its reading room."
    }
  ],
  writers: {
    "astro/public/arrival/arrival.js": "the welcome kit (1.7): keeps the items above, and nothing after “no” or with Global Privacy Control"
  },
  loadsFrom: [],
  words: {
    label: "What these pages remember",
    title: "What these pages remember",
    lead: "Everything these pages keep is kept on this device, in this browser's own storage, under the names below. There is nothing else.",
    sent: "Nothing is sent anywhere. Every file a page needs, the icons and the welcome kit too, comes from this address: there are no trackers, no forms and no cookies. The cookie in the corner is a drawing.",
    ask: "Ask these pages not to remember",
    asked: "Done. These pages have cleared everything above, and from now on they keep only your answer. Every visit starts in their own light, and the welcome is offered once a visit.",
    standing: "These pages have been asked not to remember. They keep only your answer.",
    undo: "Let these pages remember again",
    undone: "These pages remember again: your light and motion as they stand now.",
    signal: "This browser sends the Global Privacy Control signal. These pages take that as the same answer: they have cleared everything above and keep nothing, not even the answer. Every visit starts in their own light, and the welcome is offered once a visit."
  }
};
