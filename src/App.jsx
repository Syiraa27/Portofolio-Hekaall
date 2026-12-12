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
  const [routeBarKey, setRouteBarKey] = useState(0);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('hekaall_intro_seen_v1');
    } catch (_e) {
      return false;
    }
  });

  const routeBarTimerRef = useRef(null);
  const pendingScrollRef = useRef(null);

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
      if (routeBarTimerRef.current) clearTimeout(routeBarTimerRef.current);
    };
  }, []);

  /**
   * Apple/Linear-style top editorial loading bar + soft crossfade-slide transition.
   */
  const triggerRouteBar = useCallback(() => {
    if (routeBarTimerRef.current) clearTimeout(routeBarTimerRef.current);
    setRouteBarKey((n) => n + 1);
    routeBarTimerRef.current = setTimeout(() => {
      setRouteBarKey(0);
    }, 520);
  }, []);

  const flushPendingScroll = useCallback(() => {
    const task = pendingScrollRef.current;
    if (!task) return;
    pendingScrollRef.current = null;
    if (task.type === 'top') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } else if (task.type === 'selector') {
      requestAnimationFrame(() => {
        const target = document.querySelector(task.selector);
        if (target) {
          target.scrollIntoView({ behavior: 'auto' });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        }
      });
    }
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
    triggerRouteBar();
    pendingScrollRef.current = { type: 'top' };
    const targetHash = `#project/${projectKey}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveView({ type: 'project', key: projectKey });
    }
  }, [triggerRouteBar]);

  const openCertificatesTab = useCallback((certIndex = 0) => {
    triggerRouteBar();
    pendingScrollRef.current = { type: 'top' };
    const targetHash = `#view/certificates/${certIndex}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveView({ type: 'certificates', index: certIndex });
    }
  }, [triggerRouteBar]);

  const backToHomeSection = useCallback((sectionId) => {
    triggerRouteBar();
    pendingScrollRef.current = { type: 'selector', selector: `#${sectionId}` };
    setActiveView(null);
    const hash = `#${sectionId}`;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', hash);
    } else {
      window.location.hash = hash;
    }
  }, [triggerRouteBar]);

  const handleNavigateSection = useCallback((href) => {
    if (activeView) {
      triggerRouteBar();
      pendingScrollRef.current = { type: 'selector', selector: href };
      setActiveView(null);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', href);
      } else {
        window.location.hash = href;
      }
      return;
    }

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', href);
    } else {
      window.location.hash = href;
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }, [activeView, triggerRouteBar]);

  const handleCloseCv = useCallback(() => {
    setCvOpen(false);
  }, []);

  const activeViewKey =
    activeView?.type === 'project'
      ? `project-${activeView.key}`
      : activeView?.type === 'certificates'
        ? `certificates-${activeView.index}`
        : 'home-main';

  return (
    <MotionConfig reducedMotion="never">
      <RemotionScrollBar />

      <AnimatePresence>
        {routeBarKey > 0 && (
          <motion.div
            key={`route-bar-${routeBarKey}`}
            className="route-progress-bar"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{
              scaleX: [0, 0.72, 1],
              opacity: [1, 1, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.48,
              times: [0, 0.62, 1],
              ease: [0.16, 1, 0.3, 1]
            }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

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
        <AnimatePresence mode="wait" onExitComplete={flushPendingScroll}>
          <motion.div
            key={activeViewKey}
            className="route-view-shell"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeView?.type === 'project' ? (
              <ProjectDetailView
                projectKey={activeView.key}
                lang={lang}
                onSelectProject={openProjectTab}
                onBack={() => backToHomeSection('work')}
              />
            ) : activeView?.type === 'certificates' ? (
              <CertificatesDetailView
                lang={lang}
                initialIndex={activeView.index}
                onSelectProject={openProjectTab}
                onBack={() => backToHomeSection('certificates')}
              />
            ) : (
              <div>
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
          </motion.div>
        </AnimatePresence>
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
    </MotionConfig>
  );
}
