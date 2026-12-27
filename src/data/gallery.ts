import type { GalleryCategory, GalleryItem } from "@/types";

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  "All",
  "Educational Exhibitions",
  "Consultancy Activities",
  "Workshops & Seminars",
  "Student Achievements",
  "University Visits",
] as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "gal-01",
    title: "International Education Fair & Exhibition",
    category: "Educational Exhibitions",
    description:
      "Students meeting university representatives and exploring admissions, scholarships, and study options across global destinations.",
    dateLabel: "Education Fair",
    isPlaceholder: false,
    aspect: "landscape",
    palette: "navy",
    imageSrc: "/images/gallery/education-fair.jpg",
  },
  {
    id: "gal-02",
    title: "European Study Options Counselling",
    category: "Consultancy Activities",
    description:
      "Dedicated one-on-one counselling session guiding students through European degree pathways, entry requirements, and career prospects.",
    dateLabel: "Counselling Session",
    isPlaceholder: false,
    aspect: "landscape",
    palette: "royal",
    imageSrc: "/images/gallery/european-options-counselling.jpg",
  },
  {
    id: "gal-03",
    title: "Pre-Departure Orientation Seminar",
    category: "Workshops & Seminars",
    description:
      "Comprehensive orientation covering travel essentials, accommodation tips, cultural readiness, and student support before departure.",
    dateLabel: "Orientation Seminar",
    isPlaceholder: false,
    aspect: "landscape",
    palette: "cobalt",
    imageSrc: "/images/gallery/pre-departure-seminar.jpg",
  },
  {
    id: "gal-04",
    title: "Student Departure & Family Farewell",
    category: "Student Achievements",
    description:
      "Celebrating the proud moment as students prepare to begin their international education journey with support from their families.",
    dateLabel: "Student Departure",
    isPlaceholder: false,
    aspect: "landscape",
    palette: "navy",
    imageSrc: "/images/gallery/student-departure.jpg",
  },
  {
    id: "gal-05",
    title: "Student Life in London, United Kingdom",
    category: "University Visits",
    description:
      "International students enjoying vibrant campus culture and historic landmarks in the heart of London.",
    dateLabel: "United Kingdom",
    isPlaceholder: false,
    aspect: "landscape",
    palette: "royal",
    imageSrc: "/images/gallery/london-student-life.jpg",
  },
  {
    id: "gal-06",
    title: "International University Campus Life",
    category: "University Visits",
    description:
      "Sunlit university courtyard bringing together students from around the world in a welcoming academic environment.",
    dateLabel: "Campus Life",
    isPlaceholder: false,
    aspect: "landscape",
    palette: "cobalt",
    imageSrc: "/images/gallery/university-campus-life.jpg",
  },
  {
    id: "gal-07",
    title: "Financial Planning & Living Cost Guidance",
    category: "Workshops & Seminars",
    description:
      "Practical budgeting support helping students and families plan tuition, accommodation, and monthly living expenses clearly.",
    dateLabel: "Financial Planning",
    isPlaceholder: false,
    aspect: "landscape",
    palette: "ice",
    imageSrc: "/images/gallery/financial-planning.jpg",
  },
] as const;
