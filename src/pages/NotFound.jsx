import { Link } from 'react-router-dom';
import Section from '../components/Section';
import './Home.css';

function NotFound() {
  return (
    <Section
      id="not-found"
      eyebrow="404"
      title="This page went missing"
      lede="The link may be out of date, or the page has moved somewhere else."
      className="page"
    >
      <Link className="button" to="/">
        Back to home
      </Link>
    </Section>
  );
}

export default NotFound;
