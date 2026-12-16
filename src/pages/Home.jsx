import { Link } from "react-router-dom";
import {
  ArrowRight, BadgeCheck, FileText, HeartHandshake, MessageCircle, Play, Quote, Star, Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import SearchBar from "@/components/SearchBar";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import ProjectImage from "@/components/ProjectImage";
import WhatsAppButton from "@/components/WhatsAppButton";
import testimonials from "@/data/testimonials.json";
import { site } from "@/config/site";
import {
  allProjects, categoryIcon, countBy, discountPercent, formatPrice, generalEnquiryLink, youtubeThumb,
} from "@/lib/projects";

const reasons = [
  { icon: BadgeCheck, title: "Complete source code", text: "Clean, commented code you can run, study and customise. No locked or obfuscated files." },
  { icon: Video, title: "Video walkthrough for every project", text: "Watch the setup, features and code structure on YouTube before you decide to buy." },
  { icon: FileText, title: "Documentation and install guide", text: "Reports, diagrams and step-by-step setup instructions are included with each project." },
  { icon: HeartHandshake, title: "Direct help from the seller", text: "There is no ticket system. You message me on WhatsApp and I reply personally." },
];

function Hero() {
  const hero = allProjects.find((p) => p.featured) || allProjects[0];
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-sky-50 to-white">
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="container relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <Badge variant="secondary" className="mb-5 py-1 pl-1.5 pr-3">
            <span className="grid size-5 place-items-center rounded-full bg-navy-900 text-white"><Play className="size-2.5 fill-current" /></span>
            Every project comes with a YouTube walkthrough
          </Badge>
          <h1 className="text-4xl font-extrabold leading-[1.1] text-navy-900 sm:text-5xl lg:text-[3.4rem]">
            Software projects you can run today and explain with confidence
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Pick a ready-made project, watch the demo, and get the full source code, documentation and setup guide.
            Perfect for final-year submissions, portfolios and quick prototypes.
          </p>
          <div className="mt-8"><SearchBar /></div>
          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-muted-foreground">
            Popular:
            {["Java", "Python", "React", "Flutter"].map((t) => (
              <Link key={t} to={`/projects?q=${t}`} className="rounded-full border bg-white px-3 py-1 font-medium text-navy-900 transition-colors hover:border-sky-300 hover:bg-accent">{t}</Link>
            ))}
          </div>
        </div>

        {/* The memorable element: a video-first preview of a real listing */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-4 rounded-[2rem] bg-sky-200/40 blur-2xl" />
          <Link to={`/projects/${hero.id}`} className="group relative block overflow-hidden rounded-2xl border bg-white shadow-lift">
            <div className="flex items-center gap-1.5 border-b bg-muted px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-navy-200" /><span className="size-2.5 rounded-full bg-navy-200" /><span className="size-2.5 rounded-full bg-navy-200" />
              <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-xs text-muted-foreground">{site.name.toLowerCase()}.com/projects/{hero.id}</span>
            </div>
            <div className="relative aspect-video overflow-hidden bg-navy-900">
              <ProjectImage src={youtubeThumb(hero.youtubeUrl)} title={hero.title} category={hero.category} className="transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center bg-navy-950/30">
                <span className="grid size-16 place-items-center rounded-full bg-white text-navy-900 shadow-lift transition-transform group-hover:scale-110"><Play className="size-6 translate-x-0.5 fill-current" /></span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-sky-500">{hero.id} · Featured</p>
                <p className="truncate font-display text-lg font-bold text-navy-900">{hero.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{hero.language} · {hero.framework} · {hero.database}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-xl font-bold text-navy-900">{formatPrice(hero.discountedPrice)}</p>
                <p className="text-xs font-bold text-emerald-600">{discountPercent(hero)}% off</p>
              </div>
            </div>
          </Link>
          <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border bg-white px-4 py-3 shadow-lift sm:flex">
            <BadgeCheck className="size-5 text-emerald-600" />
            <span className="text-sm font-semibold text-navy-900">Source code + docs + install guide</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const featured = allProjects.filter((p) => p.featured).slice(0, 3);
  const latest = allProjects.slice(0, 4);
  const categories = countBy("category");
  const technologies = [
    ...countBy("language").map((t) => ({ ...t, param: "language" })),
    ...countBy("framework").map((t) => ({ ...t, param: "framework" })),
  ].slice(0, 12);

  return (
    <>
      <Hero />

      <section className="container pt-20">
        <SectionHeading
          title="Featured projects"
          description="Hand-picked projects that students and developers buy the most."
          action={<Button asChild variant="outline"><Link to="/projects">View all projects <ArrowRight /></Link></Button>}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>

      <section className="container pt-20">
        <SectionHeading title="Browse by category" description="Find a project that matches your course, platform or idea." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map(({ name, count }) => {
            const Icon = categoryIcon(name);
            return (
              <Link key={name} to={`/projects?category=${encodeURIComponent(name)}`}
                className="group rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50">
                <span className="grid size-11 place-items-center rounded-lg bg-accent text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-sky-200"><Icon className="size-5" /></span>
                <p className="mt-4 font-display text-sm font-bold text-navy-900">{name}</p>
                <p className="text-xs text-muted-foreground">{count} {count === 1 ? "project" : "projects"}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container pt-20">
        <SectionHeading
          title="Latest projects"
          description="Freshly added to the store."
          action={<Button asChild variant="ghost"><Link to="/projects?sort=latest">See newest first <ArrowRight /></Link></Button>}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </section>

      <section className="mt-20 border-y bg-sky-50/70 py-16">
        <div className="container">
          <SectionHeading title="Popular technologies" description="Choose projects built with the tools you already know or want to learn." />
          <div className="flex flex-wrap gap-3">
            {technologies.map((t) => (
              <Link key={t.param + t.name} to={`/projects?${t.param}=${encodeURIComponent(t.name)}`}
                className="flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-card">
                {t.name}
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-navy-700">{t.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container pt-20">
        <SectionHeading title="Why buy from us" description="A one-person business means you always talk to the person who built the project." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <Card key={title}>
              <CardContent className="p-6">
                <span className="grid size-11 place-items-center rounded-lg bg-navy-900 text-sky-300"><Icon className="size-5" /></span>
                <h3 className="mt-4 font-display text-base font-bold text-navy-900">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container pt-20">
        <SectionHeading title="What customers say" />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <Card key={t.name} className="bg-gradient-to-br from-white to-sky-50/60">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-0.5 text-amber-400">{[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}</div>
                  <Quote className="size-7 text-sky-200" />
                </div>
                <p className="mt-4 leading-relaxed text-navy-900">{t.text}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-navy-900 font-display text-sm font-bold text-white">{t.name[0]}</span>
                  <div><p className="text-sm font-bold text-navy-900">{t.name}</p><p className="text-xs text-muted-foreground">{t.role}</p></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container pt-20">
        <div className="relative overflow-hidden rounded-2xl bg-navy-900 px-6 py-12 text-center text-white sm:px-12">
          <div className="bg-grid absolute inset-0 opacity-30 invert" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold">Can't find the project you need?</h2>
            <p className="mt-3 text-navy-200">Tell me your requirements on WhatsApp. I'll let you know if a matching project is ready or can be customised.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton href={generalEnquiryLink()} size="lg">Chat on WhatsApp</WhatsAppButton>
              <Button asChild size="lg" variant="secondary"><Link to="/projects">Explore projects</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
