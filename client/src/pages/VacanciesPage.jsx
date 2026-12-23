import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { VACANCIES, isVacancyOpen, RECRUITMENT } from '../data/vacancies';
import banner from '../assets/images/field_delivery_support.jpg';

// Recheck on return to the tab and across midnight, even if the page stayed open.
export function useOpenRoles() {
  const [roles, setRoles] = useState(() => VACANCIES.filter(isVacancyOpen));
  useEffect(() => {
    const refresh = () => setRoles(VACANCIES.filter(isVacancyOpen));
    const timer = setInterval(refresh, 30000);
    window.addEventListener('focus', refresh);
    return () => { clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, []);
  return roles;
}

export default function VacanciesPage() {
  const roles = useOpenRoles();
  return (
    <div className="font-sans">
      <section className="relative bg-[#0f3a5e] text-white overflow-hidden">
        <img src={banner} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14">
          <Link to="/careers" className="text-sm text-sky-100 hover:underline">← Careers</Link>
          <h1 className="font-outfit text-4xl sm:text-5xl tracking-tight font-bold mt-3">Current vacancies</h1>
          <p className="mt-3 text-slate-100">{roles.length ? 'Choose a role to see the work involved and how to apply.' : 'There are no open vacancies at present.'}</p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14" aria-label="Vacancies">
        {roles.length > 0 && <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-2xl mb-5">Open roles ({roles.length})</h2>}
        <div className="divide-y divide-slate-200 bg-white border-t-4 border-[#005f9e] shadow-sm">
          {roles.map(role => (
            <article key={role.slug} className="p-6 md:p-8 grid md:grid-cols-[1fr_auto] md:items-center gap-5 md:gap-10 text-left">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-[#005f9e]">{role.category} · {role.reference}</p>
                <h3 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-xl md:text-2xl mt-2 leading-tight">{role.title}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-600">{[role.location, role.workingPattern].filter(Boolean).join(' · ')}</p>
                <p className="text-slate-700 mt-3 leading-relaxed max-w-2xl">{role.summary}</p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-3">
                <p className="text-sm font-medium text-slate-700">Closes {role.deadline}</p>
                <Link to={'/careers/jobs/' + role.slug} className="inline-flex items-center justify-center gap-2 bg-[#005f9e] hover:bg-[#004c80] text-white px-6 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4" aria-label={'View role and apply for ' + role.title}>View role and apply <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-7 text-slate-700">Questions about a vacancy? Email <a className="text-[#005f9e] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]" href={'mailto:' + RECRUITMENT}>{RECRUITMENT}</a>.</p>
      </section>
    </div>
  );
}
