import { Link } from "react-router-dom";
import { Compass, Eye, FileCode2, GraduationCap, Headset, Rocket, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { site } from "@/config/site";
import { unique } from "@/lib/projects";

const services = [
  { icon: FileCode2, title: "Ready-made projects", text: "Complete projects with source code, documentation and an installation guide." },
  { icon: Wrench, title: "Customisation", text: "Need different modules or branding? Ask and I'll quote for the changes." },
  { icon: GraduationCap, title: "Project explanation", text: "Video walkthroughs and doubt-clearing help so you can present your project confidently." },
  { icon: Headset, title: "Setup support", text: "Stuck during installation? Message me on WhatsApp and I will guide you." },
];

export default function About() {
  const tech = [...unique("language"), ...unique("framework"), ...unique("database")];
  return (
    <>
      <section className="border-b bg-gradient-to-b from-sky-50 to-white">
        <div className="container grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-3xl font-bold text-navy-900 sm:text-4xl">A software project store run by one developer</h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {site.name} sells ready-made software projects for students, freelancers and small businesses.
              I build each project myself, record a YouTube walkthrough, and deliver everything directly, so you always know who to ask when you need help.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              There is no checkout and no middleman. You watch the demo, message me on WhatsApp, and we agree on delivery.
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild><Link to="/projects">Explore projects</Link></Button>
              <Button asChild variant="outline"><Link to="/contact">Contact me</Link></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[[`${unique("category").length}+`, "Project categories"], [`${unique("language").length}+`, "Programming languages"], ["100%", "Source code delivered"], ["1:1", "Direct WhatsApp support"]].map(([n, l]) => (
              <div key={l} className="rounded-xl border bg-white p-5 shadow-card">
                <p className="font-display text-3xl font-extrabold text-navy-900">{n}</p>
                <p className="mt-1 text-sm text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container pt-16">
        <h2 className="mb-8 text-2xl font-bold text-navy-900 sm:text-3xl">What I offer</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }) => (
            <Card key={title}><CardContent className="p-6">
              <span className="grid size-11 place-items-center rounded-lg bg-navy-900 text-sky-300"><Icon className="size-5" /></span>
              <h3 className="mt-4 font-display font-bold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </CardContent></Card>
          ))}
        </div>
      </section>

      <section className="container pt-16">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-navy-900 text-white"><CardContent className="p-8">
            <Rocket className="size-8 text-sky-300" />
            <h2 className="mt-4 text-2xl font-bold">Our mission</h2>
            <p className="mt-3 leading-relaxed text-navy-200">To make good software easy to learn from, by giving every student and developer a working project, a clear explanation and honest support at a fair price.</p>
          </CardContent></Card>
          <Card className="bg-sky-50"><CardContent className="p-8">
            <Eye className="size-8 text-sky-500" />
            <h2 className="mt-4 text-2xl font-bold text-navy-900">Our vision</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">To become the most trusted place to find project code that is clean, documented and explained on video, so nobody has to start from a blank screen.</p>
          </CardContent></Card>
        </div>
      </section>

      <section className="container pt-16">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-navy-900"><Compass className="size-6 text-sky-500" /> Technologies we work with</h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {tech.map((t) => <Badge key={t} variant="secondary" className="px-3.5 py-1.5 text-sm">{t}</Badge>)}
        </div>
      </section>
    </>
  );
}
