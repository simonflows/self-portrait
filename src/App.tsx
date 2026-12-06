import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Chapter01Individ } from './components/chapters/Chapter01Individ';
import { Chapter02Individuality } from './components/chapters/Chapter02Individuality';
import { Chapter03Personality } from './components/chapters/Chapter03Personality';
import { Chapter04Temperament } from './components/chapters/Chapter04Temperament';
import { Chapter05Values } from './components/chapters/Chapter05Values';
import { Chapter06Activity } from './components/chapters/Chapter06Activity';
import { Chapter07Worldview } from './components/chapters/Chapter07Worldview';
import { Chapter08SpiritualCulture } from './components/chapters/Chapter08SpiritualCulture';
import { Chapter09Art } from './components/chapters/Chapter09Art';
import { Chapter10ScienceEducation } from './components/chapters/Chapter10ScienceEducation';
import { Chapter11Subculture } from './components/chapters/Chapter11Subculture';
import { SectionPsychology } from './components/chapters/SectionPsychology';
import { ApertureManifesto } from './components/ui/ApertureManifesto';
import { BackgroundWave } from './components/ui/BackgroundWave';
import { CurvedLoop } from './components/ui/CurvedLoop';
import { CHAPTERS } from './data/portraitData';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
  }
  return 'dark';
}

function getInitialEco(): boolean {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-eco') === 'true';
  }
  return false;
}

const SECTION_IDS = [
  ...CHAPTERS.slice(0, 4).map((c) => c.id),
  'psychology',
  ...CHAPTERS.slice(4).map((c) => c.id),
];

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [ecoMode, setEcoMode] = useState<boolean>(getInitialEco);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('dossier-theme', next);
      } catch {}
      return next;
    });
  }, []);

  const toggleEco = useCallback(() => {
    setEcoMode((prev) => {
      const next = !prev;
      document.documentElement.setAttribute('data-eco', String(next));
      try {
        localStorage.setItem('dossier-eco', String(next));
      } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0 },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onScrollTop = () => {
      if (window.scrollY < 220) setActiveSectionId('');
    };
    window.addEventListener('scroll', onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, []);

  const navigateTo = (id: string | null) => {
    if (!id) {
      window.scrollTo({ top: 0, behavior: ecoMode ? 'auto' : 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: ecoMode ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <BackgroundWave ecoMode={ecoMode} />

      <div className="relative z-10">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          ecoMode={ecoMode}
          onToggleEco={toggleEco}
          activeSectionId={activeSectionId}
          onNavigate={navigateTo}
        />

        <Hero
          ecoMode={ecoMode}
          onStartDossier={() => navigateTo(CHAPTERS[0].id)}
          onJumpToPsychology={() => navigateTo('psychology')}
        />

        <CurvedLoop
          marqueeText="ИНДИВИД ✦ ИНДИВИДУАЛЬНОСТЬ ✦ ЛИЧНОСТЬ ✦ ТЕМПЕРАМЕНТ ✦ ПСИХОПРОФИЛЬ ✦ ЦЕННОСТИ ✦ ДЕЯТЕЛЬНОСТЬ ✦ МИРОВОЗЗРЕНИЕ ✦ ДУХОВНАЯ КУЛЬТУРА ✦ ИСКУССТВО ✦ НАУКА ✦ СУБКУЛЬТУРА"
          ecoMode={ecoMode}
          className="my-2 text-[var(--ink-muted)]"
        />

        <main className="mx-auto max-w-6xl space-y-24 px-4 pt-10 sm:space-y-28 sm:px-6">
          <Chapter01Individ ecoMode={ecoMode} />
          <Chapter02Individuality ecoMode={ecoMode} />
          <Chapter03Personality ecoMode={ecoMode} />
          <Chapter04Temperament
            ecoMode={ecoMode}
            onOpenPsychology={() => navigateTo('psychology')}
          />

          <SectionPsychology ecoMode={ecoMode} />

          <Chapter05Values ecoMode={ecoMode} />
        </main>

        <ApertureManifesto
          ecoMode={ecoMode}
          onJumpToPart2={() => navigateTo(CHAPTERS[5].id)}
        />

        <main className="mx-auto max-w-6xl space-y-24 px-4 sm:space-y-28 sm:px-6">
          <Chapter06Activity ecoMode={ecoMode} />
          <Chapter07Worldview ecoMode={ecoMode} />
          <Chapter08SpiritualCulture ecoMode={ecoMode} />
          <Chapter09Art ecoMode={ecoMode} />
          <Chapter10ScienceEducation ecoMode={ecoMode} />
          <Chapter11Subculture ecoMode={ecoMode} />
        </main>

        <Footer onBackToTop={() => navigateTo(null)} />
      </div>
    </div>
  );
}
