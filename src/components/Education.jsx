import {
  Award,
  BookOpen,
  CalendarDays,
  GraduationCap,
} from "lucide-react";

const education = [
  {
    period: "2024 — Present",
    title: "Engineering Degree in Computer Science & Management",
    institution:
      "Ecole des Hautes Etudes d’Ingénierie (EHEI) — Oujda",
    description:
      "Currently pursuing my engineering studies with a focus on computer science, software development, information systems, and management.",
  },
  {
    period: "2021 — 2024",
    title: "Bachelor's Degree in Education — Computer Science",
    institution:
      "Ecole Supérieure de l’Education et de la Formation (ESEF) — Oujda",
    description:
      "Academic training in computer science combined with educational and pedagogical skills.",
  },
  {
    period: "2021",
    title: "Baccalaureate — Physical Sciences",
    institution: "Benmimoune 2 — Oujda",
    description:
      "Scientific baccalaureate with a focus on physics and scientific fundamentals.",
  },
];

const certifications = [
  {
    name: "AI Fluency: Framework & Foundations",
    platform: "Anthropic",
    year: "2026",
  },
  {
    name: "Next.js",
    platform: "Udemy",
    year: "2026",
  },
  {
    name: "Professional Certificate in DevOps",
    platform: "Udemy",
    year: "2025",
  },
  {
    name: "Mastering Power BI Report Design",
    platform: "Udemy",
    year: "2025",
  },
  {
    name: "PHP with MySQL: Build 5 PHP and MySQL Projects",
    platform: "Udemy",
    year: "2025",
  },
  {
    name: "Responsive Web Design",
    platform: "freeCodeCamp",
    year: "2025",
  },
  {
    name: "INSIDE LVMH — Creation & Branding, Retail & Client Experience",
    platform: "LVMH",
    year: "2026",
  },
  {
    name: "IA générative en pratique",
    platform: "SoloLearn",
    year: "2026",
  },
  {
    name: "Introduction to Cybersecurity",
    platform: "Cisco",
    year: "2025",
  },
  {
    name: "Foundation of Business and Entrepreneurship",
    platform: "SkillFront",
    year: "2025",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Education & Certifications
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Learning never
            <span className="text-muted-foreground">
              {" "}stops.
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground">
            My academic journey and continuous learning have helped me build
            a strong technical foundation while constantly exploring new
            technologies and business perspectives.
          </p>
        </div>

        {/* Main content */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Education */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="h-5 w-5" />
              </div>

              <h3 className="text-xl font-semibold">
                Academic Journey
              </h3>
            </div>

            <div className="space-y-4">
              {education.map((item) => (
                <article
                  key={item.title}
                  className="group rounded-3xl border border-border/70 bg-muted/20 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

                    <div>
                      <h4 className="text-lg font-semibold">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm font-medium text-primary">
                        {item.institution}
                      </p>
                    </div>

                    <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {item.period}
                    </div>

                  </div>

                  <p className="mt-5 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Award className="h-5 w-5" />
              </div>

              <h3 className="text-xl font-semibold">
                Featured Certifications
              </h3>
            </div>

            <div className="rounded-3xl border border-border/70 bg-muted/20 p-4">

              <div className="space-y-1">
                {certifications.map((certificate) => (
                  <div
                    key={certificate.name}
                    className="group flex items-center justify-between gap-4 rounded-2xl p-4 transition-colors hover:bg-muted/50"
                  >

                    <div className="flex min-w-0 items-center gap-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-primary">
                        <BookOpen className="h-4 w-4" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {certificate.name}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {certificate.platform}
                        </p>
                      </div>

                    </div>

                    <span className="shrink-0 text-xs text-muted-foreground">
                      {certificate.year}
                    </span>

                  </div>
                ))}
              </div>

            </div>

            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Selected certifications highlighting my technical,
              analytical, AI, and business skills.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}