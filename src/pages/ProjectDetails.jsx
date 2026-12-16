import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, BookOpen, CheckCircle2, Code2, Database, ExternalLink, FileCode2, Layers, MonitorSmartphone,
  PackageCheck, Server, Target, Terminal, XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ProjectImage from "@/components/ProjectImage";
import ProjectCard from "@/components/ProjectCard";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import WhatsAppButton from "@/components/WhatsAppButton";
import { allProjects, discountPercent, enquiryLink, formatPrice, getProject } from "@/lib/projects";
import { cn } from "@/lib/utils";

const availabilityVariant = { Available: "success", "Limited Stock": "warning", "Coming Soon": "muted" };

function Included({ yes, label, icon: Icon }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-white p-3">
      <span className={cn("grid size-9 place-items-center rounded-lg", yes ? "bg-emerald-50 text-emerald-600" : "bg-muted text-muted-foreground")}><Icon className="size-4" /></span>
      <span className="flex-1 text-sm font-semibold text-navy-900">{label}</span>
      {yes ? <CheckCircle2 className="size-5 text-emerald-600" /> : <XCircle className="size-5 text-muted-foreground" />}
    </div>
  );
}

export default function ProjectDetails() {
  const { id } = useParams();
  const p = getProject(id);
  const [active, setActive] = useState(0);

  if (!p) {
    return (
      <div className="container grid place-items-center py-28 text-center">
        <h1 className="text-3xl font-bold text-navy-900">Project not found</h1>
        <p className="mt-2 text-muted-foreground">No project has the ID "{id}".</p>
        <Button asChild className="mt-6"><Link to="/projects"><ArrowLeft /> Back to all projects</Link></Button>
      </div>
    );
  }

  const off = discountPercent(p);
  const related = allProjects.filter((x) => x.id !== p.id && (x.category === p.category || x.language === p.language)).slice(0, 3);
  const specs = [
    { icon: Layers, label: "Category", value: p.category },
    { icon: Code2, label: "Language", value: p.language },
    { icon: MonitorSmartphone, label: "Frontend", value: p.frontend },
    { icon: Server, label: "Backend", value: p.backend },
    { icon: Database, label: "Database", value: p.database },
  ];

  return (
    <div className="container py-8">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-navy-900">
        <ArrowLeft className="size-4" /> All projects
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge variant="outline">Project ID: {p.id}</Badge>
        <Badge variant="secondary">{p.category}</Badge>
        <Badge variant={availabilityVariant[p.availability] || "muted"}>{p.availability}</Badge>
      </div>
      <h1 className="mt-3 max-w-3xl text-3xl font-extrabold text-navy-900 sm:text-4xl">{p.title}</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-10">
          {/* Video first: it is the main selling tool */}
          <section aria-label="Video explanation">
            <YouTubeEmbed url={p.youtubeUrl} title={`${p.title} video explanation`} />
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">About this project</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{p.description}</p>
            <h3 className="mt-6 flex items-center gap-2 text-base font-bold text-navy-900"><Target className="size-4 text-sky-500" /> Project objectives</h3>
            <ul className="mt-3 space-y-2">
              {p.objectives?.map((o) => (
                <li key={o} className="flex gap-2.5 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sky-500" />{o}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">Technology stack</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 rounded-lg border bg-sky-50/60 p-3.5">
                  <span className="grid size-10 place-items-center rounded-lg bg-navy-900 text-sky-300"><Icon className="size-4" /></span>
                  <div><p className="text-xs text-muted-foreground">{label}</p><p className="text-sm font-bold text-navy-900">{value}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-navy-900">Features</h2>
              <ul className="mt-4 space-y-2.5">
                {p.features?.map((f) => <li key={f} className="flex gap-2.5 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />{f}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-900">Software requirements</h2>
              <ul className="mt-4 space-y-2.5">
                {p.requirements?.map((r) => <li key={r} className="flex gap-2.5 text-sm"><Terminal className="mt-0.5 size-4 shrink-0 text-sky-500" />{r}</li>)}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">Screenshots</h2>
            <div className="mt-4 overflow-hidden rounded-xl border bg-muted shadow-card">
              <div className="aspect-[16/9]">
                <ProjectImage key={p.images?.[active]} src={p.images?.[active]} title={`${p.title} screenshot ${active + 1}`} category={p.category} />
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {p.images?.map((img, i) => (
                <button key={img} onClick={() => setActive(i)} aria-label={`Show screenshot ${i + 1}`}
                  className={cn("aspect-video overflow-hidden rounded-lg border-2 transition-all", i === active ? "border-sky-500" : "border-transparent opacity-70 hover:opacity-100")}>
                  <ProjectImage src={img} title={`Screenshot ${i + 1}`} category={p.category} />
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Purchase panel */}
        <aside>
          <Card className="lg:sticky lg:top-24">
            <CardContent className="p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-extrabold text-navy-900">{formatPrice(p.discountedPrice)}</span>
                {off > 0 && <span className="text-lg text-muted-foreground line-through">{formatPrice(p.originalPrice)}</span>}
              </div>
              {off > 0 && <Badge variant="success" className="mt-2">You save {formatPrice(p.originalPrice - p.discountedPrice)} ({off}% off)</Badge>}

              <div className="mt-5 space-y-2.5">
                <Included yes={p.sourceCodeIncluded} label="Source code included" icon={FileCode2} />
                <Included yes={p.documentationIncluded} label="Documentation included" icon={BookOpen} />
                <Included yes={p.installationGuideIncluded} label="Installation guide included" icon={PackageCheck} />
              </div>

              <p className="mt-5 text-sm"><span className="text-muted-foreground">Availability: </span><strong className="text-navy-900">{p.availability}</strong></p>

              <div className="mt-5 space-y-2.5">
                <WhatsAppButton href={enquiryLink(p)} size="lg" className="w-full">Enquire now on WhatsApp</WhatsAppButton>
                {p.liveDemoUrl && (
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <a href={p.liveDemoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink /> View live demo</a>
                  </Button>
                )}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">No online payment on this site. Message me on WhatsApp with the project ID and I will share payment and delivery details directly.</p>
            </CardContent>
          </Card>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-navy-900">You may also like</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProjectCard key={r.id} project={r} />)}</div>
        </section>
      )}
    </div>
  );
}
