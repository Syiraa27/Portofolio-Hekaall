'use strict';

(function () {
  const PROJECTS = {
    'dancow-gate': {
      category: '3D EVENT LAYOUT & FIELD PROOF · 6 CITIES',
      title: 'Dancow Indonesia Cerdas: 3D Design to Live Venue',
      desc: 'Full 3D entrance archway, indoor arena main stage, and exterior booths designed for the 6-city Dancow Indonesia Cerdas national roadshow (Jakarta, Bandung, Yogyakarta, Surabaya, Manado, Medan), paired with live execution proof.',
      highlights: [
        '6-city roadshow: GOR Cipulir, Arcamanik, UPN Yogya, UNESA, Manado, Medan',
        'Open-book 3D entrance gate & interactive photo/games booths',
        'Indoor basketball arena stage conversion & crowd zoning'
      ],
      views: [
        {
          label: '3D Gate Front',
          type: 'image',
          src: 'assets/images/projects/dancow-gate-front.jpg',
          alt: 'Front 3/4 perspective of the Dancow Indonesia Cerdas open-book entrance archway'
        },
        {
          label: '3D Plaza Approach',
          type: 'image',
          src: 'assets/images/projects/dancow-gate-plaza.jpg',
          alt: 'Exterior plaza perspective looking through the Dancow entrance gate toward event tents'
        },
        {
          label: '3D Arena Stage',
          type: 'image',
          src: 'assets/images/projects/dancow-indoor-stage.jpg',
          alt: 'Cutaway aerial 3D render of the indoor sports hall stage and tiered yellow seating'
        },
        {
          label: '3D Facade Booths',
          type: 'image',
          src: 'assets/images/projects/dancow-facade-booths.jpg',
          alt: 'Eye-level 3D render of arena exterior facade panels with interactive Dancow booths'
        },
        {
          label: '6-City Poster',
          type: 'image',
          src: 'assets/images/field/dancow-roadshow-poster.jpg',
          alt: 'Official 6-city roadshow schedule poster for Nestle Dancow Indonesia Cerdas 2025'
        },
        {
          label: 'Live Clip (Yogya)',
          type: 'video',
          src: 'assets/videos/dancow-yogya-highlight.mp4',
          poster: 'assets/images/field/dancow-yogya-stage.jpg',
          alt: 'Muted highlight clip from Auditorium UPN Yogyakarta event'
        }
      ]
    },
    'pevita-suite': {
      category: 'DIGITAL PRODUCT & OPS · DOMESTIC & GLOBAL',
      title: 'Pevita Workspace & Explicator Hub',
      desc: 'Game boost & account utility application built via AI-assisted workflows and sold to users in Indonesia and abroad. Managed end-to-end from app UI concepts, custom domain & server endpoints, release maintenance, to bilingual customer support.',
      highlights: [
        '57+ modular game boost & account utility catalog (resources, perks, skins)',
        'Customer save manager, Top Up By ID workflow & automated HTML invoice',
        'Explicator Hub admin: license keys, remote updates & live server telemetry',
        'Custom domain, Cloudflare/GitHub endpoint ops & bilingual ID/EN support'
      ],
      views: [
        {
          label: 'Main Dashboard',
          type: 'image',
          src: 'assets/images/pevita/pevita-main-menu.jpg',
          alt: 'Pevita Workspace main menu dashboard showing account status and quick actions'
        },
        {
          label: '57+ Feature Catalog',
          type: 'image',
          src: 'assets/images/pevita/pevita-catalog.jpg',
          alt: 'Pevita Workspace searchable catalog displaying 57 modular utility features'
        },
        {
          label: 'Perks & Buffs',
          type: 'image',
          src: 'assets/images/pevita/pevita-perks.jpg',
          alt: 'Perks and event token presets screen with VIP and Auto options'
        },
        {
          label: 'Hub: Licenses',
          type: 'image',
          src: 'assets/images/pevita/pevita-hub-licenses.jpg',
          alt: 'Explicator Hub license workspace showing active counts and license registration form'
        },
        {
          label: 'Hub: Live Traffic',
          type: 'image',
          src: 'assets/images/pevita/pevita-hub-traffic.jpg',
          alt: 'Server latency monitor and Cloudflare live telemetry panel'
        },
        {
          label: 'Multi-Cloud Infra',
          type: 'image',
          src: 'assets/images/pevita/pevita-multi-cloud.jpg',
          alt: 'Multi-cloud infrastructure overview listing Cloudflare, Vercel, Exabytes, Node.js, and GitHub'
        }
      ]
    },
    'djarum-field': {
      category: 'EVENT PRODUCTION & LOGISTICS · 6 CITIES',
      title: 'Festival 76 Indonesia Adalah Kita',
      desc: 'PIC Logistics and field production across 6 cities for Djarum 76 Festival Indonesia Adalah Kita, covering daytime stage rigging, BMX/skate ramp prep, FOH show control, and live crowd operations at Lap. Bumi Marinir Karang Pilang, Surabaya.',
      highlights: [
        'FOH show control desk & multi-camera stage production support',
        'Daytime truss stage, LED screens, PA audio & custom ramp load-in',
        '6-city national festival logistics & manpower coordination'
      ],
      views: [
        {
          label: 'FOH & Live Stage',
          type: 'image',
          src: 'assets/images/field/djarum76-foh-desk.jpg',
          alt: 'FOH production booth with show control laptops, camera operator, and live stage'
        },
        {
          label: 'Crowd & Lighting',
          type: 'image',
          src: 'assets/images/field/djarum76-crowd-stage.jpg',
          alt: 'Nighttime outdoor festival crowd and beam lights at Karang Pilang Surabaya'
        },
        {
          label: 'Daytime Load-In',
          type: 'image',
          src: 'assets/images/field/djarum76-loadin.jpg',
          alt: 'Daytime outdoor stage rigging and custom wooden BMX/skate deck preparation'
        },
        {
          label: 'Live Crowd Clip',
          type: 'video',
          src: 'assets/videos/djarum76-highlight.mp4',
          poster: 'assets/images/field/djarum76-crowd-stage.jpg',
          alt: 'Muted live stage and crowd highlight clip from Surabaya'
        }
      ]
    },
    'display-stand': {
      category: 'POSM 3D · TECHNICAL SPEC',
      title: 'Pilihan Nikmat 3-Tier Display Stand',
      desc: '3D interior render paired with a SketchUp orthographic elevation drawing measured in centimeters (140.60 cm base footprint, stepped 3-tier shelves, and custom acrylic top header).',
      highlights: [
        'Exact fabrication specs in centimeters (140.60 cm base, custom acrylic header)',
        '3D interior lighting mockup for client approval prior to production'
      ],
      views: [
        {
          label: '3D Interior Render',
          type: 'image',
          src: 'assets/images/projects/display-stand-render.jpg',
          alt: '3D interior render of the 3-tier red Pilihan Nikmat stepped display stand'
        },
        {
          label: 'SketchUp Dimension Spec',
          type: 'image',
          src: 'assets/images/projects/display-stand-spec.jpg',
          alt: 'Technical orthographic elevation showing centimeter dimensions and custom acrylic callout'
        }
      ]
    },
    'dancow-zoning': {
      category: 'VENUE MASTERPLAN · SKETCHUP',
      title: 'GOR Venue Site Plan & Event Zoning',
      desc: 'Bird-eye site layout and annotated SketchUp zoning diagram coordinating Main Stage, Games 2 Lab Warna, Games 4 Testimony Wall, Photobooth, Giant Maps, Dancow, Alfagift, Alfamart & Bean Spot, and Booth Bazaar.',
      highlights: [
        'Complete indoor-to-outdoor spatial mapping for partner and bazaar tents',
        'Roadside crowd circulation, parking, and directional signage planning'
      ],
      views: [
        {
          label: 'Annotated Zoning',
          type: 'image',
          src: 'assets/images/projects/dancow-zoning-plan.jpg',
          alt: 'Annotated SketchUp zoning diagram with labeled event activations and partner tents'
        },
        {
          label: 'Clean 3D Overview',
          type: 'image',
          src: 'assets/images/projects/dancow-overview.jpg',
          alt: 'Clean isometric 3D render of the full Dancow Indonesia Cerdas event grounds'
        },
        {
          label: 'Street Aerial View',
          type: 'image',
          src: 'assets/images/projects/dancow-venue-aerial.jpg',
          alt: 'Elevated aerial 3D render of sports arena, roadside palm trees, and outdoor canopies'
        },
        {
          label: 'Top-Down Site Plan',
          type: 'image',
          src: 'assets/images/projects/dancow-site-plan.jpg',
          alt: 'Orthographic bird-eye site layout showing arena roof, tents, parking, and gate'
        }
      ]
    },
    'dancow-merch': {
      category: 'BRANDING · 3D MOCKUPS',
      title: 'Event Merchandise & Tumbler Mockups',
      desc: 'Interior 3D product scenes visualizing event merchandise: Dancow Indonesia Cerdas stationery boxes, branded insulated tumblers, and canvas tote bags.',
      highlights: [
        '3D product staging in natural interior lighting',
        'Consistent brand identity across stationery, tumblers, and tote bags'
      ],
      views: [
        {
          label: 'Stationery & Tumblers',
          type: 'image',
          src: 'assets/images/projects/dancow-merch-desk.jpg',
          alt: '3D living-room table mockup displaying Dancow yellow stationery boxes and blue tumblers'
        },
        {
          label: 'Canvas Tote Bag',
          type: 'image',
          src: 'assets/images/projects/dancow-merch-tote.jpg',
          alt: '3D interior mockup of a white canvas tote bag hanging on a stand with Dancow logo'
        }
      ]
    },
    'samsung-quest': {
      category: 'COMMERCIAL PRODUCTION · 2 CITIES',
      title: 'Samsung Quest (#GalaxyS25) BTS',
      desc: 'PIC Logistics and production manpower supporting commercial campaign filming for Samsung Galaxy S25 Quest across 2 cities, covering outdoor heritage street shoots and indoor Samsung Experience Store locations.',
      highlights: [
        'On-set production logistics for outdoor street & indoor mall shoots',
        'Coordinated equipment movement and crew support across 2 cities'
      ],
      views: [
        {
          label: 'Storefront Shoot',
          type: 'image',
          src: 'assets/images/field/samsung-quest-bts.jpg',
          alt: 'Behind-the-scenes commercial filming outside Samsung Experience Store'
        },
        {
          label: 'BTS Reel Clip (6s)',
          type: 'video',
          src: 'assets/videos/samsung-quest-bts.mp4',
          poster: 'assets/images/field/samsung-quest-bts.jpg',
          alt: 'Muted behind-the-scenes production clip for Samsung Quest'
        }
      ]
    },
    'himbara-gala': {
      category: 'CORPORATE GALA · FIELD OPS',
      title: 'Himbara Back to 80s Gala Dinner',
      desc: 'Event execution support for the Himbara corporate Gala Dinner (BRI, Bank Mandiri, BNI), featuring a themed Back to 80s stage backdrop, live band production, and ceremonial award sessions.',
      highlights: [
        'Corporate gala stage featuring BRI, Bank Mandiri, and BNI branding',
        'Live entertainment, stage cue support, and ceremonial flow'
      ],
      views: [
        {
          label: 'Gala Stage View',
          type: 'image',
          src: 'assets/images/field/himbara-gala.jpg',
          alt: 'Corporate Gala Dinner stage showing BRI, Mandiri, and BNI branding'
        }
      ]
    }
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

  /* Project Category Filter & View All Toggle */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const toggleBtn = document.getElementById('toggle-all-projects');
  const toggleLabel = document.getElementById('toggle-all-label');
  let activeFilter = 'all';
  let showAll = false;

  const updateProjectVisibility = () => {
    projectCards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      const isExtra = card.classList.contains('project-extra');
      if (activeFilter === 'all') {
        card.hidden = isExtra && !showAll;
      } else {
        card.hidden = cat !== activeFilter;
      }
    });

    if (toggleBtn && toggleLabel) {
      const isAllMode = activeFilter === 'all';
      toggleBtn.hidden = !isAllMode;
      toggleBtn.setAttribute('aria-expanded', String(showAll));
      toggleLabel.textContent = showAll ? 'SHOW TOP 3 PROJECTS' : 'VIEW ALL PROJECTS (8)';
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateProjectVisibility();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      showAll = !showAll;
      updateProjectVisibility();
    });
  }

  updateProjectVisibility();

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

  /* Project Inspection Modal (Images + Video Clips) */
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');
  const modalCat = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalImg = document.getElementById('modal-image');
  const modalVideo = document.getElementById('modal-video');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalThumbs = document.getElementById('modal-thumbs');
  let lastTriggerEl = null;

  const setActiveView = (views, index) => {
    const view = views[index];
    if (!view || !modalImg || !modalVideo) return;

    modalVideo.pause();
    if (view.type === 'video') {
      modalImg.hidden = true;
      modalVideo.hidden = false;
      modalVideo.poster = view.poster || '';
      modalVideo.src = view.src;
      modalVideo.setAttribute('aria-label', view.alt || '');
    } else {
      modalVideo.hidden = true;
      modalVideo.removeAttribute('src');
      modalImg.hidden = false;
      modalImg.src = view.src;
      modalImg.alt = view.alt || '';
    }

    modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === index);
      btn.setAttribute('aria-pressed', String(i === index));
    });
  };

  const openProjectModal = (key, triggerEl) => {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;
    lastTriggerEl = triggerEl;
    modalCat.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalThumbs.innerHTML = '';

    if (modalHighlights) {
      modalHighlights.innerHTML = '';
      if (data.highlights && data.highlights.length) {
        data.highlights.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          modalHighlights.appendChild(li);
        });
        modalHighlights.hidden = false;
      } else {
        modalHighlights.hidden = true;
      }
    }

    data.views.forEach((view, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-thumb-btn' + (idx === 0 ? ' is-active' : '');
      btn.setAttribute('aria-pressed', String(idx === 0));

      const thumbImg = document.createElement('img');
      thumbImg.src = view.type === 'video' ? (view.poster || '') : view.src;
      thumbImg.alt = '';
      const span = document.createElement('span');
      span.textContent = view.label;

      btn.append(thumbImg, span);
      btn.addEventListener('click', () => setActiveView(data.views, idx));
      modalThumbs.appendChild(btn);
    });

    setActiveView(data.views, 0);
    projectModal.hidden = false;
    closeProjectBtn.focus();
  };

  const closeProjectModal = () => {
    if (!projectModal || projectModal.hidden) return;
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.removeAttribute('src');
    }
    projectModal.hidden = true;
    if (lastTriggerEl) lastTriggerEl.focus();
  };

  projectCards.forEach((card) => {
    const btn = card.querySelector('.project-thumb-btn');
    const key = card.getAttribute('data-project');
    if (btn && key) {
      btn.addEventListener('click', () => openProjectModal(key, btn));
    }
  });

  if (closeProjectBtn && projectModal) {
    closeProjectBtn.addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  /* Copy Email Button */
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

  /* Contact Modal & Validation */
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

  /* Global Escape Handler for Modals */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeContactModal();
    }
  });
})();
