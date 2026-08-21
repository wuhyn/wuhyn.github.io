import { Link } from 'react-router-dom';
import { site } from '../data/site';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero__inner">
        <p className="hero__status">
          <span className="hero__dot" aria-hidden="true" />
          {site.status}
        </p>

        <h1 id="hero-title" className="hero__title">
          I&rsquo;m {site.shortName}, a<br />
          <span className="hero__accent">{site.role}</span>
        </h1>

        <p className="hero__lede">{site.tagline}</p>

        <p className="hero__meta">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.6" />
          </svg>
          {site.location}
        </p>

        <div className="hero__actions">
          <Link className="button" to="/projects">
            View my work
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a className="button button--ghost" href={`mailto:${site.email}`}>
            Say hello
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
