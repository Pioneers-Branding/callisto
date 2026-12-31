/* ==========================================================================
   Dr. Manish Jain · Callisto — Core Interactive Layer
   ========================================================================== */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setScrollLock = (locked) => {
    const lenis = window.__lenis;
    if (lenis) locked ? lenis.stop() : lenis.start();
    document.documentElement.style.overflow = locked ? 'hidden' : '';
  };

  /* ---------- 1. Header Scroll State, Progress Bar & Mobile CTA ---------- */
  const header = $('.site-header');
  const progressBar = $('.scroll-progress__bar');
  const mobileCta = $('.mobile-cta');
  const consultSection = $('#consultation');
  let ticking = false;

  const updateScrollUI = () => {
    ticking = false;
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle('is-solid', y > 40);
    if (progressBar) {
      const ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (mobileCta) {
      const nearConsult = consultSection && consultSection.getBoundingClientRect().top < window.innerHeight * 0.88;
      mobileCta.classList.toggle('is-visible', y > window.innerHeight * 0.55 && !nearConsult);
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  /* ---------- 2. Desktop Dropdowns & Image Mega Menu ---------- */
  const mega = $('.mega');
  const megaItem = $('.has-mega');
  const megaBtn = megaItem && $('button', megaItem);
  const drops = $$('.has-drop');
  let megaCloseTimer;

  const closeDrops = (except) => {
    drops.forEach((drop) => {
      if (drop === except) return;
      drop.classList.remove('is-open');
      const btn = $('button', drop);
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  };

  const setMega = (open) => {
    if (!mega || !megaBtn) return;
    clearTimeout(megaCloseTimer);
    mega.classList.toggle('is-open', open);
    megaBtn.setAttribute('aria-expanded', String(open));
    if (open) closeDrops();
  };

  const scheduleMega = (open) => {
    clearTimeout(megaCloseTimer);
    megaCloseTimer = setTimeout(() => setMega(open), open ? 60 : 220);
  };

  drops.forEach((drop) => {
    const btn = $('button', drop);
    const setDrop = (open) => {
      if (open) {
        closeDrops(drop);
        setMega(false);
      }
      drop.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };

    btn.addEventListener('click', () => setDrop(!drop.classList.contains('is-open')));
    if (finePointer) {
      drop.addEventListener('mouseenter', () => setDrop(true));
      drop.addEventListener('mouseleave', () => setDrop(false));
    }
    drop.addEventListener('focusout', (e) => {
      if (!drop.contains(e.relatedTarget)) setDrop(false);
    });
    $$('a', drop).forEach((link) => link.addEventListener('click', () => setDrop(false)));
  });

  if (mega && megaBtn && megaItem) {
    megaBtn.addEventListener('click', () => setMega(!mega.classList.contains('is-open')));
    if (finePointer) {
      megaItem.addEventListener('mouseenter', () => scheduleMega(true));
      megaItem.addEventListener('mouseleave', () => scheduleMega(false));
      mega.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
      mega.addEventListener('mouseleave', () => scheduleMega(false));
    }
    megaBtn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setMega(true);
        const activeTab = $('.mega__tab.is-active', mega);
        if (activeTab) activeTab.focus();
      }
    });
    mega.addEventListener('focusout', (e) => {
      if (!mega.contains(e.relatedTarget) && e.relatedTarget !== megaBtn) setMega(false);
    });

    const megaTabs = $$('.mega__tab', mega);
    const selectMegaTab = (tab, moveFocus) => {
      megaTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
        t.tabIndex = isCurrent ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) {
          panel.hidden = !isCurrent;
          panel.classList.toggle('is-active', isCurrent);
        }
      });
      if (moveFocus) tab.focus();
    };

    megaTabs.forEach((tab, idx) => {
      tab.addEventListener('mouseenter', () => selectMegaTab(tab, false));
      tab.addEventListener('click', () => selectMegaTab(tab, false));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectMegaTab(megaTabs[(idx + 1) % megaTabs.length], true);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectMegaTab(megaTabs[(idx - 1 + megaTabs.length) % megaTabs.length], true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          const firstLink = $('.mega__panel.is-active a', mega);
          if (firstLink) firstLink.focus();
        }
      });
    });

    $$('a', mega).forEach((link) => link.addEventListener('click', () => setMega(false)));
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-drop')) closeDrops();
    if (mega && !e.target.closest('.mega') && !e.target.closest('.has-mega')) setMega(false);
  });

  /* ---------- 3. Mobile Full-Screen Navigation ---------- */
  const burger = $('.burger');
  const mobileMenu = $('#mobile-menu');
  if (burger && mobileMenu) {
    const toggleMobile = (open) => {
      mobileMenu.hidden = !open;
      requestAnimationFrame(() => mobileMenu.classList.toggle('is-open', open));
      burger.setAttribute('aria-expanded', String(open));
      setScrollLock(open);
      if (!open) burger.focus();
    };

    burger.addEventListener('click', () => toggleMobile(mobileMenu.hidden));

    $$('button.mobile-menu__link', mobileMenu).forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        const panel = btn.nextElementSibling;
        if (panel) panel.classList.toggle('is-open', !expanded);
      });
    });

    $$('a', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => {
        if (!mobileMenu.hidden) toggleMobile(false);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrops();
        setMega(false);
        if (!mobileMenu.hidden) toggleMobile(false);
      }
    });
  } else {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrops();
        setMega(false);
      }
    });
  }

  /* ---------- 4. Hero Editorial Swiper (Left Image + Synced Right Content) ---------- */
  const heroEl = $('.hero-swiper');
  const heroSlidesText = $$('.h-slide');
  const heroCurEl = $('.hero-cur');
  const syncHeroSlide = (realIndex) => {
    heroSlidesText.forEach((panel, idx) => {
      const active = idx === realIndex;
      panel.classList.toggle('is-active', active);
      panel.setAttribute('aria-hidden', String(!active));
    });
    if (heroCurEl) heroCurEl.textContent = String(realIndex + 1).padStart(2, '0');
  };

  if (heroEl && window.Swiper) {
    const heroSwiper = new window.Swiper(heroEl, {
      loop: true,
      speed: reducedMotion ? 0 : 850,
      effect: 'slide',
      autoplay: reducedMotion ? false : { delay: 5600, disableOnInteraction: false },
      pagination: { el: '.hero__dots', clickable: true },
      navigation: { prevEl: '.hero-prev', nextEl: '.hero-next' },
      a11y: { enabled: true },
      on: {
        slideChange(sw) {
          syncHeroSlide(sw.realIndex);
        },
      },
    });

    const pauseBtn = $('.hero-pause');
    if (pauseBtn && heroSwiper.autoplay) {
      pauseBtn.addEventListener('click', () => {
        const paused = pauseBtn.getAttribute('aria-pressed') === 'true';
        if (paused) {
          heroSwiper.autoplay.start();
          pauseBtn.setAttribute('aria-pressed', 'false');
          pauseBtn.setAttribute('aria-label', 'Pause hero slides');
        } else {
          heroSwiper.autoplay.stop();
          pauseBtn.setAttribute('aria-pressed', 'true');
          pauseBtn.setAttribute('aria-label', 'Play hero slides');
        }
      });
    }
  }

  /* ---------- 5. Procedures Directory Tabs & Consultation Pre-Fill ---------- */
  const procTabs = $$('.proc-tab');
  const activateProcTab = (tab, moveFocus) => {
    procTabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
    if (moveFocus) tab.focus();
  };

  procTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateProcTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        activateProcTab(procTabs[(idx + 1) % procTabs.length], true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activateProcTab(procTabs[(idx - 1 + procTabs.length) % procTabs.length], true);
      }
    });
  });

  // Links with data-tab switch the procedure directory tab
  $$('[data-tab]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetTab = document.getElementById(trigger.dataset.tab);
      if (targetTab) activateProcTab(targetTab, false);
    });
  });

  // Links with data-interest pre-select the consultation interest dropdown
  const interestSelect = $('#f-interest');
  const messageField = $('#f-message');
  $$('[data-interest]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (interestSelect) {
        const val = trigger.dataset.interest;
        const opt = Array.from(interestSelect.options).find((o) => o.value === val);
        if (opt) {
          interestSelect.value = val;
          interestSelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
      if (messageField && trigger.dataset.note) {
        const canAutofill = !messageField.value.trim() || messageField.dataset.autofilled === 'true';
        if (canAutofill) {
          messageField.value = trigger.dataset.note;
          messageField.dataset.autofilled = 'true';
        }
      }
    });
  });

  if (messageField) {
    messageField.addEventListener('input', () => {
      messageField.dataset.autofilled = 'false';
    });
  }

  /* ---------- 5b. Conditions Region Filter & Optional Search ---------- */
  const condFilterBtns = $$('.cond-filter');
  const condCards = $$('.cond-card[data-group]');
  const condSearch = $('#conditions-search');
  const condSearchClear = $('#conditions-search-clear');
  const condCountEl = $('#conditions-count');
  const condEmptyEl = $('#conditions-empty');
  const condResetBtn = $('#conditions-reset');
  const condCtaCard = $('.cond-card--cta');
  let activeCondGroup = 'all';

  const applyConditionFilters = () => {
    const query = condSearch ? condSearch.value.trim().toLowerCase() : '';
    if (condSearchClear) condSearchClear.hidden = !query;

    let visibleCount = 0;
    condCards.forEach((card) => {
      const matchesGroup = activeCondGroup === 'all' || card.dataset.group === activeCondGroup;
      const hay = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
      const matchesQuery = !query || hay.includes(query);
      const show = matchesGroup && matchesQuery;
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount += 1;
    });

    if (condCtaCard) condCtaCard.classList.toggle('is-hidden', Boolean(query && visibleCount === 0));
    if (condCountEl) {
      condCountEl.innerHTML = `Showing <strong>${visibleCount}</strong> of <strong>${condCards.length}</strong> clinical concerns`;
    }
    if (condEmptyEl) condEmptyEl.hidden = visibleCount > 0;
  };

  condFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCondGroup = btn.dataset.condFilter || 'all';
      condFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyConditionFilters();
    });
  });

  if (condSearch) {
    condSearch.addEventListener('input', applyConditionFilters);
  }
  if (condSearchClear && condSearch) {
    condSearchClear.addEventListener('click', () => {
      condSearch.value = '';
      applyConditionFilters();
      condSearch.focus();
    });
  }
  if (condResetBtn) {
    condResetBtn.addEventListener('click', () => {
      activeCondGroup = 'all';
      if (condSearch) condSearch.value = '';
      condFilterBtns.forEach((b) => {
        const isAll = (b.dataset.condFilter || 'all') === 'all';
        b.classList.toggle('is-active', isAll);
        b.setAttribute('aria-pressed', String(isAll));
      });
      applyConditionFilters();
    });
  }

  /* ---------- 5c. Subpage All Treatments Directory Filter & Search ---------- */
  const dirRoot = $('#treatments-directory');
  if (dirRoot) {
    const dirBtns = $$('[data-dir-filter]', dirRoot);
    const dirBlocks = $$('.discipline-block', dirRoot);
    const dirCards = $$('.svc-card[data-cat]', dirRoot);
    const dirSearch = $('#treatments-search');
    const dirSearchClear = $('#treatments-search-clear');
    const dirCountEl = $('#treatments-count');
    const dirEmptyEl = $('#treatments-empty');
    const dirResetBtn = $('#treatments-reset');
    let activeDirCat = 'all';

    const applyTreatmentFilters = () => {
      const query = dirSearch ? dirSearch.value.trim().toLowerCase() : '';
      if (dirSearchClear) dirSearchClear.hidden = !query;

      let totalVisible = 0;
      dirBlocks.forEach((block) => {
        const blockCat = block.dataset.cat;
        const matchesCat = activeDirCat === 'all' || blockCat === activeDirCat;
        const cards = $$('.svc-card', block);
        let blockVisible = 0;

        cards.forEach((card) => {
          const hay = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
          const showCard = matchesCat && (!query || hay.includes(query));
          card.classList.toggle('is-hidden', !showCard);
          if (showCard) {
            blockVisible += 1;
            totalVisible += 1;
          }
        });

        block.classList.toggle('is-hidden', blockVisible === 0);
      });

      if (dirCountEl) {
        dirCountEl.innerHTML = `Showing <strong>${totalVisible}</strong> of <strong>${dirCards.length}</strong> treatments`;
      }
      if (dirEmptyEl) dirEmptyEl.hidden = totalVisible > 0;
    };

    dirBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDirCat = btn.dataset.dirFilter || 'all';
        dirBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        applyTreatmentFilters();
      });
    });

    if (dirSearch) {
      dirSearch.addEventListener('input', applyTreatmentFilters);
    }
    if (dirSearchClear && dirSearch) {
      dirSearchClear.addEventListener('click', () => {
        dirSearch.value = '';
        applyTreatmentFilters();
        dirSearch.focus();
      });
    }
    if (dirResetBtn) {
      dirResetBtn.addEventListener('click', () => {
        activeDirCat = 'all';
        if (dirSearch) dirSearch.value = '';
        dirBtns.forEach((b) => {
          const isAll = (b.dataset.dirFilter || 'all') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-pressed', String(isAll));
        });
        applyTreatmentFilters();
      });
    }
  }

  /* ---------- 6. Clinic Experience Carousel ---------- */
  const clinicEl = $('.clinic-swiper');
  const clinicCountEl = $('.clinic__current');
  if (clinicEl && window.Swiper) {
    new window.Swiper(clinicEl, {
      slidesPerView: 1.08,
      spaceBetween: 16,
      speed: reducedMotion ? 0 : 650,
      navigation: { prevEl: '.clinic-prev', nextEl: '.clinic-next' },
      breakpoints: {
        768: { slidesPerView: 1.5, spaceBetween: 20 },
        1200: { slidesPerView: 2.15, spaceBetween: 24 },
      },
      on: {
        slideChange(sw) {
          if (clinicCountEl) {
            clinicCountEl.textContent = String(sw.realIndex + 1).padStart(2, '0');
          }
        },
      },
    });
  }

  /* ---------- 7. Gallery Category Filters & Accessible Lightbox ---------- */
  const filterBtns = $$('.filters__btn');
  const galleryItems = $$('.gallery__item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      galleryItems.forEach((item) => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  const lightbox = $('.lightbox');
  const lbImg = $('.lightbox__img');
  const lbCap = $('.lightbox__caption');
  const lbClose = $('.lightbox__close');
  const lbPrev = $('.lightbox__prev');
  const lbNext = $('.lightbox__next');
  let lbItems = [];
  let lbIndex = 0;

  const renderLightbox = () => {
    const current = lbItems[lbIndex];
    if (!current || !lbImg || !lbCap) return;
    lbImg.src = current.dataset.src || '';
    lbImg.alt = current.querySelector('img')?.alt || '';
    lbCap.textContent = current.dataset.caption || '';
  };

  if (lightbox) {
    $$('.gallery__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        lbItems = $$('.gallery__item:not(.is-hidden) .gallery__btn');
        lbIndex = Math.max(0, lbItems.indexOf(btn));
        renderLightbox();
        lightbox.showModal();
        setScrollLock(true);
      });
    });

    const closeLightbox = () => {
      lightbox.close();
      setScrollLock(false);
    };

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    });
    if (lbNext) lbNext.addEventListener('click', () => {
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightbox();
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('close', () => setScrollLock(false));
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && lbPrev) lbPrev.click();
      if (e.key === 'ArrowRight' && lbNext) lbNext.click();
    });
  }

  /* ---------- 8. Patient Education Article Modal ---------- */
  const ARTICLES = {
    consultation: {
      cat: 'Consultation Guide',
      title: 'Preparing for your first plastic surgery consultation',
      html: `
        <p>A productive aesthetic or reconstructive consultation with Dr. Manish Jain is an unhurried clinical conversation—not a sales appointment. Knowing what to bring and what to ask helps you weigh every option clearly.</p>
        <h4>What to bring with you</h4>
        <p>Carry a list of current medications, supplements, known allergies, and relevant medical history (such as diabetes, thyroid conditions, blood pressure, or prior surgeries). If you are consulting for a scar or reconstructive concern, previous discharge notes or reports are helpful.</p>
        <h4>Questions worth asking</h4>
        <p>Ask which surgical and non-surgical alternatives exist for your anatomy, what realistic boundaries apply, what anaesthesia is involved, expected swelling and recovery milestones, and what follow-up care looks like.</p>
      `,
    },
    safety: {
      cat: 'Safety & Recovery',
      title: 'Anaesthesia, sterile protocols and surgical healing',
      html: `
        <p>Safe surgical outcomes depend on rigorous preparation before entering the operating theatre as much as technical execution during the procedure itself.</p>
        <h4>Pre-operative evaluation</h4>
        <p>Every surgical candidate completes appropriate blood work, medical fitness clearance, and anaesthesia assessment tailored to the planned procedure and their health profile.</p>
        <h4>Recovery is an active phase</h4>
        <p>Healing happens in stages: early swelling and rest in the first days, progressive suture or garment care, and gradual settling of tissues over weeks to months. Scheduled follow-up visits allow Dr. Jain and the team to guide each stage closely.</p>
      `,
    },
    costs: {
      cat: 'Costs & EMI',
      title: 'Pricing transparency, itemised estimates and 0% EMI options',
      html: `
        <p>Every surgical and non-surgical plan at Callisto is individually scoped, because anatomical requirements, theatre time, anaesthesia type and hospital stay vary from patient to patient.</p>
        <h4>Clear itemised estimates</h4>
        <p>Following your in-person assessment with Dr. Manish Jain, you receive a written cost breakdown covering surgical fees, anaesthesia, facility/OT charges, garments or dressings, and follow-up visits—with no hidden additions.</p>
        <h4>Financing &amp; 0% EMI guidance</h4>
        <p>For eligible patients seeking structured monthly payments, our clinic coordinator explains available financing and 0% EMI options during consultation planning, while medically necessary reconstructive procedures may qualify for insurance documentation.</p>
      `,
    },
    outstation: {
      cat: 'Outstation Patients',
      title: 'Planning care for patients travelling from outside Jaipur',
      html: `
        <p>Patients frequently travel to Callisto in Durgapura, Jaipur from across Rajasthan and neighbouring states for consultations with Dr. Manish Jain.</p>
        <h4>Coordinating your visit</h4>
        <p>You can begin with a structured initial phone or virtual discussion to clarify general suitability, expected stay duration in Jaipur, and recovery check-ins before booking travel.</p>
        <h4>In-person assessment before surgery</h4>
        <p>An in-person clinical examination and pre-operative evaluation remain mandatory prior to confirming any surgical procedure, alongside guidance on local accommodation and safe post-operative travel timelines.</p>
        <p><a href="patients-from-outside-jaipur.html">Read the full guide for outstation patients</a></p>
      `,
    },
  };

  const articleModal = $('.article-modal');
  const articleCat = $('#article-modal-cat');
  const articleTitle = $('#article-modal-title');
  const articleBody = $('#article-modal-body');
  const articleClose = $('.article-modal__close');
  const articleCta = $('#article-modal-cta');

  if (articleModal) {
    $$('[data-article]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const data = ARTICLES[btn.dataset.article];
        if (!data) return;
        if (articleCat) articleCat.textContent = data.cat;
        if (articleTitle) articleTitle.textContent = data.title;
        if (articleBody) articleBody.innerHTML = data.html;
        articleModal.showModal();
        setScrollLock(true);
      });
    });

    const closeArticle = () => {
      articleModal.close();
      setScrollLock(false);
    };
    if (articleClose) articleClose.addEventListener('click', closeArticle);
    if (articleCta) articleCta.addEventListener('click', closeArticle);
    articleModal.addEventListener('click', (e) => {
      if (e.target === articleModal) closeArticle();
    });
    articleModal.addEventListener('close', () => setScrollLock(false));
  }

  /* ---------- 9. FAQ Accordion & Optional Category Filter ---------- */
  $$('.faq__q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  const faqFilterBtns = $$('.faq-filter');
  const faqItems = $$('.faq__item[data-faq-cat]');
  faqFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.faqFilter || 'all';
      faqFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      faqItems.forEach((item) => {
        const show = cat === 'all' || item.dataset.faqCat === cat;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- 10. Privacy & Medical Disclaimer Modal ---------- */
  const POLICIES = {
    privacy: {
      title: 'Privacy Policy',
      html: `
        <p>Callisto Plastic Surgery &amp; Aesthetic Centre respects patient confidentiality. Contact details submitted through this website are used solely to respond to your consultation request.</p>
        <p>Please avoid sharing sensitive medical photographs, diagnostic reports, or clinical records through general web enquiry forms. Clinical records are reviewed privately during your consultation.</p>
      `,
    },
    disclaimer: {
      title: 'Medical Disclaimer',
      html: `
        <p>Information published on this website is intended strictly for general patient awareness and education. It does not constitute medical advice, diagnosis, or a doctor–patient relationship.</p>
        <p>Every surgical and non-surgical procedure carries potential risks and recovery requirements. Clinical suitability and outcomes vary individually and cannot be guaranteed without an in-person examination by Dr. Manish Jain.</p>
      `,
    },
  };

  const policyModal = $('.policy-modal');
  const policyTitle = $('#policy-modal-title');
  const policyBody = $('#policy-modal-body');
  const policyClose = $('.policy-modal__close');

  if (policyModal) {
    $$('[data-policy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const doc = POLICIES[btn.dataset.policy];
        if (!doc) return;
        if (policyTitle) policyTitle.textContent = doc.title;
        if (policyBody) policyBody.innerHTML = doc.html;
        policyModal.showModal();
        setScrollLock(true);
      });
    });
    const closePolicy = () => {
      policyModal.close();
      setScrollLock(false);
    };
    if (policyClose) policyClose.addEventListener('click', closePolicy);
    policyModal.addEventListener('click', (e) => {
      if (e.target === policyModal) closePolicy();
    });
    policyModal.addEventListener('close', () => setScrollLock(false));
  }

  /* ---------- 11. Dynamic Copyright Year ---------- */
  const yearEl = $('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- 12. Patient Care Journey Stage Switcher ---------- */
  const jSteps = $$('.j-step');
  const jPanels = $$('.j-panel');
  const jPhotos = $$('.j-stage__photo');
  const jCur = $('.j-cur');
  const jPrev = $('.j-prev');
  const jNext = $('.j-next');
  let activeJourney = 0;

  const setJourneyStage = (idx) => {
    if (!jSteps.length) return;
    const total = jSteps.length;
    activeJourney = ((idx % total) + total) % total;
    jSteps.forEach((btn, i) => {
      const on = i === activeJourney;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    jPanels.forEach((p, i) => {
      const on = i === activeJourney;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    jPhotos.forEach((img, i) => img.classList.toggle('is-active', i === activeJourney));
    if (jCur) jCur.textContent = String(activeJourney + 1).padStart(2, '0');
  };

  if (jSteps.length) {
    jSteps.forEach((btn) => {
      btn.addEventListener('click', () => {
        setJourneyStage(Number(btn.dataset.jstep || 0));
      });
    });
    if (jPrev) jPrev.addEventListener('click', () => setJourneyStage(activeJourney - 1));
    if (jNext) jNext.addEventListener('click', () => setJourneyStage(activeJourney + 1));
  }
})();
