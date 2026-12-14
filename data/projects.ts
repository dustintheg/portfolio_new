export type ProjectKind = 'cover' | 'creative' | 'physical' | 'app';

export type Project = {
  slug: string;
  title: string;
  category: string;
  kind: ProjectKind;
  image?: string;
  external?: string;
  object?: 'award' | 'box' | 'both';
  description?: string;
};

const asset = (path: string) => '/portfolio_new/assets/images/' + path;
const optimizedAsset = (path: string) => '/portfolio_new/assets/images/optimized/' + path;

const coverData: Array<[string, string, string]> = [
  ['KEINE ZEIT', 'cover-1.jpg', 'https://open.spotify.com/intl-de/track/3BCAeFl6Td3nCGBU2EvaU9?si=a45ccccfed964780'],
  ['AIRBNB', 'cover-2.jpg', 'https://open.spotify.com/intl-de/track/2aMdP5JERlZpGqOO1cGn66?si=863c960024894c12'],
  ['EVERYTHINGS PURPLE 2', 'cover-3.jpg', 'https://open.spotify.com/intl-de/album/47a4kY8Uay7LAxtBwAIRFc?si=3KDz6knZQ8O_xgWVrFwQlA'],
  ['EIGENTLICH TOT', 'cover-4.jpg', 'https://open.spotify.com/intl-de/track/4IyWigl0p3RoLbgItkG4RD?si=5449fe1a430b4ca2'],
  ['IRGENDWIE', 'cover-5.jpg', 'https://open.spotify.com/track/6LzDR9u3l8RGC9YCizbEVC?si=VdTq5WdZSOWdmRHL6FRqQA'],
  ['ECHTE LOVE', 'cover-6.jpg', 'https://open.spotify.com/intl-de/track/3F4WrtfP3UMC43bVPUDlMi?si=bd9e818aa081454f'],
  ['K TATTOO', 'cover-7.jpg', 'https://open.spotify.com/intl-de/track/1bWiYJGbgM0ZYG68HYMuyv?si=ac0de2ec773a4f60'],
  ['Nicht verdient', 'cover-8.jpg', 'https://open.spotify.com/intl-de/track/3n33aUP9BbYXhnGfsV8Ska?si=3f6a77a7ae4148a8'],
  ['Life Changed', 'cover-9.jpg', 'https://open.spotify.com/intl-de/album/46lZW3KZ9JzUEjVx92iKqe?si=AFH-3Y0CT7iTMF1Gytbeeg'],
  ['Stolz', 'cover-10.jpg', 'https://open.spotify.com/intl-de/track/6vId7m6K9nBDvlopQEJByV?si=0afe90fc955c494c'],
  ['ATM', 'cover-11.jpg', 'https://open.spotify.com/intl-de/track/0fE7gTsAN3jSYbFacKOE2e?si=cd7037147f07479b'],
  ['Benzo Diaries', 'cover-12.jpg', 'https://open.spotify.com/intl-de/album/2ojV7qjQ8TrBUZCnr1U5P1?si=iS6dpQLZQPCcdsEvfeV-HQ']
];

export const coverProjects: Project[] = coverData.map(([title, filename, external], index) => ({
  slug: 'cover-' + (index + 1),
  title,
  category: 'Cover Design',
  kind: 'cover',
  image: asset(filename),
  external
}));

export const creativeProjects: Project[] = [
  { slug: 'stadtwerke-iserlohn', title: 'Stadtwerke Iserlohn', category: 'Campaign Design', kind: 'creative', image: optimizedAsset('stadtwerke-iserlohn-creative.jpg') },
  { slug: 'gepps', title: 'GEPPS', category: 'Visual Design', kind: 'creative', image: optimizedAsset('creative5.jpg') },
  { slug: 'noelie', title: 'NOELIE', category: 'Art Direction', kind: 'creative', image: optimizedAsset('creative3.jpg') },
  { slug: 'qlf', title: 'QLF', category: 'Campaign Visual', kind: 'creative', image: optimizedAsset('creative2.jpg') },
  { slug: 'apart', title: 'APART', category: 'Editorial Design', kind: 'creative', image: optimizedAsset('creative1.jpg') }
];

export const aiCampaignProjects: Project[] = [
  { slug: 'ai-campaign-allover', title: 'Allover', category: 'AI Campaign', kind: 'creative', image: optimizedAsset('ai-campaign/allover.jpg') },
  { slug: 'ai-campaign-kleiderstange', title: 'Kleiderstange', category: 'AI Campaign', kind: 'creative', image: optimizedAsset('ai-campaign/kleiderstange.jpg') },
  { slug: 'ai-campaign-logo-shot', title: 'Logo Shot', category: 'AI Campaign', kind: 'creative', image: optimizedAsset('ai-campaign/logo-shot.jpg') },
  { slug: 'ai-campaign-bag', title: 'Bag', category: 'AI Campaign', kind: 'creative', image: optimizedAsset('ai-campaign/bag.jpg') }
];

export const physicalProjects: Project[] = [
  {
    slug: 'gold-award-ordentlich',
    title: '„Ordentlich“',
    category: 'Gold Award',
    kind: 'physical',
    object: 'award',
    description: 'Konzeption und Gestaltung des Awards und Coverdesign.'
  },
  {
    slug: 'drug-related-lifestyle',
    title: 'Drug Related Lifestyle',
    category: 'Album Deluxe Box',
    kind: 'physical',
    object: 'box',
    description: 'Packaging Design & Art Direction.'
  }
];

export const appProject: Project = {
  slug: 'astrohabit',
  title: 'AstroHabit',
  category: 'Selbst programmierte App',
  kind: 'app',
  image: optimizedAsset('App_Screenshot.jpg'),
  external: 'https://apps.apple.com/de/app/astrohabit-routine-tracker/id6758913707',
  description: 'AstroHabit ist ein Habit Tracker, den ich mithilfe von KI programmiert und designt habe. Die App ist im App Store von Apple verfügbar und verbindet klare Routinen mit einer modernen, ruhigen User Experience.'
};

export const allProjects = [...physicalProjects, ...coverProjects, ...creativeProjects, ...aiCampaignProjects, appProject];

export function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}