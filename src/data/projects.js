// Each project may also carry a `demo` URL; cards render the link only when present.
export const projects = [
  {
    slug: 'odin-recipes',
    title: 'Odin Recipes',
    year: '2023',
    blurb:
      'A small recipe site built from semantic HTML alone — the exercise that made document structure, links and images click for me.',
    tags: ['HTML5', 'Semantics', 'Accessibility'],
    repo: 'https://github.com/wuhyn/odin-recipes',
    featured: true,
  },
  {
    slug: 'odin-landing-page',
    title: 'Landing Page',
    year: '2023',
    blurb:
      'A full marketing page rebuilt from a design mockup: hero, feature grid, quote block and call to action, laid out with Flexbox.',
    tags: ['CSS', 'Flexbox', 'Layout'],
    repo: 'https://github.com/wuhyn/odin-landing-page',
    featured: true,
  },
  {
    slug: 'odin-etch-a-sketch',
    title: 'Etch A Sketch',
    year: '2023',
    blurb:
      'A browser drawing pad with a resizable grid, colour and rainbow modes — DOM generation and pointer events without a framework.',
    tags: ['JavaScript', 'DOM', 'Events'],
    repo: 'https://github.com/wuhyn/odin-etch-a-sketch',
    featured: true,
  },
  {
    slug: 'odin-sign-up-form',
    title: 'Sign-up Form',
    year: '2023',
    blurb:
      'A sign-up flow with live client-side validation, focus states and error messaging that reads well with a screen reader.',
    tags: ['Forms', 'Validation', 'CSS'],
    repo: 'https://github.com/wuhyn/odin-sign-up-form',
    featured: true,
  },
  {
    slug: 'personal-site',
    title: 'This Site',
    year: '2026',
    blurb:
      'A React and Vite portfolio built on design tokens, with a themed dark mode, motion that respects your settings, and no UI library.',
    tags: ['React', 'Vite', 'Design tokens'],
    repo: 'https://github.com/wuhyn/wuhyn.github.io',
    featured: true,
  },
];
