import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProjectImage from "@/components/ProjectImage";
import { discountPercent, enquiryLink, formatPrice } from "@/lib/projects";

const availabilityVariant = { Available: "success", "Limited Stock": "warning", "Coming Soon": "muted" };

export default function ProjectCard({ project: p }) {
  const off = discountPercent(p);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lift">
      <Link to={`/projects/${p.id}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={`View ${p.title}`}>
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <ProjectImage src={p.images?.[0]} title={p.title} category={p.category} />
        </div>
        <Badge variant={availabilityVariant[p.availability] || "muted"} className="absolute left-3 top-3 bg-white/95 backdrop-blur">
          {p.availability}
        </Badge>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-navy-900/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
          <Play className="size-3 fill-current" /> Video walkthrough
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-sky-500">{p.category}</span>
          <span className="text-muted-foreground">{p.id}</span>
        </div>
        <h3 className="mt-1.5 text-lg font-bold leading-snug text-navy-900">
          <Link to={`/projects/${p.id}`} className="hover:text-sky-500">{p.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.shortDescription}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {[p.language, p.framework, p.database].map((t) => (
            <Badge key={t} variant="secondary">{t}</Badge>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <div className="mb-4 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-navy-900">{formatPrice(p.discountedPrice)}</span>
            {off > 0 && (
              <>
                <span className="text-sm text-muted-foreground line-through">{formatPrice(p.originalPrice)}</span>
                <span className="text-xs font-bold text-emerald-600">{off}% off</span>
              </>
            )}
          </div>
          <div className="flex gap-2">
            <Button asChild className="flex-1">
              <Link to={`/projects/${p.id}`}>View details <ArrowRight /></Link>
            </Button>
            <Button asChild variant="whatsapp" size="icon" title="Enquire on WhatsApp">
              <a href={enquiryLink(p)} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${p.title} on WhatsApp`}>
                <MessageCircle />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
