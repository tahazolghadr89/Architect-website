import { useEffect, useId } from 'react';
import { projects } from '../data/content';
import { ArrowLeft, ArrowRight, MapPinIcon } from './Icons';
import { Modal } from './Modal';

interface ProjectModalProps {
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

export function ProjectModal({ index, onChange, onClose }: ProjectModalProps) {
  const titleId = useId();
  const total = projects.length;
  const open = index !== null;
  const project = index !== null ? projects[index] : null;

  useEffect(() => {
    if (index === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChange((index + 1) % total);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChange((index - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [index, onChange, total]);

  const previousIndex = index !== null ? (index - 1 + total) % total : 0;
  const nextIndex = index !== null ? (index + 1) % total : 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="project-modal-panel"
      overlayClassName="modal--project"
      closeLabel="Close project"
    >
      {project && index !== null && (
        <div className="project-modal">
          <div className="project-modal__media">
            <img
              key={project.id}
              src={project.image}
              srcSet={project.srcSet}
              sizes="(max-width: 900px) 100vw, 55vw"
              alt={project.alt}
              width={880}
              height={1174}
              loading="lazy"
              decoding="async"
            />
            <span className="project-modal__tag">{project.category}</span>
          </div>

          <div className="project-modal__content">
            <p className="eyebrow">
              Project 0{index + 1} / 0{total}
            </p>
            <h2 id={titleId} className="project-modal__title">
              {project.title}
            </h2>
            <p className="project-modal__location">
              <MapPinIcon size={16} />
              {project.location}
            </p>
            <p className="project-modal__desc">{project.description}</p>

            <dl className="project-modal__meta">
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>{project.area}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>{project.scope}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
            </dl>

            <div className="project-modal__nav">
              <button
                type="button"
                className="circle-btn"
                aria-label={`Previous project: ${projects[previousIndex].title}`}
                onClick={() => onChange(previousIndex)}
              >
                <ArrowLeft size={19} />
              </button>

              <span className="project-modal__counter" aria-hidden="true">
                <strong>0{index + 1}</strong>
                <span />
                0{total}
              </span>

              <button
                type="button"
                className="circle-btn"
                aria-label={`Next project: ${projects[nextIndex].title}`}
                onClick={() => onChange(nextIndex)}
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
