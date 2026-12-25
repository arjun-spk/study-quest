export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  stage: "Research" | "Documents" | "Budget" | "Consultation";
}

export interface ResourceGuideCard {
  id: string;
  title: string;
  category: string;
  summary: string;
  href: string;
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PRE_CONSULTATION_CHECKLIST: readonly ChecklistItem[] = [
  {
    id: "chk-1",
    stage: "Research",
    title: "Shortlist 1–2 Preferred Destinations",
    detail:
      "Compare Australia, New Zealand, the UK, the USA, and Europe (Germany, France, Finland, Ireland).",
  },
  {
    id: "chk-2",
    stage: "Research",
    title: "Note Your Preferred Field & Level of Study",
    detail:
      "Write down whether you are exploring undergraduate, postgraduate, or diploma/pathway options.",
  },
  {
    id: "chk-3",
    stage: "Documents",
    title: "Organize Academic Transcripts & Certificates",
    detail:
      "Keep copies of your latest school or university results handy for an informed discussion.",
  },
  {
    id: "chk-4",
    stage: "Documents",
    title: "Record Any English Proficiency Scores",
    detail:
      "If you have already taken a language test, note your score and test date before meeting a counsellor.",
  },
  {
    id: "chk-5",
    stage: "Budget",
    title: "Think Through Accommodation & Transport Style",
    detail:
      "Decide whether you prefer City Centre or Outside City Centre housing and public vs. mixed transport.",
  },
  {
    id: "chk-6",
    stage: "Budget",
    title: "Discuss Family Budget Expectations in NPR",
    detail:
      "Use Study Quest's Student Living Cost Estimator to review realistic monthly and annual expenses.",
  },
  {
    id: "chk-7",
    stage: "Consultation",
    title: "Prepare Your Questions for the Team",
    detail:
      "List any questions about destination cities, living expenses, or timelines so your session is productive.",
  },
  {
    id: "chk-8",
    stage: "Consultation",
    title: "Choose a Preferred Date & Time to Enquire",
    detail:
      "Submit your consultation request online or visit our Chitwan, Bharatpur-1, Sahid Chowk office.",
  },
] as const;

export const RESOURCE_GUIDES: readonly ResourceGuideCard[] = [
  {
    id: "guide-destinations",
    title: "Comparing 5 Global Study Destinations",
    category: "Destination Planning",
    summary:
      "Review Australia, New Zealand, the UK, the USA, and Europe side by side including featured cities and currencies.",
    href: "/destinations",
    ctaLabel: "Open Comparison",
  },
  {
    id: "guide-europe",
    title: "Understanding Europe's Country → City Model",
    category: "Regional Guide",
    summary:
      "Explore Germany, France, Finland, and Ireland with dedicated city options under the European region.",
    href: "/destinations/europe",
    ctaLabel: "Explore Europe",
  },
  {
    id: "guide-estimator",
    title: "Living Cost Categories Explained",
    category: "Budgeting",
    summary:
      "See how accommodation, food, transportation, utilities, internet/mobile, and personal costs combine into annual totals.",
    href: "/cost-estimator",
    ctaLabel: "View Cost Estimator",
  },
  {
    id: "guide-services",
    title: "What to Expect During Your Consultation",
    category: "Consultation Prep",
    summary:
      "Learn how Study Quest guides prospective students through research, budgeting, and next-step planning.",
    href: "/services",
    ctaLabel: "View Services",
  },
] as const;

export const STUDENT_FAQS: readonly FaqItem[] = [
  {
    id: "faq-1",
    question: "Does submitting an appointment enquiry automatically confirm my booking?",
    answer:
      "No. Submitting an online enquiry sends your contact details and preferred consultation time to the Study Quest team so staff can follow up and confirm availability directly.",
  },
  {
    id: "faq-2",
    question: "Which study destinations does Study Quest currently cover?",
    answer:
      "We cover five primary destinations: Australia (AUD), New Zealand (NZD), the United Kingdom (GBP), the United States (USD), and Europe as a regional destination covering Germany, France, Finland, and Ireland (EUR).",
  },
  {
    id: "faq-3",
    question: "Are the figures in the Student Living Cost Estimator guaranteed exact costs?",
    answer:
      "No. Living cost figures are estimates meant for planning and comparison. Actual expenses vary based on personal lifestyle, housing choice, city location, and exchange-rate movements.",
  },
  {
    id: "faq-4",
    question: "How does currency conversion to Nepalese Rupees (NPR) work?",
    answer:
      "The Student Living Cost Estimator fetches current exchange rates from an external service and displays both local currency and NPR side by side. If the external service is unavailable, it gracefully falls back to the last stored rate with a clear last-updated notice.",
  },
  {
    id: "faq-5",
    question: "Where is Study Quest located and how can I reach you?",
    answer:
      "Our office is located at Chitwan, Bharatpur-1, Sahid Chowk. You can reach us by phone at 056-590772, 9855013794, or 9855014531, or email info@studyquest.com.np.",
  },
  {
    id: "faq-6",
    question: "Do I need to create a student account or pay online on this website?",
    answer:
      "No. The Study Quest website does not require student registration, login, or online payments. All destination guides, resources, and the upcoming living cost estimator are publicly accessible.",
  },
] as const;
