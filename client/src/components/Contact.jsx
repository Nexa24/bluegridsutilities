import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { WebsiteForm } from './ApplicationForm';
import { ENQUIRIES, RECRUITMENT, TOPICS } from '../data/vacancies';

export default function Contact() {
  const [params] = useSearchParams();
  const initial = TOPICS.find(t => t.toLowerCase() === params.get('subject')?.toLowerCase()) || 'General';
  return (
    <div className="font-sans bg-white text-left">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:py-14">
        <h1 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-4xl sm:text-5xl mb-8">Contact us</h1>
        <div className="grid lg:grid-cols-[2fr_3fr] gap-8 lg:gap-14 items-start">
          <div className="min-w-0 divide-y divide-slate-200 border-t-4 border-[#005f9e]">
            <section className="py-6">
              <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-xl">General and project enquiries</h2>
              <p className="mt-2 mb-3 text-slate-600 leading-relaxed">For a new project, include the site location and proposed dates. For work in progress, choose Project management and quote your project reference.</p>
              <a href={'mailto:' + ENQUIRIES} className="text-[#005f9e] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]">{ENQUIRIES}</a>
            </section>
            <section className="py-6">
              <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-xl mb-3">Recruitment</h2>
              <a href={'mailto:' + RECRUITMENT} className="text-[#005f9e] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]">{RECRUITMENT}</a>
              <p className="mt-4"><Link className="font-semibold text-[#005f9e] hover:underline" to="/careers/jobs">View current vacancies →</Link></p>
            </section>
            <section className="py-6">
              <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-xl mb-2">Telephone</h2>
              <a href="tel:+442034880934" className="text-[#005f9e] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]">020 3488 0934</a>
            </section>
          </div>
          <WebsiteForm key={initial} initialTopic={initial} />
        </div>
      </div>
    </div>
  );
}
