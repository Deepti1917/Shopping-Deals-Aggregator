(function () {
  const VISITED_KEY = 'everydaydeals_visited_deals';

  function getVisitedDeals() {
    try {
      return JSON.parse(localStorage.getItem(VISITED_KEY) || '[]');
    } catch {
      return [];
    }
  }

  const LIVE_FEED = [
    {
      id: 'feed-dishwash-750',
      tag: 'New',
      tagClass: 'is-lime',
      title: 'Dishwash Gel 750 ml (Lemon)',
      priceText: 'Rs. 99',
      store: 'Store C',
      detail: 'Free shipping, Deliver tomorrow',
      soldOut: false,
      url: 'https://example.com/deals/dishwash-gel-750'
    },
    {
      id: 'feed-atta-5kg',
      tag: 'Upcoming 6 PM',
      tagClass: 'is-upcoming',
      title: 'Chakki Fresh Whole Wheat Atta (5 kg)',
      priceText: 'Rs. 215',
      store: 'Store C',
      detail: 'Scheduled drop today at 6:00 PM',
      soldOut: false,
      url: 'https://example.com/deals/atta-5kg'
    },
    {
      id: 'feed-dal-1kg',
      tag: 'Sold out',
      tagClass: 'is-soldout',
      title: 'Toor Dal Unpolished (1 kg)',
      priceText: 'Rs. 142',
      store: 'Store B',
      detail: 'Stock exhausted 5 mins ago',
      soldOut: true,
      url: 'https://example.com/deals/toor-dal-1kg'
    }
  ];

  const els = {
    refreshBtn: document.getElementById('refresh-btn'),
    refreshLabel: document.getElementById('refresh-label'),
    syncStatusLabel: document.getElementById('sync-status-label'),
    tabVisited: document.getElementById('tab-visited'),
    tabLive: document.getElementById('tab-live'),
    visitedSection: document.getElementById('visited-section'),
    feedSection: document.getElementById('feed-section'),
    visitedList: document.getElementById('visited-list'),
    visitedEmpty: document.getElementById('visited-empty'),
    clearHistoryBtn: document.getElementById('clear-history-btn'),
    liveFeedList: document.getElementById('live-feed-list'),
    navVisitedBadge: document.getElementById('nav-visited-badge')
  };

  function formatTimeAgo(isoString) {
    if (!isoString) return 'Recently';
    const diffMins = Math.max(1, Math.round((Date.now() - new Date(isoString).getTime()) / 60000));
    if (diffMins < 60) return 'Clicked ' + diffMins + 'm ago';
    const diffHours = Math.round(diffMins / 60);
    return 'Clicked ' + diffHours + 'h ago';
  }

  function renderVisited() {
    const items = getVisitedDeals();
    els.navVisitedBadge.textContent = String(items.length);
    els.navVisitedBadge.hidden = items.length === 0;
    els.clearHistoryBtn.hidden = items.length === 0;

    if (items.length === 0) {
      els.visitedList.innerHTML = '';
      els.visitedEmpty.hidden = false;
      return;
    }

    els.visitedEmpty.hidden = true;
    els.visitedList.innerHTML = items.map((item) => {
      const totalStr = typeof item.totalLandedCost === 'number'
        ? 'Total: Rs. ' + item.totalLandedCost
        : 'Check price on site';
      const externalUrl = item.externalUrl || 'https://example.com/deals/' + encodeURIComponent(item.id);
      return (
        '<article class="visited-card">' +
          '<div class="visited-card-top">' +
            '<h3 class="visited-card-title">' + item.title + '</h3>' +
            '<span class="store-tag">' + (item.sourcePlatform || 'Partner') + '</span>' +
          '</div>' +
          '<div class="visited-meta-row">' +
            '<span>' + formatTimeAgo(item.visitedAt) + '</span>' +
            '<span style="font-weight: 700; color: var(--ink);">' + totalStr + '</span>' +
          '</div>' +
          '<div class="visited-actions-row">' +
            '<span class="badge badge-lime">In stock, Tomorrow</span>' +
            '<a href="' + externalUrl + '" target="_blank" rel="noopener noreferrer" class="reopen-link">Re-open link</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderFeed() {
    els.liveFeedList.innerHTML = LIVE_FEED.map((entry) => (
      '<article class="feed-card ' + (entry.soldOut ? 'is-soldout' : '') + '">' +
        '<div class="feed-card-top">' +
          '<span class="thumb-status-pill ' + entry.tagClass + '" style="position: static;">' + entry.tag + '</span>' +
          '<span class="store-tag">' + entry.store + '</span>' +
        '</div>' +
        '<div class="visited-card-top" style="margin-top: var(--space-1);">' +
          '<h3 class="visited-card-title">' + entry.title + '</h3>' +
          '<span style="font-family: var(--font-display); font-weight: 700; font-variant-numeric: tabular-nums;">' + entry.priceText + '</span>' +
        '</div>' +
        '<span style="font-size: var(--text-xs); color: var(--ink-secondary);">' + entry.detail + '</span>' +
      '</article>'
    )).join('');
  }

  function setActiveTab(tabName) {
    const isVisited = tabName === 'visited';
    els.tabVisited.setAttribute('aria-selected', String(isVisited));
    els.tabLive.setAttribute('aria-selected', String(!isVisited));
    els.visitedSection.hidden = !isVisited;
    els.feedSection.hidden = false;
  }

  function triggerRefresh() {
    els.refreshLabel.textContent = 'Syncing...';
    setTimeout(() => {
      els.refreshLabel.textContent = 'Refresh (R)';
      els.syncStatusLabel.textContent = 'Synced just now';
      renderVisited();
      renderFeed();
    }, 350);
  }

  els.tabVisited.addEventListener('click', () => setActiveTab('visited'));
  els.tabLive.addEventListener('click', () => setActiveTab('live'));

  els.clearHistoryBtn.addEventListener('click', () => {
    localStorage.removeItem(VISITED_KEY);
    renderVisited();
  });

  els.refreshBtn.addEventListener('click', triggerRefresh);
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      triggerRefresh();
    }
  });

  renderVisited();
  renderFeed();
})();
