import {
  BarChart3,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Server,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    description:
      "Languages I use to build applications and solve problems.",
    icon: Code2,
    skills: [
      "Java",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "C",
      "C++",
    ],
  },

  {
    title: "Frontend Development",
    description:
      "Creating responsive and engaging user interfaces.",
    icon: Layers3,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Angular",
      "Next.js",
      "Vue.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },

  {
    title: "Backend Development",
    description:
      "Building robust APIs and server-side applications.",
    icon: Server,
    skills: [
      "PHP",
      "Symfony",
      "Laravel",
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA",
    ],
  },

  {
    title: "Databases & Data",
    description:
      "Managing data and transforming it into useful insights.",
    icon: Database,
    skills: [
      "MySQL",
      "SQL",
      "Power BI",
      "Data Analytics",
      "Scikit-learn",
      "OpenCV",
    ],
  },

  {
    title: "Tools & Workflow",
    description:
      "Tools I use for collaboration, development and project management.",
    icon: GitBranch,
    skills: [
      "Git",
      "GitHub",
      "Trello",
      "VS Code",
      "Postman",
      "XAMPP",
    ],
  },

  {
    title: "Business & Analytics",
    description:
      "Combining technology with business-oriented thinking.",
    icon: BarChart3,
    skills: [
      "Business Analysis",
      "Marketing Strategy",
      "Entrepreneurship",
      "Business Planning",
      "Financial Planning",
      "Project Management",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Skills & Expertise
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tools I use to turn
            <span className="block text-muted-foreground">
              ideas into reality.
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground">
            A combination of software engineering, web development,
            data, artificial intelligence, and business skills
            developed through academic projects, internships,
            and continuous learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="group relative overflow-hidden rounded-3xl border border-border/70 bg-muted/20 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-muted/40"
              >

                {/* Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

                {/* Icon */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Title */}
                <h3 className="relative mt-6 text-lg font-semibold">
                  {group.title}
                </h3>

                {/* Description */}
                <p className="relative mt-2 text-sm leading-6 text-muted-foreground">
                  {group.description}
                </p>

                {/* Skills */}
                <div className="relative mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom statement */}
        <div className="mt-16 flex justify-center">
          <div className="rounded-full border border-border bg-muted/20 px-5 py-2.5 text-sm text-muted-foreground">
            Always learning · Always building · Always improving
          </div>
        </div>

      </div>
    </section>
  );
}