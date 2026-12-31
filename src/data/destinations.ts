import type { CurrencyCode, DestinationSlug } from "@/types";

export interface CityGuideCard {
  name: string;
  country?: string;
  currency: CurrencyCode;
  note: string;
}

export type CrestMotif =
  | "shield"
  | "laurel"
  | "pillars"
  | "crown"
  | "compass"
  | "star";

export interface UniversityProfile {
  id: string;
  name: string;
  shortCode: string;
  city: string;
  country?: string;
  founded: string;
  focus: string;
  campus?: string;
  category?: "Affordable" | "Popular" | "College" | "Institute" | "Pathway" | "Language + Degree" | "National";
  primaryColor: string;
  accentColor: string;
  motif: CrestMotif;
}

export interface EuropeanCountryGuide {
  name: string;
  currency: CurrencyCode;
  cities: readonly string[];
  studyFocus: string;
  summary: string;
}

export interface DestinationGuide {
  slug: DestinationSlug;
  code: "AU" | "NZ" | "GB" | "US" | "KR" | "EU";
  name: string;
  regionLabel: string;
  currencyLabel: string;
  imagePath: string;
  imageAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  overview: string;
  notice?: string;
  quickFacts: readonly {
    label: string;
    value: string;
  }[];
  studyHighlights: readonly {
    title: string;
    detail: string;
  }[];
  guidanceNotes: readonly string[];
  cities: readonly CityGuideCard[];
  europeCountries?: readonly EuropeanCountryGuide[];
}

/**
 * Structured editorial destination guide content for Phase 3.
 * Avoids fabricated statistics, tuition fees, or living-cost dollar amounts
 * (verified living-cost baselines belong to Phase 4).
 */
export const DESTINATION_GUIDES: Record<DestinationSlug, DestinationGuide> = {
  australia: {
    slug: "australia",
    code: "AU",
    name: "Australia",
    regionLabel: "Australia",
    currencyLabel: "AUD (Australian Dollar)",
    imagePath: "/images/Aus.jpeg",
    imageAlt: "Australia study destination skyline",
    heroTitle: "Study in Australia",
    heroSubtitle:
      "Globally recognized institutions, practical career-focused programs, and welcoming coastal student cities across Australia.",
    overview:
      "Australia remains one of the most popular destinations for students from Nepal seeking internationally respected degrees, multicultural campuses, and practical learning environments. Prospective students can compare major student hubs before narrowing down their preferred city and living budget.",
    quickFacts: [
      { label: "Common Intakes", value: "February & July (plus select November)" },
      { label: "Qualification Levels", value: "Vocational, Bachelor's, Master's & Research" },
      { label: "Instruction Language", value: "English" },
      { label: "Estimator Currency", value: "Australian Dollar (AUD â†’ NPR)" },
    ],
    studyHighlights: [
      {
        title: "Diverse Academic Pathways",
        detail:
          "Offers vocational, undergraduate, postgraduate, and research-oriented programs across broad fields of study.",
      },
      {
        title: "Multicultural Student Cities",
        detail:
          "Established international student communities and strong campus support services across major capitals.",
      },
      {
        title: "City-Level Budget Planning",
        detail:
          "Living expenses vary noticeably between inner-city areas and outer suburbs â€” compare options in our Student Living Cost Estimator.",
      },
      {
        title: "Connected Transport Networks",
        detail:
          "Reliable public rail, bus, and light-rail networks make student commuting straightforward in major cities.",
      },
    ],
    guidanceNotes: [
      "Compare living preferences between larger metros (Sydney, Melbourne) and mid-sized capitals (Brisbane, Perth).",
      "Review accommodation location options â€” City Centre vs. Outside City Centre â€” before budgeting monthly costs.",
      "Prepare academic transcripts, English proficiency records, and your preferred intake timeline before consultation.",
      "Compare monthly and annual estimates in AUD and NPR using the Student Living Cost Estimator.",
    ],
    cities: [
      {
        name: "Sydney",
        currency: "AUD",
        note: "Major economic and education hub with iconic harbour campuses and extensive public transit.",
      },
      {
        name: "Melbourne",
        currency: "AUD",
        note: "Cultural and academic capital widely known for student life, arts, and research institutions.",
      },
      {
        name: "Brisbane",
        currency: "AUD",
        note: "Warm subtropical climate with growing university campuses and accessible student neighbourhoods.",
      },
      {
        name: "Perth",
        currency: "AUD",
        note: "Relaxed coastal city offering modern campuses and strong links to regional industries.",
      },
    ],
  },

  "new-zealand": {
    slug: "new-zealand",
    code: "NZ",
    name: "New Zealand",
    regionLabel: "New Zealand",
    currencyLabel: "NZD (New Zealand Dollar)",
    imagePath: "/images/NZ.jpeg",
    imageAlt: "New Zealand study destination scenery",
    heroTitle: "Study in New Zealand",
    heroSubtitle:
      "Supportive learning environments, globally respected qualifications, and balanced student living in New Zealand.",
    overview:
      "New Zealand appeals to students looking for smaller class sizes, strong academic support, and a calm, welcoming lifestyle. Whether you prefer a lively harbour city or a dedicated university town, comparing cities early helps match your goals with your living budget.",
    quickFacts: [
      { label: "Common Intakes", value: "February & July" },
      { label: "Qualification Levels", value: "Diplomas, Bachelor's, Master's & PhD" },
      { label: "Instruction Language", value: "English" },
      { label: "Estimator Currency", value: "New Zealand Dollar (NZD â†’ NPR)" },
    ],
    studyHighlights: [
      {
        title: "Supportive Campus Culture",
        detail:
          "Known for approachable faculty, student well-being initiatives, and collaborative classroom environments.",
      },
      {
        title: "Quality-Focused Institutions",
        detail:
          "Universities and institutes emphasize applied research, innovation, and internationally recognized standards.",
      },
      {
        title: "Balanced Student Lifestyle",
        detail:
          "Accessible green spaces, coastal scenery, and compact city layouts support everyday student life.",
      },
      {
        title: "Clear Regional Choices",
        detail:
          "Students can weigh larger urban opportunities in Auckland against quieter student hubs like Dunedin or Christchurch.",
      },
    ],
    guidanceNotes: [
      "Evaluate city size and climate preferences across both the North Island and South Island.",
      "Consider public transit versus walking/cycling when planning monthly student transportation.",
      "Keep all academic and language test documents organized before booking a consultation.",
      "Compare monthly and annual NZD and NPR estimates using the Student Living Cost Estimator.",
    ],
    cities: [
      {
        name: "Auckland",
        currency: "NZD",
        note: "New Zealand's largest metropolitan center with diverse communities and major campuses.",
      },
      {
        name: "Wellington",
        currency: "NZD",
        note: "Compact, creative capital city with walkable streets and strong public sector ties.",
      },
      {
        name: "Christchurch",
        currency: "NZD",
        note: "Growing South Island hub combining modern urban renewal with engineering and science programs.",
      },
      {
        name: "Dunedin",
        currency: "NZD",
        note: "Classic university city with a high student population and close-knit campus atmosphere.",
      },
    ],
  },

  "united-kingdom": {
    slug: "united-kingdom",
    code: "GB",
    name: "United Kingdom",
    regionLabel: "United Kingdom",
    currencyLabel: "GBP (British Pound)",
    imagePath: "/images/UK.jpeg",
    imageAlt: "United Kingdom study destination landmark",
    heroTitle: "Study in the United Kingdom",
    heroSubtitle:
      "Historic universities, focused degree structures, and globally connected student cities across the UK.",
    overview:
      "The United Kingdom is home to centuries-old academic traditions alongside modern, industry-aligned programs. Focused course durations and strong international recognition make UK cities a compelling option for students planning both undergraduate and postgraduate studies.",
    quickFacts: [
      { label: "Common Intakes", value: "September (Primary) & January" },
      { label: "Degree Structure", value: "Focused 3-yr Bachelor's Â· 1-yr Master's (typical)" },
      { label: "Instruction Language", value: "English" },
      { label: "Estimator Currency", value: "British Pound (GBP â†’ NPR)" },
    ],
    studyHighlights: [
      {
        title: "Focused Degree Structures",
        detail:
          "Many undergraduate and postgraduate pathways are structured efficiently to move students into careers sooner.",
      },
      {
        title: "Global Academic Heritage",
        detail:
          "Internationally recognized institutions across England, Scotland, Wales, and Northern Ireland.",
      },
      {
        title: "Distinct Regional Economies",
        detail:
          "Monthly living costs differ substantially between London and northern student cities such as Manchester or Birmingham.",
      },
      {
        title: "Extensive Rail & City Transit",
        detail:
          "Well-connected bus, rail, and underground networks support everyday travel across major hubs.",
      },
    ],
    guidanceNotes: [
      "Compare living inside London versus regional cities like Manchester, Birmingham, or Edinburgh.",
      "Clarify your preferred subject focus and degree level ahead of your consultation enquiry.",
      "Check both City Centre and Outside City Centre accommodation assumptions when budgeting.",
      "Compare monthly and annual GBP and NPR living-cost breakdowns in the Student Living Cost Estimator.",
    ],
    cities: [
      {
        name: "London",
        currency: "GBP",
        note: "Global financial and cultural capital featuring world-renowned universities and diverse districts.",
      },
      {
        name: "Manchester",
        currency: "GBP",
        note: "Energetic northern student city popular for technology, media, business, and sports heritage.",
      },
      {
        name: "Birmingham",
        currency: "GBP",
        note: "Central UK hub with major universities, strong rail links, and growing commercial sectors.",
      },
      {
        name: "Edinburgh",
        currency: "GBP",
        note: "Historic Scottish capital known for academic prestige, research strength, and walkable charm.",
      },
    ],
  },

  "united-states": {
    slug: "united-states",
    code: "US",
    name: "United States",
    regionLabel: "United States",
    currencyLabel: "USD (US Dollar)",
    imagePath: "/images/US.jpeg",
    imageAlt: "United States study destination cityscape",
    heroTitle: "Study in the United States",
    heroSubtitle:
      "Research innovation, flexible degree systems, and dynamic campus environments across major American cities.",
    overview:
      "The United States offers one of the widest selections of higher education institutions in the world, from major research universities to specialized colleges. Academic flexibility allows students to explore interdisciplinary courses while preparing for global career paths.",
    quickFacts: [
      { label: "Common Intakes", value: "Fall (August/September) & Spring (January)" },
      { label: "Degree Structure", value: "Flexible 4-yr Bachelor's Â· 2-yr Master's (typical)" },
      { label: "Instruction Language", value: "English" },
      { label: "Estimator Currency", value: "US Dollar (USD â†’ NPR)" },
    ],
    studyHighlights: [
      {
        title: "Flexible Academic Systems",
        detail:
          "Broad options to combine majors, minors, and electives tailored to evolving academic interests.",
      },
      {
        title: "Leading Research Ecosystems",
        detail:
          "Access to modern laboratories, innovation hubs, and industry-linked project environments.",
      },
      {
        title: "Diverse City Profiles",
        detail:
          "Compare dense East Coast metros with emerging tech and student hubs across the Midwest and South.",
      },
      {
        title: "Campus Life & Networks",
        detail:
          "Active student organizations, libraries, and alumni communities supporting academic growth.",
      },
    ],
    guidanceNotes: [
      "Understand how housing, utilities, and transportation needs vary significantly by US city.",
      "Review intake timelines early â€” major US intakes often require advance preparation.",
      "Bring your academic history and program preferences to discuss suitable options with Study Quest.",
      "Compare monthly and annual USD and NPR estimates using the Student Living Cost Estimator.",
    ],
    cities: [
      {
        name: "New York",
        currency: "USD",
        note: "Global center for finance, media, design, and international business with unmatched city energy.",
      },
      {
        name: "Boston",
        currency: "USD",
        note: "Historic academic powerhouse surrounded by leading universities, research, and healthcare hubs.",
      },
      {
        name: "Chicago",
        currency: "USD",
        note: "Major Midwest metropolis with strong architecture, business, and public transit connections.",
      },
      {
        name: "Austin",
        currency: "USD",
        note: "Fast-growing technology and creative city known for its welcoming student atmosphere.",
      },
    ],
  },

  "south-korea": {
    slug: "south-korea",
    code: "KR",
    name: "South Korea",
    regionLabel: "South Korea",
    currencyLabel: "KRW (South Korean Won)",
    imagePath: "/images/KR.jpeg",
    imageAlt: "Seoul South Korea skyline and N Seoul Tower",
    heroTitle: "Study in South Korea",
    heroSubtitle:
      "Affordable D-4 language & D-2 degree pathways across Seoul, Busan, Incheon, and Daegu â€” with active scholarships and global career opportunities.",
    notice: "Registration Opens January 8",
    overview:
      "South Korea has become one of the fastest-growing destinations for Nepali students thanks to globally respected STEM & business degrees, structured Korean language institutes (D-4 visa), regular bachelor's and master's tracks (D-2 visa), and generous merit scholarships including the Global Korea Scholarship (GKS).",
    quickFacts: [
      { label: "Registration Notice", value: "Opens January 8 (Next Intake)" },
      { label: "Visa Pathways", value: "D-4 (Language) & D-2 (Degree)" },
      { label: "Common Intakes", value: "March & September (+ quarterly D-4)" },
      { label: "Estimator Currency", value: "South Korean Won (KRW â†’ NPR)" },
    ],
    studyHighlights: [
      {
        title: "D-4 Language & D-2 Degree Tracks",
        detail:
          "Start directly in an English- or Korean-taught degree (D-2) or build fluency first at a university-affiliated language institute (D-4).",
      },
      {
        title: "Scholarships & GKS Pathways",
        detail:
          "Many universities offer 30%â€“100% tuition waivers based on GPA, IELTS, or TOPIK levels alongside the fully funded GKS program.",
      },
      {
        title: "Seoul & Regional City Choices",
        detail:
          "Compare bustling Seoul campuses with lower-cost, welcoming port and regional hubs like Busan, Incheon, and Daegu.",
      },
      {
        title: "Part-Time Work Rights",
        detail:
          "Eligible D-2 degree students can work part-time during semesters and full-time during official vacations subject to immigration approval.",
      },
    ],
    guidanceNotes: [
      "Notice: Registration for our upcoming South Korea intake opens on January 8 â€” prepare transcripts and passport early.",
      "Compare D-4 language pathway timelines versus direct D-2 degree admission requirements (IELTS or TOPIK Level 3+).",
      "Prepare standard financial documentation and bank balance certificates required by Korean universities and the Embassy.",
      "Compare monthly and annual living costs in Seoul, Busan, Incheon, and Daegu using KRW â†’ NPR in the Cost Estimator.",
    ],
    cities: [
      {
        name: "Seoul",
        currency: "KRW",
        note: "Capital metropolis hosting major private universities, language institutes, and strong part-time job access.",
      },
      {
        name: "Busan",
        currency: "KRW",
        note: "Coastal second-largest city with lower living costs, strong engineering/marine programs, and regional perks.",
      },
      {
        name: "Incheon",
        currency: "KRW",
        note: "International airport hub bordering Seoul with modern campuses and growing global business zones.",
      },
      {
        name: "Daegu",
        currency: "KRW",
        note: "Affordable southern student city with welcoming campuses and lower accommodation expenses.",
      },
    ],
  },

  europe: {
    slug: "europe",
    code: "EU",
    name: "Europe",
    regionLabel: "European Region",
    currencyLabel: "EUR (Country-level currency support)",
    imagePath: "/images/EU.jpeg",
    imageAlt: "European study destinations architecture",
    heroTitle: "Study in Europe",
    heroSubtitle:
      "A regional study destination spanning Germany, France, Finland, and Ireland â€” with country-by-country city planning.",
    overview:
      "Europe is treated as a regional destination on Study Quest so students can compare multiple countries side by side before selecting a city. Our initial European lineup covers four distinct countries â€” Germany, France, Finland, and Ireland â€” each supporting its own currency configuration and city choices in the upcoming Cost Estimator.",
    quickFacts: [
      { label: "Common Intakes", value: "September/October (Autumn) & Winter/Spring" },
      { label: "Regional Coverage", value: "Germany, France, Finland & Ireland" },
      { label: "Instruction Language", value: "English-taught programs & local languages" },
      { label: "Estimator Currency", value: "Country-level EUR â†’ NPR" },
    ],
    studyHighlights: [
      {
        title: "Four Initial Countries",
        detail:
          "Explore Germany, France, Finland, and Ireland with structured country-then-city planning.",
      },
      {
        title: "Country-Level Currency Logic",
        detail:
          "Each European country stores its own currency code (EUR for the four initial countries) rather than assuming one universal rule.",
      },
      {
        title: "English-Taught Options",
        detail:
          "Growing availability of international programs alongside opportunities to experience local European languages.",
      },
      {
        title: "Interconnected Travel & Culture",
        detail:
          "Efficient rail networks and diverse cultural traditions make regional student life uniquely enriching.",
      },
    ],
    guidanceNotes: [
      "First select your preferred European country, then compare specific cities inside that country.",
      "Review local language considerations, climate, and student housing structures for each country.",
      "Bring your academic background to your consultation so our team can help narrow down the right country.",
      "Compare Country â†’ City EUR and NPR calculations in the Student Living Cost Estimator.",
    ],
    cities: [
      { name: "Berlin", country: "Germany", currency: "EUR", note: "Vibrant creative and tech capital with international student appeal." },
      { name: "Munich", country: "Germany", currency: "EUR", note: "Major engineering, research, and innovation center in southern Germany." },
      { name: "Paris", country: "France", currency: "EUR", note: "World-renowned center for arts, business, fashion, and higher education." },
      { name: "Lyon", country: "France", currency: "EUR", note: "Student-friendly city with rich culture and strong academic institutions." },
      { name: "Helsinki", country: "Finland", currency: "EUR", note: "Modern Nordic capital known for design, sustainability, and education quality." },
      { name: "Tampere", country: "Finland", currency: "EUR", note: "Popular student city focused on technology, engineering, and balanced living." },
      { name: "Dublin", country: "Ireland", currency: "EUR", note: "English-speaking European hub with strong global technology and pharma presence." },
      { name: "Cork", country: "Ireland", currency: "EUR", note: "Welcoming coastal university city offering a smaller-scale Irish student experience." },
    ],
    europeCountries: [
      {
        name: "Germany",
        currency: "EUR",
        cities: ["Berlin", "Munich"],
        studyFocus: "Engineering, technology, sciences & applied research",
        summary:
          "Known for strong technical education, industrial connections, and vibrant multicultural student cities.",
      },
      {
        name: "France",
        currency: "EUR",
        cities: ["Paris", "Lyon"],
        studyFocus: "Business, arts, hospitality, fashion & engineering",
        summary:
          "Combines historic academic excellence with globally influential cultural and commercial centers.",
      },
      {
        name: "Finland",
        currency: "EUR",
        cities: ["Helsinki", "Tampere"],
        studyFocus: "Education innovation, IT, design & sustainability",
        summary:
          "Widely respected for student-centered teaching, modern infrastructure, and high quality of life.",
      },
      {
        name: "Ireland",
        currency: "EUR",
        cities: ["Dublin", "Cork"],
        studyFocus: "Software, finance, pharmaceuticals & humanities",
        summary:
          "An English-speaking European destination with strong links to international employers.",
      },
    ],
  },
};

export const DESTINATION_GUIDE_LIST: readonly DestinationGuide[] = [
  DESTINATION_GUIDES.australia,
  DESTINATION_GUIDES["new-zealand"],
  DESTINATION_GUIDES["united-kingdom"],
  DESTINATION_GUIDES["united-states"],
  DESTINATION_GUIDES["south-korea"],
  DESTINATION_GUIDES.europe,
 ] as const;

export { DESTINATION_UNIVERSITIES } from "@/data/universities";
