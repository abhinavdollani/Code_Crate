import { site } from "@/config/site";
import {
  Globe, Smartphone, Monitor, BrainCircuit, ShoppingCart, GraduationCap, Boxes,
} from "lucide-react";

// Every .json file inside src/data/projects/ is loaded automatically.
const files = import.meta.glob("../data/projects/*.json", { eager: true, import: "default" });

export const allProjects = Object.values(files).sort(
  (a, b) => new Date(b.addedDate) - new Date(a.addedDate)
);

export const getProject = (id) => allProjects.find((p) => p.id === id);

export const unique = (key) => [...new Set(allProjects.map((p) => p[key]).filter(Boolean))].sort();

export function countBy(key) {
  const map = {};
  allProjects.forEach((p) => { map[p[key]] = (map[p[key]] || 0) + 1; });
  return Object.entries(map).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

export const categoryIcons = {
  "Web Application": Globe,
  "Mobile Application": Smartphone,
  "Desktop Application": Monitor,
  "AI / Machine Learning": BrainCircuit,
  "E-Commerce": ShoppingCart,
  Education: GraduationCap,
};
export const categoryIcon = (name) => categoryIcons[name] || Boxes;

/* ---------- prices ---------- */
export const formatPrice = (n) => `${site.currencySymbol}${Number(n).toLocaleString("en-IN")}`;
export const discountPercent = (p) =>
  p.originalPrice > p.discountedPrice
    ? Math.round(((p.originalPrice - p.discountedPrice) / p.originalPrice) * 100)
    : 0;

/* ---------- YouTube ---------- */
// Accepts a plain video ID ("M7lc1UVf-VE") or any normal YouTube link.
export function youtubeId(input = "") {
  const m = input.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : input.trim();
}
export const youtubeEmbedUrl = (input) => `https://www.youtube-nocookie.com/embed/${youtubeId(input)}?rel=0`;
export const youtubeThumb = (input) => `https://i.ytimg.com/vi/${youtubeId(input)}/hqdefault.jpg`;

/* ---------- WhatsApp ---------- */
export const whatsappLink = (message) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const enquiryLink = (p) =>
  whatsappLink(
    `Hello ${site.name}! I'm interested in this project:\n\nProject: ${p.title}\nProject ID: ${p.id}\nPrice: ${formatPrice(p.discountedPrice)}\n\nPlease share more details.`
  );

export const generalEnquiryLink = () =>
  whatsappLink(`Hello ${site.name}! I'd like to know more about your software projects.`);
