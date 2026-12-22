import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MdOutlineKeyboardDoubleArrowLeft, MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { projects } from "../mockData/data";

const ProjectCard = ({ project }) => (
  <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-xl">
    <div className={`relative flex aspect-16/10 items-center justify-center overflow-hidden bg-linear-to-br ${project.artwork} p-6`}>
      <div aria-hidden="true" className="absolute -left-10 -top-12 h-40 w-40 rounded-full border border-white/15" />
      <div aria-hidden="true" className="absolute -bottom-16 -right-8 h-48 w-48 rounded-full border border-white/15" />
      <div className="relative w-full max-w-xs overflow-hidden rounded-lg bg-white/95 shadow-xl">
        <div aria-hidden="true" className="flex h-6 items-center gap-1.5 border-b border-slate-200 px-3">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        </div>
        <div className="space-y-3 p-4">
          <div className="h-2 w-2/5 rounded-full bg-slate-700/80" />
          <div className="grid grid-cols-[1.1fr_0.9fr] gap-3">
            <div className="space-y-2 py-1">
              <div className="h-2 rounded-full bg-slate-200" />
              <div className="h-2 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-3 h-5 w-2/5 rounded bg-slate-700" />
            </div>
            <div aria-hidden="true" className="h-16 rounded-md bg-slate-200" />
          </div>
        </div>
      </div>
      <span className="absolute right-3 top-3 rounded-md bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-white">{project.category}</span>
    </div>

    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <h2 className="text-lg font-bold leading-snug text-slate-900">{project.title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">{project.description}</p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label="Teknologi yang digunakan">
        {project.technologies.map((technology) => (
          <li key={`${project.id}-${technology}`} className="rounded-md border border-slate-300 bg-stone-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {technology}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

const Work = () => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const showPreviousProject = () => {
    setActiveProjectIndex((currentIndex) => (currentIndex - 1 + projects.length) % projects.length);
  };

  const showNextProject = () => {
    setActiveProjectIndex((currentIndex) => (currentIndex + 1) % projects.length);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="flex h-dvh snap-start items-center px-10 py-16 sm:px-8 sm:py-20 md:px-12 md:py-16 lg:px-20 [@media(max-height:44rem)]:py-4">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }} viewport={{ once: false, amount: 0.3 }} className="mb-3 text-center md:mb-8 md:text-left">
          <h1 id="work-title" className="text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
            Rencent Projects
          </h1>
          <p className="mt-1 text-sm leading-6 text-slate-500 sm:text-base">Beberapa proyek yang saya kerjakan.</p>
        </motion.div>

        <div className="hidden grid-cols-3 gap-5 md:grid lg:gap-6">
          {projects.map((project, index) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0, transition: { delay: index * 0.12, duration: 0.45, ease: "easeOut" } }} viewport={{ once: false, amount: 0.3 }} className="min-w-0">
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        <div className="relative mx-auto max-w-md md:hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={projects[activeProjectIndex].id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2, ease: "easeOut" }}>
              <ProjectCard project={projects[activeProjectIndex]} />
            </motion.div>
          </AnimatePresence>
          <button
            type="button"
            onClick={showPreviousProject}
            aria-label="Proyek sebelumnya"
            className="absolute left-0 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-700/69 p-2 text-xl text-white/70 hover:text-white shadow-lg transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 duration-300"
          >
            <MdOutlineKeyboardDoubleArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNextProject}
            aria-label="Proyek berikutnya"
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-1/2 rounded-full bg-slate-700/60 p-2 text-xl text-white/70 hover:text-white shadow-lg transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 duration-300"
          >
            <MdOutlineKeyboardDoubleArrowRight aria-hidden="true" />
          </button>
          <p className="mt-3 text-center text-sm font-medium text-slate-500" aria-live="polite">
            {activeProjectIndex + 1} / {projects.length}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Work;
