import wukong from './assets/wukong.png';
import doom from './assets/doom.png';
import witcher from './assets/witcher.png';
import tlou from './assets/lastofus.png';

export interface RecentGame {
  id: string;
  title: string;
  meta: string;
  progress: number;
  image: string;
  /** Doom cover is placed 3px lower than the others in the Figma layout. */
  imageShifted?: boolean;
}

export interface RecommendedGame {
  id: string;
  title: string;
  meta: string;
  image: string;
  added: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  text: string;
  meta: string;
  image: string;
}

export const hero = {
  eyebrow: 'CONTINUE WHERE YOU LEFT OFF',
  title: 'Black Myth: Wukong',
  meta: 'Action RPG · 42 h played · Last played yesterday',
  chapter: 'Chapter 3 of 6',
  progress: 48,
  image: wukong,
};

export const recentGames: RecentGame[] = [
  { id: 'doom', title: 'Doom: The Dark Ages', meta: 'Shooter · 24 h played', progress: 72, image: doom, imageShifted: true },
  { id: 'witcher', title: 'The Witcher 3: Wild Hunt', meta: 'RPG · 12 h played', progress: 35, image: witcher },
  { id: 'tlou', title: 'The Last of us 2', meta: 'Survival horror · 8 h played', progress: 90, image: tlou },
];

export const recommendedGames: RecommendedGame[] = [
  { id: 'disco', title: 'Disco Elysium', meta: 'RPG · Matches your mood: story-driven', image: tlou, added: true },
  { id: 'stardew', title: 'Stardew Valley', meta: 'Simulation · Matches your mood: cozy', image: wukong, added: false },
  { id: 'hades', title: 'Hades II', meta: 'Roguelike · Based on your library', image: doom, added: false },
];

export const news: NewsItem[] = [
  {
    id: 'latest',
    title: 'Latest news',
    text: 'Major update adds new areas, bosses and quality-of-life fixes to games in your library.',
    meta: '2 hours ago',
    image: witcher,
  },
  {
    id: 'events',
    title: 'Upcoming events',
    text: 'Game showcase livestream starts on Friday. Set a reminder to see new release dates.',
    meta: 'Fri, 20:00',
    image: tlou,
  },
];

export const footerColumns = [
  { title: 'GameOS', lines: ['Your games, backlog and AI hints', 'in one place'] },
  { title: 'Platform', lines: ['Library', 'Store'] },
  { title: 'Support', lines: ['Help center', 'Contact us'] },
  { title: 'Legal', lines: ['Privacy policy', 'Terms of use'] },
];
