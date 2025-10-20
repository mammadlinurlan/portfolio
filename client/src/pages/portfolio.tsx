import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Linkedin, 
  Phone, 
  MapPin, 
  ExternalLink,
  Briefcase,
  GraduationCap,
  Code2,
  Languages,
  Moon,
  Sun,
  Menu,
  X
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiRedux,
  SiSass,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiGithub,
  SiGitlab,
  SiBootstrap,
  SiJquery
} from "react-icons/si";

export default function Portfolio() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Add CSS keyframes for animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const preferredTheme = savedTheme || "dark";
    setTheme(preferredTheme);
    
    if (preferredTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const skills = [
    { name: "React", icon: SiReact, category: "Frontend" },
    { name: "Next.js", icon: SiNextdotjs, category: "Frontend" },
    { name: "TypeScript", icon: SiTypescript, category: "Frontend" },
    { name: "JavaScript", icon: SiJavascript, category: "Frontend" },
    { name: "Redux Toolkit", icon: SiRedux, category: "Frontend" },
    { name: "Sass", icon: SiSass, category: "Frontend" },
    { name: "HTML5", icon: SiHtml5, category: "Frontend" },
    { name: "CSS3", icon: SiCss3, category: "Frontend" },
    { name: "Bootstrap", icon: SiBootstrap, category: "Frontend" },
    { name: "jQuery", icon: SiJquery, category: "Frontend" },
    { name: "GitHub", icon: SiGithub, category: "Tools" },
    { name: "GitLab", icon: SiGitlab, category: "Tools" },
  ];

  const experience = [
    {
      company: "IKTEX LLC",
      location: "Baku, Azerbaijan",
      role: "Frontend Developer",
      period: "July 2025 - Present",
      responsibilities: [
        "Developed and maintained complex React applications using Bun, TypeScript, and Chakra UI",
        "Integrated @tanstack/react-form with Zod validation and built dynamic form components, including array-based nested field structures with conditional rendering",
        "Refactored large, monolithic components (e.g., PDF generation templates) into reusable, modular structures, improving maintainability and readability"
      ],
      technologies: ["React", "TypeScript", "Bun", "Chakra UI", "Tanstack", "Zod"]
    },
    {
      company: "AzerConnect Group",
      location: "Baku, Azerbaijan",
      role: "Frontend Developer",
      period: "June 2023 - June 2025",
      responsibilities: [
        "Worked at Bakcell, the largest telecom operator, where I contributed to the development of the user cabinet, improved website performance and SEO, and redesigned the entire website",
        "Quickly adapted to new technologies, efficiently meeting project requirements and driving successful outcomes",
        "Collaborated closely with cross-functional teams to ensure seamless coordination and fulfillment of project objectives",
        "Demonstrated expertise in creating clean, efficient, and well documented code"
      ],
      technologies: ["React", "Next.js", "Redux Toolkit", "Sass", "TypeScript"]
    }
  ];

  const education = [
    {
      degree: "Master's Degree",
      field: "Information Technologies Management",
      institution: "Azerbaijan Technical University",
      location: "Baku, Azerbaijan",
      period: "September 2023 - June 2025"
    },
    {
      degree: "Bachelor's Degree",
      field: "Information Technology",
      institution: "Azerbaijan State Oil and Industry University",
      location: "Baku, Azerbaijan",
      period: "September 2019 - July 2023"
    },
    {
      degree: "Certificate",
      field: "Software Development",
      institution: "Code Academy",
      location: "Baku, Azerbaijan",
      period: "September 2021 - April 2022"
    }
  ];

  const languages = [
    { name: "Azerbaijani", level: "Native", proficiency: 100 },
    { name: "Turkish", level: "C1/B2", proficiency: 85 },
    { name: "English", level: "B2/C1", proficiency: 80 }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between gap-4 h-16">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-xl font-bold hover-elevate active-elevate-2 px-4 py-2 rounded-md"
              data-testid="button-home"
            >
              NM
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  onClick={() => scrollToSection("experience")}
                  data-testid="button-nav-experience"
                >
                  Experience
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => scrollToSection("skills")}
                  data-testid="button-nav-skills"
                >
                  Skills
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => scrollToSection("education")}
                  data-testid="button-nav-education"
                >
                  Education
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => scrollToSection("contact")}
                  data-testid="button-nav-contact"
                >
                  Contact
                </Button>
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={toggleTheme}
                data-testid="button-theme-toggle-mobile"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2" data-testid="mobile-menu">
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection("experience")}
                data-testid="button-mobile-experience"
              >
                Experience
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection("skills")}
                data-testid="button-mobile-skills"
              >
                Skills
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection("education")}
                data-testid="button-mobile-education"
              >
                Education
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection("contact")}
                data-testid="button-mobile-contact"
              >
                Contact
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-[80vh] flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-muted-foreground text-lg" data-testid="text-greeting">
                  Hello, I'm
                </p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold" data-testid="text-name">
                  Nurlan Mammadli
                </h1>
                <p className="text-2xl md:text-3xl text-muted-foreground" data-testid="text-title">
                  Frontend Developer
                </p>
              </div>
              
              <p className="text-lg text-muted-foreground max-w-2xl" data-testid="text-bio">
                Experienced frontend developer specializing in React, Next.js, and TypeScript. 
                Proven track record at Bakcell (AzerConnect Group) and IKTEX LLC, building 
                scalable, performant web applications with modern technologies.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => scrollToSection("contact")}
                  data-testid="button-contact-cta"
                >
                  Get In Touch
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection("experience")}
                  data-testid="button-view-work"
                >
                  View My Work
                </Button>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-linkedin"
                >
                  <a href="https://linkedin.com/in/nurlanmammadli" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  data-testid="button-email"
                >
                  <a href="mailto:Nurlan.mammadli.595@gmail.com">
                    <Mail className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg blur-3xl"></div>
                <div className="relative bg-card border border-card-border rounded-lg p-12 backdrop-blur-sm">
                  <div className="flex flex-col items-center justify-center h-full space-y-6">
                    <Code2 className="h-24 w-24 text-primary" />
                    <div className="text-center space-y-2">
                      <p className="text-2xl font-bold">3+ Years</p>
                      <p className="text-muted-foreground">Frontend Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Ticker */}
          <div className="mt-16 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4 text-center">Technologies I work with</p>
            <div className="flex flex-wrap justify-center gap-3">
              {skills.slice(0, 8).map((skill) => (
                <Badge key={skill.name} variant="secondary" className="px-4 py-2" data-testid={`badge-tech-${skill.name.toLowerCase().replace(/\./g, '')}`}>
                  <skill.icon className="h-4 w-4 mr-2" />
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section - Animated Timeline */}
      <section id="experience" className="py-16 md:py-24 lg:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="heading-experience">
              Work Experience
            </h2>
          </div>

          <div className="relative">
            {/* Timeline vertical line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>

            <div className="space-y-12">
              {experience.map((job, index) => (
                <div
                  key={index}
                  className="relative pl-0 md:pl-20"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`
                  }}
                  data-testid={`timeline-item-${index}`}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-6 top-6 w-5 h-5 rounded-full bg-primary border-4 border-background ring-4 ring-primary/20 z-10"></div>

                  <Card className="hover-elevate transition-all duration-300" data-testid={`card-experience-${index}`}>
                    <CardHeader className="space-y-4">
                      <div className="flex flex-col gap-4">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-4 flex-wrap">
                            <h3 className="text-xl md:text-2xl font-semibold" data-testid={`text-company-${index}`}>
                              {job.company}
                            </h3>
                            <Badge className="shrink-0" data-testid={`badge-current-${index}`}>
                              {index === 0 ? "Current" : "Past"}
                            </Badge>
                          </div>
                          <p className="text-lg text-primary font-medium" data-testid={`text-role-${index}`}>
                            {job.role}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1" data-testid={`text-period-${index}`}>
                              <Briefcase className="h-4 w-4" />
                              {job.period}
                            </span>
                            <span className="flex items-center gap-1" data-testid={`text-location-${index}`}>
                              <MapPin className="h-4 w-4" />
                              {job.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <ul className="space-y-3">
                        {job.responsibilities.map((resp, idx) => (
                          <li
                            key={idx}
                            className="flex gap-3"
                            style={{
                              animation: `fadeInUp 0.4s ease-out ${index * 0.2 + idx * 0.1 + 0.3}s both`
                            }}
                            data-testid={`text-responsibility-${index}-${idx}`}
                          >
                            <span className="text-primary mt-1.5 shrink-0">•</span>
                            <span className="text-muted-foreground">{resp}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 pt-4">
                        {job.technologies.map((tech, techIdx) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            style={{
                              animation: `fadeInUp 0.3s ease-out ${index * 0.2 + techIdx * 0.05 + 0.6}s both`
                            }}
                            data-testid={`badge-tech-${index}-${tech.toLowerCase().replace(/\./g, '')}`}
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-3 mb-12">
            <Code2 className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="heading-skills">
              Skills & Technologies
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={skill.name}
                className="hover-elevate active-elevate-2 cursor-pointer"
                style={{
                  animation: `fadeInUp 0.4s ease-out ${index * 0.05}s both`
                }}
                data-testid={`card-skill-${skill.name.toLowerCase().replace(/\./g, '')}`}
              >
                <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
                  <skill.icon className="h-12 w-12 text-primary" />
                  <div className="text-center">
                    <p className="font-semibold" data-testid={`text-skill-name-${skill.name.toLowerCase().replace(/\./g, '')}`}>
                      {skill.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1" data-testid={`text-skill-category-${skill.name.toLowerCase().replace(/\./g, '')}`}>
                      {skill.category}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 md:py-24 lg:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-3 mb-12">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="heading-education">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="hover-elevate"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.15}s both`
                }}
                data-testid={`card-education-${index}`}
              >
                <CardHeader>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold" data-testid={`text-degree-${index}`}>
                      {edu.degree}
                    </h3>
                    <p className="text-lg text-primary" data-testid={`text-field-${index}`}>
                      {edu.field}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="font-medium" data-testid={`text-institution-${index}`}>
                    {edu.institution}
                  </p>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1" data-testid={`text-edu-location-${index}`}>
                      <MapPin className="h-4 w-4" />
                      {edu.location}
                    </span>
                    <span className="flex items-center gap-1" data-testid={`text-edu-period-${index}`}>
                      <GraduationCap className="h-4 w-4" />
                      {edu.period}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-3 mb-12">
            <Languages className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="heading-languages">
              Languages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {languages.map((lang, index) => (
              <Card
                key={lang.name}
                className="hover-elevate"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.15}s both`
                }}
                data-testid={`card-language-${index}`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="text-lg font-semibold" data-testid={`text-language-name-${index}`}>
                      {lang.name}
                    </h3>
                    <Badge variant="secondary" data-testid={`badge-language-level-${index}`}>
                      {lang.level}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between gap-2 text-sm flex-wrap">
                      <span className="text-muted-foreground">Proficiency</span>
                      <span className="font-medium" data-testid={`text-language-proficiency-${index}`}>
                        {lang.proficiency}%
                      </span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000"
                        style={{ width: `${lang.proficiency}%` }}
                        data-testid={`progress-language-${index}`}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 lg:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="heading-contact">
              Let's Work Together
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-description">
              I'm available for freelance projects and full-time opportunities. 
              Let's discuss how I can help bring your ideas to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card
              className="hover-elevate"
              style={{ animation: 'fadeInUp 0.5s ease-out 0s both' }}
              data-testid="card-contact-email"
            >
              <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a
                    href="mailto:Nurlan.mammadli.595@gmail.com"
                    className="font-medium hover:text-primary transition-colors break-all"
                    data-testid="link-email"
                  >
                    Nurlan.mammadli.595@gmail.com
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card
              className="hover-elevate"
              style={{ animation: 'fadeInUp 0.5s ease-out 0.15s both' }}
              data-testid="card-contact-linkedin"
            >
              <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Linkedin className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">LinkedIn</p>
                  <a
                    href="https://linkedin.com/in/nurlanmammadli"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-primary transition-colors flex items-center gap-1 justify-center"
                    data-testid="link-linkedin"
                  >
                    /nurlanmammadli
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card
              className="hover-elevate"
              style={{ animation: 'fadeInUp 0.5s ease-out 0.3s both' }}
              data-testid="card-contact-phone"
            >
              <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a
                    href="tel:+994516361644"
                    className="font-medium hover:text-primary transition-colors"
                    data-testid="link-phone"
                  >
                    +994 51 636 16 44
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="h-5 w-5" />
              <span data-testid="text-location">Baku, Azerbaijan</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground" data-testid="text-availability">
              Available for remote and on-site opportunities
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground" data-testid="text-copyright">
              © 2025 Nurlan Mammadli. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">Built with</p>
              <Badge variant="secondary" data-testid="badge-built-with">
                <SiReact className="h-3 w-3 mr-1" />
                React
              </Badge>
              <Badge variant="secondary" data-testid="badge-built-with-ts">
                <SiTypescript className="h-3 w-3 mr-1" />
                TypeScript
              </Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
