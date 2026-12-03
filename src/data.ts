import wukong from './assets/wukong.png';
import wukongCard from './assets/wukong-card.png';
import doom from './assets/doom.png';
import witcher from './assets/witcher.png';
import tlou from './assets/lastofus.png';
import backlogHades2 from './assets/backlog-hades2.png';
import backlogCyberpunk from './assets/backlog-cyberpunk.png';
import backlogControl from './assets/backlog-control.png';
import backlogElden from './assets/backlog-elden.png';

export interface RecentGame {
  id: string;
  title: string;
  meta: string;
  progress: number;
  image: string;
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
  { id: 'stardew', title: 'Stardew Valley', meta: 'Simulation · Matches your mood: cozy', image: wukongCard, added: false },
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

export type LibraryStatus = 'Playing' | 'Completed' | 'Backlog' | 'Wishlist';

export interface LibraryGame {
  id: string;
  title: string;
  meta: string;
  status: LibraryStatus;
  progress: number;
  image: string;
}

export const libraryGames: LibraryGame[] = [
  { id: 'doom', title: 'Doom: The Dark Ages', meta: 'Shooter · 24 h played', status: 'Playing', progress: 72, image: doom },
  { id: 'witcher', title: 'The Witcher 3: Wild Hunt', meta: 'RPG · 12 h played', status: 'Playing', progress: 35, image: witcher },
  { id: 'tlou2', title: 'The Last of Us Part II', meta: 'Survival horror · 26 h played', status: 'Completed', progress: 100, image: tlou },
  { id: 'wukong', title: 'Black Myth: Wukong', meta: 'Action RPG · 42 h played', status: 'Playing', progress: 48, image: wukongCard },
  { id: 'hades2', title: 'Hades II', meta: 'Roguelike · 0 h played', status: 'Backlog', progress: 0, image: tlou },
  { id: 'disco', title: 'Disco Elysium', meta: 'RPG · 31 h played', status: 'Completed', progress: 100, image: wukongCard },
  { id: 'stardew', title: 'Stardew Valley', meta: 'Simulation · 88 h played', status: 'Playing', progress: 64, image: doom },
  { id: 'hollow', title: 'Hollow Knight', meta: 'Metroidvania · 45 h played', status: 'Completed', progress: 100, image: witcher },
  { id: 'celeste', title: 'Celeste', meta: 'Platformer · 9 h played', status: 'Completed', progress: 100, image: wukongCard },
  { id: 'cyber', title: 'Cyberpunk 2077', meta: 'Action RPG · 0 h played', status: 'Backlog', progress: 0, image: tlou },
  { id: 'elden', title: 'Elden Ring', meta: 'Action RPG · 18 h played', status: 'Playing', progress: 22, image: doom },
  { id: 'hades', title: 'Hades', meta: 'Roguelike · 60 h played', status: 'Completed', progress: 100, image: witcher },
  { id: 'bg3', title: "Baldur's Gate 3", meta: 'RPG · 55 h played', status: 'Playing', progress: 40, image: witcher },
  { id: 'sekiro', title: 'Sekiro: Shadows Die Twice', meta: 'Action · 38 h played', status: 'Completed', progress: 100, image: wukongCard },
  { id: 'control', title: 'Control', meta: 'Action · 0 h played', status: 'Backlog', progress: 0, image: doom },
  { id: 'portal', title: 'Portal 2', meta: 'Puzzle · 8 h played', status: 'Completed', progress: 100, image: tlou },
];

export type BacklogPriority = 'High' | 'Medium' | 'Low';

export interface BacklogItem {
  id: string;
  num: number;
  title: string;
  genre: string;
  priority: BacklogPriority;
  hoursTobeat: string;
  image: string;
}

export interface WishlistItem {
  id: string;
  title: string;
  price: string;
  discount?: string;
  image: string;
}

export const backlogItems: BacklogItem[] = [
  { id: 'hades2', num: 1, title: 'Hades II', genre: 'Roguelike', priority: 'High', hoursTobeat: '~20 h to beat', image: backlogElden },
  { id: 'cyber', num: 2, title: 'Cyberpunk 2077', genre: 'Action RPG', priority: 'High', hoursTobeat: '~25 h to beat', image: backlogHades2 },
  { id: 'control', num: 3, title: 'Control', genre: 'Action', priority: 'Medium', hoursTobeat: '~12 h to beat', image: backlogCyberpunk },
  { id: 'elden', num: 4, title: 'Elden Ring', genre: 'Action RPG', priority: 'High', hoursTobeat: '~60 h to beat', image: backlogControl },
  { id: 'portal', num: 5, title: 'Portal 2', genre: 'Puzzle', priority: 'Low', hoursTobeat: '~8 h to beat', image: wukongCard },
  { id: 'disco', num: 6, title: 'Disco Elysium', genre: 'RPG', priority: 'Medium', hoursTobeat: '~25 h to beat', image: witcher },
];

export const wishlistItems: WishlistItem[] = [
  { id: 'silksong', title: 'Hollow Knight: Silksong', price: '€18.99', image: witcher },
  { id: 're4', title: 'Resident Evil 4', price: '€39.99', discount: '-73%', image: tlou },
  { id: 'hades', title: 'Hades', price: '€24.99', image: wukongCard },
  { id: 'bg3', title: "Baldur's Gate 3", price: '€59.99', discount: '-15%', image: witcher },
];

export interface StoreOffer {
  id: string;
  title: string;
  price: string;
  originalPrice: string;
  discount: string;
  image: string;
}

export interface StoreCollection {
  id: string;
  name: string;
  count: number;
  image: string;
}

export interface StoreNewRelease {
  id: string;
  title: string;
  genre: string;
  price: string;
  image: string;
}

export const storeFeatured = {
  title: 'Black Myth: Wukong',
  genre: 'Action RPG',
  status: 'Out now',
  price: '€59.99',
  discount: '-15%',
  image: wukong,
  imageMobile: wukongCard,
};

export const storeOffers: StoreOffer[] = [
  { id: 're4', title: 'Resident Evil 4', price: '€31.99', originalPrice: '€39.99', discount: '-20%', image: tlou },
  { id: 'hades', title: 'Hades', price: '€17.49', originalPrice: '€24.99', discount: '-30%', image: wukongCard },
  { id: 'cyber', title: 'Cyberpunk 2077', price: '€29.99', originalPrice: '€59.99', discount: '-50%', image: doom },
  { id: 'bg3', title: "Baldur's Gate 3", price: '€53.99', originalPrice: '€59.99', discount: '-10%', image: witcher },
];

export const storeCollections: StoreCollection[] = [
  { id: 'roguelikes', name: 'Roguelikes', count: 12, image: tlou },
  { id: 'rpgs', name: 'Story-rich RPGs', count: 18, image: doom },
  { id: 'cozy', name: 'Cozy games', count: 9, image: wukongCard },
];

export const storeNewReleases: StoreNewRelease[] = [
  { id: 'silksong', title: 'Hollow Knight: Silksong', genre: 'Metroidvania', price: '€19.99', image: witcher },
  { id: 'hades2', title: 'Hades II', genre: 'Roguelike', price: '€29.99', image: tlou },
  { id: 'control', title: 'Control', genre: 'Action', price: '€19.99', image: wukong },
  { id: 'portal2', title: 'Portal 2', genre: 'Puzzle', price: '€9.99', image: doom },
];

export const footerColumns = [
  { title: 'GameOS', lines: ['Your games, backlog and AI hints', 'in one place'] },
  { title: 'Platform', lines: ['Library', 'Store'] },
  { title: 'Support', lines: ['Help center', 'Contact us'] },
  { title: 'Legal', lines: ['Privacy policy', 'Terms of use'] },
];
