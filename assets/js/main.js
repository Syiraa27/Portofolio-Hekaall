'use strict';

(function () {
  const GALLERIES = {
    spatial: [
      { title: 'Dancow Gate (Front 3/4)', src: 'assets/images/projects/dancow-gate-front.jpg', alt: '3D render of the Dancow Indonesia Cerdas open-book entrance archway' },
      { title: 'Gate Plaza Approach', src: 'assets/images/projects/dancow-gate-plaza.jpg', alt: 'Exterior plaza perspective looking through the Dancow entrance gate' },
      { title: 'Indoor Arena Main Stage', src: 'assets/images/projects/dancow-indoor-stage.jpg', alt: 'Cutaway aerial 3D render of indoor sports hall stage and seating' },
      { title: 'Exterior Facade & Booths', src: 'assets/images/projects/dancow-facade-booths.jpg', alt: 'Eye-level 3D render of arena exterior facade panels and Dancow booths' },
      { title: 'Venue Aerial Overview', src: 'assets/images/projects/dancow-venue-aerial.jpg', alt: 'Elevated aerial 3D render of sports arena and outdoor canopy tents' },
      { title: 'Bird-Eye Site Plan', src: 'assets/images/projects/dancow-site-plan.jpg', alt: 'Orthographic site plan showing arena roof, tents, and parking' },
      { title: 'Full Event Isometric', src: 'assets/images/projects/dancow-overview.jpg', alt: 'Clean isometric 3D render of the full Dancow Indonesia Cerdas event area' },
      { title: 'Annotated Zoning Plan', src: 'assets/images/projects/dancow-zoning-plan.jpg', alt: 'Annotated SketchUp zoning diagram labeling main stage, booths, and bazaar' },
      { title: 'Merch: Stationery & Tumblers', src: 'assets/images/projects/dancow-merch-desk.jpg', alt: '3D table mockup displaying Dancow stationery boxes and blue tumblers' },
      { title: 'Merch: Canvas Tote Bag', src: 'assets/images/projects/dancow-merch-tote.jpg', alt: '3D interior mockup of branded Dancow canvas tote bag' },
      { title: 'Pilihan Nikmat Display (3D)', src: 'assets/images/projects/display-stand-render.jpg', alt: '3D interior render of 3-tier red Pilihan Nikmat stepped display stand' },
      { title: 'Pilihan Nikmat Spec (cm)', src: 'assets/images/projects/display-stand-spec.jpg', alt: 'Technical orthographic elevation drawing measured in centimeters' }
    ],
    workspace: [
      { title: '01 · Official Broadcast & Changelog', src: 'assets/images/pevita-workspace/01-broadcast.jpg', alt: 'Pevita Workspace announcement and update broadcast modal' },
      { title: '02 · Main Menu Dashboard', src: 'assets/images/pevita-workspace/02-main-menu.jpg', alt: 'Pevita Workspace main dashboard showing town card and quick actions' },
      { title: '03 · 57+ Feature Catalog', src: 'assets/images/pevita-workspace/03-catalog.jpg', alt: 'Searchable catalog displaying 57 modular utility features' },
      { title: '04 · Unlock Skin Library (309+)', src: 'assets/images/pevita-workspace/04-unlock-skin.jpg', alt: 'Skin selection library screen inside Pevita Workspace' },
      { title: '05 · City Database Archive', src: 'assets/images/pevita-workspace/05-database.jpg', alt: 'Saved city database profiles and quick backup cards' },
      { title: '06 · Customer Accounts Manager', src: 'assets/images/pevita-workspace/06-customers.jpg', alt: 'Customer accounts list and management screen' },
      { title: '07 · Multi-Cloud Infrastructure Logic', src: 'assets/images/pevita-workspace/07-multi-cloud.jpg', alt: 'Multi-cloud stack overview listing Cloudflare, Vercel, Exabytes, and GitHub' },
      { title: '08 · Account Credentials & Digital QR', src: 'assets/images/pevita-workspace/08-credentials.jpg', alt: 'Verified license credentials and digital QR card view' },
      { title: '09 · Perks & Event Buffs Presets', src: 'assets/images/pevita-workspace/09-perks-buffs.jpg', alt: 'Perks, buffs, and event token preset controls' }
    ],
    hub: [
      { title: '01 · License Key Workspace', src: 'assets/images/pevita-hub/01-licenses.jpg', alt: 'Explicator Hub license counters and registration form' },
      { title: '02 · Direct Script & Key Editor', src: 'assets/images/pevita-hub/02-editor.jpg', alt: 'Direct logic and license key raw editor inside Pevita Hub' },
      { title: '03 · Remote Controls & Maintenance', src: 'assets/images/pevita-hub/03-controls.jpg', alt: 'Remote maintenance mode toggle and popup broadcast controls' },
      { title: '04 · Server Latency & Live Telemetry', src: 'assets/images/pevita-hub/04-traffic.jpg', alt: 'GitHub API, Cloudflare Gateway, and Telegram latency monitor' },
      { title: '05 · Device Notification & Login Alerts', src: 'assets/images/pevita-hub/05-alerts.jpg', alt: 'Real-time device login alert log and filter pills' }
    ],
    'field-stills': [
      { title: 'Dancow Indonesia Cerdas · 6-City Schedule', src: 'assets/images/field/dancow-roadshow-poster.jpg', alt: 'Official 6-city roadshow schedule poster for Dancow Indonesia Cerdas 2025' },
      { title: 'Festival 76 · Daytime Stage & Ramp Load-In', src: 'assets/images/field/djarum76-loadin.jpg', alt: 'Daytime aluminum truss stage, LED screens, and ramp fabrication' }
    ]
  };

  /* Mobile Navigation Drawer */
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (menuBtn && mobileDrawer) {
    const closeMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    };

    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* Device Screen Switchers (Separated Pevita Workspace & Pevita Hub) */
  const setupDeviceSwitcher = (targetKey, galleryKey, imgId, titleId, triggerId) => {
    const stageImg = document.getElementById(imgId);
    const stageTitle = document.getElementById(titleId);
    const stageTrigger = document.getElementById(triggerId);
    const chips = document.querySelectorAll(`.screen-chip[data-target="${targetKey}"]`);
    const thumbs = document.querySelectorAll(`.strip-thumb[data-target="${targetKey}"]`);
    const items = GALLERIES[galleryKey];
    if (!stageImg || !stageTitle || !stageTrigger || !items) return;

    const selectScreen = (idx) => {
      const item = items[idx];
      if (!item) return;
      stageImg.src = item.src;
      stageImg.alt = item.alt;
      stageTitle.textContent = item.title;
      stageTrigger.setAttribute('data-index', String(idx));

      chips.forEach((chip) => {
        chip.classList.toggle('is-active', Number(chip.getAttribute('data-index')) === idx);
      });
      thumbs.forEach((thumb) => {
        thumb.classList.toggle('is-active', Number(thumb.getAttribute('data-index')) === idx);
      });
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => selectScreen(Number(chip.getAttribute('data-index'))));
    });
    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => selectScreen(Number(thumb.getAttribute('data-index'))));
    });
  };

  setupDeviceSwitcher('ws', 'workspace', 'ws-stage-img', 'ws-stage-title', 'ws-stage-trigger');
  setupDeviceSwitcher('hub', 'hub', 'hub-stage-img', 'hub-stage-title', 'hub-stage-trigger');

  /* Field Video Reels: Play/Pause Controls + Viewport Pause Safety */
  const reelCards = document.querySelectorAll('.reel-card');
  const setReelPlaying = (video, btn, shouldPlay) => {
    if (!video || !btn) return;
    if (shouldPlay) {
      video.play().then(() => {
        btn.textContent = 'Pause';
        btn.setAttribute('aria-pressed', 'true');
      }).catch(() => {
        btn.textContent = 'Play';
        btn.setAttribute('aria-pressed', 'false');
      });
    } else {
      video.pause();
      btn.textContent = 'Play';
      btn.setAttribute('aria-pressed', 'false');
    }
  };

  reelCards.forEach((card) => {
    const video = card.querySelector('.reel-video');
    const btn = card.querySelector('.reel-play-btn');
    if (!video || !btn) return;

    btn.addEventListener('click', () => {
      const isPaused = video.paused;
      if (isPaused) {
        reelCards.forEach((other) => {
          const otherVid = other.querySelector('.reel-video');
          const otherBtn = other.querySelector('.reel-play-btn');
          if (otherVid && otherVid !== video && !otherVid.paused) {
            setReelPlaying(otherVid, otherBtn, false);
          }
        });
      }
      setReelPlaying(video, btn, isPaused);
    });
  });

  if ('IntersectionObserver' in window) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector('.reel-video');
        const btn = entry.target.querySelector('.reel-play-btn');
        if (!video || !btn) return;
        if (!entry.isIntersecting && !video.paused) {
          setReelPlaying(video, btn, false);
        } else if (entry.isIntersecting && !prefersReduced && video.dataset.autoStart === 'true') {
          setReelPlaying(video, btn, true);
        }
      });
    }, { threshold: 0.35 });

    const firstVideoCard = document.querySelector('.reel-card .reel-video');
    if (firstVideoCard) {
      firstVideoCard.closest('.reel-card').querySelector('.reel-video').dataset.autoStart = 'true';
    }
    reelCards.forEach((card) => {
      if (card.querySelector('.reel-video')) observer.observe(card);
    });
  }

  /* Process vs CV Timeline Tabs */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('[role="tabpanel"]');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  /* Lightbox Modal for Spatial Renders, Phone Screens, and Field Stills */
  const lightbox = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbKicker = document.getElementById('lightbox-kicker');
  const lbCounter = document.getElementById('lightbox-counter');
  const closeLbBtn = document.getElementById('close-lightbox');
  const prevLbBtn = document.getElementById('lightbox-prev');
  const nextLbBtn = document.getElementById('lightbox-next');

  let activeGroup = 'spatial';
  let activeIndex = 0;
  let lastTrigger = null;

  const groupLabels = {
    spatial: '3D & Spatial Design',
    workspace: 'Pevita Workspace (9 Screens)',
    hub: 'Pevita Hub (5 Screens)',
    'field-stills': 'Field Event Documentation'
  };

  const renderLightbox = () => {
    const items = GALLERIES[activeGroup] || [];
    const item = items[activeIndex];
    if (!item || !lbImg || !lbTitle || !lbKicker || !lbCounter) return;
    lbKicker.textContent = groupLabels[activeGroup] || 'Gallery';
    lbTitle.textContent = item.title;
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCounter.textContent = (activeIndex + 1) + ' / ' + items.length;
  };

  const openLightbox = (group, index, triggerEl) => {
    if (!lightbox || !GALLERIES[group]) return;
    activeGroup = group;
    activeIndex = index;
    lastTrigger = triggerEl;
    renderLightbox();
    lightbox.hidden = false;
    closeLbBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('.lightbox-trigger').forEach((el) => {
    el.addEventListener('click', () => {
      const group = el.getAttribute('data-group');
      const idx = Number(el.getAttribute('data-index') || 0);
      openLightbox(group, idx, el);
    });
  });

  const wsOpenBtn = document.getElementById('ws-open-gallery');
  const wsStageTrigger = document.getElementById('ws-stage-trigger');
  if (wsOpenBtn && wsStageTrigger) {
    wsOpenBtn.addEventListener('click', () => {
      openLightbox('workspace', Number(wsStageTrigger.getAttribute('data-index') || 0), wsOpenBtn);
    });
  }

  const hubOpenBtn = document.getElementById('hub-open-gallery');
  const hubStageTrigger = document.getElementById('hub-stage-trigger');
  if (hubOpenBtn && hubStageTrigger) {
    hubOpenBtn.addEventListener('click', () => {
      openLightbox('hub', Number(hubStageTrigger.getAttribute('data-index') || 0), hubOpenBtn);
    });
  }

  if (prevLbBtn && nextLbBtn) {
    prevLbBtn.addEventListener('click', () => {
      const items = GALLERIES[activeGroup] || [];
      activeIndex = (activeIndex - 1 + items.length) % items.length;
      renderLightbox();
    });
    nextLbBtn.addEventListener('click', () => {
      const items = GALLERIES[activeGroup] || [];
      activeIndex = (activeIndex + 1) % items.length;
      renderLightbox();
    });
  }

  if (closeLbBtn && lightbox) {
    closeLbBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* Copy Email */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || '';
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = 'Copied ' + email + ' to clipboard.';
      } catch (_err) {
        copyStatus.textContent = 'Email: ' + email;
      }
    });
  }

  /* Contact Modal & Form Validation */
  const contactModal = document.getElementById('contact-modal');
  const openContactBtn = document.getElementById('open-contact-modal');
  const closeContactBtn = document.getElementById('close-contact-modal');
  const contactForm = document.getElementById('contact-form');
  const senderName = document.getElementById('sender-name');
  const senderEmail = document.getElementById('sender-email');
  const senderMsg = document.getElementById('sender-message');
  const errName = document.getElementById('err-name');
  const errEmail = document.getElementById('err-email');
  const errMsg = document.getElementById('err-message');
  const formFeedback = document.getElementById('form-feedback');

  const closeContactModal = () => {
    if (!contactModal || contactModal.hidden) return;
    contactModal.hidden = true;
    if (openContactBtn) openContactBtn.focus();
  };

  if (openContactBtn && contactModal && closeContactBtn) {
    openContactBtn.addEventListener('click', () => {
      contactModal.hidden = false;
      if (senderName) senderName.focus();
    });
    closeContactBtn.addEventListener('click', closeContactModal);
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContactModal();
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      errName.textContent = '';
      errEmail.textContent = '';
      errMsg.textContent = '';
      formFeedback.textContent = '';

      const nameVal = senderName.value.trim();
      const emailVal = senderEmail.value.trim();
      const msgVal = senderMsg.value.trim();
      let valid = true;

      if (!nameVal) {
        errName.textContent = 'Please enter your name.';
        valid = false;
      }
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        errEmail.textContent = 'Please enter a valid email address.';
        valid = false;
      }
      if (msgVal.length < 8) {
        errMsg.textContent = 'Please write a short project message (at least 8 characters).';
        valid = false;
      }

      if (!valid) return;

      const subject = encodeURIComponent('Portfolio Inquiry from ' + nameVal + ' (hekaall.my.id)');
      const body = encodeURIComponent('Name: ' + nameVal + '\nEmail: ' + emailVal + '\n\n' + msgVal);
      window.location.href = 'mailto:cemenkoi27@gmail.com?subject=' + subject + '&body=' + body;
      formFeedback.textContent = 'Opening your email app addressed to cemenkoi27@gmail.com.';
    });
  }

  /* Keyboard Navigation for Modals */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeContactModal();
    } else if (lightbox && !lightbox.hidden) {
      const items = GALLERIES[activeGroup] || [];
      if (e.key === 'ArrowLeft' && items.length) {
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        renderLightbox();
      } else if (e.key === 'ArrowRight' && items.length) {
        activeIndex = (activeIndex + 1) % items.length;
        renderLightbox();
      }
    }
  });
})();
