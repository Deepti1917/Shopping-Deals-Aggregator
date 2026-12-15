(function () {
  const VISITED_KEY = 'everydaydeals_visited_deals';

  function saveVisitedDeal(deal) {
    let existing = [];
    try {
      existing = JSON.parse(localStorage.getItem(VISITED_KEY) || '[]');
    } catch {
      existing = [];
    }
    const filtered = existing.filter((item) => item.id !== deal.id);
    filtered.unshift({
      id: deal.id,
      title: deal.title,
      sourcePlatform: deal.sourcePlatform,
      totalLandedCost: deal.totalLandedCost,
      visitedAt: new Date().toISOString()
    });
    localStorage.setItem(VISITED_KEY, JSON.stringify(filtered.slice(0, 20)));
  }

  const DEALS = [
    {
      id: 'hl-pads-30',
      title: 'Sanitary Pads XL (30 Pack)',
      category: 'Hygiene',
      packLabel: '30 Pack',
      sourcePlatform: 'Partner Store A',
      itemPrice: 189,
      shippingCost: 0,
      totalLandedCost: 189,
      availabilityStatus: 'LIVE',
      nextDayEligible: true,
      deliveryCutoffText: 'Order today -> Deliver tomorrow (Order before 8 PM)',
      priceInsightTag: 'Rs. 31 below avg',
      lastUpdatedText: 'Last verified: 3 mins ago',
      externalUrl: 'https://example.com/deals/pads-xl-30'
    },
    {
      id: 'sr-pads-b24',
      title: 'Brand B Ultra Thin Pads (24 Pack)',
      category: 'Hygiene',
      packLabel: '24 Pack',
      sourcePlatform: 'Partner Store B',
      itemPrice: 145,
      shippingCost: 25,
      totalLandedCost: 170,
      availabilityStatus: 'LIVE',
      nextDayEligible: false,
      deliveryCutoffText: 'Standard 2-day regional dispatch',
      priceInsightTag: 'Rs. 15 below avg',
      lastUpdatedText: 'Last verified: 5 mins ago',
      externalUrl: 'https://example.com/deals/brand-b-pads-24'
    },
    {
      id: 'sr-pads-c40',
      title: 'Brand C Overnight Pads (40 Pack)',
      category: 'Hygiene',
      packLabel: '40 Pack',
      sourcePlatform: 'Partner Store C',
      itemPrice: 240,
      shippingCost: 15,
      totalLandedCost: 255,
      availabilityStatus: 'UPCOMING',
      nextDayEligible: false,
      upcomingTimeText: 'Goes live today at 6:00 PM',
      deliveryCutoffText: 'Goes live today at 6:00 PM',
      priceInsightTag: 'Scheduled drop',
      lastUpdatedText: 'Last verified: 8 mins ago',
      externalUrl: 'https://example.com/deals/brand-c-pads-40'
    },
    {
      id: 'pk-oil-1l',
      title: 'Refined Mustard Oil Pouch (1 L)',
      category: 'Grocery',
      packLabel: '1 litre',
      sourcePlatform: 'Partner Store A',
      itemPrice: 149,
      shippingCost: null,
      totalLandedCost: null,
      availabilityStatus: 'SOLD_OUT',
      nextDayEligible: false,
      deliveryCutoffText: 'Stock exhausted 5 mins ago',
      priceInsightTag: 'Out of stock',
      lastUpdatedText: 'Last verified: 2 mins ago',
      externalUrl: 'https://example.com/deals/mustard-oil-1l'
    }
  ];

  const els = {
    refreshNowBtn: document.getElementById('refresh-now-btn'),
    refreshBtnLabel: document.getElementById('refresh-btn-label'),
    errorBanner: document.getElementById('error-banner'),
    dismissBannerBtn: document.getElementById('dismiss-banner-btn'),
    lastVerifiedText: document.getElementById('last-verified-text'),
    dealStatusPill: document.getElementById('deal-status-pill'),
    productIconWrap: document.getElementById('product-icon-wrap'),
    productPackLabel: document.getElementById('product-pack-label'),
    dealCategory: document.getElementById('deal-category'),
    dealTitle: document.getElementById('deal-title'),
    storeAvatar: document.getElementById('store-avatar'),
    storeName: document.getElementById('store-name'),
    nextdayBadge: document.getElementById('nextday-badge'),
    itemPriceVal: document.getElementById('item-price-val'),
    shipPriceVal: document.getElementById('ship-price-val'),
    totalPriceVal: document.getElementById('total-price-val'),
    deliveryCallout: document.getElementById('delivery-callout'),
    deliveryCutoffText: document.getElementById('delivery-cutoff-text'),
    insightRow: document.getElementById('insight-row'),
    dealInsightText: document.getElementById('deal-insight-text'),
    dockTotalVal: document.getElementById('dock-total-val'),
    visitSiteBtn: document.getElementById('visit-site-btn')
  };

  function getCategoryIcon(category) {
    switch (category) {
      case 'Hygiene':
        return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="4" width="12" height="16" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M12 8V16M8 12H16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
      case 'Grocery':
        return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 7H18L17 20H7L6 7Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 7V5C9 3.9 10.3 3 12 3C13.7 3 15 3.9 15 5V7" stroke="currentColor" stroke-width="1.5"/></svg>';
      default:
        return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="7" y="5" width="10" height="15" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M10 3H14V5H10V3Z" stroke="currentColor" stroke-width="1.5"/></svg>';
    }
  }

  function renderDeal(deal) {
    const isSoldOut = deal.availabilityStatus === 'SOLD_OUT';
    const isUpcoming = deal.availabilityStatus === 'UPCOMING';

    els.lastVerifiedText.textContent = deal.lastUpdatedText;
    els.dealStatusPill.textContent = isSoldOut ? 'Sold out' : isUpcoming ? 'Upcoming' : 'Live deal';
    els.productIconWrap.innerHTML = getCategoryIcon(deal.category);
    els.productPackLabel.textContent = deal.packLabel;
    els.dealCategory.textContent = deal.category;
    els.dealTitle.textContent = deal.title;
    els.storeAvatar.textContent = deal.sourcePlatform.slice(-1);
    els.storeName.textContent = deal.sourcePlatform;

    if (deal.nextDayEligible && !isSoldOut) {
      els.nextdayBadge.hidden = false;
      els.nextdayBadge.textContent = 'Deliver tomorrow';
    } else {
      els.nextdayBadge.hidden = true;
    }

    els.itemPriceVal.textContent = 'Rs. ' + deal.itemPrice;
    els.shipPriceVal.textContent = deal.shippingCost === 0
      ? 'Rs. 0 (Free)'
      : typeof deal.shippingCost === 'number'
        ? 'Rs. ' + deal.shippingCost
        : 'Check on partner site';

    const totalText = typeof deal.totalLandedCost === 'number'
      ? 'Rs. ' + deal.totalLandedCost
      : 'Rs. ' + deal.itemPrice + ' + ship';

    els.totalPriceVal.textContent = totalText;
    els.dockTotalVal.textContent = totalText;

    els.deliveryCutoffText.textContent = deal.deliveryCutoffText;
    els.deliveryCallout.classList.toggle('is-muted', !deal.nextDayEligible || isSoldOut);

    if (deal.priceInsightTag) {
      els.insightRow.hidden = false;
      els.dealInsightText.textContent = deal.priceInsightTag;
    } else {
      els.insightRow.hidden = true;
    }

    if (isSoldOut) {
      els.visitSiteBtn.textContent = 'Sold out on partner site';
      els.visitSiteBtn.setAttribute('aria-disabled', 'true');
      els.visitSiteBtn.removeAttribute('href');
    } else {
      els.visitSiteBtn.innerHTML = '<span>Visit site</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3.5 10.5L10.5 3.5M10.5 3.5H5.5M10.5 3.5V8.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      els.visitSiteBtn.setAttribute('aria-disabled', 'false');
      els.visitSiteBtn.setAttribute('href', deal.externalUrl);
      els.visitSiteBtn.onclick = function () {
        saveVisitedDeal(deal);
      };
    }
  }

  function triggerRefresh() {
    els.refreshBtnLabel.textContent = 'Checking...';
    setTimeout(() => {
      els.refreshBtnLabel.textContent = 'Refresh (R)';
      els.lastVerifiedText.textContent = 'Last verified: just now';
      els.errorBanner.hidden = true;
    }, 350);
  }

  els.refreshNowBtn.addEventListener('click', triggerRefresh);
  els.dismissBannerBtn.addEventListener('click', () => {
    els.errorBanner.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if ((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        triggerRefresh();
      }
    }
  });

  // Init from ?id= query param (defaults to first deal)
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const currentDeal = DEALS.find((d) => d.id === requestedId) || DEALS[0];
  renderDeal(currentDeal);
})();
