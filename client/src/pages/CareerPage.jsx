import React from 'react';
import { Link } from 'react-router-dom';
import MotionSection from '../components/MotionSection';
import PageSEO from '../components/PageSEO';


// Pack 14 Recruitment Process
const recruitmentSteps = [
  {
    step: "01",
    title: "Apply",
    desc: "Use the live vacancy page and submit only the information requested."
  },
  {
    step: "02",
    title: "Review",
    desc: "Applications are reviewed against the requirements of the specific role."
  },
  {
    step: "03",
    title: "Selection",
    desc: "We may invite you to an interview or a practical assessment."
  },
  {
    step: "04",
    title: "Pre-employment",
    desc: "Any right-to-work, reference, competence or other checks are completed at the appropriate stage."
  },
  {
    step: "05",
    title: "Offer/onboarding",
    desc: "Employment or engagement is confirmed only through authorised written documentation."
  }
];

const CareerPage = () => {
  return (
    <div className="font-sans bg-[#f3f7fa] min-h-screen">
      <PageSEO />

      <MotionSection
        as="div"
        className="pb-24"
        id="careers-view"
        initial="hidden"
        animate="visible"
        whileInView={undefined}
        viewport={undefined}
      >
        {/* Pack 14: CAREERS — HERO */}
        <div className="bg-[#0f3a5e] text-white py-16 sm:py-24 border-b-4 border-[#005f9e]">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12 text-left space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 font-outfit uppercase tracking-wider">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-sky-200">Careers</span>
            </div>

            <h1 className="text-h1 md:text-h1-lg font-extrabold tracking-tight font-outfit max-w-4xl">
              Careers at Bluegrid Utilities
            </h1>

            {/* Pack 14 Intro */}
            <p className="text-body md:text-body-lg text-slate-200 max-w-3xl leading-relaxed font-medium">
              Our teams install water meters, reinstate footways and organise work across Coventry. Find a role that suits your experience and apply directly to our recruitment team.
            </p>

            {/* Pack 14 Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/careers/jobs"
                className="text-nav inline-flex items-center justify-center gap-2 bg-[#005f9e] hover:bg-[#004c80] text-white font-extrabold tracking-wide px-8 py-4 uppercase font-outfit transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>View Current Vacancies</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>

              <a
                href="mailto:recruitment@bluegridutilities.com"
                className="text-nav inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-[#0f3a5e] font-extrabold tracking-wide px-8 py-4 uppercase font-outfit transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>Recruitment Enquiries</span>
                <span className="material-symbols-outlined text-sm">mail</span>
              </a>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12 pt-16 space-y-20">

          {/* Pack 14: RECRUITMENT PROCESS */}
          <div id="recruitment-process" className="scroll-mt-32">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block px-3.5 py-1.5 bg-[#005f9e]/10 text-[#005f9e] text-xs font-black tracking-widest mb-3 font-outfit border border-[#005f9e]/20 uppercase">
                How to apply
              </span>
              <h2 className="text-h2 md:text-h2-lg font-extrabold text-[#0f3a5e] tracking-tight leading-tight font-outfit">
                Recruitment Process
              </h2>
              <p className="text-body md:text-body-lg mt-3 text-[#1f2937] leading-relaxed font-medium">
                Here is what happens after you choose a role.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
              {recruitmentSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 p-6 shadow-md flex flex-col justify-between border-t-4 border-t-[#005f9e]"
                >
                  <div className="space-y-3">
                    <span className="text-2xl font-black text-[#005f9e] font-outfit">
                      {step.step}
                    </span>
                    <h3 className="text-base font-bold text-[#0f3a5e] font-outfit">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0f3a5e] text-white px-6 py-10 text-center space-y-3">
            <h2 className="font-outfit text-2xl font-bold">Questions about a role?</h2>
            <p>Email <a className="underline [overflow-wrap:anywhere]" href="mailto:recruitment@bluegridutilities.com">recruitment@bluegridutilities.com</a> and include the job reference.</p>
            <div className="pt-2">
              <Link
                to="/careers/jobs"
                className="text-nav inline-flex items-center justify-center gap-2 bg-[#005f9e] hover:bg-[#004c80] text-white font-extrabold tracking-wide px-8 py-4 uppercase font-outfit transition-all shadow-md active:scale-95"
              >
                <span>View Current Vacancies</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>

        </div>
      </MotionSection>
    </div>
  );
};

export default CareerPage;
