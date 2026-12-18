// ─────────────────────────────────────────────────────────────────────────────
// Blog post data  —  static seed content (will migrate to Sanity.io)
// When Sanity is set up, replace BLOG_POSTS array with a groq query and keep
// the same BlogPost / BlogSection shape so page components need zero changes.
// ─────────────────────────────────────────────────────────────────────────────

export type BlogCategory =
  | "buying-guide"
  | "comparison"
  | "maintenance"
  | "trends"
  | "tips";

export const BLOG_CATEGORIES: Record<
  BlogCategory,
  { label: string; color: string; gradient: string }
> = {
  "buying-guide": {
    label:    "Buying Guide",
    color:    "#0071e3",
    gradient: "linear-gradient(135deg,#0071e3 0%,#38bdf8 100%)",
  },
  "comparison": {
    label:    "Comparison",
    color:    "#7c3aed",
    gradient: "linear-gradient(135deg,#7c3aed 0%,#a78bfa 100%)",
  },
  "maintenance": {
    label:    "Maintenance",
    color:    "#059669",
    gradient: "linear-gradient(135deg,#059669 0%,#34d399 100%)",
  },
  "trends": {
    label:    "Trends",
    color:    "#db2777",
    gradient: "linear-gradient(135deg,#db2777 0%,#f472b6 100%)",
  },
  "tips": {
    label:    "Tips & Tricks",
    color:    "#d97706",
    gradient: "linear-gradient(135deg,#d97706 0%,#fbbf24 100%)",
  },
};

// ── Section types ─────────────────────────────────────────────────────────────

type TextSection  = { type: "text";    heading?: string; body: string };
type ListSection  = { type: "list";    heading?: string; items: string[] };
type TipSection   = { type: "tip";     body: string };
type WarnSection  = { type: "warning"; body: string };
type QuoteSection = { type: "quote";   body: string; attribution?: string };
type TableSection = {
  type: "table"; heading?: string; headers: string[]; rows: string[][];
};
type CtaSection = { type: "cta"; heading?: string; body: string; href: string; label: string };

export type BlogSection =
  | TextSection
  | ListSection
  | TipSection
  | WarnSection
  | QuoteSection
  | TableSection
  | CtaSection;

// ── BlogPost shape ────────────────────────────────────────────────────────────

export interface BlogPost {
  slug:         string;
  title:        string;
  excerpt:      string;
  category:     BlogCategory;
  readTime:     number;        // minutes
  publishedAt:  string;        // YYYY-MM-DD
  author:       { name: string; role: string };
  tags:         string[];
  featured?:    boolean;
  content:      BlogSection[];
  relatedSlugs?: string[];
}

// ── Helper ────────────────────────────────────────────────────────────────────

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });
}

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find(p => p.slug === slug) ?? null;
}

export function getBlogPostsByCategory(cat: BlogCategory) {
  return BLOG_POSTS.filter(p => p.category === cat);
}

export function searchBlogPosts(query: string) {
  const q = query.toLowerCase();
  return BLOG_POSTS.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.excerpt.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q))
  );
}

// ── Posts ─────────────────────────────────────────────────────────────────────

export const BLOG_POSTS: BlogPost[] = [

  // ── 1 ── TV size guide (featured) ──────────────────────────────────────────
  {
    slug:        "how-to-choose-tv-size",
    title:       "How to Choose the Right TV Size for Any Room",
    excerpt:     "The formula is simpler than you think - and getting it right is the single biggest factor in how much you'll enjoy your TV.",
    category:    "buying-guide",
    readTime:    5,
    publishedAt: "2025-04-14",
    featured:    true,
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["LED TV", "buying guide", "home theatre", "room size"],
    relatedSlugs: ["android-tv-vs-google-tv-vs-webos", "led-tv-buying-guide-features", "smart-home-appliances-2025"],
    content: [
      {
        type: "text",
        body: "Getting the TV size wrong is the most common home-theatre mistake people make. Too small and you're squinting; too big and it feels like sitting in the front row of a cinema. The good news: the formula is simple, and you only need a tape measure.",
      },
      {
        type: "text",
        heading: "The Viewing Distance Formula",
        body: "Measure the distance (in feet) from your sofa to where your TV will sit. Multiply by 12 to get inches, then divide by 2. That's your ideal screen size in inches. If your couch is 8 feet away: (8 × 12) ÷ 2 = 48 inches. Rounding up or down by 5 inches is perfectly fine.",
      },
      {
        type: "table",
        heading: "Room-by-Room Quick Reference",
        headers: ["Room", "Typical Viewing Distance", "Recommended TV Size"],
        rows: [
          ["Bedroom",              "5 – 7 ft",  "32 – 43 inches"],
          ["Small living room",   "7 – 9 ft",  "43 – 55 inches"],
          ["Standard living room","9 – 12 ft", "55 – 65 inches"],
          ["Large living room",   "12 – 15 ft","65 – 75 inches"],
          ["Home theatre / hall", "15 ft+",    "75 inches+"],
        ],
      },
      {
        type: "text",
        heading: "Resolution and Viewing Distance",
        body: "If you're going 55 inches or larger, opt for 4K - at that size and typical living-room distances, you'll notice the extra sharpness. For a bedroom 32–43 inch screen viewed at 6 feet, Full HD is completely fine and usually costs meaningfully less.",
      },
      {
        type: "tip",
        body: "Mount your TV so the centre of the screen is at eye level when seated, not when standing. Most people mount too high, leading to neck strain after long sessions.",
      },
      {
        type: "text",
        heading: "Don't Forget the Physical Dimensions",
        body: "Modern TVs have slim bezels, so the screen nearly fills the quoted size. But always check the actual body dimensions before mounting - a 65-inch TV is roughly 144 × 84 cm in body size. Make sure your wall bracket or entertainment unit can handle the width and weight.",
      },
      {
        type: "text",
        heading: "Match the Sound to the Screen",
        body: "Bigger screen, bigger room - and built-in speakers often fall short. If you're buying 55 inches or above for a living room, budget for a soundbar. Our LED TV range includes models with Dolby Audio passthrough, so pairing with any soundbar is straightforward.",
      },
    ],
  },

  // ── 2 ── Air cooler buying tips ────────────────────────────────────────────
  {
    slug:        "air-cooler-buying-tips",
    title:       "5 Things Nobody Tells You Before You Buy an Air Cooler",
    excerpt:     "Air coolers are brilliant for Indian summers - but only if you pick the right one and use it correctly. Here's what the product page leaves out.",
    category:    "buying-guide",
    readTime:    4,
    publishedAt: "2025-03-28",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["air cooler", "buying guide", "summer", "humidity", "India"],
    relatedSlugs: ["commercial-vs-domestic-air-cooler", "air-cooler-maintenance-checklist", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "Air coolers are one of the smartest buys for India's dry-heat months - cheap to run, easy to maintain, and genuinely effective. But most buyers discover their limitations the hard way, after purchase. Here are five things the product listing won't mention.",
      },
      {
        type: "text",
        heading: "1. They Only Work Well in Low Humidity",
        body: "Air coolers cool by evaporating water - which lowers temperature but adds moisture to the air. Once humidity crosses 60%, the air is already saturated and can't absorb more, so the cooling effect drops sharply. In Delhi, Jaipur, or Nagpur during April–May they're excellent. In Mumbai or coastal cities during monsoon, they're near-useless. Check your city's pre-monsoon humidity before buying.",
      },
      {
        type: "text",
        heading: "2. Tank Size Determines Overnight Usability",
        body: "A 20-litre tank runs roughly 6–8 hours before needing a refill. A 30-litre tank gets you through the night. For a bedroom, always go 25 litres or above. For a living room or large hall, 35–45 litres is practical. Don't buy based on cooling area alone - check the tank.",
      },
      {
        type: "text",
        heading: "3. Cooling Area Ratings Are Generous",
        body: "Manufacturers rate coolers for open, well-ventilated spaces. A cooler rated for 200 sq. ft. will realistically cool 120–150 sq. ft. in a furnished, semi-closed room. Buy slightly above your actual room size. Also - cross-ventilation makes a dramatic difference. A window or door cracked open on the opposite wall keeps the cooling cycle working.",
      },
      {
        type: "tip",
        body: "Keep a window or door slightly open on the wall opposite the cooler. This creates airflow: cool air pushes in, warm humid air exits - and the cooler works far more effectively than in a sealed room.",
      },
      {
        type: "text",
        heading: "4. Hard Water Clogs the Pads Fast",
        body: "Hard water (common in most Indian cities) causes mineral deposits on cooling pads within a few weeks, cutting efficiency noticeably. Add a tablespoon of white vinegar to the tank once a week to dissolve deposits. The pads themselves are replaceable - plan to swap them once per season for consistent performance.",
      },
      {
        type: "text",
        heading: "5. End-of-Season Care Is Non-Negotiable",
        body: "Unlike an air conditioner, an air cooler needs to be drained, dried, and stored properly at the end of the season. Leave water sitting for months and you'll return to mould, algae, and damaged pads. Before storing: drain fully, wipe the tank dry, and run the fan (without water) for 30 minutes to dry the internals.",
      },
      {
        type: "warning",
        body: "Never leave water sitting in the tank for more than 3 days if the cooler isn't running. Stagnant water breeds bacteria quickly and causes persistent musty odour that's difficult to eliminate.",
      },
    ],
  },

  // ── 3 ── Infrared vs gas ───────────────────────────────────────────────────
  {
    slug:        "infrared-vs-gas-cooktop",
    title:       "Infrared Cooktop vs Gas Burner: An Honest Comparison for Indian Kitchens",
    excerpt:     "Gas has been the default for decades. Infrared cooktops are quietly winning more households - not because they're trendy, but because they solve real problems.",
    category:    "comparison",
    readTime:    5,
    publishedAt: "2025-02-10",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["infrared cooktop", "gas burner", "kitchen", "comparison", "cooking"],
    relatedSlugs: ["infrared-cooktop-vs-induction-cooktop", "infrared-cooktop-buying-guide", "lower-electricity-bill-appliances", "how-to-choose-tv-size"],
    content: [
      {
        type: "text",
        body: "Most Indian households have cooked on gas for decades. Infrared cooktops have been available for years but are only now seeing mass adoption - not because of marketing, but because people who switch tend to stay switched. Here's a clear-eyed look at both.",
      },
      {
        type: "text",
        heading: "How They Heat Differently",
        body: "A gas burner heats through an open flame - fast and familiar, but exposed. An infrared cooktop uses a glass-ceramic surface with a radiant heating element beneath it. Heat transfers directly into the cookware through contact, not through open flame. There's no combustion, no gas line, and nothing to ignite accidentally.",
      },
      {
        type: "list",
        heading: "What Works Well on Infrared",
        items: [
          "Roti and paratha - flat tawa makes excellent contact",
          "Dal and curries - pressure cooker and heavy-bottomed pots work perfectly",
          "Rice - any flat-based vessel",
          "Stir-frying and bhuna - once you adapt to the heat response",
          "Boiling, simmering, steaming - infrared excels at consistent low heat",
        ],
      },
      {
        type: "text",
        heading: "The Flat-Bottom Requirement",
        body: "This is the main adjustment. Infrared cooktops need flat-bottomed cookware for efficient heat transfer. Traditional Indian kadai (wok-shaped) and curved-base tawas won't make full contact with the surface. A flat-based stainless steel tawa and a flat-bottomed kadai solve this - both are widely available and affordable.",
      },
      {
        type: "tip",
        body: "If you're switching from gas, start with just one flat-bottomed kadai and one flat tawa. Cook on infrared for two weeks. You'll have a clear sense of compatibility before replacing your full cookware set.",
      },
      {
        type: "text",
        heading: "Safety: Infrared Wins Clearly",
        body: "No open flame means no gas leaks, no accidental fires, and no risk from children reaching over a burner. The glass surface heats the cookware but stays significantly cooler than a gas grate - reducing burn risk. For homes with children or older family members, this is a meaningful upgrade in daily safety.",
      },
      {
        type: "table",
        heading: "Side-by-Side Comparison",
        headers: ["Factor", "Gas Burner", "Infrared Cooktop"],
        rows: [
          ["Heat source",       "Open flame",       "Radiant element under glass"],
          ["Open flame",        "Yes",              "No"],
          ["Cookware needs",    "Any shape",        "Flat bottom required"],
          ["Safety",           "Moderate",         "High"],
          ["Maintenance",      "Clean grates",     "Wipe glass surface"],
          ["Running cost",     "₹5–8/hr (LPG)",   "₹10–14/hr (electricity)"],
          ["Power cut impact", "Unaffected",       "Cannot use"],
        ],
      },
      {
        type: "text",
        heading: "Running Cost Reality",
        body: "At high-intensity cooking, LPG is slightly cheaper per hour than electricity at average Indian rates. But infrared wins on zero maintenance cost, no cylinder dependency, and no regulator or pipe upkeep. For most households, the total cost of ownership is comparable over 3–5 years.",
      },
      {
        type: "text",
        heading: "Our Take",
        body: "If you cook daily Indian meals - roti, dal, sabzi, rice - an infrared cooktop handles it well once you have flat-based cookware. It's cleaner, safer, and easier to maintain. Gas still edges it for tasks like charring or direct-flame cooking. The ideal setup for many households: infrared as primary, gas cylinder as backup.",
      },
    ],
  },

  // ── 4 ── Washing machine care ──────────────────────────────────────────────
  {
    slug:        "washing-machine-care-tips",
    title:       "7 Habits That Double Your Washing Machine's Lifespan",
    excerpt:     "A washing machine is built to last 10–12 years. Most fail at 6–7 because of avoidable habits. Each of these takes under a minute.",
    category:    "maintenance",
    readTime:    4,
    publishedAt: "2025-01-22",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["washing machine", "maintenance", "lifespan", "care", "tips"],
    relatedSlugs: ["semi-automatic-vs-fully-automatic-washing-machine", "semi-automatic-washing-machine-features-explained", "front-load-vs-top-load-washing-machine"],
    content: [
      {
        type: "text",
        body: "Washing machines are engineered to last a decade or more. The ones that fail early almost always do so because of the same handful of avoidable habits. None of these fixes take more than a minute - but together they make a real difference.",
      },
      {
        type: "text",
        heading: "1. Don't Overload - Ever",
        body: "Overloading strains the motor, drum bearings, and suspension springs - all expensive to replace. A simple rule: your laundry should fill no more than three-quarters of the drum. Clothes need space to tumble freely; packed loads also wash poorly. If in doubt, run two smaller loads.",
      },
      {
        type: "text",
        heading: "2. Use the Right Amount of Detergent",
        body: "More detergent does not mean cleaner clothes. Excess soap leaves residue on clothes and inside the drum, creating a breeding ground for mould. Use the measured amount on the detergent pack - and if you have soft water, go even slightly less. Always use HE (High Efficiency) detergent for front-load machines.",
      },
      {
        type: "warning",
        body: "Never use regular detergent in a front-load washing machine. The low-suds HE formula is specifically required - regular detergent overfoams, damages seals, and triggers error codes.",
      },
      {
        type: "text",
        heading: "3. Leave the Door Open After Every Wash",
        body: "This applies especially to front-loaders. A closed door traps moisture inside the drum and rubber gasket, creating the ideal environment for mould and that distinctive musty smell. After every wash, leave the door and detergent drawer slightly open for 30–60 minutes to let the interior dry out.",
      },
      {
        type: "text",
        heading: "4. Clean the Filter Monthly",
        body: "The coin trap / pump filter catches lint, coins, hair, and debris. If it's not cleaned, water drains slowly, clothes come out wet, and the pump motor overworks. On most machines it's behind a small panel at the front base. Pull it out, rinse under running water, wipe the housing, and push it back - 3 minutes, once a month.",
      },
      {
        type: "tip",
        body: "Set a recurring reminder on your phone: 'Clean washing machine filter' - once a month. You'll thank yourself when the machine is still running perfectly in year eight.",
      },
      {
        type: "text",
        heading: "5. Run a Drum Clean Cycle Monthly",
        body: "Most modern washing machines have a dedicated 'Drum Clean' or 'Tub Clean' mode that runs at high temperature with no clothes inside. Run it once a month - it kills bacteria, removes detergent buildup, and keeps the drum fresh. If your machine doesn't have this mode, run an empty hot wash (60°C or above) with a cup of white vinegar in the drum.",
      },
      {
        type: "text",
        heading: "6. Check Pockets Before Loading",
        body: "Coins, keys, and hair grips are the most common cause of drum damage and pump failure. A quick pocket check before each load takes five seconds and prevents damage that can cost thousands to repair.",
      },
      {
        type: "text",
        heading: "7. Level the Machine Properly",
        body: "An unlevel washing machine vibrates excessively during the spin cycle, slowly loosening drum bearings and damaging the motor mounts. All four feet should make firm, even contact with the floor. Use a spirit level app on your phone to check, and adjust the threaded feet until the machine sits flat and stable.",
      },
    ],
  },

  // ── 5 ── Smart home trends ────────────────────────────────────────────────
  {
    slug:        "smart-home-appliances-2025",
    title:       "Smart Home Appliances: What's Actually Worth It in 2025",
    excerpt:     "The 'smart' label is on almost everything now. Here's how to separate the features that genuinely improve daily life from the ones you'll use twice.",
    category:    "trends",
    readTime:    4,
    publishedAt: "2025-05-02",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["smart home", "technology", "2025", "IoT", "buying guide"],
    relatedSlugs: ["how-to-choose-tv-size", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "Every appliance category now has a 'smart' variant - smart TVs, smart washing machines, smart cooktops. The challenge isn't finding them; it's knowing which connected features actually change daily life and which ones sound impressive in a spec sheet and get ignored within a month.",
      },
      {
        type: "text",
        heading: "What 'Smart' Actually Means",
        body: "At its core, a smart appliance connects to your home Wi-Fi and can be controlled or monitored through an app. The useful extensions of that: remote start/stop, energy monitoring, error alerts, voice assistant integration (Alexa, Google Assistant), and OTA firmware updates that improve the appliance over time.",
      },
      {
        type: "list",
        heading: "Features That Genuinely Get Used",
        items: [
          "Remote start - start the washing machine before you get home",
          "Energy monitoring - see exactly what each appliance costs you monthly",
          "Push notifications for errors - know the machine stopped before a load is ruined",
          "Voice control for TVs - 'Hey Google, turn volume to 30' is actually useful",
          "Smart scheduling - run the dishwasher or washing machine at off-peak electricity tariff hours",
        ],
      },
      {
        type: "list",
        heading: "Features That Sound Better Than They Are",
        items: [
          "Automatic reordering (washing machine ordering detergent) - adds a subscription lock-in",
          "Facial recognition / mood-based TV recommendations - privacy cost outweighs convenience",
          "Smart cooktop auto-recipe mode - cooking is faster manually once you know the recipe",
          "App-controlled lighting in appliances - gimmick, not a daily driver feature",
        ],
      },
      {
        type: "quote",
        body: "The best smart features are the ones that work even when you don't actively use them - energy monitoring, error alerts, and firmware updates run in the background and pay off consistently.",
        attribution: "Sanjeev Awal, Owner and Founder, Elegant Galaxy",
      },
      {
        type: "text",
        heading: "Wi-Fi Dependency: The Real Risk",
        body: "Smart appliances depend on a server - usually the manufacturer's cloud - to function remotely. If the company discontinues the app or the server goes down, you lose smart features (but the appliance still works manually). When buying, check: does the appliance work fully without the app? Is it a known brand with a long-term service commitment? Elegant Galaxy appliances all operate fully offline - smart features are an addition, not a requirement.",
      },
      {
        type: "text",
        heading: "BEE Star Rating: More Important Than Smart Features",
        body: "Before asking 'is it smart?', ask 'what's the star rating?'. A 5-star rated conventional AC will cost you less over five years than a 3-star smart AC with a fancy app. Energy efficiency directly affects your electricity bill every month for the appliance's entire life. Smart features affect convenience occasionally.",
      },
      {
        type: "tip",
        body: "When comparing two appliances, calculate the annual electricity cost difference first (BEE website has a calculator). If the smarter model saves ₹2,000/year and costs ₹5,000 more, it pays back in 2.5 years. If the savings are minimal, buy on build quality and warranty instead.",
      },
    ],
  },

  // ── 6 ── Electricity bill ─────────────────────────────────────────────────
  {
    slug:        "lower-electricity-bill-appliances",
    title:       "Cut Your Electricity Bill Without Sacrificing Comfort",
    excerpt:     "Most Indian households overpay on electricity because of a few fixable habits. Small changes, appliance by appliance, add up to ₹2,000–₹5,000 saved per year.",
    category:    "tips",
    readTime:    5,
    publishedAt: "2025-05-15",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["electricity bill", "energy saving", "tips", "appliances", "India"],
    relatedSlugs: ["smart-home-appliances-2025", "washing-machine-care-tips"],
    content: [
      {
        type: "text",
        body: "The average Indian household's electricity bill has climbed 15–20% in the last two years. The appliances you already own are often the biggest levers - not because they're inefficient, but because they're used inefficiently. Here's what actually moves the needle, appliance by appliance.",
      },
      {
        type: "text",
        heading: "Television: Standby Power Is Real",
        body: "A TV left in standby mode draws 2–8W continuously. That's 70–280 units per year just sitting idle - up to ₹280 at ₹1/unit. Use the power strip switch or the TV's energy-saving 'auto power off' feature. Also: drop screen brightness from default (usually 80–100%) to 50–60%. Manufacturers ship TVs with high brightness for showroom lighting - at home it's unnecessarily bright and wastes 20–30% of screen power.",
      },
      {
        type: "tip",
        body: "Enable 'Auto Brightness' or 'Ambient Light Sensing' on your Elegant Galaxy TV - it adjusts brightness based on room lighting and can cut display power consumption by up to 25% with no visible quality difference.",
      },
      {
        type: "text",
        heading: "Washing Machine: Temperature Is Everything",
        body: "Heating water accounts for up to 90% of washing machine electricity consumption. Washing at 40°C instead of 60°C uses roughly half the energy, and modern detergents are formulated to work effectively in cold water. Reserve hot washes for bedsheets, towels, and heavily soiled items - not everyday clothing.",
      },
      {
        type: "table",
        heading: "Washing Temperature vs Energy Use",
        headers: ["Temperature", "Relative Energy Use", "Best For"],
        rows: [
          ["Cold / 20°C", "Lowest",   "Lightly worn clothes, synthetics, colours"],
          ["40°C",        "Moderate", "Regular cottons, everyday laundry"],
          ["60°C",        "High",     "Bedsheets, towels, baby clothes"],
          ["90°C",        "Highest",  "Heavily soiled items, sanitising"],
        ],
      },
      {
        type: "text",
        heading: "Air Cooler vs Air Conditioner",
        body: "An air cooler running at full speed draws 150–200W. A 1-ton AC draws 800–1200W. On a summer afternoon, that's a difference of 600–1000W every hour. Using a cooler during dry months (before monsoon) and switching to AC only when humidity makes the cooler ineffective can save ₹1,500–₹3,000 per season for a typical household.",
      },
      {
        type: "text",
        heading: "Infrared Cooktop: Use the Right Wattage Setting",
        body: "Infrared cooktops offer multiple power levels. Most people leave them on maximum and waste energy. Bringing water to a boil? Full power. Simmering dal? 40–50% power is enough. Cooking roti? 70% is sufficient after the first one. Getting familiar with the lower settings on your cooktop takes one week and makes a noticeable difference.",
      },
      {
        type: "list",
        heading: "Quick Wins That Require Zero Habit Change",
        items: [
          "Enable auto power-off on your TV (Settings → Energy → Auto Standby)",
          "Switch to cold wash as your washing machine's default cycle",
          "Use a power strip for your TV and set-top box - one switch cuts all standby draw",
          "Set your cooler to 'low' or 'medium' fan speed at night - you won't notice the difference while sleeping",
          "Cover pots and pans when boiling - cuts boiling time by 30%, saving cooktop energy",
        ],
      },
      {
        type: "text",
        heading: "The Bigger Picture: BEE Star Ratings",
        body: "The most effective long-term action is replacing old, low-rated appliances with 4- or 5-star BEE rated ones when they're due for replacement. A 5-star rated 1-ton AC can cost ₹3,000–₹5,000 less per year to run than a 10-year-old 2-star model. The payback period on a modern appliance is often 2–3 years - then you're saving every year after that.",
      },
      {
        type: "quote",
        body: "The best time to care about a star rating is before you buy - not after. Every year you run a low-efficiency appliance is a year you pay for the cheaper purchase price.",
        attribution: "Ansh Awal, Operations Manager, Elegant Galaxy",
      },
    ],
  },

  // ── 7 ── Commercial vs domestic air cooler ────────────────────────────────
  {
    slug:        "commercial-vs-domestic-air-cooler",
    title:       "Commercial Air Cooler vs Domestic Air Cooler: Which One Do You Need?",
    excerpt:     "A commercial air cooler and a domestic air cooler solve different problems. Pick the wrong one and you either overpay or undercool. Here's how to tell them apart.",
    category:    "buying-guide",
    readTime:    5,
    publishedAt: "2025-06-04",
    featured:    true,
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["commercial air cooler", "domestic air cooler", "industrial air cooler", "buying guide"],
    relatedSlugs: ["air-cooler-buying-tips", "become-appliance-distributor-india", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "Search for an air cooler today and you will see two very different product families: the commercial air cooler built for shops, factories, and large halls, and the domestic air cooler built for bedrooms and living rooms. They look similar from a distance, but the engineering underneath is not. Choosing the right category matters more than choosing the right brand.",
      },
      {
        type: "text",
        heading: "What Makes an Air Cooler Commercial",
        body: "A commercial air cooler is built around a bigger tank, a stronger motor, and a taller cabinet designed to move a large volume of air across an open floor. Elegant Galaxy commercial models range from 100 litres to 160 litres, with air delivery around 8,000 CMH and a 120W motor rated for continuous, all day operation. These units are meant to run for 10 to 14 hours a day in a shop, warehouse, or workshop without strain.",
      },
      {
        type: "text",
        heading: "What Makes an Air Cooler Domestic",
        body: "A domestic air cooler is compact by design. Our domestic range runs from 90 litres to 110 litres, uses a 93W motor, and is tuned for a bedroom or living room rather than an open hall. Domestic units typically run 6 to 10 hours a day, often overnight, so quieter operation and a smaller footprint matter more than raw air delivery.",
      },
      {
        type: "table",
        heading: "Commercial vs Domestic: A Direct Comparison",
        headers: ["Factor", "Commercial Air Cooler", "Domestic Air Cooler"],
        rows: [
          ["Tank capacity", "100L to 160L", "90L to 110L"],
          ["Motor", "120W Nirosha", "93W Nirosha"],
          ["Air delivery", "About 8,000 CMH", "About 5,000 CMH"],
          ["Typical daily use", "10 to 14 hours", "6 to 10 hours"],
          ["Best suited for", "Shops, factories, halls, godowns", "Bedrooms, living rooms, small offices"],
          ["Honeycomb sides", "1 or 3 side options", "3 side (all round cooling)"],
        ],
      },
      {
        type: "list",
        heading: "Questions to Ask Before You Choose",
        items: [
          "What is the floor area of the space? Above 300 sq ft, a commercial air cooler is almost always the better fit",
          "How many hours a day will it run? Continuous, long duration use favours a commercial motor and a bigger tank",
          "Is the space open or enclosed? Godowns, showrooms, and shop floors need higher air throw",
          "Do you need it to run quietly overnight? Domestic models are tuned for bedroom use",
          "Will one unit serve multiple rooms or one dedicated space? Multi room coverage usually needs a commercial unit per zone",
        ],
      },
      {
        type: "tip",
        body: "If you are cooling a retail counter, workshop floor, or godown, always size up rather than down. A commercial air cooler running comfortably below its maximum setting lasts longer than a smaller unit pushed to its limit all day.",
      },
      {
        type: "warning",
        body: "Do not use a domestic air cooler in a commercial space to save on cost. The smaller motor and tank are not built for long duty cycles, and the pump and blower wear out far sooner than expected.",
      },
      {
        type: "cta",
        heading: "Compare Every Model Side by Side",
        body: "Elegant Galaxy makes both ranges: commercial air coolers with ICE COOL and ICE STORM series, and domestic air coolers with ICE WIND and WIND STORM series. See full specifications, capacities, and pricing for every model.",
        href: "/products/air-coolers",
        label: "View All Air Coolers",
      },
      {
        type: "quote",
        body: "Most complaints about air coolers not performing come down to one thing: the wrong category was bought for the space. A commercial and a domestic cooler are not interchangeable, they are two different tools.",
        attribution: "Sanjeev Awal, Owner and Founder, Elegant Galaxy",
      },
    ],
  },

  // ── 8 ── LED TV buying guide ───────────────────────────────────────────────
  {
    slug:        "led-tv-buying-guide-features",
    title:       "LED TV Buying Guide: The Features Actually Worth Paying For",
    excerpt:     "Every LED TV spec sheet reads like a checklist of impressive sounding words. Here is which LED TV features genuinely improve what you watch, and which ones you can skip.",
    category:    "buying-guide",
    readTime:    5,
    publishedAt: "2025-06-18",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["LED TV", "smart TV", "4K TV", "buying guide"],
    relatedSlugs: ["how-to-choose-tv-size", "smart-home-appliances-2025", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "Walk into any electronics store and every LED TV on the wall claims to have the sharpest picture and the smartest features. Some of those claims genuinely change how good your TV looks and feels to use every day. Others are marketing language that rarely gets used after the first week. This guide separates the two before you spend a rupee.",
      },
      {
        type: "text",
        heading: "Resolution: 4K Is Worth It Above 43 Inches",
        body: "A Full HD LED TV has 1920 by 1080 pixels. A 4K LED TV has close to four times that detail. On a screen 43 inches or smaller viewed from a normal living room distance, the human eye struggles to tell the difference. On 50 inches and above, 4K becomes clearly visible, especially with streaming content and sports.",
      },
      {
        type: "text",
        heading: "Smart TV Platform: Check the App Support First",
        body: "A smart TV is only as good as the apps it runs. Before buying, confirm the platform supports the streaming services your household actually uses, plus regular software updates. A smart TV that stops receiving updates after two years will feel outdated fast, no matter how good the panel is.",
      },
      {
        type: "list",
        heading: "LED TV Features Worth Paying Extra For",
        items: [
          "Higher refresh rate (50Hz or above) for smoother motion during sports and action scenes",
          "HDR support for better contrast between bright and dark areas of the picture",
          "Multiple HDMI ports, at least three, for a set top box, gaming console, and soundbar together",
          "Voice remote with Google Assistant or Alexa built in",
          "Dolby Audio passthrough so an external soundbar reproduces sound properly",
        ],
      },
      {
        type: "list",
        heading: "Features That Rarely Get Used Day to Day",
        items: [
          "8K resolution, since almost no content is filmed or streamed in 8K yet",
          "Curved screens, which mainly help on very large displays viewed up close",
          "Built in cameras for video calling, used by a small fraction of buyers",
          "Extremely high peak brightness ratings that only matter in very bright rooms",
        ],
      },
      {
        type: "tip",
        body: "Ask to see the TV playing fast motion content in the store, not a still demo image. Motion handling and upscaling quality vary far more between models than the spec sheet suggests.",
      },
      {
        type: "table",
        heading: "Quick Reference by Room",
        headers: ["Room", "Recommended Resolution", "Refresh Rate"],
        rows: [
          ["Bedroom (32 to 43 inch)", "Full HD is fine", "50Hz"],
          ["Living room (43 to 55 inch)", "4K recommended", "50Hz or 60Hz"],
          ["Large hall (55 inch and above)", "4K essential", "60Hz preferred"],
        ],
      },
      {
        type: "cta",
        heading: "See the Full LED TV Range",
        body: "Elegant Galaxy LED TVs pair 4K and Full HD panels with a smart platform, Dolby Audio passthrough, and a voice enabled remote. Compare screen sizes, panel types, and pricing across the full lineup.",
        href: "/products/led-tvs",
        label: "Browse LED TVs",
      },
      {
        type: "text",
        heading: "Warranty Matters More Than an Extra Feature",
        body: "A panel defect or backlight issue is expensive to repair outside warranty. Before comparing features between two similarly priced LED TVs, compare the warranty period and what it actually covers, including the panel itself and not just the frame and remote.",
      },
    ],
  },

  // ── 9 ── Front load vs top load washing machine ───────────────────────────
  {
    slug:        "front-load-vs-top-load-washing-machine",
    title:       "Front Load vs Top Load Washing Machine: A Complete Buying Guide",
    excerpt:     "The front load versus top load washing machine debate comes down to your water pressure, laundry habits, and floor space. Here is how to decide with confidence.",
    category:    "comparison",
    readTime:    5,
    publishedAt: "2025-07-01",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["washing machine", "front load", "top load", "comparison", "buying guide"],
    relatedSlugs: ["washing-machine-care-tips", "lower-electricity-bill-appliances", "commercial-vs-domestic-air-cooler"],
    content: [
      {
        type: "text",
        body: "A front load washing machine and a top load washing machine both clean clothes well, but they get there in different ways, and each suits a different household. Before choosing a washing machine, it helps to understand what actually changes between the two designs, beyond just how the door opens.",
      },
      {
        type: "text",
        heading: "How Each Washing Machine Type Works",
        body: "A top load washing machine uses a central agitator or an impeller that moves water and clothes around a vertical drum. A front load washing machine tumbles clothes through a smaller amount of water in a horizontal drum, using gravity instead of an agitator. This single difference explains almost every gap between the two categories.",
      },
      {
        type: "table",
        heading: "Front Load vs Top Load at a Glance",
        headers: ["Factor", "Front Load Washing Machine", "Top Load Washing Machine"],
        rows: [
          ["Water usage", "Lower", "Higher"],
          ["Wash quality", "Gentler on fabric, thorough", "Fast, effective for everyday loads"],
          ["Water pressure needed", "Higher pressure preferred", "Works with low pressure"],
          ["Loading and unloading", "Requires bending down", "Easier at standing height"],
          ["Wash cycle time", "Longer, 60 to 120 minutes", "Shorter, 30 to 60 minutes"],
          ["Detergent required", "HE detergent only", "Regular or HE detergent"],
          ["Typical price range", "Higher", "Lower"],
        ],
      },
      {
        type: "text",
        heading: "Choose Front Load If",
        body: "You have consistent water pressure, want the gentlest possible wash for good clothes, and are comfortable paying more for lower water and energy use over the machine's life. A front load washing machine is also the better choice in homes where laundry space is limited, since units can often be stacked with a dryer.",
      },
      {
        type: "text",
        heading: "Choose Top Load If",
        body: "You want faster wash cycles, easier loading without bending, and water pressure that fluctuates through the day. A top load washing machine is generally the simpler, more forgiving choice for large families doing frequent, quick loads of everyday clothing.",
      },
      {
        type: "tip",
        body: "If you are unsure about your home's water pressure, run a simple test: fill a one litre bottle from the tap and time it. Under 10 seconds is strong pressure, suited to either type. Over 20 seconds means a top load washing machine will likely perform more reliably.",
      },
      {
        type: "warning",
        body: "Never use regular detergent in a front load washing machine. It is a low suds design, and regular detergent causes overflowing foam, damaged door seals, and repeated error codes.",
      },
      {
        type: "list",
        heading: "Capacity Guide by Household Size",
        items: [
          "2 to 3 members: 6 to 7 kg washing machine",
          "4 to 5 members: 7 to 8 kg washing machine",
          "6 or more members, or frequent bedding washes: 8 kg and above",
        ],
      },
      {
        type: "cta",
        heading: "Compare Elegant Galaxy Washing Machines",
        body: "See capacities, wash programs, and pricing across our full washing machine range before you decide.",
        href: "/products/washing-machines",
        label: "View Washing Machines",
      },
    ],
  },

  // ── 10 ── Infrared cooktop buying guide ────────────────────────────────────
  {
    slug:        "infrared-cooktop-buying-guide",
    title:       "Infrared Cooktop Buying Guide: Wattage, Safety, and What to Check",
    excerpt:     "An infrared cooktop looks simple on the shelf, but wattage, cookware compatibility, and safety features vary a lot between models. Here is what actually matters.",
    category:    "buying-guide",
    readTime:    4,
    publishedAt: "2025-07-10",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["infrared cooktop", "induction alternative", "kitchen appliances", "buying guide"],
    relatedSlugs: ["infrared-cooktop-vs-induction-cooktop", "infrared-vs-gas-cooktop", "extend-infrared-cooktop-lifespan", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "An infrared cooktop is one of the simplest kitchen upgrades a household can make, but not every model on the shelf is built the same way. Wattage, glass surface quality, and safety cut offs vary widely between budget and better built infrared cooktops. Here is what to actually check before buying.",
      },
      {
        type: "text",
        heading: "Wattage: Match It to How You Cook",
        body: "Most infrared cooktops sit between 1200W and 2000W. A higher wattage infrared cooktop boils water faster and handles bulk cooking better, while a lower wattage model is fine for a single person or a household that mostly simmers and reheats. If you regularly cook for a family of four or more, choose 1800W or above.",
      },
      {
        type: "list",
        heading: "What to Check Before Buying an Infrared Cooktop",
        items: [
          "Flat glass ceramic surface rated for daily, repeated heating and cooling",
          "Multiple power levels, not just high, medium, and low",
          "Automatic shut off if the cooktop overheats or is left on too long",
          "A residual heat indicator so you know the surface is still hot after switching off",
          "Compatibility with flat bottomed cookware you already own, or a plan to buy some",
        ],
      },
      {
        type: "text",
        heading: "Cookware Compatibility Is the Real Deciding Factor",
        body: "An infrared cooktop transfers heat through direct surface contact, so a flat bottomed tawa, kadai, or pot performs far better than a curved or warped one. Before buying, check whether your existing cookware sits flush against a flat surface. If most of it does not, budget for one flat tawa and one flat kadai alongside the cooktop.",
      },
      {
        type: "tip",
        body: "Test cookware compatibility with a simple trick: place the pot upside down on a flat table. If it wobbles or rocks, the base is not flat enough for efficient infrared cooking.",
      },
      {
        type: "warning",
        body: "Never place empty cookware on an infrared cooktop at high power for more than a few seconds. Empty vessels heat up far faster than expected and can warp or scorch quickly.",
      },
      {
        type: "table",
        heading: "Infrared Cooktop Wattage Guide",
        headers: ["Household Size", "Recommended Wattage", "Best For"],
        rows: [
          ["1 to 2 people", "1200W to 1400W", "Daily cooking, simmering, reheating"],
          ["3 to 4 people", "1600W to 1800W", "Regular family cooking, roti, rice, dal"],
          ["5 or more people", "2000W and above", "Bulk cooking, faster boiling"],
        ],
      },
      {
        type: "cta",
        heading: "See Elegant Galaxy Infrared Cooktops",
        body: "Check wattage options, safety features, and pricing across our infrared cooktop range.",
        href: "/products/infrared-cooktops",
        label: "View Infrared Cooktops",
      },
      {
        type: "quote",
        body: "The biggest infrared cooktop complaints we hear are almost always about cookware, not the cooktop itself. Get the cookware right and the appliance performs exactly as expected.",
        attribution: "Ansh Awal, Operations Manager, Elegant Galaxy",
      },
    ],
  },

  // ── 11 ── Becoming an appliance distributor ────────────────────────────────
  {
    slug:        "become-appliance-distributor-india",
    title:       "How to Become an Appliance Distributor in India: A Practical Guide",
    excerpt:     "Home appliance distribution remains one of the steadiest retail businesses in India. Here is what it actually takes to become an appliance distributor and what to look for in a manufacturer partner.",
    category:    "trends",
    readTime:    5,
    publishedAt: "2025-07-15",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["appliance distributor", "distributorship", "business", "India"],
    relatedSlugs: ["commercial-vs-domestic-air-cooler", "smart-home-appliances-2025", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "Home appliance demand in India keeps climbing every summer and festival season, and manufacturers are constantly looking for reliable regional and city level distributors. Becoming an appliance distributor is a real, steady business opportunity, but it requires more than just capital. Here is what actually goes into it.",
      },
      {
        type: "text",
        heading: "What an Appliance Distributor Actually Does",
        body: "An appliance distributor buys stock from a manufacturer at wholesale rates and supplies it to retailers, dealers, or directly to bulk buyers in a defined territory. The role includes warehousing, local logistics, after sales support coordination, and building relationships with retail shops in the region.",
      },
      {
        type: "list",
        heading: "What You Need to Get Started",
        items: [
          "Warehouse or godown space to store stock, sized to your territory's demand",
          "Working capital for initial stock purchase and ongoing inventory",
          "A local delivery and logistics setup, owned or outsourced",
          "GST registration and the standard business documentation a manufacturer will require",
          "Existing or reachable relationships with local retailers and electronics shops",
        ],
      },
      {
        type: "text",
        heading: "Choosing the Right Manufacturer Partner",
        body: "Not every manufacturer offers the same distributor terms. Before committing, compare margin structure, minimum order quantity, marketing support, and how disputes or damaged stock are handled. A manufacturer that offers a genuinely exclusive territory protects your investment far better than one that appoints multiple distributors in the same city.",
      },
      {
        type: "table",
        heading: "What to Compare Between Manufacturer Offers",
        headers: ["Factor", "Why It Matters"],
        rows: [
          ["Margin structure", "Determines your actual profit per unit sold"],
          ["Minimum order quantity", "Affects how much capital you need upfront"],
          ["Territory exclusivity", "Protects you from being undercut locally"],
          ["Marketing and promotional support", "Reduces your own marketing spend"],
          ["After sales and warranty support", "Impacts retailer and customer trust in your territory"],
        ],
      },
      {
        type: "tip",
        body: "Ask any prospective manufacturer partner for the contact details of two or three existing distributors in other territories. A manufacturer confident in its distributor relationships will share this without hesitation.",
      },
      {
        type: "warning",
        body: "Be cautious of any distributorship offer that asks for a large upfront fee before sharing clear margin and territory terms in writing. Legitimate manufacturers put these terms on paper before any payment changes hands.",
      },
      {
        type: "text",
        heading: "Product Categories Worth Distributing",
        body: "Home appliances with year round or seasonal demand, such as air coolers, washing machines, LED TVs, and infrared cooktops, tend to give distributors steadier cash flow than single season products alone. A manufacturer with a diverse product range across these categories lets one distributor cover multiple demand cycles through the year.",
      },
      {
        type: "cta",
        heading: "Partner With Elegant Galaxy",
        body: "Elegant Galaxy is actively appointing distributors across air coolers, washing machines, LED TVs, and infrared cooktops. Learn about territory availability, margins, and how to apply.",
        href: "/distributors",
        label: "Apply as a Distributor",
      },
    ],
  },

  // ── 7 ── Semi vs fully automatic washing machine ──────────────────────────
  {
    slug:        "semi-automatic-vs-fully-automatic-washing-machine",
    title:       "Semi-Automatic vs Fully-Automatic Washing Machine: Which Should You Buy?",
    excerpt:     "It's one of the most searched washing machine questions in India, and the right answer depends on your water supply and budget, not just the price tag.",
    category:    "comparison",
    readTime:    5,
    publishedAt: "2025-06-05",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["washing machine", "semi-automatic", "fully-automatic", "comparison", "buying guide"],
    relatedSlugs: ["what-size-semi-automatic-washing-machine", "semi-automatic-washing-machine-features-explained", "washing-machine-care-tips", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "\"Semi-automatic vs fully-automatic washing machine\" is one of the most searched appliance questions in India, and for good reason. The two designs solve different problems, and picking the wrong one means paying for features you won't use or missing ones you actually need.",
      },
      {
        type: "text",
        heading: "How They Actually Work",
        body: "A fully-automatic machine handles washing, rinsing, and spinning in a single drum with zero manual intervention. A semi-automatic machine has two tubs, one for washing and rinsing, one for spinning, and you move clothes between them by hand. That single difference explains almost every other gap between the two.",
      },
      {
        type: "list",
        heading: "Where Semi-Automatic Wins",
        items: [
          "Lower price than a fully-automatic machine of the same capacity",
          "You control exactly how much water goes in per wash, which matters when supply is irregular",
          "Simpler mechanics mean cheaper, faster local repairs, and parts are easy to find",
          "Works fine with low water pressure, since no pump is needed to fill the drum",
          "Faster wash cycles, often finishing in 20 to 30 minutes",
        ],
      },
      {
        type: "list",
        heading: "Where Fully-Automatic Wins",
        items: [
          "Zero manual effort, load it, select a program, and walk away",
          "Dedicated wash programs reduce wear on delicate fabrics",
          "No lifting wet clothes between tubs partway through the cycle",
          "Bigger drums handle larger loads in one go, useful for bigger households",
        ],
      },
      {
        type: "table",
        heading: "Side-by-Side Comparison",
        headers: ["Factor", "Semi-Automatic", "Fully-Automatic"],
        rows: [
          ["Price (same capacity)", "Lower, typically 30-40% less", "Higher upfront cost"],
          ["Water usage",           "Low, user-controlled",         "Higher, fixed per program"],
          ["Manual effort",         "Moderate",                     "Minimal"],
          ["Wash time",             "20 - 30 minutes",              "45 - 90 minutes"],
          ["Repair cost",           "Low",                          "Moderate to high"],
          ["Best for",              "Water-scarce areas, budget buyers", "Convenience-first households"],
        ],
      },
      {
        type: "text",
        heading: "Water Supply Should Decide This, Not Budget Alone",
        body: "Most buying guides lead with price, but water supply matters just as much. If your area gets water only at fixed hours through a municipal line or tanker, a semi-automatic machine lets you store and use water exactly when it's available. A fully-automatic machine expects steady water pressure through the day, which not every home has. Our [semi-automatic washing machine range](/products/washing-machines) is built specifically for this reality, from 7kg to 12kg.",
      },
      {
        type: "tip",
        body: "Unsure which capacity to pick? Count your household size: 7kg suits 2 to 3 people, 9 to 10kg suits a family of 4 to 5, and 12kg fits larger joint families or heavy weekly loads.",
      },
      {
        type: "text",
        heading: "Running Costs Add Up Differently",
        body: "Electricity use follows the same pattern as price. Semi-automatic machines draw less power because there's no pump and fewer automated cycles. For a full breakdown of what actually drives your appliance electricity bill, see our guide on [cutting your electricity bill without sacrificing comfort](/blog/lower-electricity-bill-appliances).",
      },
      {
        type: "text",
        heading: "Our Recommendation",
        body: "For most Indian households, especially in cities with variable water supply, a semi-automatic machine remains the smarter buy: lower upfront cost, lower running cost, and repairs that rarely need a service centre visit. If your home has strong, uninterrupted water pressure and you value convenience over cost, a fully-automatic machine is worth the premium. Either way, look after it properly. Our guide on [habits that double your washing machine's lifespan](/blog/washing-machine-care-tips) covers the basics most owners skip. Have questions about which capacity fits your household? [Get in touch](/contact) and our team will help you decide.",
      },
    ],
  },

  // ── 8 ── Android TV vs Google TV vs webOS ─────────────────────────────────
  {
    slug:        "android-tv-vs-google-tv-vs-webos",
    title:       "Android TV vs Google TV vs webOS: Which Smart TV Platform Should You Buy?",
    excerpt:     "It's one of the first questions every TV buyer searches, and the platform you pick affects daily use far more than the screen specs do.",
    category:    "comparison",
    readTime:    5,
    publishedAt: "2025-06-18",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["LED TV", "Android TV", "Google TV", "webOS", "smart TV", "comparison"],
    relatedSlugs: ["how-to-choose-tv-size", "smart-home-appliances-2025"],
    content: [
      {
        type: "text",
        body: "Ask ten people which smart TV platform is best and you'll get ten different answers, because the right platform depends on what you actually watch and how you use a TV, not raw specs. Here's a practical breakdown of the three platforms we build our LED TVs on.",
      },
      {
        type: "text",
        heading: "What Each Platform Actually Is",
        body: "Android TV runs on Google's open Android operating system, giving it the widest app selection of the three. Google TV is Google's newer interface layered on the same Android base, built around content recommendations instead of an app grid. webOS is LG's platform, known for a fast, lightweight interface and a card-based launcher that's easy for non-technical users to navigate.",
      },
      {
        type: "list",
        heading: "Android TV: Best For",
        items: [
          "Widest app selection, including regional and niche streaming apps",
          "Google Play Store access for games and utilities",
          "Chromecast built in, for casting from any phone",
          "Buyers who already use Android phones and Google accounts daily",
        ],
      },
      {
        type: "list",
        heading: "Google TV: Best For",
        items: [
          "Households that want content suggestions instead of hunting through apps",
          "A cleaner home screen with recommendations pulled across services",
          "Multiple user profiles, each with separate recommendations",
          "Voice search across apps with a single remote button",
        ],
      },
      {
        type: "list",
        heading: "webOS: Best For",
        items: [
          "The fastest, most responsive everyday interface of the three",
          "Buyers who mainly use 5 to 6 core apps and don't need a huge app store",
          "A simpler learning curve for elderly family members",
          "Quick app switching without long load times",
        ],
      },
      {
        type: "table",
        heading: "Side-by-Side Comparison",
        headers: ["Factor", "Android TV", "Google TV", "webOS"],
        rows: [
          ["App store size",   "Largest",           "Large",              "Moderate"],
          ["Interface style",  "App grid",          "Recommendation-first", "Card launcher"],
          ["Speed",            "Good",              "Good",               "Fastest"],
          ["Best for",         "App variety",       "Content discovery",  "Simplicity and speed"],
          ["Learning curve",   "Moderate",          "Easy",               "Easiest"],
        ],
      },
      {
        type: "text",
        heading: "App Availability Matters More Than the Logo",
        body: "Before choosing a platform, check that the apps you actually use are available and regularly updated. All major Indian OTT apps run well on all three platforms. Where it gets specific: some niche regional and sports-streaming apps launch on Android TV first. If you rely on one of these, Android TV is the safer pick.",
      },
      {
        type: "tip",
        body: "Whichever platform you choose, connect to Wi-Fi during setup and let it install pending updates before first use. A day-one firmware update usually fixes the small interface lag some users notice out of the box.",
      },
      {
        type: "text",
        heading: "Our Recommendation",
        body: "If you want maximum flexibility and don't mind a slightly busier home screen, choose [Android TV](/products/led-tvs/android). If you prefer a curated, recommendation-driven experience, [Google TV](/products/led-tvs/google) is the better fit. If speed and simplicity matter most, especially for a bedroom or a shared family TV, [webOS](/products/led-tvs/webos-4k) is hard to beat. Not sure which screen size pairs best with your room? Our guide on [how to choose the right TV size](/blog/how-to-choose-tv-size) walks through the exact formula. You can browse our [full LED TV range](/products/led-tvs) across all three platforms and compare specs side by side.",
      },
    ],
  },

  // ── 12 ── Air cooler maintenance checklist ─────────────────────────────────
  {
    slug:        "air-cooler-maintenance-checklist",
    title:       "Air Cooler Maintenance Checklist for Every Season",
    excerpt:     "A few simple habits before, during, and after the season keep an air cooler running efficiently for years. Here is the complete checklist.",
    category:    "maintenance",
    readTime:    5,
    publishedAt: "2026-08-06",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["air cooler", "maintenance", "cleaning", "summer", "tips"],
    relatedSlugs: ["extend-infrared-cooktop-lifespan", "air-cooler-buying-tips", "commercial-vs-domestic-air-cooler"],
    content: [
      {
        type: "text",
        body: "An air cooler is one of the lowest maintenance appliances in an Indian home, but low maintenance does not mean no maintenance. A handful of simple habits at the start, middle, and end of the season keep the motor, pump, and cooling pads working properly for years instead of months. Here is a complete checklist to follow.",
      },
      {
        type: "text",
        heading: "Before the Season Starts",
        body: "Once temperatures start climbing, pull the cooler out of storage and inspect it before switching it on. Check the honeycomb pads for cracks, mould, or a stiff, brittle texture from sitting dry all winter. Wipe down the cabinet, check that the wheels roll freely, and confirm the power cord and plug show no fraying. A five minute inspection now saves a breakdown on the first hot afternoon.",
      },
      {
        type: "list",
        heading: "Weekly Checks While It Is Running",
        items: [
          "Top up the water tank rather than letting it run dry, since a dry pump burns out quickly",
          "Check the tank for algae or a slippery film and rinse it out if you see either",
          "Confirm the pads are staying evenly wet across their full width, not just at the top",
          "Listen for any new rattling or grinding sound from the motor or blower",
        ],
      },
      {
        type: "tip",
        body: "Add a tablespoon of white vinegar to the tank once a week if your area has hard water. It slows down mineral buildup on the cooling pads and keeps airflow strong.",
      },
      {
        type: "text",
        heading: "Monthly Deep Clean",
        body: "Once a month, drain the tank completely, remove the pads if your model allows it, and rinse them under running water to clear dust and mineral deposits. Wipe the inside of the tank and the pump housing, and check that the pump sits firmly in place. This single monthly habit is the biggest factor in how long the pads and pump last.",
      },
      {
        type: "warning",
        body: "Never leave water sitting in the tank for more than three days if the cooler is switched off. Stagnant water breeds bacteria fast and causes a musty smell that is difficult to remove later.",
      },
      {
        type: "text",
        heading: "Getting the Best Cooling Every Day",
        body: "Cross ventilation matters as much as the cooler itself. Keep a window or door slightly open on the wall opposite the unit so warm air has somewhere to go. A sealed room traps humidity and the cooling effect drops noticeably within an hour.",
      },
      {
        type: "text",
        heading: "End of Season Shutdown",
        body: "When the weather turns, do not simply switch the cooler off and cover it. Drain the tank fully, wipe it dry, and run the fan without water for about thirty minutes so the internals dry out completely. Store the pads separately in a dry place if possible, since pads left wet inside a closed cooler over months are the single biggest cause of mould by the next season.",
      },
      {
        type: "list",
        heading: "End of Season Checklist",
        items: [
          "Drain the tank completely and wipe it dry",
          "Run the fan without water for thirty minutes to dry the internals",
          "Clean or replace the cooling pads before storing",
          "Cover the cooler loosely rather than sealing it in plastic, so trapped moisture can escape",
          "Store it somewhere dry, away from direct sun and rain",
        ],
      },
      {
        type: "quote",
        body: "Most of the repair calls we get after summer trace back to one thing, a cooler stored wet at the end of the previous season. A dry shutdown takes half an hour and prevents almost all of it.",
        attribution: "Ansh Awal, Operations Manager, Elegant Galaxy",
      },
      {
        type: "text",
        heading: "When to Replace Rather Than Repair",
        body: "Cooling pads are inexpensive and worth replacing every season for consistent performance. The pump and motor are built to last several years with the care above. If you are unsure whether your cooler needs a part replaced or a full upgrade, our guide on [what to check before buying an air cooler](/blog/air-cooler-buying-tips) and our comparison of [commercial and domestic air cooler ranges](/blog/commercial-vs-domestic-air-cooler) cover what to look for in a replacement.",
      },
      {
        type: "cta",
        heading: "Browse the Full Air Cooler Range",
        body: "See every Elegant Galaxy air cooler, from compact domestic models to high capacity commercial units, with full specifications and pricing.",
        href: "/products/air-coolers",
        label: "View Air Coolers",
      },
      {
        type: "text",
        heading: "Keeping the Rest of Your Home Running Too",
        body: "An air cooler is not the only appliance that benefits from a seasonal routine. Our guide on [extending the life of your infrared cooktop](/blog/extend-infrared-cooktop-lifespan) covers the same kind of simple, regular habits for your kitchen, and our tips on [washing machine care](/blog/washing-machine-care-tips) round out a full home maintenance routine.",
      },
    ],
  },

  // ── 13 ── Infrared cooktop lifespan ────────────────────────────────────────
  {
    slug:        "extend-infrared-cooktop-lifespan",
    title:       "How to Extend the Life of Your Infrared Cooktop",
    excerpt:     "An infrared cooktop is built to last years with almost no upkeep. A few daily and monthly habits are all it takes to keep the glass surface and heating element performing like new.",
    category:    "maintenance",
    readTime:    4,
    publishedAt: "2026-08-06",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["infrared cooktop", "maintenance", "kitchen", "cleaning", "tips"],
    relatedSlugs: ["air-cooler-maintenance-checklist", "infrared-cooktop-buying-guide", "infrared-vs-gas-cooktop"],
    content: [
      {
        type: "text",
        body: "An infrared cooktop has no burner to clean, no grates to scrub, and no gas line to maintain, which is part of why households switch to one. That does not mean it needs zero care. A short daily wipe and a few monthly checks keep the glass surface, heating element, and controls working properly for years.",
      },
      {
        type: "text",
        heading: "After Every Use",
        body: "Let the surface cool completely before cleaning. Most infrared cooktops show a residual heat indicator that tells you when it is safe to touch. Wipe away spills and food residue with a soft cloth while they are still fresh, since anything left to bake onto the glass overnight becomes much harder to remove later.",
      },
      {
        type: "list",
        heading: "Daily Cleaning Steps",
        items: [
          "Wait for the residual heat indicator to turn off before wiping the surface",
          "Use a soft, damp cloth for everyday spills rather than an abrasive scourer",
          "For dried on residue, use a ceramic cooktop cleaner and a plastic scraper held flat against the glass",
          "Dry the surface fully so water spots do not build up over time",
        ],
      },
      {
        type: "warning",
        body: "Never use steel wool, an abrasive scrubber, or a knife to remove stuck on food. Even a small scratch on the glass surface weakens it and can affect how evenly heat spreads across the cooktop.",
      },
      {
        type: "text",
        heading: "Check Your Cookware Regularly",
        body: "A warped or uneven base is one of the most common reasons an infrared cooktop seems to lose power over time. It is rarely the cooktop itself. Every few months, place your regular pots and pans upside down on a flat surface and check for rocking or gaps. Cookware that no longer sits flat should be replaced for efficient heat transfer.",
      },
      {
        type: "tip",
        body: "Rotate heavy pots and pans slightly when you set them down rather than sliding them across the glass. Sliding cookware is the most common cause of fine surface scratches over time.",
      },
      {
        type: "text",
        heading: "Keep the Ventilation Clear",
        body: "Most infrared cooktops have small vents along the back or sides that let heat escape from the element underneath the glass. Keep this area free of dust, cloth, or clutter. A blocked vent makes the unit work harder than it needs to and can trigger the automatic shut off feature during normal cooking.",
      },
      {
        type: "text",
        heading: "Monthly Checks",
        body: "Once a month, unplug the cooktop and check the power cord for any fraying or damage. Wipe down the control panel and buttons with a barely damp cloth, since spilled liquid or grease around the controls is a common cause of unresponsive buttons over time.",
      },
      {
        type: "table",
        heading: "Quick Reference for Infrared Cooktop Care",
        headers: ["Task", "How Often", "Why It Matters"],
        rows: [
          ["Wipe the glass surface",         "After every use",  "Prevents residue from baking on and becoming hard to remove"],
          ["Check cookware for a flat base",  "Every few months", "Keeps heat transfer efficient and cooking times consistent"],
          ["Clear the ventilation area",      "Monthly",          "Stops the unit overheating or shutting off during cooking"],
          ["Inspect the power cord",          "Monthly",          "Catches wear before it becomes a safety issue"],
        ],
      },
      {
        type: "quote",
        body: "The infrared cooktop complaints we hear almost always trace back to cookware or a blocked vent, not the cooktop itself. Look after those two things and the appliance genuinely lasts for years.",
        attribution: "Sanjeev Awal, Owner and Founder, Elegant Galaxy",
      },
      {
        type: "text",
        heading: "If Something Still Feels Off",
        body: "If the cooktop is not heating evenly after checking your cookware and vents, or a power level setting stops responding, [contact our support team](/contact) rather than opening the unit yourself. Our guide on [choosing the right wattage and features when buying an infrared cooktop](/blog/infrared-cooktop-buying-guide) is also useful if you are comparing your current model against a replacement.",
      },
      {
        type: "cta",
        heading: "See the Full Infrared Cooktop Range",
        body: "Compare wattage options, safety features, and pricing across every Elegant Galaxy infrared cooktop.",
        href: "/products/infrared-cooktops",
        label: "View Infrared Cooktops",
      },
      {
        type: "text",
        heading: "A Full Home Maintenance Routine",
        body: "Good appliance habits tend to carry across the whole home. If you are cooling your home with an air cooler through the summer, our [air cooler maintenance checklist](/blog/air-cooler-maintenance-checklist) covers the same kind of simple, regular care, and our tips on [washing machine care](/blog/washing-machine-care-tips) complete the picture for the rest of the house.",
      },
    ],
  },

  // ── 14 ── Semi-automatic washing machine features explained ───────────────
  {
    slug:        "semi-automatic-washing-machine-features-explained",
    title:       "Every Feature on Our Semi-Automatic Washing Machines, Explained",
    excerpt:     "From the heavy wash pulsator to the double magic filter, here's what each feature on our semi-automatic range actually does and why it matters.",
    category:    "buying-guide",
    readTime:    5,
    publishedAt: "2026-08-14",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["washing machine", "semi-automatic", "features", "buying guide"],
    relatedSlugs: ["what-size-semi-automatic-washing-machine", "semi-automatic-vs-fully-automatic-washing-machine", "washing-machine-care-tips", "front-load-vs-top-load-washing-machine"],
    content: [
      {
        type: "text",
        body: "Spec sheets list a semi-automatic washing machine's features in a couple of lines, a pulsator, a steel drum, a filter, a buzzer, without saying what any of it actually does for your wash. Here's a closer look at each feature on our range, from the 7kg EGWM-7.0 up to the 12kg EGWM-12.0, and why it's there.",
      },
      {
        type: "text",
        heading: "The Heavy Wash Pulsator Does the Real Work",
        body: "At the base of the wash tub sits a disc-shaped pulsator that spins back and forth rather than continuously in one direction. That reversing motion drives clothes through a strong current of water and detergent, which is what actually lifts dirt out of the fabric. It's a simpler mechanism than a motor-driven tumbling drum, and that simplicity is exactly why it handles heavily soiled work clothes, bedsheets, and towels well without needing a long automated cycle.",
      },
      {
        type: "text",
        heading: "Diamond Steel Drum",
        body: "The wash tub itself is a Diamond Steel Drum across every capacity in our range, from 7kg to 12kg. Steel doesn't rust or crack the way some budget plastic tubs do over a few years of daily use, and the diamond-cut surface pattern helps water and detergent circulate evenly around the load instead of pooling in one spot.",
      },
      {
        type: "text",
        heading: "ABS Body Construction",
        body: "The outer body is moulded from ABS plastic rather than sheet metal. It won't dent from a knock while moving the machine between rooms or floors, doesn't corrode in humid bathrooms or balconies, and keeps the overall unit lighter, which matters if your washing machine doesn't have one permanent spot.",
      },
      {
        type: "list",
        heading: "Filter Type Changes With Capacity",
        items: [
          "7kg (EGWM-7.0) and 8kg (EGWM-8.0) models use a Lint Filter, a mesh bag that catches loose threads and fibre during the wash",
          "9kg and above (EGWM-9.0 through EGWM-12.0) step up to a Double Magic Filter, a two-stage filter that catches finer lint and hair more thoroughly",
          "The upgrade tracks load size logically, since bigger loads shed more lint per wash and benefit most from the extra filtering stage",
        ],
      },
      {
        type: "table",
        heading: "What Changes Across the Range",
        headers: ["Capacity", "Model", "Motor", "Filter Type"],
        rows: [
          ["7kg",  "EGWM-7.0",  "135W", "Lint Filter"],
          ["8kg",  "EGWM-8.0",  "135W", "Lint Filter"],
          ["9kg",  "EGWM-9.0",  "180W", "Double Magic Filter"],
          ["10kg", "EGWM-10.0", "180W", "Double Magic Filter"],
          ["11kg", "EGWM-11.0", "200W", "Double Magic Filter"],
          ["12kg", "EGWM-12.0", "200W", "Double Magic Filter"],
        ],
      },
      {
        type: "text",
        heading: "Two Wash Programs, Not a Single Fixed Cycle",
        body: "Every capacity ships with 2 wash programs rather than one fixed cycle, so you can match the wash to the load instead of running delicate fabrics through the same setting as heavily soiled ones. That's the main practical control you lose with a fully-automatic machine, where the program logic is built in and harder to override.",
      },
      {
        type: "text",
        heading: "The Buzzer",
        body: "Because a semi-automatic machine needs you to move clothes from the wash tub to the spin tub by hand, timing matters more than it does on a fully-automatic machine. The built-in buzzer sounds when a cycle finishes, so clothes don't sit soaking longer than intended while you're in another room.",
      },
      {
        type: "tip",
        body: "Match motor wattage to household size rather than picking the biggest number. 135W on the 7kg and 8kg models and 180W to 200W on the 9kg to 12kg models are both sized correctly for their tub capacity, a bigger motor on a smaller tub doesn't wash any better.",
      },
      {
        type: "quote",
        body: "People assume more features means more to go wrong. On a semi-automatic machine it's the opposite, every feature here, the pulsator, the filter, the buzzer, exists to make the manual steps easier, not to add complexity.",
        attribution: "Ansh Awal, Operations Manager, Elegant Galaxy",
      },
      {
        type: "cta",
        heading: "Compare All Six Capacities",
        body: "See full specifications, designs, and pricing across the entire semi-automatic range, from 7kg to 12kg.",
        href: "/products/washing-machines",
        label: "View Washing Machines",
      },
      {
        type: "text",
        heading: "Still Deciding Between Semi and Fully-Automatic?",
        body: "If you're still weighing the two designs against each other, our [semi-automatic vs fully-automatic comparison](/blog/semi-automatic-vs-fully-automatic-washing-machine) breaks down price, water usage, and running cost side by side. Once you've picked a machine, our guide on [habits that double your washing machine's lifespan](/blog/washing-machine-care-tips) covers the care routine that keeps these features working properly for years.",
      },
    ],
  },

  // ── 15 ── Air cooler features explained ────────────────────────────────────
  {
    slug:        "air-cooler-features-explained",
    title:       "Every Feature on Our Air Coolers, Explained",
    excerpt:     "From honeycomb pad sides to the Nirosha motor, here's what each feature on our air cooler range actually does and why it matters.",
    category:    "buying-guide",
    readTime:    5,
    publishedAt: "2026-08-20",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["air cooler", "features", "buying guide", "honeycomb pads"],
    relatedSlugs: ["commercial-vs-domestic-air-cooler", "air-cooler-buying-tips", "air-cooler-maintenance-checklist"],
    content: [
      {
        type: "text",
        body: "A spec sheet lists an air cooler's features in a handful of words, a motor rating, a pad type, a grill style, without explaining what any of it means for how the cooler actually performs in your home or shop. Here's a closer look at each feature across our range, from the domestic ICE WIND to the commercial ICE STORM+, and why it's there.",
      },
      {
        type: "text",
        heading: "Honeycomb Pads: Why the Number of Sides Matters",
        body: "The honeycomb pad is where warm air passes through wet cellulose and comes out cooled. Our commercial ICE COOL and ICE STORM models offer both a single side pad option and a three side, all round option, while every domestic model uses three side pads as standard. A single side pad concentrates air delivery in one direction, useful for a shop counter or a fixed spot facing a hall. Three side pads pull air in from all around the unit, which suits an open room where the cooler sits in the middle rather than against a wall.",
      },
      {
        type: "text",
        heading: "The Nirosha Motor: Sized Differently for Each Range",
        body: "Every cooler in our lineup runs on a Nirosha motor, but the wattage changes with the job. Domestic models use a 93W motor turning clockwise at 1350 RPM, built for six to ten hours of typical bedroom or living room use. Commercial models step up to a 120W motor running anti clockwise at the same 1350 RPM, rated for continuous, all day operation on a shop floor or in a warehouse. Matching motor size to duty cycle, not just to cooling area, is what keeps a cooler running for years instead of burning out early.",
      },
      {
        type: "list",
        heading: "Spiral Grill vs Louver Grill",
        items: [
          "Spiral grill, used on ICE COOL and ICE COOL+, spreads air in a wide, even pattern suited to open floors",
          "Louver grill, used on ICE STORM, ICE STORM+, and every domestic model, directs air in a more focused throw",
          "Both grill styles use the same fan and motor sizing within their range, so the choice comes down to how you want air distributed in the room",
        ],
      },
      {
        type: "table",
        heading: "What Changes Across the Range",
        headers: ["Model", "Type", "Grill", "Motor", "Fan Size"],
        rows: [
          ["ICE WIND",     "Domestic",   "Louver", "93W Nirosha",  '16"'],
          ["WIND STORM",   "Domestic",   "Louver", "93W Nirosha",  '16"'],
          ["ICE COOL",     "Commercial", "Spiral", "120W Nirosha", '19"'],
          ["ICE STORM",    "Commercial", "Louver", "120W Nirosha", '18.5"'],
        ],
      },
      {
        type: "text",
        heading: "Body and Blade Material",
        body: "Every cooler in the range uses a PPCP body, a plastic that resists cracking and fading under sun exposure better than painted sheet metal. Blade material is where domestic and commercial models split: domestic coolers use plastic ABS blades, light enough for the smaller 93W motor to spin efficiently, while commercial coolers use aluminium blades, stiffer and better suited to the higher air delivery a 120W motor pushes through them.",
      },
      {
        type: "tip",
        body: "If you're comparing two coolers with similar tank sizes, check the fan size and motor wattage together rather than either on its own. A bigger fan on a small motor won't move as much air as the spec sheet implies, and our range is built so the two are always matched.",
      },
      {
        type: "text",
        heading: "Air Delivery and What CMH Actually Tells You",
        body: "Air delivery is measured in CMH, cubic metres per hour, and it's a better predictor of real world cooling than tank size alone. Domestic models deliver around 5000 CMH, enough for a bedroom or living room with reasonable cross ventilation. Commercial models deliver up to 8200 CMH, built to push air across an open shop floor or godown where the space is much larger and less enclosed. Our [comparison of commercial and domestic air coolers](/blog/commercial-vs-domestic-air-cooler) covers how to match this figure to your actual floor area.",
      },
      {
        type: "quote",
        body: "People assume a bigger tank is the main thing to check. It isn't. Motor wattage, fan size, and air delivery working together is what actually determines whether a cooler keeps up with your space, the tank just decides how often you refill it.",
        attribution: "Sanjeev Awal, Owner and Founder, Elegant Galaxy",
      },
      {
        type: "warning",
        body: "Don't judge two coolers by tank capacity alone. A large tank paired with a small motor and fan will run longer between refills but won't cool a large or poorly ventilated space any faster.",
      },
      {
        type: "cta",
        heading: "Compare Every Model Side by Side",
        body: "See full specifications, capacities, and pricing across every Elegant Galaxy air cooler, commercial and domestic.",
        href: "/products/air-coolers",
        label: "View All Air Coolers",
      },
      {
        type: "text",
        heading: "Choosing and Then Looking After Your Cooler",
        body: "Once you've matched a model's features to your space, fit and running habits matter just as much as the spec sheet. Our guide on [what to check before you buy an air cooler](/blog/air-cooler-buying-tips) covers the practical details a spec sheet leaves out, and our [seasonal maintenance checklist](/blog/air-cooler-maintenance-checklist) keeps the pads, pump, and motor performing the way they're built to for years. Still unsure which model fits your space? [Get in touch](/contact) and our team will help you decide.",
      },
    ],
  },

  // ── 16 ── Interactive Smart Board buying guide ─────────────────────────────
  {
    slug:        "interactive-smart-board-buying-guide",
    title:       "Interactive Smart Board Buying Guide: Screen Size, Touch Points, and RAM Explained",
    excerpt:     "An interactive smart board looks like a giant tablet on a stand, but a classroom, a training room, and a boardroom each need a different size and spec. Here's what actually matters before you buy one.",
    category:    "buying-guide",
    readTime:    5,
    publishedAt: "2026-08-25",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["interactive smart board", "smart board", "classroom technology", "buying guide"],
    relatedSlugs: ["interactive-smart-board-vs-projector-whiteboard", "led-tv-buying-guide-features", "how-to-choose-tv-size"],
    content: [
      {
        type: "text",
        body: "An interactive smart board replaces the whiteboard, the projector, and often the classroom PC with one touch enabled display running its own operating system. The idea is simple, but the spec sheet is not, since the right screen size, touch technology, and memory depend heavily on the room it's going into. Here is what to actually check.",
      },
      {
        type: "text",
        heading: "Screen Size: Match It to the Room, Not the Budget",
        body: "The biggest sizing mistake is treating a smart board like a TV, where bigger is simply better if you can afford it. A smart board also has to be reachable for touch input, which changes the calculation. A 55 to 65 inch board suits a standard classroom or meeting room where someone stands close enough to write on it directly. A 75 to 86 inch board suits a larger classroom, training hall, or auditorium where visibility from the back row matters more than close range touch reach.",
      },
      {
        type: "table",
        heading: "Elegant Galaxy Interactive Smart Board Range",
        headers: ["Size", "Model", "Power Consumption", "Net Weight", "Best For"],
        rows: [
          ["55\"",  "EGIP-55",  "198W", "24kg", "Standard classroom, small meeting room"],
          ["65\"",  "EGIP-65",  "248W", "36kg", "Larger classroom, training room"],
          ["75\"",  "EGIP-75",  "330W", "54kg", "Coaching centre, boardroom"],
          ["85\"",  "EGIP-85",  "400W", "66kg", "Large training hall, auditorium front"],
          ["86\"",  "EGIP-86",  "400W", "66kg", "Same use case as 85\", alternate panel size"],
          ["98\"",  "EGIP-98",  "598W", "82kg", "Large auditorium, corporate town hall"],
          ["105\"", "EGIP-105", "515W", "87kg", "Ultra wide 21:9, dual content or video wall use"],
          ["110\"", "EGIP-110", "785W", "96kg", "Largest venues, 120Hz for fast motion content"],
        ],
      },
      {
        type: "text",
        heading: "Touch Points: Why 20 Point Multi Touch Matters",
        body: "Every Elegant Galaxy smart board uses infrared touch technology with 20 point multi touch and a 5ms response time. In practical terms, that means up to 20 fingers or styluses can be registered on the screen at once, which is what allows two students or two presenters to write or annotate at the same time without the board losing track of either input. A lower point count feels fine in a demo but becomes a genuine limitation in a real classroom with group work.",
      },
      {
        type: "list",
        heading: "What to Check Before Buying",
        items: [
          "Touch point count. 20 point multi touch supports genuine group use with more than one presenter",
          "Touch response time. Under 10ms feels instant, anything higher introduces a noticeable lag between the pen and the mark",
          "Surface protection. Anti glare tempered glass resists scratches from daily marker and stylus use",
          "RAM and storage. Enough to run the built in whiteboard app, a browser, and a video call app together without lag",
          "Speaker wattage. Built in audio needs to fill the room without an external sound system for most classrooms",
          "Refresh rate. Matters more for video heavy content than for static whiteboard use",
        ],
      },
      {
        type: "tip",
        body: "If two or more people will regularly write on the board at once, a training room run jointly by two trainers for example, don't compromise on touch points to save on screen size. A smaller board with strong multi touch performs better in that scenario than a bigger board that struggles with simultaneous input.",
      },
      {
        type: "text",
        heading: "RAM and Storage: Enough for the OS, Not for Heavy Multitasking",
        body: "Our smart boards run Android 11 with 4GB RAM, expandable to 8GB DDR4, and 32GB of storage, expandable to 128GB eMMC. That's comfortable for the built in whiteboard software, a browser, and a video conferencing app running together, which covers the vast majority of classroom and meeting room use. If the board will also run a heavier third party teaching platform or multiple apps simultaneously as a daily habit, the 8GB configuration is worth the upgrade over the base 4GB.",
      },
      {
        type: "warning",
        body: "Don't undersize RAM if the board will be used for video conferencing alongside a presentation app. Running a video call and an interactive whiteboard app together is the most memory intensive combination a smart board typically handles, and it's where a 4GB board can start to lag.",
      },
      {
        type: "text",
        heading: "The 105 Inch Ultra Wide Panel: A Different Use Case",
        body: "The EGIP-105 breaks from the 16:9 aspect ratio the rest of the range uses, running a 21:9 ultra wide panel instead. That shape is not simply a bigger version of the same classroom use. It is built for showing two sources side by side, a video call and a presentation, or a document and a whiteboard, without switching between them. It suits a boardroom or a control room more than a standard classroom.",
      },
      {
        type: "text",
        heading: "Common Specs Across the Whole Range",
        body: "Regardless of size, every board in the range shares the same panel type, an a-Si TFT-LCD panel rated at 450 cd/m² brightness with a 5000:1 contrast ratio and 1.07 billion colours, along with RJ45, dual band Wi-Fi, and Bluetooth 5.0 connectivity, and built in 2 × 15W speakers. Sizing decisions come down to the room, not a compromise in core display quality.",
      },
      {
        type: "cta",
        heading: "Compare Every Smart Board Size",
        body: "See full specifications, dimensions, and pricing across the entire Elegant Galaxy Interactive Smart Board range, from 55 inches to 110 inches.",
        href: "/products/led-tvs/smart-board",
        label: "View Interactive Smart Boards",
      },
      {
        type: "text",
        heading: "Still Deciding Between a Smart Board and a Projector?",
        body: "If you are weighing a smart board against a traditional projector and whiteboard setup, our comparison of interactive smart boards against projectors and whiteboards breaks down the cost, maintenance, and day to day usability differences.",
      },
    ],
  },

  // ── 17 ── Interactive Smart Board vs projector and whiteboard ─────────────
  {
    slug:        "interactive-smart-board-vs-projector-whiteboard",
    title:       "Interactive Smart Board vs Projector and Whiteboard: What Schools and Offices Should Know",
    excerpt:     "A projector and whiteboard combination has run classrooms and meeting rooms for decades. An interactive smart board replaces both, but is it actually worth the switch? Here's an honest comparison.",
    category:    "comparison",
    readTime:    5,
    publishedAt: "2026-08-28",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["interactive smart board", "projector", "whiteboard", "classroom technology", "comparison"],
    relatedSlugs: ["interactive-smart-board-buying-guide", "led-tv-buying-guide-features", "become-appliance-distributor-india"],
    content: [
      {
        type: "text",
        body: "Most schools and offices still run on a projector aimed at a wall or a whiteboard, and a separate whiteboard for writing. It's a familiar setup, and it works, but an interactive smart board is quietly replacing both in newer classrooms and meeting rooms. The question is whether that replacement is actually worth it for your room, not just whether the technology is newer.",
      },
      {
        type: "text",
        heading: "What Each Setup Actually Involves",
        body: "A projector and whiteboard setup needs a projector, a screen or blank wall, a separate physical whiteboard for writing, markers, and usually a laptop connected by cable or wireless dongle. An interactive smart board combines the display, the writing surface, and a built in computer running Android into a single unit that only needs a power socket and, optionally, a Wi-Fi connection.",
      },
      {
        type: "table",
        heading: "Side by Side Comparison",
        headers: ["Factor", "Projector + Whiteboard", "Interactive Smart Board"],
        rows: [
          ["Setup", "Multiple devices, cables, mounting", "Single unit, wall mounted or on a stand"],
          ["Image quality in daylight", "Washes out without curtains or blinds", "Bright display, unaffected by ambient light"],
          ["Writing surface", "Separate physical whiteboard or dry erase wall", "Touch screen doubles as the writing surface"],
          ["Saving what's written", "Manual, photograph the board", "Built in save, export, and share"],
          ["Bulb or lamp replacement", "Recurring cost every 1 to 2 years", "None, no projector lamp"],
          ["Multi user writing", "One marker at a time", "Up to 20 point multi touch"],
          ["Video calls and apps", "Needs a separate laptop and camera", "Built in Android OS runs apps directly"],
          ["Upfront cost", "Lower per component", "Higher as a single unit"],
        ],
      },
      {
        type: "text",
        heading: "Where a Projector and Whiteboard Still Make Sense",
        body: "For an occasionally used room, or a space with a very tight budget, a projector and whiteboard combination remains the cheaper entry point. It also works in rooms too large for even our biggest 110 inch smart board to be clearly visible from the back, where a projected image against a large screen still has an edge. And if the room already has a working projector and just needs occasional use, replacing it purely for the upgrade rarely pays back quickly.",
      },
      {
        type: "text",
        heading: "Where a Smart Board Clearly Wins",
        body: "Daylight is the biggest practical difference. A projected image needs a dimmed room to stay legible, which means blinds, curtains, or scheduling around window glare. A smart board's display stays clear regardless of ambient light, which matters enormously in classrooms with large windows or offices that can't easily be darkened. The other daily win is not having to reconnect a laptop and dongle every time a class or meeting starts. The board itself runs the software.",
      },
      {
        type: "list",
        heading: "Running Cost Differences That Add Up Over Time",
        items: [
          "Projector bulbs typically need replacement every 1 to 2 years of regular use, at real cost each time",
          "A whiteboard needs markers and cleaner replenished constantly, and ghosting builds up over years of use",
          "A smart board has no bulb, no markers, and no ghosting. The touch surface is the only wear part",
          "Saving a whiteboard's content usually means someone photographs it before erasing. A smart board saves and exports it in a couple of taps",
        ],
      },
      {
        type: "tip",
        body: "If your current setup is a projector plus whiteboard that gets heavy daily use, calculate the annual cost of bulb replacements and marker supplies before deciding purely on the smart board's higher upfront price. For a room used every day, the gap narrows faster than most people expect.",
      },
      {
        type: "warning",
        body: "Don't buy a smart board sized for a small meeting room and expect it to work in a large hall. Beyond roughly 12 to 15 metres of viewing distance, even our largest 110 inch board becomes hard to read from the back, and a projector against a large screen remains the more practical choice.",
      },
      {
        type: "quote",
        body: "The schools and offices that switch to a smart board almost never go back, not because the picture is better, but because nobody has to fight with a dongle or dig out a spare marker five minutes before a class starts.",
        attribution: "Sanjeev Awal, Owner and Founder, Elegant Galaxy",
      },
      {
        type: "text",
        heading: "Our Recommendation",
        body: "For a classroom, training room, or boardroom used daily, an interactive smart board pays for itself in convenience within the first term, even before counting the bulb and marker savings. For a large hall or a rarely used space, a projector and whiteboard combination remains a reasonable, lower cost choice. Our interactive smart board buying guide covers how to pick the right size and specification once you've decided to make the switch.",
      },
      {
        type: "cta",
        heading: "See the Full Interactive Smart Board Range",
        body: "Compare screen sizes from 55 to 110 inches, touch specifications, and pricing across the entire Elegant Galaxy Interactive Smart Board lineup.",
        href: "/products/led-tvs/smart-board",
        label: "View Interactive Smart Boards",
      },
    ],
  },

  // ── 18 ── What size semi-automatic washing machine do you need ──────────────
  {
    slug:        "what-size-semi-automatic-washing-machine",
    title:       "What Size Semi Automatic Washing Machine Do You Actually Need?",
    excerpt:     "Buy too small and you run extra loads every week. Buy too big and you pay for space you never fill. Here is how to match washer capacity to your household.",
    category:    "buying-guide",
    readTime:    5,
    publishedAt: "2026-09-01",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["washing machine", "semi automatic", "capacity", "buying guide"],
    relatedSlugs: ["semi-automatic-washing-machine-features-explained", "semi-automatic-vs-fully-automatic-washing-machine", "washing-machine-care-tips"],
    content: [
      {
        type: "text",
        body: "Capacity is the first number on a washing machine label and the one buyers most often get wrong. It is measured in kilograms of dry laundry the wash tub can hold in a single load, not the weight of the machine itself. Pick a size below what your household actually generates and you end up splitting wash day into two or three loads. Pick one well above it and you have paid more, given up floor space, and gained nothing. Our semi automatic range runs from 7kg up to 12kg, and this guide walks through how to land on the right one.",
      },
      {
        type: "text",
        heading: "Start With Household Size, Then Adjust",
        body: "The fastest way to a rough answer is headcount. A single person or a couple rarely needs more than 7kg. A family of four is comfortable at 9kg or 10kg. A larger or joint family, or any home that washes bedsheets, curtains, and towels in bulk on the weekend, is better served by 11kg or 12kg. Headcount gets you close, but two homes of the same size can have very different laundry habits, so treat it as a starting point rather than the final call.",
      },
      {
        type: "table",
        heading: "Semi Automatic Capacity Guide by Household",
        headers: ["Capacity", "Model", "Motor", "Filter", "Best For"],
        rows: [
          ["7kg",  "EGWM-7.0",  "135W", "Lint Filter",         "1 to 2 people, a single person or a couple"],
          ["8kg",  "EGWM-8.0",  "135W", "Lint Filter",         "2 to 3 people, a small family with light loads"],
          ["9kg",  "EGWM-9.0",  "180W", "Double Magic Filter", "3 to 4 people, regular family washing"],
          ["10kg", "EGWM-10.0", "180W", "Double Magic Filter", "4 to 5 people, or a family that washes every other day"],
          ["11kg", "EGWM-11.0", "200W", "Double Magic Filter", "5 to 6 people, frequent heavy loads"],
          ["12kg", "EGWM-12.0", "200W", "Double Magic Filter", "Large or joint families, bulk weekend washing"],
        ],
      },
      {
        type: "text",
        heading: "How Often You Wash Changes the Answer",
        body: "A family of four that runs the machine daily can sit comfortably at 9kg, because no single load ever gets very large. The same family washing only twice a week piles up far more laundry per session and is better off at 11kg. Before fixing on a capacity, think about how many wash days you actually want per week and size up if the honest answer is one or two.",
      },
      {
        type: "list",
        heading: "Things That Push You Toward a Larger Capacity",
        items: [
          "You wash heavy items like double bedsheets, blankets, and curtains at home rather than sending them out",
          "Your household includes young children, which roughly doubles the laundry a similar sized adult home produces",
          "You prefer to wash once or twice a week rather than in small daily loads",
          "Someone in the home works a job that produces heavily soiled clothes daily",
        ],
      },
      {
        type: "list",
        heading: "Things That Keep You in the Smaller Range",
        items: [
          "One or two people in the home with a steady, predictable laundry volume",
          "You wash frequently and never let clothes pile up for the week",
          "Floor space is tight, and a smaller footprint matters more than headroom on load size",
          "You rarely wash bulky household linen at home",
        ],
      },
      {
        type: "tip",
        body: "A semi automatic wash tub works best filled to about three quarters, never packed to the top. If your typical load already fills a 9kg tub to the brim, you have effectively outgrown it and should be looking at 11kg or 12kg. Our guide on [habits that double your washing machine's lifespan](/blog/washing-machine-care-tips) explains why overloading is the single fastest way to wear out the motor and drum.",
      },
      {
        type: "text",
        heading: "Does a Bigger Capacity Cost More to Run?",
        body: "Only slightly, and only when the tub is actually full. Motor wattage steps up with capacity across our range, 135W on the 7kg and 8kg, 180W on the 9kg and 10kg, and 200W on the 11kg and 12kg, but a semi automatic machine draws power for a much shorter cycle than a fully automatic one, and you control the water it uses. The bigger cost of oversizing is the purchase price, not the electricity bill. If running cost is your main concern, our guide on [cutting your appliance electricity bill](/blog/lower-electricity-bill-appliances) covers where the real savings are.",
      },
      {
        type: "text",
        heading: "The Rest of the Machine Stays the Same",
        body: "Capacity is the main thing that changes across the range, but not the only thing. Every model shares the Heavy Wash Pulsator, the Diamond Steel Drum, the ABS body, two wash programs, and the end of cycle buzzer. The filter is the other step change, a Lint Filter on the 7kg and 8kg, and a Double Magic Filter from 9kg upward for the finer lint that larger loads shed. Our breakdown of [every feature on the semi automatic range](/blog/semi-automatic-washing-machine-features-explained) explains what each of those parts does.",
      },
      {
        type: "warning",
        body: "Do not size down purely to save on the purchase price if your household clearly generates large loads. Running an undersized machine at full capacity every wash strains the pulsator and bearings, and you lose in repair costs and a shorter lifespan what you saved at the counter.",
      },
      {
        type: "quote",
        body: "Most people who come back unhappy about capacity bought one size too small to save a little money, then found themselves running the machine twice as often. Almost nobody regrets going one size up.",
        attribution: "Ansh Awal, Operations Manager, Elegant Galaxy",
      },
      {
        type: "text",
        heading: "Still Choosing Between Semi and Fully Automatic?",
        body: "If you have not settled on a semi automatic machine yet, our [semi automatic vs fully automatic comparison](/blog/semi-automatic-vs-fully-automatic-washing-machine) weighs price, water use, and running cost side by side, and our [front load vs top load guide](/blog/front-load-vs-top-load-washing-machine) covers the fully automatic side of that choice.",
      },
      {
        type: "cta",
        heading: "Compare All Six Capacities",
        body: "See full specifications, lid designs, and pricing across the entire Elegant Galaxy semi automatic washing machine range, from 7kg to 12kg.",
        href: "/products/washing-machines",
        label: "View Washing Machines",
      },
      {
        type: "text",
        heading: "Need a Second Opinion?",
        body: "Tell us your household size and how often you wash, and we will point you to the right capacity. [Get in touch](/contact) and our team will help you decide.",
      },
    ],
  },

  // ── 19 ── Infrared cooktop vs induction cooktop ────────────────────────────
  {
    slug:        "infrared-cooktop-vs-induction-cooktop",
    title:       "Infrared Cooktop vs Induction Cooktop: Which One Fits Your Kitchen?",
    excerpt:     "Both sit flush on the counter and run on electricity, but they heat food in completely different ways, and the cookware in your kitchen usually decides which one is right.",
    category:    "comparison",
    readTime:    5,
    publishedAt: "2026-09-03",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["infrared cooktop", "induction cooktop", "kitchen appliances", "comparison"],
    relatedSlugs: ["infrared-vs-gas-cooktop", "infrared-cooktop-buying-guide", "extend-infrared-cooktop-lifespan"],
    content: [
      {
        type: "text",
        body: "An infrared cooktop and an induction cooktop look almost identical on the shelf. Both are flat ceramic glass panels with touch controls that plug into a wall socket. The difference is in how the heat is made, and that one difference decides what cookware you can use, how efficient the cooktop is, and how hot the surface gets. Here is an honest comparison to help you pick.",
      },
      {
        type: "text",
        heading: "How Each One Heats",
        body: "An induction cooktop creates a magnetic field that induces a current directly inside the base of the pan, so the pan itself becomes the heat source while the glass stays relatively cool. An infrared cooktop works more like a very fast electric hotplate. A heating element under the glass glows red, the glass gets hot, and that heat passes into whatever is sitting on it. Our EG Infrared Cooktop, model EGIR-1000S, uses a 2400W element under a ceramic glass surface with a touch panel and a timer up to 180 minutes.",
      },
      {
        type: "text",
        heading: "Cookware Is Usually the Deciding Factor",
        body: "Induction only works with cookware that a magnet sticks to, which means steel and cast iron with a flat base. Aluminium, copper, glass, ceramic, and clay pots will not heat on induction at all. An infrared cooktop has no such restriction. Any flat bottomed vessel works, whatever it is made of. If your kitchen has a mix of aluminium kadais, a steel tawa, and the occasional glass or clay pot, an infrared cooktop uses all of them. If everything you own is already flat based steel, induction becomes a real option.",
      },
      {
        type: "table",
        heading: "Infrared vs Induction at a Glance",
        headers: ["Factor", "Infrared Cooktop", "Induction Cooktop"],
        rows: [
          ["Cookware accepted", "Any flat bottomed vessel: steel, aluminium, copper, glass, ceramic", "Only magnetic metal: steel or cast iron with a flat base"],
          ["How heat is made", "Element heats the glass, glass heats the pan", "Magnetic field heats the pan directly"],
          ["Energy efficiency", "Around 60 to 70 percent", "Around 85 to 90 percent"],
          ["Surface after cooking", "Very hot, stays hot for several minutes", "Only the pan area is warm, cools quickly"],
          ["Slightly warped cookware", "Still usable, tolerates minor unevenness", "Poor contact, heats unevenly or cuts out"],
          ["Direct flame tasks like roasting papad", "Not possible, but a hot surface helps", "Not possible, pan contact only"],
          ["Best suited to", "Mixed cookware kitchens, simpler needs", "All steel kitchens chasing lowest running cost"],
        ],
      },
      {
        type: "text",
        heading: "Running Cost and Efficiency",
        body: "Induction is the more efficient of the two because it puts energy straight into the pan with very little lost to the air. An infrared cooktop loses some heat warming the glass and the space around the vessel, so it draws a little more power for the same cooking. Over a year of daily use the gap is real but modest for most households. If you want to see where appliance electricity actually goes, our guide on [lowering your appliance electricity bill](/blog/lower-electricity-bill-appliances) has the full picture.",
      },
      {
        type: "list",
        heading: "Where an Infrared Cooktop Is the Better Choice",
        items: [
          "You want to keep using aluminium, copper, glass, or clay cookware you already own",
          "Your existing pots are not all perfectly flat, and buying a full new set is not worth it",
          "You value a simpler appliance with fewer compatibility rules to remember",
          "You occasionally want a very hot surface for tasks induction cannot do",
        ],
      },
      {
        type: "list",
        heading: "Where an Induction Cooktop Pulls Ahead",
        items: [
          "Every pot and pan you own already has a flat magnetic base",
          "Lowest possible running cost is your top priority",
          "You want the surrounding glass to stay cool with children in the kitchen",
          "You cook mostly on the boil and simmer settings where induction is very precise",
        ],
      },
      {
        type: "tip",
        body: "Before choosing induction, walk through your kitchen with a fridge magnet and touch it to the base of every pot and pan. Anything the magnet does not grip will not work on induction. If that is more than one or two pieces, an infrared cooktop will save you a cookware bill. Our [infrared cooktop buying guide](/blog/infrared-cooktop-buying-guide) covers what else to check once you have decided.",
      },
      {
        type: "warning",
        body: "The infrared cooktop surface stays hot for several minutes after you switch it off, hotter and for longer than an induction top. Keep the residual heat indicator in view and keep children away from the glass until it has fully cooled.",
      },
      {
        type: "text",
        heading: "What About Gas?",
        body: "If you are also weighing either electric option against your existing LPG stove, that is a separate comparison worth reading. Our guide on [infrared cooktop vs gas cooktop](/blog/infrared-vs-gas-cooktop) covers running cost, safety, and the cooking tasks where a flame still has an edge.",
      },
      {
        type: "quote",
        body: "People ask which is better as if there is one answer. The better question is what is in your kitchen cupboard right now. That decides it more often than efficiency numbers do.",
        attribution: "Sanjeev Awal, Owner and Founder, Elegant Galaxy",
      },
      {
        type: "text",
        heading: "Our Recommendation",
        body: "For most Indian kitchens with a mix of cookware built up over years, an infrared cooktop is the more practical electric option, because it works with everything and asks nothing new of you. If your kitchen is already all flat based steel and you cook mainly by boiling and simmering, induction will run a little cheaper. Whichever you choose, a few care habits keep the glass performing for years. Our guide on [extending an infrared cooktop's lifespan](/blog/extend-infrared-cooktop-lifespan) covers them.",
      },
      {
        type: "cta",
        heading: "See the Elegant Galaxy Infrared Cooktop",
        body: "Check the 2400W element, ceramic glass surface, safety cut offs, timer, and pricing on the EGIR-1000S infrared cooktop.",
        href: "/products/infrared-cooktops",
        label: "View Infrared Cooktops",
      },
      {
        type: "text",
        heading: "Still Not Sure?",
        body: "Tell us what cookware you use most and how you cook, and we will tell you which cooktop suits your kitchen. [Get in touch](/contact) and our team will help.",
      },
    ],
  },

  // ── 22 ── The full Elegant Galaxy product range ───────────────────────────────
  {
    slug:        "elegant-galaxy-product-range-guide",
    title:       "The Elegant Galaxy Product Range: One Brand for the Whole Home",
    excerpt:     "Air coolers, washing machines, LED TVs, infrared cooktops, and interactive smart boards, all from one maker. Here is how the range fits together and where to start for each room.",
    category:    "buying-guide",
    readTime:    6,
    publishedAt: "2026-09-08",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["product range", "air cooler", "washing machine", "LED TV", "infrared cooktop", "buying guide"],
    relatedSlugs: ["lower-electricity-bill-appliances", "commercial-vs-domestic-air-cooler", "front-load-vs-top-load-washing-machine", "how-to-choose-tv-size"],
    content: [
      {
        type: "text",
        body: "Elegant Galaxy builds appliances across the categories a home actually uses every day: cooling, laundry, entertainment, and cooking, plus interactive smart boards for classrooms and offices. Instead of hunting across five brands with five service numbers, you can fit out a full home from one maker. This guide walks through the [complete product range](/products) and points you to the right starting place for each room.",
      },
      {
        type: "text",
        heading: "Why One Brand for the Whole Home Helps",
        body: "Buying across a single range keeps things simple after the sale. There is one [warranty and support](/support/warranty) process to remember, one [distributor and dealer network](/distributors) behind every product, and a consistent approach to build quality and spare parts. If a part is needed two years later, it is a familiar catalogue rather than a discontinued model from a brand that has moved on.",
      },
      {
        type: "text",
        heading: "Air Coolers for the Dry Summer Months",
        body: "The [air cooler range](/products/air-coolers) splits into two families. Commercial air coolers with larger tanks and stronger motors are built for shops, workshops, and halls that run 10 to 14 hours a day. Domestic air coolers are compact and quieter, tuned for a bedroom or living room overnight. Picking the wrong family is the most common air cooler mistake, so start with our guide on [commercial versus domestic air coolers](/blog/commercial-vs-domestic-air-cooler), then read the [five things nobody tells you before you buy an air cooler](/blog/air-cooler-buying-tips) for tank size and humidity advice.",
      },
      {
        type: "text",
        heading: "Washing Machines for Every Water Situation",
        body: "The [washing machine range](/products/washing-machines) covers semi automatic and fully automatic designs, in both top load and front load formats. Your water supply usually decides the shape: irregular supply and low pressure favour a semi automatic or top load machine, while steady pressure opens up front load. Read [semi automatic versus fully automatic](/blog/semi-automatic-vs-fully-automatic-washing-machine) and [front load versus top load](/blog/front-load-vs-top-load-washing-machine) to narrow it down, then keep the machine running for a decade with our [seven washing machine care habits](/blog/washing-machine-care-tips).",
      },
      {
        type: "text",
        heading: "LED TVs and the Living Room",
        body: "The [LED TV range](/products/led-tvs) pairs 4K and Full HD panels with a smart platform, Dolby Audio passthrough, and a voice enabled remote. The single biggest factor in how much you enjoy a TV is getting the size right, so begin with [how to choose the right TV size](/blog/how-to-choose-tv-size), then use the [LED TV buying guide](/blog/led-tv-buying-guide-features) to work out which features are worth paying for. Lost or damaged remote? We supply [replacement TV remotes](/products/led-tvs/remotes) for every model.",
      },
      {
        type: "text",
        heading: "Infrared Cooktops for a Cleaner Kitchen",
        body: "An [infrared cooktop](/products/infrared-cooktops) works with any flat bottomed vessel, whatever the metal, which makes it an easy electric upgrade for a kitchen full of mixed cookware. If you are weighing it against your gas stove, read [infrared cooktop versus gas burner](/blog/infrared-vs-gas-cooktop). If you are choosing between the two flat glass options, [infrared cooktop versus induction cooktop](/blog/infrared-cooktop-vs-induction-cooktop) covers which one your cookware suits.",
      },
      {
        type: "text",
        heading: "Interactive Smart Boards for Classrooms and Offices",
        body: "Beyond the home, the interactive smart board brings a large touch screen, built in whiteboard, and screen sharing to schools, coaching centres, and meeting rooms. Our [interactive smart board buying guide](/blog/interactive-smart-board-buying-guide) explains screen size, touch technology, and what to check before mounting one, and [how a smart board compares to a projector and whiteboard](/blog/interactive-smart-board-vs-projector-whiteboard) covers whether the upgrade is worth it.",
      },
      {
        type: "list",
        heading: "How the Range Fits Together",
        items: [
          "Living room: an LED TV sized to your seating distance, with an air cooler for the dry months",
          "Bedroom: a compact domestic air cooler and a smaller Full HD TV",
          "Kitchen: an infrared cooktop as the primary hob, with your gas cylinder kept as backup",
          "Utility area: a washing machine matched to your household size and water pressure",
          "Shop, workshop, or hall: a commercial air cooler sized above the floor area",
          "Classroom or office: an interactive smart board with the right mounting for the room",
        ],
      },
      {
        type: "table",
        heading: "The Elegant Galaxy Range at a Glance",
        headers: ["Category", "Best For", "Where to Start"],
        rows: [
          ["Air coolers",             "Dry pre monsoon heat, roughly April to June", "Room size, tank capacity, commercial or domestic"],
          ["Washing machines",        "Year round laundry",                          "Your water pressure and supply pattern"],
          ["LED TVs",                 "Year round entertainment",                    "Viewing distance and room size"],
          ["Infrared cooktops",       "Year round cooking",                          "The cookware you already own"],
          ["Interactive smart boards","Schools, coaching centres, offices",           "Room size and wall mounting"],
        ],
      },
      {
        type: "tip",
        body: "Buy seasonal products in the off season. Air coolers are cheaper and easier to get serviced in winter, and TVs see their best pricing outside the festival rush. Planning ahead also gives you time to compare running costs, which our guide on [cutting your electricity bill](/blog/lower-electricity-bill-appliances) breaks down appliance by appliance.",
      },
      {
        type: "text",
        heading: "Running Costs Across the Range",
        body: "Every appliance in the range is designed to work fully offline, so smart features are an addition rather than a requirement. What matters more for your monthly bill is how each product is used: wash temperature on the washing machine, brightness on the TV, wattage setting on the cooktop, and fan speed on the cooler. The [electricity bill guide](/blog/lower-electricity-bill-appliances) covers all four, and [what is actually worth it in smart appliances](/blog/smart-home-appliances-2025) explains which connected features earn their place.",
      },
      {
        type: "cta",
        heading: "Explore the Full Product Range",
        body: "See every air cooler, washing machine, LED TV, and infrared cooktop with full specifications, capacities, and pricing in one place.",
        href: "/products",
        label: "View All Products",
      },
      {
        type: "text",
        heading: "Buying in Bulk or Reselling",
        body: "If you run a retail shop or want to supply appliances across a territory, Elegant Galaxy appoints [distributors and dealers](/distributors) across all four home categories. A single partner can cover air coolers in summer, washing machines and TVs year round, and cooktops through the year, which smooths out cash flow. Our guide on [how to become an appliance distributor in India](/blog/become-appliance-distributor-india) walks through what it takes.",
      },
      {
        type: "text",
        heading: "Not Sure Where to Start?",
        body: "Tell us the room, the space, and roughly how you plan to use the appliance, and our team will point you to the right model. [Get in touch](/contact) and we will help you choose.",
      },
    ],
  },

  // ── 23 ── Air cooler vs air conditioner ───────────────────────────────────────
  {
    slug:        "air-cooler-vs-air-conditioner",
    title:       "Air Cooler vs Air Conditioner: Which Is Right for Your Home?",
    excerpt:     "Both beat the heat, but in very different ways. Here is how running cost, humidity, fresh air, and upfront spend compare, and when an air cooler is the smarter buy.",
    category:    "comparison",
    readTime:    6,
    publishedAt: "2026-12-15",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["air cooler", "air conditioner", "comparison", "electricity bill", "summer", "India"],
    relatedSlugs: ["air-cooler-buying-tips", "choose-air-cooler-size-for-room", "lower-electricity-bill-appliances"],
    content: [
      {
        type: "text",
        body: "Every summer the same question comes up: should you buy an air conditioner or an air cooler? They solve the same problem, but they work on completely different principles, and the right answer depends on your climate, your room, and what you are willing to spend each month. This guide compares the two honestly, including the situations where an air cooler is the wrong choice.",
      },
      {
        type: "text",
        heading: "How Each One Actually Cools",
        body: "An air conditioner removes heat and moisture from a closed room using a refrigerant cycle, and dumps that heat outside through an outdoor unit. An air cooler works by evaporation: a fan pulls warm air through wet honeycomb pads, the water evaporates, and the air that comes out is cooler and slightly more humid. There is no refrigerant and no outdoor unit, which is why a cooler is so much simpler and cheaper to run. Our [seven-point list of what to know before buying an air cooler](/blog/air-cooler-buying-tips) goes deeper on the humidity limits of this approach.",
      },
      {
        type: "table",
        heading: "Air Cooler vs Air Conditioner at a Glance",
        headers: ["Factor", "Air Cooler", "Air Conditioner"],
        rows: [
          ["Cooling method",    "Evaporation through wet pads",           "Refrigerant cycle, heat moved outdoors"],
          ["Best climate",      "Hot and dry (low humidity)",             "Works in any humidity, including coastal"],
          ["Room condition",    "Needs a window or door open for airflow", "Needs a sealed room to work well"],
          ["Fresh air",         "Constantly brings in outside air",       "Recirculates the same indoor air"],
          ["Installation",      "Plug in and fill with water",            "Professional installation and an outdoor unit"],
          ["Portability",       "Rolls from room to room on wheels",      "Fixed in one room"],
          ["Running power",     "A fraction of an AC",                    "Typically over 1,000W while the compressor runs"],
        ],
      },
      {
        type: "text",
        heading: "Running Cost: Where an Air Cooler Wins by a Distance",
        body: "An air conditioner's compressor is the biggest power draw in most homes during summer, and it typically pulls well over 1,000W while running. Our domestic air coolers run on a 93W motor with a rated load of 180W, and the commercial range on a 120W motor with a 300W load. Even a large commercial cooler uses far less electricity than a single room air conditioner, and that gap shows up month after month. If a high electricity bill is the reason you are searching, our guide on [lowering your electricity bill without sacrificing comfort](/blog/lower-electricity-bill-appliances) shows how much of it comes from cooling.",
      },
      {
        type: "text",
        heading: "Humidity: Where an Air Cooler Loses",
        body: "This is the honest limit. Evaporative cooling needs dry air to work. Once humidity climbs past roughly 60 percent, the air cannot absorb much more water, and the cooling effect drops sharply. In dry-heat regions during April to June, a cooler is excellent. In coastal cities or during the monsoon, an air conditioner will do a noticeably better job. If you live somewhere that stays humid most of the year, buy the air conditioner and do not feel bad about it.",
      },
      {
        type: "warning",
        body: "Do not buy an air cooler on the assumption that it will behave like an AC in a humid city. Check your area's pre-monsoon humidity first, because that single number decides whether a cooler will feel brilliant or disappointing.",
      },
      {
        type: "text",
        heading: "Fresh Air and Health",
        body: "Because a cooler keeps pulling outside air through the room, the air never goes stale, which many people find more comfortable than a sealed, recirculated AC room. It also does not dry the air out the way an air conditioner can, so there is less of that dry throat and tight skin feeling after a night in a closed bedroom. The trade-off is that the room is never fully sealed, so a cooler works best with a window or door slightly open on the opposite wall.",
      },
      {
        type: "list",
        heading: "When an Air Cooler Is the Smarter Buy",
        items: [
          "You live in a hot, dry region where summer humidity stays low",
          "You want to keep your monthly electricity bill down through the hottest months",
          "You need to cool a large or open space, such as a shop, workshop, or hall, where sealing the room is not practical",
          "You rent, or move often, and want something portable with no installation",
          "You prefer a constant supply of fresh outside air over a sealed room",
        ],
      },
      {
        type: "list",
        heading: "When an Air Conditioner Is the Better Choice",
        items: [
          "Your city is humid for most of the year, including coastal areas and the monsoon",
          "You need a cool, sealed, dust-free bedroom, for example for a light sleeper or an infant",
          "You want a precise temperature you can set and hold",
        ],
      },
      {
        type: "tip",
        body: "Many households end up using both: the air conditioner for the humid months and the bedroom, and an air cooler for the dry stretch and the living space. Running a cooler in the shoulder weeks means the AC stays off for far more of the year.",
      },
      {
        type: "text",
        heading: "Choosing an Air Cooler That Actually Keeps Up",
        body: "If a cooler suits your climate, matching it to the space is what decides your experience. Our [domestic air coolers](/products/air-coolers?type=domestic) are tuned for bedrooms and living rooms, with models like the [ICE WIND](/products/air-coolers/d-ice-wind) and [WIND STORM](/products/air-coolers/d-wind-storm), while the [commercial range](/products/air-coolers?type=commercial) is built for shops and halls. Not sure which category you need? Read [how to choose the right air cooler size for your room](/blog/choose-air-cooler-size-for-room), and once you have one, our [first-time setup guide](/support/air-cooler-setup) gets it cooling properly from day one.",
      },
      {
        type: "cta",
        heading: "See the Full Air Cooler Range",
        body: "Compare commercial and domestic air coolers side by side, with full specifications, capacities, and pricing for every model.",
        href: "/products/air-coolers",
        label: "View All Air Coolers",
      },
      {
        type: "text",
        heading: "Still Deciding?",
        body: "Tell us your city, the size of the space, and how many hours a day you want cooling, and our team will tell you honestly whether a cooler fits. [Get in touch](/contact) and we will help you decide.",
      },
    ],
  },

  // ── 24 ── Choosing an air cooler by room size ─────────────────────────────────
  {
    slug:        "choose-air-cooler-size-for-room",
    title:       "How to Choose the Right Air Cooler Size for Your Room or Shop",
    excerpt:     "Tank litres, air delivery, and motor wattage all matter, but the right model starts with your floor area and daily hours. Here is a simple way to pick from the Elegant Galaxy range.",
    category:    "buying-guide",
    readTime:    6,
    publishedAt: "2026-12-16",
    author:      { name: "Elegant Galaxy", role: "Team" },
    tags:        ["air cooler", "buying guide", "room size", "commercial air cooler", "domestic air cooler"],
    relatedSlugs: ["commercial-vs-domestic-air-cooler", "air-cooler-features-explained", "air-cooler-vs-air-conditioner"],
    content: [
      {
        type: "text",
        body: "Most air cooler disappointments come down to one mistake: the cooler was too small for the space, or the wrong type for how it would be used. Size is not just about tank litres. It is the combination of floor area, hours of use, and how open the space is. This guide gives you a simple process to pick the right model from the [Elegant Galaxy air cooler range](/products/air-coolers).",
      },
      {
        type: "text",
        heading: "Step 1: Measure Your Space and Note How Open It Is",
        body: "Multiply length by width to get the floor area in square feet, then ask how enclosed the space is. A closed bedroom behaves very differently from a shop with a rolled-up shutter. As a working rule, anything above about 300 sq ft is commercial cooler territory, which our guide on [commercial versus domestic air coolers](/blog/commercial-vs-domestic-air-cooler) explains in more detail. Below that, a domestic cooler is usually the better fit.",
      },
      {
        type: "text",
        heading: "Step 2: Count the Hours It Will Run",
        body: "A bedroom cooler that runs overnight for six to ten hours has a different job from a shop cooler that runs 10 to 14 hours a day. Long, continuous duty favours the larger tank and the 120W motor of the commercial range, which is built for all-day operation. Short, intermittent use suits the quieter, more compact domestic models.",
      },
      {
        type: "table",
        heading: "Which Model for Which Space",
        headers: ["Space", "Suggested Type", "Models to Look At"],
        rows: [
          ["Bedroom",                      "Domestic, 90L",                  "ICE WIND, WIND STORM"],
          ["Living room or small office",  "Domestic, 110L",                 "ICE WIND+, WIND STORM+"],
          ["Small shop or showroom",       "Commercial, 100L",               "Any ICE COOL or ICE STORM model"],
          ["Large shop or workshop",       "Commercial, 130L",               "Any ICE COOL or ICE STORM model"],
          ["Hall, godown, or factory floor", "Commercial, 160L",             "Any ICE COOL or ICE STORM model, one unit per zone"],
        ],
      },
      {
        type: "text",
        heading: "Bedrooms and Living Rooms",
        body: "For a bedroom, the 90L [ICE WIND](/products/air-coolers/d-ice-wind) and [WIND STORM](/products/air-coolers/d-wind-storm) cover the job, with a 93W motor and three-side honeycomb pads that pull air in from all around the unit. If your living room is larger or the cooler will run for long stretches, step up to the 110L [ICE WIND+](/products/air-coolers/d-ice-wind-plus) or [WIND STORM+](/products/air-coolers/d-wind-storm-plus), which carry more water and run longer between refills. You can browse the whole [domestic range](/products/air-coolers?type=domestic) in one place.",
      },
      {
        type: "text",
        heading: "Shops, Workshops, and Halls",
        body: "For commercial spaces, the range runs from 100L to 160L, with air delivery of around 8,000 CMH. The [ICE COOL](/products/air-coolers/c-ice-cool) and [ICE STORM](/products/air-coolers/c-ice-storm) use a single honeycomb side, which throws air in one direction, ideal for a counter or a fixed spot facing the floor. The [ICE COOL+](/products/air-coolers/c-ice-cool-plus) and [ICE STORM+](/products/air-coolers/c-ice-storm-plus) add three-side pads for all-round cooling in an open area. The [full commercial range](/products/air-coolers?type=commercial) lists every capacity.",
      },
      {
        type: "list",
        heading: "Quick Sizing Rules of Thumb",
        items: [
          "When in doubt, size up. A cooler running comfortably below its limit lasts far longer than a smaller one pushed all day",
          "For a space that is more than one room, plan one cooler per zone rather than one large unit at the centre",
          "Check motor wattage, fan size, and air delivery together, not tank litres alone",
          "Pick a single-side model for a fixed direction, and a three-side model for the middle of an open room",
          "Leave a window or door open on the opposite wall so the air can circulate",
        ],
      },
      {
        type: "tip",
        body: "Ratings assume an open, well-ventilated space. In a furnished, semi-closed room the real-world coverage is lower, so buy for slightly more than your measured area. Our breakdown of [every feature on our air coolers](/blog/air-cooler-features-explained) explains how air delivery and motor size work together.",
      },
      {
        type: "warning",
        body: "Do not put a domestic cooler in a commercial space to save money. The smaller motor and tank are not built for long duty cycles, and the pump and blower will wear out much sooner than expected.",
      },
      {
        type: "text",
        heading: "Before You Commit: Is a Cooler Right for Your Climate?",
        body: "Even a perfectly sized cooler will underperform if your area stays humid. If you are comparing it with an AC, read our honest comparison of [air coolers versus air conditioners](/blog/air-cooler-vs-air-conditioner) first. Once you have bought one, set it up properly using our [first-time setup guide](/support/air-cooler-setup) and keep it healthy with the [seasonal maintenance checklist](/blog/air-cooler-maintenance-checklist).",
      },
      {
        type: "cta",
        heading: "Find Your Air Cooler",
        body: "Browse every commercial and domestic model with full specifications and capacities, then enquire directly for pricing.",
        href: "/products/air-coolers",
        label: "View All Air Coolers",
      },
      {
        type: "text",
        heading: "Want a Second Opinion?",
        body: "Send us your floor area, how many hours a day you will run it, and whether the space is open or enclosed, and we will recommend a model. [Get in touch](/contact) and our team will help.",
      },
    ],
  },

];
