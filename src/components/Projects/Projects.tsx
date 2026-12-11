import { projects } from "@/data/projects";
import { m } from "framer-motion";
import { ArrowUpRight, ChevronRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { accentStyles } from "./accent";
import ProjectCover from "./ProjectCover";

const regularCount = projects.filter((project) => !project.featured).length;

const Projects = () => {
  return (
    <section id="projetos" className="relative py-20 lg:py-28">
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-2 sm:px-4 lg:gap-14 lg:px-6">
        <div className="mx-auto w-full max-w-3xl text-center">
          <h2 className="bg-linear-to-r from-white to-blue-600 bg-clip-text text-4xl leading-normal font-extrabold text-transparent sm:text-5xl md:text-6xl lg:text-7xl">
            Projetos
          </h2>
          <p className="text-base text-zinc-400 sm:text-lg">
            O que construí, por que construí e o que aprendi no caminho.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const accent = accentStyles[project.accent];
            // Featured cards — and a lone regular card — use the full-width layout.
            const wide =
              project.featured ||
              (regularCount % 2 === 1 && index === projects.length - 1);
            // Featured with a screenshot: full-width banner on top, text below.
            const banner = project.featured && !!project.cover;

            return (
              <m.article
                key={project.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-[#070d18]/85 transition-colors hover:border-white/25 md:rounded-4xl ${accent.ring} ${accent.glow} ${
                  wide ? (banner ? "lg:col-span-2" : "lg:col-span-2 lg:flex-row") : ""
                }`}
              >
                <ProjectCover
                  project={project}
                  className={
                    banner
                      ? "aspect-video lg:aspect-[2/1]"
                      : wide
                      ? project.cover
                        ? "aspect-video lg:w-1/2 lg:self-center"
                        : "aspect-video lg:aspect-auto lg:w-1/2"
                      : "aspect-video"
                  }
                />

                <div
                  className={`flex flex-1 flex-col gap-4 p-5 sm:p-7 ${
                    banner
                      ? "lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-x-12 lg:p-10 [&>*]:lg:col-start-1 [&>ul]:lg:col-start-2 [&>ul]:lg:row-start-1 [&>ul]:lg:row-span-3 [&>ul]:lg:self-center"
                      : wide
                        ? "lg:justify-center lg:p-10"
                        : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-1 font-semibold text-amber-200">
                        <Star size={12} /> Destaque
                      </span>
                    )}
                    <span className={`rounded-full border px-2.5 py-1 font-medium ${accent.chip}`}>
                      {project.status}
                    </span>
                    <span className="text-zinc-500">{project.year}</span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className={`mt-1 text-sm font-medium ${accent.text}`}>
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {project.summary}
                  </p>

                  <ul className="space-y-1.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-1.5 text-sm text-zinc-400">
                        <ChevronRight size={16} className="mt-0.5 shrink-0 text-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      to={`/projetos/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-semibold tracking-wider text-white transition hover:bg-indigo-400"
                    >
                      ESTUDO DE CASO
                      <ChevronRight size={14} />
                    </Link>
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold tracking-wider text-zinc-200 transition hover:bg-white/10"
                      >
                        {link.label.toUpperCase()}
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>

                  {project.disclaimer && (
                    <p className="text-[11px] leading-snug text-zinc-500">
                      Conceito não-oficial, sem vínculo com a marca.
                    </p>
                  )}
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
