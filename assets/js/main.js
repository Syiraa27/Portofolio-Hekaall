'use strict';

(function () {
  const PROJECTS = {
    'dancow-gate': {
      category: '3D EVENT LAYOUT · 6 CITIES',
      title: 'Dancow Indonesia Cerdas: Entrance Gate',
      desc: 'Open-book archway entrance concept modeled in 3D for the Dancow Indonesia Cerdas national roadshow across 6 cities, framing outdoor bazaar tents and directional signage.',
      views: [
        {
          label: 'Front 3/4 Archway',
          src: 'assets/images/projects/dancow-gate-front.jpg',
          alt: 'Front 3/4 perspective of the Dancow Indonesia Cerdas open-book entrance archway'
        },
        {
          label: 'Plaza Approach',
          src: 'assets/images/projects/dancow-gate-plaza.jpg',
          alt: 'Exterior plaza perspective looking through the Dancow entrance gate toward event tents'
        }
      ]
    },
    'dancow-arena': {
      category: 'STAGE & FACADE · 3D MODELLING',
      title: 'Indonesia Cerdas Indoor Arena & Booths',
      desc: 'Cutaway 3D indoor basketball arena conversion featuring the central curved main stage, tiered spectator seating, and exterior geometric lattice facade booths.',
      views: [
        {
          label: 'Indoor Main Stage',
          src: 'assets/images/projects/dancow-indoor-stage.jpg',
          alt: 'Cutaway aerial 3D render of the indoor sports hall stage and tiered yellow seating'
        },
        {
          label: 'Exterior Facade & Booths',
          src: 'assets/images/projects/dancow-facade-booths.jpg',
          alt: 'Eye-level 3D render of arena exterior facade panels with interactive Dancow booths'
        }
      ]
    },
    'display-stand': {
      category: 'POSM 3D · TECHNICAL SPEC',
      title: 'Pilihan Nikmat 3-Tier Display Stand',
      desc: '3D interior render paired with a SketchUp orthographic elevation drawing measured in centimeters (140.60 cm base footprint, stepped 3-tier shelves, and custom acrylic top header).',
      views: [
        {
          label: '3D Interior Render',
          src: 'assets/images/projects/display-stand-render.jpg',
          alt: '3D interior render of the 3-tier red Pilihan Nikmat stepped display stand'
        },
        {
          label: 'SketchUp Dimension Spec',
          src: 'assets/images/projects/display-stand-spec.jpg',
          alt: 'Technical orthographic elevation showing centimeter dimensions and custom acrylic callout'
        }
      ]
    },
    'dancow-site': {
      category: 'VENUE MASTERPLAN · 3D LAYOUT',
      title: 'GOR Venue Site Plan & Exterior Overview',
      desc: 'Bird-eye site layout and elevated street perspective mapping outdoor white canopy tents, yellow partner booths, roadside barricades, and parking circulation.',
      views: [
        {
          label: 'Street Aerial View',
          src: 'assets/images/projects/dancow-venue-aerial.jpg',
          alt: 'Elevated aerial 3D render of sports arena, roadside palm trees, and outdoor canopies'
        },
        {
          label: 'Top-Down Site Plan',
          src: 'assets/images/projects/dancow-site-plan.jpg',
          alt: 'Orthographic bird-eye site layout showing arena roof, tents, parking, and gate'
        }
      ]
    },
    'dancow-zoning': {
      category: 'SPATIAL ZONING · SKETCHUP',
      title: 'Full Event Zoning & Partner Plan',
      desc: 'Annotated 3D zoning diagram coordinating Main Stage, Games 2 Lab Warna, Games 4 Testimony Wall, Photobooth, Giant Maps, Dancow, Alfagift, Alfamart & Bean Spot, and Booth Bazaar.',
      views: [
        {
          label: 'Annotated Zoning Plan',
          src: 'assets/images/projects/dancow-zoning-plan.jpg',
          alt: 'Annotated SketchUp zoning diagram with labeled event activations and partner tents'
        },
        {
          label: 'Clean 3D Overview',
          src: 'assets/images/projects/dancow-overview.jpg',
          alt: 'Clean isometric 3D render of the full Dancow Indonesia Cerdas event grounds'
        }
      ]
    },
    'dancow-merch': {
      category: 'BRANDING · 3D MOCKUPS',
      title: 'Event Merchandise & Tumbler Mockups',
      desc: 'Interior 3D product scenes visualizing event merchandise: Dancow Indonesia Cerdas stationery boxes, branded insulated tumblers, and canvas tote bags.',
      views: [
        {
          label: 'Stationery & Tumblers',
          src: 'assets/images/projects/dancow-merch-desk.jpg',
          alt: '3D living-room table mockup displaying Dancow yellow stationery boxes and blue tumblers'
        },
        {
          label: 'Canvas Tote Bag',
          src: 'assets/images/projects/dancow-merch-tote.jpg',
          alt: '3D interior mockup of a white canvas tote bag hanging on a stand with Dancow logo'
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

  /* Toggle All 6 Projects */
  const toggleBtn = document.getElementById('toggle-all-projects');
  const toggleLabel = document.getElementById('toggle-all-label');
  const extraCards = document.querySelectorAll('.project-extra');
  if (toggleBtn && toggleLabel && extraCards.length) {
    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      const next = !expanded;
      toggleBtn.setAttribute('aria-expanded', String(next));
      toggleLabel.textContent = next ? 'SHOW TOP 3 PROJECTS' : 'VIEW ALL PROJECTS (6)';
      extraCards.forEach((card) => {
        card.hidden = !next;
      });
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

  /* Project Inspection Modal */
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');
  const modalCat = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalImg = document.getElementById('modal-image');
  const modalDesc = document.getElementById('modal-desc');
  const modalThumbs = document.getElementById('modal-thumbs');
  let lastTriggerEl = null;

  const setActiveView = (views, index) => {
    const view = views[index];
    if (!view || !modalImg) return;
    modalImg.src = view.src;
    modalImg.alt = view.alt;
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

    data.views.forEach((view, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-thumb-btn' + (idx === 0 ? ' is-active' : '');
      btn.setAttribute('aria-pressed', String(idx === 0));

      const thumbImg = document.createElement('img');
      thumbImg.src = view.src;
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
    projectModal.hidden = true;
    if (lastTriggerEl) lastTriggerEl.focus();
  };

  document.querySelectorAll('.project-card').forEach((card) => {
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
