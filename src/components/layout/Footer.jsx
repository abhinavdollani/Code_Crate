import { Link } from "react-router-dom";
import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Terminal, Youtube } from "lucide-react";
import { site } from "@/config/site";
import { generalEnquiryLink } from "@/lib/projects";

const socials = [
  { icon: Youtube, href: site.socials.youtube, label: "YouTube" },
  { icon: Instagram, href: site.socials.instagram, label: "Instagram" },
  { icon: Linkedin, href: site.socials.linkedin, label: "LinkedIn" },
  { icon: Github, href: site.socials.github, label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-navy-950 text-navy-200">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-sky-400/15 text-sky-300"><Terminal className="size-5" /></span>
            <span className="font-display text-xl font-extrabold text-white">{site.name}</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            {site.tagline}. Every project ships with source code, documentation, an installation guide and a YouTube walkthrough.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                 className="grid size-10 place-items-center rounded-lg bg-white/5 text-white transition-colors hover:bg-sky-500">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold text-white">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[["/projects", "All projects"], ["/videos", "Video demos"], ["/about", "About us"], ["/contact", "Contact"]].map(([to, label]) => (
              <li key={to}><Link to={to} className="transition-colors hover:text-sky-300">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold text-white">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-sky-300" />
              <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="hover:text-sky-300">{site.phoneDisplay} (WhatsApp)</a></li>
            <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-sky-300" />
              <a href={`mailto:${site.email}`} className="hover:text-sky-300">{site.email}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-sky-300" />{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Projects are sold for learning, academic and prototype use. Contact us for licensing questions.</p>
        </div>
      </div>
    </footer>
  );
}
