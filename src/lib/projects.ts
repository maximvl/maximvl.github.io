export interface Project {
  name: string;
  href: string;
  /** One-line summary shown under the project name. */
  description: string;
  /** Where the project lives, shown under its name. */
  location: string;
  /** Two-letter monogram used on the card. */
  mark: string;
  /** Card accent colour. */
  accent: string;
  /** External projects open in a new tab. */
  external?: boolean;
}

/**
 * The project index. Internal entries use a relative URL so the site keeps
 * working if it is ever served from a sub-path.
 */
export const projects: Project[] = [
  {
    name: 'Loto',
    href: 'https://mapcar.alwaysdata.net/loto',
    description: 'Multi-chat lottery for streamers, with tickets, draws and live barrel tracking.',
    location: 'mapcar.alwaysdata.net',
    mark: 'LO',
    accent: '#c8a24a',
    external: true
  },
  {
    name: 'Turnir',
    href: 'https://mapcar.alwaysdata.net/turnir',
    description: 'Voting tool for streamers and their chat to choose items across interactive rounds.',
    location: 'mapcar.alwaysdata.net',
    mark: 'TU',
    accent: '#7ea6e0',
    external: true
  },
  {
    name: 'Events',
    href: 'https://whenis.app',
    description: 'Countdowns to upcoming game, film and event releases.',
    location: 'whenis.app',
    mark: 'EV',
    accent: '#38b6a6',
    external: true
  },
  {
    name: 'EventLab Team',
    href: 'https://eventlab.dev/',
    description: 'Gaming tournament platform for streamers and viewers.',
    location: 'eventlab.dev',
    mark: 'EL',
    accent: '#b98be0',
    external: true
  },
  {
    name: 'Path of Exile',
    href: 'poe/',
    description: 'Searchable databases for Eldritch and corrupted implicit modifiers.',
    location: '/poe/',
    mark: 'PO',
    accent: '#c8a24a'
  }
];
