import type { Project } from "@/data/projects";
import { Boxes } from "lucide-react";


type Props = {
  project: Project;
  className?: string;
  eager?: boolean;
};

/**
 * Screenshot when there is one; otherwise a schematic cover listing the
 * project's modules (clearly not a screenshot).
 */
const ProjectCover = ({ project, className = "", eager = false }: Props) => {
  if (project.cover) {
    return (
      <div
        className={`relative overflow-hidden bg-black ${className}`}
      >
        <img
          src={project.cover}
          alt={`Captura de tela do projeto ${project.title}`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#070d18] via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#06101f] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.07)_1px,transparent_1px)] bg-size-[22px_22px]" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="relative flex h-full flex-col justify-center gap-4 p-6 sm:p-8">
        <div className="flex items-center gap-3 text-blue-200">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-300/30 bg-blue-500/15">
            <Boxes size={20} />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-blue-200/80">
            módulos
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {project.coverModules?.map((module) => (
            <span
              key={module}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-[11px] text-zinc-300 sm:text-xs"
            >
              {module}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCover;
