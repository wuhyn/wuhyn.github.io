import { site } from '../data/site';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <p className="footer__note">
          &copy; {new Date().getFullYear()} {site.name}. Built with React and Vite.
        </p>
        <ul className="footer__links">
          {site.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
