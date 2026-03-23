import {
  Award,
  Briefcase,
  Building,
  FileText,
  Globe,
  Handshake,
  Search,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "@/components/icons";
import type { ReactElement } from "react";

export type Service = { icon: ReactElement; title: string; desc: string };
export type Feature = { icon: ReactElement; title: string; desc: string };
export type Industry = { icon: ReactElement; name: string; count: string };
export type Step = { n: string; title: string; desc: string };
export type Testimonial = { init: string; name: string; pos: string; text: string };
export type Job = { title: string; city: string; urgent: boolean };

export const services: Service[] = [
  { icon: <Target />, title: "Permanent Placements", desc: "We identify and place the right talent for long-term roles, ensuring cultural fit and professional excellence." },
  { icon: <Zap />, title: "Urgent Hiring", desc: "Critical vacancy? We fill positions within 24-72 hours without compromising quality or due diligence." },
  { icon: <Building />, title: "Corporate Staffing", desc: "Tailored bulk hiring drives, campus recruitment, and leadership hiring for Punjab's growing businesses." },
  { icon: <Search />, title: "Executive Search", desc: "Confidential, high-calibre talent acquisition for managerial, director, and C-suite roles across Punjab." },
  { icon: <FileText />, title: "Resume Screening", desc: "Rigorous candidate evaluation using structured interviews, skill tests, and reference checks." },
  { icon: <Globe />, title: "Pan-Punjab Network", desc: "Active operations in Fazilka, Ludhiana, Amritsar, Jalandhar, Patiala, and Chandigarh - statewide." },
];

export const features: Feature[] = [
  { icon: <Award />, title: "Award-Winning Agency", desc: "Recognized as Punjab's Top HR Consultancy by the Employers Federation of India, 2023." },
  { icon: <Handshake />, title: "800+ Partner Companies", desc: "Trusted by firms across textiles, IT, healthcare, logistics, and banking throughout Punjab." },
  { icon: <Zap />, title: "48-Hour Profile Guarantee", desc: "Shortlisted profiles delivered within 48 hours of every confirmed job requirement." },
  { icon: <Globe />, title: "15+ Cities Covered", desc: "Active placement network across all major cities of Punjab and Chandigarh UT." },
];

export const industries: Industry[] = [
  { icon: <Building />, name: "Manufacturing", count: "150+ Active Jobs" },
  { icon: <TrendingUp />, name: "IT & Technology", count: "80+ Active Jobs" },
  { icon: <Briefcase />, name: "Banking & Finance", count: "60+ Active Jobs" },
  { icon: <Users />, name: "Healthcare", count: "45+ Active Jobs" },
  { icon: <FileText />, name: "Education", count: "55+ Active Jobs" },
  { icon: <Target />, name: "Retail & FMCG", count: "90+ Active Jobs" },
  { icon: <Globe />, name: "Logistics & Supply", count: "70+ Active Jobs" },
  { icon: <Building />, name: "Real Estate", count: "35+ Active Jobs" },
];

export const steps: Step[] = [
  { n: "01", title: "Register & Submit", desc: "Candidates register free and upload a resume. Employers submit vacancies with detailed role requirements." },
  { n: "02", title: "HR Evaluation", desc: "Our senior HR team screens, evaluates, and shortlists profiles based on skills, experience, and alignment." },
  { n: "03", title: "Interview Scheduling", desc: "We coordinate structured interviews between employers and qualified shortlisted candidates." },
  { n: "04", title: "Placement & Onboarding", desc: "Offer negotiation, documentation, and onboarding assistance ensure a smooth, stress-free joining." },
];

export const testimonials: Testimonial[] = [
  { init: "RS", name: "Rajinder Singh", pos: "HR Manager - Ludhiana Textiles", text: "JobPortal Punjab placed 12 skilled workers within 3 days. Their speed and professionalism is unmatched in the region." },
  { init: "PS", name: "Priya Sharma", pos: "Software Engineer - Chandigarh", text: "Placed at a leading IT firm within one week. The personalized HR attention truly made the difference in my career." },
  { init: "GK", name: "Gurpreet Kaur", pos: "Director - Kaur Enterprises", text: "Two years of consistent, fast hiring. They genuinely understand the Punjab business environment like no one else." },
  { init: "AM", name: "Amit Mehta", pos: "Operations Head - Jalandhar", text: "Exceptional experience from screening to placement. Every candidate they sent was perfectly matched to our culture." },
  { init: "NK", name: "Navjot Kaur", pos: "Placed Candidate - Amritsar", text: "Got my dream job in 5 days. The team was supportive, responsive, and truly cared about my success." },
  { init: "RV", name: "Rohit Verma", pos: "Founder - Punjab Retail Chain", text: "Scaled from 20 to 80 employees this year. JobPortal Punjab made every single hire seamless and reliable." },
];

export const latestJobs: Job[] = [
  { title: "Sales Manager", city: "Ludhiana", urgent: false },
  { title: "Data Analyst", city: "Chandigarh", urgent: true },
  { title: "Factory Supervisor", city: "Amritsar", urgent: false },
  { title: "Accounts Executive", city: "Jalandhar", urgent: true },
];

export const navLinks = [
  { id: "services", label: "Services" },
  { id: "about", label: "About Us" },
  { id: "industries", label: "Industries" },
  { id: "process", label: "How It Works" },
  { id: "contact", label: "Contact" },
] as const;

export const tags = ["Talent Acquisition", "Executive Search", "HR Strategy", "Behavioral Interviews", "Bulk Hiring"];
