/**
 * Clark Construction (US / EN) — Shared Multi-Page Header, Footer & Modals
 */
(function () {
  "use strict";

  const PAGE = document.body.dataset.page || "home";
  const CONTACT_EMAIL =
    (window.SITE_DATA && window.SITE_DATA.brand && window.SITE_DATA.brand.email) ||
    "contact@clarkgrouppartners.com";
  const BRAND_LOGO =
    (window.SITE_DATA && window.SITE_DATA.brand && window.SITE_DATA.brand.logo) ||
    "logo.png";
  const headerMount = document.getElementById("siteShellHeader");
  const footerMount = document.getElementById("siteShellFooter");

  const LOGO_HTML = `
    <img
      src="${BRAND_LOGO}"
      alt="Clark Construction — Building Today. Creating Tomorrow."
      class="brand-logo__img"
      decoding="async"
    />`;

  if (headerMount) {
    headerMount.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>

      <header class="site-header" id="siteHeader">
        <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
        <div class="container header-inner">
          <a href="/" class="brand-logo" aria-label="Clark Construction Home">${LOGO_HTML}</a>

          <nav class="main-nav" aria-label="Primary Navigation">
            <ul class="nav-list">
              <li class="nav-item has-mega">
                <button type="button" class="nav-link ${PAGE === "who" ? "is-current" : ""}" aria-expanded="false" data-mega="who">
                  Who We Are
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </button>
              </li>
              <li class="nav-item has-mega">
                <button type="button" class="nav-link ${PAGE === "what" ? "is-current" : ""}" aria-expanded="false" data-mega="what">
                  What We Do
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </button>
              </li>
              <li class="nav-item"><a href="/our-work" class="nav-link ${PAGE === "work" ? "is-current" : ""}">Our Work</a></li>
              <li class="nav-item"><a href="/insights" class="nav-link ${PAGE === "insights" ? "is-current" : ""}">Insights</a></li>
              <li class="nav-item"><a href="/careers" class="nav-link ${PAGE === "careers" ? "is-current" : ""}">Careers</a></li>
            </ul>
          </nav>

          <div class="header-actions">
            <button type="button" id="openSearchBtn" class="icon-btn" aria-label="Search site (Ctrl+K)" title="Search (Ctrl+K)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <a href="/contact" class="btn btn-gold btn-sm ${PAGE === "contact" ? "is-current-btn" : ""}">Contact Us</a>
            <button type="button" id="mobileMenuBtn" class="mobile-toggle" aria-label="Open menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <div class="mega-drawer" id="megaDrawer" hidden>
          <div class="container mega-grid" id="megaContent"></div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" hidden>
        <div class="mobile-drawer__inner">
          <a href="/" class="mobile-nav-link">Home (US / EN)</a>
          <a href="/who-we-are" class="mobile-nav-link">Who We Are &amp; Employee Ownership</a>
          <a href="/what-we-do" class="mobile-nav-link">What We Do — Sectors &amp; Smart Construction</a>
          <a href="/our-work" class="mobile-nav-link">Our Work — Featured Projects</a>
          <a href="/insights" class="mobile-nav-link">Insights &amp; Groundbreakers</a>
          <a href="/careers" class="mobile-nav-link">Careers</a>
          <a href="mailto:${CONTACT_EMAIL}" class="mobile-nav-link">${CONTACT_EMAIL}</a>
          <a href="/contact" class="btn btn-gold btn-block">Contact Us &amp; Offices</a>
        </div>
      </div>
    `;
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-top">
          <div class="footer-brand">
            <a href="/" class="footer-brand-lockup" aria-label="Clark Construction Group Home">
              <span class="brand-logo brand-logo--footer">${LOGO_HTML}</span>
              <span class="footer-brand-name">
                <strong>Clark Construction</strong>
                <span>Group</span>
              </span>
            </a>
            <p class="footer-tagline">
              A 100% employee-owned family of construction companies delivering excellence across Buildings, Civil Infrastructure, and Industrial markets.
            </p>
            <p class="footer-contact">
              Direct Inquiries: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
            </p>
            <form id="newsletterForm" class="newsletter-form" novalidate>
              <label for="newsletterEmail" class="sr-only">Subscribe to Groundbreakers Insights</label>
              <input type="email" id="newsletterEmail" placeholder="Work email for Groundbreakers digest" required />
              <button type="submit" class="btn btn-gold btn-sm">Subscribe</button>
            </form>
            <p id="newsletterFeedback" class="form-feedback" aria-live="polite"></p>
          </div>

          <div class="footer-cols">
            <div>
              <h4>What We Do</h4>
              <ul>
                <li><a href="/what-we-do#buildings">Buildings</a></li>
                <li><a href="/what-we-do#civil">Civil Infrastructure</a></li>
                <li><a href="/what-we-do#industrial">Industrial &amp; Energy</a></li>
                <li><a href="/what-we-do#special">Special Projects</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="/who-we-are">Who We Are</a></li>
                <li><a href="/who-we-are#safety">Safety &amp; Sustainability</a></li>
                <li><a href="/our-work">Our Work</a></li>
                <li><a href="/insights">Insights &amp; Newsroom</a></li>
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <ul>
                <li><a href="/contact#offices">U.S. District Offices</a></li>
                <li><a href="/careers">Careers &amp; Trades</a></li>
                <li><a href="/contact">Submit Project Inquiry</a></li>
                <li><a href="/contact?mode=subcontractor">Trade Partner Prequalification</a></li>
                <li><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="container footer-bottom">
          <p>&copy; <span id="footerYear"></span> Clark Construction Enterprises Inc. All rights reserved. United States (EN).</p>
          <div class="footer-legal">
            <a href="/who-we-are">Privacy Policy</a>
            <a href="/who-we-are">Terms of Use</a>
            <a href="/who-we-are">Accessibility</a>
            <a href="/who-we-are">Ethics &amp; Compliance</a>
          </div>
        </div>
      </footer>

      <div class="modal-backdrop" id="projectModal" hidden role="dialog" aria-modal="true" aria-labelledby="projectModalTitle">
        <div class="modal-card modal-card--wide">
          <button type="button" class="modal-close" data-close-modal="projectModal" aria-label="Close project details">&times;</button>
          <div id="projectModalBody"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="insightModal" hidden role="dialog" aria-modal="true" aria-labelledby="insightModalTitle">
        <div class="modal-card modal-card--wide">
          <button type="button" class="modal-close" data-close-modal="insightModal" aria-label="Close article">&times;</button>
          <div id="insightModalBody"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="rfpModal" hidden role="dialog" aria-modal="true" aria-labelledby="rfpModalTitle">
        <div class="modal-card">
          <button type="button" class="modal-close" data-close-modal="rfpModal" aria-label="Close inquiry form">&times;</button>
          <span class="section-kicker">DIRECT CONNECT</span>
          <h3 id="rfpModalTitle">Start a Conversation With Our Team</h3>
          <p class="modal-subtitle" id="rfpModalSubtitle">Tell us about your upcoming project, prequalification interest, or career inquiry &mdash; or email <a href="mailto:${CONTACT_EMAIL}" class="inline-email-link">${CONTACT_EMAIL}</a>.</p>
          <form id="rfpForm" class="rfp-form" novalidate>
            <div class="form-row">
              <div class="form-field">
                <label for="rfpName">Full Name *</label>
                <input type="text" id="rfpName" required placeholder="Alex Morgan" />
              </div>
              <div class="form-field">
                <label for="rfpOrg">Organization / Company *</label>
                <input type="text" id="rfpOrg" required placeholder="Acme Healthcare Partners" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-field">
                <label for="rfpEmail">Work Email *</label>
                <input type="email" id="rfpEmail" required placeholder="alex@company.com" />
              </div>
              <div class="form-field">
                <label for="rfpTopic">Inquiry Type</label>
                <select id="rfpTopic">
                  <option value="Buildings">Buildings / Commercial RFP</option>
                  <option value="Civil">Civil Infrastructure</option>
                  <option value="Industrial">Industrial &amp; Energy</option>
                  <option value="Special Projects">Special Projects Division</option>
                  <option value="Subcontractor">Subcontractor Prequalification</option>
                  <option value="Careers">Careers &amp; Skilled Trades</option>
                </select>
              </div>
            </div>
            <div class="form-field">
              <label for="rfpMessage">Project Scope or Message *</label>
              <textarea id="rfpMessage" rows="4" required placeholder="Share target location, timeline, or questions..."></textarea>
            </div>
            <button type="submit" class="btn btn-green btn-block">Submit Inquiry</button>
            <p id="rfpFeedback" class="form-feedback" aria-live="polite"></p>
          </form>
        </div>
      </div>

      <div class="modal-backdrop" id="searchModal" hidden role="dialog" aria-modal="true" aria-labelledby="searchModalTitle">
        <div class="modal-card modal-card--search">
          <div class="search-modal-header">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input type="search" id="globalSearchInput" placeholder="Search projects, sectors, insights, or U.S. offices..." aria-label="Search site" />
            <button type="button" class="kbd-esc" data-close-modal="searchModal">ESC</button>
          </div>
          <div class="search-results" id="globalSearchResults"></div>
        </div>
      </div>
    `;
  }
})();
