const state = {
  view: "home",
  selectedBrandId: null,
  isMobileMenuOpen: false
};

const reviews = {
  bcgame: {
    id: "bcgame",
    name: "BC.Game",
    h1: "BC.Game Review (2026) – The #1 Rated Community Casino",
    rating: 4.9,
    referralUrl: "https://bc.game/",
    overview:
      "BC.Game is the current industry leader, recognized for its massive variety of supported cryptocurrencies, active social community, and high-performance original games.",
    keyInfo: {
      type: "Community Crypto",
      payments: "90+ Cryptocurrencies",
      games: "BC Originals, Slots, Live Dealer"
    },
    pros: [
      "Industry-leading crypto support",
      "Highest rated VIP club",
      "24/7 active community chat"
    ],
    cons: [
      "Wagering terms require attention",
      "Extensive feature set can be complex"
    ],
    feedback:
      "The community favorite for 2026, praised for its transparency and daily rewards.",
    verdict:
      "The definitive choice for crypto enthusiasts seeking a feature-rich social experience."
  },
  luckyblock: {
    id: "luckyblock",
    name: "Lucky Block",
    h1: "Lucky Block Review (2026) – Top Rated Crypto Casino",
    rating: 4.8,
    referralUrl: "https://www.luckyblock.com/",
    overview:
      "Lucky Block has rapidly ascended as a premier crypto-native platform, offering an expansive sportsbook and thousands of high-RTP slots with no KYC requirements for most users.",
    keyInfo: {
      type: "Crypto Native",
      payments: "Instant Crypto Payouts",
      games: "Slots, Live Casino, Sportsbook"
    },
    pros: ["No KYC required", "200% Welcome Bonus", "Instant withdrawals"],
    cons: ["VPN needed in some regions", "Limited fiat options"],
    feedback:
      "Users consistently praise the rapid registration process and the immediate access to winnings.",
    verdict:
      "The top choice for players prioritizing privacy and speed of execution."
  },
  megadice: {
    id: "megadice",
    name: "Mega Dice",
    h1: "Mega Dice Review (2026) – World's First Telegram Casino",
    rating: 4.7,
    referralUrl: "https://www.megadice.com/",
    overview:
      "Mega Dice made waves as the first licensed casino to integrate fully with Telegram, providing a seamless, bot-driven betting experience alongside its standard web platform.",
    keyInfo: {
      type: "Telegram Integrated",
      payments: "Crypto & Cards",
      games: "6000+ Titles"
    },
    pros: [
      "Telegram bot betting",
      "Lightning fast UI",
      "Licensed in Curacao"
    ],
    cons: ["Minimalist desktop site", "Support can be busy"],
    feedback:
      "Users love the ability to play instantly through messaging apps without account friction.",
    verdict: "Innovation leader best suited for mobile-first users."
  },
  betpanda: {
    id: "betpanda",
    name: "Betpanda.io",
    h1: "Betpanda Review (2026) – Bitcoin Lightning Excellence",
    rating: 4.6,
    referralUrl: "https://betpanda.io/",
    overview:
      "Betpanda stands out for its deep integration with the Bitcoin Lightning Network, ensuring that deposits and withdrawals happen in milliseconds.",
    keyInfo: {
      type: "Speed Focused",
      payments: "BTC Lightning Network",
      games: "Exclusive Slots & Live Tables"
    },
    pros: [
      "Lightning Network support",
      "Anonymity focused",
      "Clean, dark-mode UI"
    ],
    cons: ["Fewer promotions than peers", "Mainly BTC focused"],
    feedback:
      "Highly rated by technical users who value the efficiency of the Lightning Network.",
    verdict:
      "The 'purist' choice for Bitcoin maximalists who value speed above all else."
  },
  jackbit: {
    id: "jackbit",
    name: "Jackbit",
    h1: "Jackbit Review (2026) – Sports & Crypto Hybrid",
    rating: 4.5,
    referralUrl: "https://jackbit.com/",
    overview:
      "Jackbit focuses on providing a wager-free experience on many of its promotions, appealing to players tired of complex terms and conditions.",
    keyInfo: {
      type: "Wager-Free Focus",
      payments: "Multi-Crypto",
      games: "Sportsbook & 7000+ Slots"
    },
    pros: ["Wager-free bonuses", "Excellent sportsbook", "24/7 technical support"],
    cons: ["UI is slightly cluttered", "Higher minimum deposits"],
    feedback:
      "Positive reception regarding the honesty of their bonus terms and sports odds.",
    verdict:
      "Best for sports bettors seeking transparent bonus structures."
  },
  stake: {
    id: "stake",
    name: "Stake.com",
    h1: "Stake.com Review (2026) – The Global Standard",
    rating: 4.8,
    referralUrl: "https://stake.com/",
    overview:
      "Stake remains a gold standard for crypto gambling, backed by massive partnerships and a battle-tested platform that handles millions of bets daily.",
    keyInfo: {
      type: "Established Hybrid",
      payments: "Crypto & Fiat (Local)",
      games: "Stake Originals & Top Slots"
    },
    pros: [
      "Elite VIP program",
      "Highest betting limits",
      "Provably fair games"
    ],
    cons: ["Strict regional blocking", "Heavy verification for fiat"],
    feedback:
      "The default choice for professional streamers and high-volume players.",
    verdict:
      "Reliable, massive, and best for those who play frequently."
  }
};

const appMain = document.getElementById("app-main");
const siteHeader = document.getElementById("site-header");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");

function setView(view, brandId = null) {
  state.view = view;
  state.selectedBrandId = brandId;
  state.isMobileMenuOpen = false;
  updateMobileMenu();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateMobileMenu() {
  mobileMenu.classList.toggle("hidden", !state.isMobileMenuOpen);

  const iconName = state.isMobileMenuOpen ? "x" : "menu";
  mobileMenuToggle.innerHTML = `<i data-lucide="${iconName}"></i>`;
  lucide.createIcons();
}

function renderHomePage() {
  const brands = Object.values(reviews);

  return `
    <div class="page-home">
      <section class="hero container">
        <h1>Best Online Casinos 2026 – Ranked & Reviewed</h1>
        <p>
          Our specialists have audited the leading crypto and hybrid platforms for 2026.
          Below are the top-ranked casinos based on payout speed, security protocols,
          and game variety.
        </p>
      </section>

      <section class="container">
        <div class="cards-grid">
          ${brands
            .map(
              (brand, idx) => `
            <article class="brand-card">
              <div class="brand-card-main">
                <div class="rank-badge">${idx + 1}</div>

                <div class="brand-content">
                  <div class="brand-header">
                    <h2 class="brand-title">${brand.name}</h2>
                    <div class="rating-pill">
                      <i data-lucide="star"></i>
                      <span>${brand.rating}</span>
                    </div>
                    ${
                      idx === 0
                        ? `<span class="top-pick">Top Pick</span>`
                        : ""
                    }
                  </div>

                  <p class="brand-description">${brand.overview}</p>
                </div>

                <div class="brand-actions">
                  <a
                    href="${brand.referralUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="primary-btn"
                  >
                    <span>Play Now</span>
                    <i data-lucide="arrow-right"></i>
                  </a>

                  <button class="secondary-btn" onclick="handleNavigateToReview('${brand.id}')">
                    <span>Audit Report</span>
                    <i data-lucide="file-text"></i>
                  </button>
                </div>
              </div>

              <div class="brand-card-footer">
                <div class="brand-meta">
                  <div class="brand-meta-item">
                    <i data-lucide="zap" class="indigo"></i>
                    <span>Fast Payouts</span>
                  </div>
                  <div class="brand-meta-item">
                    <i data-lucide="lock" class="green"></i>
                    <span>Audited SSL</span>
                  </div>
                </div>
                <p class="brand-id">ID: ${brand.id.toUpperCase()}-26</p>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function renderReviewPage() {
  const data = reviews[state.selectedBrandId];
  if (!data) return "";

  return `
    <div class="page-review">
      <div class="container" style="max-width: 900px;">
        <button class="back-btn" onclick="setView('home')">
          <i data-lucide="chevron-left"></i>
          <span>Back to Directory</span>
        </button>

        <article class="review-shell">
          <header class="review-header">
            <div class="audit-badge">${data.name} Audit</div>
            <h1 class="review-title">${data.h1}</h1>

            <div class="review-header-meta">
              <div class="review-rating">
                <i data-lucide="star"></i>
                <span>${data.rating}/5.0</span>
              </div>

              <div class="verified-pill">
                <i data-lucide="shield-check"></i>
                <span>Technical Audit Verified</span>
              </div>
            </div>
          </header>

          <section class="section">
            <h2 class="section-title">
              <span class="section-title-bar"></span>
              <span>Deep Dive</span>
            </h2>
            <p class="section-copy">${data.overview}</p>
          </section>

          <section class="section profile-box">
            <h2 class="profile-title">
              <i data-lucide="trophy"></i>
              <span>Technical Profile</span>
            </h2>

            <div class="profile-grid">
              <div>
                <p class="label">Category</p>
                <p class="value">${data.keyInfo.type}</p>
              </div>
              <div>
                <p class="label">Payout Speed</p>
                <p class="value">${data.keyInfo.payments}</p>
              </div>
              <div>
                <p class="label">Library Depth</p>
                <p class="value">${data.keyInfo.games}</p>
              </div>
            </div>
          </section>

          <section class="section pros-cons-grid">
            <div class="info-box green">
              <h3>
                <i data-lucide="check-circle-2"></i>
                <span>Strengths</span>
              </h3>
              <ul class="info-list">
                ${data.pros
                  .map(
                    (item) => `
                  <li>
                    <span class="dot green"></span>
                    <span>${item}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>

            <div class="info-box red">
              <h3>
                <i data-lucide="x-circle"></i>
                <span>Limitations</span>
              </h3>
              <ul class="info-list">
                ${data.cons
                  .map(
                    (item) => `
                  <li>
                    <span class="dot red"></span>
                    <span>${item}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>
          </section>

          <section class="section">
            <h2 class="section-title">
              <span class="section-title-bar"></span>
              <span>Analyst Notes</span>
            </h2>
            <div class="analyst-note">
              "${data.feedback}"
              <div class="analyst-note-icon">
                <i data-lucide="info"></i>
              </div>
            </div>
          </section>

          <section class="verdict-box">
            <h2>Ranking Verdict</h2>
            <p>${data.verdict}</p>
            <a
              href="${data.referralUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="verdict-btn"
            >
              <span>Access ${data.name} Now</span>
              <i data-lucide="arrow-right"></i>
            </a>
          </section>
        </article>
      </div>
    </div>
  `;
}

function render() {
  appMain.innerHTML =
    state.view === "home" ? renderHomePage() : renderReviewPage();

  document.getElementById("nav-home-btn")?.classList.toggle("active", state.view === "home");
  lucide.createIcons();
}

function handleNavigateToReview(id) {
  setView("review", id);
}

window.handleNavigateToReview = handleNavigateToReview;
window.setView = setView;

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 50);
});

mobileMenuToggle.addEventListener("click", () => {
  state.isMobileMenuOpen = !state.isMobileMenuOpen;
  updateMobileMenu();
});

document.getElementById("logo-btn").addEventListener("click", () => setView("home"));
document.getElementById("footer-logo-btn").addEventListener("click", () => setView("home"));
document.getElementById("nav-home-btn").addEventListener("click", () => setView("home"));
document.getElementById("mobile-home-btn").addEventListener("click", () => setView("home"));

render();
updateMobileMenu();