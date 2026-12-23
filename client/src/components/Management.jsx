import React from 'react';
import selbertImg from '../assets/images/updated/SELBERT GEORGE.jpeg';

export const departmentTeams = [{
  id: 'directors',
  name: 'Leadership',
  members: [{
    name: 'Selbert George',
    role: 'Director',
    desc: 'Selbert is the sole director of Bluegrid Technology Ltd. He oversees project delivery, field operations and client relationships.',
    img: selbertImg,
  }],
}];

export const MemberCard = ({ member }) => (
  <article className="flex h-full flex-col bg-[#0f3a5e] text-white text-left border-b-4 border-[#005f9e]">
    <img src={member.img} alt={member.name} className="w-full aspect-[4/3] object-cover object-top" loading="lazy" />
    <div className="p-6 sm:p-8">
      <p className="text-xs uppercase tracking-widest text-sky-200 font-bold">{member.role}</p>
      <h2 className="font-outfit text-3xl font-bold mt-2">{member.name}</h2>
      <p className="mt-4 text-base leading-relaxed text-slate-100">{member.desc}</p>
    </div>
  </article>
);

export default function Management() {
  return <section aria-label="Company leadership" className="max-w-md mx-auto">
    <MemberCard member={departmentTeams[0].members[0]} />
  </section>;
}
