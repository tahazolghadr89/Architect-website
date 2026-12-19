import { projects } from '../data/content';
import { ArrowUpRight } from './Icons';
import { Reveal } from './Reveal';

interface ProjectsProps {
  onOpenProject: (index: number) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__main">
            <Reveal>
              <p className="eyebrow">Selected Projects</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="projects-title" className="section-title">
                Spaces that speak our design language.
              </h2>
            </Reveal>
          </div>

          <Reveal className="section-head__aside" delay={150}>
            <p className="lead">
              A selection of recent residences and interiors &mdash; each one shaped by its
              setting, its people and an obsession with detail.
            </p>
            <button
              type="button"
              className="btn btn--outline gold-sweep"
              onClick={() => onOpenProject(0)}
            >
              Explore All Projects
              <ArrowUpRight size={17} />
            </button>
          </Reveal>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 85}>
              <article className="project-card">
                <button
                  type="button"
                  className="project-card__media"
                  onClick={() => onOpenProject(index)}
                  aria-label={`View project: ${project.title}, ${project.location}`}
                >
                  <img
                    src={project.image}
                    srcSet={project.srcSet}
                    sizes="(min-width: 1101px) 24vw, (min-width: 641px) 46vw, 92vw"
                    alt={project.alt}
                    width={880}
                    height={1174}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-card__veil" aria-hidden="true" />
                  <span className="project-card__tag">{project.category}</span>
                  <span className="project-card__view" aria-hidden="true">
                    View Project
                    <ArrowUpRight size={16} />
                  </span>
                </button>

                <div className="project-card__caption">
                  <div>
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__meta">
                      {project.location} &middot; {project.year}
                    </p>
                  </div>
                  <span className="project-card__num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
