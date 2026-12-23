// Public recruitment rounds. Never reuse a closed role's URL or reference.
const january = { closingDate: '2027-01-31T00:00:00Z', deadline: '30 January 2027', town: 'Coventry', status: 'published' };
export const VACANCIES = [
  {
    ...january,
    slug: 'water-meter-operative-coventry-2027', reference: 'BG-WM-0127',
    title: 'Water Meter Installation Operative – Digging & Reinstatement',
    category: 'Field operations', location: 'Coventry and surrounding areas', workingPattern: 'Monday to Friday',
    summary: 'Work in a field crew to install smart water meters and restore the footway around each installation.',
    tasks: [
      'Check site plans and follow safe digging procedures to expose boundary boxes.',
      'Fit or exchange meters, check for leaks and record the meter serial number.',
      'Reinstate paving and other surfaces, take completion photos and leave the site safe for residents.'
    ],
    skills: 'Tell us about your experience of outdoor work, digging or reinstatement. Include any current street works, National Water Hygiene or SHEA Water cards and their expiry dates.'
  },
  {
    ...january,
    slug: 'senior-office-administrator-coventry-2027', reference: 'BG-HR-0127',
    title: 'Senior Office Administrator – HR & Operations',
    category: 'HR and operations', location: 'Coventry', workingPattern: 'Office-based',
    summary: 'Coordinate recruitment and onboarding, and make sure field teams have the information they need before starting work.',
    tasks: [
      'Arrange interviews and let candidates know what happens next.',
      'Check onboarding paperwork, follow up missing information and maintain confidential staff records.',
      'Keep crew lists up to date and tell supervisors about changes to availability and site arrangements.'
    ],
    skills: 'Describe how you have managed confidential records, organised a busy diary or coordinated work between an office and a site team.'
  },
  {
    ...january,
    slug: 'utilities-infrastructure-engineer-water-2027', reference: 'BG-ENG-0127',
    title: 'Utilities Infrastructure Engineer – Water',
    category: 'Engineering', location: 'Coventry',
    summary: 'Help plan water infrastructure work and resolve technical questions from site teams, from the first drawing through to handover.',
    tasks: [
      'Review drawings and site records to identify access constraints and risks before work starts.',
      'Work with supervisors to resolve technical queries and refer changes in scope to the project lead.',
      'Check measurements, photographs and completion records for the client handover.'
    ],
    skills: 'Tell us about a water project you have worked on, how you used technical drawings and how you dealt with an issue on site.'
  },
  {
    slug: 'water-meter-installation-operative', reference: 'BG-WM-COV-2026', status: 'closed',
    title: 'Water Meter Installation Operative – Digging & Reinstatement', location: 'Coventry',
    closingDate: '2026-10-31T17:00:00Z', deadline: '31 October 2026'
  }
];

export const isVacancyOpen = (v) => Boolean(v && v.status === 'published' && Date.now() < Date.parse(v.closingDate));
export const findLocalVacancy = (slug) => VACANCIES.find((v) => v.slug === slug);
export const DEFAULT_VACANCY_SLUG = 'water-meter-operative-coventry-2027';
export const RECRUITMENT = 'recruitment@bluegridutilities.com';
export const ENQUIRIES = 'enquiries@bluegridutilities.com';
export const TOPICS = ['General', 'Project', 'Project management', 'Supplier', 'Recruitment', 'Other'];

export const formatDate = (iso) => VACANCIES.find(v => v.closingDate === iso)?.deadline || (iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' }) : '');
export const payText = v => v?.salaryRate || '';
export const fetchVacancies = async () => VACANCIES.filter(isVacancyOpen);
export const fetchVacancy = async slug => {
  const vacancy = findLocalVacancy(slug);
  return vacancy ? { state: 'ok', vacancy: { ...vacancy, isOpen: isVacancyOpen(vacancy) } } : { state: 'notfound', vacancy: null };
};
