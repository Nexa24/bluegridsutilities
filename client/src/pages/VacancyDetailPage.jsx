import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { findLocalVacancy, RECRUITMENT } from '../data/vacancies';
import { useOpenRoles } from './VacanciesPage';
import ApplicationForm from '../components/ApplicationForm';
import PageSEO from '../components/PageSEO';

export default function VacancyDetailPage() {
  const { slug = 'water-meter-installation-operative' } = useParams();
  const role = findLocalVacancy(slug);
  const open = useOpenRoles().some(v => v.slug === slug);
  const back = <Link to="/careers/jobs" className="text-[#005f9e] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]">← Current vacancies</Link>;
  if (!role || !open) {
    const title = role ? 'Applications closed' : 'Vacancy not found';
    return <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14 text-left">
      <PageSEO customTitle={title + ' | Bluegrid Utilities'} customDescription="Browse current vacancies with Bluegrid Utilities." />
      {back}
      <h1 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-4xl mt-6">{title}</h1>
      {role && <p className="mt-4 text-lg text-slate-700">{role.title} ({role.reference}) closed on {role.deadline}.</p>}
      <Link className="inline-flex items-center justify-center gap-2 bg-[#005f9e] hover:bg-[#004c80] text-white px-6 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 mt-6" to="/careers/jobs">View open roles</Link>
    </section>;
  }
  return (
    <article className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14 text-left">
      <PageSEO customTitle={role.title + ' | Bluegrid Utilities'} customDescription={role.summary} />
      {back}
      <p className="mt-7 uppercase font-bold text-xs tracking-widest text-[#005f9e]">{role.category} · {role.reference}</p>
      <h1 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-3xl sm:text-4xl leading-tight mt-2 max-w-4xl">{role.title}</h1>
      <p className="mt-3 text-slate-700 font-semibold">{[role.location, role.workingPattern, 'Closes ' + role.deadline].filter(Boolean).join(' · ')}</p>
      <div className="mt-8 grid lg:grid-cols-2 items-start gap-8 lg:gap-12">
        <section className="space-y-5 text-slate-700 leading-relaxed">
          <p className="text-lg">{role.summary}</p>
          <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-2xl">What you’ll do</h2>
          <ul className="space-y-3 list-disc pl-5 marker:text-[#005f9e]">{role.tasks.map(task => <li key={task}>{task}</li>)}</ul>
          <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-2xl">What to include</h2>
          <p>{role.skills}</p>
          <p>For questions about pay, hours or contract terms, email <a className="text-[#005f9e] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]" href={'mailto:' + RECRUITMENT + '?subject=' + role.reference}>{RECRUITMENT}</a> quoting {role.reference}.</p>
        </section>
        <ApplicationForm key={role.slug} vacancy={role} />
      </div>
    </article>
  );
}
