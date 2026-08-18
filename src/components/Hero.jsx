import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[45%] top-[15%] h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-[130px]" />

        <div className="absolute -right-20 top-1/2 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />

        <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">

        {/* LEFT CONTENT */}
        <div className="max-w-3xl">

          {/* Availability */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-4 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>

            Open to PFE Opportunities
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm{" "}
            <span className="text-primary">{personal.name}</span>
            <span className="text-muted-foreground">.</span>
          </h1>

          {/* Role */}
          <h2 className="mt-6 max-w-2xl text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">
            {personal.role}
          </h2>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            I build modern, responsive and user-focused web experiences,
            combining clean design with practical technology to turn ideas
            into digital solutions.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              View My Work

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-6 py-3.5 text-sm font-medium backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-muted"
            >
              Let's Connect
            </a>

          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-4">

            <span className="text-sm text-muted-foreground">
              Find me on
            </span>

            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-border bg-background/50 px-3.5 py-2 text-xs font-semibold text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:text-foreground"
            >
              GH
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-border bg-background/50 px-3.5 py-2 text-xs font-semibold text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:text-foreground"
            >
              in
            </a>

          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative mx-auto w-full max-w-md">

          <div className="relative aspect-square">

            {/* Decorative circles */}
            <div className="absolute inset-3 rounded-full border border-primary/20" />

            <div className="absolute inset-10 rounded-full border border-primary/10" />

            <div className="absolute inset-[4.5rem] rounded-full bg-primary/5 blur-2xl" />

            {/* PHOTO */}
            <div className="absolute inset-16 overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl">

              <img
                src="/images/wiam.jpg"
                alt="Wiam TALBAOUI"
                className="h-full w-full object-cover"
              />

            </div>

            {/* Floating card 1 */}
            <div className="absolute -right-2 top-12 rounded-2xl border border-border bg-background/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-8">
              <p className="text-xs text-muted-foreground">
                Currently focused on
              </p>

              <p className="mt-1 text-sm font-semibold">
                Web Development
              </p>
            </div>

            {/* Floating card 2 */}
            <div className="absolute -bottom-2 left-0 rounded-2xl border border-border bg-background/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-8">
              <p className="text-xs text-muted-foreground">
                Based in
              </p>

              <p className="mt-1 text-sm font-semibold">
                {personal.location}
              </p>
            </div>

            {/* Floating card 3 */}
            <div className="absolute bottom-20 right-0 hidden rounded-2xl border border-border bg-background/90 px-4 py-3 shadow-xl backdrop-blur-md sm:block">
              <p className="text-xs text-muted-foreground">
                Focus
              </p>

              <p className="mt-1 text-sm font-semibold">
                Software & AI
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce rounded-full border border-border bg-background/50 p-2.5 text-muted-foreground backdrop-blur-sm transition-all hover:text-foreground md:block"
      >
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}