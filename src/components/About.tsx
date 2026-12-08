import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';

export const About: React.FC = () => {
  const { language } = useLanguage();
  const fr = language === 'fr';
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="space-y-8">
        <div>
          <p className="text-sm mb-3" style={{ color: 'var(--accent)' }}>{fr ? '01 / Présentation' : '01 / About'}</p>
          <h2>{fr ? 'À propos' : 'About me'}</h2>
        </div>
        <div className="max-w-3xl space-y-4 text-base leading-8" style={{ color: 'var(--muted)' }}>
          {PERSONAL_INFO.aboutParagraphs[language].slice(0, 2).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        <div className="grid sm:grid-cols-3 gap-5 pt-4 border-t" style={{ borderColor: 'var(--line)' }}>
          {[
            { title: fr ? 'Mathématiques appliquées' : 'Applied mathematics', detail: fr ? 'Algèbre linéaire, analyse numérique et optimisation.' : 'Linear algebra, numerical analysis and optimization.' },
            { title: fr ? 'Programmation' : 'Programming', detail: fr ? 'Python, C et développement web.' : 'Python, C and web development.' },
            { title: fr ? 'Méthode de travail' : 'Working approach', detail: fr ? 'Comprendre, implémenter, tester et documenter.' : 'Understand, implement, test and document.' }
          ].map((item) => <div key={item.title} className="pt-4"><h3 className="text-lg font-semibold mb-2">{item.title}</h3><p className="text-sm leading-6" style={{ color: 'var(--muted)' }}>{item.detail}</p></div>)}
        </div>
      </div>
    </section>
  );
};
