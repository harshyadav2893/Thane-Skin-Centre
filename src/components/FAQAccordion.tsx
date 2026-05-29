import React, { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, ChevronUp, Stethoscope } from 'lucide-react';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState<number | null>(1); // Default first one open for immediately interactive feel

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div 
            key={faq.id}
            className={`rounded-2xl border transition-all duration-300 ${
              isOpen 
                ? 'bg-white border-[#d5e9e8] shadow-sm' 
                : 'bg-white/80 border-slate-200/80 hover:border-slate-300'
            }`}
          >
            {/* Accordion Header */}
            <button
              onClick={() => toggle(faq.id)}
              className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
              aria-expanded={isOpen}
            >
              <div className="flex gap-3">
                <span className="text-xs font-mono font-semibold text-cyan-700/60 mt-1">
                  {faq.id < 10 ? `0${faq.id}` : faq.id}
                </span>
                <span className="font-serif font-bold text-base sm:text-lg text-slate-800 leading-tight">
                  {faq.question}
                </span>
              </div>
              <span className={`p-1 rounded-full bg-slate-50 transition-transform duration-300 mt-0.5 ${
                isOpen ? 'bg-[#0e7490]/10 text-[#0e7490] rotate-180' : 'text-slate-400'
              }`}>
                <ChevronDown className="w-5 h-5" />
              </span>
            </button>

            {/* Accordion Body */}
            <div 
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
              }`}
            >
              <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed font-sans pl-11 border-t border-slate-50">
                <p>{faq.answer}</p>
                {faq.id === 2 && (
                  <div className="mt-3 flex items-center">
                    <a
                      href="mailto:support@thaneskincentre.com?subject=Request%20for%20teleconsultation"
                      className="text-xs font-bold text-[#e0533c] hover:text-[#c8432c] hover:underline"
                    >
                      Email to support@thaneskincentre.com →
                    </a>
                  </div>
                )}
                {faq.id === 9 && (
                  <div className="mt-3">
                    <a
                      href="#contact"
                      className="text-xs font-bold text-[#0e7490] hover:underline"
                    >
                      View on Interactive Directions Map Below ↓
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
