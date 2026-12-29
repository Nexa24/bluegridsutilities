// Shared by the static build, the request handler and the browser. A fragment
// never reaches the server, so resolve old in-page links in the browser too.
;(() => {
  const aliases = {
    '/career': '/careers/',
    '/apply': '/careers/jobs/',
    '/news': '/insights/',
    '/about/policies': '/policies/',
    '/about/leadership': '/company/leadership/',
    '/about/directors': '/company/leadership/',
    '/about/accreditations': '/safety-quality/',
    '/about/missions': '/about/',
    '/about/visions': '/about/',
    '/about/history': '/about/',
    '/health-safety': '/safety-quality/'
  }
  // Preserve the historical closed vacancy as well as the advertised roles.
  const roles = [
    'water-meter-installation-operative',
    'water-meter-operative-coventry-2027',
    'senior-office-administrator-coventry-2027',
    'utilities-infrastructure-engineer-water-2027'
  ]
  for (const slug of roles) aliases['/careers/'+slug] = '/careers/jobs/'+slug+'/'

  const safety = {
    policy: '/policies/health/',
    'risk-assessments': '/safety-quality/rams/',
    rams: '/safety-quality/rams/',
    'utility-avoidance': '/services/utility-civils/',
    'near-miss': '/safety-quality/',
    'incident-management': '/safety-quality/',
    'site-audits': '/safety-quality/quality-assurance/',
    'daily-briefings': '/safety-quality/rams/',
    ppe: '/safety-quality/rams/',
    training: '/careers/induction/',
    'environmental-protection': '/safety-quality/environmental-protection/',
    'quality-assurance': '/safety-quality/quality-assurance/',
    'behavioural-safety': '/safety-quality/',
    monitoring: '/safety-quality/quality-assurance/'
  }
  for (const [slug, destination] of Object.entries(safety)) {
    aliases['/health-safety/'+slug] = destination
    const path = '/safety-quality/'+slug
    if (path+'/' !== destination) aliases[path] = destination
  }

  const services = ['smart-water-metering', 'water-infrastructure-support',
    'utility-civils', 'reinstatement', 'project-delivery']
  const subjects = {
    general: 'general', project: 'project', 'project management': 'existing',
    supplier: 'supplier', recruitment: 'recruitment', other: 'other',
    'sustainability enquiry': 'general',
    'smart water meter installation support': 'project',
    'water infrastructure support': 'project',
    'utility civils & excavation support': 'project',
    'utility reinstatement support': 'project',
    'project delivery & operational management': 'project'
  }
  globalThis.bluegridAliases = Object.freeze(aliases)

  function redirect(url) {
    const path = url.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '')
    let target = Object.hasOwn(aliases, path) ? aliases[path] : ''
    let {search, hash} = url
    // Only literals or known slugs can become destinations. Never send a
    // visitor to a URL supplied in a subject, role, or deep link parameter.
    const consume = (...keys) => {
      const params = new URLSearchParams(search)
      for (const key of keys) params.delete(key)
      search = params.toString() ? '?'+params.toString() : ''
    }
    if (path === '/apply') {
      const params = url.searchParams
      const slug = params.get('role') || params.get('slug') || params.get('roleSlug')
      if (roles.includes(slug)) target = aliases['/careers/'+slug]
      consume('role','slug','roleSlug')
    } else if (path === '/services') {
      const slug = url.searchParams.get('select')
      if (services.includes(slug)) {
        target = '/services/'+slug+'/'
        consume('select')
      }
    } else if (path === '/contact') {
      const topic = url.searchParams.get('subject')?.trim().toLowerCase()
      if (Object.hasOwn(subjects, topic)) {
        target = '/contact/'+subjects[topic]+'/'
        consume('subject')
      }
    } else if (/^\/news\/[^/]+$/.test(path)) {
      target = aliases['/news']
    } else if (!target && /^\/health-safety\/[^/]+$/.test(path)) {
      target = aliases['/health-safety']
    }
    if ((path === '/careers' || path === '/career') && hash === '#recruitment-process') {
      target = '/careers/how-we-recruit/'
      hash = ''
    } else if ((path === '/policies' || path === '/about/policies') && hash === '#cookies') {
      target = '/policies/cookies/'
      hash = ''
    } else if (path === '/policies/candidate-privacy' && hash === '#contact') {
      // The old complaints section now lives under rights. The main site's
      // #contact shortcut must not send applicants to the project form.
      target = '/policies/candidate-privacy/'
      hash = '#your-rights'
    }
    return target ? target+search+hash : ''
  }

  globalThis.bluegridRedirect = redirect
  if (typeof document !== 'undefined') {
    if (document.currentScript?.hasAttribute('data-redirect')) {
      const next = redirect(new URL(location.href))
      if(next) location.replace(next)
      return
    }
    const restore = () => {
      const destination = redirect(new URL(location.href))
      if (destination) history.replaceState(history.state, '', destination)
    }
    restore()
    window.addEventListener('hashchange', restore)
    window.addEventListener('popstate', restore)
  }
})()
