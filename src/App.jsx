import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import SkillsDeck from './components/SkillsDeck.jsx';
import WorkShowcase from './components/WorkShowcase.jsx';
import CertificatesSection from './components/CertificatesSection.jsx';
import AboutAndServices from './components/AboutAndServices.jsx';
import ContactSection from './components/ContactSection.jsx';
import ProjectDetailView from './components/ProjectDetailView.jsx';
import CertificatesDetailView from './components/CertificatesDetailView.jsx';
import CvModal from './components/CvModal.jsx';
import { RemotionScrollBar } from './components/KineticText.jsx';
import { SHOWCASES } from './data/portfolioData.js';

const getViewFromHash = () => {
  const hash = window.location.hash || '';
  const mProj = hash.match(/^#project\/([a-z]+)$/);
  if (mProj && SHOWCASES[mProj[1]]) {
    return { type: 'project', key: mProj[1] };
  }
  const mCert = hash.match(/^#view\/certificates(?:\/(\d+))?$/);
  if (mCert) {
    return { type: 'certificates', index: mCert[1] ? Number(mCert[1]) : 0 };
  }
  return null;
};

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('hekaall_lang');
      return saved === 'id' ? 'id' : 'en';
    } catch (_e) {
      return 'en';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('hekaall_theme_v3');
      return saved === 'dark' ? 'dark' : 'light';
    } catch (_e) {
      return 'light';
    }
  });

  const [activeView, setActiveView] = useState(() => getViewFromHash());
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('hekaall_lang', lang);
    } catch (_e) {}
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0C0E2B' : '#F6F0E4');
    try {
      localStorage.setItem('hekaall_theme_v3', theme);
    } catch (_e) {}
  }, [theme]);

  useEffect(() => {
    const syncHash = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  const openProjectTab = useCallback((projectKey) => {
    if (!SHOWCASES[projectKey]) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (window.location.hash !== `#project/${projectKey}`) {
      window.location.hash = `#project/${projectKey}`;
    } else {
      setActiveView({ type: 'project', key: projectKey });
    }
  }, []);

  const openCertificatesTab = useCallback((certIndex = 0) => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const targetHash = `#view/certificates/${certIndex}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveView({ type: 'certificates', index: certIndex });
    }
  }, []);

  const backToHomeSection = useCallback((sectionId) => {
    setActiveView(null);
    const hash = `#${sectionId}`;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', hash);
    } else {
      window.location.hash = hash;
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'auto' });
    });
  }, []);

  const handleNavigateSection = useCallback((href) => {
    setActiveView(null);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', href);
    } else {
      window.location.hash = href;
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  const handleCloseCv = useCallback(() => {
    setCvOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <RemotionScrollBar />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'id' : 'en'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onOpenCv={() => setCvOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content">
        <AnimatePresence mode="wait">
          {activeView?.type === 'project' ? (
            <ProjectDetailView
              key={`project-${activeView.key}`}
              projectKey={activeView.key}
              lang={lang}
              onSelectProject={openProjectTab}
              onBack={() => backToHomeSection('work')}
            />
          ) : activeView?.type === 'certificates' ? (
            <CertificatesDetailView
              key={`certificates-${activeView.index}`}
              lang={lang}
              initialIndex={activeView.index}
              onSelectProject={openProjectTab}
              onBack={() => backToHomeSection('certificates')}
            />
          ) : (
            <div key="home-main">
              <HeroSection lang={lang} onOpenCv={() => setCvOpen(true)} />

              <SkillsDeck lang={lang} onOpenProject={openProjectTab} />

              <WorkShowcase lang={lang} onOpenProject={openProjectTab} />

              <CertificatesSection
                lang={lang}
                onOpenCertificates={openCertificatesTab}
                onOpenCv={() => setCvOpen(true)}
              />

              <AboutAndServices lang={lang} onOpenCv={() => setCvOpen(true)} />

              <ContactSection lang={lang} />
            </div>
          )}
        </AnimatePresence>
      </main>

      <CvModal open={cvOpen} lang={lang} onClose={handleCloseCv} />
    </MotionConfig>
  );
}
