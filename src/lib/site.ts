import { Home, Building2, BatteryCharging, Wrench, type LucideIcon } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import heroImg from '@/assets/photos/hero-engineer-array.jpg';
import rooftopCarryImg from '@/assets/photos/rooftop-carry.jpg';
import rooftopInstallImg from '@/assets/photos/rooftop-install.jpg';
import rooftopPanelImg from '@/assets/photos/rooftop-panel.jpg';
import rooftopStandingImg from '@/assets/photos/rooftop-standing.jpg';
import houseInstallImg from '@/assets/photos/house-install.jpg';
import engineerTabletImg from '@/assets/photos/engineer-tablet.jpg';
import crewImg from '@/assets/photos/crew-flat-roof.jpg';
import technicianImg from '@/assets/photos/technician-panels.jpg';
import workerPanelsImg from '@/assets/photos/worker-panels.jpg';
import workerCheckImg from '@/assets/photos/worker-check.jpg';
import frameDetailImg from '@/assets/photos/frame-detail.jpg';
import panelCloseupImg from '@/assets/photos/panel-closeup.jpg';
import panelsSkyImg from '@/assets/photos/panels-sky.jpg';
import solarFarmImg from '@/assets/photos/solar-farm.jpg';
import snowFarmImg from '@/assets/photos/snow-farm.jpg';
import avatar1Img from '@/assets/photos/avatar-1.jpg';
import avatar2Img from '@/assets/photos/avatar-2.jpg';
import avatar3Img from '@/assets/photos/avatar-3.jpg';
import supportAgentImg from '@/assets/photos/support-agent.jpg';
import teamCeoImg from '@/assets/photos/team-ceo.jpg';
import teamInstallsImg from '@/assets/photos/team-installs.jpg';
import teamDesignImg from '@/assets/photos/team-design.jpg';
import teamCommercialImg from '@/assets/photos/team-commercial.jpg';

export const site = {
  name: 'LifeEnergy',
  tagline: 'Installation and maintenance of solar panels',
  phone: '+999 3265 464968',
  phoneHref: 'tel:+9993265464968',
  email: 'Lifenergy@Info.Com',
  address: '1234 Sydney Lake Street, 563 South Bend.',
  currency: '$',
  /** Canonical URL, used for share previews and the sitemap. */
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000',
  /**
   * Who designed and built this concept site. Fill these in to credit yourself in the footer
   * and on the "How it's built" page; leave empty to hide the credit.
   */
  builtBy: { name: 'Opemipo Roberts', url: '' },
};

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Projects', href: '/projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

/*
 * Photos are stored in src/assets/photos and served by the site itself (not hotlinked from Pexels),
 * so they always load and Next.js can resize them and add blurred placeholders.
 * Sources: Pexels and Unsplash (free to use). Each comment says what the photo actually shows.
 */
export const images = {
  hero: heroImg, // engineer in a hard hat inspecting a large panel array
  rooftopCarry: rooftopCarryImg, // installer carrying a panel up to a house roof
  rooftopInstall: rooftopInstallImg, // installer fitting a panel on a tiled house roof
  rooftopPanel: rooftopPanelImg, // installer holding a panel on a tiled roof
  rooftopStanding: rooftopStandingImg, // installer standing on a roof with a panel
  houseInstall: houseInstallImg, // installer placing a panel on a house roof edge
  engineerTablet: engineerTabletImg, // engineer with a tablet beside a solar array
  crew: crewImg, // crew installing panels on a flat roof
  technician: technicianImg, // technician in a hard hat working on panels
  workerPanels: workerPanelsImg, // worker in hi-vis beside rows of panels
  workerCheck: workerCheckImg, // worker in a hard hat checking a panel
  frameDetail: frameDetailImg, // gloved hand fixing a panel frame
  panelCloseup: panelCloseupImg, // close-up of solar cells
  panelsSky: panelsSkyImg, // panels under a blue sky with clouds
  solarFarm: solarFarmImg, // aerial rows of a solar farm
  snowFarm: snowFarmImg, // solar farm in snow with a wind turbine
  avatar1: avatar1Img, // client portrait
  avatar2: avatar2Img, // client portrait
  avatar3: avatar3Img, // client portrait
  supportAgent: supportAgentImg, // support team member
};

export type Stat = { value: number; decimals?: number; prefix?: string; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 3.5, decimals: 1, suffix: 'k+', label: 'Happy clients' },
  { value: 1400, suffix: '+', label: 'Systems installed' },
  { value: 20, suffix: '+', label: 'Industry awards' },
  { value: 93, suffix: '%', label: 'Positive feedback' },
];

export type Service = { title: string; desc: string; img: StaticImageData; icon: LucideIcon };

export const services: Service[] = [
  {
    title: 'Residential solar',
    desc: 'Rooftop systems sized to your household’s real usage, installed by certified crews.',
    img: images.rooftopInstall,
    icon: Home,
  },
  {
    title: 'Commercial & industrial',
    desc: 'Large-scale arrays that cut operating costs for offices, farms and factories.',
    img: images.engineerTablet,
    icon: Building2,
  },
  {
    title: 'Battery storage',
    desc: 'Store daytime energy and keep the lights on through evenings and outages.',
    img: images.panelsSky,
    icon: BatteryCharging,
  },
  {
    title: 'Maintenance & monitoring',
    desc: 'Cleaning, inspections and 24/7 performance monitoring to protect your output.',
    img: images.technician,
    icon: Wrench,
  },
];

export const steps = [
  { num: '01', title: 'Initial consultation', desc: 'We review your bills, roof and goals, then answer every question.', img: images.engineerTablet },
  { num: '02', title: 'System design', desc: 'Our engineers model sun exposure and design a system that fits.', img: images.panelCloseup },
  { num: '03', title: 'Install & activate', desc: 'A certified crew installs, tests and connects your system to the grid.', img: images.rooftopPanel },
  { num: '04', title: 'System monitoring', desc: 'We track performance and step in if anything drops below target.', img: images.workerCheck },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  place: string;
  year: number;
  img: StaticImageData;
  alt: string;
  summary: string;
  facts: Stat[];
  challenge: string;
  solution: string[];
  gallery: { img: StaticImageData; alt: string }[];
  quote: { text: string; name: string; role: string };
};

// Case studies. LifeEnergy is a fictional company: places, clients and figures are illustrative,
// but the numbers are internally consistent (panel count × 400 W = system size, and so on).
export const projects: Project[] = [
  {
    slug: 'maple-street-rooftop',
    title: 'Maple Street family home',
    category: 'Residential',
    place: 'Northfield',
    year: 2026,
    img: images.rooftopCarry,
    alt: 'Installer carrying a solar panel up to the roof of a family home',
    summary:
      'A 21-panel rooftop system for a family of five whose summer air-conditioning bills had doubled in three years.',
    facts: [
      { value: 8.4, decimals: 1, suffix: '\u00a0kW', label: 'System size' },
      { value: 82, suffix: '%', label: 'Lower power bill' },
      { value: 8.3, decimals: 1, suffix: '\u00a0t', label: 'CO₂ avoided a year' },
      { value: 2, suffix: '\u00a0days', label: 'On the roof' },
    ],
    challenge:
      'The roof faces east and west rather than north, with a chimney shading part of the west side every afternoon. A standard string system would have lost a large share of its output to that one shaded corner.',
    solution: [
      'We split the array across both roof faces so it generates from early morning to late afternoon, matching when the family actually uses power.',
      'Panel-level optimisers stop the chimney shade from dragging down the rest of the array, and the monitoring app shows each panel on its own.',
    ],
    gallery: [
      { img: images.rooftopPanel, alt: 'Installer positioning a panel on a tiled roof' },
      { img: images.houseInstall, alt: 'Panel being placed at the roof edge of the house' },
      { img: images.panelCloseup, alt: 'Close-up of the monocrystalline cells' },
    ],
    quote: {
      text: 'Our first summer bill after the install was the smallest we have had since we moved in. The app has turned into a family game of beating yesterday.',
      name: 'Priya N.',
      role: 'Homeowner',
    },
  },
  {
    slug: 'harrow-valley-solar-farm',
    title: 'Harrow Valley solar farm',
    category: 'Utility scale',
    place: 'Harrow Valley',
    year: 2025,
    img: images.solarFarm,
    alt: 'Aerial view of long rows of panels at a solar farm',
    summary:
      'Twelve thousand panels on unused grazing land, feeding the regional grid and a community energy co-op.',
    facts: [
      { value: 4.8, decimals: 1, suffix: '\u00a0MW', label: 'Peak capacity' },
      { value: 1300, suffix: '+', label: 'Homes powered' },
      { value: 5000, suffix: '\u00a0t', label: 'CO₂ avoided a year' },
      { value: 14, suffix: '\u00a0weeks', label: 'Build time' },
    ],
    challenge:
      'The site sits on clay that swells after heavy rain, and the landowner wanted to keep grazing sheep between the rows once the farm was running.',
    solution: [
      'Screw-pile foundations rated for the soil movement replaced concrete footings, cutting build time and leaving the land easy to restore.',
      'Rows are raised and spaced for grazing. The sheep keep the grass down, which removes most of the mowing from the maintenance plan.',
      'Single-axis trackers follow the sun across the sky, adding roughly a fifth more energy than fixed racking on the same land.',
    ],
    gallery: [
      { img: images.panelsSky, alt: 'Rows of panels under a blue sky' },
      { img: images.snowFarm, alt: 'The farm in winter with a wind turbine behind' },
      { img: images.engineerTablet, alt: 'Engineer checking output on a tablet' },
    ],
    quote: {
      text: 'They treated the land like it was theirs. Two years in, the sheep are fat and the co-op is paying dividends.',
      name: 'Tom Hadley',
      role: 'Landowner',
    },
  },
  {
    slug: 'northfield-distribution-centre',
    title: 'Northfield distribution centre',
    category: 'Commercial',
    place: 'Northfield',
    year: 2026,
    img: images.workerPanels,
    alt: 'Worker in hi-vis standing beside rows of rooftop panels',
    summary:
      'Eight hundred panels across a warehouse roof, sized to the forklift-charging load so almost every kilowatt-hour is used on site.',
    facts: [
      { value: 320, suffix: '\u00a0kW', label: 'System size' },
      { value: 67, prefix: '$', suffix: 'k', label: 'Saved a year' },
      { value: 314, suffix: '\u00a0t', label: 'CO₂ avoided a year' },
      { value: 4.1, decimals: 1, suffix: '\u00a0yrs', label: 'Payback' },
    ],
    challenge:
      'The warehouse runs around the clock and could not lose power or roof access during the install, and the roof sheeting was rated for a limited extra load.',
    solution: [
      'We installed in night shifts, one roof bay at a time, with the site team signing off each bay before the next opened.',
      'A lightweight rail-less mounting system kept the added load inside the roof rating without any structural work.',
    ],
    gallery: [
      { img: images.technician, alt: 'Technician in a hard hat working on panels' },
      { img: images.workerCheck, alt: 'Worker checking a panel connection' },
      { img: images.engineerTablet, alt: 'Engineer commissioning the system on a tablet' },
    ],
    quote: {
      text: 'We never lost an hour of operation, and the power bill now reads like a rounding error in summer.',
      name: 'Alicia Moreno',
      role: 'Facilities manager',
    },
  },
  {
    slug: 'ridgeway-workshop',
    title: 'Ridgeway workshop ground mount',
    category: 'Industrial',
    place: 'Ridgeway',
    year: 2025,
    img: images.frameDetail,
    alt: 'Gloved hand fixing a panel to its mounting frame',
    summary:
      'A ground-mounted array behind a metal-fabrication workshop whose welders run hardest in the middle of the day.',
    facts: [
      { value: 150, suffix: '\u00a0kW', label: 'System size' },
      { value: 375, suffix: '', label: 'Panels' },
      { value: 210, suffix: '\u00a0MWh', label: 'Generated a year' },
      { value: 3, suffix: '\u00a0weeks', label: 'Build time' },
    ],
    challenge:
      'The workshop roof was too old to carry panels, and the only open land was a sloping yard used for storing steel.',
    solution: [
      'We terraced the yard into two benches and built a steep-tilt ground frame, leaving a covered storage area underneath the panels.',
      'The array is sized to the midday welding load, and spare output on weekends charges the site’s electric forklifts.',
    ],
    gallery: [
      { img: images.crew, alt: 'Crew installing panels on a flat structure' },
      { img: images.workerCheck, alt: 'Worker in a hard hat checking a panel' },
      { img: images.panelsSky, alt: 'Completed panels under the sky' },
    ],
    quote: {
      text: 'We got a new roof for our steel stock and a smaller power bill out of the same project.',
      name: 'Dan Okafor',
      role: 'Owner, Ridgeway Fabrication',
    },
  },
  {
    slug: 'elm-court-upgrade',
    title: 'Elm Court system upgrade',
    category: 'Residential',
    place: 'South Bend',
    year: 2026,
    img: images.rooftopStanding,
    alt: 'Installer standing on a roof holding a new solar panel',
    summary:
      'Replacing a tired 12-year-old system with modern panels and a home battery, on the same roof space.',
    facts: [
      { value: 10.4, decimals: 1, suffix: '\u00a0kW', label: 'New system' },
      { value: 13.5, decimals: 1, suffix: '\u00a0kWh', label: 'Battery' },
      { value: 73, suffix: '%', label: 'More output' },
      { value: 3, suffix: '\u00a0days', label: 'Install' },
    ],
    challenge:
      'The original 6 kW system had faded with age, and the owners wanted backup power for medical equipment during outages.',
    solution: [
      'Higher-efficiency 400 W panels fit 10.4 kW onto the roof area that used to hold 6 kW.',
      'The battery keeps a reserve for the medical equipment and switches over automatically when the grid drops out.',
    ],
    gallery: [
      { img: images.rooftopInstall, alt: 'Installer fitting a new panel on the tiled roof' },
      { img: images.panelCloseup, alt: 'Close-up of the new high-efficiency cells' },
      { img: images.technician, alt: 'Technician finishing the install' },
    ],
    quote: {
      text: 'The power went out for six hours in the storm last month and we only noticed because the neighbours’ lights were off.',
      name: 'Margaret & Ken L.',
      role: 'Homeowners',
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const faqs = [
  {
    question: 'Can I get a free 3-month solar installation?',
    answer: 'Our onboarding packages offer flexible deferred financing and zero upfront charges for qualifying properties.',
  },
  {
    question: 'How long does an installation take?',
    answer: 'Most residential systems are installed in one to three days once permits are approved. We handle the paperwork for you.',
  },
  {
    question: 'How do you decide what system I need?',
    answer: 'We analyse sun exposure, seasonal roof shading and your historic energy usage using satellite mapping.',
  },
  {
    question: 'What do I need to apply?',
    answer: 'A copy of a recent utility bill and your property documents is all that is required to get started.',
  },
  {
    question: 'What does your cleaning and care policy cover?',
    answer: 'Our standard care plan includes twice-yearly panel cleaning, inspections and continuous remote monitoring.',
  },
];

export type Article = {
  slug: string;
  title: string;
  img: StaticImageData;
  alt: string;
  tag: string;
  date: string;
  read: string;
  excerpt: string;
  body: { heading?: string; paragraphs: string[] }[];
};

export const articles: Article[] = [
  {
    slug: 'cut-your-electricity-bill-with-rooftop-solar',
    title: 'Solar panels installed on homes to reduce electricity bills',
    img: images.houseInstall,
    alt: 'Installer placing a solar panel on the edge of a house roof',
    tag: 'Energy',
    date: 'Nov 18, 2026',
    read: '5 min read',
    excerpt: 'How much a rooftop system really saves, and the three things that decide it.',
    body: [
      {
        paragraphs: [
          'Most homeowners ask us the same first question: how much will I save? The honest answer is “it depends”, but it depends on only three things, and you can estimate all of them before anyone climbs a ladder.',
        ],
      },
      {
        heading: '1. How much of your solar power you use yourself',
        paragraphs: [
          'Every kilowatt-hour you use straight from the roof replaces one you would have bought at full price. Power you export earns a feed-in credit, which is usually worth far less. Households that are home during the day, or that move dishwashers, laundry and EV charging into daylight hours, save the most.',
        ],
      },
      {
        heading: '2. The size of the system',
        paragraphs: [
          'Bigger is not automatically better. We size systems to your daytime load plus a sensible share for export, which usually lands between 6 and 10 kW for a family home. Oversizing mostly increases the share you export at the lower rate.',
        ],
      },
      {
        heading: '3. Your roof',
        paragraphs: [
          'North-facing roofs (south-facing in the northern hemisphere) produce the most over a day, but east–west splits are often better matched to morning and evening use. Shade matters more than direction: a single shaded panel can drag down a whole string unless the system uses optimisers.',
          'Put those together and a typical well-designed home system pays for itself in five to seven years, then keeps producing for twenty more.',
        ],
      },
    ],
  },
  {
    slug: 'how-solar-panels-work',
    title: 'How solar panels convert sunlight into electricity',
    img: images.panelCloseup,
    alt: 'Close-up of the silicon cells in a solar panel',
    tag: 'Solar',
    date: 'Oct 30, 2026',
    read: '7 min read',
    excerpt: 'From photons to the power point: a plain-English tour of what happens on your roof.',
    body: [
      {
        paragraphs: [
          'A solar panel has no moving parts, yet it quietly turns light into electricity for twenty-five years or more. Here is what is happening inside.',
        ],
      },
      {
        heading: 'The cell',
        paragraphs: [
          'Each panel is made of around 54 to 72 silicon cells. Every cell is two thin layers of silicon treated so that one has spare electrons and the other has room for them. Where the layers meet, an electric field forms.',
          'When sunlight hits the cell, it knocks electrons loose. The electric field pushes them in one direction, and thin metal lines on the surface collect them. That flow of electrons is direct current (DC) electricity.',
        ],
      },
      {
        heading: 'The inverter',
        paragraphs: [
          'Your home runs on alternating current (AC), so the DC from the panels passes through an inverter. Modern inverters also track the exact voltage at which the panels produce the most power, adjusting hundreds of times a second as clouds pass.',
        ],
      },
      {
        heading: 'The meter and the grid',
        paragraphs: [
          'Your appliances use solar power first. Anything left over flows out to the grid through your meter, and at night you draw from the grid as usual, or from a battery if you have one.',
        ],
      },
    ],
  },
  {
    slug: 'geography-and-solar-potential',
    title: 'How geography affects your solar energy potential',
    img: images.snowFarm,
    alt: 'Solar farm covered in snow with a wind turbine behind it',
    tag: 'Guides',
    date: 'Oct 12, 2026',
    read: '4 min read',
    excerpt: 'Latitude, climate and even snow change what a panel produces, often not in the way you would expect.',
    body: [
      {
        paragraphs: [
          'Two identical systems can produce very different amounts of energy depending on where they are. But the differences are rarely as big as people assume.',
        ],
      },
      {
        heading: 'Latitude and sun hours',
        paragraphs: [
          'Closer to the equator, the sun is higher in the sky and the days are more even across the year. Further from it, summers are long and bright while winters are short. Annual output matters more than any single season, and most populated regions get plenty.',
        ],
      },
      {
        heading: 'Heat is not your friend',
        paragraphs: [
          'Panels lose a little efficiency as they heat up. A bright, cool spring day often beats a scorching summer one, which is why mountain and coastal sites can outperform hot inland ones.',
        ],
      },
      {
        heading: 'Snow and cold',
        paragraphs: [
          'Cold weather actually helps output, and snow slides off tilted panels quickly. Snow on the ground can even bounce extra light onto the panels. We adjust tilt angles for snowy regions so panels clear themselves sooner.',
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

/**
 * Transition type for a link from the current page to `href`: pages further right in the
 * menu slide in from the right, pages to the left slide in from the left.
 */
export function navTransition(from: string, href: string): string[] | undefined {
  const a = navIndex(from);
  const b = navIndex(href);
  if (a === -1 || b === -1 || a === b) return undefined;
  return [b > a ? 'nav-forward' : 'nav-back'];
}

/** Index of the menu item a path belongs to (/projects/foo → Projects), or -1. */
export function navIndex(path: string): number {
  return navLinks.findIndex((l) => (l.href === '/' ? path === '/' : path === l.href || path.startsWith(l.href + '/')));
}

// About page. Fictional company history and team (photos: Pexels).
export const milestones = [
  { year: '2014', title: 'Two engineers and a van', text: 'Elena and Daniel start fitting rooftop systems on weekends, one family home at a time.' },
  { year: '2017', title: 'Our first commercial roof', text: 'A 120 kW warehouse install turns into a dedicated commercial team.' },
  { year: '2020', title: 'Batteries join the line-up', text: 'Home storage arrives, and we celebrate our 1,000th installed system.' },
  { year: '2025', title: 'Harrow Valley', text: 'Our first utility-scale farm: 4.8 MW on grazing land, sheep included.' },
  { year: '2026', title: '3,500 happy clients', text: 'Every system we have ever installed is now monitored around the clock.' },
];

export const values = [
  { title: 'Straight answers', text: 'Fixed, itemised quotes and honest payback figures. No hard sell, no surprise extras.' },
  { title: 'Engineered, not sold', text: 'An engineer designs every system around your roof and your usage, never a sales target.' },
  { title: 'Here for decades', text: 'A 25-year workmanship warranty and monitoring that flags problems before you notice them.' },
  { title: 'Leave it better', text: 'We recycle old panels, restore the land we build on and keep our vans electric.' },
];

export const team = [
  { name: 'Elena Marsh', role: 'Co-founder & CEO', img: teamCeoImg, note: 'Still visits one install site every week.' },
  { name: 'Daniel Osei', role: 'Co-founder, Installations', img: teamInstallsImg, note: 'Has stood on more than 2,000 roofs.' },
  { name: 'Amara Bello', role: 'Lead design engineer', img: teamDesignImg, note: 'Turns shade maps into extra kilowatt-hours.' },
  { name: 'Thomas Reed', role: 'Commercial director', img: teamCommercialImg, note: 'Runs the numbers until the payback adds up.' },
];
