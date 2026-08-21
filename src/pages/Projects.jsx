import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import './Home.css';

function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Archive"
      title="Projects"
      lede="Everything I have shipped publicly, newest first. Each one taught me something I still use."
      className="page"
    >
      <div className="grid grid--cards">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} delay={(index % 3) * 90} />
        ))}
      </div>
    </Section>
  );
}

export default Projects;
