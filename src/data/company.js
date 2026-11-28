// Company content from the RSP Enterprises company profile. Edit the words here, not in the sections.

// Menu links: each `id` is the section it scrolls to.
export const MENU_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'how-we-work', label: 'How we work' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'projects', label: 'Projects' },
  { id: 'team', label: 'Team & safety' },
];

// Full-screen photos that change every few seconds on the first screen.
export const HERO_SLIDES = [
  {
    photo: 'hyundai-loading',
    label: 'Basement excavation',
    alt: 'RSP Hyundai excavator loading an RSP tipper in a basement pit',
  },
  {
    photo: 'rock-excavation',
    label: 'Rock excavation',
    alt: 'SANY and XCMG excavators breaking and clearing hard rock',
  },
  {
    photo: 'excavation-loading',
    label: 'Bulk excavation',
    alt: 'Two excavators loading a tipper on a large site',
  },
];

export const KEY_NUMBERS = [
  { value: 25, suffix: '', label: 'Years in excavation' },
  { value: 22, suffix: '', label: 'Own machines & vehicles' },
  { value: 60, suffix: '', label: 'People on our team' },
  { value: 25, suffix: '+', label: 'Clients served' },
  { value: 15, suffix: '', label: 'Key projects' },
];

// `photo` is a set of sizes in public/img/photos; `image` is a single file under public/img.
export const SERVICES_OFFERED = [
  {
    name: 'Excavation',
    summary: 'Basement and bulk earth excavation, trenching and earth haulage.',
    photo: 'hyundai-loading',
    icon: 'excavator',
  },
  {
    name: 'Shoring works',
    summary: 'Shoring for deep basements and trenches, keeping cuts and neighbouring structures safe.',
    photo: 'basement-survey',
    icon: 'shoring',
  },
  {
    name: 'Rock breaking & blasting',
    summary: 'Hydraulic breakers and controlled blasting led by our own foreman.',
    photo: 'rock-excavation',
    icon: 'rock',
  },
  {
    name: 'Land development',
    summary: 'Building and layout works: private homes, G+5 buildings, compound walls, drains and layouts.',
    image: 'site/private-residence.jpg',
    icon: 'building',
  },
  {
    name: 'Demolition',
    summary: 'Machine demolition of old buildings and structures by our trained operators.',
    image: 'site/demolition-rubble.jpg',
    icon: 'demolition',
  },
  {
    name: 'Debris clearing',
    summary: 'Complete debris removal and haulage, leaving the site clean and ready for work.',
    image: 'fleet/tipper.jpg',
    icon: 'tipper',
  },
  {
    name: 'Water supply',
    summary: 'Tanker water for construction, curing and dust control.',
    image: 'fleet/tanker.jpg',
    icon: 'tanker',
  },
  {
    name: 'Ambulance service',
    summary: 'Ambulances on call for site emergencies and medical transfers.',
    image: 'fleet/ambulance.jpg',
    icon: 'ambulance',
  },
];

export const WORK_STEPS = [
  {
    title: 'Survey & levels',
    text: 'Our site engineers survey the plot and mark levels before a single bucket of earth moves.',
    image: 'projects/embassy-greenshore.jpg',
    alt: 'RSP site engineers in helmets and hi-vis taking levels with a total station',
  },
  {
    title: 'Rock breaking',
    text: 'Hydraulic breakers and controlled blasting turn hard granite into rubble we can load and haul.',
    photo: 'rock-excavation',
    alt: 'Excavators breaking and clearing hard rock on a basement site',
  },
  {
    title: 'Excavation, bench by bench',
    text: 'Our own excavators cut the basement to depth and load straight into our tippers.',
    photo: 'hyundai-loading',
    alt: 'RSP Hyundai excavator loading an RSP tipper in the pit',
  },
  {
    title: 'Haul out & hand over',
    text: 'Our tippers haul the earth away, and we hand over a clean, level pit ready for the foundation.',
    image: 'fleet/tipper.jpg',
    alt: 'RSP tipper loaded and covered, ready to haul earth off site',
  },
];

export const STRENGTHS = [
  {
    title: '25 years of experience',
    text: 'A long track record in basements, shoring, rock excavation and site development.',
  },
  {
    title: 'Our own fleet',
    text: '22 company-owned machines and vehicles, so we mobilise fast without depending on hire.',
  },
  {
    title: 'Trusted by leaders',
    text: 'Leading developers and contractors, including Embassy, Prestige, L&T and RMZ.',
  },
  {
    title: 'Safety built in',
    text: 'A dedicated Safety In-charge, PPE on every site and our own ambulances on call.',
  },
  {
    title: 'In-house expertise',
    text: 'Our own blasting and excavation foremen, site engineers and supervisors.',
  },
  {
    title: 'One contract, end to end',
    text: 'Excavation, shoring, demolition, debris clearing, haulage, water supply and emergency support from one team.',
  },
];

export const BUSINESS_FOCUS = [
  { title: 'Excavation at the core', text: 'Keep excavation, shoring and rock breaking as our main expertise.' },
  { title: 'Safety on every site', text: 'Protect every worker, visitor and neighbour, without compromise.' },
  { title: 'Fast mobilisation', text: 'Invest in our own fleet so machines reach sites without delay.' },
  { title: 'On-time execution', text: 'Meet developer schedules through close management involvement.' },
  { title: 'Building & development', text: 'Grow our building and land development work from the ground up.' },
  { title: 'Lasting partnerships', text: 'Build long-term relationships with developers and contractors.' },
];

export const TEAM_BREAKDOWN = [
  { label: 'Operators & drivers', count: 43 },
  { label: 'Site crew', count: 8 },
  { label: 'Engineers & supervisors', count: 6 },
  { label: 'Management', count: 3 },
];
export const TEAM_TOTAL = 60;

// Company structure, top to bottom.
export const TEAM_STRUCTURE = [
  ['Partners'],
  ['Head of Operations', 'Head of Finance', 'General Manager'],
  ['Project Manager', 'Site Engineer', 'Safety In-charge'],
  ['Blasting & Excavation Foremen', 'Supervisors', 'Site crew'],
];

export const SAFETY_MEASURES = [
  { title: 'Safety In-charge on every job', text: 'One person whose only job is keeping the site safe.' },
  { title: 'Helmets & hi-vis, always', text: 'No PPE, no entry. For our crew and for visitors.' },
  { title: 'Daily toolbox talks', text: 'A short briefing before work starts, every single day.' },
  { title: 'Barricaded pits', text: 'Edge protection and signage around every excavation.' },
  { title: 'Our own ambulances', text: '3 ambulances on call for emergencies and transfers.' },
];
