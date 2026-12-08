import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, Copy, Check, Mail, Github, Linkedin, GraduationCap } from 'lucide-react';

interface HeroProps {
  onOpenCV: () => void;
  onShowToast: (text: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCV, onShowToast }) => {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const fr = language === 'fr';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      onShowToast(fr ? 'Adresse e-mail copiée.' : 'Email address copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onShowToast(fr ? 'Copie impossible sur ce navigateur.' : 'Clipboard access is unavailable.');
    }
  };

  return (
    <section id="top" className="px-4 sm:px-6 lg:px-8 pt-32 pb-20">
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-medium tracking-wide mb-5" style={{ color: 'var(--accent)' }}>
          {PERSONAL_INFO.location} <span aria-hidden="true">/</span> {fr ? 'Portfolio' : 'Portfolio'}
        </p>
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl leading-[1.04] font-semibold mb-6" style={{ color: 'var(--ink)' }}>
            {PERSONAL_INFO.fullName}
          </h1>
          <p className="text-lg sm:text-2xl leading-relaxed max-w-3xl" style={{ color: 'var(--muted)' }}>
            {fr
              ? 'Étudiant en mathématiques appliquées et informatique. Je m’intéresse aux méthodes numériques, aux algorithmes et au développement logiciel.'
              : 'Applied mathematics and computer science student interested in numerical methods, algorithms and software development.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 mt-9">
          <a href="#projects" className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white" style={{ background: '#245b83', borderRadius: 5 }}>
            {fr ? 'Voir les projets' : 'View projects'} <ArrowUpRight size={16} />
          </a>
          <button type="button" onClick={onOpenCV} className="inline-flex items-center gap-2 px-5 py-3 text-sm border" style={{ borderColor: 'var(--line)', background: 'var(--surface)', color: 'var(--ink)', borderRadius: 5 }}>
            <GraduationCap size={16} /> {fr ? 'Parcours académique' : 'Academic profile'}
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-9 pt-6 border-t text-sm" style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}>
          <a className="inline-flex items-center gap-2 hover:underline" href={PERSONAL_INFO.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
          <a className="inline-flex items-center gap-2 hover:underline" href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
          <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 hover:underline"><Mail size={16} /> {PERSONAL_INFO.email} {copied ? <Check size={14} /> : <Copy size={13} />}</button>
        </div>
      </div>
    </section>
  );
};
