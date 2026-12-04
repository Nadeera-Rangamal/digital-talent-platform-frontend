"use client";

import { useState, useRef, useEffect, type SVGProps as ReactSVGProps } from "react";
import Link from 'next/link';
import Footer from '../layout/Footer';
import Navbar from '../layout/Navbar';

type SVGProps = ReactSVGProps<SVGSVGElement>;

// ============================================================
// BRAND ICONS & VECTOR ASSETS
// ============================================================
const Star = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);
const ArrowRight = (props: SVGProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

// ============================================================
// DATA SETS
// ============================================================
const PATHWAY_DATA = {
  title: "Global Execution Pathways",
  subtitle: "Architectural Benchmarks of International Icons",
  description: "An uncompromised breakdown of how the world's elite creators, directors, and orchestral collectives engineer their distribution networks, optimize cross-disciplinary teams, and scale global intellectual property.",
  
  milestones: [
    {
      phase: "Phase 01",
      title: "Sonic World-Building (The Weeknd / XO Blueprint)",
      focus: "Algorithmic Domination & Aesthetic Evolution",
      summary: "How to engineer highly addictive sonic eras by merging distinct cinematic narratives, vintage analog textures, and modern global pop algorithms.",
      executionSteps: [
        "Narrative-Driven Product Eras: Developing complete visual and auditory character arcs for an album cycle to ensure instant cultural immersion and high-value brand equity.",
        "Analog-Digital Hybrid Maximization: Layering dark, vintage 1980s synth wave textures under highly polished, modern pop mastering chains to appeal to cross-generational demographics.",
        "Streaming Ecosystem Exploitation: Executing highly strategic platform syndication and global radio takeovers to sustain multi-week Billboard record-breaking trajectories."
      ],
      metric: "First Artist to Hit 100 Million Monthly Spotify Listeners Globally"
    },
    {
      phase: "Phase 02",
      title: "Team Orchestration & Scale (Hans Zimmer Ensemble)",
      focus: "Cinematic Sound Design & Production Infrastructure",
      summary: "Building an elite collective of sound designers, synth programmers, and instrumentalists to seamlessly deliver complex sonic landscapes under intense studio timelines.",
      executionSteps: [
        "Cross-Disciplinary Synergy: Merging traditional classical orchestras with heavy electronic soundscapes, industrial synthesizers, and non-traditional world instruments.",
        "Distributed Production Pipelines: Leveraging specialized engineers, co-composers, and technical sound designers to execute massive multi-million dollar cinematic intellectual properties (e.g., Dune, Interstellar).",
        "Acoustic Technology Innovation: Utilizing custom-built digital sample libraries and proprietary synthesizers to establish a permanent, unmistakable sonic footprint in the film industry."
      ],
      metric: "Multi-Academy & Grammy Winning Trans-Global Concert Tours"
    },
    {
      phase: "Phase 03",
      title: "Multi-Disciplinary Integration (Kojima Productions)",
      focus: "Cinematic Direction & Interactive Technology",
      summary: "Transforming independent creative vision into a massive global studio infrastructure by uniting world-class audio, visual, and narrative talent.",
      executionSteps: [
        "Hollywood-Grade Creative Convergence: Uniting world-class digital actors, elite ambient recording artists, and visionary graphic programmers under a singular, uncompromising auteur vision.",
        "Global Independent Scaling: Bypassing legacy corporate constraints by establishing an independent, agile production framework backed by high-tier international technology partnerships.",
        "Transmedia Intellectual Property: Crafting deep, atmospheric, philosophically complex narratives that extend past interactive platforms into global merchandising, cinema, and design culture."
      ],
      metric: "Pioneered New Architectural Sub-Genres in Modern Interactive Media"
    }
  ]
};

export default function CreatorPathwayPage() {
  const [activePhase, setActivePhase] = useState(PATHWAY_DATA.milestones[0]);

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-emerald-500/20 antialiased">
      
      {/* GLOBAL NAVBAR */}
      <Navbar /> 

     
      <section className="bg-neutral-50 pt-24 pb-16 md:pb-24 border-b border-neutral-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-12 mb-12 border-b border-neutral-200/60">
            <button 
              onClick={() => window.history.back()} 
              className="flex items-center gap-2 text-xs font-mono tracking-widest text-neutral-500 hover:text-black transition-colors uppercase group self-start"
            >
              <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span> Return to Icons
            </button>
            <div className="text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase sm:text-right">
              Global Operation Matrix <span className="text-emerald-600">//</span> International Frameworks
            </div>
          </div>

          {/* Hero Content Architecture */}
          <div className="max-w-4xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.4em] text-emerald-600 font-bold block">
              The Global Blueprint
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-tight text-neutral-900 uppercase leading-[1.02]">
              {PATHWAY_DATA.title}. <br />
              <span className="font-serif italic font-medium text-emerald-700">{PATHWAY_DATA.subtitle}</span>.
            </h1>
            <div className="h-0.5 w-20 bg-stone-950 my-6" />
            <p className="text-sm sm:text-base text-neutral-600 font-light max-w-2xl leading-relaxed">
              {PATHWAY_DATA.description}
            </p>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE PATHWAY GRID (SPLIT VIEW) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT COLUMN: PHASE SELECTION LIST (5 COLS) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2">Select Global Framework</div>
          
          <div className="space-y-3">
            {PATHWAY_DATA.milestones.map((milestone) => {
              const isActive = activePhase.phase === milestone.phase;
              return (
                <button
                  key={milestone.phase}
                  onClick={() => setActivePhase(milestone)}
                  className={`w-full text-left p-6 border transition-all duration-300 rounded-sm flex items-center justify-between group ${
                    isActive 
                      ? 'bg-stone-950 border-stone-950 text-white shadow-lg shadow-stone-950/10' 
                      : 'bg-white border-neutral-200 text-black hover:border-neutral-400'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-mono ${isActive ? 'text-emerald-400' : 'text-neutral-400'}`}>
                        [{milestone.phase}]
                      </span>
                      <span className={`text-[10px] font-mono uppercase tracking-wider ${isActive ? 'text-neutral-400' : 'text-emerald-600'}`}>
                        {milestone.focus}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight mt-1">{milestone.title}</h3>
                  </div>
                  <span className={`text-xl transform transition-transform group-hover:translate-x-1 ${isActive ? 'text-emerald-400' : 'text-neutral-300'}`}>
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Educational Footnote Box */}
          <div className="p-4 bg-stone-50 border border-neutral-200 rounded-sm text-xs text-neutral-500 font-light leading-relaxed mt-6">
            <span className="font-bold text-neutral-900 font-mono block uppercase text-[10px] tracking-wider mb-1">📋 MACRO METHODOLOGY</span>
            These modules analyze raw empirical data from peak-tier global entities. They serve as actionable structures for independent teams aiming for absolute international scaling.
          </div>
        </div>

        {/* RIGHT COLUMN: INDUSTRIAL EXECUTION DEEP-DIVE (7 COLS) */}
        <div className="lg:col-span-7 bg-neutral-50/60 border border-neutral-200 p-6 sm:p-10 rounded-sm space-y-8 backdrop-blur-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-emerald-600" />

          {/* Phase Header Meta */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
              <span>Global Track</span>
              <span>•</span>
              <span className="text-emerald-600 font-bold">{activePhase.phase}</span>
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-neutral-900">
              {activePhase.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
              {activePhase.summary}
            </p>
          </div>

          {/* Empirical Data Metric Box */}
          <div className="p-6 bg-white border border-neutral-200 rounded-xs shadow-xs flex items-center justify-between">
            <div>
              <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block">Verified International Benchmark</span>
              <span className="text-base sm:text-lg font-bold font-mono uppercase text-emerald-700 tracking-tight block mt-1">
                {activePhase.metric}
              </span>
            </div>
            <div className="text-2xl font-serif text-neutral-200 select-none font-bold">WORLD//</div>
          </div>

          {/* Step-by-Step Strategic Action Breakdown */}
          <div className="space-y-4 pt-4 border-t border-neutral-200">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-bold">
              Critical Execution Protocols:
            </h4>
            
            <div className="space-y-4">
              {activePhase.executionSteps.map((step, idx) => {
                const [headline, details] = step.split(': ');
                return (
                  <div key={idx} className="flex items-start gap-4 text-xs sm:text-sm">
                    <span className="font-mono text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 rounded-full h-6 w-6 min-w-[24px] flex items-center justify-center text-[10px]">
                      0{idx + 1}
                    </span>
                    <div className="space-y-1">
                      <span className="font-bold text-neutral-900 uppercase block tracking-tight text-xs sm:text-sm">{headline}</span>
                      <p className="text-neutral-600 font-light leading-relaxed">{details}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 4. CALL TO ACTION CLOSURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="p-8 md:p-12 bg-stone-950 text-white rounded-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border border-stone-900 relative overflow-hidden shadow-xl">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/[0.04] rounded-full blur-[100px] pointer-events-none" />
          
          <div className="space-y-2 relative z-10 max-w-2xl">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block">Global Scale Access</span>
            <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight">Align your infrastructure with world-class execution.</h3>
            <p className="text-xs sm:text-sm font-light text-stone-300 leading-relaxed">
              If your team's musical orchestration, transmedia narratives, or directional master files match the precise technological benchmarks detailed above, submit your portfolio to our global network.
            </p>
          </div>

          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase font-bold tracking-widest px-8 py-4 transition-colors shrink-0 rounded-xs relative z-10 w-full lg:w-auto shadow-lg shadow-emerald-950/20">
            Initialize Global Portfolio Sync →
          </button>
        </div>
      </section>

      {/* GLOBAL FOOTER */}
      <Footer />
    </div>
  );
}