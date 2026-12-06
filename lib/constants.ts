export const PORTFOLIO_METRICS = {
  degreeShort: 'B.E.',
  degreeBranch: 'CSE',
  degreeFull: 'B.E. Computer Science and Engineering',
  institution: 'Sri Ramakrishna Engineering College, Coimbatore',
  graduation: 'August 2023 — April 2027',
  cgpa: '8.15',
  cgpaScale: '10.0',
  problemsSolved: '800+',
  shippedProducts: '3',
} as const;

export const CONTACT_INFO = {
  name: 'Abdul Fahad M',
  email: 'abdulfahad676@gmail.com',
  phone: '+91 75399 34156',
  phoneHref: 'tel:+917539934156',
  location: 'Coimbatore, Tamil Nadu, India · Available Remotely & Relocation',
} as const;

export const HERO_STATS = [
  { value: PORTFOLIO_METRICS.degreeShort, label: PORTFOLIO_METRICS.degreeBranch },
  { value: PORTFOLIO_METRICS.cgpa, label: 'CGPA' },
  { value: PORTFOLIO_METRICS.problemsSolved, label: 'problems solved' },
  { value: PORTFOLIO_METRICS.shippedProducts, label: 'shipped products' },
] as const;
