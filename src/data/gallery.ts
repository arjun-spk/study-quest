import type { GalleryCategory, GalleryItem } from "@/types";

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  "All",
  "Events",
  "Student Achievements",
  "University Visits",
  "Consultancy Activities",
  "Workshops & Seminars",
  "Office",
  "Educational Exhibitions",
] as const;

/**
 * Structured Gallery Data (Change Request 02)
 * Designed for seamless migration to the optional Admin Edition database later.
 *
 * IMPORTANT: All entries below are explicitly marked `isPlaceholder: true` until
 * Study Quest Management provides verified official photographs.
 */
export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "gal-01",
    title: "Annual International Education Fair",
    category: "Educational Exhibitions",
    description:
      "Placeholder frame reserved for Study Quest education exhibition photography featuring university booths and student counselling desks.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "landscape",
    palette: "navy",
  },
  {
    id: "gal-02",
    title: "One-on-One Academic Counselling",
    category: "Consultancy Activities",
    description:
      "Placeholder frame reserved for verified photographs of student guidance sessions inside the Study Quest office.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "square",
    palette: "royal",
  },
  {
    id: "gal-03",
    title: "University Representative Visit — UK",
    category: "University Visits",
    description:
      "Placeholder frame reserved for visiting partner university delegation sessions and student Q&A briefings.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "landscape",
    palette: "cobalt",
  },
  {
    id: "gal-04",
    title: "Pre-Departure Orientation Seminar",
    category: "Workshops & Seminars",
    description:
      "Placeholder frame reserved for student preparation workshops covering accommodation, travel, and cultural readiness.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "portrait",
    palette: "royal",
  },
  {
    id: "gal-05",
    title: "Study Quest Reception & Consultation Space",
    category: "Office",
    description:
      "Placeholder frame reserved for official Study Quest office interior, waiting lounge, and counselling rooms.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "landscape",
    palette: "ice",
  },
  {
    id: "gal-06",
    title: "Student Milestone & Departure Moments",
    category: "Student Achievements",
    description:
      "Placeholder frame reserved for approved student achievement highlights and graduation stories shared with consent.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "square",
    palette: "navy",
  },
  {
    id: "gal-07",
    title: "European Study Options Briefing",
    category: "Events",
    description:
      "Placeholder frame reserved for Study Quest information events highlighting Germany, France, Finland, and Ireland.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "landscape",
    palette: "cobalt",
  },
  {
    id: "gal-08",
    title: "Financial Planning & Living Cost Workshop",
    category: "Workshops & Seminars",
    description:
      "Placeholder frame reserved for seminars helping prospective students understand monthly budgeting and NPR conversion.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "square",
    palette: "ice",
  },
  {
    id: "gal-09",
    title: "Australian Institution Campus Showcase",
    category: "University Visits",
    description:
      "Placeholder frame reserved for campus showcase sessions and program briefing visits with institutional representatives.",
    dateLabel: "Placeholder · Official photo pending",
    isPlaceholder: true,
    aspect: "portrait",
    palette: "navy",
  },
] as const;
