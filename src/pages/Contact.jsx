import { useState } from "react";
import { CheckCircle2, Github, Instagram, Linkedin, Mail, MapPin, MessageCircle, Send, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/config/site";
import { generalEnquiryLink, whatsappLink } from "@/lib/projects";

const empty = { name: "", email: "", phone: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address, like name@example.com.";
  if (v.phone && !/^[+\d][\d\s-]{7,14}$/.test(v.phone)) e.phone = "Enter a valid phone number, or leave this blank.";
  if (v.message.trim().length < 10) e.message = "Please write at least 10 characters so I can understand your request.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const change = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    // Frontend-only: nothing is stored. We hand the message to WhatsApp so it actually reaches you.
    setSent(whatsappLink(`Hello ${site.name}!\n\nName: ${values.name}\nEmail: ${values.email}${values.phone ? `\nPhone: ${values.phone}` : ""}\n\n${values.message}`));
  };

  const Field = ({ name, label, type = "text", ...rest }) => (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} value={values[name]} onChange={change}
        aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined}
        className={errors[name] ? "border-destructive" : ""} {...rest} />
      {errors[name] && <p id={`${name}-error`} className="text-xs font-medium text-destructive">{errors[name]}</p>}
    </div>
  );

  const socials = [
    { icon: Youtube, label: "YouTube", href: site.socials.youtube },
    { icon: Instagram, label: "Instagram", href: site.socials.instagram },
    { icon: Linkedin, label: "LinkedIn", href: site.socials.linkedin },
    { icon: Github, label: "GitHub", href: site.socials.github },
  ];

  return (
    <>
      <section className="border-b bg-gradient-to-b from-sky-50 to-white">
        <div className="container py-12">
          <h1 className="text-3xl font-bold text-navy-900 sm:text-4xl">Contact us</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">The fastest way to reach me is WhatsApp. Email and the form below work too.</p>
        </div>
      </section>

      <div className="container grid gap-8 py-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <Card><CardContent className="flex items-start gap-4 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#128C4A] text-white"><MessageCircle className="size-5" /></span>
            <div>
              <h2 className="font-display font-bold text-navy-900">WhatsApp</h2>
              <p className="text-sm text-muted-foreground">{site.phoneDisplay}. Replies usually within a few hours.</p>
              <WhatsAppButton href={generalEnquiryLink()} size="sm" className="mt-3">Start chat</WhatsAppButton>
            </div>
          </CardContent></Card>

          <Card><CardContent className="flex items-start gap-4 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-navy-900 text-sky-300"><Mail className="size-5" /></span>
            <div>
              <h2 className="font-display font-bold text-navy-900">Email</h2>
              <a href={`mailto:${site.email}`} className="text-sm text-sky-500 hover:underline">{site.email}</a>
            </div>
          </CardContent></Card>

          <Card><CardContent className="flex items-start gap-4 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-navy-900 text-sky-300"><MapPin className="size-5" /></span>
            <div><h2 className="font-display font-bold text-navy-900">Location</h2><p className="text-sm text-muted-foreground">{site.location}</p></div>
          </CardContent></Card>

          <Card><CardContent className="p-6">
            <h2 className="font-display font-bold text-navy-900">Follow along</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <Button key={label} asChild variant="outline" size="sm">
                  <a href={href} target="_blank" rel="noopener noreferrer"><Icon /> {label}</a>
                </Button>
              ))}
            </div>
          </CardContent></Card>
        </div>

        <Card><CardContent className="p-6 sm:p-8">
          {sent ? (
            <div className="py-6 text-center" role="status">
              <CheckCircle2 className="mx-auto size-12 text-emerald-600" />
              <h2 className="mt-4 text-2xl font-bold text-navy-900">Your message is ready</h2>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">This site has no server, so the final step happens in WhatsApp. Tap the button to send your message to me.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton href={sent} size="lg">Send on WhatsApp</WhatsAppButton>
                <Button variant="outline" size="lg" onClick={() => { setSent(null); setValues(empty); }}>Write another message</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              <h2 className="text-xl font-bold text-navy-900">Send a message</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="name" label="Your name" placeholder="Priya Sharma" autoComplete="name" />
                <Field name="email" label="Email address" type="email" placeholder="priya@example.com" autoComplete="email" />
              </div>
              <Field name="phone" label="Phone (optional)" type="tel" placeholder="+91 98765 43210" autoComplete="tel" />
              <div className="space-y-1.5">
                <Label htmlFor="message">How can I help?</Label>
                <Textarea id="message" name="message" value={values.message} onChange={change}
                  placeholder="Tell me which project you are interested in, or what you want to build."
                  aria-invalid={!!errors.message} className={errors.message ? "border-destructive" : ""} />
                {errors.message && <p className="text-xs font-medium text-destructive">{errors.message}</p>}
              </div>
              <Button type="submit" size="lg" className="w-full"><Send /> Send message</Button>
            </form>
          )}
        </CardContent></Card>
      </div>
    </>
  );
}
