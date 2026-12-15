(function () {
  const VISITED_KEY = 'everydaydeals_visited_deals';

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

  const CATALOG = [
    {
      id: 'sr-pads-a30',
      title: 'Brand A Sanitary Pads XL (30 Pack)',
      keywords: 'period pads sanitary hygiene',
      category: 'Hygiene',
      packLabel: '30 Pack',
      sourcePlatform: 'Store A',
      itemPrice: 189,
      shippingCost: 0,
      totalLandedCost: 189,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (before 8 PM)',
      externalUrl: 'https://example.com/deals/brand-a-pads-30'
    },
    {
      id: 'sr-pads-b24',
      title: 'Brand B Ultra Thin Pads (24 Pack)',
      keywords: 'period pads sanitary hygiene',
      category: 'Hygiene',
      packLabel: '24 Pack',
      sourcePlatform: 'Store B',
      itemPrice: 145,
      shippingCost: 25,
      totalLandedCost: 170,
      availabilityStatus: 'LIVE',
      nextDayEligible: false,
      deliveryCutoffText: 'Standard 2-day regional dispatch',
      externalUrl: 'https://example.com/deals/brand-b-pads-24'
    },
    {
      id: 'sr-pads-c40',
      title: 'Brand C Overnight Pads (40 Pack)',
      keywords: 'period pads sanitary hygiene',
      category: 'Hygiene',
      packLabel: '40 Pack',
      sourcePlatform: 'Store C',
      itemPrice: 240,
      shippingCost: 15,
      totalLandedCost: 255,
      availabilityStatus: 'UPCOMING',
      nextDayEligible: false,
      upcomingTimeText: 'Upcoming 6 PM',
      deliveryCutoffText: 'Goes live today at 6:00 PM',
      externalUrl: 'https://example.com/deals/brand-c-pads-40'
    },
    {
      id: 'sr-pads-d16',
      title: 'Brand D Cotton Pads (16 Pack)',
      keywords: 'period pads sanitary hygiene',
      category: 'Hygiene',
      packLabel: '16 Pack',
      sourcePlatform: 'Store A',
      itemPrice: 99,
      shippingCost: 0,
      totalLandedCost: 99,
      availabilityStatus: 'SOLD_OUT',
      nextDayEligible: false,
      deliveryCutoffText: 'Sold out on partner site',
      externalUrl: 'https://example.com/deals/brand-d-pads-16'
    },
    {
      id: 'sr-pads-e20',
      title: 'Brand E Herbal Pads (20 Pack)',
      keywords: 'period pads sanitary hygiene',
      category: 'Hygiene',
      packLabel: '20 Pack',
      sourcePlatform: 'Store B',
      itemPrice: 129,
      shippingCost: 0,
      totalLandedCost: 129,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (before 8 PM)',
      externalUrl: 'https://example.com/deals/brand-e-pads-20'
    },
    {
      id: 'sr-dal-1kg',
      title: 'Unpolished Toor Dal (1 kg)',
      keywords: 'grocery dal lentils pulses',
      category: 'Grocery',
      packLabel: '1 kg',
      sourcePlatform: 'Store B',
      itemPrice: 142,
      shippingCost: 0,
      totalLandedCost: 142,
      availabilityStatus: 'LIVE',
      nextDayEligible: false,
      deliveryCutoffText: 'Standard dispatch within 24 hours',
      externalUrl: 'https://example.com/deals/toor-dal-1kg'
    },
    {
      id: 'sr-detergent-1kg',
      title: 'Active Detergent Powder (1 kg)',
      keywords: 'home detergent washing powder',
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
      id: 'sr-soap-4',
      title: 'Neem & Tulsi Bath Soap (Pack of 4)',
      keywords: 'soap personal care bath',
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
    }
  ];

  let state = {
    query: 'period pads',
    filter: 'all'
  };

  const els = {
    searchInput: document.getElementById('search-input'),
    clearBtn: document.getElementById('clear-search-btn'),
    filterPills: document.getElementById('filter-pills'),
    resultsHeading: document.getElementById('results-heading'),
    refreshBtn: document.getElementById('refresh-btn'),
    freshnessLabel: document.getElementById('freshness-label'),
    searchGrid: document.getElementById('search-grid'),
    emptyState: document.getElementById('empty-state'),
    navVisitedBadge: document.getElementById('nav-visited-badge'),
    navSearch: document.getElementById('nav-search'),
    navTrack: document.getElementById('nav-track'),
    dealSheet: document.getElementById('deal-sheet'),
    closeSheetBtn: document.getElementById('close-sheet-btn'),
    sheetBadge: document.getElementById('sheet-badge'),
    sheetTitle: document.getElementById('sheet-title'),
    sheetStore: document.getElementById('sheet-store'),
    sheetItemPrice: document.getElementById('sheet-item-price'),
    sheetShipPrice: document.getElementById('sheet-ship-price'),
    sheetTotalPrice: document.getElementById('sheet-total-price'),
    sheetCutoff: document.getElementById('sheet-cutoff'),
    sheetVisitBtn: document.getElementById('sheet-visit-btn')
  };

  function getCategoryIcon(category) {
    switch (category) {
      case 'Hygiene':
        return '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="4" width="12" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M12 8V16M8 12H16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      case 'Grocery':
        return '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 7H18L17 20H7L6 7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 7V5C9 3.9 10.3 3 12 3C13.7 3 15 3.9 15 5V7" stroke="currentColor" stroke-width="1.6"/></svg>';
      case 'Home':
        return '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 4H15L14 9H10L9 4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><rect x="7" y="9" width="10" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/></svg>';
      default:
        return '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="7" y="5" width="10" height="15" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M10 3H14V5H10V3Z" stroke="currentColor" stroke-width="1.6"/></svg>';
    }
  }

  function getFilteredDeals() {
    const q = state.query.trim().toLowerCase();
    return CATALOG.filter((deal) => {
      const matchesQuery = !q ||
        deal.title.toLowerCase().includes(q) ||
        deal.keywords.toLowerCase().includes(q) ||
        deal.category.toLowerCase().includes(q) ||
        deal.sourcePlatform.toLowerCase().includes(q);

      if (!matchesQuery) return false;
      if (state.filter === 'tomorrow') return deal.nextDayEligible;
      if (state.filter === 'low-ship') return typeof deal.shippingCost === 'number' && deal.shippingCost <= 15;
      return true;
    });
  }

  function renderGrid() {
    const deals = getFilteredDeals();
    const liveCount = deals.filter((d) => d.availabilityStatus !== 'SOLD_OUT').length;
    els.resultsHeading.textContent = 'Showing ' + liveCount + ' live deals';

    if (deals.length === 0) {
      els.searchGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.searchGrid.innerHTML = deals.map((deal) => {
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

      const shipText = deal.shippingCost === 0
        ? '+ Rs. 0 Shipping'
        : '+ Rs. ' + deal.shippingCost + ' Ship';

      return (
        '<button type="button" class="deal-card ' + (isSoldOut ? 'is-soldout' : '') + '" data-deal-id="' + deal.id + '">' +
          '<div class="deal-thumb">' +
            '<span class="thumb-status-pill ' + badgeClass + '">' + badgeText + '</span>' +
            '<span class="thumb-save-dot" aria-hidden="true">' +
              '<svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M4 10L10 4M10 4H5.5M10 4V8.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</span>' +
            getCategoryIcon(deal.category) +
            '<span class="deal-thumb-label">' + deal.sourcePlatform + '</span>' +
          '</div>' +
          '<div class="deal-meta-body">' +
            '<h2 class="deal-title">' + deal.title + '</h2>' +
            '<div class="deal-price-line">' +
              '<span class="deal-item-price">Rs. ' + deal.itemPrice + '</span>' +
              '<span class="deal-ship-text">' + (isSoldOut ? 'Sold out' : shipText) + '</span>' +
            '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function openDealSheet(dealId) {
    const deal = CATALOG.find((d) => d.id === dealId);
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
      : 'Rs. ' + deal.shippingCost;
    els.sheetTotalPrice.textContent = 'Rs. ' + deal.totalLandedCost;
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
    els.navVisitedBadge.textContent = String(count);
    els.navVisitedBadge.hidden = count === 0;
  }

  // Events
  els.searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    els.clearBtn.hidden = state.query.length === 0;
    renderGrid();
  });

  els.clearBtn.addEventListener('click', () => {
    state.query = '';
    els.searchInput.value = '';
    els.clearBtn.hidden = true;
    els.searchInput.focus();
    renderGrid();
  });

  els.filterPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.getAttribute('data-filter');
    els.filterPills.querySelectorAll('[data-filter]').forEach((el) => {
      el.setAttribute('aria-pressed', String(el === btn));
    });
    renderGrid();
  });

  document.addEventListener('click', (e) => {
    const dealBtn = e.target.closest('[data-deal-id]');
    if (dealBtn) {
      openDealSheet(dealBtn.getAttribute('data-deal-id'));
      return;
    }

    const recoverBtn = e.target.closest('[data-recover]');
    if (recoverBtn) {
      state.query = recoverBtn.getAttribute('data-recover');
      state.filter = 'all';
      els.searchInput.value = state.query;
      els.clearBtn.hidden = state.query.length === 0;
      els.filterPills.querySelectorAll('[data-filter]').forEach((el) => {
        el.setAttribute('aria-pressed', String(el.getAttribute('data-filter') === 'all'));
      });
      renderGrid();
    }
  });

  els.refreshBtn.addEventListener('click', () => {
    els.freshnessLabel.textContent = 'Checking...';
    setTimeout(() => {
      els.freshnessLabel.textContent = 'Updated now';
    }, 350);
  });

  els.closeSheetBtn.addEventListener('click', () => {
    els.dealSheet.hidden = true;
  });

  els.dealSheet.addEventListener('click', (e) => {
    if (e.target === els.dealSheet) els.dealSheet.hidden = true;
  });

  els.navSearch.addEventListener('click', () => {
    els.searchInput.focus();
  });

  els.navTrack.addEventListener('click', () => {
    const count = getVisitedDeals().length;
    els.freshnessLabel.textContent = count > 0 ? count + ' visited saved' : '0 visited yet';
  });

  // Init (support ?q=... from Home View)
  const params = new URLSearchParams(window.location.search);
  if (params.has('q')) {
    state.query = params.get('q') || '';
    els.searchInput.value = state.query;
  }
  els.clearBtn.hidden = state.query.length === 0;
  renderGrid();
  updateVisitedBadge();
})();
