import './index.css';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  QUALIFICATIONS,
  REFERENCES,
  SKILL_GROUPS,
} from './portfolioData.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const FILTER_TABS = [
  { id: 'all', label: 'All Roles' },
  { id: 'it', label: 'IT & Technical' },
  { id: 'design', label: 'Design & Records' },
  { id: 'operations', label: 'Operations & Service' },
];

let activeFilter = 'all';
let mobileMenuOpen = false;

function renderExperienceRows() {
  const listEl = document.getElementById('experience-list');
  if (!listEl) return;

  const filtered =
    activeFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === activeFilter);

  listEl.innerHTML = filtered
    .map(
      (item, idx) => `
      <article class="border-b border-[#F2D5DF] py-7 md:py-8 px-4 -mx-4 rounded-xl hover:bg-white/75 transition-colors duration-150 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
        <div class="lg:col-span-4 space-y-1.5">
          <div class="flex items-center gap-2 text-xs font-mono text-[#6E5363] tabular-nums">
            <span>${String(idx + 1).padStart(2, '0')}</span>
            <span aria-hidden="true">/</span>
            <span>${escapeHtml(item.period)}</span>
          </div>
          <p class="text-sm font-semibold text-[#231720]">${escapeHtml(item.organization)}</p>
          <p class="text-xs text-[#6E5363] leading-relaxed max-w-sm">${escapeHtml(item.location)}</p>
        </div>

        <div class="lg:col-span-6 space-y-2.5">
          <div class="flex flex-wrap items-center gap-x-2 text-xs text-[#6E5363]">
            <span class="font-semibold text-[#BE185D]">${escapeHtml(item.categoryLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(item.tools.slice(0, 3).join(' · '))}</span>
          </div>
          <h3 class="font-display text-xl font-semibold text-[#231720] tracking-tight">
            ${escapeHtml(item.role)}
          </h3>
          <p class="text-sm md:text-base text-[#523D49] leading-relaxed">
            ${escapeHtml(item.summary)}
          </p>
        </div>

        <div class="lg:col-span-2 flex lg:justify-end pt-1">
          <button
            type="button"
            data-exp-id="${escapeHtml(item.id)}"
            class="open-exp-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#231720] bg-white border border-[#EBC7D4] hover:border-[#BE185D] hover:text-[#BE185D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D]"
          >
            <span>View Details</span>
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  listEl.querySelectorAll('.open-exp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-exp-id');
      const item = EXPERIENCES.find((e) => e.id === id);
      if (item) openExperienceModal(item);
    });
  });
}

function renderFilterTabs() {
  const tabsEl = document.getElementById('experience-tabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = FILTER_TABS.map((tab) => {
    const isActive = activeFilter === tab.id;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        data-filter-id="${escapeHtml(tab.id)}"
        class="filter-tab-btn px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D] ${
          isActive
            ? 'bg-[#BE185D] text-white shadow-xs'
            : 'text-[#523D49] hover:text-[#231720]'
        }"
      >
        ${escapeHtml(tab.label)}
      </button>
    `;
  }).join('');

  tabsEl.querySelectorAll('.filter-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter-id') || 'all';
      renderFilterTabs();
      renderExperienceRows();
    });
  });
}

function openExperienceModal(item) {
  const root = document.getElementById('modal-root');
  if (!root) return;

  root.innerHTML = `
    <div id="active-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="experience-modal-title" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#231720]/45 backdrop-blur-xs">
      <div id="active-modal-card" class="w-full max-w-2xl bg-white border border-[#F2D5DF] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="px-6 py-5 border-b border-[#F2D5DF] flex items-start justify-between gap-4 bg-[#FFF8FA]">
          <div class="space-y-1">
            <p class="text-xs font-mono text-[#6E5363] tabular-nums">${escapeHtml(item.categoryLabel)} · ${escapeHtml(item.period)}</p>
            <h3 id="experience-modal-title" class="font-display text-xl md:text-2xl font-bold text-[#231720]">${escapeHtml(item.role)}</h3>
            <p class="text-sm font-semibold text-[#BE185D]">${escapeHtml(item.organization)}</p>
          </div>
          <button type="button" id="close-modal-btn" aria-label="Close experience details" class="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#6E5363] hover:text-[#231720] hover:bg-[#FFE4ED] transition-colors shrink-0 cursor-pointer">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <div class="p-6 overflow-y-auto space-y-6">
          <div class="flex items-start gap-2.5 text-xs text-[#523D49] bg-[#FFF5F8] border border-[#F2D5DF] rounded-lg p-3.5">
            <svg class="w-4 h-4 text-[#BE185D] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${escapeHtml(item.location)}</span>
          </div>

          <div class="space-y-3">
            <h4 class="text-xs font-semibold text-[#6E5363]">Key Responsibilities</h4>
            <ul class="space-y-2.5 text-sm text-[#3B2A35] leading-relaxed list-disc pl-5">
              ${item.highlights.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          </div>

          <div class="pt-4 border-t border-[#F2D5DF]">
            <h4 class="text-xs font-semibold text-[#6E5363] mb-2">Tools & Focus Areas</h4>
            <p class="text-sm text-[#231720] font-medium">${escapeHtml(item.tools.join(' · '))}</p>
          </div>
        </div>
      </div>
    </div>
  `;
  attachModalCloseHandlers();
}

function openQualificationModal(qual) {
  const root = document.getElementById('modal-root');
  if (!root) return;

  root.innerHTML = `
    <div id="active-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="qualification-modal-title" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#231720]/45 backdrop-blur-xs">
      <div id="active-modal-card" class="w-full max-w-lg bg-white border border-[#F2D5DF] rounded-2xl shadow-2xl overflow-hidden">
        <div class="px-6 py-5 border-b border-[#F2D5DF] flex items-start justify-between gap-4 bg-[#FFF8FA]">
          <div class="space-y-1">
            <p class="text-xs font-semibold text-[#BE185D]">${escapeHtml(qual.credentialType)}</p>
            <h3 id="qualification-modal-title" class="font-display text-xl font-bold text-[#231720]">${escapeHtml(qual.title)}</h3>
          </div>
          <button type="button" id="close-modal-btn" aria-label="Close qualification details" class="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#6E5363] hover:text-[#231720] hover:bg-[#FFE4ED] transition-colors shrink-0 cursor-pointer">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <div class="p-6 space-y-4">
          <div class="space-y-1">
            <p class="text-xs font-semibold text-[#6E5363]">Issuing Institution</p>
            <p class="text-sm font-semibold text-[#231720]">${escapeHtml(qual.issuer)}</p>
            <p class="text-xs text-[#6E5363]">${escapeHtml(qual.location)}</p>
          </div>
          <div class="pt-3 border-t border-[#F2D5DF]">
            <p class="text-sm text-[#3B2A35] leading-relaxed">${escapeHtml(qual.summary)}</p>
          </div>
        </div>
      </div>
    </div>
  `;
  attachModalCloseHandlers();
}

function openResumeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;

  root.innerHTML = `
    <div id="active-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="resume-modal-title" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#231720]/50 backdrop-blur-xs">
      <div id="active-modal-card" class="w-full max-w-4xl h-[88vh] bg-white border border-[#F2D5DF] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div class="px-6 py-4 border-b border-[#F2D5DF] flex items-center justify-between gap-4 bg-[#FFF8FA]">
          <div>
            <h3 id="resume-modal-title" class="font-display text-lg font-bold text-[#231720]">${escapeHtml(PROFILE.fullName)} — Resume PDF</h3>
            <p class="text-xs text-[#6E5363]">Original 2026 Updated Resume Document</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <a href="${escapeHtml(PROFILE.resumePdfPath)}" download="Frances_Lian_Cedillo_Resume_2026.pdf" class="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#BE185D] hover:bg-[#9D174D] rounded-lg transition-colors whitespace-nowrap shrink-0">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
              <span>Download PDF</span>
            </a>
            <button type="button" id="close-modal-btn" aria-label="Close resume preview" class="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#6E5363] hover:text-[#231720] hover:bg-[#FFE4ED] transition-colors shrink-0 cursor-pointer">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
        </div>
        <div class="flex-1 bg-[#FFF1F5]">
          <iframe src="${escapeHtml(PROFILE.resumePdfPath)}" title="Frances Lian Cedillo Resume PDF" class="w-full h-full border-0"></iframe>
        </div>
      </div>
    </div>
  `;
  attachModalCloseHandlers();
}

function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}

function attachModalCloseHandlers() {
  const backdrop = document.getElementById('active-modal-backdrop');
  const card = document.getElementById('active-modal-card');
  const closeBtn = document.getElementById('close-modal-btn');

  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (card) card.addEventListener('click', (e) => e.stopPropagation());
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
}

function buildAppMarkup() {
  return `
    <div class="min-h-screen bg-[#FFF1F5] text-[#231720] flex flex-col">
      <header class="sticky top-0 z-40 bg-[#FFF1F5]/90 backdrop-blur-xl border-b border-[#F2D5DF]">
        <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a href="#top" class="font-display text-lg font-bold tracking-tight text-[#231720] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BE185D] rounded">
            ${escapeHtml(PROFILE.fullName)}
          </a>

          <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-7 text-sm font-medium text-[#523D49]">
            <a href="#experience" class="hover:text-[#BE185D] underline-offset-4 hover:underline decoration-[#BE185D] transition-colors duration-150 whitespace-nowrap shrink-0 py-1">Experience</a>
            <a href="#qualifications" class="hover:text-[#BE185D] underline-offset-4 hover:underline decoration-[#BE185D] transition-colors duration-150 whitespace-nowrap shrink-0 py-1">Qualifications</a>
            <a href="#skills" class="hover:text-[#BE185D] underline-offset-4 hover:underline decoration-[#BE185D] transition-colors duration-150 whitespace-nowrap shrink-0 py-1">Skills</a>
            <a href="#education" class="hover:text-[#BE185D] underline-offset-4 hover:underline decoration-[#BE185D] transition-colors duration-150 whitespace-nowrap shrink-0 py-1">Education</a>
            <a href="#contact" class="hover:text-[#BE185D] underline-offset-4 hover:underline decoration-[#BE185D] transition-colors duration-150 whitespace-nowrap shrink-0 py-1">Contact</a>
          </nav>

          <div class="flex items-center gap-3 shrink-0">
            <button type="button" id="header-resume-btn" class="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#BE185D] hover:bg-[#9D174D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE185D]">
              Resume PDF
            </button>

            <button type="button" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" class="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#231720] hover:bg-[#FFE4ED] transition-colors cursor-pointer">
              <svg id="menu-icon-open" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
              <svg id="menu-icon-close" class="w-5 h-5 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
        </div>

        <div id="mobile-menu-drawer" class="hidden md:hidden border-t border-[#F2D5DF] bg-white px-6 py-4 space-y-2">
          <nav aria-label="Mobile navigation" class="flex flex-col space-y-1">
            <a href="#experience" class="mobile-nav-link py-2.5 text-sm font-medium text-[#523D49] hover:text-[#BE185D]">Experience</a>
            <a href="#qualifications" class="mobile-nav-link py-2.5 text-sm font-medium text-[#523D49] hover:text-[#BE185D]">Qualifications</a>
            <a href="#skills" class="mobile-nav-link py-2.5 text-sm font-medium text-[#523D49] hover:text-[#BE185D]">Skills</a>
            <a href="#education" class="mobile-nav-link py-2.5 text-sm font-medium text-[#523D49] hover:text-[#BE185D]">Education</a>
            <a href="#contact" class="mobile-nav-link py-2.5 text-sm font-medium text-[#523D49] hover:text-[#BE185D]">Contact</a>
          </nav>
          <div class="pt-2 border-t border-[#F2D5DF]">
            <button type="button" id="mobile-resume-btn" class="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#BE185D] hover:bg-[#9D174D] rounded-lg transition-colors cursor-pointer">
              View Resume PDF
            </button>
          </div>
        </div>
      </header>

      <main class="flex-1">
        <section id="top" class="pt-10 pb-16 md:pt-14 md:pb-20 border-b border-[#F2D5DF]">
          <div class="max-w-6xl mx-auto px-6">
            <div class="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_240px] gap-8 lg:gap-12 items-center">
              <div class="flex flex-col justify-between py-1">
                <div>
                  <p class="text-sm font-medium text-[#6E5363] mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span class="text-[#BE185D] font-semibold">${escapeHtml(PROFILE.title)}</span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(PROFILE.contact.cityShort)}</span>
                  </p>

                  <h1 class="font-display font-bold text-[#231720] tracking-tight leading-[1.06] mb-5" style="font-size: clamp(2.15rem, 4vw, 3.5rem); text-wrap: balance;">
                    Dependable IT operations, structured systems, and
                    <span class="font-serif italic font-normal text-[#9D174D]"> thoughtful visual design.</span>
                  </h1>

                  <p class="text-base md:text-lg text-[#523D49] leading-relaxed max-w-2xl mb-7">
                    ${escapeHtml(PROFILE.objective)}
                  </p>
                </div>

                <div class="flex flex-wrap items-center gap-4 pt-1">
                  <a href="#contact" class="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#BE185D] hover:bg-[#9D174D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    <span>Get in Touch</span>
                  </a>

                  <button type="button" id="hero-resume-btn" class="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#231720] bg-white border border-[#EBC7D4] hover:border-[#BE185D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer">
                    <svg class="w-4 h-4 text-[#BE185D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                    <span>Preview Resume</span>
                  </button>

                  <a href="#experience" class="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[#523D49] hover:text-[#BE185D] transition-colors whitespace-nowrap shrink-0">
                    <span>Explore Experience</span>
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7 7 10 10"/><path d="M17 7v10H7"/></svg>
                  </a>
                </div>
              </div>

              <div class="flex justify-start md:justify-end">
                <div class="w-full max-w-[240px] bg-white border border-[#F2D5DF] rounded-2xl p-3.5 flex flex-col justify-between shadow-xs">
                  <div class="relative aspect-square w-full overflow-hidden rounded-xl bg-[#FFE4ED]">
                    <img
                      id="hero-portrait-img"
                      src="${escapeHtml(PROFILE.portraitPath)}"
                      alt="${escapeHtml(PROFILE.fullName)} portrait"
                      referrerpolicy="no-referrer"
                      class="w-full h-full object-cover object-top"
                    />
                    <div id="hero-portrait-fallback" class="hidden w-full h-full flex-col items-center justify-center bg-[#BE185D] text-white p-6 text-center">
                      <span class="font-display text-3xl font-bold tracking-tight">FLC</span>
                      <span class="text-sm text-pink-100 mt-1">${escapeHtml(PROFILE.fullName)}</span>
                    </div>
                  </div>

                  <div class="pt-3 mt-3 border-t border-[#F7E1E9] flex items-center justify-between gap-2">
                    <div class="min-w-0">
                      <p class="font-display text-sm font-semibold text-[#231720] truncate">${escapeHtml(PROFILE.fullName)}</p>
                      <p class="text-xs text-[#6E5363] mt-0.5 truncate">BSIT · PUP Sta. Mesa</p>
                    </div>
                    <span class="text-xs font-mono text-[#6E5363] tabular-nums shrink-0">2026+</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-12 pt-10 border-t border-[#F2D5DF] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              ${PROFILE.proofMetrics
                .map(
                  (m) => `
                  <div class="bg-white/90 border border-[#F2D5DF] rounded-xl p-5 space-y-1.5">
                    <p class="font-display text-2xl font-bold text-[#231720] tracking-tight tabular-nums">${escapeHtml(m.value)}</p>
                    <p class="text-sm font-semibold text-[#BE185D]">${escapeHtml(m.label)}</p>
                    <p class="text-xs text-[#6E5363] leading-relaxed">${escapeHtml(m.context)}</p>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </section>

        <section id="experience" class="py-16 md:py-24 border-b border-[#F2D5DF]">
          <div class="max-w-6xl mx-auto px-6">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div class="max-w-2xl">
                <p class="text-xs font-semibold text-[#BE185D] mb-2">Career & Training History</p>
                <h2 class="font-display text-3xl md:text-4xl font-bold text-[#231720] tracking-tight" style="text-wrap: balance;">
                  Hands-on IT operations, OJT training, and customer-first discipline.
                </h2>
              </div>
              <div id="experience-tabs" role="tablist" aria-label="Filter experience by category" class="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#F2D5DF] rounded-lg self-start md:self-auto"></div>
            </div>

            <div id="experience-list" class="border-t border-[#F2D5DF]"></div>
          </div>
        </section>

        <section class="py-16 md:py-24 border-b border-[#F2D5DF]">
          <div class="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div id="qualifications" class="lg:col-span-6 bg-white/95 border border-[#F2D5DF] rounded-2xl p-6 md:p-8 space-y-6">
              <div>
                <p class="text-xs font-semibold text-[#BE185D] mb-2">Honors & Certifications</p>
                <h2 class="font-display text-2xl md:text-3xl font-bold text-[#231720] tracking-tight">Qualifications & Achievements</h2>
              </div>

              <div id="qualifications-list" class="border-t border-[#F2D5DF]">
                ${QUALIFICATIONS.map(
                  (qual) => `
                  <button
                    type="button"
                    data-qual-id="${escapeHtml(qual.id)}"
                    class="open-qual-btn w-full text-left border-b border-[#F2D5DF] py-5 flex items-start justify-between gap-4 group hover:bg-[#FFF5F8] px-3 -mx-3 rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    <div class="space-y-1.5">
                      <p class="text-xs font-medium text-[#6E5363]">
                        <span class="font-semibold text-[#BE185D]">${escapeHtml(qual.credentialType)}</span>
                        <span aria-hidden="true"> · </span>
                        <span>${escapeHtml(qual.issuer)}</span>
                      </p>
                      <h3 class="font-display text-lg font-semibold text-[#231720] group-hover:text-[#BE185D] transition-colors">
                        ${escapeHtml(qual.title)}
                      </h3>
                      <p class="text-sm text-[#523D49] leading-relaxed">${escapeHtml(qual.summary)}</p>
                    </div>
                    <svg class="w-4 h-4 text-[#9E7C8E] group-hover:text-[#BE185D] shrink-0 mt-1 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                  </button>
                `
                ).join('')}
              </div>
            </div>

            <div id="education" class="lg:col-span-6 bg-white/95 border border-[#F2D5DF] rounded-2xl p-6 md:p-8 space-y-6">
              <div>
                <p class="text-xs font-semibold text-[#BE185D] mb-2">Academic Timeline</p>
                <h2 class="font-display text-2xl md:text-3xl font-bold text-[#231720] tracking-tight">Education</h2>
              </div>

              <div class="border-t border-[#F2D5DF]">
                ${EDUCATION.map(
                  (edu) => `
                  <div class="border-b border-[#F2D5DF] py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                    <div class="sm:col-span-4">
                      <p class="text-xs font-mono text-[#6E5363] tabular-nums">${escapeHtml(edu.period)}</p>
                      <p class="text-xs text-[#6E5363] mt-1">${escapeHtml(edu.level)}</p>
                    </div>
                    <div class="sm:col-span-8 space-y-1">
                      <div class="flex flex-wrap items-baseline gap-x-2">
                        <h3 class="font-display text-base font-semibold text-[#231720]">${escapeHtml(edu.degree)}</h3>
                        ${edu.status ? `<span class="text-xs font-semibold text-[#BE185D]">· ${escapeHtml(edu.status)}</span>` : ''}
                      </div>
                      <p class="text-sm font-medium text-[#3B2A35]">${escapeHtml(edu.institution)}</p>
                      <p class="text-xs text-[#6E5363] leading-relaxed">${escapeHtml(edu.location)}</p>
                    </div>
                  </div>
                `
                ).join('')}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" class="py-16 md:py-24 border-b border-[#F2D5DF]">
          <div class="max-w-6xl mx-auto px-6">
            <div class="max-w-2xl mb-12">
              <p class="text-xs font-semibold text-[#BE185D] mb-2">Capabilities & Toolkit</p>
              <h2 class="font-display text-3xl md:text-4xl font-bold text-[#231720] tracking-tight" style="text-wrap: balance;">
                Technical foundations paired with creative execution.
              </h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              ${SKILL_GROUPS.map(
                (group, idx) => `
                <div class="bg-white/95 border border-[#F2D5DF] rounded-2xl p-6 md:p-7 flex flex-col justify-between">
                  <div>
                    <div class="pb-5 mb-5 border-b border-[#F7E1E9]">
                      <p class="text-xs font-mono text-[#9E7C8E] tabular-nums mb-2">${String(idx + 1).padStart(2, '0')}</p>
                      <h3 class="font-display text-xl font-bold text-[#231720] tracking-tight">${escapeHtml(group.title)}</h3>
                      <p class="text-xs text-[#6E5363] mt-1">${escapeHtml(group.subtitle)}</p>
                    </div>
                    <ul class="space-y-4">
                      ${group.items
                        .map(
                          (skill) => `
                        <li class="space-y-1">
                          <p class="text-sm font-semibold text-[#231720]">${escapeHtml(skill.name)}</p>
                          ${skill.detail ? `<p class="text-xs text-[#523D49] leading-relaxed">${escapeHtml(skill.detail)}</p>` : ''}
                        </li>
                      `
                        )
                        .join('')}
                    </ul>
                  </div>
                </div>
              `
              ).join('')}
            </div>
          </div>
        </section>

        <section id="contact" class="py-16 md:py-24 border-b border-[#F2D5DF]">
          <div class="max-w-6xl mx-auto px-6 space-y-16">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div class="lg:col-span-5 space-y-6">
                <div>
                  <p class="text-xs font-semibold text-[#BE185D] mb-2">Contact & Availability</p>
                  <h2 class="font-display text-3xl md:text-4xl font-bold text-[#231720] tracking-tight" style="text-wrap: balance;">
                    Open to IT opportunities and collaborations.
                  </h2>
                  <p class="text-sm md:text-base text-[#523D49] leading-relaxed mt-3">
                    Reach out directly via email or phone for entry-level IT support, systems operations, or visual design opportunities in Metro Manila.
                  </p>
                </div>

                <div class="border-t border-[#F2D5DF] pt-6 space-y-5">
                  <div class="flex items-start gap-3">
                    <svg class="w-4 h-4 text-[#BE185D] mt-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    <div class="min-w-0 flex-1">
                      <p class="text-xs text-[#6E5363]">Email</p>
                      <div class="flex items-center gap-2 mt-0.5 flex-wrap">
                        <a href="mailto:${escapeHtml(PROFILE.contact.email)}" class="text-sm font-semibold text-[#231720] hover:text-[#BE185D] transition-colors">
                          ${escapeHtml(PROFILE.contact.email)}
                        </a>
                        <button type="button" data-copy="${escapeHtml(PROFILE.contact.email)}" class="copy-btn inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-[#523D49] hover:text-[#BE185D] bg-white border border-[#F2D5DF] rounded transition-colors cursor-pointer">
                          Copy
                        </button>
                      </div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-4 h-4 text-[#BE185D] mt-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <div class="space-y-1.5">
                      <p class="text-xs text-[#6E5363]">Mobile Numbers</p>
                      <div class="flex flex-col gap-1.5">
                        ${PROFILE.contact.phones
                          .map(
                            (phone) => `
                          <div class="flex items-center gap-2">
                            <a href="tel:${escapeHtml(phone.replace(/-/g, ''))}" class="text-sm font-mono font-medium text-[#231720] hover:text-[#BE185D] tabular-nums transition-colors">
                              ${escapeHtml(phone)}
                            </a>
                            <button type="button" data-copy="${escapeHtml(phone)}" class="copy-btn inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-[#523D49] hover:text-[#BE185D] bg-white border border-[#F2D5DF] rounded transition-colors cursor-pointer">
                              Copy
                            </button>
                          </div>
                        `
                          )
                          .join('')}
                      </div>
                    </div>
                  </div>

                  <div class="flex items-start gap-3">
                    <svg class="w-4 h-4 text-[#BE185D] mt-1 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    <div>
                      <p class="text-xs text-[#6E5363]">Address</p>
                      <p class="text-sm text-[#3B2A35] leading-relaxed mt-0.5">${escapeHtml(PROFILE.contact.address)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="lg:col-span-7 bg-white/95 border border-[#F2D5DF] rounded-2xl p-6 md:p-8">
                <h3 class="font-display text-xl font-bold text-[#231720] mb-1">Send a Direct Message</h3>
                <p class="text-xs text-[#6E5363] mb-6">
                  Composes a message directly to ${escapeHtml(PROFILE.contact.email)}.
                </p>

                <form id="contact-form" class="space-y-4">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label for="contact-name" class="block text-xs font-semibold text-[#3B2A35] mb-1.5">Your Name</label>
                      <input id="contact-name" type="text" required placeholder="Alex Santos" class="w-full px-3.5 py-2.5 text-sm text-[#231720] bg-[#FFF8FA] border border-[#EBC7D4] rounded-lg focus:outline-none focus:border-[#BE185D] focus:ring-2 focus:ring-[#BE185D]/15" />
                    </div>
                    <div>
                      <label for="contact-email" class="block text-xs font-semibold text-[#3B2A35] mb-1.5">Your Email</label>
                      <input id="contact-email" type="email" required placeholder="alex@company.com" class="w-full px-3.5 py-2.5 text-sm text-[#231720] bg-[#FFF8FA] border border-[#EBC7D4] rounded-lg focus:outline-none focus:border-[#BE185D] focus:ring-2 focus:ring-[#BE185D]/15" />
                    </div>
                  </div>

                  <div>
                    <label for="contact-subject" class="block text-xs font-semibold text-[#3B2A35] mb-1.5">Subject</label>
                    <input id="contact-subject" type="text" required placeholder="IT Support / Junior IT Opportunity" class="w-full px-3.5 py-2.5 text-sm text-[#231720] bg-[#FFF8FA] border border-[#EBC7D4] rounded-lg focus:outline-none focus:border-[#BE185D] focus:ring-2 focus:ring-[#BE185D]/15" />
                  </div>

                  <div>
                    <label for="contact-message" class="block text-xs font-semibold text-[#3B2A35] mb-1.5">Message</label>
                    <textarea id="contact-message" rows="4" required placeholder="Share details about the role, team, or interview schedule..." class="w-full px-3.5 py-2.5 text-sm text-[#231720] bg-[#FFF8FA] border border-[#EBC7D4] rounded-lg focus:outline-none focus:border-[#BE185D] focus:ring-2 focus:ring-[#BE185D]/15 resize-y"></textarea>
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button type="submit" id="contact-submit-btn" class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#BE185D] hover:bg-[#9D174D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer">
                      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                      <span>Send Message</span>
                    </button>
                    <p id="contact-form-status" class="text-xs font-medium text-[#BE185D]" role="status"></p>
                  </div>
                </form>
              </div>
            </div>

            <div class="pt-12 border-t border-[#F2D5DF]">
              <div class="mb-8">
                <p class="text-xs font-semibold text-[#BE185D] mb-1">Character References</p>
                <h3 class="font-display text-2xl font-bold text-[#231720] tracking-tight">Professional References</h3>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${REFERENCES.map(
                  (ref) => `
                  <div class="border border-[#F2D5DF] rounded-xl p-5 bg-white/95 space-y-2">
                    <h4 class="font-display text-base font-semibold text-[#231720]">${escapeHtml(ref.name)}</h4>
                    <p class="text-xs text-[#523D49] leading-relaxed">${escapeHtml(ref.role)}</p>
                    ${
                      ref.phone
                        ? `<div class="pt-1 flex items-center gap-2">
                            <span class="text-xs font-mono text-[#231720] tabular-nums">${escapeHtml(ref.phone)}</span>
                            <button type="button" data-copy="${escapeHtml(ref.phone)}" class="copy-btn text-xs font-semibold text-[#BE185D] hover:underline cursor-pointer">Copy</button>
                          </div>`
                        : `<p class="pt-1 text-xs text-[#6E5363]">Available upon request</p>`
                    }
                  </div>
                `
                ).join('')}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="py-10 bg-[#FFF1F5]">
        <div class="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E5363]">
          <p>© 2026 ${escapeHtml(PROFILE.fullName)} · Quezon City, Philippines</p>
          <div class="flex flex-wrap items-center gap-6">
            <a href="#experience" class="hover:text-[#BE185D] transition-colors">Experience</a>
            <a href="#qualifications" class="hover:text-[#BE185D] transition-colors">Qualifications</a>
            <a href="#skills" class="hover:text-[#BE185D] transition-colors">Skills</a>
            <a href="#contact" class="hover:text-[#BE185D] transition-colors">Contact</a>
            <button type="button" id="footer-resume-btn" class="text-[#231720] font-semibold hover:text-[#BE185D] transition-colors cursor-pointer">
              Resume PDF
            </button>
          </div>
        </div>
      </footer>
    </div>
    <div id="modal-root"></div>
  `;
}

function initPortfolio() {
  const appEl = document.getElementById('app');
  if (!appEl) return;

  appEl.innerHTML = buildAppMarkup();
  renderFilterTabs();
  renderExperienceRows();

  const portraitImg = document.getElementById('hero-portrait-img');
  const portraitFallback = document.getElementById('hero-portrait-fallback');
  if (portraitImg && portraitFallback) {
    portraitImg.addEventListener('error', () => {
      portraitImg.classList.add('hidden');
      portraitFallback.classList.remove('hidden');
      portraitFallback.classList.add('flex');
    });
  }

  document.getElementById('header-resume-btn')?.addEventListener('click', openResumeModal);
  document.getElementById('hero-resume-btn')?.addEventListener('click', openResumeModal);
  document.getElementById('footer-resume-btn')?.addEventListener('click', openResumeModal);
  document.getElementById('mobile-resume-btn')?.addEventListener('click', () => {
    toggleMobileMenu(false);
    openResumeModal();
  });

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  mobileToggle?.addEventListener('click', () => toggleMobileMenu(!mobileMenuOpen));
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  document.querySelectorAll('.open-qual-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-qual-id');
      const qual = QUALIFICATIONS.find((q) => q.id === id);
      if (qual) openQualificationModal(qual);
    });
  });

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        window.setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      } catch {
        // Ignore clipboard denial
      }
    });
  });

  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const subjectEl = document.getElementById('contact-subject');
    const messageEl = document.getElementById('contact-message');
    const statusEl = document.getElementById('contact-form-status');

    const payload = {
      name: nameEl && 'value' in nameEl ? String(nameEl.value).trim() : '',
      email: emailEl && 'value' in emailEl ? String(emailEl.value).trim() : '',
      subject: subjectEl && 'value' in subjectEl ? String(subjectEl.value).trim() : '',
      message: messageEl && 'value' in messageEl ? String(messageEl.value).trim() : '',
    };

    const gScript = /** @type {any} */ (window).google;
    if (gScript && gScript.script && gScript.script.run) {
      if (statusEl) statusEl.textContent = 'Sending message...';
      gScript.script.run
        .withSuccessHandler(() => {
          if (statusEl) statusEl.textContent = 'Message sent directly to Frances.';
          /** @type {HTMLFormElement} */ (form).reset();
        })
        .withFailureHandler(() => {
          if (statusEl) statusEl.textContent = 'Could not send via Apps Script; opening email app instead.';
          launchMailto(payload);
        })
        .submitContactInquiry(payload);
    } else {
      launchMailto(payload);
      if (statusEl) statusEl.textContent = 'Email draft opened in your default mail client.';
      window.setTimeout(() => {
        if (statusEl) statusEl.textContent = '';
      }, 4000);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function launchMailto(payload) {
  const cleanSubject = payload.subject || `Portfolio Inquiry from ${payload.name}`;
  const bodyLines = [
    `Name: ${payload.name}`,
    `Reply Email: ${payload.email}`,
    '',
    payload.message,
  ].join('\n');

  const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    cleanSubject
  )}&body=${encodeURIComponent(bodyLines)}`;

  const link = document.createElement('a');
  link.href = mailtoUrl;
  link.click();
}

function toggleMobileMenu(nextState) {
  mobileMenuOpen = nextState;
  const drawer = document.getElementById('mobile-menu-drawer');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');
  const toggleBtn = document.getElementById('mobile-menu-toggle');

  if (drawer) drawer.classList.toggle('hidden', !mobileMenuOpen);
  if (openIcon) openIcon.classList.toggle('hidden', mobileMenuOpen);
  if (closeIcon) closeIcon.classList.toggle('hidden', !mobileMenuOpen);
  if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(mobileMenuOpen));
}

initPortfolio();
