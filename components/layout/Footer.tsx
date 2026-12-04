"use client";
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black text-neutral-500 border-t border-neutral-900 pt-16 pb-12 w-full">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Top Grid Sections */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-4">
          
          {/* Brand Manifesto Panel */}
          <div className="md:col-span-6 space-y-3">
            <span className="font-serif italic font-bold text-white text-md tracking-wide">
              MasterClass
            </span>
            <p className="text-xs text-neutral-600 max-w-sm leading-relaxed font-light">
              High-end modular web implementation optimized for final year project presentation rules. Built with robust semantic containers.
            </p>
          </div>
          
          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-2 text-xs">
            <h4 className="text-neutral-400 font-semibold uppercase tracking-wider font-mono text-[11px]">
              Navigation Context
            </h4>
            <ul className="space-y-1.5 font-light">
              <li>
                <a href="/about" className="hover:text-white transition-colors duration-200">
                  About the Platform
                </a>
              </li>
              <li>
                <a href="/talent" className="hover:text-white transition-colors duration-200">
                  Talents
                </a>
              </li>
              <li>
                <a href="/competition" className="hover:text-white transition-colors duration-200">
                  Competitions
                </a>
              </li>
            </ul>
          </div>
          
          {/* Legal Framework Column */}
          <div className="md:col-span-3 space-y-2 text-xs">
            <h4 className="text-neutral-400 font-semibold uppercase tracking-wider font-mono text-[11px]">
              Legal Framework
            </h4>
            <ul className="space-y-1.5 font-light">
              <li>
                <a href="/privacy" className="hover:text-white transition-colors duration-200">
                  Privacy Principles
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition-colors duration-200">
                  Terms of Deployment
                </a>
              </li>
              <li>
                <a href="/cookies" className="hover:text-white transition-colors duration-200">
                  Cookie Configurations
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom System Meta Panel */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-wider">
          <p className="text-neutral-600 uppercase text-center sm:text-left">
            © 2026 RE-ENGINEERED PLATFORM INTERFACE. ALL RIGHTS RESERVED FOR ACADEMIC REVIEWS.
          </p>
          {/* <div className="flex gap-4 items-center">
            <span className="text-neutral-800 bg-neutral-950 px-2 py-0.5 rounded-xs border border-neutral-900 select-none">
              NODE_ENV: PRODUCTION
            </span>
          </div> */}
        </div>

      </div>
    </footer>
  );
}