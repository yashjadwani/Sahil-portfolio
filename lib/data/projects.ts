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
  specimenImage?: string;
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
    duration: "Personal Design Project · ~15 Screens",
    role: "UI/UX Designer",
    clientType: "Mobile Application",
    description:
      "Discover Recipes. Explore Flavours. Create Something Delicious. — A mobile recipe discovery and management platform designed in a Pink, Red & Warm Neutrals visual identity with League Spartan and Poppins typography, uniting recipe exploration, ingredient & nutrition details, saved favourites, and personal recipe creation across approximately 15 screens.",
    shortDescription:
      "Discover Recipes. Explore Flavours. Create Something Delicious. — Discovery, nutrition & personal recipes.",
    tags: ["Mobile Application", "Pink & Red", "Poppins & League Spartan", "15 Screens"],
    tools: ["Figma", "League Spartan & Poppins", "Prototyping"],
    featured: true,
    color: "#c8ff00",
    coverImage: "/images/projects/food-recipe-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/food-recipe-screen-1.svg",
        label: "Application UI 01",
        caption: "Home Recipe Discovery, Categories & Food Exploration",
      },
      {
        src: "/images/projects/food-recipe-screen-2.svg",
        label: "Application UI 02",
        caption: "Recipe Details, Ingredients, Nutrition & Personal Recipes",
      },
    ],
    caseStudy: {
      overview:
        "The Food Recipe Application is a mobile platform designed in a warm Pink (#FFC6C9), Red-Pink (#FD5D69), and Warm White (#FFFDF9) visual system powered by League Spartan and Poppins typography. Across an approximately 15-screen scope, users can explore recipes, view ingredient lists and nutritional information, save favourites, and add their own personal recipes.",
      problem:
        "People frequently search across multiple platforms to discover recipes, review ingredients, check nutritional values, and keep favourite or personal cooking ideas organized. Without one simple, clean mobile experience, everyday cooking preparation feels scattered and inconvenient.",
      objectives: [
        "Make recipe discovery intuitive and engaging through categorized browsing and food-first cards.",
        "Present detailed ingredient lists, nutritional information, and preparation details clearly.",
        "Allow users to save favourite recipes and revisit their preferred dishes easily.",
        "Enable personal recipe creation (name, description, photo, ingredients, nutrition) in a ~15-screen mobile system.",
      ],
      research:
        "Guided by common recipe discovery and cooking assumptions for home cooks, food enthusiasts, health-conscious cooks, beginners, and recipe creators: easy discovery, appetizing recipe photographs, readable ingredient lists, visible nutrition values, dedicated favourites access, and straightforward recipe submission. Note: These considerations were used as design assumptions rather than findings from completed user interviews or usability testing.",
      personas: [
        {
          name: "Olivia Martin (Fictional Persona)",
          age: 27,
          role: "Working Professional — The Everyday Food Explorer",
          goals: [
            "Discover new recipes across food categories and inspect ingredients & nutrition details cleanly",
            "Save favourite dishes for later and organize self-created personal recipes in one app",
          ],
          painPoints: [
            "Difficulty organizing recipes scattered across different sources and missing ingredient info",
            "Trouble accessing saved dishes quickly or managing personal recipe ideas",
          ],
        },
      ],
      userJourney:
        "Discovery: Home -> Browse Categories -> Select Recipe -> View Details. Recipe Info: Explore -> Select Dish -> Check Ingredients & Nutritional Info -> Review Details. Favourites: Discover -> Favourite -> Favourites Collection -> Revisit. Add Recipe: Open Add Recipe -> Enter Details, Ingredients & Nutrition -> Submit.",
      journeyStages: ["01. Discover", "02. Ingredients & Nutrition", "03. Favourites", "04. Add Recipe"],
      informationArchitecture:
        "Structured around five intended product sections across ~15 screens: A. Home & Recipe Discovery (featured, popular, recommended & categories), B. Explore Recipes (listings, photos, names, descriptions), C. Recipe Details (overview, ingredients & nutritional info), D. Favourite Recipes (saved collection), and E. Add Your Recipe (custom recipe, photo, ingredients & nutrition submission). Note: describes intended product organization where screens exist in the design.",
      iaNodes: ["Home & Explore", "Ingredients & Nutrition", "Favourite Recipes", "Add Your Recipe"],
      wireframes:
        "Explored layouts across the ~15-screen scope spanning Home & Featured Categories, Category Listings, Recipe Details with Ingredients & Nutrition, Saved Favourites, and the Add Your Recipe submission workflow with clear mobile reading hierarchy.",
      wireframeFrames: ["Home & Categories", "Recipe & Nutrition", "Favourites & Add Flow"],
      designExploration:
        "Shaped around clear recipe UX rationale: recipe discovery centered on Home, photo-led cards, easily scannable ingredient & nutrition sections, quick favourite access, intuitive personal recipe creation forms, and a warm Pink & Red-Pink palette with League Spartan & Poppins hierarchy (intended design rationale rather than measured usability or engagement results).",
      visualSystem: {
        colors:
          "Warm food-inspired identity built on Warm White (#FFFDF9) canvas, Pink (#FFC6C9) and Sweet Pink (#EC888D) soft accents, vibrant Red Pink (#FD5D69) interactive emphasis, Brown Pod (#3E2823) headings, and Black (#1C0F0D) high contrast.",
        typography:
          "Two-font pairing uniting League Spartan (bold, distinctive headings, recipe titles, and section messaging) with Poppins (clean descriptions, ingredient lists, nutritional labels, and interface details).",
        components:
          "Food category cards, recipe detail cards, structured ingredient & nutrition panels, save-favourite toggles, and Add Your Recipe input forms.",
        swatches: [
          { name: "Warm White", hex: "#FFFDF9" },
          { name: "Soft Pink", hex: "#FFC6C9" },
          { name: "Sweet Pink", hex: "#EC888D" },
          { name: "Red Pink", hex: "#FD5D69" },
          { name: "Brown Pod", hex: "#3E2823" },
          { name: "Deep Black", hex: "#1C0F0D" },
        ],
        specimenImage: "/images/projects/food-recipe-design-system.svg",
      },
      hiFiScreens: [
        "Home & Explore Recipes — Warm White (#FFFDF9) and Soft Pink food categories, featured dishes, and photography.",
        "Recipe Details & Nutrition — Clean League Spartan & Poppins hierarchy organizing ingredients and nutrition values.",
        "Favourite Recipes Collection — Dedicated saved cookbook allowing rapid return to preferred meals.",
        "Add Your Recipe — Structured creation flow capturing dish photo, description, ingredients, and nutrition info.",
      ],
      interactionDesign:
        "Prioritized effortless mobile browsing from food categories and recipe listings into readable ingredient/nutrition sheets, one-tap favourite saving, and simple Add Recipe entry forms.",
      finalSolution:
        "Unites recipe discovery, food categories, detailed ingredient & nutrition specs, saved favourites, and personal recipe creation into a warm Pink, Red & Warm Neutrals League Spartan + Poppins mobile app.",
      outcomes:
        "Delivered an approximately 15-screen mobile recipe application design concept balancing appetizing food photography, clear nutritional clarity, favourite management, and custom recipe submission.",
      learnings:
        "Strengthened mobile information architecture for content-heavy food discovery, ingredient & nutritional scannability, personal content creation flows, and cohesive typography/color direction. Explore New Flavours. Save Your Favourites. Create Your Own Recipes.",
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
      "Discover Your Stay. Book with Confidence. Travel with Ease. — A mobile-first hotel booking platform built in an Indigo, Lavender & Neutral design direction with Inter typography, unifying search, property comparison, room selection, and reservation management.",
    shortDescription:
      "Discover Your Stay. Book with Confidence. Travel with Ease. — Search, room selection & reservations.",
    tags: ["Mobile Application", "Indigo & Lavender", "Inter Typography", "Reservation UX"],
    tools: ["Figma", "Inter Design System", "Prototyping"],
    featured: true,
    color: "#7b5ea7",
    coverImage: "/images/projects/hotel-booking-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/hotel-booking-screen-1.svg",
        label: "Application UI 01",
        caption: "Destination Search, Dates, Filters & Hotel Listings",
      },
      {
        src: "/images/projects/hotel-booking-screen-2.svg",
        label: "Application UI 02",
        caption: "Room Selection, Booking Summary & Reservation Details",
      },
    ],
    caseStudy: {
      overview:
        "The Hotel Booking Application is a mobile-first platform designed to simplify discovering hotels, exploring accommodation options, and making reservations. Styled in an Indigo (#4C4DDC) and Light Lavender (#E4E4FA) visual direction with Inter typography, users search by destination, travel dates, and guest requirements, compare properties and facilities, select rooms, and manage bookings in one organized mobile experience.",
      problem:
        "Finding suitable accommodation becomes complicated when travellers have to evaluate multiple properties, compare nightly rates, check facilities, and confirm room availability across cluttered layouts. A poorly structured booking flow makes it harder to compare options confidently and finalize reservations.",
      objectives: [
        "Simplify accommodation search across destination, check-in/check-out dates, guests, and room requirements.",
        "Present hotel listings, photographs, ratings, pricing, location details, and facilities clearly for effortless comparison.",
        "Streamline room selection, guest details entry, cancellation review, booking summaries, and payment steps.",
        "Provide easy post-booking access to upcoming reservations, history, saved hotels, and a calm Indigo & Lavender mobile experience.",
      ],
      research:
        "Guided by common hotel reservation expectations across leisure travellers, business travellers, frequent flyers, families & groups, and budget-conscious guests: easy destination and date inputs, structured comparison cards, prominent property photos, transparent room & facility specs, clear pre-payment booking summaries, and post-booking access. Note: These considerations were used as design assumptions rather than findings from completed user interviews, surveys, or usability testing.",
      personas: [
        {
          name: "Alex Morgan (Fictional Persona)",
          age: 29,
          role: "Marketing Professional — The Smart Traveller",
          goals: [
            "Discover suitable hotels quickly, compare options, check facilities & availability, and select rooms easily",
            "Complete reservations without complicated steps and access booking details whenever needed",
          ],
          painPoints: [
            "Spending too much time comparing hotels and locating relevant property information",
            "Unclear room availability, complicated reservation flows, and hard-to-reach previous booking details",
          ],
        },
      ],
      userJourney:
        "Onboarding: Splash -> Intro -> Sign In/Up -> Setup. Hotel Search: Destination -> Check-in/out Dates -> Guests -> Search. Discovery: Results -> Filters -> Hotel & Facilities. Room & Checkout: Select Room -> Guest Info -> Summary -> Payment -> Confirmation. Post-Booking: My Bookings -> Upcoming Reservations & Details.",
      journeyStages: ["01. Search Stay", "02. Compare Hotels", "03. Book Room", "04. My Bookings"],
      informationArchitecture:
        "Organized across seven primary sections: A. Onboarding & Authentication (splash, intro, registration, sign-in, OTP verification, setup), B. Home & Hotel Discovery (destination search, dates, guests, featured destinations, filters), C. Hotel Listings (cards, ratings, rates, map discovery), D. Hotel Details (overview, amenities, reviews, room options), E. Booking & Reservation (room selection, guest info, summary, cancellation policy, payment, confirmation), F. My Bookings (upcoming & previous reservations), and G. Profile & Settings (saved hotels, payment methods, support).",
      iaNodes: ["Home & Search", "Listings & Map", "Rooms & Checkout", "Bookings & Profile"],
      wireframes:
        "Explored screens spanning splash & auth onboarding, destination/date/guest search, featured & filtered hotel listings, property details & amenities, room selection & guest forms, booking summary & confirmation, upcoming/previous bookings, saved hotels, payment methods, and customer support.",
      wireframeFrames: ["Search & Listings", "Hotel & Room Detail", "Summary & Bookings"],
      designExploration:
        "Shaped around clear mobile UX rationale: accessible destination & date inputs first, photo-led property discovery, structured comparison cards, separated room selection and guest info steps, transparent booking summaries, dedicated post-booking My Bookings access, and cohesive Indigo & Lavender visual hierarchy with Inter typography (intended design rationale rather than measured usability or conversion improvements).",
      visualSystem: {
        colors:
          "Modern Indigo & Lavender palette pairing Primary Indigo (#4C4DDC) on buttons and primary interactions with Light Lavender (#E4E4FA) soft backgrounds, Charcoal Black (#101010) prominent typography, Soft Periwinkle (#C8C8F4) accents, and Light Gray (#E1E1E1) borders and dividers.",
        typography:
          "Powered consistently by Inter across headings, section titles, hotel names, search inputs, pricing, booking details, supporting copy, buttons, and navigation labels for sharp mobile legibility.",
        components:
          "Destination & date search sheet, photo-led hotel listing cards, map-based property cards, amenity chips, room availability selector, guest info form, booking summary block, and My Bookings cards.",
        swatches: [
          { name: "Primary Indigo", hex: "#4C4DDC" },
          { name: "Light Lavender", hex: "#E4E4FA" },
          { name: "Charcoal Black", hex: "#101010" },
          { name: "Soft Periwinkle", hex: "#C8C8F4" },
          { name: "Light Gray", hex: "#E1E1E1" },
        ],
        specimenImage: "/images/projects/hotel-booking-design-system.svg",
      },
      hiFiScreens: [
        "Home & Hotel Search — Destination lookup, check-in/check-out calendar, guest/room picker, and popular destinations.",
        "Hotel Listings & Details — Photo-led cards with ratings, nightly pricing, filters, amenities, and available rooms.",
        "Room Selection & Summary — Separated guest entry, cancellation details, transparent cost breakdown, and payment.",
        "My Bookings & Profile — Upcoming/previous reservations, confirmation passes, saved hotels, payment methods, and support.",
      ],
      interactionDesign:
        "Guided mobile travellers smoothly from search inputs and filtered hotel comparison through separated room selection, guest entry, booking summary review, and accessible reservation management.",
      finalSolution:
        "Unites user onboarding, destination search, hotel discovery, property comparison, room selection, reservation checkout, My Bookings, and profile management in a calm Indigo & Lavender Inter mobile system.",
      outcomes:
        "Delivered a complete transactional mobile hotel booking concept covering search, filtering, room selection, booking summaries, payment flows, post-booking reservation access, and profile settings.",
      learnings:
        "Strengthened mobile information architecture, search and filtering interactions, transactional checkout workflows, and visual system consistency for content-rich accommodation products. Find Your Perfect Stay. Make Every Journey Memorable.",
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
      "More Than a Match. A Connection Worth Discovering. — A mobile-first dating & social connection application crafted in a sophisticated Navy, Gold & Warm Neutrals visual direction with Cormorant Garamond and Source Serif Pro typography, uniting profile discovery, mutual matching, one-to-one messaging, group conversations, and media sharing.",
    shortDescription:
      "More Than a Match. A Connection Worth Discovering. — Discovery, matching & social chat.",
    tags: ["Mobile Application", "Navy & Gold", "Cormorant Garamond", "Matching & Groups"],
    tools: ["Figma", "Adobe XD", "Cormorant & Source Serif"],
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
    caseStudy: {
      overview:
        "The Dating & Social Connection Application is a mobile-first platform built in an elegant Navy (#0F172A), Gold (#D4A373), and Warm Neutrals (#F5F1E8) direction with Cormorant Garamond and Source Serif Pro typography—bringing personalized profile creation, interest-based discovery, mutual matching, private 1-to-1 messaging, group chats, and media sharing together into one cohesive social experience.",
      problem:
        "Discovering compatible people and building meaningful connections is challenging when users face repetitive discovery loops, limited self-expression, or disconnected messaging interfaces. Separating profile discovery from real conversations makes social interaction less engaging.",
      objectives: [
        "Simplify registration and profile creation with photographs, personal details, interests, and dating preferences.",
        "Deliver engaging, photo-forward profile discovery driven by shared interests and clear mutual matching.",
        "Enable seamless 1-to-1 private messaging, group conversations, participant management, and media sharing.",
        "Include thoughtful privacy & safety controls alongside a refined Navy, Gold & Warm Neutrals visual identity.",
      ],
      research:
        "Guided by common dating and social networking considerations across young adults, social explorers, relationship seekers, and social communities: simple personalized onboarding, photos & shared interests on cards, clear matching actions, readable chat layouts, identifiable group participants, and accessible privacy controls. Note: These considerations were used as design assumptions rather than findings from completed user interviews or usability testing.",
      personas: [
        {
          name: "Jordan Smith (Fictional Persona)",
          age: 26,
          role: "Marketing Professional — The Social Connection Seeker",
          goals: [
            "Discover compatible people with shared interests and build meaningful connections",
            "Create a personalized profile, communicate via simple messaging, join group chats, and control privacy",
          ],
          painPoints: [
            "Difficulty finding compatible individuals amid repetitive profile discovery loops",
            "Complicated messaging tools, limited conversation management, and privacy concerns",
          ],
        },
      ],
      userJourney:
        "Onboarding: Open App -> Welcome -> Sign Up -> Create Profile -> Add Photos -> Select Interests -> Set Preferences -> Explore. Discovery: Recommended Profiles -> View Details & Shared Interests -> Like -> Mutual Match Confirmation. One-to-One Chat: Matches -> Select Connection -> Send Message -> Continue Chat. Group Chat: Messages -> Create Group -> Select Participants -> Set Group Name -> Exchange Messages.",
      journeyStages: ["01. Profile Setup", "02. Discover", "03. Match", "04. Direct & Group Chat"],
      informationArchitecture:
        "Organized across five primary experiences: A. Onboarding & Authentication (welcome, sign-up/in, profile, photos, interests, preferences), B. Discover (recommended profiles, details, shared interests, like/dislike, match alerts), C. Matches (mutual connections, start chat), D. Messages (individual & group chats, requests, media sharing, group creation/settings), and E. Profile & Settings (edit profile, interests, privacy, block & report users).",
      iaNodes: ["Onboarding & Profile", "Discover & Matches", "1-on-1 & Group Chat", "Privacy & Settings"],
      wireframes:
        "Explored screens spanning onboarding, profile & photo selection, interest tagging, discovery feed & profile details, match confirmation, individual chat, group chat & participant selection, conversation lists, media sharing, discovery preferences, and privacy settings.",
      wireframeFrames: ["Profile Discovery", "Match Confirmation", "1-on-1 & Group Chat"],
      designExploration:
        "Shaped around clear social UX rationale: photo- and interest-led profile cards, unmistakable mutual match feedback, separated yet connected 1-to-1 and group messaging, scannable conversation lists, readable message layouts, accessible block/report safety controls, and a refined Navy & Gold visual system paired with Cormorant Garamond and Source Serif Pro (intended design rationale rather than measured usability or engagement outcomes).",
      visualSystem: {
        colors:
          "Sophisticated Navy, Gold & Warm Neutrals palette anchored by Primary Navy (#0F172A), Gold Accent (#D4A373), and warm Sand (#F5F1E8), complemented by Mediterranean Blue, Cream, White, Black, Matte Black, Dark Charcoal, and metallic Gold accents for an elegant editorial alternative to bright dating apps.",
        typography:
          "Paired Cormorant Garamond (expressive serif elegance on prominent headings, section titles, and key visual messaging) with Source Serif Pro (readable supporting copy, profile details, descriptions, and labels) across all screens.",
        components:
          "Warm neutral photo-first profile cards, interest tags, like & match confirmation overlays, separated 1-to-1 and group chat threads, participant picker, media-sharing sheet, and privacy/block controls.",
        swatches: [
          { name: "Primary Navy", hex: "#0F172A" },
          { name: "Gold Accent", hex: "#D4A373" },
          { name: "Sand Neutral", hex: "#F5F1E8" },
          { name: "Mediterranean Blue", hex: "#2B5B84" },
          { name: "Warm Cream", hex: "#F8F4EC" },
          { name: "Dark Charcoal", hex: "#1F242D" },
        ],
        specimenImage: "/images/projects/dating-app-design-system.svg",
      },
      hiFiScreens: [
        "Onboarding & Discovery — Warm Navy & Sand profile cards highlighting photography, shared interests, and compatibility.",
        "Matches & Confirmation — Clear mutual match feedback bridging profile discovery smoothly into conversation.",
        "One-to-One & Group Messaging — Readable private chats, organized group spaces, participant clarity, and media sharing.",
        "Profile & Privacy Settings — Structured profile editing, interest curation, preferences, and accessible block/report controls.",
      ],
      interactionDesign:
        "Designed comfortable, intuitive transitions from profile exploration and mutual match confirmation into 1-to-1 and group messaging spaces with accessible media sharing and clear privacy controls.",
      finalSolution:
        "A refined Navy, Gold & Warm Neutrals mobile dating and social connection concept pairing Cormorant Garamond and Source Serif Pro across profile discovery, matching, private messaging, and group conversations.",
      outcomes:
        "Delivered an end-to-end dating and social connection concept integrating onboarding, profile creation, interest-based discovery, mutual matching, 1-to-1 chat, group conversations, media sharing, and privacy controls.",
      learnings:
        "Deepened craft in interconnected mobile information architecture, social discovery flows, dual 1-to-1 and group messaging patterns, privacy-first design, and expressive serif visual direction. Meaningful Connections Begin with Thoughtful Experiences.",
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
      "Discover Your Cravings. Order Your Favourites. Enjoy Every Bite. — A mobile-first food delivery application designed in a bold Red & White theme with Montserrat and Plus Jakarta Sans typography, uniting onboarding & authentication, restaurant discovery, food selection, map-based tracking, and user profile management.",
    shortDescription:
      "Discover Your Cravings. Order Your Favourites. Enjoy Every Bite. — Discovery, ordering & live map tracking.",
    tags: ["Mobile Application", "Red & White", "Montserrat & Plus Jakarta Sans", "Delivery Tracking"],
    tools: ["Figma", "Montserrat & Plus Jakarta Sans", "Prototyping"],
    featured: false,
    color: "#c8ff00",
    coverImage: "/images/projects/food-delivery-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/food-delivery-screen-1.svg",
        label: "Application UI 01",
        caption: "Explore Nearby Restaurants, Cuisines & Dish Selection",
      },
      {
        src: "/images/projects/food-delivery-screen-2.svg",
        label: "Application UI 02",
        caption: "Basket Controls, Order Tracking Map & Profile Hub",
      },
    ],
    caseStudy: {
      overview:
        "The Food Delivery Application is a mobile-first platform built in a vibrant Red & White direction with Montserrat and Plus Jakarta Sans typography—uniting onboarding, phone/password authentication, nearby restaurant discovery, cuisine exploration, dish quantity selection, map-based order tracking, and profile management into one clean, everyday mobile experience.",
      problem:
        "Finding the right restaurant and ordering food involves multiple steps—from searching nearby spots and browsing menus to selecting items and checking delivery status. An unorganized interface or complicated navigation makes these everyday interactions slow across working professionals, students, families, and food enthusiasts.",
      objectives: [
        "Deliver engaging onboarding illustrations alongside clean sign-in, sign-up, password recovery, and phone/OTP verification.",
        "Make nearby restaurant discovery, food categories, and cuisines immediately scannable on the home screen.",
        "Present dish photography, pricing, ratings, quantity controls, and add-to-basket actions clearly.",
        "Visualize pickup-to-delivery routes on a dedicated map tracker paired with organized history, addresses, promos, and favourites.",
      ],
      research:
        "Guided by everyday food ordering assumptions across working professionals, students, food enthusiasts, families, and regular customers: fast nearby restaurant access, prominent food photography, recognizable category icons, clear item pricing & ratings, simple quantity controls, visual map delivery tracking, and organized account management. Note: These considerations were used as design assumptions rather than findings from completed user interviews or usability testing.",
      personas: [
        {
          name: "Aarav Patel (Fictional Persona)",
          age: 25,
          role: "IT Professional — The Everyday Food Explorer",
          goals: [
            "Discover nearby restaurants quickly, explore diverse cuisines, and find favourite meals easily",
            "Place orders through a simple interface, track delivery progress, and manage saved addresses cleanly",
          ],
          painPoints: [
            "Spending too much time searching for restaurants or navigating sprawling large menus",
            "Complicated food selection controls, unclear delivery progress, and buried previous orders/favourites",
          ],
        },
      ],
      userJourney:
        "Onboarding & Auth: Splash -> Intro Screens -> Sign In/Up, Password Reset & Phone/OTP Verification. Ordering: Explore Restaurants -> Select Restaurant -> Browse Menu -> Select Food Item -> Adjust Quantity -> Add to Basket. Tracking: Open Order Tracking -> View Map Route & Pickup/Delivery Locations -> Follow Status. Profile: Edit Details, Saved Addresses, Order History, Favourites & Promos.",
      journeyStages: ["01. Onboard & Auth", "02. Explore", "03. Order Food", "04. Map Tracking"],
      informationArchitecture:
        "Organized across six primary sections: A. Onboarding & Authentication (splash, intro, sign-in/up, password reset, phone/OTP verification), B. Explore (location, search, food categories, cuisines, offers, nearby & recommended restaurants), C. Restaurant & Food Details (ratings, delivery time, photos, pricing, quantity, add-to-basket), D. Order Tracking (map route, pickup/delivery pins, partner & status), E. User Profile (history, payments, addresses, promo codes, favourites), and F. Bottom Navigation (Explore, Cart, History, Profile).",
      iaNodes: ["Onboarding & Auth", "Explore & Menus", "Map Tracking", "Cart & Profile"],
      wireframes:
        "Explored screens across splash & intro onboarding, auth & OTP confirmation, category & nearby restaurant discovery, recommended menus, food quantity selection, add-to-basket flow, map-based tracking, order history, saved addresses, payment methods, promotional codes, and favourite collections.",
      wireframeFrames: ["Auth & Explore", "Menu & Basket", "Map Track & Profile"],
      designExploration:
        "Shaped around clear mobile UX rationale: friendly onboarding illustrations, minimal authentication screens, restaurant discovery centered on Home, visual category icons, imagery-led cards, inline quantity controls, dedicated map tracking, structured profile management, and accessible 4-tab bottom navigation (intended design rationale rather than measured usability or business outcomes).",
      visualSystem: {
        colors:
          "Bold Red & White mobile direction pairing Primary Red emphasis on buttons, active states, and key actions with clean White backgrounds, readable Dark Typography, and friendly Soft Pink decorative onboarding accents.",
        typography:
          "Paired Montserrat (bold geometric headings, titles, and prominent messaging) with Plus Jakarta Sans (clean descriptions, food labels, and readable UI details) across screens.",
        components:
          "4-tab bottom navigation (Explore, Cart, History, Profile), rounded primary red CTA buttons, visual category icons, imagery-led restaurant & dish cards, inline quantity steppers, and route-map tracking panel.",
        swatches: [
          { name: "Primary Red", hex: "#E63946" },
          { name: "Clean White", hex: "#FFFFFF" },
          { name: "Dark Typography", hex: "#1A1A1A" },
          { name: "Soft Pink", hex: "#FFE4E8" },
        ],
        specimenImage: "/images/projects/food-delivery-design-system.svg",
      },
      hiFiScreens: [
        "Onboarding & Authentication — Friendly illustration intro, email auth, password reset, and OTP phone verification.",
        "Explore & Nearby Restaurants — Location header, search, food categories, special offers, and visual restaurant cards.",
        "Restaurant Details & Basket — Dish photos, ratings, delivery time, inline quantity adjustment, and add-to-basket action.",
        "Map Order Tracking & Profile — Pickup-to-delivery map route, partner status, order history, promos, addresses, and favourites.",
      ],
      interactionDesign:
        "Built for comfortable one-handed mobile touch interactions with inline dish quantity controls, scrollable restaurant discovery, visual bottom-navigation indicators, and clear map route progress cues.",
      finalSolution:
        "A cohesive Red & White mobile food delivery application concept powered by Montserrat and Plus Jakarta Sans—integrating onboarding, authentication, cuisine discovery, basket controls, map-based tracking, and user profile management.",
      outcomes:
        "Delivered an end-to-end mobile food delivery concept covering onboarding illustrations, password & OTP flows, nearby restaurant discovery, menu & quantity controls, map-based order tracking, and profile management.",
      learnings:
        "Strengthened mobile information architecture, authentication journey clarity, food selection micro-interactions, map tracking visualization, and branding cohesion with a bold Red & White identity. Discover Your Cravings. Order Your Favourites. Enjoy Every Bite.",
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
      "Digital Solutions Tailored for Your Growth. — A modern corporate IT company website designed in a Dark Navy (#101622), White & Blue-Purple Accents direction with Manrope typography, presenting digital services, technology stack (iOS, Android, Flutter, React Native), featured projects, testimonials, and lead generation.",
    shortDescription:
      "Digital Solutions Tailored for Your Growth. — Corporate branding, tech stack & lead generation.",
    tags: ["Corporate Website", "Dark Navy & Blue-Purple", "Manrope Typography", "Lead Generation"],
    tools: ["Figma", "Manrope Design System", "HTML / CSS"],
    featured: true,
    color: "#c8ff00",
    coverImage: "/images/projects/it-company-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/it-company-screen-1.svg",
        label: "Website View 01",
        caption: "Hero Positioning, Partner Logos & Technology Stack Showcase",
      },
      {
        src: "/images/projects/it-company-screen-2.svg",
        label: "Website View 02",
        caption: "Why Choose Us, Services, Testimonials & Inquiry Form",
      },
    ],
    caseStudy: {
      overview:
        "The IT Company Website is a modern corporate website designed in a Dark Navy (#101622), White (#FFFFFF), and Blue-Purple (#4641FF to #7E7BFE) visual system with Manrope typography. It presents a full suite of IT solutions, technical capabilities, featured projects, and an integrated inquiry form through structured dark/light section contrast and intuitive navigation.",
      problem:
        "Corporate IT websites must communicate technical depth clearly across startups, SMBs, and growing enterprises. Unstructured service descriptions, cluttered navigation, and weak content hierarchy prevent decision-makers from evaluating capabilities, reviewing past work, or initiating project conversations.",
      objectives: [
        "Establish a credible corporate digital presence alternating Dark Navy (#101622), Light Blue (#F1F8FF), and Pure White (#FFFFFF) sections.",
        "Highlight mobile & web technology expertise (iOS, Android, Flutter, React Native) alongside 9 organized service offerings.",
        "Build buyer confidence through Why Choose Us value cards, featured projects, and a client testimonial carousel.",
        "Generate business inquiries through Electric Blue-to-Lavender gradient CTAs (#4641FF to #7E7BFE) and a responsive inquiry form.",
      ],
      research:
        "Guided by core B2B website assumptions for startups, SMBs, growing enterprises, and decision-makers: immediate positioning in the hero, scannable service categories, visual tech & partner ecosystem proof, project portfolio evidence, trust-building testimonials, and discoverable CTAs & inquiry forms. Note: These considerations were used as design assumptions rather than findings from completed user interviews or usability testing.",
      personas: [
        {
          name: "Alex Johnson (Fictional Persona)",
          age: 34,
          role: "Business Founder — Growing Technology Startup",
          goals: [
            "Find a reliable IT partner, explore development & digital capabilities, and review past projects",
            "Evaluate company expertise cleanly and contact the team to discuss project requirements",
          ],
          painPoints: [
            "Difficulty understanding technical service offerings and unclear company capabilities",
            "Limited project examples, complicated navigation, and weak contact options",
          ],
        },
      ],
      userJourney:
        "Website Discovery: Open Website -> Hero -> Positioning & Tech Expertise. Service Exploration: Services -> Select Service -> Related Projects. Project Evaluation: Featured Projects -> Previews -> Build Confidence. Business Inquiry: Primary Gradient CTA -> Contact Section -> Enter Info & Service -> Submit Inquiry.",
      journeyStages: ["01. Hero & Tech", "02. Why Us", "03. Projects & Services", "04. Inquire"],
      informationArchitecture:
        "Organized across nine sections: A. Home / Hero (logo, nav, headline, gradient CTA, partner logos), B. About & Expertise, C. Technology Stack (iOS, Android, Flutter, React Native), D. Why Choose Us (6 value propositions), E. Featured Projects, F. Services (9 offerings from Product Strategy & UI/UX to Agile Dev & Digital Marketing), G. Client Testimonials carousel, H. Contact Form, and I. Footer.",
      iaNodes: ["Hero & Tech Stack", "About & Why Us", "Projects & Services", "Reviews & Contact"],
      wireframes:
        "Explored layouts across minimal hero navigation, alternating dark navy and light blue sections, partner logo strips, icon-driven Why Choose Us cards, featured project thumbnails, structured 9-service cards, testimonial carousel, inquiry form, and responsive multi-column grids.",
      wireframeFrames: ["Hero & Tech Stack", "Services & Why Us", "Projects & Inquiry"],
      designExploration:
        "Shaped by intentional UX rationale: minimal navigation, immediate hero value proposition, alternating dark/light section rhythm, scannable value proposition cards, visual technology logos, portfolio proof, testimonial validation, rounded gradient CTAs, and direct inquiry access (intended design rationale rather than measured usability or conversion outcomes).",
      visualSystem: {
        colors:
          "Alternating Dark Navy (#101622) and Dark Surface (#181F2D) contrasted with Pure White (#FFFFFF) and Light Blue (#F1F8FF) sections, highlighted by an Electric Blue (#4641FF) to Lavender Purple (#7E7BFE) gradient CTA system.",
        typography:
          "Powered cleanly by Manrope across hero headlines, section headings, navigation, service titles, project descriptions, CTA buttons, and contact form labels.",
        components:
          "Gradient CTA pill buttons (#4641FF -> #7E7BFE), partner logo strip, tech stack cards (iOS/Android/Flutter/React Native), 6 Why Choose Us cards, featured project cards, 9 service cards, testimonial carousel, and business inquiry form.",
        swatches: [
          { name: "Primary Navy", hex: "#101622" },
          { name: "Dark Surface", hex: "#181F2D" },
          { name: "Electric Blue", hex: "#4641FF" },
          { name: "Lavender Purple", hex: "#7E7BFE" },
          { name: "Light Blue", hex: "#F1F8FF" },
          { name: "Pure White", hex: "#FFFFFF" },
        ],
        specimenImage: "/images/projects/it-company-design-system.svg",
      },
      hiFiScreens: [
        "Hero, Partner Ecosystem & Tech Stack — Dark Navy (#101622) showcase highlighting iOS, Android, Flutter & React Native.",
        "About, Expertise & Why Choose Us — Alternating Light Blue (#F1F8FF) sections with 6 icon-led value propositions.",
        "Featured Projects & 9 Services — Structured portfolio cards paired with Product Strategy, UI/UX, Web/App & Agile offerings.",
        "Client Testimonials, Contact & Footer — Trust carousel and scoped business inquiry form across desktop, tablet & mobile.",
      ],
      interactionDesign:
        "Combined smooth section rhythm across alternating dark and light backgrounds with testimonial carousel controls, service selection in the contact form, and electric-blue-to-lavender gradient CTA hovers.",
      finalSolution:
        "Unites positioning, technology capabilities, 6 value propositions, featured projects, 9 digital services, client testimonials, and lead generation within a Dark Navy, White, and Blue-Purple Manrope corporate system.",
      outcomes:
        "Delivered a complete corporate IT website design concept covering Hero, About, Tech Stack, Why Choose Us, Featured Projects, Services, Testimonials, Inquiry Form, and Footer across desktop, tablet, and mobile.",
      learnings:
        "Strengthened corporate information architecture, structured presentation of broad IT service offerings, alternating dark/light section rhythm, gradient accent systems, and conversion-focused inquiry flows. Turning Digital Ideas Into Meaningful Business Growth.",
    },
  },
  {
    id: "6",
    slug: "cyber-security-landing-page",
    title: "Cyber Security Company Landing Page",
    shortTitle: "TechDefenders",
    primaryCategory: "Website",
    category: ["Website"],
    year: "2025",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "TechDefenders · Corporate Landing Page",
    description:
      "TechDefenders — A modern dark charcoal (#171717), Electric Blue (#1266C3) & Cyber Cyan (#00AFCB) corporate cybersecurity website designed with Montserrat typography to present Penetration Testing, Network Security, Incident Response, Pricing Plans ($99 / $199 / $399), Testimonials, and consultation lead generation.",
    shortDescription:
      "TechDefenders — Cybersecurity services, pricing packages & lead generation.",
    tags: ["Corporate Website", "Dark Charcoal & Cyan", "Montserrat Typography", "Lead Generation"],
    tools: ["Figma", "Montserrat Design System", "HTML / CSS"],
    featured: true,
    color: "#c8ff00",
    coverImage: "/images/projects/cyber-security-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/cyber-security-screen-1.svg",
        label: "Landing View 01",
        caption: "Hero Shield Showcase, About Us & Core Cyber Services",
      },
      {
        src: "/images/projects/cyber-security-screen-2.svg",
        label: "Landing View 02",
        caption: "Key Service Features, Pricing Plans ($99–$399) & Consult CTA",
      },
    ],
    caseStudy: {
      overview:
        "The Cyber Security Company Landing Page (TechDefenders) is a modern corporate website concept designed in a Dark Charcoal (#171717), Electric Blue (#1266C3), and Cyber Cyan (#00AFCB) visual direction using Montserrat typography. It presents Penetration Testing, Network Security, Incident Response and Recovery, four key service features, transparent pricing plans ($99–$399), testimonials, and direct consultation inquiries.",
      problem:
        "Businesses face network vulnerabilities, unauthorized access, cyberattacks, and data protection risks, yet finding the right security partner is difficult when technical services or package differences are unclear. The challenge was simplifying complex cybersecurity offerings while building institutional trust and guiding business owners toward booking a consultation.",
      objectives: [
        "Establish a trustworthy TechDefenders corporate cybersecurity brand using Dark Charcoal (#171717) and Deep Navy (#161D24) surfaces.",
        "Present Penetration Testing, Network Security, Incident Response & Recovery alongside 4 key service features clearly.",
        "Enable transparent plan comparison across Basic ($99), Standard ($199), and Premium ($399) pricing cards.",
        "Drive consultation requests and newsletter signups with high-contrast Electric Blue (#1266C3) & Cyber Cyan (#00AFCB) CTAs.",
      ],
      research:
        "Guided by core organizational assumptions across SMBs, growing enterprises, IT managers, startups, and decision-makers: immediate positioning, categorized services supported by plain descriptions, scannable protection features, comparable pricing tiers, trust testimonials, and accessible consultation CTAs. Note: These considerations were used as design assumptions rather than findings from completed user interviews or usability testing.",
      personas: [
        {
          name: "Daniel Wilson (Fictional Persona)",
          age: 38,
          role: "Business Owner — The Security-Conscious Business Owner",
          goals: [
            "Protect business systems, identify security vulnerabilities, and understand available security packages",
            "Compare service pricing plans cleanly and request a professional cybersecurity consultation",
          ],
          painPoints: [
            "Difficulty understanding technical security terminology and comparing cybersecurity service packages",
            "Uncertainty about available protection options and lack of clear provider information",
          ],
        },
      ],
      userJourney:
        "Discovery: Hero -> Security Positioning -> About Us. Services: Services -> Key Features. Pricing: Pricing Plans -> Compare Basic ($99) / Standard ($199) / Premium ($399) -> Purchase CTA. Consultation: Book a Consult (#1266C3 CTA) -> Contact Info -> Submit Inquiry. Trust: Mission & Objectives -> Testimonials -> Contact.",
      journeyStages: ["01. Hero Shield", "02. Services & Features", "03. Pricing Plans", "04. Book Consult"],
      informationArchitecture:
        "Organized across eight primary sections: A. Hero ('Is Your Online Business Secure?' + Shield Visual + Book a Consult), B. About Us, C. Our Services (Penetration Testing, Network Security, Incident Response & Recovery), D. Key Service Features (Customized Solutions, Vulnerability Assessment, 24/7 Incident Response, User Training Programs), E. Our Principles (Mission, Objectives, Client-Centric Approach), F. Pricing Plans (Basic $99, Standard $199, Premium $399), G. Testimonials, and H. Footer & Contact (newsletter + social).",
      iaNodes: ["Hero & About", "Services & Features", "Mission & Pricing", "Reviews & Contact"],
      wireframes:
        "Explored layouts across Hero navigation & cybersecurity shield visual, About Us with supporting imagery, 3 primary service cards, 4 compact key feature blocks, Mission & Objectives block, 3-column Pricing comparison ($99 / $199 / $399), Testimonial carousel cards, and Contact & Newsletter footer.",
      wireframeFrames: ["Hero & About", "Services & Features", "Pricing & Reviews"],
      designExploration:
        "Shaped around intentional corporate cybersecurity UX rationale: immediate Hero clarity, grouped service cards, compact protection feature tiles, mission transparency, side-by-side pricing tiers, high-contrast Electric Blue & Cyber Cyan CTAs, social proof testimonials, and accessible footer contact & newsletter controls (intended design rationale rather than measured usability, lead generation, or conversion results).",
      visualSystem: {
        colors:
          "Dark cybersecurity system built on Primary Background (#171717), Dark Surface (#212121), and Deep Navy (#161D24), paired with Electric Blue (#1266C3) primary consultation CTAs, Cyber Cyan (#00AFCB) secondary purchase/subscribe actions, and Pure White (#FFFFFF) high-contrast typography.",
        typography:
          "Powered cleanly by Montserrat across main hero headlines, section headings, navigation labels, service titles, pricing figures, descriptions, CTA buttons, and form labels.",
        components:
          "Shield hero visual module, service cards, compact security feature tiles, Basic ($99) / Standard ($199) / Premium ($399) pricing cards, client testimonial cards, Electric Blue Book-a-Consult CTA, Cyber Cyan Purchase CTA, and footer newsletter bar.",
        swatches: [
          { name: "Primary Background", hex: "#171717" },
          { name: "Dark Surface", hex: "#212121" },
          { name: "Deep Navy", hex: "#161D24" },
          { name: "Electric Blue CTA", hex: "#1266C3" },
          { name: "Cyber Cyan CTA", hex: "#00AFCB" },
          { name: "Pure White", hex: "#FFFFFF" },
        ],
        specimenImage: "/images/projects/cyber-security-design-system.svg",
      },
      hiFiScreens: [
        "Hero & About Us — TechDefenders header, 'Is Your Online Business Secure?' headline, shield graphic & Book a Consult (#1266C3).",
        "Cybersecurity Services & Features — Penetration Testing, Network Security, Incident Response & 4 key feature tiles.",
        "Mission & Pricing Plans — Client-centric objectives paired with Basic ($99), Standard ($199) & Premium ($399) comparison.",
        "Testimonials, Contact & Responsive Grid — Desktop 3-col cards, tablet balance, and stacked mobile forms + newsletter.",
      ],
      interactionDesign:
        "Built cohesive Electric Blue (#1266C3) and Cyber Cyan (#00AFCB) action hierarchy across dark surfaces, pairing scannable 3-column pricing comparisons on desktop with responsive stacked cards on mobile.",
      finalSolution:
        "A complete TechDefenders corporate cybersecurity website design concept uniting hero positioning, Penetration Testing / Network Security / Incident Response services, 4 security features, mission & objectives, $99–$399 pricing plans, testimonials, and lead generation.",
      outcomes:
        "Delivered a full corporate cybersecurity landing page concept establishing a consistent Dark Charcoal, Electric Blue, and Cyber Cyan visual identity powered by Montserrat typography across web viewports.",
      learnings:
        "Strengthened technical service clarity, transparent multi-tier pricing presentation, corporate information architecture, and dark-surface contrast balancing. Protect Your Digital World. Stay Ahead of Every Threat.",
    },
  },
  {
    id: "7",
    slug: "ui-agency-landing-page",
    title: "Digital Agency Landing Page",
    shortTitle: "DREAM · UI LP",
    primaryCategory: "Website",
    category: ["Website"],
    year: "2024",
    duration: "Personal Design Project",
    role: "UI/UX Designer",
    clientType: "Corporate Website / Landing Page",
    description:
      "Digital Solutions Tailored for Your Growth. — A modern corporate UI landing page concept for DREAM designed to present a creative digital agency's services, portfolio, team expertise, client testimonials, and lead generation using Inter typography in Blue, White & Soft Neutral colors.",
    shortDescription:
      "Digital Solutions Tailored for Your Growth. — DREAM digital services, portfolio & lead generation.",
    tags: ["Digital Agency", "DREAM", "Inter Typography", "Blue & White UI"],
    tools: ["Figma", "Inter", "Design System"],
    featured: false,
    color: "#1A7AFF",
    coverImage: "/images/projects/ui-agency-cover.jpg",
    galleryImages: [
      {
        src: "/images/projects/ui-agency-screen-1.svg",
        label: "Landing View 01",
        caption: "Hero Section, Agency Statistics (8200+ Projects) & Six What We Offer Cards",
      },
      {
        src: "/images/projects/ui-agency-screen-2.svg",
        label: "Landing View 02",
        caption: "Portfolio (EAU STUDIO & GOOD MOOD), Team, Testimonials & Contact Form",
      },
    ],
    caseStudy: {
      overview:
        "The Digital Agency Landing Page (Brand: DREAM) is a modern corporate website / landing page concept designed to present a creative agency's digital capabilities, services, portfolio, and team expertise. Focusing on helping businesses establish their online presence, build brand identity, and grow through strategic digital solutions, the web experience pairs Inter typography with a Blue, White & Soft Neutral color palette across service presentations, creative showcases, team introductions, client testimonials, and lead generation.",
      problem:
        "Businesses often need multiple digital services—digital marketing, development, branding identity, social media management, media analytics, and content creation—but identifying the right partner is difficult when capabilities are scattered or poorly presented. The challenge was designing a centralized corporate landing page that organizes multiple services without overwhelming visitors, showcases previous creative work visually, communicates credibility through team and testimonial sections, and drives business inquiries.",
      objectives: [
        "Establish a professional digital presence for the DREAM agency and clearly communicate its value proposition.",
        "Present six core digital services through clean, organized cards without overcrowding the layout.",
        "Showcase creative projects and branding work (Website Project, EAU STUDIO, GOOD MOOD) to demonstrate craft.",
        "Introduce the agency team, company expertise, and client testimonials to build trust and credibility.",
        "Create clear navigation, scannable content hierarchy, and consistent visual identity across devices.",
        "Encourage visitors to explore services and projects and convert through direct inquiry opportunities.",
      ],
      research:
        "Guided by audience needs across Startups & Entrepreneurs, Small & Medium Businesses, Growing Companies, Established Brands, and Business Decision-Makers, alongside key design challenges in Service Presentation, Visual Hierarchy, Portfolio Showcase, Building Credibility, Content Organization, and Lead Generation. Key considerations included fast agency positioning clarity, recognizable service categories, visual portfolio proof, accessible team credibility, and ever-present contact paths. Note: These considerations were used as design assumptions to guide the website experience, rather than findings from completed user interviews or usability testing.",
      personas: [
        {
          name: "Alex Morgan (Fictional Persona)",
          age: 32,
          role: "Business Founder — Growing Startup (The Business Growth Seeker)",
          goals: [
            "Find a reliable digital agency and explore creative, development, and marketing services",
            "Review previous projects, evaluate team expertise, and discuss business requirements easily",
          ],
          painPoints: [
            "Difficulty comparing agencies due to unclear service information and lack of portfolio visibility",
            "Friction understanding service offerings and lack of convenient inquiry opportunities",
          ],
        },
      ],
      userJourney:
        "Website Discovery: Open Website -> Explore Hero Section -> Understand Agency Positioning -> View Agency Statistics. Service Exploration: Explore What We Offer -> Select Service Category -> Understand Agency Capabilities -> Explore More. Portfolio Exploration: Open Portfolio -> Browse Creative Projects -> Explore Website and Branding Work -> Evaluate Capabilities. Trust-Building Journey: Explore About Section -> Meet the Team -> Review Client Testimonials. Contact Journey: Click Let's Talk -> Navigate to Contact Section -> Enter Inquiry -> Select Send Now. (Intended browsing and interaction structure.)",
      journeyStages: ["01. Discover Hero", "02. Explore Services", "03. View Portfolio", "04. Trust & Inquire"],
      informationArchitecture:
        "Organized into nine primary single-page sections: A. Home & Hero Section (logo, nav, headline, intro, Let's Talk CTA, hero image, scroll nav), B. Agency Statistics, C. What We Offer (Digital Marketing, Developer, Branding Identity, Social Media Specialist, Media Analytic, Content Idea), D. About & Expertise (vision, team imagery, Learn More CTA), E. Our Portfolio (website, branding identity & creative packaging), F. Our Team, G. Client Testimonials (3 cards & See More CTA), H. Contact Section (question input & Send Now CTA), and I. Footer (Product, Service, Company, Contact Us links & back-to-top).",
      iaNodes: ["Hero & Stats", "What We Offer (6)", "About, Portfolio & Team", "Testimonials & Contact"],
      wireframes:
        "Explored clean single-page layout proportions spanning Hero & Navigation, Agency Statistics (4 columns), numbered 6-card Services section, About & Expertise, horizontal Portfolio cards, Team showcase, three-card Testimonials, and Contact & Footer inquiry blocks.",
      wireframeFrames: ["Hero & Agency Stats", "Services & About Grid", "Portfolio & Testimonials", "Contact & Footer"],
      designExploration:
        "Anchored key features including the 'Digital Solutions Tailored for Your Growth.' hero with 'Your next chapter, made digital' card, Agency Statistics (8200+ Completed Projects, 1200+ Clients, 400k Partnerships, 330+ Expert Workers—reproduced as illustrative placeholders unless verified), What We Offer 01–06 cards, EAU STUDIO & GOOD MOOD portfolio showcases, and the prominent blue contact prompt 'Please ask questions or contact the contacts below.' (UX rationale represents intended design decisions rather than measured outcomes.)",
      visualSystem: {
        colors:
          "Modern minimal Blue, White & Soft Neutral direction featuring Pure White (#FFFFFF) canvas, Primary Blue (#1A7AFF) primary CTAs (Let's Talk, Contact Us, Learn More, See More) and accents, Light Blue Gray (#F2F6FC) card surfaces, Deep Navy (#111C29) footer & Send Now secondary CTA, Soft Lavender Gray (#E1E5F5) subtle separators, and Slate Gray (#6B7A8D) supporting text with crisp white CTA typography.",
        typography:
          "Inter selected across the entire hierarchy—hero headlines, section headings, navigation labels, service titles, project descriptions, statistics, client testimonials, contact form labels, and rounded arrow CTA buttons.",
        components:
          "Rounded pill CTA buttons with directional arrows, 4-column agency statistics strip, numbered 01–06 service cards, Website & Branding Identity portfolio cards, 3-card testimonial row, blue inquiry form band, and 4-column footer with back-to-top trigger.",
        swatches: [
          { name: "Pure White", hex: "#FFFFFF" },
          { name: "Primary Blue", hex: "#1A7AFF" },
          { name: "Light Blue Gray", hex: "#F2F6FC" },
          { name: "Deep Navy", hex: "#111C29" },
          { name: "Soft Lavender Gray", hex: "#E1E5F5" },
          { name: "Slate Gray", hex: "#6B7A8D" },
        ],
        specimenImage: "/images/projects/ui-agency-design-system.svg",
      },
      hiFiScreens: [
        "Hero & Agency Statistics — 'Digital Solutions Tailored for Your Growth.' intro, Let's Talk CTA, team photography, and 4-metric stats bar.",
        "What We Offer & About — Six structured numbered service cards (01. Digital Marketing through 06. Content Idea) paired with DREAM expertise storytelling.",
        "Our Portfolio & Team — Horizontal showcases for Website Project, EAU STUDIO minimalist perfume identity, and GOOD MOOD snack packaging alongside team proof.",
        "Testimonials, Contact & Footer — Three-card client feedback row, blue inquiry band with Send Now CTA, and 4-column footer navigation.",
      ],
      interactionDesign:
        "Responsive layout adapting from expanded desktop navigation, 2-column hero, 4-column stats, 3-column service cards, and horizontal portfolio rows to flexible tablet grids and stacked single-column mobile views with mobile-friendly inputs and accessible rounded CTAs.",
      finalSolution:
        "A complete corporate landing page design concept for DREAM uniting agency positioning, six categorized digital services, creative portfolio work, team credibility, testimonials, and lead generation within a Blue (#1A7AFF), Pure White (#FFFFFF), and Deep Navy (#111C29) Inter system.",
      outcomes:
        "Delivered a modern, conversion-focused digital agency landing page concept balancing visual clarity, structured service organization, creative brand proof, and straightforward inquiry flows across devices.",
      learnings:
        "Designing a single-page agency platform strengthened skills in information architecture, scannable multi-service presentation, visual portfolio framing, and CTA consistency. Different by Design. Focused on Your Growth.",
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
    tags: ["Web Application", "Dark & Purple", "Inter & Lato", "Spotify & BookMyShow"],
    tools: ["Figma", "Inter & Lato", "Design System"],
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
    caseStudy: {
      overview:
        "The Music & Event Booking Platform is a responsive digital entertainment platform bringing music streaming and live event booking together in one unified experience. Inspired by Spotify for music discovery and BookMyShow for live event booking, the mobile-first Dark & Purple concept connects digital listening with real-world entertainment across web and mobile using Inter and Lato typography.",
      problem:
        "Music discovery and live entertainment experiences are fragmented across disconnected platforms. Users discover an artist or track on a music app but have to switch to another service to check upcoming concerts or buy tickets—creating an opportunity to connect music listening, playlist curation, and live event booking in one consistent ecosystem.",
      objectives: [
        "Combine music streaming, personalized playlists, liked songs, and saved albums with live concert and event ticket booking.",
        "Simplify music exploration across trending tracks, artists, albums, and genres in an intuitive dark entertainment interface.",
        "Keep music player controls easily accessible across navigation while streamlining event discovery and booking steps.",
        "Establish a responsive, mobile-first Dark & Purple identity led by Beam Purple (#5400D8) and Inter & Lato typography.",
      ],
      research:
        "Guided by core music streaming and event booking scenarios across music enthusiasts, concert lovers, young adults, frequent attendees, and indie followers: quick access to recommendations and recently played tracks, easy collection management, discoverable event details and venues, understandable booking steps, and persistent player controls across navigation. Note: These considerations were used as design assumptions to guide product structure rather than findings from completed user interviews or usability tests.",
      personas: [
        {
          name: "Ethan Parker (Fictional Persona)",
          age: 24,
          role: "Marketing Professional — The Music & Entertainment Explorer",
          goals: [
            "Discover new songs and artists, build mood playlists, and save favourite tracks for easy access",
            "Explore upcoming concerts and festivals and book event tickets conveniently across web and mobile",
          ],
          painPoints: [
            "Switching between separate platforms for music listening and live event ticketing",
            "Difficulty discovering relevant live performances and navigating complicated booking steps",
          ],
        },
      ],
      userJourney:
        "Music Discovery Journey: Open Platform -> Explore Music -> Search Artist or Song -> Select Track -> Play Music -> Like Song -> Add to Playlist -> Access Saved Music. Event Booking Journey: Explore Events -> Select Event -> View Details -> Select Tickets -> Review Booking -> Payment -> Confirmation. Combined Music & Event Journey: Discover Artist -> Explore Artist's Music -> View Upcoming Events -> Select Concert -> Book Tickets -> Access Booking Details.",
      journeyStages: ["01. Discover Music", "02. Curate Library", "03. Explore Events", "04. Book Tickets"],
      informationArchitecture:
        "Organized into two connected core experiences plus Profile & Settings: 1. Music Experience (Home recommendations/trending/artists, Explore Music search/genres/albums, Your Library liked songs/saved albums/playlists, and Music Player with artwork, controls & queue), 2. Events Experience (Discover Events concerts/festivals, Event Details venue/artist/ticket categories, Ticket Booking selection/summary/payment/confirmation, My Bookings), and 3. Profile & Settings.",
      iaNodes: ["Music Experience", "Persistent Player", "Events Experience", "Profile & Bookings"],
      wireframes:
        "Explored music home, search, artist/album pages, playlist & liked-song management, music player UI, event discovery, event details, ticket selection, booking summary & confirmation, expanded desktop sidebar layouts, and mobile-first bottom navigation with a compact player.",
      wireframeFrames: ["Music & Player Shell", "Playlists & Library", "Event Booking & Tickets"],
      designExploration:
        "Shaped around intentional UX rationale: separate yet seamlessly accessible Music and Events hubs, accessible music playback controls during navigation, prioritized Playlists and Liked Songs, event cards highlighting titles/artists/dates/venues, simplified mobile navigation, and a cohesive purple-and-dark visual system (intended design rationale rather than measured usability or business outcomes).",
      visualSystem: {
        colors:
          "Bold Dark & Purple entertainment system anchored by Beam Purple (#5400D8), Beam Dark Purple (#281B41), Dark Purple Background (#130D1F), Background Black (#171717), Charcoal Black (#212121), Timeline Color (#1F1F1F), Smooth White (#FFFED9), Pure White (#FFFFFF), Light Blue (#9DB2CE), and supporting accents Laser Red (#C00020), Brick (#751320), Grape (#7A0F41), and Army Green (#5E720F). Note: Light Purple also carries #FFFE D9 in the supplied palette and should be verified before finalizing design tokens.",
        typography:
          "Two-font typographic system pairing Inter (clean contemporary headings, navigation, labels, and key UI details) with Lato (readable descriptive copy, track/event metadata, and supporting information) for consistent hierarchy across devices.",
        components:
          "Persistent responsive music player bar, playlist and album artwork cards, categorized event cards, venue detail panels, ticket category & quantity selectors, booking summary, and My Bookings cards.",
        swatches: [
          { name: "Beam Purple", hex: "#5400D8" },
          { name: "Beam Dark Purple", hex: "#281B41" },
          { name: "Dark Purple BG", hex: "#130D1F" },
          { name: "Background Black", hex: "#171717" },
          { name: "Charcoal Black", hex: "#212121" },
          { name: "Light Blue", hex: "#9DB2CE" },
          { name: "Laser Red", hex: "#C00020" },
          { name: "Smooth White", hex: "#FFFED9" },
        ],
        specimenImage: "/images/projects/music-event-design-system.svg",
      },
      hiFiScreens: [
        "Personalized Music Discovery & Explore — Recommendations, trending tracks, artists, albums, and genres styled in Beam Purple and dark charcoal surfaces.",
        "Your Library & Integrated Player — Playlists, liked songs, playback controls, progress, and queue management using Inter & Lato hierarchy.",
        "Event Discovery & Details — Categorized concerts, music festivals, artist profiles, dates, venues, and ticket categories.",
        "Ticket Booking & My Bookings — Ticket & quantity selection, summary review, confirmation, and upcoming/past booking records.",
      ],
      interactionDesign:
        "Balanced persistent cross-navigation music playback controls with desktop sidebar navigation, flexible tablet grids, mobile-first bottom bars, compact players, and touch-friendly ticket selection steps.",
      finalSolution:
        "A comprehensive responsive web and mobile design concept uniting Spotify-inspired music streaming and playlist curation with BookMyShow-inspired live event discovery and ticket booking on a cohesive Beam Purple (#5400D8) dark system.",
      outcomes:
        "Delivered a complete responsive entertainment platform design concept combining music discovery, playlist management, persistent playback, live event exploration, and ticket booking—grounded in a Beam Purple & dark palette with Inter and Lato typography.",
      learnings:
        "Explored the design challenges of combining two distinct digital product experiences into one cohesive platform—strengthening craft across multi-experience information architecture, media player persistence, responsive patterns, and event booking flows. Discover your sound. Find your crowd. Experience it live.",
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
