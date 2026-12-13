import React, { useState, useEffect, useCallback, useRef } from 'react';
import { flushSync } from 'react-dom';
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
import ContextualCursor from './components/ContextualCursor.jsx';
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
  const [routeOverlay, setRouteOverlay] = useState(null);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('hekaall_intro_seen_v1');
    } catch (_e) {
      return false;
    }
  });

  const routeSwapTimerRef = useRef(null);
  const routeEndTimerRef = useRef(null);
  const routeTickRef = useRef(0);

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
      if (routeSwapTimerRef.current) clearTimeout(routeSwapTimerRef.current);
      if (routeEndTimerRef.current) clearTimeout(routeEndTimerRef.current);
    };
  }, []);

  /**
   * Theme-matched frosted glass transition + visible top progress bar + minimalist pill:
   * - Zero blank white flash and zero harsh blue fullscreen crash.
   * - Swaps route & scroll position cleanly behind the frosted veil (~160ms), then reveals smoothly.
   */
  const runFrostedTransition = useCallback((label, onMidSwap) => {
    if (routeSwapTimerRef.current) clearTimeout(routeSwapTimerRef.current);
    if (routeEndTimerRef.current) clearTimeout(routeEndTimerRef.current);
    routeTickRef.current += 1;
    setRouteOverlay({ tick: routeTickRef.current, label });

    routeSwapTimerRef.current = setTimeout(() => {
      onMidSwap();
    }, 160);

    routeEndTimerRef.current = setTimeout(() => {
      setRouteOverlay(null);
    }, 420);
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
    const suite = SHOWCASES[projectKey];
    if (!suite) return;
    const label = suite.title?.[lang] || suite.title?.id || projectKey;
    runFrostedTransition(label, () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      const targetHash = `#project/${projectKey}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setActiveView({ type: 'project', key: projectKey });
      }
    });
  }, [lang, runFrostedTransition]);

  const openCertificatesTab = useCallback((certIndex = 0) => {
    const label = lang === 'id' ? 'Sertifikat & Kredensial' : 'Certificates & Credentials';
    runFrostedTransition(label, () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      const targetHash = `#view/certificates/${certIndex}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setActiveView({ type: 'certificates', index: certIndex });
      }
    });
  }, [lang, runFrostedTransition]);

  const backToHomeSection = useCallback((sectionId) => {
    const label =
      sectionId === 'certificates'
        ? lang === 'id'
          ? 'Sertifikat'
          : 'Certificates'
        : lang === 'id'
          ? 'Karya Pilihan'
          : 'Selected Work';
    runFrostedTransition(label, () => {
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
  }, [lang, runFrostedTransition]);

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
      const labelMap = {
        '#top': lang === 'id' ? 'Beranda' : 'Home',
        '#services': lang === 'id' ? 'Keahlian' : 'Skills',
        '#work': lang === 'id' ? 'Karya Pilihan' : 'Selected Work',
        '#certificates': lang === 'id' ? 'Sertifikat' : 'Certificates',
        '#contact': lang === 'id' ? 'Kontak' : 'Contact'
      };
      runFrostedTransition(labelMap[href] || 'hekaall', jumpNow);
    } else {
      jumpNow();
    }
  }, [activeView, lang, runFrostedTransition]);

  const handleToggleTheme = useCallback((e) => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (
      typeof document === 'undefined' ||
      typeof document.startViewTransition !== 'function' ||
      reduceMotion
    ) {
      setTheme(nextTheme);
      return;
    }

    let cx = window.innerWidth - 48;
    let cy = 36;
    if (e?.currentTarget?.getBoundingClientRect) {
      const rect = e.currentTarget.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
    } else if (typeof e?.clientX === 'number' && typeof e?.clientY === 'number') {
      cx = e.clientX;
      cy = e.clientY;
    }

    const endRadius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
      document.documentElement.setAttribute('data-theme', nextTheme);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${cx}px ${cy}px)`,
              `circle(${endRadius}px at ${cx}px ${cy}px)`
            ]
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      })
      .catch(() => {});
  }, [theme]);

  const handleCloseCv = useCallback(() => {
    setCvOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <RemotionScrollBar />
      <ContextualCursor />

      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'id' : 'en'))}
        theme={theme}
        onToggleTheme={handleToggleTheme}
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
        {routeOverlay && (
          <motion.div
            key={`route-veil-${routeOverlay.tick}`}
            className="route-frosted-veil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            <motion.div
              className="route-progress-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 0.76, 1] }}
              transition={{ duration: 0.44, times: [0, 0.6, 1], ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.div
              className="route-loading-pill"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="route-spinner" />
              <span className="route-pill-text">{routeOverlay.label}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
    </MotionConfig>
  );
}
