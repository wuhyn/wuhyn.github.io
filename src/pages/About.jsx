import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { site, skills } from '../data/site';
import './About.css';
import './Home.css';

function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={`Hi, I'm ${site.name}`}
      lede={`${site.role} in ${site.location}.`}
      className="page"
    >
      <div className="about">
        <Reveal className="prose">
          {site.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <p>
            The best way to reach me is{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>, or you can browse
            what I&rsquo;m building on{' '}
            <a href="https://github.com/wuhyn" target="_blank" rel="noreferrer">
              GitHub
            </a>
            .
          </p>
        </Reveal>

        <Reveal className="about__aside" delay={120}>
          <h3 className="about__aside-title">At a glance</h3>
          <dl className="about__facts">
            <div>
              <dt>Based in</dt>
              <dd>{site.location}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Front-end engineering</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{site.status}</dd>
            </div>
          </dl>
          <ul className="skill__list about__tags">
            {skills.flatMap((group) => group.items).slice(0, 8).map((item) => (
              <li key={item} className="pill">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

export default About;
