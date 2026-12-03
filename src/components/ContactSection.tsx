import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export const ContactSection: React.FC = () => (
  <section id="contact" className="py-20 lg:py-28 bg-slate-900 text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(#0284c710_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-3xl mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-sky-400 bg-sky-950/80 px-3 py-1 rounded border border-sky-800/40">
          <span>Official Contacts</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight">
          Contact St. Paul's High School – Kevote
        </h2>
        <p className="text-base text-slate-300">Contact the school administration by telephone or email.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a href={`tel:${schoolInfo.phoneRaw}`} className="group bg-slate-800/90 rounded-2xl p-7 border border-slate-700 shadow-xl flex items-start gap-4 hover:border-sky-400 transition-colors">
          <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center shrink-0">
            <Phone className="w-6 h-6 text-sky-400" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Telephone</span>
            <span className="font-bold text-lg text-white group-hover:text-sky-300">{schoolInfo.phone}</span>
            <span className="text-xs text-slate-400 block">Tap to call the school</span>
          </div>
        </a>
        <a href={`mailto:${schoolInfo.email}`} className="group bg-slate-800/90 rounded-2xl p-7 border border-slate-700 shadow-xl flex items-start gap-4 hover:border-sky-400 transition-colors">
          <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center shrink-0">
            <Mail className="w-6 h-6 text-sky-400" />
          </div>
          <div className="space-y-1 min-w-0">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">Email</span>
            <span className="font-bold text-base sm:text-lg text-white group-hover:text-sky-300 break-all">{schoolInfo.email}</span>
            <span className="text-xs text-slate-400 block">Tap to compose an email</span>
          </div>
        </a>
      </div>
    </div>
  </section>
);
