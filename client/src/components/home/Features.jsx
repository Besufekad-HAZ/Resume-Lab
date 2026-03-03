import React from "react";
import { Zap } from "lucide-react";
import Title from "./Title";

const Features = () => {
  const sectionTitle = {
    title: "Powerful features for modern job seekers",
    description:
      "Everything you need to create beautiful, professional, and ATS-ready resumes without the design hassle.",
  };

  const features = [
    {
      title: "Smart AI Suggestions",
      description:
        "Get instant writing improvements for summaries, bullet points, and role-specific keywords.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6 text-emerald-400"
        >
          <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
          <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "ATS-Ready Structure",
      description:
        "Built-in layouts and formatting best practices help your resume pass hiring system scans.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6 text-green-400"
        >
          <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
        </svg>
      ),
    },
    {
      title: "One-Click Export",
      description:
        "Download polished resumes quickly in clean, recruiter-friendly formats and templates.",
      icon: (
        <svg
          className="size-6 text-teal-400"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 15V3" />
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="m7 10 5 5 5-5" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-black text-white py-14 md:py-18 lg:py-20 px-4 md:px-8 scroll-mt-12"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(16,185,129,0.22),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(34,197,94,0.15),transparent_35%),radial-gradient(circle_at_50%_100%,rgba(16,185,129,0.18),transparent_55%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mx-auto w-fit flex items-center gap-2 text-sm text-green-200 bg-emerald-500/15 border border-emerald-300/25 rounded-full px-4 py-1.5">
          <Zap width={14} className="text-emerald-300" />
          <span>Built to help you stand out faster</span>
        </div>

        <Title
          title={sectionTitle.title}
          description={sectionTitle.description}
          containerClassName="text-white mt-4 md:mt-5"
          titleClassName="text-3xl md:text-5xl font-semibold bg-linear-to-r from-white via-emerald-100 to-emerald-300 text-transparent bg-clip-text"
          descriptionClassName="text-slate-300 max-w-2xl mx-auto mt-3 text-sm md:text-base"
        />

        <div className="mt-8 md:mt-10 flex flex-col md:flex-row items-start md:items-center justify-center gap-6 md:gap-8 lg:gap-12">
          <div className="relative w-full max-w-xl lg:max-w-2xl aspect-4/3 rounded-2xl border border-emerald-300/15 shadow-2xl shadow-emerald-900/40 overflow-hidden">
            <img
              className="absolute inset-0 w-full h-full object-cover object-center scale-110"
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/group-image-1.png"
              alt="Resume builder preview"
            />
          </div>
          <div className="w-full max-w-xl space-y-4 px-1">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-emerald-300/15 bg-white/5 hover:bg-emerald-400/10 hover:border-emerald-300/30 backdrop-blur-sm p-5 md:p-6 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 rounded-xl p-2.5 bg-black/25 border border-emerald-300/20">
                    {feature.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base md:text-lg font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            className="px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-medium transition"
          >
            Explore features
          </button>
          <button
            type="button"
            className="px-5 py-2.5 rounded-full border border-emerald-200/25 bg-white/5 hover:bg-white/10 text-white transition"
          >
            View templates
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
