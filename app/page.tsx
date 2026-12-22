"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollAnimation } from "@/components/scroll-animation";
import { ProjectCard } from "@/components/project-card";
import { SkillIcon } from "@/components/skill-icon";
import {
  Mail,
  MapPin,
  Phone,
  Linkedin,
  Github,
  Download,
  Award,
  GraduationCap,
  Briefcase,
  Code,
  Database,
  Globe,
  Layers,
  Server,
  Wrench,
  ExternalLink,
  Trophy,
} from "lucide-react";
import {
  profile,
  education,
  experience,
  projects,
  skills,
  achievements,
} from "@/data/portfolio";

const skillIcons: Record<string, React.ComponentType<{ className?: string }>> =
  {
    code: Code,
    globe: Globe,
    database: Database,
    layers: Layers,
    wrench: Wrench,
    server: Server,
  };

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function ExternalAnchor({
  href,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-evenly px-4">
          <a href="#" className="font-semibold text-lg text-primary">
            {profile.name}
          </a>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-16">
        {/* Hero Section */}
        <ScrollAnimation>
          <section className="text-center space-y-6 py-12">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-balance">
                Hi, I'm <span className="text-primary">{profile.name}</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground text-balance">
                {profile.role}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </div>
                {profile.phone && (
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {profile.phone}
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" asChild>
                <a href="#contact">
                  <Mail className="h-4 w-4 mr-2" />
                  Get In Touch
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={profile.cvUrl} download>
                  <Download className="h-4 w-4 mr-2" />
                  Download CV
                </a>
              </Button>
            </div>
          </section>
        </ScrollAnimation>

        {/* About Section */}
        <ScrollAnimation delay={100}>
          <section id="about" className="space-y-6">
            <h2 className="text-3xl font-bold text-center">About Me</h2>
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
                  {profile.about}
                </p>
              </CardContent>
            </Card>
          </section>
        </ScrollAnimation>

        {/* Education Section */}
        <ScrollAnimation delay={200}>
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Education</h2>
            <div className="grid grid-cols-1 max-w-3xl mx-auto">
              <Card className="h-full flex flex-col">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-6 w-6 text-primary mt-1 shrink-0" />
                    <div>
                      <CardTitle>{education.degree}</CardTitle>
                      <CardDescription>{education.school}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Major:</span>{" "}
                      {education.major}
                    </div>
                    <div>
                      <span className="font-medium">Duration:</span>{" "}
                      {education.duration}
                    </div>
                    <div>
                      <span className="font-medium">Grade:</span>{" "}
                      {education.grade}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>
        </ScrollAnimation>

        {/* Experience Section */}
        <ScrollAnimation delay={300}>
          <section id="experience" className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Experience</h2>
            <div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
              {experience.map((job) => (
                <Card key={job.company} className="h-full flex flex-col">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <Briefcase className="h-6 w-6 text-primary mt-1 shrink-0" />
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <CardTitle>{job.company}</CardTitle>
                          <span className="text-sm text-muted-foreground">
                            {job.duration}
                          </span>
                        </div>
                        <CardDescription>{job.role}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {job.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </ScrollAnimation>

        {/* Projects Section */}
        <ScrollAnimation delay={400}>
          <section id="projects" className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <ScrollAnimation key={project.title} delay={500 + index * 100}>
                  <div className="h-full">
                    <ProjectCard {...project} />
                  </div>
                </ScrollAnimation>
              ))}
            </div>
            <div className="text-center">
              <Button variant="outline" asChild>
                <ExternalAnchor href={profile.links.github}>
                  <Github className="h-4 w-4 mr-2" />
                  More on GitHub
                </ExternalAnchor>
              </Button>
            </div>
          </section>
        </ScrollAnimation>

        {/* Skills Section */}
        <ScrollAnimation delay={500}>
          <section id="skills" className="space-y-8">
            <h2 className="text-3xl font-bold text-center">Technical Skills</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {Object.entries(skills).map(
                ([category, { icon, items }], categoryIndex) => {
                  const Icon = skillIcons[icon] ?? Code;
                  return (
                    <ScrollAnimation
                      key={category}
                      delay={500 + categoryIndex * 100}
                    >
                      <Card className="h-full">
                        <CardHeader>
                          <CardTitle className="text-xl text-center">
                            {category}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-3">
                            {items.map((skill, index) => (
                              <ScrollAnimation
                                key={skill}
                                delay={500 + categoryIndex * 100 + index * 50}
                              >
                                <SkillIcon
                                  name={skill}
                                  icon={<Icon className="h-4 w-4" />}
                                />
                              </ScrollAnimation>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </ScrollAnimation>
                  );
                }
              )}
            </div>
          </section>
        </ScrollAnimation>

        {/* Achievements Section */}
        <ScrollAnimation delay={600}>
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((item, index) => {
                const Icon = index === 0 ? Trophy : Award;
                return (
                  <Card key={item.title} className="h-full flex flex-col">
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <Icon className="h-6 w-6 text-primary mt-1 shrink-0" />
                        <CardTitle className="text-lg">{item.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-1 flex flex-col">
                      <p className="text-sm text-muted-foreground flex-1">
                        {item.detail}
                      </p>
                      {item.url && (
                        <div>
                          <Button variant="outline" size="sm" asChild>
                            <ExternalAnchor
                              href={item.url}
                              className="flex items-center gap-2"
                            >
                              <ExternalLink className="h-4 w-4" />
                              View
                            </ExternalAnchor>
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        </ScrollAnimation>

        {/* Contact Section */}
        <ScrollAnimation delay={600}>
          <section id="contact" className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Get In Touch</h2>
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <div className="text-center space-y-6">
                  <p className="text-muted-foreground">
                    I'm always interested in new opportunities and
                    collaborations. Feel free to reach out if you'd like to work
                    together!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild>
                      <a href={`mailto:${profile.email}`}>
                        <Mail className="h-4 w-4 mr-2" />
                        Email Me
                      </a>
                    </Button>
                    <div className="flex gap-2 justify-center">
                      <Button size="icon" variant="outline" asChild>
                        <ExternalAnchor
                          href={profile.links.linkedin}
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="h-4 w-4" />
                        </ExternalAnchor>
                      </Button>
                      <Button size="icon" variant="outline" asChild>
                        <ExternalAnchor
                          href={profile.links.github}
                          aria-label="GitHub"
                        >
                          <Github className="h-4 w-4" />
                        </ExternalAnchor>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </ScrollAnimation>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50 py-8 mt-16">
        <div className="w-full text-center text-sm text-muted-foreground space-y-1">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights
            reserved.
          </p>
          <p className="text-xs">
            Built by{" "}
            <ExternalAnchor
              href={profile.links.linkedin}
              className="underline hover:text-primary"
            >
              {profile.name}
            </ExternalAnchor>
          </p>
        </div>
      </footer>
    </div>
  );
}
