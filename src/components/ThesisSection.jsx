import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Target } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

const THESIS_DATA = [
  {
    id: 'india',
    vertical: 'VERTICAL 01',
    title: 'India NBFC',
    subtitle: 'Phase 1 · Greenfield · Pre-RBI Licensing',
    image: '/india-thesis.png',
    description: "India's first greenfield AI-native NBFC. RBI compliance built into the architecture. Hub & Spoke designed to scale across India's ~$1.2Tn NBFC AUM market by 2030.",
    metrics: [
      { label: '3-Yr CAGR (FY22-24)', value: '~18%' },
      { label: 'FY24-30 CAGR', value: '14-16%' },
      { label: 'AUM FY24', value: '₹43L Cr' },
      { label: 'AUM 2030', value: '₹100L Cr' },
    ],
    capabilities: [
      'Hub & Spoke — Optimize reach without capex',
      'RBI-compliant AI with HITL gates',
      'API-first — partners integrate, don\'t wait',
      'Proprietary AI agent IP under build',
    ],
  },
  {
    id: 'sea',
    vertical: 'VERTICAL 02',
    title: 'SEA Digital Lending',
    subtitle: 'Phase 2 · Market Expansion · Digital Credit',
    image: '/sea-thesis.png',
    description: 'Capturing the digital credit explosion across Southeast Asia. Leveraging our AI-native core to provide high-velocity lending infrastructure in Indonesia, Vietnam, and Thailand.',
    metrics: [
      { label: 'Market Size', value: '$300B+' },
      { label: 'Target CAGR', value: '22%' },
      { label: 'Digital Pen.', value: '65%' },
      { label: 'License Status', value: 'Strategic JV' },
    ],
    capabilities: [
      'Multi-currency AI Scoring Engine',
      'Cross-border Liquidity Routing',
      'Localized Regulatory Adapters',
      'Mobile-first Credit Origination',
    ],
  },
];

const ThesisSection = () => {
  const [activeTab, setActiveTab] = useState('india');
  const currentData = THESIS_DATA.find((item) => item.id === activeTab);

  return (
    <section
      id="thesis"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden px-5 py-16 md:px-12 md:py-20 bg-[radial-gradient(circle_at_top,rgba(197,160,89,0.18),transparent_34%),linear-gradient(180deg,#050816_0%,#020510_100%)]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute left-1/2 top-1/2 h-[980px] w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/14 blur-[120px] opacity-60" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1180px]">
        <motion.div
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-7 text-center md:mb-9"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          >
            <Layers className="h-3.5 w-3.5 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Investment Thesis</span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-4 font-serif text-[clamp(2.15rem,3.4vw,3.4rem)] leading-[1.03] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] md:mt-5"
          >
            What We Are Building
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-5 inline-flex rounded-full border border-white/10 bg-white/10 p-1.5 shadow-2xl backdrop-blur-xl"
          >
            {THESIS_DATA.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-all duration-500 md:px-7 md:text-[11px] ${
                  activeTab === tab.id ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="thesisTabFinal"
                    className="absolute inset-0 rounded-full border border-white/10 bg-[#0f1a3a] shadow-lg"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="opacity-40">{tab.vertical}</span>
                  {tab.title}
                </span>
              </button>
            ))}
          </motion.div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-[rgba(3,8,21,0.88)] shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
          >
            <div className="relative h-[220px] w-full overflow-hidden bg-[#050816] md:h-[270px]">
              <img
                src={currentData.image}
                alt={currentData.title}
                className="h-full w-full object-cover opacity-90 brightness-90 contrast-105 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#020510]/82 via-[#020510]/62 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020510] via-[#020510]/25 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-8 md:left-8 md:right-8">
                <div>
                  <div className="mb-3 inline-block rounded-md bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#020510] shadow-[0_6px_18px_rgba(197,160,89,0.35)]">
                    {currentData.vertical}
                  </div>
                  <h3 className="mb-1 font-serif text-[2.2rem] tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)] md:text-[3.3rem]">
                    {currentData.title}
                  </h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/75 md:text-[11px]">
                    {currentData.subtitle}
                  </p>
                </div>

                <div className="hidden flex-col items-end gap-2 opacity-45 md:flex">
                  <div className="h-px w-12 bg-white" />
                  <span className="font-mono text-[10px] uppercase tracking-tighter text-white">Lat: 19.0760 N</span>
                  <span className="font-mono text-[10px] uppercase tracking-tighter text-white">Long: 72.8777 E</span>
                </div>
              </div>
            </div>

            <div className="p-6 text-slate-200 md:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
                <div>
                  <p className="mb-6 max-w-2xl text-[15px] font-medium leading-relaxed text-slate-300 md:mb-8 md:text-[16px]">
                    {currentData.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                    {currentData.metrics.map((metric, index) => (
                      <div
                        key={index}
                        className="rounded-2xl border border-white/8 bg-white/[0.04] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-500 hover:border-primary/30 md:p-5"
                      >
                        <div className="mb-1.5 font-serif text-xl leading-none text-white transition-colors group-hover:text-primary md:mb-2 md:text-2xl">
                          {metric.value}
                        </div>
                        <div className="text-[8px] font-bold uppercase tracking-widest text-white/40 md:text-[9px]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-white/8 bg-white/[0.04] p-5 shadow-[0_12px_30px_rgba(0,0,0,0.25)] md:p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <Target className="h-4 w-4 text-primary/80" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/55">Core Competitive Advantages</span>
                  </div>
                  <div className="grid gap-4">
                    {currentData.capabilities.map((capability, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="mt-1.5 h-2 w-2 rounded-full bg-primary/70 shadow-[0_0_12px_rgba(197,160,89,0.45)]" />
                        <span className="text-[13px] font-medium leading-relaxed text-slate-300 md:text-[14px]">
                          {capability}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ThesisSection;
