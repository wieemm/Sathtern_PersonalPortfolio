import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

const experiences = [
  {
    date: "2024",
    title: "Internship — Lycée Ibn AlHaytham",
    company: "Lycée Ibn AlHaytham",
    location: "Oujda, Morocco",
    description:
      "Completed an internship focused on discovering and applying digital and educational technologies in a professional environment.",
    skills: ["Web Development", "Technology", "Education"],
  },
  {
    date: "June 2023",
    title: "Internship — Collège Fatna El Medderssi",
    company: "Collège Fatna El Medderssi",
    location: "Oujda, Morocco",
    description:
      "Completed a practical internship within an educational institution, gaining professional experience and developing communication, organization, and technical skills.",
    skills: ["IT", "Communication", "Professional Development"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Experience
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Where I gained
            <span className="text-muted-foreground">
              {" "}real-world experience.
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground">
            Experiences that helped me develop my technical abilities,
            communication skills, and understanding of professional
            environments.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-16">

          {/* Vertical line */}
          <div className="absolute left-5 top-0 hidden h-full w-px bg-border md:block" />

          <div className="space-y-10">

            {experiences.map((experience) => (
              <article
                key={experience.title}
                className="relative md:pl-16"
              >

                {/* Timeline dot */}
                <div className="absolute left-0 top-8 hidden h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background text-primary md:flex">
                  <BriefcaseBusiness className="h-4 w-4" />
                </div>

                {/* Card */}
                <div className="rounded-3xl border border-border/70 bg-muted/20 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-9">

                  <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">

                    <div>
                      <p className="text-sm font-medium text-primary">
                        {experience.date}
                      </p>

                      <h3 className="mt-2 text-2xl font-semibold">
                        {experience.title}
                      </h3>

                      <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">

                        <span className="inline-flex items-center gap-2">
                          <BriefcaseBusiness className="h-4 w-4" />
                          {experience.company}
                        </span>

                        <span className="inline-flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {experience.location}
                        </span>

                      </div>
                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      Professional Experience
                    </div>

                  </div>

                  <p className="mt-7 max-w-3xl text-sm leading-7 text-muted-foreground">
                    {experience.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </article>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}