// Everything the site says lives in this file. Components only render what is here.
//
// Inside any text, **like this** makes it bold (use it for numbers).
//
// Every optional field hides itself when left out: dates, years, links, stats, badges, and
// contact buttons simply don't render. Never fill a field with a guess.
//
// Images: photos go in /public/photos, logos in /public/logos. Write just the file name.
// A missing photo or logo never leaves a blank slot.
//
// Sources: the Common App activity list, waste-2-taste.org, the RescueLog store listings,
// and each organization's own site or Wikimedia Commons for logos.

/* ---------- Types ---------- */

export type Tone = "tomato" | "butter" | "leaf";
export type DoodleName = "carrot" | "tomato" | "bread" | "whisk" | "handHeart" | "book";

/**
 * wide: show the whole photo as a wide polaroid instead of a square crop (for group shots).
 * focus: which part to keep when the photo is cropped, like "20% 50%" for the left side.
 */
export type Photo = { src: string; alt: string; caption?: string; wide?: boolean; focus?: string };

/** A phrase in the hero line that opens a photo. tone picks the accent for its squiggle. */
export type LinePhoto = { phrase: string; tone: Tone; photo: Photo };

/** A link button. Set badge to show the official App Store or Google Play badge instead. */
export type LinkChip = { label: string; href: string; badge?: "app-store" | "google-play" };

/** proof: a screenshot that backs the stat up. Clicking the stat opens it. */
export type Stat = { value: string; unit?: string; label: string; proof?: Photo };

/**
 * Square tile beside an entry: the logo file if it exists, otherwise the doodle or initials.
 * Logos sit on white with a little padding; set fit to "cover" for square app icons.
 */
export type Mark = { logo?: string; fit?: "cover"; doodle?: DoodleName; initials?: string; tone: Tone };

/** An organization shown as a logo, with its name as the fallback. */
export type Logo = { name: string; href?: string; logo?: string };

export type Entry = {
  id: string;
  role: string;
  org?: string;
  orgHref?: string;
  type?: string;
  dates?: string;
  location?: string;
  mark: Mark;
  summary: string;
  bullets?: string[];
  links?: LinkChip[];
  /** Optional thumbnails. Only photos whose files exist are shown. */
  photos?: Photo[];
  /** Optional row of small organization logos. */
  logos?: Logo[];
};

export type FeaturedEntry = Entry & {
  org: string;
  stats?: Stat[];
  /** Technical details, folded away behind an "Under the hood" button at the bottom of the card. */
  hood?: Hood;
  visual:
    | { kind: "phone"; screens: Photo[] }
    | { kind: "polaroids"; photos: Photo[] }
    | {
        kind: "book";
        cover: Photo;
        title: string;
        subtitle: string;
        author: string;
        /** One inside page, shown slipping out from behind the cover as a preview. Opens in the lightbox. */
        preview?: Photo;
      };
};

/**
 * The technical side of a project. steps: the pipeline in order, with what runs each step.
 * sample: one real run through it, as numbers.
 */
export type Hood = {
  title: string;
  steps: { title: string; body: string; tech: string }[];
  sample?: { label: string; source: string; flow: string[]; note: string };
};

export type Award = {
  /** A short, unique name for this award. */
  id: string;
  name: string;
  /** Link to a page that names Sid, Waste2Taste, RescueLog, or Still Good. */
  href?: string;
  issuer: string;
  year?: string;
  /** One line of context, like "Of 8,000+ entries". */
  context?: string;
  /** Issuer logo in /public/logos. Without one, the issuer's initials show. */
  logo?: string;
  photos?: Photo[];
};

export type AwardCategory = { name: string; tone: Tone; awards: Award[] };

export type PressItem = {
  outlet: string;
  /** "TV", "Podcast", "Article", and so on. */
  kind: string;
  headline: string;
  href?: string;
  date?: string;
  /** Outlet logo in /public/logos. Set logoFit to "cover" for square show art that fills the tile. */
  logo?: string;
  logoFit?: "cover";
  thumbnail?: Photo;
};

export type NavItem = { label: string; href: string; icon: DoodleName };

/* ---------- Site ---------- */

export const site = {
  name: "Sid Sharma",
  // Set to the live domain once DNS is ready, like "https://example.com".
  // Until then, Vercel supplies the deployment URL for link previews.
  url: undefined as string | undefined,
  copyright: "© 2026 Sid Sharma",
};

export const contact = {
  // Shown as "name at domain dot com" and copied on click, so bots can't scrape it.
  email: "sidsharma2027@gmail.com",
  linkedin: "https://www.linkedin.com/in/sid-sharma-8192a0264/",
  // Add a link here to show an Instagram button next to LinkedIn.
  instagram: undefined as string | undefined,
};

// Press hides itself here too whenever the press list is empty.
export const nav: NavItem[] = [
  { label: "Experience", href: "#experience", icon: "whisk" },
  { label: "Press", href: "#press", icon: "tomato" },
  { label: "Recognition", href: "#recognition", icon: "carrot" },
  { label: "Contact", href: "#contact", icon: "bread" },
];

/* ---------- Hero ---------- */

export const hero = {
  name: "Sid Sharma",
  line: "Hi, I'm Sid Sharma, an app developer, food security advocate, and bestselling author working on practical fixes for food waste and hunger through business and technology.",
  // Phrases in the line that open a photo when clicked. One whose file isn't in /public/photos stays
  // plain text.
  linePhotos: [
    {
      phrase: "app developer",
      tone: "leaf",
      // Rendered from the RescueLog card's own phone mockup on this page.
      photo: {
        src: "rescuelog-mockup.png",
        alt: "RescueLog's new pop-up log screen and home screen on two phones",
        caption: "RescueLog",
      },
    },
    {
      phrase: "food security advocate",
      tone: "tomato",
      photo: {
        src: "photo-06.jpg",
        alt: "Sid Sharma and a volunteer holding Whole Foods bags of rescued groceries in the Fort Bend Family Promise pantry",
        caption: "at Fort Bend Family Promise",
      },
    },
    {
      phrase: "bestselling author",
      tone: "butter",
      photo: {
        src: "still-good-cover.jpg",
        alt: "Cover of Still Good: A Cookbook for Forgotten Food",
        caption: "Still Good",
      },
    },
  ] as LinePhoto[],
  // Cropped from photo-05.jpg for now.
  photo: { src: "photo-hero.jpg", alt: "Sid Sharma" } as Photo,
  // Stacked behind the main photo, taking turns in front. One whose file is missing is left out.
  // The pantry and Trader Joe's photos are cropped from photo-06 and photo-01, centered on Sid's face.
  morePhotos: [
    { src: "photo-hero-field.jpg", alt: "Sid Sharma smiling and holding a small microphone outdoors" },
    { src: "photo-hero-pantry.jpg", alt: "Sid Sharma in the Fort Bend Family Promise pantry" },
    { src: "photo-hero-trader-joes.jpg", alt: "Sid Sharma at Trader Joe's, picking up a Waste2Taste donation" },
  ] as Photo[],
};

/* ---------- Logo wall ---------- */

const W2T_PARTNERS = "https://waste-2-taste.org/partners.html";
const NYT_PROOF =
  "https://www.nytimes.com/2026/07/29/learning/on-national-parks-and-brainrot-the-winners-of-week-6-of-our-summer-reading-contest.html";
// The award pages Recognition links to, so an award's logo opens the same page as its entry.
const ANTHEM_ENTRY = "https://www.anthemawards.com/winners/list/entry/waste2taste-waste2taste-737398/";
const POINT_OF_LIGHT_STORY =
  "https://www.pointsoflight.org/daily-point-of-light/meet-the-teen-turning-rejected-groceries-into-real-meals/";
// The UH logo and the research entry open the economics department, where the role is.
const UH_ECONOMICS = "https://www.uh.edu/class/economics/";

// Real working relationships, press, and the organizations behind your awards, mixed so no two
// of a kind sit together. A logo links when there's a page that proves the connection.
export const logoWall = {
  label: "worked with & featured by",
  logos: [
    {
      name: "KPRC 2 Houston",
      href: "https://www.click2houston.com/news/local/2026/08/29/2-helps-you-17-year-old-sugar-land-teen-making-a-positive-impact-by-recycling-food-from-local-grocery-stores/",
      logo: "kprc2.svg",
    },
    { name: "Trader Joe's", href: W2T_PARTNERS, logo: "trader-joes.png" },
    { name: "The New York Times", href: NYT_PROOF, logo: "nyt-wordmark.svg" },
    { name: "Whole Foods Market", href: W2T_PARTNERS, logo: "whole-foods.png" },
    { name: "Points of Light", href: POINT_OF_LIGHT_STORY, logo: "points-of-light.svg" },
    { name: "H-E-B", href: W2T_PARTNERS, logo: "heb.svg" },
    {
      name: "Simple Acts, Big Impact",
      href: "https://podcasts.apple.com/us/podcast/food-waste-to-food-recovery-sids-waste2taste-story/id1641520893?i=1000790005401",
      logo: "simple-acts-big-impact.jpg",
    },
    { name: "Anthem Awards", href: ANTHEM_ENTRY, logo: "anthem-awards.svg" },
    { name: "Second Servings", logo: "second-servings.jpg" },
    { name: "University of Houston", href: UH_ECONOMICS, logo: "uh.svg" },
    { name: "National Speech & Debate Association", logo: "nsda.png" },
    { name: "Second Mile Mission Center", logo: "second-mile.png" },
    { name: "RE/MAX Commercial", href: "https://www.remaxcommercial.com", logo: "remax-commercial.png" },
    {
      name: "Literary Titan",
      href: "https://literarytitan.com/2026/08/23/still-good-a-cookbook-for-forgotten-food/",
      logo: "literary-titan.png",
    },
    { name: "Fort Bend Family Promise", href: W2T_PARTNERS, logo: "fort-bend-family-promise.jpg" },
    { name: "Disha USA", logo: "disha-usa.png" },
    { name: "National Food Recovery Association", href: "https://www.nationalfoodrecoveryassociation.org/", logo: "nfra.jpg" },
  ] as Logo[],
};

/* ---------- RescueLog sample event ---------- */

// The St. Peter Claver pop-up, as published on rescuelog-mu.vercel.app from the live dashboard.
// RescueLog's "Under the hood" panel and the case-study version both show it.
export const rescueEvent = {
  name: "Pop-Up Distribution · St. Peter Claver",
  org: "Second Servings Houston",
  photos: 20,
  pounds: "1,580",
  value: "$4,804",
  categories: [
    { label: "Produce", pct: 32 },
    { label: "Bakery & Bread", pct: 21 },
    { label: "Shelf-Stable", pct: 20 },
    { label: "Grab-n-Go", pct: 9 },
    { label: "Meat & Poultry", pct: 6 },
    { label: "Other", pct: 12 },
  ],
};

/* ---------- Experience ---------- */

export const experience = {
  kicker: "what I've built",
  title: "Experience",

  featured: [
    {
      id: "rescuelog",
      role: "Founder & Developer",
      org: "RescueLog",
      orgHref: "https://rescuelog-mu.vercel.app/",
      type: "Tool for nonprofits",
      mark: { logo: "rescuelog.png", fit: "cover", doodle: "carrot", tone: "leaf" },
      summary:
        "Volunteering at food banks, I saw that donation weights were guessed by eye and often wrong. So I built a tool where volunteers snap a photo of rescued food and AI estimates the amount. It's on iOS and Android so nonprofits can log from their own devices.",
      stats: [
        { value: "2M", unit: "lbs/yr", label: "of food tracked" },
        { value: "1.7M", unit: "meals", label: "about, each year" },
        { value: "3", unit: "states", label: "where food is tracked" },
      ],
      bullets: ["Generates reports that help orgs cut food waste and win grants", "Partnered with multiple nonprofits"],
      links: [
        { label: "App Store", href: "https://apps.apple.com/us/app/rescuelog/id6770613024", badge: "app-store" },
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.rescuelog.app", badge: "google-play" },
      ],
      // Screens cropped from the App Store listing's screenshots.
      visual: {
        kind: "phone",
        screens: [
          { src: "rescuelog.png", alt: "RescueLog screen for logging a pop-up: take a photo of the food and submit" },
          { src: "rescuelog-2.png", alt: "RescueLog home screen with a new pop-up log button and recent logs" },
        ],
      },
      // The technical side, behind an "Under the hood" button. From the RescueLog repo.
      hood: {
        title: "From a volunteer's photo to an analyzed log in about a minute.",
        steps: [
          {
            title: "Capture",
            body: "A volunteer photographs rescued food in the app. Pop-ups, pantry carts, and gleaning trips each have their own capture mode.",
            tech: "Expo · React Native",
          },
          {
            title: "Estimate",
            body: "Claude's vision model identifies the food, estimates each category's weight, and prices it at retail for the store it came from.",
            tech: "Claude vision · JSON",
          },
          {
            title: "Record",
            body: "Weights, categories, the dollar estimate, and photos land on the staff dashboard. Nobody types anything.",
            tech: "Supabase · Next.js",
          },
          {
            title: "Report",
            body: "One click exports a CSV shaped for grant workbooks, by date, site, and category.",
            tech: "CSV export",
          },
        ],
        sample: {
          label: "One real event",
          source: `${rescueEvent.org} · ${rescueEvent.name}`,
          flow: [`${rescueEvent.photos} photos`, `${rescueEvent.pounds} lbs`, `${rescueEvent.value} retail value`],
          note: "AI estimates, from the live dashboard",
        },
      },
    },
    {
      id: "waste2taste",
      role: "Founder & President",
      org: "Waste2Taste",
      orgHref: "https://waste-2-taste.org",
      type: "501(c)(3) nonprofit",
      location: "15 branches across 7 states, Canada, and the UAE",
      mark: { logo: "waste2taste.png", fit: "cover", doodle: "tomato", tone: "tomato" },
      summary:
        "Led a nonprofit that recovers near-expired food from local grocers and cooks it into meals that safely repurpose it, distributed to people in need through homeless shelters and community organizations.",
      stats: [
        { value: "5,100+", unit: "lbs", label: "of food rescued" },
        { value: "15", unit: "branches", label: "across 7 states, Canada, and the UAE" },
        { value: "40+", unit: "partners", label: "grocers and community orgs" },
      ],
      bullets: [
        "Partners include Whole Foods, Trader Joe's, and ethnic grocers",
        "Member of the National Food Recovery Association",
      ],
      links: [
        { label: "Website", href: "https://waste-2-taste.org" },
        { label: "Instagram", href: "https://instagram.com/waste2taste.usa" },
        { label: "Partners", href: W2T_PARTNERS },
      ],
      // 5 to 7 photos. The caption is handwritten under each polaroid. Photos are cropped
      // square unless marked wide; the second slot is sized for one wide photo.
      visual: {
        kind: "polaroids",
        photos: [
          {
            src: "photo-01.jpg",
            alt: "Sid Sharma and a Trader Joe's crew member holding two bags tagged as Waste2Taste donations",
            caption: "at Trader Joe's",
          },
          {
            src: "photo-07.jpg",
            alt: "Sid Sharma and a volunteer taking a Whole Foods bag from a Whole Foods team member in the store",
            caption: "pickup at Whole Foods",
            wide: true,
          },
          {
            src: "photo-02.jpg",
            alt: "Twelve loaf pans of banana bread batter lined up on a kitchen counter",
            caption: "ready to bake",
          },
          {
            src: "photo-03.jpg",
            alt: "Loaf pans of banana bread baking in an oven",
            caption: "into the oven",
          },
          // Fort Bend sits between the two food-only photos in the top row.
          {
            src: "photo-06.jpg",
            alt: "Sid Sharma and a volunteer holding Whole Foods bags of rescued groceries in the Fort Bend Family Promise pantry",
            caption: "at Fort Bend Family Promise",
          },
          {
            src: "photo-05.jpg",
            alt: "Sid Sharma and two volunteers holding labeled Waste2Taste banana bread loaves in a community center lobby",
            caption: "banana bread, delivered",
          },
          {
            src: "photo-04.jpg",
            alt: "Four foil pans of Waste2Taste banana bread with ingredient labels packed in a car trunk",
            caption: "packed to donate",
          },
        ],
      },
    },
    {
      id: "still-good",
      role: "Author",
      org: "Still Good: A Cookbook for Forgotten Food",
      orgHref: "https://waste-2-taste.org/cookbook.html",
      type: "Self-published book",
      mark: { doodle: "book", tone: "butter" },
      summary: "Published a cookbook of recipes that use expiring food, built from my Waste2Taste work.",
      stats: [
        // Each opens its Amazon screenshot, the same ones waste-2-taste.org/cookbook.html shows.
        {
          value: "#1",
          unit: "new release",
          label: "in Indian Cookbooks on Amazon",
          proof: {
            src: "proof-indian-new-release.jpg",
            alt: "Amazon Hot New Releases in Indian Cooking, Food & Wine, with Still Good at number 1",
            caption: "Amazon Hot New Releases, Indian Cooking",
          },
        },
        {
          value: "Best seller",
          label: "in Indian Cookbooks on Amazon",
          proof: {
            src: "proof-indian-bestseller.jpg",
            alt: "Amazon Best Sellers in Indian Cooking, Food & Wine, with Still Good on the list",
            caption: "Amazon Best Sellers, Indian Cooking",
          },
        },
      ],
      bullets: ["Won the **Literary Titan Silver Book Award**", "**79 pages**. Proceeds fund food rescue"],
      links: [
        { label: "Get the book", href: "https://www.amazon.com/dp/B0H6S6H6C7" },
        { label: "About the book", href: "https://waste-2-taste.org/cookbook.html" },
      ],
      visual: {
        kind: "book",
        cover: { src: "still-good-cover.jpg", alt: "Cover of Still Good: A Cookbook for Forgotten Food" },
        title: "Still Good",
        subtitle: "A Cookbook for Forgotten Food",
        author: "Sid Sharma",
        preview: {
          src: "still-good-banana-bread.jpg",
          alt: "Banana bread recipe page from Still Good showing ingredients, steps, and a sliced loaf",
          caption: "banana bread, page 10",
        },
      },
    },
  ] as FeaturedEntry[],

  moreLabel: "and a few more",

  more: [
    {
      id: "uh-research",
      role: "Quantitative Research Assistant",
      org: "University of Houston",
      orgHref: UH_ECONOMICS,
      type: "Department of Economics",
      mark: { logo: "uh.svg", initials: "UH", tone: "tomato" },
      summary: "Rebuilt the Congressional Budget Office's potential-GDP model in Python.",
      bullets: [
        "Translated the model from EViews to Python",
        "Built a custom forecasting framework on top of it",
        "Published it online with explanations for UH undergraduate courses",
      ],
    },
    {
      id: "remax",
      role: "Summer Intern",
      org: "RE/MAX Commercial Real Estate",
      orgHref: "https://www.remaxcommercial.com",
      type: "Internship",
      mark: { logo: "remax-commercial.png", initials: "RE", tone: "butter" },
      summary: "Sourced commercial properties, cold-called sellers, and ran market reports.",
      bullets: [
        "Worked on software for securely taking notes in internal meetings",
        "Completed real estate license coursework",
      ],
    },
    {
      id: "debate",
      role: "Lincoln-Douglas Captain",
      org: "Debate Team",
      mark: { logo: "nsda-mark.png", initials: "LD", tone: "leaf" },
      summary: "National Lincoln-Douglas competitor.",
      bullets: [
        "District Champion and **2x** State Qualifier",
        "NSDA Student of Premier Distinction",
        "Attended **3-week** NSD summer camp",
        "Coached **15** novices to place at tournaments",
        "Ran the yearly school tournament with **400+** attendees",
      ],
    },
    {
      id: "volunteer",
      role: "Volunteer",
      org: "7 Houston hunger-relief orgs",
      type: "Volunteering",
      dates: "4 years",
      mark: { doodle: "handHeart", tone: "leaf" },
      summary: "Sort, pack, and distribute food. What I saw here inspired RescueLog.",
      logos: [
        { name: "Second Servings", href: "https://secondservingshouston.org", logo: "second-servings.jpg" },
        { name: "Target Hunger", href: "https://www.targethunger.org", logo: "target-hunger.png" },
        { name: "Second Mile", href: "https://secondmile.org", logo: "second-mile.png" },
        { name: "Urban Harvest", href: "https://www.urbanharvest.org", logo: "urban-harvest.png" },
        { name: "Kids' Meals", href: "https://kidsmealsinc.org", logo: "kids-meals.png" },
        { name: "WOW Project", href: "https://www.thewowproject.org", logo: "wow-project.png" },
        { name: "Houston Food Bank", href: "https://www.houstonfoodbank.org", logo: "houston-food-bank.svg" },
      ],
    },
  ] as Entry[],
};

/* ---------- Recognition ---------- */

export const recognition = {
  kicker: "honors & awards",
  title: "Recognition",
  // Awards shown per category before the "See X more" toggle appears.
  showFirst: 5,
  categories: [
    {
      name: "Community",
      tone: "tomato",
      awards: [
        {
          id: "anthem",
          name: "Anthem Community Voice Award",
          href: ANTHEM_ENTRY,
          issuer: "The Anthem Awards",
          context: "Young Leader in Humanitarian Action & Services · 2,500+ entries",
          logo: "anthem.png",
        },
        {
          id: "points-of-light",
          name: "Point of Light Award",
          href: POINT_OF_LIGHT_STORY,
          issuer: "Points of Light",
          context: "George H.W. Bush Foundation",
          logo: "points-of-light-mark.svg",
        },
        {
          id: "literary-titan",
          name: "Literary Titan Silver Book Award",
          href: "https://literarytitan.com/2026/08/23/still-good-a-cookbook-for-forgotten-food/",
          issuer: "Literary Titan",
          context: "For Still Good: A Cookbook for Forgotten Food",
          logo: "literary-titan.png",
        },
        {
          id: "disha-usa",
          name: "Young Achiever Award, Runner-Up",
          issuer: "Disha USA",
          context: "Social Impact and Community Service",
          logo: "disha-usa.png",
        },
      ],
    },
    {
      name: "Academics",
      tone: "leaf",
      awards: [
        {
          id: "deca-international",
          name: "International Qualifier",
          issuer: "DECA",
          context: "Personal Financial Literacy",
          logo: "deca-mark.svg",
        },
        {
          id: "nsda-academic-all-american",
          name: "Academic All American",
          issuer: "National Speech & Debate Association",
          context: "Top 1% of debaters",
          logo: "nsda-mark.png",
        },
        {
          id: "nyt-summer-reading",
          name: "Summer Reading Contest, Honorable Mention",
          href: NYT_PROOF,
          issuer: "The New York Times",
          context: "Of 8,000+ entries",
          logo: "nyt.svg",
        },
        { id: "ap-scholar", name: "2x AP Scholar with Distinction", issuer: "College Board", logo: "college-board-mark.svg" },
        { id: "national-recognition", name: "National Recognition Program", issuer: "College Board", logo: "college-board-mark.svg" },
      ],
    },
  ] as AwardCategory[],
};

/* ---------- Press ---------- */

// Leave the list empty to hide the Press section and its nav icon.
export const press = {
  kicker: "stories about the work",
  title: "Press",
  items: [
    {
      outlet: "KPRC 2 Houston (NBC)",
      kind: "TV",
      headline:
        "2 Helps You: 17-year-old Sugar Land teen making a positive impact by recycling food from local grocery stores",
      href: "https://www.click2houston.com/news/local/2026/08/29/2-helps-you-17-year-old-sugar-land-teen-making-a-positive-impact-by-recycling-food-from-local-grocery-stores/",
      date: "Aug 2026",
      logo: "kprc2.svg",
    },
    {
      outlet: "Simple Acts, Big Impact",
      kind: "Podcast",
      headline: "Food Waste to Food Recovery: Sid's Waste2Taste Story",
      href: "https://podcasts.apple.com/us/podcast/food-waste-to-food-recovery-sids-waste2taste-story/id1641520893?i=1000790005401",
      date: "Sep 2026",
      // Show art from Apple Podcasts, cropped above its tagline.
      logo: "simple-acts-big-impact.jpg",
      logoFit: "cover",
    },
  ] as PressItem[],
};

/* ---------- Footer ---------- */

export const footer = {
  kicker: "let's connect",
  line: "Want to reach out? Say hi.",
};
