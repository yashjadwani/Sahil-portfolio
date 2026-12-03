// lib/data/projects.ts
// CENTRALIZED CATEGORY-WISE PROJECT ARCHIVE (14 Projects across 4 Categories).

export type ProjectCategory =
  | "All"
  | "Mobile Apps"
  | "Website"
  | "Web App"
  | "Logo Design";

export const projectCategories: Exclude<ProjectCategory, "All">[] = [
  "Mobile Apps",
  "Website",
  "Web App",
  "Logo Design",
];

export interface PersonaData {
  name: string;
  age: number;
  role: string;
  goals: string[];
  painPoints: string[];
}

export interface VisualSwatch {
  name: string;
  hex: string;
}

export interface VisualSystemData {
  colors: string;
  typography: string;
  components: string;
  swatches: VisualSwatch[];
}

export interface CaseStudySection {
  overview: string;
  problem: string;
  objectives: string[];
  research: string;
  personas: PersonaData[];
  userJourney: string;
  journeyStages: string[];
  informationArchitecture: string;
  iaNodes: string[];
  wireframes: string;
  wireframeFrames: string[];
  designExploration: string;
  visualSystem: VisualSystemData;
  hiFiScreens: string[];
  interactionDesign: string;
  finalSolution: string;
  outcomes: string;
  learnings: string;
}

export type ProjectPreviewId =
  | "food-recipe"
  | "hotel-booking"
  | "dating-app"
  | "food-delivery"
  | "it-company"
  | "cyber-security"
  | "ui-agency"
  | "music-event"
  | "shubh-prarambh"
  | "holo-collection"
  | "cafe-branding"
  | "entrivis"
  | "aaraminn"
  | "broholic";

export interface ProjectGalleryImage {
  src: string;
  label: string;
  caption: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  primaryCategory: Exclude<ProjectCategory, "All">;
  category: ProjectCategory[];
  year: string;
  duration: string;
  role: string;
  clientType: string;
  description: string;
  shortDescription: string;
  coverImage?: string;
  galleryImages?: ProjectGalleryImage[];
  hasDetailPage?: boolean;
  tags: string[];
  tools: string[];
  featured: boolean;
  color: string;
  previewType: ProjectPreviewId;
  caseStudy: CaseStudySection;
}

export const projects: Project[] = [
  // ─── 1. MOBILE APP PROJECTS (4) ─────────────────────────
  {
    id: "1",
    slug: "food-recipe-application",
    title: "Food Recipe Application",
    shortTitle: "Food Recipe App",
    primaryCategory: "Mobile Apps",
    category: ["Mobile Apps"],
    year: "2025",
    duration: "15 Screens · Mobile",
    role: "UI/UX Designer",
    clientType: "Mobile Application",
    description:
      "Discover. Cook. Save. Share. — A mobile-first platform designed to make discovering cuisines, checking ingredients & nutrition, following cooking instructions, saving favourites, and sharing recipes easier across 15 screens.",
    shortDescription:
      "Discover. Cook. Save. Share. — Recipe discovery, nutrition details & cooking experience.",
    tags: ["Mobile Application", "Recipe Discovery", "Cooking Experience", "15 Screens"],
    tools: ["Figma", "Prototyping", "Wireframing"],
    featured: true,
    color: "#c8ff00",
    coverImage: "/images/projects/food-recipe-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/food-recipe-screen-1.svg",
        label: "Application UI 01",
        caption: "Recipe Discovery, Cuisine Filters & Saved Cookbook",
      },
      {
        src: "/images/projects/food-recipe-screen-2.svg",
        label: "Application UI 02",
        caption: "Nutrition Facts, Ingredient Checklist & Guided Cooking Timer",
      },
    ],
    previewType: "food-recipe",
    caseStudy: {
      overview:
        "The Food Recipe Application is a mobile-first platform designed to make discovering, organizing, and preparing recipes easier and more enjoyable. It creates a centralized space where users can explore different cuisines, access detailed cooking instructions, understand nutritional information, save favourite recipes, and contribute their own dishes.",
      problem:
        "Finding the right recipe is not always easy. People often explore multiple platforms and struggle with scattered cooking information, unclear ingredient lists, missing nutritional details, and difficulty keeping track of recipes they want to prepare later.",
      objectives: [
        "Make recipe discovery simple, engaging, and organized into accessible categories.",
        "Provide clear ingredient lists, cooking instructions, and nutritional information.",
        "Allow users to save and manage favourite recipes effortlessly.",
        "Enable users to add and share their own recipes in one centralized mobile experience.",
      ],
      research:
        "The design approach focused on common recipe discovery and cooking workflows—prioritizing quick access to popular and recently discovered recipes, clear presentation of cooking time and difficulty, readable ingredients and nutrition, instant access to saved favourites, and a straightforward recipe submission flow.",
      personas: [
        {
          name: "Riya S.",
          age: 26,
          role: "Home Cook & Food Enthusiast",
          goals: [
            "Discover new cuisines and everyday meal inspiration in one centralized place",
            "Check clear ingredient lists and nutritional details before cooking",
          ],
          painPoints: [
            "Scattered cooking information across multiple websites and apps",
            "Difficulty keeping track of favourite recipes saved across different tools",
          ],
        },
        {
          name: "Kabir P.",
          age: 23,
          role: "Beginner Cook",
          goals: [
            "Follow simple, step-by-step cooking instructions with clear prep times",
            "Save go-to dishes and eventually share personal recipes",
          ],
          painPoints: [
            "Overwhelming recipe pages with poor content hierarchy",
            "Missing difficulty indicators and nutrition breakdowns",
          ],
        },
      ],
      userJourney:
        "Primary journey: Discover -> Select Recipe -> View Details -> Check Ingredients -> Follow Instructions -> Save Favourite. Contribution journey: Open Add Recipe -> Enter Recipe Details -> Add Ingredients -> Submit Recipe.",
      journeyStages: ["01. Discover", "02. View Details", "03. Cook Steps", "04. Save & Share"],
      informationArchitecture:
        "Organized around five primary experiences: 1. Discover (explore recipes, categories, and recommendations), 2. Search (find recipes by food names and preferences), 3. Recipe Details (ingredients, nutritional info, and cooking instructions), 4. Favourites (save and revisit preferred meals), and 5. Add Recipe (create and share personal recipes).",
      iaNodes: ["Discover & Search", "Recipe Details", "Favourites", "Add Recipe"],
      wireframes:
        "Established clear layout and content hierarchy across home screen recipe discovery, category navigation listings, recipe detail views, ingredient and nutrition sections, saved collections, and the Add Recipe workflow.",
      wireframeFrames: ["Home & Discovery", "Detail & Nutrition", "Saved & Add Recipe"],
      designExploration:
        "Solved the core design challenge of organizing diverse recipe information without overwhelming the user—creating clear hierarchy for ingredients and nutrition, effortless favourite saving, an intuitive submission workflow, and consistency across all 15 screens.",
      visualSystem: {
        colors:
          "Welcoming, appetizing visual direction prioritizing rich food imagery and clean high-contrast layouts so users immediately understand each dish.",
        typography:
          "Readable typographic hierarchy designed for fast scanning of prep time, difficulty, ingredient lists, nutritional values, and cooking steps.",
        components:
          "Recipe discovery cards, category pills, ingredient & nutrition tables, favourite toggles, and Add Recipe submission modules across 15 screens.",
        swatches: [
          { name: "Canvas Dark", hex: "#0a0a0a" },
          { name: "Card Surface", hex: "#111111" },
          { name: "Accent Lime", hex: "#c8ff00" },
          { name: "Warm Ivory", hex: "#f0ede8" },
        ],
      },
      hiFiScreens: [
        "Recipe Discovery — Explore different dishes, categories, and new cooking ideas.",
        "Recipe Details — Complete preparation details, cooking time, and step-by-step instructions.",
        "Ingredients & Nutrition — Clear required ingredients and nutritional information before cooking.",
        "Favourite Collection & Add Your Recipe — Revisit saved meals and contribute personal recipes.",
      ],
      interactionDesign:
        "Focused on intuitive navigation connecting discovery, category filtering, nutrition inspection, one-tap favourite saving, and guided recipe creation.",
      finalSolution:
        "Brings the complete recipe discovery and cooking journey into a cohesive 15-screen mobile experience—maintaining visual consistency, improving accessibility, and simplifying everyday cooking.",
      outcomes:
        "Delivered a complete 15-screen mobile application concept uniting Recipe Discovery, Recipe Details, Ingredients & Nutrition, Favourite Collection, and Add Your Recipe.",
      learnings:
        "Thoughtful information architecture and user-focused interface design can simplify everyday cooking—bringing discovery, instructions, collections, and contributions together. Discover new flavours. Save your favourites. Make every meal special.",
    },
  },
  {
    id: "2",
    slug: "hotel-booking-application",
    title: "Hotel Booking Application",
    shortTitle: "Hotel Booking App",
    primaryCategory: "Mobile Apps",
    category: ["Mobile Apps"],
    year: "2025",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Mobile Application",
    description:
      "Find Your Stay. Book With Confidence. — A mobile-first accommodation booking platform designed to make discovering hotels, comparing rooms, reviewing amenities, and completing reservations simple and seamless.",
    shortDescription:
      "Find Your Stay. Book With Confidence. — Hotel discovery & mobile reservation experience.",
    tags: ["Mobile Application", "Hotel Discovery", "Reservation UX", "Personal Project"],
    tools: ["Figma", "Prototyping", "Wireframing"],
    featured: true,
    color: "#7b5ea7",
    coverImage: "/images/projects/hotel-booking-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/hotel-booking-screen-1.svg",
        label: "Application UI 01",
        caption: "Destination Search, Hotel Listings & Smart Filters",
      },
      {
        src: "/images/projects/hotel-booking-screen-2.svg",
        label: "Application UI 02",
        caption: "Room Options, Amenities & Instant Reservation Checkout",
      },
    ],
    previewType: "hotel-booking",
    caseStudy: {
      overview:
        "The Hotel Booking Application is a mobile-first accommodation booking platform designed to make discovering and reserving hotels simple, convenient, and seamless. From exploring listings and comparing room options to reviewing amenities and managing reservations, it brings the entire hotel booking journey into one organized experience aimed at helping users make confident decisions.",
      problem:
        "Finding and booking the right hotel often involves multiple steps and scattered information sources. When location, pricing, room availability, amenities, check-in dates, and accommodation preferences are not presented clearly, travellers struggle to compare options and finalize bookings confidently.",
      objectives: [
        "Simplify hotel discovery and make destination and date selection intuitive.",
        "Present hotel descriptions, photographs, ratings, pricing, and amenities in a structured format.",
        "Help users compare accommodation and room options easily without information overload.",
        "Create a clear, understandable booking journey and allow users to access and manage reservations.",
      ],
      research:
        "Studied how leisure travellers, business travellers, frequent flyers, and families evaluate accommodation—centering the design around intuitive search, structured comparison hierarchy, transparent booking details, and user confidence before confirming.",
      personas: [
        {
          name: "Aarav N.",
          age: 30,
          role: "Business & Frequent Traveller",
          goals: [
            "Book convenient accommodation quickly with easy access to essential facilities",
            "Revisit and manage upcoming reservations smoothly in one place",
          ],
          painPoints: [
            "Multi-step reservation flows with unclear room availability and pricing",
            "Overloaded hotel pages hiding essential check-in and facility details",
          ],
        },
        {
          name: "Diya K.",
          age: 28,
          role: "Leisure & Family Traveller",
          goals: [
            "Explore hotels by destination, budget, and group-friendly amenities",
            "Compare room layouts and selected dates clearly before booking",
          ],
          painPoints: [
            "Difficulty comparing room options when photos, ratings, and rates are unstructured",
            "Lack of clear summary confirmation prior to checkout",
          ],
        },
      ],
      userJourney:
        "Planned around a straightforward end-to-end accommodation journey starting with destination and date discovery and finishing with transparent reservation confirmation and booking management.",
      journeyStages: ["01. Destination & Dates", "02. Compare Stays", "03. Room & Amenities", "04. Confirm & Manage"],
      informationArchitecture:
        "Organized around Destination Search, Curated Hotel Listings, Property & Room Details, Booking Review Summary, and Reservation Management.",
      iaNodes: ["Search & Filters", "Hotel Listings", "Room Details", "My Reservations"],
      wireframes:
        "Structured low-fidelity layouts to eliminate unnecessary booking steps—balancing rich imagery, ratings, pricing, and amenity details without overwhelming small mobile screens.",
      wireframeFrames: ["Destination Search", "Hotel & Room Detail", "Booking Summary"],
      designExploration:
        "Addressed four core UX challenges: simplifying hotel discovery, preventing information overload across photos/amenities/pricing, ensuring booking clarity around selected dates and totals, and building user confidence prior to reservation.",
      visualSystem: {
        colors:
          "Calm dark-surface accommodation cards paired with muted violet (#7b5ea7) status tags and electric lime (#c8ff00) primary booking actions for clear visual hierarchy.",
        typography:
          "Clear typographic hierarchy separating property names, ratings, nightly pricing, check-in dates, and amenity specifications cleanly.",
        components:
          "Destination & date search sheets, structured hotel cards, room comparison panels, booking summary cards, and reservation passes.",
        swatches: [
          { name: "Night Base", hex: "#0a0a0a" },
          { name: "Stay Card", hex: "#111111" },
          { name: "Accent Iris", hex: "#7b5ea7" },
          { name: "Confirm Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Hotel Discovery & Search — Intuitive destination, travel date, and guest input.",
        "Structured Hotel Listings — Clear presentation of photographs, ratings, and pricing.",
        "Room Details & Amenities — Scannable room comparisons tailored to group or solo needs.",
        "Reservation Summary & Management — Clear dates, totals, confirmation, and active bookings.",
      ],
      interactionDesign:
        "Streamlined transitions across destination search, room selection, and reservation confirmation so users always see selected dates and pricing clearly.",
      finalSolution:
        "Brings the entire hotel discovery, comparison, reservation, and booking management journey into one structured mobile experience.",
      outcomes:
        "Delivered a complete mobile hotel booking UI/UX concept covering discovery, structured comparison, room selection, booking confirmation, and reservation management.",
      learnings:
        "Structuring dense hospitality information—dates, amenities, room differences, and pricing—into clear visual blocks builds booking confidence and reduces unnecessary steps.",
    },
  },
  {
    id: "3",
    slug: "dating-application",
    title: "Dating & Social Connection Application",
    shortTitle: "Dating & Social App",
    primaryCategory: "Mobile Apps",
    category: ["Mobile Apps"],
    year: "2025",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Mobile Application",
    description:
      "Discover People. Build Connections. Create Conversations. — A mobile-first platform uniting personalized profile discovery, mutual matching, one-to-one messaging, group conversations, and media sharing.",
    shortDescription:
      "Discover People. Build Connections. Create Conversations. — Discovery, matching & messaging.",
    tags: ["Mobile Application", "Profile Discovery", "Matching", "Messaging & Groups"],
    tools: ["Figma", "Adobe XD", "Prototyping"],
    featured: true,
    color: "#7b5ea7",
    coverImage: "/images/projects/dating-app-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/dating-app-screen-1.svg",
        label: "Application UI 01",
        caption: "Interest-Based Profile Discovery & Mutual Match Confirmation",
      },
      {
        src: "/images/projects/dating-app-screen-2.svg",
        label: "Application UI 02",
        caption: "1-on-1 Messaging, Group Conversations & Media Sharing",
      },
    ],
    previewType: "dating-app",
    caseStudy: {
      overview:
        "The Dating & Social Connection Application is a mobile-first platform designed to help people discover new connections, find compatible matches, and communicate through an integrated social messaging experience—bringing personalized profiles, interest-based discovery, mutual matching, one-to-one messaging, group chats, and media sharing into one seamless platform.",
      problem:
        "Traditional dating experiences can feel repetitive, overwhelming, or disconnected, forcing users to switch platforms between discovering people and communicating. Users need an easy way to present themselves, discover shared interests, gauge compatibility, and manage active conversations and group discussions without navigating complicated interfaces.",
      objectives: [
        "Make user registration, profile creation, and interest/preference setup simple and engaging.",
        "Deliver interest-based profile discovery with clear mutual matching interactions.",
        "Enable seamless one-to-one conversations, group chats, media sharing, and chat request management.",
        "Provide clear, easy-to-find privacy and safety controls including blocking and reporting.",
      ],
      research:
        "Design assumptions centered on common dating and social networking scenarios: simple profile onboarding with photos and interests, clear matching feedback, readable messaging, distinct participant clarity in group chats, and accessible safety controls. Note: These were design assumptions used to guide the product concept rather than findings from completed interviews or usability tests.",
      personas: [
        {
          name: "Jordan Smith (Fictional Persona)",
          age: 25,
          role: "Marketing Professional — Socially Connected Explorer",
          goals: [
            "Discover people with similar interests and build meaningful connections",
            "Create an attractive, personalized profile and communicate via 1-on-1 & group chats",
          ],
          painPoints: [
            "Difficulty finding compatible people across repetitive discovery feeds",
            "Complicated messaging interfaces with limited ways to manage multiple conversations",
          ],
        },
      ],
      userJourney:
        "Onboarding: Open App -> Sign Up -> Create Profile -> Add Photos -> Select Interests -> Set Preferences. Matching: Discover -> View Profile -> Like -> Mutual Like -> Match Confirmation -> Chat. Messaging: Select Match -> 1-to-1 Chat, or Open Messages -> Create Group -> Select Participants -> Exchange Messages.",
      journeyStages: ["01. Onboard", "02. Discover", "03. Match", "04. Chat & Groups"],
      informationArchitecture:
        "Organized into five primary experiences: 1. Onboarding & Profile (registration, photos, interests, preferences), 2. Discover (recommendations, details, like/dislike, match alerts), 3. Matches (mutual connections, start chat), 4. Messages (1-to-1 chats, group conversations, requests, media sharing, settings), and 5. Profile & Settings (privacy, block/report, account).",
      iaNodes: ["Onboarding & Profile", "Discover & Matches", "1-on-1 & Group Chat", "Privacy & Safety"],
      wireframes:
        "Explored structure and interaction patterns across onboarding, profile customization, discovery and matching cards, individual profile details, match confirmation, 1-to-1 and group messaging screens, group creation, and privacy settings—prioritizing consistency between discovery and chat.",
      wireframeFrames: ["Profile Discovery", "Match Confirmation", "1-on-1 & Group Chat"],
      designExploration:
        "Addressed interconnected UX challenges—avoiding information overload in profile discovery, making mutual matching feedback clear, separating individual and group chat spaces cleanly, and placing block/report privacy controls where users expect them (intended design rationale, not measured usability outcomes).",
      visualSystem: {
        colors:
          "Modern, expressive dark social canvas highlighting profile photography, clear visual separation between individual and group conversations, and distinctive matching accents.",
        typography:
          "Consistent typographic hierarchy pairing expressive discovery headings with readable message bubbles, previews, and clear group participant labels.",
        components:
          "Photo-first profile cards, interest & preference chips, mutual match overlays, 1-on-1 & group chat threads, media sharing sheets, and safety controls.",
        swatches: [
          { name: "Social Void", hex: "#0a0a0a" },
          { name: "Profile Card", hex: "#111111" },
          { name: "Spark Violet", hex: "#7b5ea7" },
          { name: "Match Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Discover — Photo-forward profile discovery driven by shared interests and preferences.",
        "Connect — Intuitive like/dislike and mutual match confirmation flow.",
        "Communicate — Individual 1-on-1 chats, group conversation spaces, and media sharing.",
        "Privacy & Settings — Accessible profile editing, chat requests, blocking, and reporting.",
      ],
      interactionDesign:
        "Balanced expressive matching interactions with comfortable, accessible messaging flows, message preview lists, and clear visual separation between 1-to-1 and group chats.",
      finalSolution:
        "A unified mobile application concept structured around Discover, Connect, and Communicate—helping users move effortlessly between browsing profiles, matching, and chatting without unnecessary complexity.",
      outcomes:
        "Delivered a comprehensive dating and social connection concept covering user onboarding, profile discovery, mutual matching, one-to-one messaging, group conversations, media sharing, and safety controls.",
      learnings:
        "Designing a social platform where multiple user journeys connect seamlessly deepened my craft in interaction design, communication flows, profile-based discovery, and privacy-first UX. More than matching profiles. Creating opportunities for meaningful connections.",
    },
  },
  {
    id: "4",
    slug: "food-delivery-application",
    title: "Food Delivery Application",
    shortTitle: "Food Delivery App",
    primaryCategory: "Mobile Apps",
    category: ["Mobile Apps"],
    year: "2025",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Mobile Application",
    description:
      "Discover Food. Order Easily. Track Every Bite. — A mobile-first food ordering platform bringing restaurant discovery, menu browsing, food customization, cart & checkout, and live delivery tracking together in one organized platform.",
    shortDescription:
      "Discover Food. Order Easily. Track Every Bite. — Discovery, ordering & delivery tracking.",
    tags: ["Mobile Application", "Food Discovery", "Ordering UX", "Delivery Tracking"],
    tools: ["Figma", "Figma AI", "Prototyping"],
    featured: false,
    color: "#c8ff00",
    coverImage: "/images/projects/food-delivery-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/food-delivery-screen-1.svg",
        label: "Application UI 01",
        caption: "Restaurant Feed, Cuisines & Dish Customization Sheet",
      },
      {
        src: "/images/projects/food-delivery-screen-2.svg",
        label: "Application UI 02",
        caption: "Itemized Order Cart, Coupons & Live Courier Tracking",
      },
    ],
    previewType: "food-delivery",
    caseStudy: {
      overview:
        "The Food Delivery Application is a mobile-first food ordering platform designed to make discovering restaurants, ordering meals, and tracking deliveries simple and convenient—uniting restaurant discovery, food selection, cart management, checkout, and delivery tracking in one organized platform.",
      problem:
        "Finding suitable restaurants and placing food orders can involve multiple interactions. Users often face difficulties navigating large menus, understanding food details, managing cart items, identifying additional charges, and staying informed about delivery progress.",
      objectives: [
        "Simplify restaurant and food discovery with accessible food categories and menus.",
        "Present food descriptions, images, customization options, and pricing clearly.",
        "Provide a straightforward cart, coupon, address, and checkout experience.",
        "Deliver clear order confirmation, live delivery tracking, and previous-order reordering.",
      ],
      research:
        "Focused on common food ordering scenarios and expectations: quick access to restaurants and popular categories, photography-led menu discovery, clear customization options, transparent price breakdowns, accessible delivery status, and easy access to previous orders. Note: These were design assumptions used to guide the interface and user journey rather than findings from completed user research.",
      personas: [
        {
          name: "Ryan Patel (Fictional Persona)",
          age: 26,
          role: "IT Professional — The Convenience-Driven Food Lover",
          goals: [
            "Find nearby restaurants quickly and place orders without complicated steps",
            "Customize meals according to preferences and track delivery arrival times",
          ],
          painPoints: [
            "Spending too much time exploring sprawling restaurant menus",
            "Confusing checkout additional charges and lack of clear delivery progress",
          ],
        },
      ],
      userJourney:
        "Main Ordering Journey: Open App -> Select Location -> Explore Restaurants -> Choose Restaurant -> Browse Menu -> Select Food -> Customize Order -> Add to Cart -> Review Cart -> Select Delivery Address -> Choose Payment Method -> Confirm Order -> Track Delivery -> Order Delivered. Reordering Journey: My Orders -> Select Previous Order -> Review Items -> Add to Cart -> Confirm Order.",
      journeyStages: ["01. Discover", "02. Order", "03. Checkout", "04. Track"],
      informationArchitecture:
        "Structured into six primary sections: 1. Home (location, search, categories, popular spots, offers), 2. Explore Restaurants (listings, cuisines, ratings, filters), 3. Restaurant & Menu (descriptions, pricing, customization), 4. Cart & Checkout (quantities, coupons, address, payment, summary), 5. Order Tracking (confirmation, prep, dispatch, partner info, ETA), and 6. Profile & Orders (addresses, history, reorder).",
      iaNodes: ["Home & Explore", "Menu & Customizer", "Cart & Checkout", "Tracking & Orders"],
      wireframes:
        "Explored screens across home discovery, location selection, food categories, restaurant listings, menu details, item customization, cart summary, delivery address, checkout/payment, order confirmation, live tracking, and order history/profile.",
      wireframeFrames: ["Discovery & Menu", "Customization & Cart", "Live Order Tracker"],
      designExploration:
        "Addressed key UX challenges—restaurant discovery, large menu navigation, effortless cart add/remove/customization, clear pre-confirmation pricing in checkout, and delivery transparency across preparation and dispatch (intended design rationale, not measured usability outcomes).",
      visualSystem: {
        colors:
          "Appetizing, modern dark interface giving prominence to dish photography, clear pricing hierarchy, and high-visibility cart and live order status accents.",
        typography:
          "Clear typography and content hierarchy separating restaurant info, menu descriptions, customization choices, pricing breakdowns, and delivery status cues.",
        components:
          "Location selector, cuisine category pills, dish customization sheets, coupon & cart summary cards, live milestone trackers, and reorder history items.",
        swatches: [
          { name: "Canvas Dark", hex: "#0a0a0a" },
          { name: "Menu Card", hex: "#111111" },
          { name: "Express Lime", hex: "#c8ff00" },
          { name: "Offer Iris", hex: "#7b5ea7" },
        ],
      },
      hiFiScreens: [
        "Discover — Explore nearby restaurants, cuisines, special offers, and recommended dishes.",
        "Order — Browse structured restaurant menus, select variations, and manage cart items.",
        "Checkout — Apply coupons, review itemized totals, select address, and pick payment.",
        "Track & Reorder — Follow live prep, dispatch, partner ETA, and revisit previous orders.",
      ],
      interactionDesign:
        "Focused on accessible cart actions, item-level customization controls, clear sequential checkout steps, and understandable order-tracking status transitions.",
      finalSolution:
        "Unites the entire food ordering experience in a structured mobile interface centered around four primary stages: Discover, Order, Checkout, and Track.",
      outcomes:
        "Delivered a complete food delivery application design concept covering restaurant discovery, menu exploration, food customization, cart management, checkout, delivery tracking, and order history.",
      learnings:
        "Deepened understanding of transactional user journey mapping, information hierarchy, interaction design, and clear user feedback across every stage of an ordering flow. Good food. Easy ordering. A better delivery experience.",
    },
  },

  // ─── 2. WEBSITE PROJECTS (3) ────────────────────────────
  {
    id: "5",
    slug: "it-company-website",
    title: "IT Company Website",
    shortTitle: "IT Company Web",
    primaryCategory: "Website",
    category: ["Website"],
    year: "2025",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Corporate Website",
    description:
      "Building Digital Experiences. Empowering Businesses. — A corporate website design concept created to establish a professional digital presence for an IT services and technology company—combining corporate branding, structured service presentation, technical expertise, portfolio showcases, and lead generation.",
    shortDescription:
      "Building Digital Experiences. Empowering Businesses. — Corporate branding, service presentation & lead generation.",
    tags: ["Corporate Website", "Corporate Branding", "Service Presentation", "Lead Generation"],
    tools: ["Figma", "HTML / CSS", "FigJam"],
    featured: true,
    color: "#c8ff00",
    coverImage: "/images/projects/it-company-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/it-company-screen-1.svg",
        label: "Website View 01",
        caption: "Corporate Value Proposition & Categorized IT Services",
      },
      {
        src: "/images/projects/it-company-screen-2.svg",
        label: "Website View 02",
        caption: "Technology Stack, Case Proof & Business Inquiry Flow",
      },
    ],
    previewType: "it-company",
    caseStudy: {
      overview:
        "The IT Company Website is a corporate website design concept created to establish a professional digital presence for an IT services and technology company—presenting company offerings, technical expertise, selected projects, and inquiry channels through clear communication, intuitive navigation, and a cohesive visual identity.",
      problem:
        "Technology companies often provide multiple services and solutions, making clear communication essential. When a corporate website lacks structured information, scannable service descriptions, and intuitive navigation, potential clients across startups, SMBs, and enterprises struggle to evaluate capabilities or identify the right solutions.",
      objectives: [
        "Establish a professional corporate digital presence and communicate the company's identity and value proposition.",
        "Present core IT services (web, mobile, custom software, UI/UX design, cloud, consulting) clearly across categories.",
        "Build credibility through technical expertise, technology stacks, project showcases, and client testimonials.",
        "Encourage client inquiries through clear CTAs and responsive consistency across desktop, tablet, and mobile devices.",
      ],
      research:
        "Guided by core information architecture and B2B communication principles across startups, SMBs, enterprise clients, and business decision-makers: immediate clarity on core offerings, structured service categorization, credible project proof, accessible inquiry touchpoints, and smooth cross-device browsing. Note: These were design considerations used to guide the project, not findings from completed client interviews or usability studies.",
      personas: [
        {
          name: "Daniel Wilson (Fictional Persona)",
          age: 34,
          role: "Startup Founder — The Business Decision-Maker",
          goals: [
            "Find a reliable IT development partner and understand available technology services quickly",
            "Review previous projects, technical expertise, and connect with the team to discuss a project",
          ],
          painPoints: [
            "Unclear service descriptions and difficult website navigation across multiple offerings",
            "Limited visibility into company expertise and lack of accessible contact inquiry options",
          ],
        },
      ],
      userJourney:
        "Primary Visitor Journey: Open Website -> Explore Homepage -> Understand Company Offerings -> Browse Services -> Review Expertise -> Explore Projects -> Visit Contact Page -> Submit Inquiry. Service Discovery Journey: Open Website -> Select Service -> Read Service Details -> Explore Related Projects -> Submit Project Inquiry.",
      journeyStages: ["01. Discover", "02. Services", "03. Portfolio", "04. Inquire"],
      informationArchitecture:
        "Structured around six primary sections: 1. Home (hero, intro, services overview, why choose us, tech highlights, featured projects, testimonials, CTA), 2. About Us (mission, vision, values, team, capabilities), 3. Services (web, mobile, custom software, UI/UX, cloud, IT consulting), 4. Portfolio / Our Work (projects, industries, case studies), 5. Technologies (frameworks, tools, stack), and 6. Contact Us (business inquiry form & location).",
      iaNodes: ["Home & About", "Services & Tech", "Portfolio & Proof", "Contact & Inquiry"],
      wireframes:
        "Explored homepage hero & introduction, company overview, services listing & detail blocks, why choose us section, technology showcase, portfolio cards, client testimonials, contact/inquiry form, and header/footer navigation to keep essential details accessible without excessive scrolling.",
      wireframeFrames: ["Homepage & Intro", "Services & Tech Grid", "Portfolio & Inquiry"],
      designExploration:
        "Shaped by intentional UX decisions: immediate hero value proposition, recognizable service categories, prioritized business hierarchy, project proof of expertise, contextual CTAs at decision points, accessible contact details, and responsive layout adaptation from multi-column desktop to flexible tablet grids and vertical mobile flows (intended design rationale rather than measured performance improvements).",
      visualSystem: {
        colors:
          "Modern corporate dark-charcoal aesthetic pairing structured content grids and high-contrast typography with electric lime (#c8ff00) calls to action for clear corporate authority.",
        typography:
          "Clear corporate typography and structured content hierarchy distinguishing value propositions, categorized service descriptions, technical capabilities, and inquiry CTAs.",
        components:
          "Engaging homepage hero, about & vision blocks, categorized service cards, technology showcase, portfolio cards, client testimonials, and structured business inquiry form.",
        swatches: [
          { name: "Enterprise Base", hex: "#0a0a0a" },
          { name: "Surface Grid", hex: "#111111" },
          { name: "Signal Lime", hex: "#c8ff00" },
          { name: "Tech Violet", hex: "#7b5ea7" },
        ],
      },
      hiFiScreens: [
        "Homepage & Company Identity — Immediate hero positioning, company overview, and value proposition.",
        "Services & Technical Solutions — Categorized IT services covering web, mobile, software, UI/UX, cloud, and consulting.",
        "Technologies & Portfolio Proof — Development frameworks, tools showcase, selected projects, and testimonials.",
        "Responsive Experience & Inquiry — Desktop multi-column, tablet adaptive grids, mobile clarity, and contact form.",
      ],
      interactionDesign:
        "Maintained consistent cross-page navigation patterns across Home, About Us, Services, Portfolio, Technologies, and Contact Us with contextual CTAs and responsive section flow.",
      finalSolution:
        "A comprehensive corporate website design concept uniting company introduction, categorized services, technical expertise, portfolio showcases, client testimonials, and lead generation within a consistent, responsive multi-device layout.",
      outcomes:
        "Delivered a complete corporate IT website concept spanning Home, About Us, Services, Portfolio, Technologies, and Contact Us—demonstrating structured business communication, service clarity, and client inquiry flows.",
      learnings:
        "Explored the challenges of designing a content-rich corporate website where business communication, information architecture, visual consistency, and responsive hierarchy work together. A strong digital presence starts with a clear message and a thoughtful experience.",
    },
  },
  {
    id: "6",
    slug: "cyber-security-landing-page",
    title: "Cyber Security Landing Page",
    shortTitle: "Cyber Security LP",
    primaryCategory: "Website",
    category: ["Website"],
    year: "2025",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Website Design",
    description:
      "Securing Your Digital World. Protecting What Matters. — A modern website design concept created for a cybersecurity company providing digital security solutions—communicating trust, structured service offerings, security workflow, and consultation pathways.",
    shortDescription:
      "Securing Your Digital World. Protecting What Matters. — Cybersecurity services & lead generation.",
    tags: ["Website Design", "Cybersecurity Services", "Dark UI", "Lead Generation"],
    tools: ["Figma", "Figma AI", "HTML / CSS"],
    featured: true,
    color: "#c8ff00",
    coverImage: "/images/projects/cyber-security-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/cyber-security-screen-1.svg",
        label: "Landing View 01",
        caption: "Security Positioning & Grouped Cyber Defense Solutions",
      },
      {
        src: "/images/projects/cyber-security-screen-2.svg",
        label: "Landing View 02",
        caption: "5-Step Security Workflow & Direct Consultation CTA",
      },
    ],
    previewType: "cyber-security",
    caseStudy: {
      overview:
        "The Cybersecurity Landing Page is a modern website design concept created for a cybersecurity company providing digital security solutions and protection services. It communicates security capabilities, technical expertise, and consultation pathways through a strong visual identity and structured browsing experience.",
      problem:
        "Cybersecurity is a technical and complex subject that can be hard for business visitors to evaluate. Presenting dense technical details without clear structure makes it difficult for SMBs, enterprises, IT managers, and startup founders to identify relevant services or assess provider reliability.",
      objectives: [
        "Establish a professional cybersecurity brand presence communicating trust, technical expertise, and reliability.",
        "Simplify technical security offerings (network, cloud, endpoint, vulnerability assessment, monitoring, risk management) into clear categories.",
        "Highlight the company's security approach, process workflow, and trust-building proof across the page.",
        "Encourage visitors to request consultations while ensuring a consistent responsive experience across devices.",
      ],
      research:
        "Guided by core communication considerations for SMBs, enterprises, IT managers, and startup founders: immediate understanding of security offerings, grouped service categories, scannable plain-language support for technical terms, visible trust-building content, and timely CTAs. Note: These were design assumptions used to guide the landing page rather than findings from completed user interviews or market research.",
      personas: [
        {
          name: "Michael Anderson (Fictional Persona)",
          age: 38,
          role: "Business Owner — The Security-Conscious Business Owner",
          goals: [
            "Protect business systems and sensitive information while understanding available cybersecurity services",
            "Find a reliable security provider and request a consultation to assess security requirements",
          ],
          painPoints: [
            "Difficulty understanding technical security terminology and uncertainty about which services are necessary",
            "Concerns about digital threats and vulnerabilities alongside difficulty evaluating security providers",
          ],
        },
      ],
      userJourney:
        "Primary Visitor Journey: Open Website -> Understand Cybersecurity Offering -> Explore Services -> Learn About Security Approach -> Review Company Expertise -> Request Consultation -> Submit Contact Form. Service Discovery Journey: Open Website -> Select Security Service -> Read Service Details -> Understand Its Business Relevance -> Contact the Company.",
      journeyStages: ["01. Understand", "02. Services", "03. Process & Trust", "04. Consult"],
      informationArchitecture:
        "Structured across seven landing page sections: 1. Hero Section (headline, intro, CTA, visual), 2. About the Company (approach & expertise), 3. Services & Solutions (network, cloud, endpoint, vulnerability assessment, monitoring, risk management), 4. Why Choose Us, 5. Security Process (assessment, identification, protection, monitoring, improvement), 6. Trust & Credibility (feedback & verified credentials), and 7. Contact Section (consultation CTA & inquiry form).",
      iaNodes: ["Hero & About", "Security Services", "Process & Trust", "Consultation CTA"],
      wireframes:
        "Explored hero introduction, company overview, cybersecurity service cards, security capabilities & benefits, security process & methodology, trust-building elements, consultation CTA, and contact form & footer to present technical offerings without overwhelming visitors.",
      wireframeFrames: ["Hero & Overview", "Services & Process", "Trust & Contact"],
      designExploration:
        "Shaped around intentional UX rationale: immediate hero clarity, recognizable service groupings, concise explanations of complex security topics, strong typographic contrast, structured trust elements, contextual consultation CTAs, and straightforward contact forms (intended design rationale, not measured conversion or usability improvements).",
      visualSystem: {
        colors:
          "Futuristic, dark-visual cybersecurity direction combining high-contrast obsidian surfaces, structured content blocks, and electric lime (#c8ff00) security accents to convey confidence and technical precision.",
        typography:
          "Strong typography and high-contrast hierarchy pairing authoritative display headlines with clear, accessible explanations of cybersecurity solutions and calls to action.",
        components:
          "Cybersecurity hero visual block, grouped security service cards, why-choose-us highlights, 5-step security workflow panel, credibility & testimonial cards, and straightforward consultation inquiry form.",
        swatches: [
          { name: "Security Void", hex: "#0a0a0a" },
          { name: "Panel Surface", hex: "#111111" },
          { name: "Shield Lime", hex: "#c8ff00" },
          { name: "Scan Violet", hex: "#7b5ea7" },
        ],
      },
      hiFiScreens: [
        "Engaging Hero Section — Distinctive introduction communicating cybersecurity positioning and value proposition.",
        "Cybersecurity Services & Capabilities — Grouped solutions covering network, cloud, endpoint, assessment, monitoring, and risk.",
        "Security Process & Credibility — Visual workflow from assessment to continuous monitoring plus verified trust proof.",
        "Responsive Consultation Experience — Spacious desktop layout, adaptive tablet grids, and clear mobile contact cards.",
      ],
      interactionDesign:
        "Positioned consultation CTAs at natural decision points throughout the page while adapting navigation, service grids, and contact forms smoothly across desktop, tablet, and mobile viewports.",
      finalSolution:
        "A cohesive cybersecurity landing page concept uniting company positioning, grouped security solutions, security workflow, trust-building proof, and consultation lead generation in one responsive web experience.",
      outcomes:
        "Delivered a complete cybersecurity landing page design concept transforming a technical business offering into a structured, visually engaging, and conversion-focused experience.",
      learnings:
        "Explored the challenges of designing for a technical industry where trust, clarity, and clear communication are essential—strengthening landing page storytelling, hierarchy, and conversion-focused design. Stay Secure. Stay Protected. Stay Ahead.",
    },
  },
  {
    id: "7",
    slug: "ui-agency-landing-page",
    title: "UI/UX Design Agency Landing Page",
    shortTitle: "UI Agency LP",
    primaryCategory: "Website",
    category: ["Website"],
    year: "2024",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Website Design",
    description:
      "Turning Creative Ideas Into Meaningful Digital Experiences. — A creative website design concept developed to establish a strong digital presence for a design-focused agency, balancing creative expression with usability, clear service communication, portfolio presentation, and lead generation.",
    shortDescription:
      "Turning Creative Ideas Into Meaningful Digital Experiences. — Creative branding & client acquisition.",
    tags: ["Website Design", "Creative Branding", "Service Presentation", "Client Acquisition"],
    tools: ["Figma", "Framer", "Prototyping"],
    featured: false,
    color: "#7b5ea7",
    coverImage: "/images/projects/ui-agency-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/ui-agency-screen-1.svg",
        label: "Landing View 01",
        caption: "Agency Creative Identity, Philosophy & Design Capabilities",
      },
      {
        src: "/images/projects/ui-agency-screen-2.svg",
        label: "Landing View 02",
        caption: "Selected Work Showcase & Direct Client Brief Initiation",
      },
    ],
    previewType: "ui-agency",
    caseStudy: {
      overview:
        "The UI/UX Design Agency Landing Page is a creative website design concept developed to establish a strong digital presence for a design-focused agency. It showcases creative capabilities, design services, selected portfolio work, and problem-solving philosophy while making it simple for prospective clients to initiate project discussions.",
      problem:
        "Creative agencies compete in a crowded digital environment where their landing page shapes the first impression. A generic or poorly structured site fails to express the agency's creative personality, clarify service offerings, or guide startups, growing businesses, and product teams toward a straightforward project inquiry.",
      objectives: [
        "Establish a distinctive creative agency identity reflecting design thinking and philosophy.",
        "Communicate UI/UX and digital design services in a clear, understandable structure.",
        "Present selected projects through engaging visuals that build credibility and craft confidence.",
        "Encourage client conversations through accessible inquiry touchpoints and responsive consistency across devices.",
      ],
      research:
        "Guided by design considerations across startups & entrepreneurs, growing businesses, established organizations, and marketing/product teams: quick service clarity, visual identity reflecting creative personality, effortless portfolio exploration, clear value descriptions, and frictionless contact access. Note: These were design assumptions used to guide the website structure and creative direction, rather than findings from completed user research.",
      personas: [
        {
          name: "Olivia Carter (Fictional Persona)",
          age: 31,
          role: "Startup Founder — The Growth-Focused Business Founder",
          goals: [
            "Find a reliable creative design agency, understand services, and explore previous projects",
            "Improve her business's visual identity and discuss requirements for a new digital product",
          ],
          painPoints: [
            "Difficulty evaluating design agency capabilities on generic websites with limited personality",
            "Unclear service offerings and lack of a straightforward project inquiry process",
          ],
        },
      ],
      userJourney:
        "Planned around a creative storytelling flow guiding visitors smoothly from the Home / Hero agency introduction and value proposition through design services, portfolio exploration, and client inquiry.",
      journeyStages: ["01. Agency Intro", "02. Services", "03. Portfolio", "04. Inquire"],
      informationArchitecture:
        "Structured around Home / Hero (agency introduction, main value proposition, creative visual) flowing naturally into UI/UX design service offerings, selected portfolio showcases, creative methodology, and direct inquiry access.",
      iaNodes: ["Home / Hero", "Design Services", "Selected Work", "Client Inquiry"],
      wireframes:
        "Explored distinctive editorial page composition separating the agency from generic templates while preserving clear content organization, scannable hierarchy, and responsive alignment.",
      wireframeFrames: ["Home / Hero Canvas", "Services Showcase", "Portfolio & Contact"],
      designExploration:
        "Balanced creative differentiation—expressive typography, visual graphics, and bold layouts—with readable hierarchy, structured service presentation, and clear conversion opportunities.",
      visualSystem: {
        colors:
          "Distinctive dark studio charcoal canvas balancing off-white editorial contrast, muted violet (#7b5ea7) craft accents, and electric lime (#c8ff00) inquiry calls to action.",
        typography:
          "Expressive display typography paired with structured hierarchy to convey creative personality without sacrificing legibility.",
        components:
          "Hero agency statement & creative visual, categorized service blocks, selected work showcase tiles, and accessible inquiry block.",
        swatches: [
          { name: "Studio Dark", hex: "#0a0a0a" },
          { name: "Tile Surface", hex: "#111111" },
          { name: "Craft Violet", hex: "#7b5ea7" },
          { name: "Action Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Home / Hero — Agency introduction, main value proposition, and creative focal visual.",
        "Services & Capabilities — Clear breakdown of UI/UX and digital design offerings.",
        "Portfolio Showcase — Selected projects demonstrating design quality and creative craft.",
        "Client Acquisition & Responsive Flow — Accessible project inquiry without unnecessary navigation.",
      ],
      interactionDesign:
        "Combined expressive editorial presentation with intuitive browsing, easy portfolio exploration, and responsive adaptability across desktop and mobile devices.",
      finalSolution:
        "A visually engaging UI/UX design agency landing page concept uniting creative storytelling, brand personality, structured service clarity, portfolio proof, and lead generation.",
      outcomes:
        "Delivered a modern UI/UX design agency landing page concept demonstrating how creative personality, usability, clear communication, and client acquisition work together across screen sizes.",
      learnings:
        "Balancing creative differentiation with clear service hierarchy and accessible conversion touchpoints ensures an agency website feels memorable while remaining effortless to navigate.",
    },
  },

  // ─── 3. WEB APP PROJECT (1) ─────────────────────────────
  {
    id: "8",
    slug: "music-and-event-booking-platform",
    title: "Music & Event Booking Platform",
    shortTitle: "Music & Events",
    primaryCategory: "Web App",
    category: ["Web App"],
    year: "2025",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Web Application",
    description:
      "Discover Music. Experience Events. Feel Every Beat. — A responsive digital platform uniting music streaming, artist discovery, and personalized playlists (inspired by Spotify) with live concert exploration and event ticket booking (inspired by BookMyShow) across web and mobile.",
    shortDescription:
      "Discover Music. Experience Events. Feel Every Beat. — Music discovery, playlists & event booking.",
    tags: ["Web Application", "Music Discovery", "Playlist Management", "Event Booking"],
    tools: ["Figma", "Figma AI", "Prototyping"],
    featured: true,
    color: "#7b5ea7",
    coverImage: "/images/projects/music-event-cover.svg",
    galleryImages: [
      {
        src: "/images/projects/music-event-screen-1.svg",
        label: "Platform UI 01",
        caption: "Personalized Music Discovery, Playlists & Persistent Player",
      },
      {
        src: "/images/projects/music-event-screen-2.svg",
        label: "Platform UI 02",
        caption: "Live Concert Discovery, Ticket Selection & My Bookings",
      },
    ],
    previewType: "music-event",
    caseStudy: {
      overview:
        "The Music & Event Booking Platform is a responsive digital platform that brings music streaming and live event booking together in one unified experience. Inspired by Spotify for music discovery and playlist management and BookMyShow for event discovery and ticket booking, the mobile-first design helps users discover songs, follow artists, build playlists, and book concert tickets across smartphones, tablets, and desktops without switching apps.",
      problem:
        "Music discovery and live entertainment experiences are often fragmented across separate platforms. Users may discover a song or artist in a music app but must switch to another service to check upcoming concerts or purchase tickets—creating friction between listening to music and experiencing it live.",
      objectives: [
        "Combine music streaming, personalized playlists, and liked songs with upcoming concert and event booking.",
        "Simplify music discovery across trending tracks, artists, albums, and genres alongside searchable collections.",
        "Keep a persistent music player accessible while navigating across music and event sections.",
        "Deliver an understandable ticket booking journey and a consistent responsive experience across mobile, tablet, and desktop.",
      ],
      research:
        "Guided by common scenarios for music enthusiasts, concert lovers, young adults, frequent attendees, and indie artist followers: instant access to recently played and recommended music, simple collection organization, clear artist and event details, discoverable venue/ticket options, and persistent playback across navigation. Note: These considerations were used as design assumptions to guide the product structure, rather than findings from completed user interviews or usability testing.",
      personas: [
        {
          name: "Ethan Parker (Fictional Persona)",
          age: 24,
          role: "Marketing Professional — The Music & Entertainment Explorer",
          goals: [
            "Discover new songs and artists, build mood playlists, and save favourite tracks for easy access",
            "Explore upcoming concerts and festivals and book event tickets conveniently on mobile devices",
          ],
          painPoints: [
            "Switching between multiple platforms for music discovery and live event booking",
            "Managing saved songs/playlists and navigating complicated ticket booking journeys",
          ],
        },
      ],
      userJourney:
        "Music Discovery Journey: Open Platform -> Explore Music -> Search Artist or Song -> Play Music -> Like Song -> Add to Playlist -> Access Saved Music. Event Booking Journey: Explore Events -> Select Event -> View Details -> Select Tickets -> Review Booking -> Payment -> Confirmation. Combined Music & Event Journey: Discover Artist -> Explore Artist's Music -> View Upcoming Events -> Select Concert -> Book Tickets -> Access Booking Details.",
      journeyStages: ["01. Discover Music", "02. Curate Library", "03. Explore Events", "04. Book Tickets"],
      informationArchitecture:
        "Organized into two connected core experiences plus Profile & Settings: 1. Music Section (Home recommendations/recently played/trending, Explore Music search/artists/albums/genres, Your Library liked songs/albums/playlists, and Music Player with artwork, controls & queue), 2. Events Section (Discover Events concerts/festivals, Event Details dates/venues/ticket categories, Ticket Booking selection/summary/payment/confirmation, My Bookings), and 3. Profile & Settings.",
      iaNodes: ["Music & Library", "Persistent Player", "Discover Events", "Tickets & Bookings"],
      wireframes:
        "Explored music home, search, artist/album views, playlist & liked-song management, music player UI, event discovery, event details, ticket selection, booking confirmation, expanded desktop sidebar layouts, and mobile-first bottom navigation with a compact player.",
      wireframeFrames: ["Music & Player Shell", "Playlists & Library", "Event Booking & Tickets"],
      designExploration:
        "Shaped around clear UX design rationale: separate yet connected Music and Events hubs, persistent player controls while browsing, dedicated library access for playlists and liked songs, event cards prioritizing event name/artist/date/venue, structured ticket steps, and simplified mobile navigation (intended design rationale rather than measured usability or business outcomes).",
      visualSystem: {
        colors:
          "Immersive dark entertainment direction pairing strong contrast and vibrant artist imagery and album artwork with muted violet (#7b5ea7) music discovery accents and electric lime (#c8ff00) event booking actions.",
        typography:
          "Clear typography and content hierarchy balancing bold entertainment headings, readable playlist and track lists, venue metadata, and clear ticket pricing.",
        components:
          "Persistent music player bar (desktop & compact mobile), album and playlist cards, categorized event cards, event detail blocks, ticket tier selector, booking summary, and My Bookings ticket cards.",
        swatches: [
          { name: "Stage Void", hex: "#0a0a0a" },
          { name: "Venue Card", hex: "#111111" },
          { name: "VIP Violet", hex: "#7b5ea7" },
          { name: "Open Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Personalized Music & Search — Recommendations, trending tracks, artist/album pages, and genre discovery.",
        "Your Library & Music Player — Playlists, liked songs collection, playback controls, progress, and queue management.",
        "Event Discovery & Details — Concerts, festivals, artist lineups, dates, venues, and ticket categories.",
        "Ticket Booking & My Bookings — Ticket selection, summary review, confirmation, and saved reservations.",
      ],
      interactionDesign:
        "Connected music browsing to live concert discovery with a persistent player across navigation, expanded desktop sidebars, balanced tablet grids, and mobile-first touch-friendly booking flows.",
      finalSolution:
        "A cohesive responsive web and mobile platform concept uniting music streaming, playlist curation, persistent playback, live event discovery, and streamlined ticket booking.",
      outcomes:
        "Delivered a complete responsive web application design concept integrating music discovery, playlist management, music playback, event exploration, ticket booking, and reservation tracking across devices.",
      learnings:
        "Explored the challenges of unifying two distinct digital product experiences—media streaming and live event ticketing—through clear information architecture and responsive UX. Discover your sound. Find your crowd. Experience it live.",
    },
  },
  // ─── 4. LOGO DESIGN PROJECTS (6) ────────────────────────
  {
    id: "10",
    slug: "shubh-prarambh",
    title: "Shubh Prarambh",
    shortTitle: "Shubh Prarambh",
    primaryCategory: "Logo Design",
    category: ["Logo Design"],
    year: "2024",
    duration: "Brand Identity",
    role: "Brand & Logo Designer",
    clientType: "Cultural & Auspicious Ventures",
    description:
      "A refined monogram and brand mark for Shubh Prarambh—blending sacred geometric symmetry with crisp contemporary typography to signify auspicious new beginnings.",
    shortDescription:
      "Geometric monogram & timeless visual identity celebrating new beginnings.",
    hasDetailPage: false,
    tags: ["Logo Design", "Monogram", "Brand Identity", "Typography"],
    tools: ["Adobe Illustrator", "Figma", "Adobe Photoshop"],
    featured: false,
    color: "#c8ff00",
    coverImage: "/images/projects/logo-shubh-prarambh.svg",
    previewType: "shubh-prarambh",
    caseStudy: {
      overview:
        "Crafted a distinctive logo mark and visual identity system for Shubh Prarambh—bridging cultural warmth with disciplined modern vector geometry.",
      problem:
        "Traditional cultural brands often rely on overly intricate clip-art motifs that break down at small digital sizes like app favicons and social avatars.",
      objectives: [
        "Design a scalable geometric emblem recognizable from large signage down to 16px icons.",
        "Pair bespoke cultural inspiration with balanced modern typography.",
        "Deliver versatile light, dark, and monochrome logo lockups.",
      ],
      research:
        "Explored auspicious geometric proportions, temple arch curves, and dual-letter 'SP' ligature balances.",
      personas: [
        {
          name: "Harish J.",
          age: 42,
          role: "Founder",
          goals: [
            "Establish immediate heritage trust alongside modern polish",
            "Use one cohesive mark across print invitations, packaging, and web",
          ],
          painPoints: [
            "Over-detailed emblems blurring on business cards",
            "Inconsistent typography pairings",
          ],
        },
        {
          name: "Neha P.",
          age: 28,
          role: "Client Partner",
          goals: [
            "Recognize the brand instantly across digital touchpoints",
            "Feel warmth and premium craftsmanship",
          ],
          painPoints: [
            "Generic template monograms lacking story",
            "Poor dark/light background contrast",
          ],
        },
      ],
      userJourney:
        "Mapped logo discovery from brand ethos sketches -> geometric vector construction -> typography pairing -> multi-surface lockups.",
      journeyStages: ["01. Concept Sketch", "02. Vector Grid", "03. Type Pairing", "04. Brand Kit"],
      informationArchitecture:
        "Structured brand deliverables around Primary Mark, Horizontal Lockup, Color Tokens, and Print/Digital Usage Rules.",
      iaNodes: ["Primary Emblem", "Wordmark Lockup", "Color System", "Mockup Usage"],
      wireframes:
        "Built strict circular and diagonal construction grids in Illustrator for optical symmetry.",
      wireframeFrames: ["Grid Construction", "Monogram Balance", "Lockup Spacing"],
      designExploration:
        "Tested sharp calligraphic curves against minimalist geometric strokes before locking the final balanced emblem.",
      visualSystem: {
        colors:
          "Deep architectural dark ground paired with crisp warm ivory and luminous accent highlights.",
        typography:
          "Refined display wordmark with generous tracking for ceremonial elegance.",
        components:
          "Primary crest, simplified favicon badge, watermark stamp, and stationery templates.",
        swatches: [
          { name: "Charcoal Base", hex: "#0a0a0a" },
          { name: "Warm Ivory", hex: "#f0ede8" },
          { name: "Accent Lime", hex: "#c8ff00" },
          { name: "Heritage Iris", hex: "#7b5ea7" },
        ],
      },
      hiFiScreens: [
        "Primary Logo & Geometric Grid — Balanced proportions and clear-space rules.",
        "Dark & Light Lockups — High-contrast monochrome and accent versions.",
        "Stationery & Print Applications — Embossed cards and packaging stamps.",
        "Digital Favicon & Social Kit — Crisp scaling across avatars.",
      ],
      interactionDesign:
        "Designed subtle SVG stroke-reveal motion guidelines for digital brand intros.",
      finalSolution:
        "A timeless geometric identity honoring Shubh Prarambh's meaning across physical and digital media.",
      outcomes:
        "Delivered vector master files (AI, SVG, PDF), typography specifications, and brand usage guidelines.",
      learnings:
        "Simplifying curves to essential geometric strokes preserves cultural warmth while ensuring razor-sharp digital legibility.",
    },
  },
  {
    id: "11",
    slug: "the-holo-collection",
    title: "The Holo Collection",
    shortTitle: "The Holo Collection",
    primaryCategory: "Logo Design",
    category: ["Logo Design"],
    year: "2024",
    duration: "Brand Identity",
    role: "Brand & Logo Designer",
    clientType: "Modern Fashion & Lifestyle Label",
    description:
      "A sleek futuristic logotype and prismatic geometric symbol designed for The Holo Collection—capturing light refraction, luxury minimalism, and bold editorial presence.",
    shortDescription:
      "Futuristic prismatic symbol & editorial logotype for a modern collection label.",
    hasDetailPage: false,
    tags: ["Logo Design", "Luxury Branding", "Geometric Mark", "Illustrator"],
    tools: ["Adobe Illustrator", "Figma", "Adobe Photoshop"],
    featured: false,
    color: "#7b5ea7",
    coverImage: "/images/projects/logo-holo-collection.svg",
    previewType: "holo-collection",
    caseStudy: {
      overview:
        "Created the visual identity and signature logomark for The Holo Collection, uniting crisp angular facets with contemporary editorial luxury typography.",
      problem:
        "Holographic-themed labels frequently fall into loud rainbow clichés that feel dated and lack timeless luxury appeal.",
      objectives: [
        "Interpret 'Holo' through clean geometric light-prism planes rather than noisy gradients.",
        "Craft a high-fashion wordmark adaptable across woven garment tags and digital lookbooks.",
        "Ensure clean monochrome embroidery and foil-stamp reproduction.",
      ],
      research:
        "Benchmarked contemporary boutique labels and prism geometry to establish minimal visual tension.",
      personas: [
        {
          name: "Rhea K.",
          age: 26,
          role: "Creative Founder",
          goals: [
            "Command boutique shelf authority with minimal mark restraint",
            "Print crisp metallic foil labels cleanly",
          ],
          painPoints: [
            "Complex multi-color logos failing in single-ink embroidery",
            "Generic sans wordmarks without signature character",
          ],
        },
        {
          name: "Dev S.",
          age: 24,
          role: "Streetwear Collector",
          goals: [
            "Recognize the collection emblem instantly on drops",
            "Appreciate minimal, collectible packaging",
          ],
          painPoints: [
            "Loud graphic clutter overshadowing silhouettes",
            "Forgettable label tags",
          ],
        },
      ],
      userJourney:
        "Developed from optical prism geometry sketches -> angular H-facet mark -> foil & digital badge tests.",
      journeyStages: ["01. Prism Study", "02. Facet Grid", "03. Wordmark", "04. Tag Specs"],
      informationArchitecture:
        "Organized deliverables into Prism Icon, Stacked Wordmark, Woven Tag Spec, and Social Monogram.",
      iaNodes: ["Prism Mark", "Editorial Type", "Foil Variants", "Packaging Grid"],
      wireframes:
        "Constructed interlocking parallelogram facets using 45-degree isometric grid lines.",
      wireframeFrames: ["Isometric Prism", "Wordmark Kerning", "Woven Label Mock"],
      designExploration:
        "Explored solid contrast planes alongside clean outline facets for subtle iridescent packaging accents.",
      visualSystem: {
        colors:
          "Deep obsidian luxury ground paired with muted violet (#7b5ea7) prismatic tones and electric lime (#c8ff00) drop highlights.",
        typography:
          "Extended minimalist tracking on 'THE HOLO' paired with crisp capsule sub-labels.",
        components:
          "Geometric prism icon, woven neck label, hangtag layout, and digital drop watermark.",
        swatches: [
          { name: "Obsidian Ink", hex: "#0a0a0a" },
          { name: "Prism Violet", hex: "#7b5ea7" },
          { name: "Bone White", hex: "#f0ede8" },
          { name: "Drop Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Prism Mark & Isometric Grid — Precision facet geometry.",
        "Stacked & Horizontal Wordmarks — Balanced optical kerning across mediums.",
        "Garment Hangtag & Foil Mockup — Monochrome & iridescent print specs.",
        "Digital Lookbook Header — Clean brand watermark integration.",
      ],
      interactionDesign:
        "Outlined subtle light-sweep hover animations for digital collection reveals.",
      finalSolution:
        "A refined, contemporary geometric logo system giving The Holo Collection unmistakable boutique poise.",
      outcomes:
        "Delivered master vector lockups, woven tag specifications, and brand style sheets.",
      learnings:
        "Testing logo marks in pure black-and-white early guarantees luxury foil and stitch versatility later.",
    },
  },
  {
    id: "12",
    slug: "cafe-logo-and-branding-collection",
    title: "Café Logo and Branding Collection",
    shortTitle: "Café Branding",
    primaryCategory: "Logo Design",
    category: ["Logo Design"],
    year: "2024",
    duration: "Identity Collection",
    role: "Brand & Logo Designer",
    clientType: "Specialty Coffee & Hospitality",
    description:
      "A cohesive collection of café emblems, badge marks, cup sleeves, and menu typography systems crafted to give artisanal coffee spaces warm shelf identity and instant street recognition.",
    shortDescription:
      "Artisanal café logo marks, cup sleeve systems & hospitality branding collection.",
    hasDetailPage: false,
    tags: ["Logo Design", "Café Branding", "Packaging", "Typography"],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    featured: false,
    color: "#c8ff00",
    coverImage: "/images/projects/logo-cafe-branding.jpg",
    previewType: "cafe-branding",
    caseStudy: {
      overview:
        "Curated a branding and logo design collection tailored for specialty cafés—spanning circular stamp seals, minimalist cup marks, takeout packaging labels, and menu typography.",
      problem:
        "Independent cafés often rely on generic coffee-bean clip art that blends into crowded streets instead of communicating unique roast craft and hospitality atmosphere.",
      objectives: [
        "Create distinctive vector café marks built for stamps, neon signs, and ceramic mugs.",
        "Pair warm hospitality character with ultra-clean minimal linework.",
        "Deliver print-ready cup sleeve, bag label, and storefront sign lockups.",
      ],
      research:
        "Studied specialty coffee packaging and storefront signage legibility from street distance vs close-up cup holds.",
      personas: [
        {
          name: "Kunal B.",
          age: 31,
          role: "Café Owner",
          goals: [
            "Make takeaway cups instantly recognizable on social feeds",
            "Apply one flexible badge system across stamps, menus, and signage",
          ],
          painPoints: [
            "Fine ink lines smudging on kraft paper stamps",
            "Mismatched menu fonts vs logo styling",
          ],
        },
        {
          name: "Sana M.",
          age: 25,
          role: "Daily Coffee Regular",
          goals: [
            "Discover cozy neighborhood roasters with thoughtful aesthetics",
            "Read brew menus cleanly at the counter",
          ],
          painPoints: [
            "Cluttered chalkboard typography",
            "Forgettable takeaway packaging",
          ],
        },
      ],
      userJourney:
        "Developed brand touchpoints from street signage -> counter menu -> stamped kraft cup -> take-home roast bag.",
      journeyStages: ["01. Street Sign", "02. Badge Seal", "03. Cup Sleeve", "04. Roast Bag"],
      informationArchitecture:
        "Organized the collection into Primary Cafe Badges, Stamp Seals, Menu Typography, and Packaging Labels.",
      iaNodes: ["Circular Seals", "Minimal Icons", "Cup Sleeves", "Menu Grid"],
      wireframes:
        "Tested thick single-stroke silhouettes optimized for rubber ink stamps on textured kraft bags.",
      wireframeFrames: ["Stamp Stroke Test", "Cup Wrap Mockup", "Menu Card Grid"],
      designExploration:
        "Explored steam-aroma line geometry merged with architectural cup silhouettes and crisp badge rings.",
      visualSystem: {
        colors:
          "Roast-house charcoal paired with warm cream typography and subtle botanical accent highlights.",
        typography:
          "Friendly architectural display lettering paired with clean monospaced brew origin notes.",
        components:
          "Circular roast stamp, cup sleeve band, bag origin sticker, and signage lockup.",
        swatches: [
          { name: "Espresso Dark", hex: "#0a0a0a" },
          { name: "Roast Slate", hex: "#161616" },
          { name: "Crema Ivory", hex: "#f0ede8" },
          { name: "Fresh Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Café Seal & Emblem Suite — Circular stamp badges and minimal cup marks.",
        "Takeaway Cup & Sleeve System — Clean wrap-around identity placement.",
        "Roast Bean Packaging Labels — Modular origin, roast-level, and tasting note tags.",
        "Storefront & Menu Guidelines — High-contrast typographic hierarchy.",
      ],
      interactionDesign:
        "Crafted tactile packaging reveal mockups and responsive digital menu card previews.",
      finalSolution:
        "A versatile café logo and branding collection built for memorable street presence and tactile hospitality.",
      outcomes:
        "Delivered vector logo suites, kraft stamp templates, packaging guidelines, and digital menu layouts.",
      learnings:
        "Testing stamp ink bleed and curved cup distortion early ensures café branding holds up cleanly in real life.",
    },
  },
  {
    id: "13",
    slug: "entrivis-logo",
    title: "Entrivis Logo",
    shortTitle: "Entrivis",
    primaryCategory: "Logo Design",
    category: ["Logo Design"],
    year: "2024",
    duration: "Brand Identity",
    role: "Brand & Logo Designer",
    clientType: "Technology & Enterprise Brand",
    description:
      "A sharp architectural logomark and wordmark crafted for Entrivis—symbolizing forward momentum, connected vision, and enterprise reliability.",
    shortDescription:
      "Architectural tech logomark & custom geometric wordmark for Entrivis.",
    hasDetailPage: false,
    tags: ["Logo Design", "Tech Brand", "Geometric Mark", "Vector"],
    tools: ["Adobe Illustrator", "Figma"],
    featured: false,
    color: "#c8ff00",
    coverImage: "/images/projects/logo-entrivis.svg",
    previewType: "entrivis",
    caseStudy: {
      overview:
        "Designed a precision geometric logo and wordmark system for Entrivis, representing clarity, forward progression, and structural vision for a modern tech enterprise.",
      problem:
        "B2B technology firms frequently adopt generic globe or swoosh emblems that feel indistinguishable from competitors.",
      objectives: [
        "Build a distinctive forward-angled 'E' monogram rooted in precision grid math.",
        "Pair the symbol seamlessly with a balanced modern wordmark.",
        "Deliver scalable brand assets for web headers, product UI, and corporate decks.",
      ],
      research:
        "Evaluated B2B SaaS & enterprise brand marks to carve a clean architectural silhouette recognizable at icon scale.",
      personas: [
        {
          name: "Rohan V.",
          age: 35,
          role: "Tech Executive",
          goals: [
            "Project engineering precision and enterprise maturity immediately",
            "Keep product UI headers crisp and minimal",
          ],
          painPoints: [
            "Overcomplicated 3D gradient logos scaling poorly in navbars",
            "Weak wordmark alignment across pitch decks",
          ],
        },
        {
          name: "Aditi S.",
          age: 29,
          role: "Brand Manager",
          goals: [
            "Apply consistent dark and light brand lockups effortlessly",
            "Maintain clear spacing rules across marketing assets",
          ],
          painPoints: [
            "Missing monochrome guidelines",
            "Unbalanced icon-to-text proportions",
          ],
        },
      ],
      userJourney:
        "Iterated from concept word-association ('Entry' + 'Vision') -> geometric chevron bars -> custom wordmark.",
      journeyStages: ["01. Brand Brief", "02. Grid Angles", "03. Wordmark", "04. Spec Sheet"],
      informationArchitecture:
        "Structured deliverables around Symbol Geometry, Primary Lockups, Clear Space Rules, and UI Favicon.",
      iaNodes: ["Geometric Mark", "Wordmark Lockup", "Token Palette", "Pitch Kit"],
      wireframes:
        "Constructed 15-degree forward-slant parallels representing entry portals and clarity.",
      wireframeFrames: ["Angle Grid", "Optical Balance", "App Icon Sizing"],
      designExploration:
        "Refined bar thickness ratios so negative space between strokes reads crisply even at 24px.",
      visualSystem: {
        colors:
          "Deep architectural dark canvas anchored by electric lime (#c8ff00) focal bars and pure bone white typography.",
        typography:
          "Clean geometric grotesk lettering optically tuned to align with the symbol's stroke weight.",
        components:
          "Portal 'E' mark, horizontal navbar lockup, vertical badge, and presentation footer.",
        swatches: [
          { name: "Enterprise Dark", hex: "#0a0a0a" },
          { name: "Portal Lime", hex: "#c8ff00" },
          { name: "Clean Ivory", hex: "#f0ede8" },
          { name: "Slate Muted", hex: "#333333" },
        ],
      },
      hiFiScreens: [
        "Symbol Construction — Exact vector angles and optical stroke weights.",
        "Primary Horizontal Lockup — Web header and enterprise deck framing.",
        "App Icon & Favicon Tests — Crisp recognition down to 16px.",
        "Brand Application Mockups — Dark stationery and web UI headers.",
      ],
      interactionDesign:
        "Defined clean horizontal bar-slide loader animation rules for web splash screens.",
      finalSolution:
        "A sharp, memorable technology identity giving Entrivis strong visual distinction across platforms.",
      outcomes:
        "Delivered vector master packages, clear-space specs, and dark/light UI brand lockups.",
      learnings:
        "Optical alignment between symbol negative space and wordmark x-height makes geometric tech logos feel truly bespoke.",
    },
  },
  {
    id: "14",
    slug: "aaraminn",
    title: "Aaraminn",
    shortTitle: "Aaraminn",
    primaryCategory: "Logo Design",
    category: ["Logo Design"],
    year: "2024",
    duration: "Brand Identity",
    role: "Brand & Logo Designer",
    clientType: "Hospitality & Comfort Stays",
    description:
      "A calm, inviting hospitality logo and identity system for Aaraminn—blending warm restful curves with modern boutique stay typography.",
    shortDescription:
      "Restful hospitality emblem & boutique visual identity for Aaraminn stays.",
    hasDetailPage: false,
    tags: ["Logo Design", "Hospitality", "Boutique Brand", "Identity"],
    tools: ["Adobe Illustrator", "Figma", "Adobe Photoshop"],
    featured: false,
    color: "#7b5ea7",
    coverImage: "/images/projects/logo-aaraminn.svg",
    previewType: "aaraminn",
    caseStudy: {
      overview:
        "Designed a serene, welcoming brand mark and identity system for Aaraminn—evoking the calm spirit of 'Aaram' (rest and comfort) within a modern hospitality stay experience.",
      problem:
        "Boutique stay and inn brands frequently default to generic house-roof triangles, losing the emotional promise of calm rest and warm hospitality.",
      objectives: [
        "Capture comfort, archways, and serene shelter inside one minimal emblem.",
        "Craft soft yet legible wordmark typography suitable for keycards and signage.",
        "Deliver versatile assets across physical property signage and booking apps.",
      ],
      research:
        "Explored hospitality signage ergonomics, ambient lighting legibility, and restful geometric curves.",
      personas: [
        {
          name: "Meera G.",
          age: 34,
          role: "Hospitality Founder",
          goals: [
            "Welcome weary travelers with an immediately calming brand tone",
            "Print clean emblems on keycards, robes, and entryway brass plaques",
          ],
          painPoints: [
            "Overly corporate hotel marks lacking warmth",
            "Fragile thin script fonts breaking on signage",
          ],
        },
        {
          name: "Sahil D.",
          age: 29,
          role: "Weekend Traveler",
          goals: [
            "Spot trustworthy boutique stays at a glance",
            "Feel relaxed from the first digital booking touchpoint",
          ],
          painPoints: [
            "Sterile, cold hospitality visuals",
            "Inconsistent app vs property branding",
          ],
        },
      ],
      userJourney:
        "Translated the concept of rest ('Aaram' + Inn) into a gentle doorway arch & horizon curve.",
      journeyStages: ["01. Comfort Ethos", "02. Arch Curve", "03. Wordmark", "04. Keycard Kit"],
      informationArchitecture:
        "Structured deliverables around Arch Emblem, Horizontal Lockup, Keycard Sleeve, and Digital Avatar.",
      iaNodes: ["Archway Mark", "Restful Type", "Keycard Spec", "Signage Guide"],
      wireframes:
        "Tested rounded arch proportions and serene horizon lines for calm optical balance.",
      wireframeFrames: ["Arch & Horizon", "Keycard Layout", "Signage Plaque"],
      designExploration:
        "Balanced soft rounded terminal curves with clean structural spacing.",
      visualSystem: {
        colors:
          "Deep restful evening charcoal paired with twilight violet (#7b5ea7) and warm ivory hospitality lettering.",
        typography:
          "Softly rounded modern sans lettering radiating warmth and quiet polish.",
        components:
          "Archway emblem, room keycard sleeve, brass plaque lockup, and booking favicon.",
        swatches: [
          { name: "Evening Void", hex: "#0a0a0a" },
          { name: "Twilight Iris", hex: "#7b5ea7" },
          { name: "Linen Bone", hex: "#f0ede8" },
          { name: "Accent Lime", hex: "#c8ff00" },
        ],
      },
      hiFiScreens: [
        "Primary Archway Logo — Serene shelter curve and balanced wordmark.",
        "Hospitality Keycard & Amenity Kit — Minimalist physical collateral.",
        "Signage & Wayfinding Lockups — High-contrast lobby & door plaques.",
        "Digital Booking Iconography — Clean app and web header alignment.",
      ],
      interactionDesign:
        "Defined gentle fade-and-rise motion cues matching the unhurried hospitality pace.",
      finalSolution:
        "A serene, tactile logo and brand system giving Aaraminn memorable warmth across every guest touchpoint.",
      outcomes:
        "Delivered vector brand masters, print-ready hospitality collateral layouts, and signage guidelines.",
      learnings:
        "Subtle curve tension in hospitality logos communicates calm emotion far more effectively than literal house icons.",
    },
  },
  {
    id: "15",
    slug: "broholic",
    title: "Broholic",
    shortTitle: "Broholic",
    primaryCategory: "Logo Design",
    category: ["Logo Design"],
    year: "2024",
    duration: "Brand Identity",
    role: "Brand & Logo Designer",
    clientType: "Youth Lifestyle & Apparel Brand",
    description:
      "A bold, high-energy custom wordmark and streetwear emblem built for Broholic—designed with unapologetic contrast, punchy geometric weight, and instant merchandise impact.",
    shortDescription:
      "High-energy custom wordmark & streetwear emblem crafted for bold merch impact.",
    hasDetailPage: false,
    tags: ["Logo Design", "Streetwear", "Custom Wordmark", "Merchandise"],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    featured: false,
    color: "#c8ff00",
    coverImage: "/images/projects/logo-broholic.svg",
    previewType: "broholic",
    caseStudy: {
      overview:
        "Crafted a high-impact brand mark and custom logotype for Broholic—tailored for youth lifestyle apparel, social identity, and bold merchandise printing.",
      problem:
        "Youth lifestyle brands lose street credibility when they rely on stock fonts that lack custom attitude and graphic punch on hoodies and caps.",
      objectives: [
        "Create a bold custom monogram/mark built to stand out on chest prints and woven patches.",
        "Pair heavy punchy geometry with electric high-contrast brand energy.",
        "Deliver versatile sticker, hoodie, and social avatar lockups.",
      ],
      research:
        "Audited contemporary youth apparel labels and screen-print tolerances across heavy cotton garments.",
      personas: [
        {
          name: "Rohan G.",
          age: 22,
          role: "Streetwear Brand Founder",
          goals: [
            "Drop bold graphic tees and hoodies with a signature emblem people recognize instantly",
            "Keep print screens crisp with clean two-color vector art",
          ],
          painPoints: [
            "Stock font logos looking generic next to major streetwear labels",
            "Thin details cracking during screen printing",
          ],
        },
        {
          name: "Aman K.",
          age: 20,
          role: "Youth Community Member",
          goals: [
            "Wear energetic, expressive apparel that feels authentic",
            "Spot new capsule drops cleanly on social media",
          ],
          painPoints: [
            "Cluttered unreadable heavy-metal lettering",
            "Bland minimal corporate tags",
          ],
        },
      ],
      userJourney:
        "Developed from bold marker sketches -> custom heavy geometric 'B' emblem -> streetwear garment lockups.",
      journeyStages: ["01. Attitude Sketch", "02. Bold Mark", "03. Merch Mock", "04. Drop Kit"],
      informationArchitecture:
        "Organized assets around Heavy Wordmark, Shield/Bolt Monogram, Apparel Print Spec, and Social Badge.",
      iaNodes: ["Bold Wordmark", "B-Monogram", "Merch Print Spec", "Social Kit"],
      wireframes:
        "Tested thick vector anchor weights to guarantee crisp screen-printing and embroidery.",
      wireframeFrames: ["Wordmark Cut", "Chest Print Scale", "Woven Patch"],
      designExploration:
        "Explored dynamic angled cuts and bold negative-space notches for high visual energy.",
      visualSystem: {
        colors:
          "Jet dark canvas collided with electric lime (#c8ff00) street-drop highlights and stark off-white.",
        typography:
          "Heavy condensed geometric display wordmark with custom angled terminal cuts.",
        components:
          "Custom 'B' badge, full bold wordmark, hoodie back graphic, and woven hem tag.",
        swatches: [
          { name: "Street Black", hex: "#0a0a0a" },
          { name: "Drop Lime", hex: "#c8ff00" },
          { name: "Chalk White", hex: "#f0ede8" },
          { name: "Urban Slate", hex: "#1a1a1a" },
        ],
      },
      hiFiScreens: [
        "Custom Wordmark & 'B' Monogram — Punchy heavy proportions and notched cuts.",
        "Streetwear Apparel Lockups — Chest emblem, sleeve print, and woven patch specs.",
        "Sticker & Packaging Kit — Die-cut drop decals and mailer graphics.",
        "Social Avatar & Banner System — High-energy contrast across dark feeds.",
      ],
      interactionDesign:
        "Outlined kinetic scale-pop badge animations for capsule drop teasers.",
      finalSolution:
        "An unmistakable, high-energy brand identity giving Broholic bold presence across apparel and digital culture.",
      outcomes:
        "Delivered vector master packages, screen-print ready apparel mockups, and social identity kits.",
      learnings:
        "Designing bold, deliberate negative-space cuts turns a simple heavy wordmark into an ownable brand signature.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCaseStudyProjects(): Project[] {
  return projects.filter((p) => p.hasDetailPage !== false);
}

export function getCaseStudyBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && p.hasDetailPage !== false);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured && p.hasDetailPage !== false);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  if (category === "All") return projects;
  return projects.filter((p) => p.category.includes(category));
}
