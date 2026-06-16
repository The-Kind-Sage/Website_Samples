import austImg from "@/assets/dest-australia.jpg";
import usaImg from "@/assets/dest-usa.jpg";
import ukImg from "@/assets/dest-uk.jpg";
import canImg from "@/assets/dest-canada.jpg";
import jpImg from "@/assets/dest-japan.jpg";
import deImg from "@/assets/dest-germany.jpg";

export const BRAND = {
  name: "EduThru",
  tagline: "Your Gateway to Global Education",
  phone: "+977-1-555-0199",
  email: "hello@eduthru.com.np",
  address: "Putalisadak, Kathmandu 44600, Nepal",
  hours: "Sun–Fri · 9:00 AM – 6:00 PM NPT",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Destinations", href: "/destinations" },
  { label: "Test Prep", href: "/test-preparation" },
  { label: "Stories", href: "/success-stories" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  { title: "Study Abroad Counseling", desc: "Personalised guidance to map your academic goals to the right country and program.", icon: "compass" },
  { title: "Visa Application & Processing", desc: "End-to-end visa assistance with a 98% approval rate across our destinations.", icon: "stamp" },
  { title: "Test Preparation", desc: "IELTS · PTE · TOEFL · GRE · SAT. Small batches, real materials, measurable score gains.", icon: "book" },
  { title: "Scholarship Guidance", desc: "We unlock merit, need-based and university scholarships worth millions every year.", icon: "trophy" },
  { title: "University Placement", desc: "Direct partnerships with 500+ universities across 25+ countries.", icon: "graduation" },
  { title: "SOP & Documents", desc: "Crafted statements, LORs and application essays that admissions officers actually read.", icon: "edit" },
  { title: "Pre-Departure Orientation", desc: "Everything you need to land confidently — from forex to first-week checklists.", icon: "plane" },
  { title: "Post-Arrival Support", desc: "On-ground partners in every destination so you are never alone abroad.", icon: "shield" },
] as const;

export const DESTINATIONS = [
  { name: "Australia", img: austImg, universities: "150+ Universities", cost: "AUD 25–45k / yr", tag: "Most popular" },
  { name: "United States", img: usaImg, universities: "200+ Universities", cost: "USD 30–60k / yr", tag: "Top ranked" },
  { name: "United Kingdom", img: ukImg, universities: "120+ Universities", cost: "GBP 18–35k / yr", tag: "1-yr Masters" },
  { name: "Canada", img: canImg, universities: "90+ Universities", cost: "CAD 22–40k / yr", tag: "PR friendly" },
  { name: "Japan", img: jpImg, universities: "60+ Universities", cost: "JPY 600k–1.5M / yr", tag: "Scholarships" },
  { name: "Germany", img: deImg, universities: "80+ Universities", cost: "Tuition-free options", tag: "Tuition-free" },
] as const;

export const STATS = [
  { value: 15000, suffix: "+", label: "Students placed globally" },
  { value: 500, suffix: "+", label: "Partner universities" },
  { value: 98, suffix: "%", label: "Visa success rate" },
  { value: 25, suffix: "+", label: "Destination countries" },
] as const;

export const PROCESS = [
  { n: "01", title: "Free Counseling Session", desc: "A 45-minute call with a licensed counselor to map your profile, goals, and budget.", when: "Week 1" },
  { n: "02", title: "Country & University Shortlist", desc: "Data-backed shortlist of 6–10 best-fit programs aligned to your scores and ambitions.", when: "Week 1–2" },
  { n: "03", title: "Test Prep & Score Achievement", desc: "Intensive coaching for IELTS / PTE / GRE with weekly mock tests and tutor reviews.", when: "Week 3–10" },
  { n: "04", title: "Applications & Documents", desc: "We craft and file your SOPs, LORs and applications — error-free, on time, every time.", when: "Week 8–14" },
  { n: "05", title: "Visa Application & Interview", desc: "Document audit, mock interviews and embassy submission with our visa specialists.", when: "Week 14–18" },
  { n: "06", title: "Pre-Departure & Beyond", desc: "Forex, accommodation, airport pickup and lifelong alumni community across 25 countries.", when: "Week 18+" },
] as const;

export const TESTIMONIALS = [
  { name: "Rohan Adhikari", to: "University of Melbourne, AU", quote: "EduThru turned my chaotic application timeline into a calm, weekly checklist. I got an AUD 12,000 scholarship I didn't even know existed.", year: "Fall 2024" },
  { name: "Bibek Karki", to: "University of Toronto, CA", quote: "From IELTS prep to visa interview, every step was rehearsed. The 98% visa rate is not marketing — it's their process.", year: "Winter 2024" },
  { name: "Sushmita Rai", to: "TU Munich, DE", quote: "I never thought tuition-free Germany was an option for me. The counselors found the program, fixed my SOP, and I'm here.", year: "Summer 2024" },
  { name: "Anisha Shrestha", to: "NYU Stern, US", quote: "The SOP team made my essays sound like the best version of myself. Three Ivy-tier interviews, two offers.", year: "Fall 2024" },
] as const;

export const PARTNERS = [
  "Melbourne", "Toronto", "NYU", "Imperial", "TU Munich",
  "UBC", "Manchester", "Sydney", "Auckland", "McGill",
  "ANU", "Leeds", "Monash", "Kyoto", "Heidelberg",
] as const;

export const BLOG = [
  { tag: "Visa Guide", title: "Australia Student Visa 2025: A Step-by-Step Walkthrough", excerpt: "Every form, every fee, every interview question — demystified for Nepali applicants.", read: "8 min", date: "Jun 02, 2026" },
  { tag: "IELTS", title: "Band 8 in 6 Weeks: The Study Plan That Actually Works", excerpt: "How our top scorers structure speaking, listening, reading and writing practice.", read: "6 min", date: "May 28, 2026" },
  { tag: "Scholarships", title: "12 Fully-Funded Scholarships Open Right Now for Nepali Students", excerpt: "We curated and verified — deadlines, eligibility, and how to apply.", read: "5 min", date: "May 14, 2026" },
  { tag: "Country Guide", title: "Cost of Living in Canada: A Real Student Budget for 2026", excerpt: "Rent, groceries, transit, fun money — what students actually spend in Toronto and Waterloo.", read: "7 min", date: "May 05, 2026" },
] as const;
