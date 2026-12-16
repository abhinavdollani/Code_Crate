import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, MessageCircle, Terminal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { generalEnquiryLink } from "@/lib/projects";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Explore projects" },
  { to: "/videos", label: "Video demos" },
  { to: "/about", label: "About us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  const linkClass = ({ isActive }) =>
    cn(
      "rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
      isActive ? "bg-accent text-navy-900" : "text-muted-foreground hover:bg-muted hover:text-navy-900"
    );

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-navy-900 text-sky-300">
            <Terminal className="size-5" />
          </span>
          <span className="font-display text-xl font-extrabold text-navy-900">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="whatsapp">
            <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer"><MessageCircle /> WhatsApp us</a>
          </Button>
        </div>

        <button
          className="grid size-10 place-items-center rounded-lg border lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t bg-white lg:hidden">
          <nav className="container flex flex-col gap-1 py-3" aria-label="Mobile">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
            ))}
            <Button asChild variant="whatsapp" className="mt-2">
              <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer"><MessageCircle /> WhatsApp us</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
