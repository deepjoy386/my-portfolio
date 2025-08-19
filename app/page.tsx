"use client";
const projects = [
  {
    title: "Safe Idea — Psychological Safety in Online Communication",
    description:
      "UX Research case study exploring how design can foster psychological safety, inclusivity, and trust in digital communication.",
    image: "/ux-research.png", // put screenshot in public/
    link: "https://docs.google.com/document/d/1p8fzMU_X7sZmypbUzxBQs3JpCJhdqvGX9HN3A0rjRBw/edit?usp=sharing",
  },
  {
    title: "AI Mock Interview Platform",
    description:
      "A full-stack voice-based tool for interview practice with real-time AI feedback.",
    image: "/mock-interview.png", // put screenshot in public/
    link: "https://github.com/deepjoy386/mock-interview-platform",
  },
  {
    title: "Hotel Booking Website",
    description:
      "Responsive hotel booking platform with smooth user flow and intuitive UI design.",
    image: "/hotel-booking.png", // put screenshot in public/
    link: "https://github.com/deepjoy386/Hotel-booking",
  },
  {
    title: "Kharagpur Blockchain Society Website",
    description:
      "Official website of KBS, showcasing events, hackathons, and community-driven Web3 initiatives.",
    image: "/kbs.png", // put screenshot in pub
    link: "https://kgpchain.org"
  },
];

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Github, Linkedin, Mail, Globe, ArrowRight, Figma, Sparkles, Rocket, Star, FileDown, ExternalLink, Phone, Pin } from "lucide-react";

// --- Utility: smooth scroll helper
const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

// --- Reusable Section wrapper
const Section = ({ id, title, eyebrow, children }: { id: string; title: string; eyebrow?: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-24 py-16 md:py-24">
    <div className="max-w-6xl mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        {eyebrow && <p className="text-sm uppercase tracking-widest text-muted-foreground mb-2">{eyebrow}</p>}
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">{title}</h2>
      </motion.div>
      {children}
    </div>
  </section>
);

// --- Project Card
const ProjectCard = ({
  title,
  tags,
  summary,
  cta,
  image,
  link,
  figma,
  live,
}: {
  title: string;
  tags: string[];
  summary: string;
  cta?: string;
  image?: string;
  link?: string; // case study
  figma?: string;
  live?: string;
}) => (
  <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
    <Card className="overflow-hidden border-muted/40 hover:border-primary transition-all duration-300 group">
      <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-muted to-background">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <Sparkles className="h-10 w-10 opacity-60" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl">{title}</CardTitle>
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((t) => (
            <Badge key={t} variant="secondary" className="rounded-full">{t}</Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        <p>{summary}</p>
      </CardContent>
      <CardFooter className="flex gap-2 flex-wrap">
        {link && (
          <Button variant="default" asChild>
            <a href={link} target="_blank" rel="noreferrer">
              Read case study <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
        {live && (
          <Button variant="ghost" asChild>
            <a href={live} target="_blank" rel="noreferrer">
              Live demo <Globe className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
        {figma && (
          <Button variant="ghost" asChild>
            <a href={figma} target="_blank" rel="noreferrer">
              Figma file <Figma className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
        {cta && !link && !live && !figma && (
          <Button variant="outline">{cta} <ArrowRight className="ml-2 h-4 w-4" /></Button>
        )}
      </CardFooter>
    </Card>
  </motion.div>
);

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20 text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background/60">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 ring-2 ring-primary/30">
              <AvatarImage src="/deepjoy.jpg" alt="Deepjoy" />
              <AvatarFallback>DD</AvatarFallback>
            </Avatar>
            <button onClick={go("home")} className="font-semibold tracking-tight">Deepjoy Das</button>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            {[
              { id: "work", label: "Work" },
              { id: "case-studies", label: "Case Studies" },
              { id: "about", label: "About" },
              { id: "contact", label: "Contact" },
            ].map((item) => (
              <Button key={item.id} variant="ghost" className="rounded-full" onClick={go(item.id)}>
                {item.label}
              </Button>
            ))}
            <Button variant="default" className="rounded-full" asChild>
              <a href="#contact">Hire me</a>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 size-[1200px] rounded-full bg-primary/10 blur-3xl" />
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm uppercase tracking-widest text-muted-foreground">UI/UX Designer • Product Thinker • Frontend Curious</p>
              <h1 className="mt-3 text-4xl md:text-6xl font-bold leading-tight">I design clean, intuitive products that feel effortless.</h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-prose">
                I’m Deepjoy, a UI/UX designer focused on shipping practical, delightful experiences. Currently building case studies and prototypes across edtech, AI tools, and developer utilities.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" className="rounded-full" onClick={go("work")}>See my work <ArrowRight className="ml-2 h-4 w-4" /></Button>
                <Button size="lg" variant="outline" className="rounded-full" asChild>
                  <a href="#contact">Let’s collaborate</a>
                </Button>
                <Button size="lg" variant="ghost" className="rounded-full" asChild>
                  <a href="/resume.pdf" target="_blank" rel="noreferrer"><FileDown className="mr-2 h-4 w-4"/>Resume</a>
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-4 text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Star className="h-4 w-4"/> UI/UX • Prototyping • Research</span>
                <span className="hidden md:inline">•</span>
                <span className="inline-flex items-center gap-1"><Rocket className="h-4 w-4"/> Fast turnarounds</span>
              </div>
            </div>
            <div className="relative">
  {/* Glow effect */}
  <div className="absolute -inset-6 bg-gradient-to-tr from-primary/20 via-transparent to-transparent rounded-[2rem] blur-2xl" />

  {/* Profile Card */}
  <Card className="relative rounded-3xl overflow-hidden shadow-lg">
    <Image
      src="/deepjoy.jpg"
      alt="Deepjoy Das"
      width={300}    // ⬅️ increase size for better visibility
      height={300}
      className="object-cover w-full h-full"
    />
  </Card>
</div>

          </motion.div>
        </div>
      </section>

      {/* Quick stats / skills */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { k: "Focus", v: "Product Design, UX Research, Prototyping" },
            { k: "Tools", v: "Figma, Framer, Notion, Miro" },
            { k: "Also", v: "HTML/CSS/JS, React basics, Design Systems" },
          ].map((item) => (
            <Card key={item.k} className="border-muted/40">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">{item.k}</p>
                <p className="font-medium mt-2">{item.v}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Work */}
      <Section id="work" title="Featured Work" eyebrow="Case studies & prototypes">
          <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
              <Card
                key={i}
             className="rounded-2xl shadow-md hover:shadow-lg transition cursor-pointer"
              onClick={() => window.open(p.link, "_blank")}
           >
              <CardContent className="p-6 flex flex-col gap-3">
               {/* Image */}
               <div className="w-full h-40 relative rounded-xl overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>

               {/* Title + Description */}
                <div className="font-semibold text-lg">{p.title}</div>
               <div className="text-sm text-muted-foreground">{p.description}</div>
             </CardContent>
            </Card>
         ))}
        </div>
      </Section>

      {/* Process */}
      <Section id="case-studies" title="How I work" eyebrow="Process & principles">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              title: "Discover",
              desc: "Clarify the problem with quick research: interviews, heuristic reviews, and metrics.",
            },
            {
              title: "Design",
              desc: "Sketch → wireframe → high‑fidelity. Prototype in Figma with real content.",
            },
            {
              title: "Deliver",
              desc: "Ship fast, test, and iterate. Document decisions and handoff cleanly.",
            },
          ].map((b) => (
            <Card key={b.title} className="border-muted/40">
              <CardHeader>
                <CardTitle>{b.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{b.desc}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about" title="About me" eyebrow="Designer based in Kharagpur, India">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2 text-muted-foreground leading-relaxed">
            <p>
              I’m an IIT Kharagpur undergrad who enjoys turning ambiguous problems into simple, usable interfaces. I’ve collaborated with an edtech startup, organized design ops for a campus hackathon, and love building small tools.
            </p>
            <p className="mt-4">
              When not designing, you’ll find me exploring interaction patterns, sketching Indian folk art, or prototyping micro‑interactions.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["User Research", "Wireframing", "Prototyping", "Interaction Design", "Design Systems", "Handoff"].map((s) => (
                <Badge key={s} variant="secondary" className="rounded-full">{s}</Badge>
              ))}
            </div>
          </div>
          <Card className="border-muted/40">
            <CardHeader>
              <CardTitle>Quick info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Pin className="h-4 w-4"/> Kharagpur, India</div>
              <div className="flex items-center gap-2"><Star className="h-4 w-4"/> Open to internships</div>
              <div className="flex items-center gap-2"><Sparkles className="h-4 w-4"/> Available for freelance</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Testimonials (placeholder) */}
      <Section id="testimonials" title="What people say" eyebrow="Social proof">
        <div className="grid md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-muted/40">
              <CardContent className="p-6">
                <p className="italic text-muted-foreground">“Deepjoy brings clarity to messy problems and prototypes with speed.”</p>
                <div className="mt-4 flex items-center gap-3">
                  <Avatar className="h-9 w-9"><AvatarFallback>UX</AvatarFallback></Avatar>
                  <div>
                    <p className="text-sm font-medium">Teammate #{i}</p>
                    <p className="text-xs text-muted-foreground">Product @ Startup</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Let’s build something great" eyebrow="Contact">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-muted-foreground">Have a project, role, or idea in mind? I’m always up for a quick call or async chat.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-full" asChild>
                <a href="https://djdas386@gmail.com"><Mail className="mr-2 h-4 w-4"/> Email me</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full" asChild>
                <a href="tel:+919801894339"><Phone className="mr-2 h-4 w-4"/> Call</a>
              </Button>
              <Button size="lg" variant="ghost" className="rounded-full" asChild>
                <a href="https://www.linkedin.com/in/deepjoy-das-556b452a8/" target="_blank" rel="noreferrer"><Linkedin className="mr-2 h-4 w-4"/> LinkedIn</a>
              </Button>
              <Button size="lg" variant="ghost" className="rounded-full" asChild>
                <a href="https://github.com/deepjoy386" target="_blank" rel="noreferrer"><Github className="mr-2 h-4 w-4"/> GitHub</a>
              </Button>
            </div>
          </div>
          <Card className="border-muted/40">
            <CardHeader>
              <CardTitle>Project inquiry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <input placeholder="Your name" className="w-full px-3 py-2 rounded-xl border bg-background" />
              <input placeholder="Email" className="w-full px-3 py-2 rounded-xl border bg-background" />
              <textarea placeholder="Tell me about the project…" className="w-full px-3 py-2 rounded-xl border bg-background min-h-[120px]" />
            </CardContent>
            <CardFooter>
              <Button className="rounded-full w-full">Send message</Button>
            </CardFooter>
          </Card>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div>© 2025 Deepjoy Das. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <a className="hover:text-foreground" href="#home">Top</a>
            <span>•</span>
            <a className="hover:text-foreground" href="#work">Work</a>
            <span>•</span>
            <a className="hover:text-foreground" href="#about">About</a>
            <span>•</span>
            <a className="hover:text-foreground" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
