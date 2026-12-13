import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  KineticChars,
  KineticWordStream,
  KineticSequenceItem,
  RollingLabel,
  MagneticWrap
} from './KineticText.jsx';
import { AmbientPlexus, AmbientFooterWave } from './AmbientMotion.jsx';

const FOOTER_CHARS = 'hekaall'.split('');

function FooterWordmarkWave() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end']
  });
  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.28, 0.92, 1]);

  return (
    <motion.div ref={ref} className="footer-wordmark footer-wordmark-wave" style={{ y, opacity }} aria-label="hekaall">
      {FOOTER_CHARS.map((ch, idx) => (
        <motion.span
          key={`${ch}-${idx}`}
          className="footer-wm-char"
          whileHover={{ y: -9, rotate: idx % 2 === 0 ? -2.5 : 2.5 }}
          whileTap={{ y: -5, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 20, mass: 0.45 }}
        >
          {ch}
        </motion.span>
      ))}
    </motion.div>
  );
}

export default function ContactSection({ lang }) {
  const contactRef = useRef(null);
  const footerRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');
  const [copiedToast, setCopiedToast] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  const validate = () => {
    const nextErr = {};
    if (name.trim().length < 2) {
      nextErr.name = lang === 'id' ? 'Mohon isi nama Anda.' : 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErr.email = lang === 'id' ? 'Mohon isi alamat email yang valid.' : 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErr.message =
        lang === 'id'
          ? 'Mohon tulis pesan minimal 10 karakter.'
          : 'Please add at least a brief sentence (10+ characters).';
    }
    setErrors(nextErr);
    return Object.keys(nextErr).length === 0;
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    setFeedback('');
    if (!validate()) return;
    const text = `Halo Hekaall, saya ${name.trim()} (${email.trim()}).\n\n${message.trim()}`;
    setFeedback(
      lang === 'id'
        ? 'Membuka chat WhatsApp dengan pesan terisi...'
        : 'Opening WhatsApp chat with your pre-filled brief...'
    );
    window.open('https://wa.me/6287751651123?text=' + encodeURIComponent(text), '_blank', 'noopener');
  };

  const handleEmailDraft = () => {
    setFeedback('');
    if (!validate()) return;
    const subject = encodeURIComponent('Portfolio Inquiry from ' + name.trim());
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
    setFeedback(
      lang === 'id'
        ? 'Membuka draft email ke cemenkoi27@gmail.com...'
        : 'Opening email draft to cemenkoi27@gmail.com...'
    );
    window.location.href = `mailto:cemenkoi27@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('cemenkoi27@gmail.com');
      setCopiedToast(
        lang === 'id'
          ? 'Email disalin · cemenkoi27@gmail.com'
          : 'Email copied · cemenkoi27@gmail.com'
      );
    } catch (_e) {
      setCopiedToast('cemenkoi27@gmail.com');
    }
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setCopiedToast(''), 2500);
  };

  return (
    <>
      <section ref={contactRef} id="contact" className="section-pad contact-band">
        <AmbientPlexus hostRef={contactRef} variant="contact" />
        <div className="wrap">
          <div className="contact-panel">
            <div className="contact-left">
              <KineticSequenceItem as="span" index={0} y={10} className="mono-label">
                {lang === 'id' ? '( Mulai Proyek Bersama )' : '( Let’s Work Together )'}
              </KineticSequenceItem>
              <KineticChars
                as="h2"
                className="editorial-h2"
                text={lang === 'id' ? 'Punya brief event atau' : 'Got an event brief or'}
                italicText={lang === 'id' ? 'produk digital?' : 'digital product?'}
                stagger={0.022}
                triggerKey={`contact-h2-${lang}`}
              />
              <KineticWordStream
                as="p"
                delay={0.14}
                stagger={0.024}
                className="editorial-body"
                triggerKey={`contact-body-${lang}`}
                text={
                  lang === 'id'
                    ? 'Tersedia untuk layout 3D event, logistik produksi multi-kota, web HTML/React responsif, atau kolaborasi aplikasi utilitas.'
                    : 'Available for 3D event spatial planning, multi-city production logistics, responsive web builds, or utility product collaborations.'
                }
              />

              <KineticSequenceItem index={2} baseDelay={0.12} className="contact-meta-list">
                <div className="contact-meta-item">
                  <span className="mono-label">Email</span>
                  <div className="inline-email-row">
                    <a href="mailto:cemenkoi27@gmail.com">cemenkoi27@gmail.com</a>
                    <button type="button" className="quick-chip" onClick={handleCopyEmail}>
                      {lang === 'id' ? 'Salin' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="contact-meta-item">
                  <span className="mono-label">{lang === 'id' ? 'Tautan Langsung' : 'Direct Links'}</span>
                  <div className="social-chip-row">
                    <a className="quick-chip link-chip" href="https://wa.me/6287751651123" target="_blank" rel="noopener noreferrer">
                      WhatsApp ↗
                    </a>
                    <a className="quick-chip link-chip" href="https://instagram.com/hekaall__" target="_blank" rel="noopener noreferrer">
                      Instagram @hekaall__ ↗
                    </a>
                    <a className="quick-chip link-chip" href="https://github.com/Syiraa27" target="_blank" rel="noopener noreferrer">
                      GitHub @Syiraa27 ↗
                    </a>
                  </div>
                </div>

                <div className="contact-meta-item">
                  <span className="mono-label">{lang === 'id' ? 'Domisili' : 'Base'}</span>
                  <span>Mojoanyar, Mojokerto, East Java, Indonesia</span>
                </div>
              </KineticSequenceItem>
            </div>

            <form className="contact-form-col" onSubmit={handleWhatsApp} noValidate>
              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="f-name">{lang === 'id' ? 'Nama' : 'Name'}</label>
                  <input
                    id="f-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'id' ? 'Nama Anda' : 'Your name'}
                  />
                  <span className="field-err">{errors.name || ''}</span>
                </div>

                <div className="form-field">
                  <label htmlFor="f-email">Email</label>
                  <input
                    id="f-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                  />
                  <span className="field-err">{errors.email || ''}</span>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="f-msg">{lang === 'id' ? 'Detail Proyek / Pesan' : 'Brief or Inquiry'}</label>
                <textarea
                  id="f-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Ceritakan kebutuhan 3D event, roadshow, atau proyek Anda...'
                      : 'Tell me about your event layout, roadshow, or project...'
                  }
                />
                <span className="field-err">{errors.message || ''}</span>
              </div>

              <div className="form-btn-row">
                <MagneticWrap className="magnetic-block">
                  <button type="submit" className="btn-editorial btn-cobalt has-roll">
                    <RollingLabel>{lang === 'id' ? 'Kirim via WhatsApp' : 'Send via WhatsApp'}</RollingLabel>
                    <span aria-hidden="true">↗</span>
                  </button>
                </MagneticWrap>
                <MagneticWrap className="magnetic-block">
                  <button type="button" className="btn-editorial btn-ink-outline has-roll" onClick={handleEmailDraft}>
                    <RollingLabel>{lang === 'id' ? 'Draft Email' : 'Email Draft'}</RollingLabel>
                  </button>
                </MagneticWrap>
              </div>
              {feedback && <p className="status-note" role="status">{feedback}</p>}
            </form>
          </div>
        </div>
      </section>

      <footer ref={footerRef} className="site-footer">
        <AmbientFooterWave hostRef={footerRef} />
        <div className="wrap footer-inner">
          <FooterWordmarkWave />
          <div className="footer-bottom">
            <span>© 2026 M. Haeqal Haesyi · hekaall.my.id · Mojokerto, ID</span>
            <a href="#top" className="footer-top-btn">
              {lang === 'id' ? 'Kembali ke atas ↑' : 'Back to top ↑'}
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {copiedToast && (
          <div className="pastel-toast-wrap" role="status" aria-live="polite">
            <motion.div
              className="pastel-toast"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            >
              <span className="pastel-toast-check" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span>{copiedToast}</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
