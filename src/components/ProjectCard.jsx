import Reveal from './Reveal';
import './ProjectCard.css';

function ProjectCard({ project, delay = 0 }) {
  return (
    <Reveal as="article" className="card" delay={delay}>
      <div className="card__top">
        <h3 className="card__title">{project.title}</h3>
        <span className="card__year">{project.year}</span>
      </div>

      <p className="card__blurb">{project.blurb}</p>

      <ul className="card__tags">
        {project.tags.map((tag) => (
          <li key={tag} className="pill">
            {tag}
          </li>
        ))}
      </ul>

      <div className="card__links">
        <a
          className="card__link"
          href={project.repo}
          target="_blank"
          rel="noreferrer"
        >
          Source
          <span aria-hidden="true">&#8599;</span>
          <span className="card__sr">for {project.title} on GitHub</span>
        </a>
        {project.demo ? (
          <a
            className="card__link"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
          >
            Live demo
            <span aria-hidden="true">&#8599;</span>
            <span className="card__sr">of {project.title}</span>
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}

export default ProjectCard;
