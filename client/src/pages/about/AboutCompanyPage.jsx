import React from 'react';
import { Link } from 'react-router-dom';
import MotionSection from '../../components/MotionSection';
import aboutImage from '../../assets/images/about.jpeg';
import workersImg from '../../assets/images/uk_utility_workers_site.png';
import DirectorBanner from '../../components/DirectorBanner';
import { MemberCard, departmentTeams } from '../../components/Management';

import imgManagement from '../../assets/images/Project coordination and reporting.jpg';
import imgWorkforce from '../../assets/images/uk_utility_workers_site.png';
import imgWorkmanship from '../../assets/images/utility_grid_work.png';
import imgPublicSector from '../../assets/images/Urban Skyline View.jpeg';
import imgCompliance from '../../assets/images/Workforce onboarding and compliance verification.jpg';
import imgSatisfaction from '../../assets/images/water meter suoort bluegrids.jpeg';

import imgInfrastructure from '../../assets/images/infrastructure.jpeg';
import imgProjectCoord from '../../assets/images/projectcordination.jpeg';
import imgComplianceBg from '../../assets/images/Workforce onboarding and compliance verification.jpg';

import imgFocusMetering from '../../assets/images/Water meter installation support.jfif';
import imgFocusCivils from '../../assets/images/uk_utility_excavation.jpg';
import imgFocusReinstatement from '../../assets/images/civil_engineering_excavation.jpg';
import imgFocusMobilisation from '../../assets/images/rams_workforce_briefing.jpg';

const focusAreas = [
  {
    icon: "water_drop",
    title: "Smart Water Metering",
    desc: "Smart water-meter installation and associated utility support.",
    image: imgFocusMetering,
    alt: "Operatives in high-visibility vests installing a water meter at a residential verge",
    position: "center 60%"
  },
  {
    icon: "construction",
    title: "Civil Engineering & Access Works",
    desc: "Civil engineering and access support where scope, competence and approvals are in place.",
    image: imgFocusCivils,
    alt: "Operative working in a fenced excavation exposing utility ducts on a UK street",
    position: "center"
  },
  {
    icon: "layers",
    title: "Reinstatement Support",
    desc: "Reinstatement support in line with project requirements.",
    image: imgFocusReinstatement,
    alt: "Concrete being placed to reinstate a trench over utility ducts",
    position: "center"
  },
  {
    icon: "assignment_turned_in",
    title: "Field Mobilisation & Reporting",
    desc: "Field mobilisation, supervision, project coordination and completion reporting.",
    image: imgFocusMobilisation,
    alt: "Supervisor briefing a field team with a clipboard and tablet before works begin",
    position: "center 30%"
  }
];

const corePillars = [
  {
    id: "management",
    badge: "OPERATIONAL LEADERSHIP",
    title: "Experienced Management",
    desc: "Operational leadership focused on mobilisation planning, field coordination, compliance, reporting and client communication.",
    bgImage: imgManagement
  },
  {
    id: "workforce",
    badge: "VERIFIED FIELD TEAMS",
    title: "Skilled Workforce",
    desc: "Field teams selected and deployed according to project requirements, with role-relevant onboarding, identity and right-to-work checks, training records and competence verification.",
    bgImage: imgWorkforce
  },
  {
    id: "workmanship",
    badge: "UNCOMPROMISING PRECISION",
    title: "Quality Workmanship",
    desc: "Delivery processes designed around clear task standards, inspection, photographic evidence, snag resolution and continuous improvement.",
    bgImage: imgWorkmanship
  },
  {
    id: "supply-chain",
    badge: "DELIVERY CHAIN PARTNERSHIP",
    title: "Infrastructure Supply-Chain Experience",
    desc: "Bluegrid operates within UK infrastructure delivery chains and supports programme requirements through coordinated field teams and operational management.",
    bgImage: imgPublicSector
  },
  {
    id: "compliance",
    badge: "REGULATORY ASSURANCE",
    title: "Rigorous Compliance",
    desc: "Compliance controls cover onboarding, RAMS acknowledgement, competency records, PPE, vehicle and equipment requirements, site briefings, documentation and incident escalation.",
    bgImage: imgCompliance
  },
  {
    id: "relationships",
    badge: "DEDICATED PARTNER RELATIONS",
    title: "Client & Partner Relationships",
    desc: "We aim to build trusted relationships through clear communication, responsive issue resolution and consistent operational performance.",
    bgImage: imgSatisfaction
  }
];

const AboutCompanyPage = () => {
  return (
    <div className="font-sans">
      <MotionSection 
        as="section" 
        className="pb-16 md:pb-24 bg-white" 
        id="about-company"
        initial="hidden"
        animate="visible"
        whileInView={undefined}
        viewport={undefined}
      >
        <div className="max-w-[90rem] mx-auto px-6 sm:px-8 lg:px-12">
          
          {/* Opening banner: message from the Managing Director */}
          <DirectorBanner />

          {/* Main Grid: Story + Profile Card */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-20">
            
            {/* Left Narrative (Pack 02: Who We Are) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="w-full h-72 sm:h-80 md:h-96 relative overflow-hidden rounded-none border border-slate-200 shadow-lg">
                <img
                  src={aboutImage}
                  alt="Bluegrid Utilities Operations"
                  className="w-full h-full object-cover brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 bg-[#005f9e] text-white px-4 py-2 text-xs font-bold tracking-wider rounded-none border border-white/20 font-outfit">
                  Practical Utility Delivery
                </div>
              </div>

              <div className="space-y-4 text-left">
                <span className="text-xs font-bold text-[#005f9e] uppercase tracking-widest font-outfit">
                  Who We Are
                </span>
                <h2 className="text-h2 md:text-h2-lg font-bold text-[#0f3a5e] tracking-tight font-outfit">
                  Water metering and street works
                </h2>
                <p className="text-body md:text-body-lg text-[#1f2937] font-medium leading-relaxed">
                  Our crews install and exchange water meters, expose boundary boxes and reinstate footways. Project teams plan each visit, coordinate work on site and keep clients informed.
                </p>
                <p className="text-body md:text-body-lg text-[#1f2937] leading-relaxed font-medium">
                  We check site conditions before digging, explain the work to residents and record the finished installation. If conditions change, the crew stops and raises the issue with the project lead.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0" id="leadership">
              <MemberCard member={departmentTeams[0].members[0]} />
            </div>

          </div>

          {/* Section Divider */}
          <hr className="border-slate-200 my-16" />

          {/* CURRENT FOCUS SECTION (Pack 02) */}
          <div className="mb-20">
            <div className="text-left max-w-3xl mb-12">
              <span className="inline-block px-3.5 py-1.5 rounded-none bg-[#005f9e]/10 text-[#005f9e] text-xs font-black tracking-widest mb-3 font-outfit border border-[#005f9e]/20 uppercase">
                Current Focus
              </span>
              <h2 className="text-h2 md:text-h2-lg font-bold text-[#0f3a5e] tracking-tight leading-tight font-outfit">
                Built Around Practical Delivery
              </h2>
              <p className="text-body md:text-body-lg mt-4 text-[#1f2937] leading-relaxed font-medium">
                Bluegrid Utilities concentrates its resources on core delivery disciplines where competence, working procedures and verified controls are firmly established.
              </p>
            </div>

            {/* 4 Focus Points Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="group bg-white border-2 border-slate-200 hover:border-[#005f9e] shadow-sm hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={area.image}
                      alt={area.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: area.position }}
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="w-12 h-12 bg-[#005f9e]/10 text-[#005f9e] flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-2xl">{area.icon}</span>
                    </div>
                    <h3 className="text-h3 md:text-h3-lg font-bold text-[#0f3a5e] font-outfit mb-2">
                      {area.title}
                    </h3>
                    <p className="text-body md:text-body-lg text-[#1f2937] leading-relaxed font-medium">
                      {area.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL CTA BANNER */}
          <div className="bg-[#0f3a5e] text-white p-8 sm:p-12 md:p-14 rounded-none shadow-xl text-left relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border border-[#0f3a5e]">
            <div className="max-w-2xl space-y-3 relative z-10">
              <h3 className="text-h2 md:text-h2-lg font-bold tracking-tight text-white font-outfit">
                Discuss a project
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">
                Tell us where the work is, what needs doing and your planned start date.
              </p>
            </div>

            <div className="shrink-0 relative z-10 flex flex-wrap gap-4">
              <Link 
                to="/contact?subject=Project"
                className="text-nav inline-flex items-center gap-2 bg-[#005f9e] hover:bg-[#004c80] text-white font-bold tracking-wide px-8 py-4 rounded-none border border-white/20 transition-all duration-300 shadow-lg active:scale-95 font-outfit uppercase"
              >
                <span>Contact the project team</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link 
                to="/services"
                className="text-nav inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-bold tracking-wide px-8 py-4 rounded-none border border-white/30 transition-all duration-300 font-outfit uppercase"
              >
                <span>Our Capabilities</span>
              </Link>
            </div>
          </div>

        </div>
      </MotionSection>
    </div>
  );
};

export default AboutCompanyPage;
