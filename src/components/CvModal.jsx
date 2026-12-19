import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CvModal({ open, lang, onClose }) {
  const [copyStatus, setCopyStatus] = useState('');
  const paperRef = useRef(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('modal-open');
    if (window.history && window.history.pushState) {
      window.history.pushState({ modal: 'cv' }, '');
      pushedRef.current = true;
    }

    const onPopState = () => {
      pushedRef.current = false;
      onClose();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') requestClose();
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const requestClose = () => {
    if (pushedRef.current && window.history && window.history.state && window.history.state.modal === 'cv') {
      pushedRef.current = false;
      window.history.back();
    } else {
      pushedRef.current = false;
      onClose();
    }
  };

  const handleCopyPlain = async () => {
    const plain = paperRef.current ? paperRef.current.innerText.trim() : '';
    try {
      await navigator.clipboard.writeText(plain);
      setCopyStatus(lang === 'id' ? 'Teks CV ATS disalin.' : 'ATS CV copied to clipboard.');
    } catch (_e) {
      setCopyStatus(lang === 'id' ? 'Blok teks di bawah untuk menyalin.' : 'Select text in box to copy.');
    }
    setTimeout(() => setCopyStatus(''), 3000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={requestClose}
        >
          <motion.div
            className="modal-panel modal-panel-cv"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-heading"
          >
            <div className="modal-sticky-head">
              <div className="modal-title-wrap">
                <span className="mono-label">ATS Resume · Updated 2026</span>
                <h2 id="cv-modal-heading">M. Haeqal Haesyi</h2>
              </div>
              <button type="button" className="icon-btn" onClick={requestClose} aria-label="Close resume">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="cv-toolbar">
              <a
                className="btn-editorial btn-cobalt btn-sm"
                href="assets/docs/CV-Hekaall-ATS-2026.pdf"
                download="CV-M-Haeqal-Haesyi-ATS-2026.pdf"
              >
                {lang === 'id' ? 'Unduh PDF (2026)' : 'Download PDF (2026)'}
              </a>
              <button type="button" className="btn-editorial btn-ink-outline btn-sm" onClick={handleCopyPlain}>
                {lang === 'id' ? 'Salin Teks Polos' : 'Copy Plain Text'}
              </button>
              {copyStatus && <span className="status-note" role="status">{copyStatus}</span>}
            </div>

            <article ref={paperRef} className="ats-paper">
              <header className="ats-header">
                <h3>M. Haeqal Haesyi (Hekaall)</h3>
                <p className="ats-role">3D Event Layout Designer | Field Production &amp; Logistics | Digital Product Builder</p>
                <p className="ats-contact">
                  Mojokerto, East Java, Indonesia · +62 877-5165-1123 · cemenkoi27@gmail.com<br />
                  https://hekaall.my.id · Instagram: @hekaall__ · GitHub: github.com/Syiraa27
                </p>
              </header>

              <section className="ats-section">
                <h4>Professional Summary</h4>
                <p>
                  Hybrid 3D Event Designer, Logistics PIC, and independent Digital Product Builder
                  (UIN SATU Tulungagung graduate). Experienced in designing SketchUp event
                  architecture and POSM specs for national brand activations, managing on-site
                  festival logistics across 6 Indonesian cities, and delivering utility apps and
                  web products for domestic and international buyers.
                </p>
              </section>

              <section className="ats-section">
                <h4>Core Skills</h4>
                <ul className="ats-list">
                  <li><strong>3D &amp; Visual Design:</strong> 3D Event Layout Design (SketchUp), 3D &amp; 2D Visualization, POSM Display Specs (cm), Venue Zoning</li>
                  <li><strong>Digital Product &amp; Web:</strong> Agentic Coding, Mobile Utility UI Flows, Responsive HTML/CSS &amp; React, App Rebuilds, Customer Invoicing</li>
                  <li><strong>Server &amp; Operations:</strong> Server-Side Logic &amp; Bridging, Server Traffic Monitoring, Custom Domain Setup, Maintenance Handling</li>
                  <li><strong>Field &amp; Communication:</strong> Multi-City Event Logistics &amp; Manpower (PIC), Bilingual Client Support (ID/EN), Leadership, Public Speaking, Ms. Word</li>
                </ul>
              </section>

              <section className="ats-section">
                <h4>Work &amp; Recent Project Experience</h4>
                <div className="ats-entry">
                  <div className="ats-entry-head">
                    <strong>Digital Product Builder &amp; Team Contributor · Pevita Suite &amp; Explicator Web</strong>
                    <span>2025 - 2026</span>
                  </div>
                  <ul className="ats-list">
                    <li>Built, packaged, and sold <em>Pevita Workspace</em> (commercial monthly-rental game utility &amp; boost app with 57+ modules, server logic &amp; bridging, UI customization, app rebuilds, bug fixes, and customer invoicing) to buyers in Indonesia and abroad.</li>
                    <li>Built <em>Pevita Hub (Explicator Hub)</em> mobile admin access app to manage VIP/trial buyer license keys &amp; EXIDs, sync server logic configs, push maintenance broadcasts, and monitor server traffic.</li>
                    <li>Built <em>Pevita Store</em> (<code>store.pevitaworkspace.my.id</code>), a bilingual (ID/EN) commercial web storefront featuring 2,567+ catalog assets across 24 categories, bundle cart checkout, and auto-verified dynamic QRIS invoices.</li>
                    <li>Collaborated with the team on <em>Explicator Web</em> (<code>ex-tools.explicator.web.id</code> &amp; <code>ex-panel.explicator.web.id</code>), a browser-based game utility workspace, release changelog, and admin account provisioning portal.</li>
                    <li>Handled server-side logic setup, custom domain deployment (including <code>hekaall.my.id</code> with HTTPS), routine updates, and bilingual (ID/EN) troubleshooting.</li>
                  </ul>
                </div>

                <div className="ats-entry">
                  <div className="ats-entry-head">
                    <strong>Design Layout 3D &amp; Graphic Artist · Hartaka Indonesia</strong>
                    <span>2024 - 2025</span>
                  </div>
                  <ul className="ats-list">
                    <li>Designed 3D venue layouts, entrance gates, arena stages, and partner zoning maps for <em>Dancow Indonesia Cerdas</em> across 6 cities.</li>
                    <li>Created 3-tier interior display renders and centimeter orthographic SketchUp shop drawings for POSM activations.</li>
                  </ul>
                </div>

                <div className="ats-entry">
                  <div className="ats-entry-head">
                    <strong>PIC Logistic &amp; Manpower Coordinator · Hartaka Indonesia</strong>
                    <span>2024 - 2025</span>
                  </div>
                  <ul className="ats-list">
                    <li>Coordinated manpower and production logistics across 6 cities for <em>Festival Indonesia Adalah Kita (Djarum 76)</em> and 6 cities for <em>Dancow Indonesia Cerdas</em>, including FOH stage support.</li>
                    <li>Served as Logistics &amp; Manpower PIC for <em>Samsung Quest (#GalaxyS25)</em> across 2 cities, <em>Himbara Back to 80s Gala Dinner</em>, and Surabaya EO activations.</li>
                  </ul>
                </div>
              </section>

              <section className="ats-section">
                <h4>Education</h4>
                <ul className="ats-list">
                  <li><strong>UIN SATU Tulungagung</strong> · S1 Bimbingan Konseling Islam (2019 - 2024)</li>
                  <li><strong>MAN 1 Jombang</strong> · Ilmu Pengetahuan Sosial (2016 - 2019)</li>
                  <li><strong>MTsN Tambakberas Jombang</strong> (2013 - 2016)</li>
                </ul>
              </section>

              <section className="ats-section">
                <h4>References</h4>
                <ul className="ats-list">
                  <li>Hartaka Indonesia · Instagram: @Hartaka_Indonesia</li>
                  <li>Djarum 76 · Instagram: @jalanjalanheppiii76</li>
                </ul>
              </section>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
