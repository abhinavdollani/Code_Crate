import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import ProjectImage from "@/components/ProjectImage";
import { allProjects, formatPrice, youtubeThumb } from "@/lib/projects";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export default function Videos() {
  const [current, setCurrent] = useState(allProjects[0]);

  const pick = (p) => {
    setCurrent(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="border-b bg-gradient-to-b from-sky-50 to-white">
        <div className="container py-12">
          <h1 className="text-3xl font-bold text-navy-900 sm:text-4xl">Video demonstrations</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">Watch a full walkthrough of any project before you buy: setup, features and code structure.</p>
        </div>
      </section>

      <div className="container py-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <YouTubeEmbed key={current.id} url={current.youtubeUrl} title={`${current.title} walkthrough`} />
          <div className="flex flex-col rounded-xl border bg-card p-6 shadow-card">
            <p className="text-xs font-semibold text-sky-500">Now playing · {current.id}</p>
            <h2 className="mt-1 text-xl font-bold text-navy-900">{current.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{current.shortDescription}</p>
            <p className="mt-4 font-display text-2xl font-bold text-navy-900">{formatPrice(current.discountedPrice)}</p>
            <Button asChild className="mt-auto" size="lg"><Link to={`/projects/${current.id}`}>View project details <ArrowRight /></Link></Button>
          </div>
        </div>

        <div className="mb-6 mt-14 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-navy-900">All walkthroughs</h2>
          <Button asChild variant="outline">
            <a href={site.youtubeChannelUrl} target="_blank" rel="noopener noreferrer"><Youtube /> Visit YouTube channel</a>
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {allProjects.map((p) => (
            <button key={p.id} onClick={() => pick(p)} className="group text-left">
              <div className={cn("relative aspect-video overflow-hidden rounded-xl border-2 shadow-card transition-all group-hover:shadow-lift", current.id === p.id ? "border-sky-500" : "border-transparent")}>
                <ProjectImage src={youtubeThumb(p.youtubeUrl)} title={p.title} category={p.category} className="transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-navy-950/20 transition-colors group-hover:bg-navy-950/40">
                  <span className="grid size-12 place-items-center rounded-full bg-white/95 text-navy-900"><Play className="size-5 translate-x-0.5 fill-current" /></span>
                </span>
              </div>
              <p className="mt-3 font-display text-sm font-bold text-navy-900 group-hover:text-sky-500">{p.title}</p>
              <p className="text-xs text-muted-foreground">{p.id} · {p.language}, {p.framework}</p>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
