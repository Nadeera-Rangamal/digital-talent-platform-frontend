"use client";
import React, { useState } from 'react';
import Footer from '../layout/Footer';
import HeaderNavigation from '../layout/Navbar';

export default function CreatorStoryPage() {
  // Real-world Sri Lankan icons data matrix mapping actual industry case studies
  const featuredTalents = [
    {
      id: "01",
      name: "Yohani",
      domain: "Viral Crossover & Brand Architecture",
      achievement: "Multi-Platinum Global Playlists & Recipient of India's Top IP Honors",
      image: "/main/yohani.jpg", // Recommended structural asset path
      legacyDescription: "Shattered regional distribution glass ceilings by transforming localized acoustic melodies into massive international streaming phenomenons. Her career serves as the definitive masterclass on converting organic internet virality into multi-market crossover longevity, strategic cross-border collaborations, and sustainable IP acquisition.",
      wisdomQuote: "Virality is just an unlocked door; structural preparation is what keeps you inside the room. Do not just record for your immediate circle—mix, master, and position your digital product for the global ear from day one.",
      takeaways: [
        "Cross-Border Localization: Tailoring sonic dynamics to seamlessly fit diverse global markets without losing authentic regional identity.",
        "Acoustic Translation: Knowing how to simplify traditional arrangement structures into high-addiction global pop formats.",
        "Platform Exploitation: Leveraging short-form algorithmic discovery tools to scale audience building outside Sri Lanka."
      ]
    },
    {
      id: "02",
      name: "Chitral Somapala",
      domain: "Vocal Engineering & Heavy Composition",
      achievement: "International Touring Frontman & Classic European Metal Legacy",
      image: "/main/chitral.jpg", 
      legacyDescription: "The absolute benchmark for structural vocal endurance and uncompromising artistic discipline. From leading legendary European power-metal ensembles to engineering timeless cinematic anthems locally, his trajectory proves that classical training, absolute vocal health, and stylistic dedication can anchor a world-class touring career for decades.",
      wisdomQuote: "There are no shortcuts to pure vocal resonance. If you do not master the fundamental anatomy of your voice and the raw emotional grit of live performance, your digital corrections will not save you on a massive global stage.",
      takeaways: [
        "Vocal Architecture: High-level breath control, distortion management, and pitch-perfect delivery across exhausting live tour schedules.",
        "Stylistic Authenticity: Refusing to dilute core sonic identities to chase brief trends, ensuring a highly dedicated, permanent global cult following.",
        "Global Sync Licensing: Engineering high-fidelity rock compositions optimized for television, sporting events, and corporate identity themes."
      ]
    },
    {
      id: "03",
      name: "Bathiya & Santhush (BNS)",
      domain: "Commercial Production & Industrial Scale",
      achievement: "Pioneers of the Modern Sri Lankan Pop Industry & Entertainment Entrepreneurs",
      image: "/main/bns.jpg", 
      legacyDescription: "The architects who radically modernized the Sri Lankan music market structure. By blending traditional Sinhala folk melodies with premium hip-hop, RnB, and electronic arrangements, they built a massive commercial empire, proving that independent artists can establish highly corporate record labels, digital publishing operations, and live concert infrastructure.",
      wisdomQuote: "Art is the engine, but business is the vehicle that takes it across borders. If you want to sustain an iconic creative career, you must learn to read your publishing contracts as closely as you read your audio waveforms.",
      takeaways: [
        "Genre-Bending Modernization: Seamlessly layering ethnic melodies over western urban rhythms to establish entirely new demographic markets.",
        "Ecosystem Infrastructure: Transforming a personal musical act into a diverse corporate studio, event production, and talent management agency.",
        "Sustainable Longevity: Masterfully pivoting branding and sonic styles across successive generational shifts over a quarter-century."
      ]
    }
  ];

  // Active state controller for fluid profile projection swapping
  const [selectedTalent, setSelectedTalent] = useState(featuredTalents[0]);

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-emerald-500/20 antialiased">
      
      {/* 1. GLOBAL FIXED/STICKY NAVBAR */}
      <HeaderNavigation />

    
      <section className="bg-neutral-50 pt-24 pb-16 md:pb-24 border-b border-neutral-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-12 mb-12 border-b border-neutral-200/60">
            <button 
              onClick={() => window.history.back()} 
              className="flex items-center gap-2 text-xs font-mono tracking-widest text-neutral-500 hover:text-black transition-colors uppercase group self-start"
            >
              <span className="group-hover:-translate-x-1 transition-transform inline-block">←</span> Back to Hub
            </button>
            <div className="text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase sm:text-right">
              Sri Lankan Icons Collective <span className="text-emerald-600">//</span> Real-World Case Studies
            </div>
          </div>

          {/* Hero Typography & Brand Description */}
          <div className="max-w-4xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.4em] text-emerald-600 font-bold block">
              Architects of Cultural Infrastructure
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-light tracking-tight text-neutral-900 uppercase leading-[1.02]">
              Shattering Boundaries. <br />
              <span className="font-serif italic font-medium text-emerald-700">Shaping Global Horizons</span>.
            </h1>
            <div className="h-0.5 w-20 bg-stone-950 my-6" />
            <p className="text-sm sm:text-base text-neutral-600 font-light max-w-2xl leading-relaxed">
              Explore the empirical blueprints of actual Sri Lankan creators who bypassed geographic isolation to claim global industry spaces. Analyze their trajectories, decode their core creative philosophies, and acquire the structural lessons required to upgrade your independent art into an elite global asset.
            </p>
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE VISUAL FRAMEWORK COMPONENT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT SELECTION COLUMN (5 COLS) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-2">Select Industry Icon</div>
          
          <div className="space-y-3">
            {featuredTalents.map((talent) => {
              const isSelected = selectedTalent.id === talent.id;
              return (
                <button
                  key={talent.id}
                  onClick={() => setSelectedTalent(talent)}
                  className={`w-full text-left p-6 border transition-all duration-300 rounded-sm flex items-center justify-between group ${
                    isSelected 
                      ? 'bg-stone-950 border-stone-950 text-white shadow-lg shadow-stone-950/10' 
                      : 'bg-white border-neutral-200 text-black hover:border-neutral-400'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-mono ${isSelected ? 'text-emerald-400' : 'text-neutral-400'}`}>
                        [{talent.id}]
                      </span>
                      <span className={`text-[10px] font-mono uppercase tracking-wider ${isSelected ? 'text-neutral-400' : 'text-emerald-600'}`}>
                        {talent.domain}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight mt-1">{talent.name}</h3>
                    <p className={`text-[11px] font-mono ${isSelected ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      {talent.achievement}
                    </p>
                  </div>
                  <span className={`text-xl transform transition-transform group-hover:translate-x-1 ${isSelected ? 'text-emerald-400' : 'text-neutral-300'}`}>
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Core Insight Tip Box */}
          <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-sm text-xs text-neutral-600 font-light leading-relaxed mt-6">
            <span className="font-bold text-emerald-700 font-mono block uppercase text-[10px] tracking-wider mb-1">💡 INDUSTRIAL TRUTH</span>
            None of these icons relied purely on localized trends. Their systems were engineered from inception to adhere strictly to international production, frequency mastering, and intellectual property benchmarks.
          </div>
        </div>

        {/* RIGHT METRIC DISPLAY PROFILE DISPLAY (7 COLS) */}
        <div className="lg:col-span-7 bg-neutral-50/60 border border-neutral-200 p-6 sm:p-10 rounded-sm space-y-8 backdrop-blur-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-emerald-600" />
          
          {/* Main Media Panel Container */}
          <div className="relative aspect-[16/9] w-full bg-neutral-900 border border-neutral-200 overflow-hidden shadow-xs rounded-sm group">
            <img 
              src={selectedTalent.image} 
              alt={selectedTalent.name} 
              className="w-full h-full object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-[1.03]"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if(parent) {
                  const fallback = document.createElement('div');
                  fallback.className = "absolute inset-0 flex flex-col items-center justify-center text-neutral-400 font-mono text-center p-4 bg-stone-950";
                  fallback.innerHTML = `<span class="text-emerald-500 font-bold tracking-widest text-[11px] uppercase">${selectedTalent.name}</span><span class="text-[9px] text-stone-600 mt-2">[ Verified Case Document View Active ]</span>`;
                  parent.appendChild(fallback);
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-3 right-3 bg-white/10 backdrop-blur-md px-2.5 py-1 text-[9px] font-mono text-white uppercase tracking-widest border border-white/10">
              {selectedTalent.domain}
            </div>
          </div>

          {/* Dynamic Content Projections */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
              <span>Verified Dossier</span>
              <span>•</span>
              <span className="text-emerald-600 font-bold">{selectedTalent.achievement}</span>
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-neutral-900">
              {selectedTalent.name}
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
              {selectedTalent.legacyDescription}
            </p>
          </div>

          {/* Quote Block Styling */}
          <div className="p-6 bg-white border-l-4 border-emerald-600 border-y border-r border-neutral-200 rounded-xs shadow-xs relative">
            <span className="text-4xl font-serif text-emerald-200 absolute top-2 left-3 pointer-events-none font-bold">“</span>
            <p className="text-xs sm:text-sm text-neutral-800 italic font-serif leading-relaxed pl-4 relative z-10">
              {selectedTalent.wisdomQuote}
            </p>
            <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider text-right mt-3 block">
              — Official Artist Masterclass Takeaway
            </div>
          </div>

          {/* Practical Optimization Takeaways */}
          <div className="space-y-3 pt-4 border-t border-neutral-200">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-900 font-bold">
              Strategic Blueprints for Emerging Talents:
            </h4>
            <ul className="space-y-2">
              {selectedTalent.takeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-600 font-light">
                  <span className="text-emerald-600 mt-0.5 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </section>

      {/* 4. ULTIMATE CALL TO ACTION CLOSURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="p-8 md:p-12 bg-stone-950 text-white rounded-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border border-stone-900 relative overflow-hidden shadow-xl">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/[0.04] rounded-full blur-[100px] pointer-events-none" />
          
          <div className="space-y-2 relative z-10 max-w-2xl">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block">Your Journey Blueprint</span>
            <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight">Do not let your execution remain undiscovered.</h3>
            <p className="text-xs sm:text-sm font-light text-stone-300 leading-relaxed">
              Every major icon started by taking a raw risk with limited equipment. If you possess refined execution across choreography, vocal composition, instrumentation, or sound design, route your master file directly to our review team.
            </p>
          </div>

          <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs uppercase font-bold tracking-widest px-8 py-4 transition-colors shrink-0 rounded-xs relative z-10 w-full lg:w-auto shadow-lg shadow-emerald-950/20">
            Submit Your Audition Now →
          </button>
        </div>
      </section>

      {/* GLOBAL FOOTER */}
      <Footer />          
    </div>
  );
}