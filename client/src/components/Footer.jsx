import { Link } from 'react-router-dom';
import { useState } from 'react';
import CookieSettings from './CookieSettings';
import logo from '../assets/images/logo.png';

const LinkedInIcon = () => (
  <svg aria-hidden="true" className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg aria-hidden="true" className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const socialLinks = [
  { href: 'https://www.linkedin.com/company/bluegrid-utilities/', label: 'LinkedIn', Icon: LinkedInIcon },
  { href: 'https://www.facebook.com/share/1C8CFBLgxy/?mibextid=wwXIfr', label: 'Facebook', Icon: FacebookIcon },
];

const contactItems = [
  { label: 'General and project enquiries', value: 'enquiries@bluegridutilities.com', href: 'mailto:enquiries@bluegridutilities.com' },
  { label: 'Recruitment', value: 'recruitment@bluegridutilities.com', href: 'mailto:recruitment@bluegridutilities.com' },
  { label: 'Telephone', value: '+44 20 3488 0934', href: 'tel:+442034880934' },
];

const navigationLinks = [
  { label: 'About Bluegrid', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Safety & Quality', to: '/safety-quality' },
  { label: 'Careers', to: '/careers' },
  { label: 'Vacancies', to: '/careers/jobs' },
  { label: 'Contact', to: '/contact' },
];

const policyLinks = [
  { label: 'Policies & Statements', to: '/policies' },
  { label: 'Candidate Privacy Notice', to: '/policies/candidate-privacy' },
  { label: 'Website Terms of Use', to: '/policies' },
  { label: 'Accessibility Statement', to: '/policies' },
];

const headingClass = 'text-[13px] leading-5 font-bold uppercase tracking-[0.12em] text-[#8bd3ff]';
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300';
const linkClass = 'transition-colors hover:text-sky-200 hover:underline underline-offset-4 ' + focus;

function FooterLinks({ title, id, items }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <nav aria-label={title} className="min-w-0 border-t border-white/15 md:border-0">
      <h2 className={headingClass}>
        <span className="hidden md:block">{title}</span>
        <button type="button" aria-controls={id} aria-expanded={expanded}
          onClick={() => setExpanded(open => !open)}
          className={'flex min-h-14 w-full items-center justify-between text-left uppercase tracking-[0.12em] md:hidden ' + focus}>
          {title}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={expanded ? 'rotate-180' : ''}>
            <path d="m5 8 5 5 5-5" />
          </svg>
        </button>
      </h2>
      <ul id={id} className={(expanded ? 'block' : 'hidden') + ' pb-4 md:block md:pb-0 md:mt-3'}>
        {items.map(({ label, to }) => (
          <li key={label}>
            <Link to={to} className={'flex min-h-11 w-fit items-center text-[15px] leading-6 text-slate-200 md:min-h-9 lg:min-h-8 ' + linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer id="company-details" className="scroll-mt-28 border-t-[3px] border-[#0876b7] bg-[#0b1324] font-sans text-slate-200">
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-5 border-b border-white/15 py-7 md:gap-x-8 md:py-8 lg:grid-cols-[auto_1fr_auto_auto]">
          <Link to="/" aria-label="Bluegrid Utilities home" className={'block w-fit ' + focus}>
            <img src={logo} alt="Bluegrid Utilities" className="w-[136px] max-w-full h-auto object-contain brightness-0 invert sm:w-[155px]" />
          </Link>
          <div className="col-span-2 md:col-span-1 lg:pl-8 lg:border-l lg:border-white/20">
            <h2 className="text-[19px] sm:text-[21px] leading-7 font-bold tracking-[-0.02em] text-white">Bluegrid Technology Ltd</h2>
            <p className="mt-1 text-[15px] leading-[1.5] text-slate-300">Trading as Bluegrid Utilities</p>
          </div>
          <div className="col-span-2 -mt-2 text-sm leading-[1.6] text-slate-300 md:col-span-1 md:mt-0 md:text-right">
            <p>Registered in England and Wales</p>
            <p>Company number <span className="ml-1 font-semibold tabular-nums text-white">16442340</span></p>
          </div>
          <div className="col-start-2 row-start-1 flex items-center gap-2 justify-self-end lg:col-start-4">
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className={'grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-[#005f9e] ' + focus}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 pt-6 md:grid-cols-2 md:gap-x-10 md:gap-y-8 md:py-9 lg:grid-cols-[1.25fr_1.22fr_0.75fr_1fr] lg:gap-x-6 xl:gap-x-12">
          <section aria-labelledby="footer-address" className="min-w-0 pb-6 md:pb-0">
            <h2 id="footer-address" className={headingClass}>Company address</h2>
            <address className="mt-3 text-[15px] leading-[1.65] not-italic text-slate-200 md:mt-4">
              <span className="block font-medium text-white">Office 68, Spaces</span>
              <span className="block">The Marylands Building</span>
              <span className="block">Maylands Avenue</span>
              <span className="block [text-wrap:balance]">Hemel Hempstead Industrial Estate</span>
              <span className="block">Hemel Hempstead, England</span>
              <span className="block font-semibold text-white">HP2&nbsp;7TG</span>
            </address>
          </section>

          <section aria-labelledby="footer-contact" className="min-w-0 border-t border-white/15 py-6 md:border-0 md:py-0">
            <h2 id="footer-contact" className={headingClass}>Contact us</h2>
            <dl className="mt-3 space-y-3 md:mt-4 md:space-y-4">
              {contactItems.map(({ label, value, href }) => (
                <div key={label}>
                  <dt className="text-[13px] leading-5 font-medium text-[#afc2d7]">{label}</dt>
                  <dd className="mt-0.5 text-[15px] leading-6 font-medium text-white xl:text-base">
                    <a href={href} className={'inline-block max-w-full [overflow-wrap:anywhere] ' + linkClass}>{value}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <FooterLinks id="footer-explore" title="Explore" items={navigationLinks} />
          <FooterLinks id="footer-policies" title="Policies & legal" items={policyLinks} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-5 text-[13px] leading-5 text-slate-400">
          <p>© {new Date().getFullYear()} Bluegrid Technology Ltd. All rights reserved.</p>
          <CookieSettings />
        </div>
      </div>
    </footer>
  );
}
