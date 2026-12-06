import { PROJECTS } from '../data/portfolio';
import { useReveal } from '../hooks/useMotion';

function ProjectCard({ project, index, featured = false }) {
  return (
    <article className={`project-card ${featured ? 'project-card--featured' : ''}`}>
      <div className="project-card-head">
        <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
        <div className="project-meta">
          <h3>{project.title}</h3>
          {project.date && <span>{project.date}</span>}
        </div>
        {project.flagship && <span className="project-badge">Flagship</span>}
      </div>

      <div className={`project-media ${project.imageTone === 'dark' ? 'project-media--dark' : ''}`}>
        {project.image ? (
          <img
            className="project-image"
            src={project.image}
            alt={project.imageAlt || `${project.title} project image`}
            loading="lazy"
          />
        ) : (
          <div className={`project-art ${project.artStyle ? `project-art--${project.artStyle}` : ''}`}>
            <span className="project-art-title">{project.artLabel || project.title}</span>
            {project.artKicker && <span className="project-art-kicker">{project.artKicker}</span>}
          </div>
        )}
      </div>

      {project.description && <p className="project-desc">{project.description}</p>}

      {project.tags?.length > 0 && (
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      )}

      {project.url && (
        <span className="project-link">
          {project.linkLabel || 'Open project'}
          <svg viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 8L8 2M8 2H3M8 2V7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </article>
  );
}

function ProjectLink({ project, index, featured = false }) {
  const card = <ProjectCard project={project} index={index} featured={featured} />;
  if (!project.url) return <div className="project-link-wrap">{card}</div>;

  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-link-wrap" data-cursor="View">
      {card}
    </a>
  );
}

export default function Projects() {
  const { ref, visible } = useReveal(0.08);
  const flagship = PROJECTS.find((project) => project.flagship);
  const rest = PROJECTS.filter((project) => !project.flagship);

  return (
    <section id="work" className="section projects-section" ref={ref}>
      <div className={`section-inner ${visible ? 'is-visible' : ''}`}>
        <div className="section-head reveal-item">
          <p className="section-eyebrow">Selected Work</p>
          <h2 className="section-title">Projects built with intention</h2>
        </div>

        {flagship && (
          <div className="project-featured reveal-item">
            <ProjectLink project={flagship} index={0} featured />
          </div>
        )}

        <div className="projects-strip">
          {rest.map((project, index) => (
            <div key={project.id} className="reveal-item projects-strip-item">
              <ProjectLink project={project} index={index + 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
