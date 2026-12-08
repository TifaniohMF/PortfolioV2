import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  return (
    <footer className="border-t py-8 px-4 sm:px-6 lg:px-8" style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <span>{PERSONAL_INFO.shortName} · {language === 'fr' ? 'Portfolio personnel' : 'Personal portfolio'}</span>
        <div className="flex items-center gap-4">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="#top" className="inline-flex items-center gap-1"><ArrowUp size={15} /> {language === 'fr' ? 'Haut de page' : 'Back to top'}</a>
        </div>
      </div>
    </footer>
  );
};
