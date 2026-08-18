import {
  ArrowUpRight,
  Code2,
  Database,
  Lightbulb,
  Rocket,
} from "lucide-react";

import { portfolioData } from "@/data/portfolio";

const highlights = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Building modern, responsive and user-focused digital experiences.",
  },
  {
    icon: Database,
    title: "Data & Systems",
    description:
      "Working with databases, analytics, artificial intelligence and business solutions.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Turning real-world challenges into practical and useful digital solutions.",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    description:
      "Always learning, experimenting with new technologies and improving my skills.",
  },
];

export default function About() {
  const { personal } = portfolioData;

  return (
    <section
      id="about"
      className="relative py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

          {/* Section Heading */}
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary">
              About Me
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              More than just
              <span className="block text-muted-foreground">
                a developer.
              </span>
            </h2>

            <div className="mt-8 h-px w-24 bg-primary" />
          </div>

          {/* Content */}
          <div>

            <p className="text-lg leading-8 text-muted-foreground">
              I am a 5th-year Computer Engineering student specializing in
              Computer Science and Management. I am passionate about web
              development, software engineering, artificial intelligence,
              and building practical digital solutions.
            </p>

            <p className="mt-6 text-base leading-7 text-muted-foreground">
              My background in both technology and management allows me to
              approach projects from different perspectives — from designing
              interfaces and developing applications to understanding
              business needs, marketing strategies and entrepreneurship.
              I enjoy transforming ideas into modern, useful and impactful
              digital solutions.
            </p>

            {/* Highlights */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">

              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-border/70 bg-muted/30 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-muted/50"
                  >

                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>

                  </div>
                );
              })}

            </div>

            {/* Quick Info */}
            <div className="mt-10 flex flex-wrap items-center gap-4">

              <div className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                📍 {personal.location}
              </div>

              <div className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                🎓 5th Year Computer Engineering
              </div>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full text-sm font-medium text-primary transition-colors hover:text-foreground"
              >
                Explore my work

                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}