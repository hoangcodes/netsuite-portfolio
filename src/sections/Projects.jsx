import { projects } from '@/data/projects.js'
import ProjectCard from '@/components/ui/ProjectCard.jsx'

export default function Projects() {
  if (projects.length === 0) return null

  return (
    <section id="projects" className="py-8 border-t border-line">
      <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
        Projects
      </h2>
      {/* Single vertical column, uzu.works style. */}
      <div className="mt-6 space-y-8">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}
