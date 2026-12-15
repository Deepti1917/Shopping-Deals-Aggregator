(function () {
  const SESSION_KEY = 'everydaydeals_guest_session_id';
  const VISITED_KEY = 'everydaydeals_visited_deals';

  function getGuestSessionId() {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : 'guest-' + Date.now();
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  }

  function getVisitedDeals() {
    try {
      return JSON.parse(localStorage.getItem(VISITED_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveVisitedDeal(deal) {
    const existing = getVisitedDeals().filter((item) => item.id !== deal.id);
    existing.unshift({
      id: deal.id,
      title: deal.title,
      sourcePlatform: deal.sourcePlatform,
      totalLandedCost: deal.totalLandedCost,
      visitedAt: new Date().toISOString()
    });
    localStorage.setItem(VISITED_KEY, JSON.stringify(existing.slice(0, 20)));
    updateVisitedBadge();
  }

  const HIGHLIGHTS = [
    {
      id: 'hl-pads-30',
      title: 'Sanitary Pads XL (30 Pack)',
      category: 'Hygiene',
      packLabel: '30 Pack',
      sourcePlatform: 'Store A',
      itemPrice: 189,
      shippingCost: 0,
      totalLandedCost: 189,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (before 8 PM)',
      priceInsightTag: 'Rs. 31 below avg',
      externalUrl: 'https://example.com/deals/pads-xl-30'
    },
    {
      id: 'hl-dal-1kg',
      title: 'Unpolished Toor Dal (1 kg)',
      category: 'Grocery',
      packLabel: '1 kg Pack',
      sourcePlatform: 'Store B',
      itemPrice: 142,
      shippingCost: 0,
      totalLandedCost: 142,
      availabilityStatus: 'LIVE',
      nextDayEligible: false,
      deliveryCutoffText: 'Standard dispatch within 24 hours',
      priceInsightTag: 'Free shipping',
      externalUrl: 'https://example.com/deals/toor-dal-1kg'
    },
    {
      id: 'hl-dishwash-750',
      title: 'Lemon Dishwash Gel (750 ml)',
      category: 'Home',
      packLabel: '750 ml',
      sourcePlatform: 'Store C',
      itemPrice: 99,
      shippingCost: 0,
      totalLandedCost: 99,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (before 7 PM)',
      priceInsightTag: 'Rs. 26 below avg',
      externalUrl: 'https://example.com/deals/dishwash-gel-750'
    }
  ];

  const PICKS = [
    {
      id: 'pk-soap-4',
      title: 'Neem & Tulsi Bath Soap (Pack of 4)',
      category: 'Personal Care',
      packLabel: '4 x 100g',
      sourcePlatform: 'Store A',
      itemPrice: 120,
      shippingCost: 10,
      totalLandedCost: 130,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (before 8 PM)',
      externalUrl: 'https://example.com/deals/neem-soap-4'
    },
    {
      id: 'pk-detergent-1kg',
      title: 'Active Detergent Powder (1 kg)',
      category: 'Home',
      packLabel: '1 kg pouch',
      sourcePlatform: 'Store B',
      itemPrice: 85,
      shippingCost: 0,
      totalLandedCost: 85,
      availabilityStatus: 'LIVE',
      nextDayEligible: false,
      deliveryCutoffText: 'Dispatches today from regional hub',
      externalUrl: 'https://example.com/deals/detergent-1kg'
    },
    {
      id: 'pk-liners-40',
      title: 'Cotton Panty Liners (40 Count)',
      category: 'Hygiene',
      packLabel: '40 count',
      sourcePlatform: 'Store A',
      itemPrice: 115,
      shippingCost: 0,
      totalLandedCost: 115,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (before 8 PM)',
      externalUrl: 'https://example.com/deals/panty-liners-40'
    },
    {
      id: 'pk-atta-5kg',
      title: 'Chakki Fresh Whole Wheat Atta (5 kg)',
      category: 'Grocery',
      packLabel: '5 kg bag',
      sourcePlatform: 'Store C',
      itemPrice: 215,
      shippingCost: 15,
      totalLandedCost: 230,
      availabilityStatus: 'UPCOMING',
      nextDayEligible: false,
      upcomingTimeText: '6 PM live',
      deliveryCutoffText: 'Goes live today at 6:00 PM',
      externalUrl: 'https://example.com/deals/atta-5kg'
    },
    {
      id: 'pk-toothpaste-2',
      title: 'Herbal Toothpaste Twin Pack (300 g)',
      category: 'Personal Care',
      packLabel: '2 x 150g',
      sourcePlatform: 'Store B',
      itemPrice: 110,
      shippingCost: 0,
      totalLandedCost: 110,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (before 8 PM)',
      externalUrl: 'https://example.com/deals/toothpaste-twin'
    },
    {
      id: 'pk-oil-1l',
      title: 'Refined Mustard Oil Pouch (1 L)',
      category: 'Grocery',
      packLabel: '1 litre',
      sourcePlatform: 'Store A',
      itemPrice: 149,
      shippingCost: null,
      totalLandedCost: null,
      availabilityStatus: 'SOLD_OUT',
      nextDayEligible: false,
      deliveryCutoffText: 'Stock exhausted 5 mins ago',
      externalUrl: 'https://example.com/deals/mustard-oil-1l'
    }
  ];

  const CATEGORIES = ['All', 'Hygiene', 'Grocery', 'Home', 'Personal Care'];

  let state = {
    query: '',
    category: 'All',
    tomorrowOnly: false,
    uiState: 'full',
    activeSlide: 0
  };

  const els = {
    searchInput: document.getElementById('search-input'),
    clearBtn: document.getElementById('clear-search-btn'),
    tomorrowFilterBtn: document.getElementById('tomorrow-filter-btn'),
    errorBanner: document.getElementById('error-banner'),
    dismissBannerBtn: document.getElementById('dismiss-banner-btn'),
    refreshBtn: document.getElementById('refresh-btn'),
    freshnessLabel: document.getElementById('freshness-label'),
    highlightsTrack: document.getElementById('highlights-track'),
    carouselDots: document.getElementById('carousel-dots'),
    categoryStrip: document.getElementById('category-strip'),
    resetCatBtn: document.getElementById('reset-cat-btn'),
    picksGrid: document.getElementById('picks-grid'),
    picksCount: document.getElementById('picks-count'),
    emptyState: document.getElementById('empty-state'),
    visitedBadge: document.getElementById('visited-count-badge'),
    navVisitedBadge: document.getElementById('nav-visited-badge'),
    dealSheet: document.getElementById('deal-sheet'),
    closeSheetBtn: document.getElementById('close-sheet-btn'),
    sheetBadge: document.getElementById('sheet-badge'),
    sheetTitle: document.getElementById('sheet-title'),
    sheetStore: document.getElementById('sheet-store'),
    sheetItemPrice: document.getElementById('sheet-item-price'),
    sheetShipPrice: document.getElementById('sheet-ship-price'),
    sheetTotalPrice: document.getElementById('sheet-total-price'),
    sheetCutoff: document.getElementById('sheet-cutoff'),
    sheetVisitBtn: document.getElementById('sheet-visit-btn'),
    menuBtn: document.getElementById('menu-btn'),
    menuSheet: document.getElementById('menu-sheet'),
    closeMenuBtn: document.getElementById('close-menu-btn'),
    guestSessionLabel: document.getElementById('guest-session-label'),
    navSearch: document.getElementById('nav-search'),
    navTrack: document.getElementById('nav-track'),
    headerVisitedBtn: document.getElementById('header-visited-btn')
  };

  function getCategoryIcon(category, size) {
    const s = size || 28;
    switch (category) {
      case 'Hygiene':
        return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="4" width="12" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M12 8V16M8 12H16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      case 'Grocery':
        return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 7H18L17 20H7L6 7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 7V5C9 3.9 10.3 3 12 3C13.7 3 15 3.9 15 5V7" stroke="currentColor" stroke-width="1.6"/></svg>';
      case 'Home':
        return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 4H15L14 9H10L9 4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><rect x="7" y="9" width="10" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/></svg>';
      default:
        return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="7" y="5" width="10" height="15" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M10 3H14V5H10V3Z" stroke="currentColor" stroke-width="1.6"/></svg>';
    }
  }

  function renderHighlights() {
    els.highlightsTrack.innerHTML = HIGHLIGHTS.map((deal, idx) => {
      const badgeText = deal.nextDayEligible ? 'Deliver tomorrow' : 'Live deal';
      const shipLabel = deal.shippingCost === 0 ? '+ Rs. 0 Shipping' : '+ Rs. ' + deal.shippingCost + ' Shipping';
      return (
        '<button type="button" class="highlight-banner" data-deal-id="' + deal.id + '" data-slide-index="' + idx + '">' +
          '<div class="highlight-copy">' +
            '<span class="pill-dark">' + badgeText + '</span>' +
            '<h2 class="highlight-title">' + deal.title + '</h2>' +
            '<span class="highlight-price-line">Rs. ' + deal.itemPrice + ' ' + shipLabel + '</span>' +
            '<span class="cta-dark-pill">' +
              '<span>View deal</span>' +
              '<span class="cta-arrow-circle" aria-hidden="true">' +
                '<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 9L9 3M9 3H4.5M9 3V7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
              '</span>' +
            '</span>' +
          '</div>' +
          '<div class="highlight-visual">' +
            getCategoryIcon(deal.category, 36) +
            '<span class="deal-thumb-label">' + deal.packLabel + '</span>' +
            '<span class="highlight-store-chip">' + deal.sourcePlatform + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    els.carouselDots.innerHTML = HIGHLIGHTS.map((_, idx) => (
      '<button type="button" class="carousel-dot" role="tab" aria-label="Show highlight ' + (idx + 1) + '" aria-selected="' + (idx === state.activeSlide) + '" data-dot-index="' + idx + '"></button>'
    )).join('');
  }

  function renderCategories() {
    els.categoryStrip.innerHTML = CATEGORIES.map((cat) => (
      '<button type="button" class="cat-tile" aria-pressed="' + (state.category === cat) + '" data-category="' + cat + '">' +
        '<span class="cat-thumb">' + getCategoryIcon(cat, 16) + '</span>' +
        '<span>' + cat + '</span>' +
      '</button>'
    )).join('');
  }

  function getFilteredPicks() {
    const q = state.query.trim().toLowerCase();
    return PICKS.filter((deal) => {
      const matchesCat = state.category === 'All' || deal.category === state.category;
      const matchesTomorrow = !state.tomorrowOnly || deal.nextDayEligible;
      const matchesQuery = !q ||
        deal.title.toLowerCase().includes(q) ||
        deal.category.toLowerCase().includes(q) ||
        deal.sourcePlatform.toLowerCase().includes(q);
      return matchesCat && matchesTomorrow && matchesQuery;
    });
  }

  function renderPicks() {
    if (state.uiState === 'loading') {
      els.emptyState.hidden = true;
      els.picksCount.textContent = 'Syncing...';
      els.picksGrid.innerHTML = Array.from({ length: 4 }).map(() => (
        '<div class="skeleton-card" aria-hidden="true">' +
          '<div class="skeleton-box thumb"></div>' +
          '<div class="skeleton-box" style="width: 85%;"></div>' +
          '<div class="skeleton-box" style="width: 55%;"></div>' +
        '</div>'
      )).join('');
      return;
    }

    const filtered = getFilteredPicks();
    const liveCount = filtered.filter((d) => d.availabilityStatus !== 'SOLD_OUT').length;
    els.picksCount.textContent = liveCount + ' live';

    if (filtered.length === 0) {
      els.picksGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.picksGrid.innerHTML = filtered.map((deal) => {
      const isSoldOut = deal.availabilityStatus === 'SOLD_OUT';
      let badgeClass = 'is-live';
      let badgeText = 'Live';
      if (isSoldOut) {
        badgeClass = 'is-soldout';
        badgeText = 'Sold out';
      } else if (deal.availabilityStatus === 'UPCOMING') {
        badgeClass = 'is-upcoming';
        badgeText = deal.upcomingTimeText || 'Upcoming';
      } else if (deal.nextDayEligible) {
        badgeClass = 'is-lime';
        badgeText = 'Tomorrow';
      }

      let shipText = 'Check ship';
      if (deal.shippingCost === 0) {
        shipText = 'Free ship';
      } else if (typeof deal.shippingCost === 'number') {
        shipText = '+ Rs. ' + deal.shippingCost + ' ship';
      }

      return (
        '<button type="button" class="deal-card ' + (isSoldOut ? 'is-soldout' : '') + '" data-deal-id="' + deal.id + '">' +
          '<div class="deal-thumb">' +
            '<span class="thumb-status-pill ' + badgeClass + '">' + badgeText + '</span>' +
            '<span class="thumb-save-dot" aria-hidden="true">' +
              '<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M4 10L10 4M10 4H5.5M10 4V8.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</span>' +
            getCategoryIcon(deal.category, 32) +
            '<span class="deal-thumb-label">' + deal.packLabel + '</span>' +
          '</div>' +
          '<div class="deal-meta-body">' +
            '<h3 class="deal-title">' + deal.title + '</h3>' +
            '<div class="deal-price-line">' +
              '<span class="deal-item-price">Rs. ' + deal.itemPrice + '</span>' +
              '<span class="deal-ship-text">' + (isSoldOut ? 'Unavailable' : shipText) + '</span>' +
            '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function openDealSheet(dealId) {
    const deal = HIGHLIGHTS.concat(PICKS).find((d) => d.id === dealId);
    if (!deal) return;

    const isSoldOut = deal.availabilityStatus === 'SOLD_OUT';
    els.sheetBadge.textContent = isSoldOut
      ? 'Sold out'
      : deal.nextDayEligible
        ? 'Deliver tomorrow'
        : deal.availabilityStatus === 'UPCOMING'
          ? (deal.upcomingTimeText || 'Upcoming')
          : 'Live deal';

    els.sheetTitle.textContent = deal.title;
    els.sheetStore.textContent = deal.sourcePlatform;
    els.sheetItemPrice.textContent = 'Rs. ' + deal.itemPrice;
    els.sheetShipPrice.textContent = deal.shippingCost === 0
      ? 'Rs. 0 (Free)'
      : typeof deal.shippingCost === 'number'
        ? 'Rs. ' + deal.shippingCost
        : 'Check on partner site';
    els.sheetTotalPrice.textContent = typeof deal.totalLandedCost === 'number'
      ? 'Rs. ' + deal.totalLandedCost
      : 'Rs. ' + deal.itemPrice + ' + ship';
    els.sheetCutoff.textContent = deal.deliveryCutoffText || '';

    if (isSoldOut) {
      els.sheetVisitBtn.textContent = 'Sold out on partner site';
      els.sheetVisitBtn.setAttribute('aria-disabled', 'true');
      els.sheetVisitBtn.removeAttribute('href');
    } else {
      els.sheetVisitBtn.textContent = 'Visit site';
      els.sheetVisitBtn.setAttribute('aria-disabled', 'false');
      els.sheetVisitBtn.setAttribute('href', deal.externalUrl);
      els.sheetVisitBtn.onclick = function () {
        saveVisitedDeal(deal);
      };
    }

    els.dealSheet.hidden = false;
    els.closeSheetBtn.focus();
  }

  function updateVisitedBadge() {
    const count = getVisitedDeals().length;
    [els.visitedBadge, els.navVisitedBadge].forEach((badge) => {
      badge.textContent = String(count);
      badge.hidden = count === 0;
    });
  }

  // Events
  els.searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    els.clearBtn.hidden = state.query.length === 0;
    renderPicks();
  });

  els.clearBtn.addEventListener('click', () => {
    state.query = '';
    els.searchInput.value = '';
    els.clearBtn.hidden = true;
    els.searchInput.focus();
    renderPicks();
  });

  els.tomorrowFilterBtn.addEventListener('click', () => {
    state.tomorrowOnly = !state.tomorrowOnly;
    els.tomorrowFilterBtn.setAttribute('aria-pressed', String(state.tomorrowOnly));
    renderPicks();
  });

  els.resetCatBtn.addEventListener('click', () => {
    state.category = 'All';
    state.tomorrowOnly = false;
    els.tomorrowFilterBtn.setAttribute('aria-pressed', 'false');
    renderCategories();
    renderPicks();
  });

  els.categoryStrip.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.getAttribute('data-category');
    renderCategories();
    renderPicks();
  });

  document.addEventListener('click', (e) => {
    const dealBtn = e.target.closest('[data-deal-id]');
    if (dealBtn) {
      openDealSheet(dealBtn.getAttribute('data-deal-id'));
      return;
    }

    const recoverBtn = e.target.closest('[data-recover]');
    if (recoverBtn) {
      state.query = '';
      els.searchInput.value = '';
      els.clearBtn.hidden = true;
      state.tomorrowOnly = false;
      els.tomorrowFilterBtn.setAttribute('aria-pressed', 'false');
      state.category = recoverBtn.getAttribute('data-recover');
      renderCategories();
      renderPicks();
      return;
    }

    const dotBtn = e.target.closest('[data-dot-index]');
    if (dotBtn) {
      const idx = Number(dotBtn.getAttribute('data-dot-index'));
      const card = els.highlightsTrack.children[idx];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }
      return;
    }

    const stateBtn = e.target.closest('[data-ui-state]');
    if (stateBtn) {
      state.uiState = stateBtn.getAttribute('data-ui-state');
      document.querySelectorAll('[data-ui-state]').forEach((el) => {
        el.setAttribute('aria-pressed', String(el === stateBtn));
      });
      els.errorBanner.hidden = state.uiState !== 'error';
      renderPicks();
      els.menuSheet.hidden = true;
    }
  });

  els.highlightsTrack.addEventListener('scroll', () => {
    const scrollLeft = els.highlightsTrack.scrollLeft;
    const width = els.highlightsTrack.clientWidth;
    if (!width) return;
    const idx = Math.min(HIGHLIGHTS.length - 1, Math.max(0, Math.round(scrollLeft / width)));
    if (idx !== state.activeSlide) {
      state.activeSlide = idx;
      els.carouselDots.querySelectorAll('.carousel-dot').forEach((dot, i) => {
        dot.setAttribute('aria-selected', String(i === idx));
      });
    }
  }, { passive: true });

  els.refreshBtn.addEventListener('click', () => {
    els.freshnessLabel.textContent = 'Checking...';
    setTimeout(() => {
      els.freshnessLabel.textContent = 'Updated now';
      els.errorBanner.hidden = true;
    }, 350);
  });

  els.dismissBannerBtn.addEventListener('click', () => {
    els.errorBanner.hidden = true;
  });

  els.closeSheetBtn.addEventListener('click', () => {
    els.dealSheet.hidden = true;
  });

  els.dealSheet.addEventListener('click', (e) => {
    if (e.target === els.dealSheet) els.dealSheet.hidden = true;
  });

  els.menuBtn.addEventListener('click', () => {
    els.menuSheet.hidden = false;
    els.closeMenuBtn.focus();
  });

  els.closeMenuBtn.addEventListener('click', () => {
    els.menuSheet.hidden = true;
  });

  els.menuSheet.addEventListener('click', (e) => {
    if (e.target === els.menuSheet) els.menuSheet.hidden = true;
  });

  els.navSearch.addEventListener('click', () => {
    els.searchInput.focus();
    els.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  function showVisitedSummary() {
    const count = getVisitedDeals().length;
    els.freshnessLabel.textContent = count > 0 ? count + ' visited saved' : '0 visited yet';
  }

  els.navTrack.addEventListener('click', showVisitedSummary);
  els.headerVisitedBtn.addEventListener('click', showVisitedSummary);

  // Init
  const sid = getGuestSessionId();
  els.guestSessionLabel.textContent = 'Guest session: ' + sid.slice(0, 8);
  renderHighlights();
  renderCategories();
  renderPicks();
  updateVisitedBadge();
})();
