export type ServiceId = "wordpress" | "shopify" | "code" | "editing" | "animation";

export type Service = {
  id: ServiceId;
  no: string;
  title: string;
  short: string;
  line: string;
  description: string;
  details: string[];
  deliverables: string[];
  stages: [string, string][];
  goodFor: string;
  cta: string;
};

export const SERVICES: Service[] = [
  {
    id: "wordpress",
    no: "01",
    title: "WordPress Development",
    short: "WordPress",
    line: "Layers that assemble into a site your team can actually run.",
    description:
      "Custom block themes and editor experiences that let your team publish confidently, without breaking the design or depending on a developer for every change.",
    details: ["Custom theme & block library", "Editor training and handover notes", "Performance, SEO foundations, accessibility", "Migrations from older builds"],
    deliverables: ["Block theme", "Component library", "Editor guide", "Launch checklist"],
    stages: [
      ["Model", "We map your content types before a single screen is drawn."],
      ["Compose", "Reusable blocks are designed and built as one system."],
      ["Hand over", "Your editors get guardrails, training and a clean dashboard."],
    ],
    goodFor: "Publications, service businesses, marketing sites with frequent updates.",
    cta: "Plan a WordPress build",
  },
  {
    id: "shopify",
    no: "02",
    title: "Shopify Development",
    short: "Shopify",
    line: "Storefronts that feel like a flagship, not a catalogue.",
    description:
      "Custom Shopify themes where product storytelling and a calm checkout path work together — fast on phones, easy to merchandise.",
    details: ["Custom Online Store 2.0 themes", "Product page and cart experience design", "Collection logic, metafields, merchandising", "App selection kept deliberately lean"],
    deliverables: ["Theme", "Product templates", "Cart experience", "Merchant guide"],
    stages: [
      ["Shelf", "Catalogue structure, variants and collections are planned first."],
      ["Window", "Product pages are art-directed to tell the story."],
      ["Till", "Cart and checkout path are simplified and tested on real phones."],
    ],
    goodFor: "Independent product brands launching or rebuilding their store.",
    cta: "Plan a Shopify store",
  },
  {
    id: "code",
    no: "03",
    title: "Custom Website Coding",
    short: "Custom Code",
    line: "Hand-built front-ends for ideas that templates can't hold.",
    description:
      "Bespoke HTML, CSS and JavaScript, including creative coding with WebGL and scroll-driven storytelling, engineered to stay fast and maintainable.",
    details: ["Semantic, accessible front-end architecture", "WebGL, canvas and SVG creative coding", "Motion systems with reduced-motion paths", "API-ready structure for future back-ends"],
    deliverables: ["Source code", "Design tokens", "Interaction specs", "Documentation"],
    stages: [
      ["Prototype", "The riskiest interaction is built first, in the browser."],
      ["Architect", "Tokens, components and performance budgets are set."],
      ["Refine", "Motion is tuned on average hardware, not just ours."],
    ],
    goodFor: "Launch sites, product stories, campaigns and interactive portfolios.",
    cta: "Plan a custom build",
  },
  {
    id: "editing",
    no: "04",
    title: "Video Editing",
    short: "Video Editing",
    line: "Rhythm, colour and sound that keep people watching.",
    description:
      "Edits shaped around story and platform: brand films, product cuts, interviews and short-form, with colour and sound handled as part of the craft.",
    details: ["Story structure and paper edit", "Colour correction and grading", "Sound clean-up, mix and music selection", "Platform cut-downs and captions"],
    deliverables: ["Master edit", "Vertical cut-downs", "Captions", "Project archive"],
    stages: [
      ["Assemble", "Footage is logged and the story spine is found."],
      ["Cut", "Pacing is shaped in rounds with your feedback."],
      ["Finish", "Grade, mix, captions and every aspect ratio you need."],
    ],
    goodFor: "Brand films, launches, founder interviews, social campaigns.",
    cta: "Send us your footage brief",
  },
  {
    id: "animation",
    no: "05",
    title: "Video Animation",
    short: "Animation",
    line: "Ideas with no camera angle, made visible in motion.",
    description:
      "2D and 3D motion design for explainers, product reveals, identity systems and interface demos — choreographed, not decorated.",
    details: ["Style frames and storyboards", "2D motion graphics and kinetic type", "3D product and abstract animation", "Lottie and web-ready motion assets"],
    deliverables: ["Storyboard", "Style frames", "Final renders", "Motion toolkit"],
    stages: [
      ["Board", "The message becomes frames before anything moves."],
      ["Block", "Timing and easing are approved as a rough animatic."],
      ["Render", "Lighting, texture and sound bring the piece to finish."],
    ],
    goodFor: "Product explainers, launches, identity motion, social loops.",
    cta: "Plan an animation",
  },
];
