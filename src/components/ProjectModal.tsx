import React, { useEffect } from 'react';
import { ProjectItem, CONTACT_INFO } from '../data/portfolioData';
import { ResilientImage } from './CollageVectorArt';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (id: ProjectItem['id']) => void;
  allProjects: ProjectItem[];
  onInquire: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
  onInquire,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant shadow-xl flex flex-col">
        <div className="relative h-64 sm:h-72 bg-light-surface-container-low shrink-0">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant shadow-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-light-secondary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-body text-xs text-light-secondary tracking-wide">
              {project.kicker} · {project.year}
            </span>
            <h3 id="modal-title" className="font-headline text-3xl sm:text-[36px] sm:leading-[42px] text-light-primary">
              {project.title}
            </h3>
          </div>

          <p className="font-body text-sm sm:text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
            {project.caseStudyDesc}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-light-outline-variant/70">
            <div>
              <h4 className="font-label text-xs text-light-primary mb-2">Deliverables</h4>
              <ul className="flex flex-col gap-1 font-body text-xs text-light-on-surface-variant">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-light-secondary shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-label text-xs text-light-primary mb-2">Color Palette & Tools</h4>
              <div className="flex items-center gap-2 mb-2.5">
                {project.palette.map((swatch) => (
                  <span
                    key={swatch.hex}
                    className="w-5 h-5 rounded-sm border border-light-outline-variant/60 shadow-xs"
                    style={{ backgroundColor: swatch.hex }}
                    title={`${swatch.name} (${swatch.hex})`}
                  />
                ))}
              </div>
              <p className="font-body text-xs text-light-on-surface-variant">
                {project.tools.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject.id)}
                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container text-light-primary px-3 py-1.5 font-label text-xs hover:bg-light-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_back
                </span>
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject.id)}
                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container text-light-primary px-3 py-1.5 font-label text-xs hover:bg-light-secondary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Project Inquiry: ${project.title}`)}`}
                onClick={(e) => {
                  e.preventDefault();
                  onInquire(project.title);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-label text-sm hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  mail
                </span>
                <span>Inquire About Similar Work</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
