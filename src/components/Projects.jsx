import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  X,
} from "lucide-react";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

const projectIcons = {
  MoraqabaIA: BrainCircuit,
  "Wihan Flavours": BriefcaseBusiness,
  "Skill Exchange Platform": Code2,
  "Moroccan Recipes Website": Code2,
};

export default function Projects() {
  const { projects } = portfolioData;

  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  const featuredProjects = projects.filter(
    (project) =>
      project.title === "MoraqabaIA" ||
      project.title === "Wihan Flavours"
  );

  const otherProjects = projects.filter(
    (project) =>
      project.title !== "MoraqabaIA" &&
      project.title !== "Wihan Flavours"
  );

  const openCaseStudy = (project) => {
    setSelectedProject(project);
    setCurrentImage(0);
  };

  const closeCaseStudy = () => {
    setSelectedProject(null);
    setCurrentImage(0);
  };

  const nextImage = () => {
    if (!selectedProject?.gallery) return;

    setCurrentImage(
      (prev) =>
        (prev + 1) % selectedProject.gallery.length
    );
  };

  const previousImage = () => {
    if (!selectedProject?.gallery) return;

    setCurrentImage(
      (prev) =>
        (prev - 1 + selectedProject.gallery.length) %
        selectedProject.gallery.length
    );
  };

  return (
    <>
      <section
        id="projects"
        className="relative py-28 sm:py-36"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Header */}
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Selected Work
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Projects I'm{" "}
              <span className="text-muted-foreground">
                proud of.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              A selection of technical, academic, and entrepreneurial
              projects that reflect my skills, creativity, and approach
              to solving real-world problems.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mt-16 space-y-10">

            {featuredProjects.map((project, index) => {
              const Icon =
                projectIcons[project.title] || Code2;

              return (
                <article
                  key={project.title}
                  className="group overflow-hidden rounded-[2rem] border border-border/70 bg-muted/20 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl"
                >
                  <div className="grid lg:grid-cols-2">

                    {/* Image */}
                    <div
                      className={`relative min-h-[360px] overflow-hidden ${
                        index === 0
                          ? "lg:order-2"
                          : "lg:order-1"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                      <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-sm font-semibold text-white backdrop-blur-md">
                        0{index + 1}
                      </div>
                    </div>

                    {/* Content */}
                    <div
                      className={`flex flex-col justify-center p-8 sm:p-10 lg:p-14 ${
                        index === 0
                          ? "lg:order-1"
                          : "lg:order-2"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-primary">
                        <Icon className="h-4 w-4" />
                        Featured Project
                      </div>

                      <h3 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-muted-foreground">
                        {project.category}
                      </p>

                      <p className="mt-5 text-base leading-8 text-muted-foreground">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="mt-7 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Case Study */}
                      <div className="mt-9">
                        <button
                          type="button"
                          onClick={() =>
                            openCaseStudy(project)
                          }
                          className="group/link inline-flex items-center gap-2 text-sm font-semibold"
                        >
                          View Case Study

                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </article>
              );
            })}
          </div>

          {/* Other Projects */}
          <div className="mt-24">

            <div className="mb-8">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                More Work
              </p>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Other projects
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {otherProjects.map((project) => {
                const Icon =
                  projectIcons[project.title] || Code2;

                return (
                  <article
                    key={project.title}
                    className="group overflow-hidden rounded-3xl border border-border/70 bg-background transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl"
                  >

                    {/* Image */}
                    <div className="relative h-56 overflow-hidden bg-muted">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="p-7">

                      <div className="flex items-start justify-between gap-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-muted text-primary">
                          <Icon className="h-5 w-5" />
                        </div>

                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
                      </div>

                      <h4 className="mt-6 text-xl font-semibold">
                        {project.title}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>
                  </article>
                );
              })}

            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={closeCaseStudy}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Close */}
            <button
              type="button"
              onClick={closeCaseStudy}
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Image */}
            <div className="relative flex min-h-[400px] items-center justify-center bg-black">

              <img
                src={
                  selectedProject.gallery?.[
                    currentImage
                  ] || selectedProject.image
                }
                alt={selectedProject.title}
                className="max-h-[65vh] w-full object-contain"
              />

              {/* Previous */}
              {selectedProject.gallery &&
                selectedProject.gallery.length > 1 && (
                  <button
                    type="button"
                    onClick={previousImage}
                    className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70"
                    aria-label="Previous image"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                )}

              {/* Next */}
              {selectedProject.gallery &&
                selectedProject.gallery.length > 1 && (
                  <button
                    type="button"
                    onClick={nextImage}
                    className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70"
                    aria-label="Next image"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                )}

            </div>

            {/* Modal Content */}
            <div className="max-h-[25vh] overflow-y-auto p-6 sm:p-8">

              <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
                    Case Study
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold">
                    {selectedProject.title}
                  </h3>
                </div>

                {selectedProject.gallery &&
                  selectedProject.gallery.length > 1 && (
                    <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                      {currentImage + 1} /{" "}
                      {selectedProject.gallery.length}
                    </span>
                  )}

              </div>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {selectedProject.description}
              </p>

              {/* Thumbnails */}
              {selectedProject.gallery &&
                selectedProject.gallery.length > 1 && (
                  <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
                    {selectedProject.gallery.map(
                      (image, index) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() =>
                            setCurrentImage(index)
                          }
                          className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                            currentImage === index
                              ? "border-primary"
                              : "border-border"
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${selectedProject.title} ${
                              index + 1
                            }`}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      )
                    )}
                  </div>
                )}

            </div>
          </div>
        </div>
      )}
    </>
  );
}