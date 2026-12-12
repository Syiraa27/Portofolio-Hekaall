import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import BrandTicker from './components/BrandTicker.jsx';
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
  const [wipeTick, setWipeTick] = useState(0);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('hekaall_intro_seen_v1');
    } catch (_e) {
      return false;
    }
  });

  const wipeSwapTimerRef = useRef(null);
  const wipeEndTimerRef = useRef(null);

  useEffect(() => {
    if (!showIntro) return;
    try {
      sessionStorage.setItem('hekaall_intro_seen_v1', '1');
    } catch (_e) {}
    const t = setTimeout(() => setShowIntro(false), 740);
    return () => clearTimeout(t);
  }, [showIntro]);

  useEffect(() => {
    return () => {
      if (wipeSwapTimerRef.current) clearTimeout(wipeSwapTimerRef.current);
      if (wipeEndTimerRef.current) clearTimeout(wipeEndTimerRef.current);
    };
  }, []);

  /**
   * Synchronized Curtain-Peak Transition:
   * Curtain sweeps UP to 100% cover (0..185ms), swaps page & scroll behind cover (190ms),
   * then sweeps OUT (245..460ms) so zero blank flash is ever visible.
   */
  const runCurtainTransition = useCallback((onMidSwap) => {
    if (wipeSwapTimerRef.current) clearTimeout(wipeSwapTimerRef.current);
    if (wipeEndTimerRef.current) clearTimeout(wipeEndTimerRef.current);
    setWipeTick((n) => n + 1);
    wipeSwapTimerRef.current = setTimeout(() => {
      onMidSwap();
    }, 185);
    wipeEndTimerRef.current = setTimeout(() => {
      setWipeTick(0);
    }, 480);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('hekaall_lang', lang);
    } catch (_e) {}
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1B2034' : '#F7F4EE');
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
    runCurtainTransition(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      const targetHash = `#project/${projectKey}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setActiveView({ type: 'project', key: projectKey });
      }
    });
  }, [runCurtainTransition]);

  const openCertificatesTab = useCallback((certIndex = 0) => {
    runCurtainTransition(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      const targetHash = `#view/certificates/${certIndex}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setActiveView({ type: 'certificates', index: certIndex });
      }
    });
  }, [runCurtainTransition]);

  const backToHomeSection = useCallback((sectionId) => {
    runCurtainTransition(() => {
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
    });
  }, [runCurtainTransition]);

  const handleNavigateSection = useCallback((href) => {
    const jumpNow = () => {
      setActiveView(null);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', href);
      } else {
        window.location.hash = href;
      }
      requestAnimationFrame(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: activeView ? 'auto' : 'smooth' });
      });
    };

    if (activeView) {
      runCurtainTransition(jumpNow);
    } else {
      jumpNow();
    }
  }, [activeView, runCurtainTransition]);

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
        activeView={activeView}
      />

      <main id="main-content">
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

            <BrandTicker lang={lang} />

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
      </main>

      <CvModal open={cvOpen} lang={lang} onClose={handleCloseCv} />

      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="studio-opening-curtain"
            className="opening-curtain"
            initial={{ y: '0%' }}
            animate={{ y: ['0%', '0%', '-100%'] }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.72, times: [0, 0.42, 1], ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            <motion.div
              className="opening-curtain-brand"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: [0, 1, 1, 0], y: [14, 0, 0, -10] }}
              transition={{ duration: 0.68, times: [0, 0.28, 0.62, 1], ease: [0.16, 1, 0.3, 1] }}
            >
              <span>hekaall</span>
              <span className="opening-curtain-dot" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {wipeTick > 0 && (
          <motion.div
            key={`wipe-${wipeTick}`}
            className="scene-wipe-curtain"
            initial={{ scaleY: 0, transformOrigin: '50% 100%' }}
            animate={{
              scaleY: [0, 1, 1, 0],
              transformOrigin: ['50% 100%', '50% 100%', '50% 0%', '50% 0%']
            }}
            transition={{ duration: 0.46, times: [0, 0.38, 0.56, 1], ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
