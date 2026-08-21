import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { projects } from '../data/projects';
import { site, skills } from '../data/site';
import './Home.css';

function Home() {
  const featured = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <>
      <Hero />

      <Section
        id="work"
        eyebrow="Selected work"
        title="Things I have built"
        lede="A few projects that show how I think about structure, state and the small details in between."
      >
        <div className="grid grid--cards">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} delay={index * 90} />
          ))}
        </div>

        <Reveal className="section__more" delay={120}>
          <Link className="button button--ghost" to="/projects">
            See all projects
          </Link>
        </Reveal>
      </Section>

      <Section
        id="skills"
        eyebrow="Toolkit"
        title="What I work with"
        lede="Comfortable across the front end, and happiest where design and implementation meet."
      >
        <div className="grid grid--skills">
          {skills.map((group, index) => (
            <Reveal key={group.title} className="skill" delay={index * 90}>
              <h3 className="skill__title">{group.title}</h3>
              <ul className="skill__list">
                {group.items.map((item) => (
                  <li key={item} className="pill">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's build something">
        <Reveal className="callout" delay={80}>
          <p className="callout__text">
            I&rsquo;m always up for a conversation about front-end work, a role, or a
            project you have in mind. The fastest way to reach me is email.
          </p>
          <div className="callout__actions">
            <a className="button" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a
              className="button button--ghost"
              href="https://github.com/wuhyn"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

export default Home;
