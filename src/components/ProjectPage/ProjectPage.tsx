import { getProject, projects } from "@/data/projects";
import { m } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Info,
} from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { accentStyles } from "../Projects/accent";
import ProjectCover from "../Projects/ProjectCover";
import NotFound from "../NotFound/NotFound";

const DEFAULT_TITLE = "Gabriel Boff - Desenvolvedor Full Stack";

const ProjectPage = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (project) {
      document.title = `${project.title} | Gabriel Boff`;
    }
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const accent = accentStyles[project.accent];
  const currentIndex = projects.indexOf(project);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="mx-auto w-full max-w-4xl px-2 pt-24 pb-20 text-slate-100 sm:px-4">
      <Link
        to="/#projetos"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft size={16} /> Voltar para projetos
      </Link>

      <m.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-6"
      >
        <span
          className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${accent.chip}`}
        >
          {project.status}
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>
        <p className={`mt-3 text-lg font-medium sm:text-xl ${accent.text}`}>
          {project.subtitle}
        </p>
        <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
          {project.summary}
        </p>
      </m.header>

      {project.disclaimer && (
        <aside
          role="note"
          className="mt-8 flex gap-3 rounded-2xl border border-amber-300/30 bg-amber-400/8 p-4 text-sm leading-relaxed text-amber-100 sm:p-5"
        >
          <Info size={20} className="mt-0.5 shrink-0 text-amber-300" />
          <p>
            <strong className="font-semibold">Aviso: </strong>
            {project.disclaimer}
          </p>
        </aside>
      )}

      <ProjectCover
        project={project}
        eager
        className={`mt-8 aspect-video rounded-3xl border ${accent.ring} ${accent.glow}`}
      />

      <dl className="mt-8 grid grid-cols-1 gap-4 rounded-3xl border border-white/10 bg-white/3 p-5 sm:grid-cols-3 sm:p-6">
        <div>
          <dt className="text-xs uppercase tracking-wider text-zinc-500">Ano</dt>
          <dd className="mt-1 text-sm font-medium text-zinc-200">{project.year}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs uppercase tracking-wider text-zinc-500">Meu papel</dt>
          <dd className="mt-1 text-sm font-medium text-zinc-200">{project.role}</dd>
        </div>
        <div className="sm:col-span-3">
          <dt className="text-xs uppercase tracking-wider text-zinc-500">Stack</dt>
          <dd className="mt-2 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </dd>
        </div>
        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-3 sm:col-span-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-semibold tracking-wider text-white transition hover:bg-indigo-400"
              >
                {link.label.toUpperCase()}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        )}
      </dl>

      {project.timeline && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Linha do tempo</h2>
          <ol className="mt-6 space-y-6 border-l border-white/10 pl-6">
            {project.timeline.map((entry) => (
              <li key={entry.date} className="relative">
                <span className="absolute -left-7.75 top-1.5 h-3 w-3 rounded-full border-2 border-[#0b0b0f] bg-blue-400" />
                <time className="font-mono text-xs uppercase tracking-wider text-blue-300">
                  {entry.date}
                </time>
                <p className="mt-1 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {entry.text}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {project.sections.map((section) => (
        <section key={section.title} className="mt-14">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{section.title}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-4 space-y-2.5">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-sm leading-relaxed text-zinc-300 sm:text-base"
                >
                  <ChevronRight size={18} className="mt-0.5 shrink-0 text-blue-400" />
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {nextProject && nextProject !== project && (
        <Link
          to={`/projetos/${nextProject.slug}`}
          className="group mt-16 flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/3 p-5 transition hover:border-white/25 sm:p-6"
        >
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-500">Próximo projeto</p>
            <p className="mt-1 text-lg font-bold text-white sm:text-xl">{nextProject.title}</p>
          </div>
          <ChevronRight className="shrink-0 text-blue-400 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </main>
  );
};

export default ProjectPage;
