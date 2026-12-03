/* LUMIO — Semestral concept prototype. Demo only. No server, tracking or persistent storage. */
'use strict';

// ============================================================================
// 01. STAN APLIKACJI
// ============================================================================

const state = {
    lang: 'pl',
    route: 'home',
    mobile: false,
    modal: null,
    accepted: false,
    reporting: false,
    reportStep: 1,
    anon: true,
    report: {
        identityRole: '',
        name: '',
        department: '',
        album: '',
        email: '',
        phone: '',
        category: '',
        description: '',
        reporterRole: '',
        persons: '',
        witnesses: '',
        place: '',
        location: '',
        date: '',
        time: '',
        approximate: '',
        frequency: '',
        period: '',
        expectation: ''
    },
    files: [],
    completedCase: null,
    cases: new Map(),
    statusCase: null,
    statusError: '',
    eduFilter: 'all',
    eduQuery: '',
    faqOpen: new Set(),
    adminFilter: 'all',
    adminCases: [
        {
            id: 'LM-DEMO-001',
            category: 'Dyskryminacja',
            status: 2,
            recused: false,
            owner: 'Zespół demonstracyjny'
        },
        {
            id: 'LM-DEMO-002',
            category: 'Nadużycie uprawnień',
            status: 4,
            recused: true,
            owner: 'Niezależna komisja'
        },
        {
            id: 'LM-DEMO-003',
            category: 'Zachowanie nieetyczne',
            status: 6,
            recused: false,
            owner: 'Zespół demonstracyjny'
        }
    ],
    message: ''
};

// ============================================================================
// 02. FUNKCJE POMOCNICZE I IKONY
// ============================================================================

const L = (pl, en) => state.lang === 'pl' ? pl : en;

const escapeHTML = (s = '') => String(s ?? '').replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[m]));

const $ = s => document.querySelector(s);

function icon(name, size = 20) {
    const paths = {
        arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
        left: '<path d="M19 12H5m5 5-5-5 5-5"/>',
        shield: '<path d="M12 21s7-3.5 7-9V5.5L12 3 5 5.5V12c0 5.5 7 9 7 9Z"/><path d="m9.5 12 1.8 1.8 3.2-3.3"/>',
        heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.5 4.5 0 0 1 12 7.2 4.5 4.5 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/>',
        book: '<path d="M5 18.5V5.5A1.5 1.5 0 0 1 6.5 4H19v16H6.5A1.5 1.5 0 0 1 5 18.5Zm0 0A1.5 1.5 0 0 1 6.5 17H19"/>',
        file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/>',
        chat: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l.9-4.4A8 8 0 1 1 20 12Z"/>',
        cap: '<path d="m3 9.5 9-4.5 9 4.5-9 4.5-9-4.5Z"/><path d="M7 11.5V16c3 2 7 2 10 0v-4.5"/>',
        users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 19v-.5A4.5 4.5 0 0 1 7.5 14h3a4.5 4.5 0 0 1 4.5 4.5v.5M16 4.6a3.5 3.5 0 0 1 0 6.8M21 19v-.5a4.5 4.5 0 0 0-3-4.2"/>',
        briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/>',
        check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
        phone: '<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/>',
        lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/>',
        send: '<path d="M21 3 3 10.5l7.5 3 3 7.5L21 3Z"/><path d="m10.5 13.5 4-4"/>',
        spark: '<path d="m12 4 1.8 6.2L20 12l-6.2 1.8L12 20l-1.8-6.2L4 12l6.2-1.8L12 4Z"/>',
        scale: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-2.5 6h5L5 7Zm14 0-2.5 6h5L19 7Z"/>',
        calendar: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M16 3v4M8 3v4M4 10h16"/>',
        external: '<path d="M14 4h6v6m0-6L10 14"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>',
        menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
        x: '<path d="M17 7 7 17M7 7l10 10"/>',
        chevron: '<path d="m7 10 5 5 5-5"/>',
        info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
        copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
        mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
        search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
        alert: '<path d="M12 4 2.8 19.5h18.4L12 4Z"/><path d="M12 10v4m0 3h.01"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
        edit: '<path d="m4 20 1-4L16 5a2.1 2.1 0 0 1 3 3L8 19l-4 1Z"/>',
        plus: '<path d="M12 6v12M6 12h12"/>'
    };
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.spark}</svg>`
}

// ============================================================================
// 03. LOGO, NAWIGACJA I STOPKA
// ============================================================================

function brand() {
    return (
        `<a class="brand" href="#/home" aria-label="Lumio — ${L('strona główna', 'home')}">` +
        `<span class="brand-icon">` +
        `<svg viewBox="1 7 54 55" aria-hidden="true"><defs><radialGradient id="lmGlow" cx=".5" cy=".5" r=".5"><stop stop-color="#ffe2c2" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9d4" stop-opacity="0"/></radialGradient><linearGradient id="lmArc" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#f5b07a"/><stop offset=".5" stop-color="#fac38f"/><stop offset="1" stop-color="#f3a970"/></linearGradient><linearGradient id="lmBulb" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffc590"/><stop offset=".6" stop-color="#f7a066"/><stop offset="1" stop-color="#f08f64" stop-opacity=".6"/></linearGradient><linearGradient id="lmLeafL" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#e3a6db"/><stop offset=".45" stop-color="#9b82e3"/><stop offset="1" stop-color="#4e55c9"/></linearGradient><linearGradient id="lmLeafR" x1="1" y1="0" x2=".15" y2="1"><stop stop-color="#5f68dd"/><stop offset=".5" stop-color="#8d84e8"/><stop offset="1" stop-color="#c9a2e2"/></linearGradient></defs><circle cx="28" cy="31" r="16" fill="url(#lmGlow)"/><path d="M9.4 29.5A18.8 18.8 0 1 1 46.6 29.5" fill="none" stroke="url(#lmArc)" stroke-width="1.7" stroke-linecap="round"/><path d="M28 18v6.4M21 23.6l3 3.9M35 23.6l-3 3.9" stroke="#f5b07a" stroke-width="1.7" stroke-linecap="round"/><path d="M28 47.5c-1.2-5.4-5.5-7-5.5-12.6a5.5 5.5 0 0 1 11 0c0 5.6-4.3 7.2-5.5 12.6Z" fill="url(#lmBulb)"/><path d="M3.7 29.4C5.1 44.3 12.8 54.4 26.8 59.5 24.6 45.2 16.9 35.1 3.7 29.4Z" fill="url(#lmLeafL)"/><path d="M52.3 29.4C50.9 44.3 43.2 54.4 29.2 59.5 31.4 45.2 39.1 35.1 52.3 29.4Z" fill="url(#lmLeafR)"/></svg>` +
        `</span>` +
        `<span aria-hidden="true">` +
        `<span class="brand-name">Lum<span class="brand-i">ı</span>o</span>` +
        `<span class="brand-tag">YOUR VOICE BRINGS CHANGE</span>` +
        `</span>` +
        `</a>`
    )
}

const navItems = [
    ['home', 'Strona główna', 'Home'],
    ['report', 'Zgłoś incydent', 'Report an incident'],
    ['support', 'Wsparcie psychologiczne', 'Support'],
    ['education', 'Edukacja i szkolenia', 'Learning hub'],
    ['rules', 'Regulamin', 'Policies'],
    ['about', 'O nas', 'About']
];

function navButton(item) {
    return `<a href="#/${item[0]}" class="nav-item ${state.route === item[0] ? 'active' : ''}" ${state.route === item[0] ? 'aria-current="page"' : ''}>${L(item[1], item[2])}</a>`
}

function renderHeader() {
    $('#site-header').innerHTML = (
        `<header class="site-head">` +
        `<div class="container head-inner">` +
        `${brand()}` +
        `<nav class="head-nav" aria-label="${L('Nawigacja główna', 'Main navigation')}">${navItems.map(navButton).join('')}</nav>` +
        `<div class="head-right">` +
        `<button class="select-lang" data-action="toggle-lang" title="${L('Zmień język', 'Change language')}">${state.lang.toUpperCase()} ${icon('chevron', 13)}</button>` +
        `<a href="#/status" class="quick-exit">${L('Sprawdź status zgłoszenia', 'Check report status')} ${icon('arrow', 14)}</a>` +
        `<button class="mobile-toggle" data-action="mobile" aria-label="${L('Otwórz menu', 'Open menu')}" aria-expanded="${state.mobile}">${icon(state.mobile ? 'x' : 'menu', 21)}</button>` +
        `</div>` +
        `</div>` +
        `${state.mobile ? (
            `<nav class="container mobile-menu" aria-label="${L('Menu mobilne', 'Mobile navigation')}">` +
            `${navItems.map(navButton).join('')}` +
            `<a href="#/status" class="nav-item ${state.route === 'status' ? 'active' : ''}">${L('Sprawdź status zgłoszenia', 'Check report status')}</a>` +
            `</nav>`
        ) : ''}` +
        `</header>`
    )
}

function renderFooter() {
    $('#site-footer').innerHTML = (
        `<footer class="footer">` +
        `<div class="container">` +
        `<div class="footer-grid">` +
        `<div>` +
        `${brand()}` +
        `<p>${L(
            'Projekt akademicki wspierający kulturę bezpieczeństwa, godności i odpowiedzialności.',
            'An academic project supporting a culture of safety, dignity and responsibility.'
        )}</p>` +
        `<span class="pill">${L('Prototyp semestralny · bez prawdziwych zgłoszeń', 'Semester prototype · no real reports')}</span>` +
        `</div>` +
        `<div>` +
        `<h4>${L('Mapa strony', 'Site map')}</h4>` +
        `${[
            ['home', 'Strona główna', 'Home'],
            ['report', 'Zgłoś incydent', 'Report incident'],
            ['status', 'Sprawdź status', 'Check status'],
            ['support', 'Wsparcie psychologiczne', 'Psychological support'],
            ['education', 'Edukacja i szkolenia', 'Learning hub'],
            ['about', 'O nas', 'About'],
            ['contact', 'Kontakt', 'Contact']
        ].map(x => `<a href="#/${x[0]}">${L(x[1], x[2])}</a>`).join('')}` +
        `</div>` +
        `<div>` +
        `<h4>${L('Dokumenty', 'Documents')}</h4>` +
        `${[
            ['rules', 'Regulamin platformy', 'Platform rules'],
            ['rules', 'Kodeks etyczny', 'Code of ethics'],
            ['rules', 'Polityka prywatności', 'Privacy notice'],
            ['rules', 'Zasady ochrony danych', 'Data protection'],
            ['rules', 'Deklaracja dostępności', 'Accessibility statement']
        ].map(x => `<a href="#/${x[0]}">${L(x[1], x[2])}</a>`).join('')}` +
        `</div>` +
        `<div>` +
        `<h4>${L('Projekt i kontakt', 'Project and contact')}</h4>` +
        `<p>${L(
            'Pilotaż koncepcyjny: Uniwersytet WSB Merito w Warszawie. Nie oznacza oficjalnego partnerstwa ani wdrożenia.',
            'Proposed pilot: WSB Merito University in Warsaw. No official partnership or live implementation is implied.'
        )}</p>` +
        `<a href="#/contact">${L('Formularz kontaktowy', 'Contact form')}</a>` +
        `<a href="#/suggest">${L('Zaproponuj zmianę', 'Suggest an improvement')}</a>` +
        `<a href="#/positive">${L('Podziel się pozytywną opinią', 'Share positive feedback')}</a>` +
        `<a href="#/admin">${L('Panel demonstracyjny', 'Demo administration')}</a>` +
        `</div>` +
        `</div>` +
        `<div class="footer-bottom">` +
        `<span>© 2026 Lumio — Your voice brings change.</span>` +
        `<span>${L(
            'Projekt studencki, wersja demonstracyjna · Nie przekazuj prawdziwych danych wrażliwych.',
            'Student project, demonstration version · Do not enter real sensitive data.'
        )}</span>` +
        `</div>` +
        `</div>` +
        `</footer>`
    )
}

// ============================================================================
// 04. WSPÓLNE ELEMENTY INTERFEJSU
// ============================================================================

const heroButton = (route, label, ico = 'arrow', kind = 'primary', extra = '') => `<a href="#/${route}" class="btn btn-${kind} ${extra}">${icon(ico, 18)} ${label} ${kind === 'primary' ? icon('arrow', 18) : ''}</a>`;

function pageHero(kicker, title, desc, extra = '') {
    return (
        `<section class="page-hero">` +
        `<div class="container">` +
        `<div class="eyebrow">${kicker}</div>` +
        `<h1>${title}</h1>` +
        `<p>${desc}</p>` +
        `${extra}` +
        `<div class="decor-orbit" aria-hidden="true"></div>` +
        `</div>` +
        `</section>`
    )
}

// ============================================================================
// 05. STRONA GŁÓWNA
// ============================================================================

function home() {
    const features = [
        ['report', 'glass-shield', 'Zgłoś incydent', 'Report an incident', 'Anonimowo lub z kontaktem', 'Anonymously or with contact'],
        ['support', 'glass-heart', 'Wsparcie psychologiczne', 'Psychological support', 'Otrzymaj natychmiastową pomoc', 'Get immediate help'],
        ['education', 'glass-books', 'Szkolenia i wiedza', 'Education and learning', 'Wiedz, jak reagować i chronić siebie', 'Learn to respond and protect yourself']
    ];
    const steps = [
        ['01', 'glass-books', 'Opisz zdarzenie', 'Describe the event', 'Opowiedz własnymi słowami, co się wydarzyło.', 'Explain what happened in your own words.'],
        ['02', 'glass-shield', 'Wyślij zgłoszenie', 'Submit a report', 'Zdecyduj, czy chcesz podać swoje dane.', 'Choose whether to include your contact details.'],
        ['03', 'glass-ethics', 'Weryfikacja', 'Review', 'Upoważnione osoby oceniają zgłoszenie według procedur.', 'Authorized reviewers assess the report under clear procedures.'],
        ['04', 'glass-heart', 'Informacja zwrotna', 'Follow-up', 'Sprawdzaj postępy za pomocą numeru i kodu.', 'Check updates using a case number and access code.']
    ];
    return (
        `<div class="page">` +
        `<section class="hero-section">` +
        `<div class="container hero-wrap">` +
        `<div class="hero-text">` +
        `<div class="hero-eyebrow">${icon('shield', 15)} ${L('Bezpieczna przestrzeń akademicka', 'A safer academic community')}</div>` +
        `<h1>${L(
            'Nie jesteś sam.<br><span class="gradient-text">Twój głos ma znaczenie.</span>',
            'You are not alone.<br><span class="gradient-text">Your voice matters.</span>'
        )}</h1>` +
        `<p>${L(
            'Lumio to przestrzeń dla społeczności akademickiej, w której możesz zgłosić niepokojące zachowania, uzyskać wsparcie i współtworzyć środowisko oparte na szacunku.',
            'Lumio is a space for the academic community to report concerning behavior, find support and foster a culture of respect.'
        )}</p>` +
        `<div class="hero-buttons">` +
        `${heroButton('report', L('Zgłoś incydent', 'Report an incident'), 'shield', 'primary', 'btn-lg')}${heroButton('support', L('Wsparcie psychologiczne', 'Psychological support'), 'heart', 'outline')}` +
        `</div>` +
        `</div>` +
        `<div class="hero-art">` +
        `<img src="assets/lumio-hero.webp" alt="${L(
            'Przestrzenne, opalizujące logo Lumio — żarówka w szklanej kuli',
            'Iridescent 3D Lumio symbol — a lightbulb in a glass orb'
        )}" fetchpriority="high" />` +
        `</div>` +
        `</div>` +
        `</section>` +
        `<div class="container feature-ribbon">${features.map(f => (
            `<a class="feature-card" href="#/${f[0]}">` +
            `<img src="assets/${f[1]}.webp" alt="" loading="lazy"/>` +
            `<div>` +
            `<h3>${L(f[2], f[3])}</h3>` +
            `<p>${L(f[4], f[5])}</p>` +
            `</div>` +
            `<div class="feature-arrow">${icon('arrow', 18)}</div>` +
            `</a>`
        )).join('')}</div>` +
        `
` +
        `<section class="section">` +
        `<div class="container">` +
        `<div class="section-head right">` +
        `<div class="eyebrow">${L('Jak to działa?', 'How it works')}</div>` +
        `<h2>${L(
            'Od zgłoszenia <span class="gradient-text">do zmiany.</span>',
            'From reporting <span class="gradient-text">to change.</span>'
        )}</h2>` +
        `<p class="lead">${L(
            'Prosty proces, który pozwala zachować kontrolę nad zgłoszeniem.',
            'A clear process that helps you stay informed and in control.'
        )}</p>` +
        `</div>` +
        `<div class="steps">${steps.map(s => (
            `<article class="step">` +
            `<div class="step-badge">${s[0]}</div>` +
            `<div class="step-picture">` +
            `<img src="assets/${s[1]}.webp" alt="" loading="lazy"/>` +
            `</div>` +
            `<h3>${L(s[2], s[3])}</h3>` +
            `<p>${L(s[4], s[5])}</p>` +
            `</article>`
        )).join('')}</div>` +
        `<div class="center top48"><a href="#/report" class="btn btn-primary btn-lg">${L('Rozpocznij zgłoszenie', 'Start reporting')} ${icon('arrow', 18)}</a></div>` +
        `</div>` +
        `</section>` +
        `
` +
        `<section class="section about-band">` +
        `<div class="container about-grid">` +
        `<div class="about-picture">` +
        `<img src="assets/campus-concept.webp" alt="${L(
            'Budynek Tulipan House WSB Merito wieczorem',
            'Tulipan House, WSB Merito building, in the evening'
        )}" loading="lazy"/>` +
        `</div>` +
        `<div>` +
        `<div class="eyebrow">${L('O nas', 'About Lumio')}</div>` +
        `<h2>${L(
            'Razem tworzymy <span class="gradient-text">bezpieczniejszą uczelnię.</span>',
            'Together we build <span class="gradient-text">a safer university.</span>'
        )}</h2>` +
        `<p class="lead">${L(
            'Każdy członek społeczności akademickiej ma prawo do sprawiedliwego traktowania. Lumio powstało, aby ułatwiać reagowanie na nieprawidłowości i budować kulturę odpowiedzialności.',
            'Everyone in the academic community deserves fair treatment. Lumio aims to make it easier to address misconduct and strengthen accountability.'
        )}</p>` +
        `<div class="audience-list">` +
        `<div class="audience">${icon('users', 25)}${L('Dla studentów', 'For students')}</div>` +
        `<div class="audience">${icon('cap', 25)}${L('Dla wykładowców', 'For faculty')}</div>` +
        `<div class="audience">${icon('briefcase', 25)}${L('Dla pracowników', 'For staff')}</div>` +
        `</div>` +
        `${heroButton('about', L('Poznaj Lumio', 'Discover Lumio'), 'arrow', 'outline', 'btn-lg')}` +
        `</div>` +
        `</div>` +
        `</section>` +
        `
` +
        `<section class="section hotline-band">` +
        `<div class="container hotline-grid">` +
        `<div>` +
        `<div class="eyebrow">${L('Wsparcie dostępne poza uczelnią', 'External support')}</div>` +
        `<h2>${L(
            'Potrzebujesz <span class="gradient-text">porozmawiać?</span>',
            'Need someone <span class="gradient-text">to talk to?</span>'
        )}</h2>` +
        `<p class="lead">${L(
            'Nie musisz radzić sobie z trudną sytuacją samodzielnie. Numery poniżej prowadzą do niezależnych instytucji wsparcia.',
            'You do not have to face a difficult situation on your own. These lines are operated by external support organizations.'
        )}</p>` +
        `<a href="#/support" class="text-link">${L('Zobacz wszystkie formy wsparcia', 'Explore support options')} ${icon('arrow', 16)}</a>` +
        `</div>` +
        `<div>` +
        `<div class="phone-list">${phoneCard('116 123', L('Wsparcie kryzysowe dla dorosłych. Bezpłatnie, całodobowo.', 'Crisis support for adults. Free, 24/7.'))}${phoneCard('800 70 2222', L('Centrum Wsparcia dla osób dorosłych. Bezpłatnie, całodobowo.', 'Adult Crisis Support Centre. Free, 24/7.'))}</div>` +
        `</div>` +
        `</div>` +
        `</section>` +
        `
` +
        `<section class="section">` +
        `<div class="container">` +
        `<div class="section-head center">` +
        `<div class="eyebrow">${L('Twój następny krok', 'Your next step')}</div>` +
        `<h2>${L(
            'Zacznij od tego, <span class="gradient-text">czego potrzebujesz.</span>',
            'Start with <span class="gradient-text">what you need.</span>'
        )}</h2>` +
        `</div>` +
        `<div class="cta-grid">` +
        `<article class="action-tile tile-purple">` +
        `<div class="eyebrow">${L('Bezpieczne zgłaszanie', 'Safe reporting')}</div>` +
        `<h3>${L('Twój głos może przynieść zmianę.', 'Your voice can drive change.')}</h3>` +
        `<p>${L(
            'Opisz sytuację anonimowo lub z danymi kontaktowymi.',
            'Describe what happened, anonymously or with contact details.'
        )}</p>` +
        `${heroButton('report', L('Wypełnij formularz', 'Open the form'), 'arrow', 'white')}` +
        `<img src="assets/glass-shield.webp" alt="" loading="lazy" />` +
        `</article>` +
        `<article class="action-tile tile-gold">` +
        `<div class="eyebrow">${L('Rozmowa i kontakt', 'Conversation and contact')}</div>` +
        `<h3>${L('Jesteśmy tutaj, aby Cię wysłuchać.', 'We are here to listen.')}</h3>` +
        `<p>${L(
            'Skontaktuj się z zespołem projektowym lub poznaj dostępne formy pomocy.',
            'Contact the project team or explore available support.'
        )}</p>` +
        `${heroButton('contact', L('Skontaktuj się z nami', 'Get in touch'), 'arrow', 'white')}` +
        `<img src="assets/glass-heart.webp" alt="" loading="lazy" />` +
        `</article>` +
        `</div>` +
        `<div class="extras-links">` +
        `<a href="#/suggest" class="text-link">${L('Zaproponuj zmianę na uczelni', 'Suggest an improvement')} ${icon('arrow', 14)}</a>` +
        `<a href="#/positive" class="text-link">${L('Podziel się pozytywnym doświadczeniem', 'Share a positive experience')} ${icon('arrow', 14)}</a>` +
        `<a href="#/education" class="text-link">${L('Poznaj swoje prawa', 'Learn about your rights')} ${icon('arrow', 14)}</a>` +
        `</div>` +
        `</div>` +
        `</section>` +
        `</div>`
    )
}

function phoneCard(number, desc) {
    return (
        `<div class="phone">` +
        `<a class="phone-number" href="tel:${number.replace(/ /g, '')}">${number}</a>` +
        `<p>${desc}</p>` +
        `<a class="btn btn-sm btn-soft" href="tel:${number.replace(/ /g, '')}">${icon('phone', 14)} ${L('Zadzwoń', 'Call now')}</a>` +
        `</div>`
    )
}

// ============================================================================
// 06. POLA FORMULARZA I LISTY OPCJI
// ============================================================================

function optionsHTML(choices, current = '', placeholder = '') {
    let result = `<option value="">${escapeHTML(placeholder || L('Wybierz opcję', 'Choose an option'))}</option>`;
    for (const [value, pl, en] of choices) result += `<option value="${escapeHTML(value)}" ${current === value ? 'selected' : ''}>${escapeHTML(L(pl, en))}</option>`;
    return result
}

function input(name, pl, en, type = 'text', placeholder = '', required = false, help = '') {
    const value = state.report[name] ?? '';
    return (
        `<div class="field">` +
        `<label for="f-${name}">${L(pl, en)} ${required ? '*' : ''}</label>` +
        `<input id="f-${name}" name="${name}" data-report-field="1" type="${type}" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}" ${required ? 'required' : ''} />` +
        `${help ? `<small>${help}</small>` : ''}` +
        `</div>`
    )
}

function selectField(name, pl, en, choices, required = false) {
    return (
        `<div class="field">` +
        `<label for="f-${name}">${L(pl, en)} ${required ? '*' : ''}</label>` +
        `<select id="f-${name}" name="${name}" data-report-field="1" ${required ? 'required' : ''}>${optionsHTML(choices, state.report[name])}</select>` +
        `</div>`
    )
}

function textareaField(name, pl, en, placeholder = '', required = false) {
    return (
        `<div class="field full">` +
        `<label for="f-${name}">${L(pl, en)} ${required ? '*' : ''}</label>` +
        `<textarea id="f-${name}" name="${name}" data-report-field="1" ${required ? 'required' : ''} placeholder="${escapeHTML(placeholder)}">${escapeHTML(state.report[name])}</textarea>` +
        `</div>`
    )
}

const roles = [
    ['student', 'Student', 'Student'],
    ['faculty', 'Wykładowca', 'Faculty member'],
    ['staff', 'Pracownik uczelni', 'University staff'],
    ['other', 'Inna osoba', 'Other'],
    ['private', 'Wolę nie podawać', 'Prefer not to say']
];

const categories = [
    ['bullying', 'Bullying', 'Bullying'],
    ['mobbing', 'Mobbing', 'Workplace bullying'],
    ['discrimination', 'Dyskryminacja', 'Discrimination'],
    ['racism', 'Rasizm', 'Racism'],
    ['xenophobia', 'Ksenofobia', 'Xenophobia'],
    ['harassment', 'Molestowanie', 'Harassment'],
    ['power', 'Nadużywanie władzy', 'Abuse of power'],
    ['unfair', 'Niesprawiedliwe traktowanie', 'Unfair treatment'],
    ['psych', 'Przemoc psychiczna', 'Psychological abuse'],
    ['physical', 'Przemoc fizyczna', 'Physical violence'],
    ['ethics', 'Naruszenie zasad etycznych', 'Ethics violation'],
    ['other', 'Inne', 'Other'],
    ['unsure', 'Nie wiem, jak zaklasyfikować sytuację', 'Unsure how to classify this']
];

const incidentRoles = [
    ['affected', 'Dotyczy mnie', 'I was affected'],
    ['witness', 'Jestem świadkiem', 'I witnessed it'],
    ['onbehalf', 'Zgłaszam sytuację dotyczącą innej osoby', 'I am reporting on behalf of someone'],
    ['other', 'Inna', 'Other']
];

const places = [
    ['campus', 'Budynek uczelni', 'University building'],
    ['class', 'Sala wykładowa', 'Classroom'],
    ['hall', 'Korytarz / przestrzeń wspólna', 'Hallway / common space'],
    ['event', 'Wydarzenie akademickie', 'Academic event'],
    ['onlineclass', 'Zajęcia online', 'Online classes'],
    ['internet', 'Komunikacja internetowa', 'Online communication'],
    ['offcampus', 'Poza uczelnią', 'Off-campus'],
    ['other', 'Inne', 'Other']
];

const freq = [
    ['once', 'Jednorazowo', 'One time'],
    ['repeated', 'Powtarzające się', 'Repeated'],
    ['ongoing', 'Trwa nadal', 'Ongoing'],
    ['unknown', 'Nie wiem', 'Unsure']
];

const expectations = [
    ['review', 'Rozpatrzenie sprawy', 'Case review'],
    ['counsel', 'Wsparcie psychologiczne', 'Psychological support'],
    ['procedure', 'Informacje o procedurach', 'Information about procedures'],
    ['conflict', 'Pomoc w rozwiązaniu konfliktu', 'Help resolving a conflict'],
    ['other', 'Inne', 'Other'],
    ['unsure', 'Nie wiem', 'Unsure']
];

const translateValue = (choices, v) => choices.find(x => x[0] === v)?.[state.lang === 'pl' ? 1 : 2] || v || L('Nie podano', 'Not provided');

// ============================================================================
// 07. ZGŁASZANIE INCYDENTÓW — FORMULARZ
// ============================================================================

function report() {
    const info = pageHero(L('Bezpieczeństwo i poufność', 'Safety and confidentiality'), L('Zgłoś incydent', 'Report an incident'), L(
        'Jeśli spotkało Cię niepokojące zachowanie albo zauważasz niepokojącą sytuację na uczelni, możesz opisać ją własnymi słowami.',
        'If you experienced or witnessed concerning behavior in the academic community, you can describe it in your own words.'
    ));
    if (!state.reporting) return (
        `<div class="page">` +
        `${info}` +
        `<section class="inner">` +
        `<div class="container">` +
        `<div class="pane before-start">` +
        `<h3>${L('Zanim rozpoczniesz', 'Before you start')}</h3>` +
        `<p>${L(
            'Możesz opisać zdarzenie jako osoba, której ono dotyczy, świadek lub osoba zgłaszająca sytuację dotyczącą kogoś innego. Nie musisz mieć dowodów, aby opisać problem.',
            'You may report as an affected person, a witness, or on behalf of someone else. You do not need evidence to describe a concern.'
        )}</p>` +
        `<div class="flow">` +
        `<span class="pill">${icon('lock', 13)} ${L('Prywatność od początku', 'Privacy by design')}</span>` +
        `<span class="pill">${icon('scale', 13)} ${L('Bezstronne procedury', 'Impartial procedures')}</span>` +
        `<span class="pill">${icon('heart', 13)} ${L('Dostęp do wsparcia', 'Access to support')}</span>` +
        `</div>` +
        `</div>` +
        `<div class="choice-grid">` +
        `<button class="choice" data-action="start-report">` +
        `${icon('shield', 35)}` +
        `<h3>${L('Zgłoś nowy incydent', 'Submit a new report')}</h3>` +
        `<p>${L(
            'Przejdź przez prosty formularz z wyborem anonimowości.',
            'Use a guided form and choose your privacy preferences.'
        )}</p>` +
        `<span class="text-link">${L('Rozpocznij', 'Get started')} ${icon('arrow', 15)}</span>` +
        `</button>` +
        `<a class="choice" href="#/status">` +
        `${icon('search', 35)}` +
        `<h3>${L('Sprawdź status zgłoszenia', 'Check an existing report')}</h3>` +
        `<p>${L(
            'Wpisz numer i poufny kod, aby zobaczyć demonstracyjny status sprawy.',
            'Enter a case number and access code to view a sample case timeline.'
        )}</p>` +
        `<span class="text-link">${L('Sprawdź status', 'Check status')} ${icon('arrow', 15)}</span>` +
        `</a>` +
        `</div>` +
        `</div>` +
        `</section>` +
        `</div>`
    );
    return (
        `<div class="page">` +
        `<section class="inner">` +
        `<div class="container form-shell">` +
        `<div class="form-top">` +
        `<div>` +
        `<div class="eyebrow">${L('Zgłoś incydent · demonstracja', 'Report an incident · demo')}</div>` +
        `<strong>${L('Krok', 'Step')} ${state.reportStep} ${L('z', 'of')} 4</strong>` +
        `</div>` +
        `<button class="text-link" data-action="quit-report">${icon('x', 15)} ${L('Zamknij formularz', 'Close form')}</button>` +
        `</div>` +
        `<div class="progress-track" aria-label="${L('Postęp formularza', 'Form progress')}">` +
        `<div class="progress-fill" style="width:${state.reportStep * 25}%"></div>` +
        `</div>` +
        `<div class="small muted" style="margin-bottom:20px">${['', L('Twoje preferencje', 'Your preferences'), L('Opisz zdarzenie', 'Describe the event'), L('Sprawdź zgłoszenie', 'Review report'), L('Potwierdzenie', 'Confirmation')][state.reportStep]}</div>` +
        `${state.reportStep === 1 ? reportIdentity() : state.reportStep === 2 ? reportIncident() : state.reportStep === 3 ? reportReview() : reportComplete()}` +
        `</div>` +
        `</section>` +
        `</div>`
    )
}

function reportIdentity() {
    return (
        `<form class="form-panel" data-form="report-identity">` +
        `<h2>${L('Jak chcesz zgłosić incydent?', 'How would you like to report?')}</h2>` +
        `<p class="intro">${L(
            'Samodzielnie zdecyduj, czy podasz dane kontaktowe. Anonimowość nie oznacza tego samego co poufność.',
            'You decide whether to share your contact details. Anonymity and confidentiality are not the same thing.'
        )}</p>` +
        `<div class="gap12">` +
        `<label class="option-row">` +
        `<input type="radio" name="anonymous-mode" value="yes" ${state.anon ? 'checked' : ''} />` +
        ` ` +
        `<span>` +
        `<strong>${L('Chcę zgłosić anonimowo', 'Report anonymously')}</strong>` +
        `<br>` +
        `<span class="small muted">${L(
            'Nie podawaj danych, które pozwalają Cię zidentyfikować, także w opisie i załącznikach.',
            'Avoid identifiable details, including in descriptions and attachments.'
        )}</span>` +
        `</span>` +
        `</label>` +
        `<label class="option-row">` +
        `<input type="radio" name="anonymous-mode" value="no" ${!state.anon ? 'checked' : ''} />` +
        ` ` +
        `<span>` +
        `<strong>${L('Chcę podać swoje dane', 'Include my contact details')}</strong>` +
        `<br>` +
        `<span class="small muted">${L(
            'Dane kontaktowe mogą ułatwić wyjaśnienie sytuacji. Dostęp musi być ograniczony.',
            'Contact details may help with follow-up. Access must be restricted.'
        )}</span>` +
        `</span>` +
        `</label>` +
        `</div>` +
        `<div class="form-grid top32">${selectField('identityRole', 'Kim jesteś?', 'What is your role?', roles, false)}${state.anon ? `<div class="field"><label>${L('Twoja prywatność', 'Your privacy')}</label><div class="subtle-banner">${L(
            'Tryb anonimowy nie prosi o imię, e-mail ani numer albumu.',
            'Anonymous mode does not ask for your name, email or student ID.'
        )}</div></div>` : `${input('name', 'Imię i nazwisko', 'Full name', 'text', '', true)}${input('department', 'Kierunek studiów lub dział', 'Study programme or department')}${state.report.identityRole === 'student' ? input('album', 'Numer albumu (opcjonalnie)', 'Student ID (optional)') : ''}${input('email', 'Adres e-mail', 'Email address', 'email', 'name@example.com', true)}${input('phone', 'Numer telefonu (opcjonalnie)', 'Phone number (optional)', 'tel')}`}</div>` +
        `<div class="form-actions">` +
        `<button type="button" class="btn btn-outline" data-action="quit-report">${icon('left', 16)} ${L('Wróć', 'Back')}</button>` +
        `<button class="btn btn-primary" type="submit">${L('Dalej: opisz zdarzenie', 'Next: describe event')} ${icon('arrow', 16)}</button>` +
        `</div>` +
        `</form>`
    )
}

function reportIncident() {
    return (
        `<form class="form-panel" data-form="report-incident">` +
        `<h2>${L('Opowiedz o incydencie', 'Describe the incident')}</h2>` +
        `<p class="intro">${L(
            'Pisz własnymi słowami. Nie musisz znać wszystkich szczegółów ani posiadać materiałów dowodowych.',
            'Use your own words. You do not need every detail or supporting evidence.'
        )}</p>` +
        `<div class="form-grid">` +
        `${selectField('category', 'Rodzaj zdarzenia', 'Incident type', categories, true)}${selectField('reporterRole', 'W jakiej roli zgłaszasz?', 'Your role in the incident', incidentRoles, true)}${textareaField('description', 'Opis zdarzenia', 'Description', L(
            'Co się wydarzyło? Jakie okoliczności i skutki uważasz za ważne?',
            'What happened? What circumstances and effects are important?'
        ), true)}` +
        `<div class="full small muted">` +
        `<details>` +
        `<summary style="font-weight:800;cursor:pointer;color:var(--purple)">${L('Co warto zamieścić w opisie?', 'What should I include?')}</summary>` +
        `<p>${L(
            'Warto opisać przebieg i okoliczności zdarzenia, zachowania uczestników, jego konsekwencje i inne istotne informacje. Jeśli nie pamiętasz szczegółów, możesz to zaznaczyć.',
            'Describe the sequence and context, people’s actions, consequences and anything else relevant. It is okay not to remember exact details.'
        )}</p>` +
        `</details>` +
        `</div>` +
        `${input('persons', 'Osoby uczestniczące / których dotyczy zdarzenie', 'People involved / affected', '', '', false)}${input('witnesses', 'Świadkowie (jeśli są znani)', 'Witnesses (if known)')}${selectField('place', 'Miejsce zdarzenia', 'Where it happened', places)}${input('location', 'Dodatkowy opis miejsca', 'More location details')}${input('date', 'Data zdarzenia (jeśli znana)', 'Date (if known)', 'date')}${input('time', 'Godzina (jeśli znana)', 'Time (if known)', 'time')}${input('approximate', 'Przybliżony okres / nie pamiętam dokładnej daty', 'Approximate period / cannot recall exact date')}${selectField('frequency', 'Czy sytuacja się powtarza?', 'How often?', freq)}${state.report.frequency === 'repeated' || state.report.frequency === 'ongoing' ? input('period', 'Od jakiego czasu?', 'For how long?') : ''}${selectField('expectation', 'Jakiego wsparcia oczekujesz?', 'What support do you seek?', expectations)}` +
        `</div>` +
        `<div class="field top32">` +
        `<label class="label-text">${L('Załączniki — opcjonalnie', 'Attachments — optional')}</label>` +
        `<div class="upload-zone" data-dropzone="1">` +
        `${icon('file', 29)}` +
        `<p>${L('Dodaj przykładowy plik lub przeciągnij go tutaj', 'Choose a sample file or drag it here')}</p>` +
        `<input type="file" id="report-files" multiple accept=".png,.jpg,.jpeg,.webp,.pdf,.txt,.doc,.docx" aria-label="${L('Dodaj załączniki', 'Add attachments')}" />` +
        `<div class="small muted">${L(
            'W tej demonstracji zapisywane są wyłącznie nazwy i rozmiary plików w pamięci strony. Pliki nie są przesyłane.',
            'This demo only keeps file names and sizes in page memory. Files are never uploaded.'
        )}</div>` +
        `</div>` +
        `<small>${L(
            'W prawdziwym systemie metadane zdjęć i dokumentów mogą ujawnić tożsamość. Brak załączników nie jest podstawą do odrzucenia zgłoszenia.',
            'In a real system, file metadata may identify people. Not having attachments must not automatically disqualify a report.'
        )}</small>` +
        `<div>${state.files.map((f, i) => (
            `<span class="file-tag">` +
            `${icon('file', 14)} ${escapeHTML(f.name)} (${Math.round(f.size / 1024)} KB)` +
            `<button type="button" data-action="remove-file" data-index="${i}" aria-label="${L('Usuń', 'Remove')} ${escapeHTML(f.name)}">×</button>` +
            `</span>`
        )).join('')}</div>` +
        `</div>` +
        `<div class="form-actions">` +
        `<button type="button" class="btn btn-outline" data-action="prev-report">${icon('left', 16)} ${L('Wróć', 'Back')}</button>` +
        `<button class="btn btn-primary" type="submit">${L('Sprawdź zgłoszenie', 'Review report')} ${icon('arrow', 16)}</button>` +
        `</div>` +
        `</form>`
    )
}

function reviewRows(items) {
    return `<dl>${items.map(([a, b]) => `<dt>${escapeHTML(a)}</dt><dd>${escapeHTML(b || L('Nie podano', 'Not provided'))}</dd>`).join('')}</dl>`
}

function reportReview() {
    const d = state.report;
    return (
        `<form class="form-panel" data-form="report-review">` +
        `<h2>${L('Sprawdź zgłoszenie', 'Review your report')}</h2>` +
        `<p>${L(
            'Możesz wrócić i poprawić informacje przed wysłaniem.',
            'You can go back and edit any information before submitting.'
        )}</p>` +
        `<div class="subtle-banner warning" style="margin:23px 0">${L(
            'To tylko symulacja. Nie wpisuj prawdziwych danych osobowych ani wrażliwych opisów.',
            'This is only a simulation. Do not enter real names or sensitive accounts.'
        )}</div>` +
        `<div class="review-list">` +
        `<div class="review-box">` +
        `<div class="space-between">` +
        `<h4>${L('Sposób zgłoszenia', 'Reporting method')}</h4>` +
        `<button type="button" data-action="edit-report" data-step="1" class="text-link">${icon('edit', 14)} ${L('Edytuj', 'Edit')}</button>` +
        `</div>` +
        `${reviewRows([
            [L('Tryb', 'Mode'), state.anon ? L('Anonimowy', 'Anonymous') : L('Z danymi kontaktowymi', 'With contact')],
            [L('Kim jesteś?', 'Your role'), translateValue(roles, d.identityRole)],
            ...(!state.anon ? [
                [L('Imię i nazwisko', 'Full name'), d.name],
                [L('Kierunek / dział', 'Study / department'), d.department],
                [L('E-mail', 'Email'), d.email]
            ] : [])
        ])}` +
        `</div>` +
        `<div class="review-box">` +
        `<div class="space-between">` +
        `<h4>${L('Szczegóły zdarzenia', 'Incident details')}</h4>` +
        `<button type="button" data-action="edit-report" data-step="2" class="text-link">${icon('edit', 14)} ${L('Edytuj', 'Edit')}</button>` +
        `</div>` +
        `${reviewRows([
            [L('Kategoria', 'Category'), translateValue(categories, d.category)],
            [L('Rola zgłaszającego', 'Reporting role'), translateValue(incidentRoles, d.reporterRole)],
            [L('Opis', 'Description'), d.description],
            [L('Uczestnicy', 'People involved'), d.persons],
            [L('Świadkowie', 'Witnesses'), d.witnesses],
            [L('Miejsce', 'Place'), translateValue(places, d.place)],
            [L('Lokalizacja', 'Location'), d.location],
            [L('Data / czas', 'Date / time'), [d.date, d.time, d.approximate].filter(Boolean).join(' / ')],
            [L('Częstotliwość', 'Frequency'), translateValue(freq, d.frequency)],
            [L('Załączniki', 'Attachments'), state.files.length ? state.files.map(f => f.name).join(', ') : L('Brak — to nie blokuje zgłoszenia', 'None — not required')]
        ])}` +
        `</div>` +
        `</div>` +
        `<div class="form-actions">` +
        `<button type="button" class="btn btn-outline" data-action="prev-report">${icon('left', 16)} ${L('Wróć', 'Back')}</button>` +
        `<button class="btn btn-primary" type="submit">${icon('send', 16)} ${L('Wyślij zgłoszenie demonstracyjne', 'Submit demo report')}</button>` +
        `</div>` +
        `</form>`
    )
}

function reportComplete() {
    const c = state.completedCase;
    if (!c) return '';
    return (
        `<div class="form-panel center">` +
        `<div class="success-mark">${icon('check', 45)}</div>` +
        `<div class="eyebrow">${L('Zgłoszenie demonstracyjne', 'Demonstration report')}</div>` +
        `<h2>${L('Dziękujemy, że zabierasz głos.', 'Thank you for speaking up.')}</h2>` +
        `<p>${L(
            'Utworzono przykładową sprawę tylko w pamięci bieżącej karty przeglądarki. Niczego nie wysłano.',
            'A sample case was created in this browser tab’s memory only. Nothing was sent anywhere.'
        )}</p>` +
        `<div class="access-card center">` +
        `<div>` +
        `<span class="small muted">${L('Numer zgłoszenia', 'Case number')}</span>` +
        `<br/>` +
        `<code>${escapeHTML(c.id)}</code>` +
        `</div>` +
        `<div>` +
        `<span class="small muted">${L('Poufny kod dostępu', 'Private access code')}</span>` +
        `<br/>` +
        `<code>${escapeHTML(c.code)}</code>` +
        `</div>` +
        `<button class="btn btn-soft btn-sm" type="button" data-action="copy-access">${icon('copy', 14)} ${L('Skopiuj dane dostępu', 'Copy access details')}</button>` +
        `</div>` +
        `<div class="subtle-banner warning" style="text-align:left;margin:20px 0">${L(
            'Zapisz kod w bezpiecznym miejscu, jeżeli chcesz sprawdzić tę przykładową sprawę. Po odświeżeniu strony dane zostaną usunięte. W rzeczywistym systemie utrata kodu może uniemożliwić dostęp do anonimowego zgłoszenia.',
            'Save the code if you want to view this sample case. Reloading clears all data. In a real system, losing the access code may prevent anonymous follow-up.'
        )}</div>` +
        `<div class="flow" style="justify-content:center">` +
        `<a href="#/status" class="btn btn-primary">${L('Sprawdź status zgłoszenia', 'Check report status')} ${icon('arrow', 16)}</a>` +
        `<a href="#/support" class="btn btn-outline">${L('Uzyskaj wsparcie', 'Get support')}</a>` +
        `<a href="#/home" class="btn btn-soft">${L('Strona główna', 'Home')}</a>` +
        `</div>` +
        `</div>`
    )
}

// ============================================================================
// 08. AKCEPTACJA REGULAMINU I UTWORZENIE SPRAWY
// ============================================================================

function termsModal() {
    return (
        `<div class="modal-backdrop" role="presentation">` +
        `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">` +
        `<div class="space-between">` +
        `<div class="eyebrow">Lumio · ${L('Zasady zgłaszania', 'Reporting guidelines')}</div>` +
        `<button class="btn btn-soft btn-sm" data-action="close-modal" aria-label="${L('Zamknij', 'Close')}">${icon('x', 17)}</button>` +
        `</div>` +
        `<h2 id="modal-title">${L('Zanim rozpoczniesz', 'Before you start')}</h2>` +
        `<p>${L(
            'Zgłoszenie służy przekazaniu informacji o niepokojącym zachowaniu. Docelowo sprawy powinny być analizowane poufnie, bezstronnie i z poszanowaniem praw wszystkich stron.',
            'Reporting shares information about concerning behavior. In a real service, cases should be handled confidentially and impartially while respecting everyone’s rights.'
        )}</p>` +
        `<ul>` +
        `<li>${L('Możesz wybrać zgłoszenie anonimowe lub imienne.', 'Choose anonymous or identified reporting.')}</li>` +
        `<li>${L(
            'Wprowadzaj tylko informacje niezbędne. Unikaj danych osób postronnych.',
            'Provide only necessary details; avoid unrelated personal information.'
        )}</li>` +
        `<li>${L(
            'Brak dowodów nie oznacza automatycznego odrzucenia zgłoszenia.',
            'Lack of evidence does not automatically invalidate a report.'
        )}</li>` +
        `<li>${L(
            'Samo zgłoszenie nie oznacza winy osoby, której dotyczy.',
            'A report alone does not establish anyone’s guilt.'
        )}</li>` +
        `<li>${L('Ta wersja nie jest aktywną usługą uczelni.', 'This version is not a live university service.')}</li>` +
        `</ul>` +
        `<p>` +
        `<a class="text-link" href="#/rules" data-action="close-modal">${L('Przeczytaj projekt regulaminu i polityki prywatności', 'Read draft rules and privacy notice')} ${icon('external', 14)}</a>` +
        `</p>` +
        `<label class="checkbox-line">` +
        `<input type="checkbox" id="accept-terms" ${state.accepted ? 'checked' : ''}/>` +
        `<span>${L(
            'Zapoznałem/am się z zasadami demonstracyjnego formularza i je akceptuję.',
            'I have read and accept the demonstration form rules.'
        )}</span>` +
        `</label>` +
        `<div class="modal-buttons">` +
        `<button class="btn btn-outline" data-action="close-modal">${L('Wróć', 'Back')}</button>` +
        `<button class="btn btn-primary" data-action="accept-terms" ${state.accepted ? '' : 'disabled'}>${L('Przejdź do formularza', 'Continue to form')} ${icon('arrow', 15)}</button>` +
        `</div>` +
        `<p class="tiny muted bottom0">${L(
            'Akceptacja zasad nie jest automatyczną zgodą na dowolne przetwarzanie danych.',
            'Acceptance of these rules is not blanket consent for personal data processing.'
        )}</p>` +
        `</div>` +
        `</div>`
    )
}

function newRandomToken(length) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    if (window.crypto?.getRandomValues) {
        const b = new Uint8Array(length);
        crypto.getRandomValues(b);
        for (const byte of b) out += chars[byte % chars.length];
    } else for (let i = 0; i < length; i++)out += chars[Math.floor(Math.random() * chars.length)];
    return out
}

function submitCase() {
    const c = {
        id: 'LM-2026-' + newRandomToken(6),
        code: newRandomToken(4) + '-' + newRandomToken(4),
        status: 0,
        created: new Date().toLocaleDateString(state.lang === 'pl' ? 'pl-PL' : 'en-GB'),
        category: state.report.category
    };
    state.cases.set(c.id, c);
    state.completedCase = c;
    state.reportStep = 4;
    render();
    window.scrollTo(0, 0)
}

// ============================================================================
// 09. SPRAWDZANIE STATUSU ZGŁOSZENIA
// ============================================================================

const statuses = [
    ['Zgłoszenie przyjęte', 'Report received'],
    ['Wstępna weryfikacja', 'Initial verification'],
    ['W trakcie rozpatrywania', 'Under review'],
    ['Oczekiwanie na dodatkowe informacje', 'Awaiting more information'],
    ['Przekazano do niezależnej komisji', 'Referred to independent panel'],
    ['Podjęto odpowiednie działania', 'Actions have been taken'],
    ['Sprawa zakończona', 'Case closed']
];

function statusPage() {
    const intro = pageHero(L('Monitorowanie zgłoszenia', 'Case tracking'), L('Sprawdź status zgłoszenia', 'Check your report status'), L(
        'Dostęp do szczegółów wymaga numeru sprawy i poufnego kodu. Nie musisz tworzyć konta ani podawać e-maila.',
        'To view a case, enter its case number and private access code. No account or email is required.'
    ));
    return (
        `<div class="page">` +
        `${intro}` +
        `<section class="inner">` +
        `<div class="container" style="max-width:950px">` +
        `<div class="subtle-banner warning" style="margin-bottom:25px">${L(
            'Wersja demonstracyjna. Użyj przykładu LM-2026-DEMO i LUMIO-DEMO albo danych utworzonych podczas bieżącej sesji.',
            'Demo mode. Try LM-2026-DEMO with LUMIO-DEMO, or credentials created in this tab.'
        )}</div>` +
        `${state.statusCase ? statusDashboard() : (
            `<form class="pane" data-form="check-status">` +
            `<h2 style="font-size:27px">${L('Twoje zgłoszenie', 'Your report')}</h2>` +
            `<div class="form-grid">` +
            `<div class="field">` +
            `<label for="case-number">${L('Numer zgłoszenia', 'Case number')} *</label>` +
            `<input id="case-number" name="case-number" required placeholder="LM-2026-DEMO" value="${escapeHTML(state.completedCase?.id || '')}" />` +
            `</div>` +
            `<div class="field">` +
            `<label for="case-code">${L('Poufny kod dostępu', 'Private access code')} *</label>` +
            `<input id="case-code" name="case-code" required placeholder="LUMIO-DEMO" />` +
            `</div>` +
            `</div>` +
            `${state.statusError ? `<p style="color:var(--red)" role="alert">${escapeHTML(state.statusError)}</p>` : ''}` +
            `<div class="top32 flow">` +
            `<button class="btn btn-primary" type="submit">${icon('search', 17)} ${L('Sprawdź status', 'Check status')}</button>` +
            `<button type="button" class="btn btn-soft" data-action="sample-status">${L('Pokaż przykładową sprawę', 'View sample case')}</button>` +
            `</div>` +
            `</form>`
        )}` +
        `</div>` +
        `</section>` +
        `</div>`
    )
}

function statusDashboard() {
    let c = state.statusCase;
    return (
        `<div class="pane">` +
        `<div class="space-between">` +
        `<div>` +
        `<div class="eyebrow">${L('Panel zgłoszenia · demo', 'Case dashboard · demo')}</div>` +
        `<h2 style="font-size:28px">${escapeHTML(c.id)}</h2>` +
        `</div>` +
        `<button class="text-link" data-action="reset-status">${icon('left', 15)} ${L('Wyloguj z widoku sprawy', 'Leave case view')}</button>` +
        `</div>` +
        `<div class="status-mast">` +
        `<span class="status-pill">${icon('clock', 15)} ${L(...statuses[c.status])}</span>` +
        `<span class="small muted">${L('Data zgłoszenia', 'Submitted')}: ${escapeHTML(c.created)}</span>` +
        `</div>` +
        `<div class="stat-layout">` +
        `<div>` +
        `<h3>${L('Etapy postępowania', 'Case timeline')}</h3>` +
        `<div class="status-timeline">${statuses.map((x, i) => `<div class="status-row ${i < c.status ? 'done' : i === c.status ? 'active' : ''}"><div class="status-node"></div><div><h4>${L(...x)}</h4><p>${i === c.status ? L('Aktualny etap (symulacja)', 'Current demo stage') : i < c.status ? L('Etap zakończony', 'Completed stage') : L('Etap możliwy w toku procedury', 'Possible next stage')}</p></div></div>`).join('')}</div>` +
        `</div>` +
        `<div class="gap20">` +
        `<div class="pane pane-accent">` +
        `<h3>${L('Bezpieczna komunikacja', 'Secure communication')}</h3>` +
        `<p>${L(
            'W docelowym systemie tutaj pojawią się wiadomości od uprawnionego zespołu.',
            'In a live system this area would display messages from the authorized case team.'
        )}</p>` +
        `<div class="subtle-banner">${L('Brak nowych wiadomości demonstracyjnych.', 'No new demo messages.')}</div>` +
        `</div>` +
        `<form class="pane" data-form="case-add">` +
        `<h3>${L('Uzupełnij zgłoszenie', 'Add information')}</h3>` +
        `<div class="field">` +
        `<label>${L('Przykładowa dodatkowa informacja', 'Sample additional note')}</label>` +
        `<textarea name="case-extra" required placeholder="${L('Tylko fikcyjne informacje', 'Fictional details only')}"></textarea>` +
        `</div>` +
        `<div class="field top32">` +
        `<label>${L('Przykładowy dodatkowy plik (opcjonalny)', 'Sample additional file (optional)')}</label>` +
        `<input type="file" name="case-files" accept=".png,.jpg,.pdf,.txt"/>` +
        `<small>${L('Plik nie zostanie przesłany ani zapisany.', 'The file will not be uploaded or saved.')}</small>` +
        `</div>` +
        `<button type="submit" class="btn btn-soft btn-sm top32">${L('Dodaj notatkę demonstracyjną', 'Add demo note')}</button>` +
        `<p class="tiny muted" style="margin-top:12px">${L('Dane nie są przekazywane ani zapisywane trwale.', 'Nothing is sent or persistently stored.')}</p>` +
        `</form>` +
        `</div>` +
        `</div>` +
        `</div>`
    )
}

// ============================================================================
// 10. WSPARCIE PSYCHOLOGICZNE
// ============================================================================

function support() {
    return (
        `<div class="page">` +
        `${pageHero(L('Pomoc i wsparcie', 'Help and support'), L(
            'Nie musisz radzić sobie z tym <span class="gradient-text">samodzielnie.</span>',
            'You do not have to face this <span class="gradient-text">alone.</span>'
        ), L(
            'Możesz poszukać rozmowy z psychologiem, skorzystać z pomocy oferowanej przez uczelnię lub zadzwonić do niezależnej organizacji.',
            'You may seek a psychological consultation, use university support or contact an external support organization.'
        ))}` +
        `<div class="container inner">` +
        `<div class="cards3">` +
        `<article class="content-card">` +
        `${icon('calendar', 30)}` +
        `<h3>${L('Konsultacja z psychologiem', 'Psychological consultation')}</h3>` +
        `<p>${L(
            'Koncepcja zapisu na sesję z profesjonalistą współpracującym z platformą — obecnie brak aktywnej rezerwacji.',
            'Concept for booking a professional consultation — booking is not active.'
        )}</p>` +
        `<a href="#support-booking" class="text-link">${L('Zobacz formularz', 'View form')} ${icon('arrow', 14)}</a>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('cap', 30)}` +
        `<h3>${L('Psycholog uczelniany', 'University psychologist')}</h3>` +
        `<p>${L(
            'Dane kontaktowe, godziny i sposób rezerwacji wymagają potwierdzenia przez uczelnię.',
            'Contact details, office hours and booking arrangements require university confirmation.'
        )}</p>` +
        `<a href="#university-support" class="text-link">${L('Dowiedz się więcej', 'Learn more')} ${icon('arrow', 14)}</a>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('phone', 30)}` +
        `<h3>${L('Telefon zaufania', 'Support hotlines')}</h3>` +
        `<p>${L(
            'Pomoc niezależnych organizacji dostępna bez konieczności zgłaszania incydentu.',
            'External support without the need to report an incident.'
        )}</p>` +
        `<a href="#support-hotlines" class="text-link">${L('Zobacz numery', 'See numbers')} ${icon('arrow', 14)}</a>` +
        `</article>` +
        `</div>` +
        `<section class="section" id="support-booking">` +
        `<div class="two-col">` +
        `<div>` +
        `<div class="eyebrow">${L('01 · Konsultacje', '01 · Consultation')}</div>` +
        `<h2>${L('Porozmawiaj ze specjalistą.', 'Talk to a specialist.')}</h2>` +
        `<p class="lead">${L(
            'W przyszłym wdrożeniu Lumio umożliwi wybór terminu, formy konsultacji oraz bezpieczne przesłanie zapytania. W tej wersji można jedynie przećwiczyć formularz.',
            'A future Lumio service could let users select a date and consultation format. This prototype only demonstrates the form.'
        )}</p>` +
        `<div class="subtle-banner">${L(
            'Bez prawdziwego kalendarza i bez fikcyjnych profili psychologów.',
            'No live calendar or fabricated psychologist profiles.'
        )}</div>` +
        `</div>` +
        `<form class="pane" data-form="booking">` +
        `<h3>${L('Zapisz się na sesję — demo', 'Book a session — demo')}</h3>` +
        `<div class="gap20">` +
        `<div class="field">` +
        `<label for="book-name">${L('Imię', 'First name')} *</label>` +
        `<input id="book-name" name="name" required />` +
        `</div>` +
        `<div class="field">` +
        `<label for="book-email">E-mail *</label>` +
        `<input id="book-email" type="email" name="email" required />` +
        `</div>` +
        `<div class="field">` +
        `<label for="book-date">${L('Preferowana data', 'Preferred date')} *</label>` +
        `<input id="book-date" type="date" name="date" required />` +
        `</div>` +
        `<div class="field">` +
        `<label for="book-format">${L('Forma konsultacji', 'Consultation format')}</label>` +
        `<select id="book-format" name="format">` +
        `<option>${L('Online', 'Online')}</option>` +
        `<option>${L('Stacjonarnie', 'In person')}</option>` +
        `</select>` +
        `</div>` +
        `<div class="field">` +
        `<label for="book-msg">${L('Wiadomość (opcjonalna)', 'Note (optional)')}</label>` +
        `<textarea id="book-msg" name="message" placeholder="${L('Nie opisuj szczegółowo stanu zdrowia', 'Do not include detailed health information')}"></textarea>` +
        `</div>` +
        `<button class="btn btn-primary" type="submit">${L('Sprawdź formularz demo', 'Submit sample form')} ${icon('arrow', 16)}</button>` +
        `</div>` +
        `</form>` +
        `</div>` +
        `</section>` +
        `<section class="section" id="university-support" style="padding-top:0">` +
        `<div class="pane">` +
        `<div class="eyebrow">${L('02 · Wsparcie uczelniane', '02 · University support')}</div>` +
        `<h2>${L('Psycholog uczelniany', 'University psychologist')}</h2>` +
        `<p>${L(
            'W docelowym wdrożeniu w tej sekcji znajdą się oficjalne dane, godziny przyjęć, lokalizacja gabinetu i link do zapisów. Nie podajemy informacji, których uczelnia nie potwierdziła.',
            'A live version would show verified university contact details, office hours, location and a booking link. Unconfirmed details have been omitted.'
        )}</p>` +
        `<div class="pill">${L('Wymaga uzgodnienia z uczelnią', 'Pending university confirmation')}</div>` +
        `</div>` +
        `</section>` +
        `<section class="section" id="support-hotlines" style="padding-top:0">` +
        `<div class="eyebrow">${L('03 · Pomoc zewnętrzna', '03 · External help')}</div>` +
        `<h2>${L('Bezpłatne numery wsparcia', 'Free support hotlines')}</h2>` +
        `<div class="cards3">` +
        `<div class="phone">${phoneCardInner('116 123', L('Wsparcie dla dorosłych w kryzysie emocjonalnym, 24/7.', 'Emotional crisis support for adults, 24/7.'))}</div>` +
        `<div class="phone">${phoneCardInner('800 70 2222', L('Centrum Wsparcia, pomoc psychologiczna 24/7.', 'Crisis Support Centre, psychological help 24/7.'))}</div>` +
        `</div>` +
        `<p class="small muted top32">${L(
            'Źródła numerów: 116sos.pl, Ministerstwo Cyfryzacji, Ministerstwo Zdrowia; stan zweryfikowany 26.11.2026.',
            'Numbers checked against 116sos.pl and Polish government health and digital affairs sites on 26 Nov 2026.'
        )}</p>` +
        `</section>` +
        `<section class="pane">` +
        `<h3>${L('Nie wiesz, od czego zacząć?', 'Not sure where to begin?')}</h3>` +
        `<p>${L(
            'Możesz przejść do formularza kontaktowego zespołu projektu. Nie opisuj w nim wrażliwych szczegółów zdarzeń.',
            'Use the project team contact form. Please do not share sensitive incident details there.'
        )}</p>` +
        `${heroButton('contact', L('Napisz do nas', 'Contact us'), 'arrow', 'outline')}` +
        `</section>` +
        `</div>` +
        `</div>`
    )
}

function phoneCardInner(number, desc) {
    return (
        `<a class="phone-number" href="tel:${number.replace(/ /g, '')}">${number}</a>` +
        `<p>${desc}</p>` +
        `<a class="btn btn-sm btn-soft" href="tel:${number.replace(/ /g, '')}">${icon('phone', 14)} ${L('Zadzwoń', 'Call')}</a>`
    )
}

// ============================================================================
// 11. EDUKACJA I SZKOLENIA
// ============================================================================

const courses = [
    ['student', 'glass-shield', 'Jak rozpoznać bullying i mobbing?', 'Recognizing bullying and mobbing', 'Różnice między konfliktem, nękaniem a nieetycznym traktowaniem.', 'Understand the difference between conflict, bullying and misconduct.', 8],
    ['student', 'glass-heart', 'Jak stawiać granice i reagować asertywnie?', 'Setting boundaries and responding assertively', 'Praktyczne sposoby reagowania z zachowaniem spokoju i godności.', 'Respond calmly and confidently while protecting dignity.', 12],
    ['student', 'glass-books', 'Jak dokumentować incydenty zgodnie z prawem?', 'Documenting incidents lawfully', 'Notatki, daty, świadkowie, bezpieczeństwo i ograniczenia nagrywania.', 'Notes, dates, witnesses, privacy and limits on recordings.', 10],
    ['student', 'glass-ethics', 'Prawa studenta i sprawiedliwe traktowanie', 'Student rights and fair treatment', 'Podstawy prawne i zasady składania zgłoszeń.', 'Legal basics and reporting procedures.', 14],
    ['student', 'glass-shield', 'Jak reagować jako świadek?', 'How to respond as a witness', 'Bezpieczne wspieranie osoby poszkodowanej.', 'Support an affected person without increasing risks.', 7],
    ['student', 'glass-books', 'Rozpoznawanie nieprawidłowości w pracy', 'Spotting misconduct at work', 'Umiejętności, które przydadzą się także po ukończeniu studiów.', 'Skills to use beyond university and in the workplace.', 11],
    ['faculty', 'glass-ethics', 'Etyka akademicka i równe traktowanie', 'Academic ethics and equal treatment', 'Odpowiedzialność, bezstronność i szacunek w relacji z studentami.', 'Fairness, accountability and respect for students.', 13],
    ['faculty', 'glass-heart', 'Profesjonalna komunikacja i konflikty', 'Professional communication and conflict', 'Zasady rozmowy w trudnych sytuacjach akademickich.', 'Approaches for difficult conversations in academic life.', 9],
    ['faculty', 'glass-shield', 'Nadużywanie władzy i zapobieganie dyskryminacji', 'Abuse of power and preventing discrimination', 'Rozpoznawanie sygnałów ostrzegawczych i dobre praktyki.', 'Identify warning signs and learn good practice.', 16],
    ['reviewer', 'glass-ethics', 'Bezstronne rozpatrywanie zgłoszeń', 'Impartial case review', 'Weryfikacja, prawa stron, brak automatycznych założeń o winie.', 'Verification, due process and avoiding assumptions of guilt.', 17],
    ['reviewer', 'glass-shield', 'Ochrona danych i konflikty interesów', 'Data protection and conflicts of interest', 'Minimalizacja danych, kontrola dostępu i wyłączenie osoby powiązanej.', 'Data minimization, access controls and recusal.', 15],
    ['reviewer', 'glass-books', 'Dokumentowanie i komunikacja procesowa', 'Case documentation and communication', 'Jak tworzyć przejrzystą dokumentację i informować strony.', 'Document decisions and communicate with participants.', 14]
];

function filteredCourses() {
    return courses.filter(c => (state.eduFilter === 'all' || c[0] === state.eduFilter) && (!state.eduQuery || [c[2], c[3], c[4], c[5]].join(' ').toLowerCase().includes(state.eduQuery.toLowerCase())))
}

function courseCards() {
    return filteredCourses().map((c, i) => (
        `<article class="course-card">` +
        `<img src="assets/${c[1]}.webp" alt="" loading="lazy"/>` +
        `<div class="pill-row">` +
        `<span class="pill">${c[0] === 'student' ? L('Studenci', 'Students') : c[0] === 'faculty' ? L('Wykładowcy', 'Faculty') : L('Zespół zgłoszeń', 'Reviewers')}</span>` +
        `<span class="pill">${c[6]} min</span>` +
        `<span class="pill">${L('Podstawowy', 'Introductory')}</span>` +
        `</div>` +
        `<h3>${L(c[2], c[3])}</h3>` +
        `<p>${L(c[4], c[5])}</p>` +
        `<button class="text-link" type="button" data-action="open-course" data-index="${courses.indexOf(c)}">${L('Zobacz opis materiału', 'Explore resource')} ${icon('arrow', 14)}</button>` +
        `</article>`
    )).join('') || `<p class="muted">${L('Brak materiałów pasujących do wyszukiwania.', 'No matching resources.')}</p>`
}

function education() {
    return (
        `<div class="page">` +
        `${pageHero(L('Wiedza daje sprawczość', 'Knowledge builds confidence'), L(
            'Edukacja i <span class="gradient-text">szkolenia.</span>',
            'Education and <span class="gradient-text">training.</span>'
        ), L(
            'Rozpoznawaj krzywdzące zachowania, dokumentuj zdarzenia zgodnie z prawem i ucz się, jak reagować — również w przyszłym życiu zawodowym.',
            'Learn to identify harmful behavior, document incidents lawfully and respond confidently — including in your future workplace.'
        ))}` +
        `<section class="inner">` +
        `<div class="container">` +
        `<div class="subtle-banner" style="margin-bottom:30px">${L(
            'Wersja koncepcyjna: poniższe karty przedstawiają planowany katalog tematów. Nie są jeszcze pełnymi certyfikowanymi kursami.',
            'Concept preview: the cards outline a planned learning catalog, not completed or certified courses.'
        )}</div>` +
        `<div class="course-toolbar">` +
        `<input class="search-input" type="search" id="course-search" placeholder="${L('Szukaj materiałów, np. mobbing, etyka, prawo…', 'Search topics such as bullying, ethics, rights…')}" value="${escapeHTML(state.eduQuery)}" aria-label="${L('Szukaj materiałów', 'Search resources')}"/>` +
        `${[
            ['all', 'Wszystkie', 'All'],
            ['student', 'Studenci', 'Students'],
            ['faculty', 'Wykładowcy', 'Faculty'],
            ['reviewer', 'Zespół zgłoszeń', 'Case team']
        ].map(x => `<button class="filter-btn ${state.eduFilter === x[0] ? 'active' : ''}" data-action="edu-filter" data-filter="${x[0]}">${L(x[1], x[2])}</button>`).join('')}` +
        `</div>` +
        `<div class="cards3" id="course-grid">${courseCards()}</div>` +
        `<section class="section">` +
        `<div class="section-head">` +
        `<div class="eyebrow">${L('Różne sposoby uczenia się', 'Different learning formats')}</div>` +
        `<h2>${L(
            'Od krótkiego poradnika <span class="gradient-text">do praktycznych ćwiczeń.</span>',
            'From short guides <span class="gradient-text">to practical exercises.</span>'
        )}</h2>` +
        `</div>` +
        `<div class="cards3">` +
        `<article class="content-card">` +
        `${icon('book', 27)}` +
        `<h3>${L('Artykuły i checklisty', 'Articles and checklists')}</h3>` +
        `<p>${L(
            'Wskazówki, definicje i materiały do pobrania.',
            'Practical guidance, definitions and downloadable materials.'
        )}</p>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('chat', 27)}` +
        `<h3>${L('Studia przypadków', 'Case studies')}</h3>` +
        `<p>${L(
            'Scenariusze, w których przećwiczysz spokojne reagowanie.',
            'Scenarios for practising calm, considered responses.'
        )}</p>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('check', 27)}` +
        `<h3>${L('Quizy i kursy', 'Quizzes and courses')}</h3>` +
        `<p>${L(
            'Samodzielna nauka z informacją zwrotną — funkcja planowana.',
            'Self-paced learning with feedback — planned feature.'
        )}</p>` +
        `</article>` +
        `</div>` +
        `</section>` +
        `</div>` +
        `</section>` +
        `</div>`
    )
}

// ============================================================================
// 12. O NAS
// ============================================================================

function about() {
    const vals = [
        ['Szacunek', 'Respect'],
        ['Uczciwość', 'Integrity'],
        ['Równość', 'Equality'],
        ['Godność', 'Dignity'],
        ['Odpowiedzialność', 'Accountability'],
        ['Poufność', 'Confidentiality'],
        ['Bezstronność', 'Impartiality'],
        ['Otwartość', 'Openness']
    ];
    return (
        `<div class="page">` +
        `${pageHero(L('Projekt akademicki', 'Academic initiative'), L(
            'Wierzymy, że <span class="gradient-text">każdy głos ma znaczenie.</span>',
            'We believe <span class="gradient-text">every voice matters.</span>'
        ), L(
            'Lumio to koncepcja platformy, która łączy bezpieczne zgłaszanie nieprawidłowości, edukację, wsparcie i przejrzyste procedury.',
            'Lumio is a platform concept bringing together safe reporting, education, support and transparent procedures.'
        ))}` +
        `<div class="container inner">` +
        `<div class="about-grid">` +
        `<div class="about-picture">` +
        `<img src="assets/campus-concept.webp" alt="${L(
            'Budynek Tulipan House WSB Merito wieczorem',
            'Tulipan House, WSB Merito building, in the evening'
        )}"/>` +
        `</div>` +
        `<div>` +
        `<div class="eyebrow">${L('Kim jesteśmy', 'Who we are')}</div>` +
        `<h2>${L(
            'Zmieniamy sposób, w jaki <span class="gradient-text">uczelnie słuchają.</span>',
            'Changing how <span class="gradient-text">universities listen.</span>'
        )}</h2>` +
        `<p class="lead">${L(
            'Projekt wyrasta z potrzeby ograniczania dyskryminacji, mobbingu, bullyingu, rasizmu i nadużywania władzy w środowisku akademickim. Celem nie jest tylko przyjmowanie zgłoszeń, ale także kształtowanie świadomości i umiejętności reagowania.',
            'The project responds to discrimination, bullying, racism and abuse of power in academic environments. It seeks not only to collect reports but also to build awareness and practical response skills.'
        )}</p>` +
        `</div>` +
        `</div>` +
        `<section class="section">` +
        `<div class="eyebrow">${L('Misja i wartości', 'Mission and values')}</div>` +
        `<h2>${L(
            'Sprawiedliwość zaczyna się od <span class="gradient-text">wzajemnego szacunku.</span>',
            'Fairness begins with <span class="gradient-text">mutual respect.</span>'
        )}</h2>` +
        `<p class="lead max-text">${L(
            'Tworzymy przestrzeń akademicką, w której bezpieczeństwo, godność i sprawiedliwość są wspólną odpowiedzialnością.',
            'We aim to create an academic space in which safety, dignity and fairness are everyone’s responsibility.'
        )}</p>` +
        `<div class="flow top32">${vals.map(v => `<span class="pill" style="padding:11px 16px;font-size:12px">${L(...v)}</span>`).join('')}</div>` +
        `</section>` +
        `<section class="section" style="padding-top:0">` +
        `<div class="eyebrow">${L('Zasady działania', 'Core principles')}</div>` +
        `<div class="cards3">` +
        `<article class="content-card">` +
        `${icon('lock', 29)}` +
        `<h3>${L('Anonimowość i dane', 'Anonymity and privacy')}</h3>` +
        `<p>${L(
            'Możliwość zgłoszenia bez danych kontaktowych, minimalizacja danych, ograniczony dostęp i jasna informacja o ryzyku identyfikacji.',
            'Anonymous submissions, data minimization, limited access and clear information about identification risks.'
        )}</p>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('scale', 29)}` +
        `<h3>${L('Bezstronność postępowania', 'Impartial handling')}</h3>` +
        `<p>${L(
            'Ochrona praw wszystkich stron, wyłączenie osób powiązanych ze sprawą i koncepcja niezależnej komisji dla spraw poważnych.',
            'Protection of all parties, recusal in conflicts of interest and an independent panel concept for serious cases.'
        )}</p>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('book', 29)}` +
        `<h3>${L('Edukacja na przyszłość', 'Skills for the future')}</h3>` +
        `<p>${L(
            'Praktyczne szkolenia dla studentów, wykładowców i osób rozpatrujących sprawy.',
            'Practical learning for students, faculty and case reviewers.'
        )}</p>` +
        `</article>` +
        `</div>` +
        `</section>` +
        `<section class="section" style="padding-top:0">` +
        `<div class="eyebrow">${L('Zespół projektu', 'Project team')}</div>` +
        `<h2>${L('Za Lumio stoją', 'Meet the team')}</h2>` +
        `<div class="team-list">` +
        `<div class="member">Daria Harbuz</div>` +
        `<div class="member">Kseniia Kravchuk</div>` +
        `<div class="member">Wiktoria Rusinowska</div>` +
        `</div>` +
        `<p class="small muted top32">${L(
            'Wersja semestralna, 2026. Biogramy i fotografie mogą zostać uzupełnione za zgodą autorek.',
            'Semester concept, 2026. Biographies and portraits can be added with team approval.'
        )}</p>` +
        `</section>` +
        `<section class="pane">` +
        `<h3>${L('Planowany pilotaż: WSB Merito w Warszawie', 'Proposed pilot: WSB Merito Warsaw')}</h3>` +
        `<p>${L(
            'W projekcie rozważamy przetestowanie platformy z przykładowymi zgłoszeniami oraz możliwość przyszłego skalowania na inne uczelnie. Na obecnym etapie nie jest to system wdrożony ani formalnie zatwierdzona współpraca.',
            'The concept proposes testing sample reports at WSB Merito and potentially scaling to other institutions. It is not yet deployed or an officially confirmed partnership.'
        )}</p>` +
        `${heroButton('contact', L('Skontaktuj się z zespołem', 'Contact the project team'), 'arrow', 'outline')}` +
        `</section>` +
        `</div>` +
        `</div>`
    )
}

// ============================================================================
// 13. REGULAMIN I DOKUMENTY
// ============================================================================

const policies = [
    ['platform', 'Regulamin platformy', 'Platform rules', 'Lumio to koncepcja usługi dla społeczności akademickiej. Docelowy regulamin określi cele, zakres, zasady dostępu i obowiązki organizatora. W tej wersji brak możliwości przekazania rzeczywistego zgłoszenia.', 'Lumio is a service concept for the academic community. Final rules would define its purpose, scope, access and operator duties. This version does not accept real reports.'],
    ['reporting', 'Zasady zgłaszania incydentów', 'Reporting procedure', 'Zgłoszenie może być anonimowe albo imienne. Do opisu można dołączyć materiały, ale nie są one obowiązkowe. Brak dowodów nie oznacza automatycznego odrzucenia zgłoszenia. Zgłoszenie nie przesądza o odpowiedzialności wskazanej osoby.', 'Reports may be anonymous or identified. Supporting materials are optional. Lack of evidence does not automatically invalidate a report. A report does not establish guilt.'],
    ['ethics', 'Kodeks etyczny', 'Ethics code', 'Zasady opierają się zarówno na przepisach, jak i jawnych wartościach: szacunku, równości, godności, uczciwości, odpowiedzialności i bezstronności.', 'Principles are based on legal requirements and publicly stated values: respect, equality, dignity, integrity, accountability and impartiality.'],
    ['privacy', 'Prywatność i RODO', 'Privacy and GDPR', 'Docelowe wdrożenie będzie wymagało określenia administratora i podstaw przetwarzania, celów, zakresu danych, retencji, zabezpieczeń, obowiązku informacyjnego oraz analizy ryzyka. Zbieranie danych musi być celowe i ograniczone do niezbędnego minimum. Anonimowy formularz nie daje gwarancji pełnej anonimowości, gdy opis ujawnia tożsamość.', 'A live system must define the data controller, legal bases, purposes, retention, safeguards, notice obligations and risk assessment. Only necessary data should be collected. An anonymous form cannot guarantee anonymity if descriptions identify people.'],
    ['procedure', 'Bezstronne rozpatrywanie', 'Impartial case handling', 'Przewidujemy weryfikację przez osoby uprawnione, możliwość komunikacji z osobą zgłaszającą, rzetelne dokumentowanie i adekwatne działania. Osoba powiązana ze sprawą nie może jej rozpatrywać.', 'The proposed workflow involves authorized review, safe follow-up, documented decisions and proportionate action. Anyone with a conflict of interest must be recused.'],
    ['committee', 'Niezależna komisja', 'Independent review panel', 'W poważnych sprawach lub przy konflikcie interesów przewidujemy komisję przedstawicieli społeczności akademickiej, działającą poufnie i bez udziału osób powiązanych z daną sprawą. Jej kompetencje wymagają zatwierdzenia w procedurach uczelni.', 'For serious cases or conflicts of interest, an independent group of academic representatives could review cases confidentially, with recusal. Its authority would need formal university approval.'],
    ['retaliation', 'Ochrona stron i przeciwdziałanie odwetowi', 'Protection against retaliation', 'Należy chronić osoby zgłaszające w dobrej wierze oraz prawa osób, których dotyczą zgłoszenia. Zgłoszenia niepotwierdzone nie są automatycznie zgłoszeniami świadomie fałszywymi.', 'Good-faith reporters and people named in reports deserve protection. Unsubstantiated reports must not automatically be classified as knowingly false.'],
    ['accessibility', 'Dostępność i ciasteczka', 'Accessibility and cookies', 'Celem projektu jest WCAG 2.2 AA, obsługa klawiatury i czytników ekranu. W demonstracji nie stosujemy reklamowych narzędzi śledzących, nie utrwalamy danych zgłoszeń i nie zapisujemy ciasteczek analitycznych.', 'The accessibility target is WCAG 2.2 AA with keyboard and screen-reader support. This demo uses no advertising trackers, analytics cookies or persistent report storage.']
];

function rules() {
    return (
        `<div class="page">` +
        `${pageHero(L('Dokumenty i zasady', 'Documents and policies'), L(
            'Przejrzyste zasady <span class="gradient-text">budują zaufanie.</span>',
            'Clear policies <span class="gradient-text">build trust.</span>'
        ), L(
            'Regulamin i procedury wymagają konsultacji prawnej oraz zatwierdzenia przed uruchomieniem rzeczywistej usługi.',
            'The documents below are drafts and require legal review and formal approval before a real launch.'
        ))}` +
        `<div class="container inner">` +
        `<div class="subtle-banner warning" style="margin-bottom:28px">` +
        `<strong>${L('Projekt do weryfikacji prawnej:', 'Draft pending legal review:')}</strong>` +
        ` ${L(
            'Poniższe opisy nie stanowią obowiązującego regulaminu WSB Merito ani kompletnej polityki RODO.',
            'These are not official WSB Merito policies or a complete GDPR notice.'
        )}` +
        `</div>` +
        `<div class="policy-layout">` +
        `<nav class="policy-sidebar" aria-label="${L('Spis treści dokumentów', 'Document contents')}">` +
        `<strong>${L('Spis treści', 'Contents')}</strong>` +
        `${policies.map(p => `<button data-action="policy-scroll" data-id="${p[0]}">${L(p[1], p[2])}</button>`).join('')}` +
        `</nav>` +
        `<div>` +
        `${policies.map((p, i) => (
            `<section id="policy-${p[0]}" class="policy-section">` +
            `<div class="eyebrow">${String(i + 1).padStart(2, '0')} / ${L('Projekt', 'Draft')}</div>` +
            `<h2>${L(p[1], p[2])}</h2>` +
            `<p>${L(p[3], p[4])}</p>` +
            `</section>`
        )).join('')}` +
        `<a href="#/contact" class="btn btn-outline">${L('Pytania o regulamin', 'Questions about policies')} ${icon('arrow', 16)}</a>` +
        `</div>` +
        `</div>` +
        `</div>` +
        `</div>`
    )
}

// ============================================================================
// 14. FAQ I KONTAKT
// ============================================================================

const faqs = [
    ['Czy mogę zgłosić incydent anonimowo?', 'Can I report anonymously?', 'Tak, taki tryb jest przewidziany. Nie podawaj jednak danych identyfikujących w treści ani metadanych załączników. Pełna anonimowość wymaga odpowiednich zabezpieczeń technicznych w realnym wdrożeniu.', 'Yes, the intended workflow supports anonymous reporting. Avoid identifying details in descriptions or attachments. Actual anonymity requires verified safeguards.'],
    ['Kto będzie miał dostęp do zgłoszenia?', 'Who can access my report?', 'W docelowym systemie tylko osoby z wyraźnym upoważnieniem i odpowiednimi uprawnieniami. W obecnym prototypie zgłoszenia nie opuszczają przeglądarki.', 'In a deployed system, only expressly authorized staff. In this demo, nothing leaves your browser.'],
    ['Czy muszę posiadać dowody?', 'Do I need evidence?', 'Nie. Brak dowodów nie oznacza automatycznego odrzucenia. Można przekazać znane fakty, także gdy daty są przybliżone.', 'No. Lack of evidence does not automatically invalidate a report. You can share what you know, even if dates are approximate.'],
    ['Czy mogę zgłosić sytuację jako świadek?', 'May I report as a witness?', 'Tak. Formularz przewiduje zgłoszenie jako osoba poszkodowana, świadek lub osoba trzecia.', 'Yes. The form supports affected persons, witnesses and third-party reporters.'],
    ['Jak sprawdzić status zgłoszenia?', 'How do I check status?', 'Za pomocą numeru zgłoszenia i poufnego kodu otrzymanego po wysłaniu. W demonstracji dane działają tylko w bieżącej sesji.', 'Use the case number and private code provided on submission. In the demo, access works only within the current tab session.'],
    ['Co wydarzy się po wysłaniu?', 'What happens after submitting?', 'Docelowo zgłoszenie przejdzie weryfikację i zostanie rozpatrzone zgodnie z procedurą. Ta wersja generuje tylko przykładowy numer.', 'A live submission would be reviewed under defined procedures. This version only generates a sample number.'],
    ['Jak chronione są moje dane?', 'How are personal data protected?', 'Projekt zakłada minimalizację danych, szyfrowanie, ograniczenie uprawnień i retencję. Przed rzeczywistym wdrożeniem wymagane są testy i przegląd RODO.', 'The proposal includes data minimization, encryption, access control and retention rules. Testing and GDPR review are needed before launch.'],
    ['Czy mogę uzyskać wsparcie bez zgłoszenia?', 'Can I get support without reporting?', 'Tak. Numery zewnętrzne i informacje o wsparciu są dostępne niezależnie od formularza.', 'Yes. External hotlines and support information are available without making a report.'],
    ['Co, jeśli obawiam się odwetu?', 'What if I fear retaliation?', 'W założeniach projektu przewidziano zasady ochrony i poufności oraz przeciwdziałania działaniom odwetowym. Nie obiecujemy gwarancji bezpieczeństwa w prototypie.', 'The proposed procedures address confidentiality and protection from retaliation. The prototype cannot guarantee safety in real situations.'],
    ['Jak rozpatrywane są konflikty interesów?', 'How are conflicts of interest handled?', 'Osoby powiązane ze sprawą powinny zostać wyłączone. Poważne sprawy mogą trafić do niezależnej komisji według zatwierdzonych zasad.', 'Conflicted reviewers should be recused. Serious matters may be referred to an independent panel under approved rules.']
];

function faqSection() {
    return `<div class="gap12">${faqs.map((f, i) => (
        `<div class="accordion">` +
        `<button data-action="faq" data-index="${i}" aria-expanded="${state.faqOpen.has(i)}">${L(f[0], f[1])} ${icon('chevron', 17)}</button>` +
        `${state.faqOpen.has(i) ? `<div class="answer">${L(f[2], f[3])}</div>` : ''}` +
        `</div>`
    )).join('')}</div>`
}

function contact() {
    return (
        `<div class="page">` +
        `${pageHero(L('Kontakt i FAQ', 'Contact and FAQ'), L(
            'Masz pytanie? <span class="gradient-text">Porozmawiajmy.</span>',
            'Have a question? <span class="gradient-text">Let’s talk.</span>'
        ), L(
            'Napisz do zespołu projektowego Lumio. W sprawach wymagających pilnego wsparcia skorzystaj z dostępnych numerów pomocowych.',
            'Contact the Lumio project team. For urgent support, use the listed external support lines.'
        ))}` +
        `<div class="container inner">` +
        `<div class="contact-grid">` +
        `<div>` +
        `<div class="eyebrow">${L('Kontakt z zespołem', 'Project team contact')}</div>` +
        `<h2>${L('Jesteśmy otwarci na rozmowę.', 'We welcome questions.')}</h2>` +
        `<p>${L(
            'Możesz przesłać pytanie o projekt, działanie platformy lub współpracę. Nie używaj tego formularza do podawania szczegółów wrażliwego zgłoszenia.',
            'You can ask about the concept, its functionality or potential cooperation. Do not use this form to share sensitive case details.'
        )}</p>` +
        `<div class="subtle-banner warning">${L(
            'Brak aktywnej skrzynki pocztowej Lumio. Formularz poniżej jedynie symuluje wysłanie.',
            'Lumio does not have a live inbox. The form below only simulates a submission.'
        )}</div>` +
        `</div>` +
        `<form class="pane" data-form="contact">` +
        `<div class="form-grid">` +
        `<div class="field">` +
        `<label for="contact-name">${L('Imię (opcjonalne)', 'Name (optional)')}</label>` +
        `<input id="contact-name" name="name"/>` +
        `</div>` +
        `<div class="field">` +
        `<label for="contact-email">E-mail *</label>` +
        `<input id="contact-email" name="email" type="email" required/>` +
        `</div>` +
        `<div class="field full">` +
        `<label for="contact-subject">${L('Temat', 'Subject')} *</label>` +
        `<input id="contact-subject" name="subject" required />` +
        `</div>` +
        `<div class="field full">` +
        `<label for="contact-message">${L('Wiadomość', 'Message')} *</label>` +
        `<textarea id="contact-message" name="message" required placeholder="${L('Bez danych wrażliwych i szczegółów incydentów', 'Please avoid sensitive data and incident details')}"></textarea>` +
        `</div>` +
        `<div class="full">` +
        `<button type="submit" class="btn btn-primary">${L('Wyślij demonstrację', 'Simulate sending')} ${icon('arrow', 15)}</button>` +
        `</div>` +
        `</div>` +
        `</form>` +
        `</div>` +
        `<section class="section">` +
        `<div class="section-head">` +
        `<div class="eyebrow">FAQ</div>` +
        `<h2>${L(
            'Najczęstsze <span class="gradient-text">pytania.</span>',
            'Frequently asked <span class="gradient-text">questions.</span>'
        )}</h2>` +
        `</div>` +
        `${faqSection()}` +
        `</section>` +
        `</div>` +
        `</div>`
    )
}

// ============================================================================
// 15. SUGESTIE I POZYTYWNE DOŚWIADCZENIA
// ============================================================================

function community(type) {
    const positive = type === 'positive';
    return (
        `<div class="page">` +
        `${pageHero(L('Współtwórz lepszą uczelnię', 'Build a better campus'), positive ? L(
            'Doceniaj to, <span class="gradient-text">co dobre.</span>',
            'Celebrate <span class="gradient-text">what works.</span>'
        ) : L(
            'Masz pomysł na <span class="gradient-text">dobrą zmianę?</span>',
            'Have an idea for <span class="gradient-text">positive change?</span>'
        ), positive ? L(
            'Pozytywne doświadczenia są ważne dla budowania kultury wzajemnego szacunku.',
            'Positive experiences help create a culture of mutual respect.'
        ) : L(
            'Podziel się pomysłem, który może poprawić codzienne funkcjonowanie uczelni.',
            'Share a practical idea to improve everyday university life.'
        ))}` +
        `<section class="inner">` +
        `<div class="container" style="max-width:830px">` +
        `<div class="subtle-banner warning" style="margin-bottom:22px">${L(
            'Formularz demonstracyjny. Wysłane informacje nie są publikowane ani nigdzie przekazywane.',
            'Demonstration form. Messages are not published or sent anywhere.'
        )}</div>` +
        `<form class="form-panel" data-form="${positive ? 'positive' : 'suggest'}">` +
        `<h2>${positive ? L('Pozytywne doświadczenie', 'A positive experience') : L('Zaproponuj zmianę', 'Suggest an improvement')}</h2>` +
        `<div class="gap20">` +
        `${!positive ? (
            `<div class="field">` +
            `<label for="idea-cat">${L('Kategoria', 'Category')} *</label>` +
            `<select id="idea-cat" name="category" required>${optionsHTML([
                ['classes', 'Organizacja zajęć', 'Class scheduling'],
                ['communication', 'Komunikacja', 'Communication'],
                ['access', 'Dostępność', 'Accessibility'],
                ['integration', 'Integracja', 'Integration'],
                ['safety', 'Bezpieczeństwo', 'Safety'],
                ['facilities', 'Warunki studiowania', 'Campus facilities'],
                ['other', 'Inne', 'Other']
            ])}</select>` +
            `</div>`
        ) : ''}` +
        `<div class="field">` +
        `<label for="idea-desc">${positive ? L('Co dobrego się wydarzyło?', 'What went well?') : L('Opis potrzeby lub problemu', 'What could be improved?')} *</label>` +
        `<textarea id="idea-desc" name="description" required></textarea>` +
        `</div>` +
        `${!positive ? (
            `<div class="field">` +
            `<label for="idea-solution">${L('Proponowane rozwiązanie', 'Suggested solution')} *</label>` +
            `<textarea id="idea-solution" name="solution" required></textarea>` +
            `</div>`
        ) : ''}` +
        `<label class="checkbox-line">` +
        `<input type="checkbox" name="anon" checked/>` +
        ` ${L(
            'Chcę pozostać anonimowo (nie podaję danych kontaktowych)',
            'I prefer to remain anonymous (no contact details)'
        )}` +
        `</label>` +
        `<div class="field">` +
        `<label for="idea-email">${L('Kontakt e-mail (opcjonalny)', 'Contact email (optional)')}</label>` +
        `<input id="idea-email" type="email" name="email"/>` +
        `</div>` +
        `<button class="btn btn-primary" type="submit">${L('Wyślij przykład', 'Submit sample')} ${icon('arrow', 15)}</button>` +
        `</div>` +
        `</form>` +
        `</div>` +
        `</section>` +
        `</div>`
    )
}

// ============================================================================
// 16. PANEL ADMINISTRACYJNY
// ============================================================================

function admin() {
    const cases = state.adminCases.filter(x => state.adminFilter === 'all' || String(x.status) === state.adminFilter);
    return (
        `<div class="page">` +
        `${pageHero(L('Panel administracyjny · tylko demo', 'Admin console · demo only'), L(
            'Przejrzysty proces, <span class="gradient-text">bezstronne decyzje.</span>',
            'Transparent process, <span class="gradient-text">impartial review.</span>'
        ), L(
            'Przykładowa makieta panelu przyszłego zespołu rozpatrującego zgłoszenia. Nie jest to zabezpieczony system produkcyjny.',
            'A prototype dashboard for future authorized case reviewers. It is not a secure production system.'
        ))}` +
        `<div class="container inner">` +
        `<div class="subtle-banner warning" style="margin-bottom:25px">${L(
            'Panel używa wyłącznie fikcyjnych spraw. Dostęp w tym prototypie jest publiczny — nie służy do obsługi rzeczywistych zgłoszeń.',
            'Only fictional cases are shown. This prototype is publicly accessible and is not suitable for real reports.'
        )}</div>` +
        `<div class="stats">` +
        `<div class="stat">` +
        `<b>${state.adminCases.length}</b>` +
        `<span>${L('Fikcyjne zgłoszenia', 'Fictional cases')}</span>` +
        `</div>` +
        `<div class="stat">` +
        `<b>${state.adminCases.filter(x => x.status < 6).length}</b>` +
        `<span>${L('W trakcie symulacji', 'In demo review')}</span>` +
        `</div>` +
        `<div class="stat">` +
        `<b>${state.adminCases.filter(x => x.recused).length}</b>` +
        `<span>${L('Wyłączenia z powodu konfliktu', 'Conflict-of-interest recusals')}</span>` +
        `</div>` +
        `</div>` +
        `<div class="pane top48">` +
        `<div class="space-between">` +
        `<div>` +
        `<div class="eyebrow">${L('Przegląd spraw', 'Case overview')}</div>` +
        `<h3>${L('Lista przykładowych zgłoszeń', 'Sample reports')}</h3>` +
        `</div>` +
        `<div class="field">` +
        `<label for="admin-filter">${L('Filtruj po statusie', 'Filter by status')}</label>` +
        `<select id="admin-filter">` +
        `<option value="all">${L('Wszystkie', 'All')}</option>` +
        `${statuses.map((s, i) => `<option value="${i}" ${state.adminFilter === String(i) ? 'selected' : ''}>${L(...s)}</option>`).join('')}` +
        `</select>` +
        `</div>` +
        `</div>` +
        `<div class="overflow">` +
        `<table class="admin-table">` +
        `<thead>` +
        `<tr>` +
        `<th>${L('Sprawa', 'Case')}</th>` +
        `<th>${L('Kategoria', 'Category')}</th>` +
        `<th>${L('Status', 'Status')}</th>` +
        `<th>${L('Konflikt interesów', 'Conflict of interest')}</th>` +
        `<th>${L('Działanie', 'Action')}</th>` +
        `</tr>` +
        `</thead>` +
        `<tbody>${cases.map(c => (
            `<tr>` +
            `<td>` +
            `<strong>${c.id}</strong>` +
            `</td>` +
            `<td>${escapeHTML(c.category)}</td>` +
            `<td>` +
            `<select data-admin-status="${c.id}" aria-label="${L('Zmień status', 'Change status')} ${c.id}">${statuses.map((s, i) => `<option value="${i}" ${c.status === i ? 'selected' : ''}>${L(...s)}</option>`).join('')}</select>` +
            `</td>` +
            `<td>${c.recused ? L('Wyłączono osobę powiązaną', 'Reviewer recused') : L('Brak zgłoszenia konfliktu', 'No conflict noted')}</td>` +
            `<td>` +
            `<button class="btn btn-soft btn-sm" data-action="admin-recuse" data-case="${c.id}">${c.recused ? L('Przywróć demo', 'Reset recusal') : L('Wyłącz osobę', 'Recuse reviewer')}</button>` +
            `</td>` +
            `</tr>`
        )).join('')}</tbody>` +
        `</table>` +
        `</div>` +
        `</div>` +
        `<section class="section">` +
        `<div class="cards3">` +
        `<article class="content-card">` +
        `${icon('lock', 26)}` +
        `<h3>${L('Role i uprawnienia', 'Roles and permissions')}</h3>` +
        `<p>${L(
            'Docelowo administratorzy i komisja powinni mieć oddzielne uprawnienia, MFA i pełny dziennik działań.',
            'Production administrators and reviewers need role controls, MFA and audit logs.'
        )}</p>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('scale', 26)}` +
        `<h3>${L('Niezależna komisja', 'Independent panel')}</h3>` +
        `<p>${L(
            'Poważne sprawy kierowane do uprawnionej komisji z ochroną poufności i bezstronności.',
            'Serious cases referred to an authorized panel with confidentiality and recusal safeguards.'
        )}</p>` +
        `</article>` +
        `<article class="content-card">` +
        `${icon('file', 26)}` +
        `<h3>${L('Anonimowe statystyki', 'Anonymous statistics')}</h3>` +
        `<p>${L(
            'Zagregowane raporty bez możliwości identyfikacji zgłaszających i przy ochronie małych grup.',
            'Aggregated insights designed to avoid identifying reporters or small groups.'
        )}</p>` +
        `</article>` +
        `</div>` +
        `</section>` +
        `</div>` +
        `</div>`
    )
}

// ============================================================================
// 17. OKNA MODALNE
// ============================================================================

function courseModal(index) {
    const c = courses[index];
    if (!c) return '';
    const isPL = state.lang === 'pl';
    return (
        `<div class="modal-backdrop" role="presentation">` +
        `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">` +
        `<div class="space-between">` +
        `<span class="eyebrow">${L('Materiał edukacyjny · zapowiedź', 'Learning resource · preview')}</span>` +
        `<button class="btn btn-soft btn-sm" data-action="close-modal" aria-label="${L('Zamknij', 'Close')}">${icon('x', 16)}</button>` +
        `</div>` +
        `<img src="assets/${c[1]}.webp" alt="" style="height:110px;width:115px;object-fit:cover;border-radius:18px;mix-blend-mode:multiply;margin-bottom:15px"/>` +
        `<h2 id="course-modal-title">${L(c[2], c[3])}</h2>` +
        `<p>${L(c[4], c[5])}</p>` +
        `<div class="flow">` +
        `<span class="pill">${c[6]} min</span>` +
        `<span class="pill">${L('Materiał planowany', 'Planned resource')}</span>` +
        `</div>` +
        `<hr/>` +
        `<h3>${L('Czego ma uczyć ten materiał?', 'Intended learning outcomes')}</h3>` +
        `<p>${c[0] === 'reviewer' ? L(
            'Rozpoznawania konfliktów interesów, zachowania neutralności, dokumentowania sprawy i ochrony danych wszystkich stron.',
            'Recognizing conflicts, maintaining neutrality, recording case decisions and protecting all parties’ information.'
        ) : c[0] === 'faculty' ? L(
            'Rozpoznawania ryzyka nierównego traktowania i stosowania profesjonalnej komunikacji w sytuacjach trudnych.',
            'Recognizing unequal-treatment risks and communicating professionally in difficult situations.'
        ) : L(
            'Rozpoznawania zachowań niepożądanych, stawiania granic, bezpiecznego zbierania informacji i wyboru odpowiedniego wsparcia.',
            'Recognizing misconduct, setting boundaries, documenting safely and seeking appropriate help.'
        )}</p>` +
        `<div class="subtle-banner">${L(
            'Pełna lekcja, quiz i materiały do pobrania są przewidziane na dalszy etap projektu.',
            'The full lesson, quiz and downloads are planned for later development.'
        )}</div>` +
        `<div class="modal-buttons">` +
        `<button class="btn btn-primary" data-action="close-modal">${L('Rozumiem', 'Got it')}</button>` +
        `</div>` +
        `</div>` +
        `</div>`
    )
}

function renderModal() {
    $('#modal-root').innerHTML = state.modal === 'terms' ? termsModal() : typeof state.modal === 'string' && state.modal.startsWith('course:') ? courseModal(Number(state.modal.split(':')[1])) : ''
}

// ============================================================================
// 18. RENDEROWANIE I NAWIGACJA
// ============================================================================

// Twarde spacje: łączy jednoliterowe wyrazy (a, i, o, u, w, z) oraz grupy cyfr z następnym słowem
const NBSP = ' ';
const NBSP_RE = /(^|[\s(„"])([aiouwzAIOUWZ]) /g;
function hardSpaces(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        let t = n.nodeValue, prev;
        do { prev = t; t = t.replace(NBSP_RE, '$1$2' + NBSP) } while (t !== prev);
        t = t.replace(/(\d) (?=\d)/g, '$1' + NBSP);
        if (t !== n.nodeValue) n.nodeValue = t;
    }
}
new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType === 1) hardSpaces(n); else if (n.nodeType === 3 && n.parentNode) hardSpaces(n.parentNode)
}))).observe(document.body, { childList: true, subtree: true });

function render() {
    document.documentElement.lang = state.lang;
    document.title = 'Lumio — ' + (state.lang === 'pl' ? 'Twój głos ma znaczenie' : 'Your voice brings change');
    renderHeader();
    const views = {
        home,
        report,
        status: statusPage,
        support,
        education,
        about,
        rules,
        contact,
        suggest: () => community('suggest'),
        positive: () => community('positive'),
        admin
    };
    $('#app').innerHTML = (views[state.route] || home)();
    renderFooter();
    renderModal()
}

function navigate() {
    const route = location.hash.startsWith('#/') ? location.hash.slice(2).split(/[/?#]/)[0] : 'home';
    if (!['home', 'report', 'status', 'support', 'education', 'about', 'rules', 'contact', 'suggest', 'positive', 'admin'].includes(route)) state.route = 'home'; else state.route = route;
    state.mobile = false;
    state.modal = null;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' })
}

// ============================================================================
// 19. POWIADOMIENIA I OBSŁUGA DANYCH
// ============================================================================

let toastTimer;

function toast(message) {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 4200)
}

function updateReportField(target) {
    if (target.hasAttribute('data-report-field')) {
        state.report[target.name] = target.value;
        if (target.name === 'identityRole' && state.reportStep === 1 || target.name === 'frequency' && state.reportStep === 2) render()
    }
}

function addFiles(files) {
    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const MAX = 5 * 1024 * 1024;
    let rejected = false;
    for (const f of files) {
        if (f.size > MAX || (!allowed.includes(f.type) && !/[.](png|jpe?g|webp|pdf|txt|docx?)$/i.test(f.name))) {
            rejected = true;
            continue
        }
        if (state.files.length < 5) state.files.push({
            name: f.name,
            size: f.size,
            type: f.type
        }); else rejected = true
    }
    render();
    if (rejected) toast(L(
        'Maksymalnie 5 plików, do 5 MB każdy, tylko dozwolone formaty.',
        'Maximum 5 files, 5 MB each, in allowed formats.'
    ))
}

function resetReport() {
    state.reporting = false;
    state.reportStep = 1;
    state.accepted = false;
    state.modal = null;
    state.files = [];
    state.report = Object.fromEntries(Object.keys(state.report).map(k => [k, '']));
    state.anon = true;
    render()
}

// ============================================================================
// 20. OBSŁUGA ZDARZEŃ UŻYTKOWNIKA
// ============================================================================

document.addEventListener('click', ev => {
    const b = ev.target.closest('[data-action]');
    if (!b) return;
    const a = b.dataset.action;
    if (a === 'toggle-lang') {
        state.lang = state.lang === 'pl' ? 'en' : 'pl';
        render();
        return
    }
    if (a === 'mobile') {
        state.mobile = !state.mobile;
        renderHeader();
        return
    }
    if (a === 'exit') {
        window.location.replace('https://www.wikipedia.org/');
        return
    }
    if (a === 'start-report') {
        state.modal = 'terms';
        renderModal();
        setTimeout(() => $('#modal-title')?.focus?.(), 0);
        return
    }
    if (a === 'close-modal') {
        state.modal = null;
        renderModal();
        return
    }
    if (a === 'accept-terms') {
        if (!state.accepted) return;
        state.modal = null;
        state.reporting = true;
        state.reportStep = 1;
        render();
        window.scrollTo(0, 0);
        return
    }
    if (a === 'quit-report') {
        resetReport();
        return
    }
    if (a === 'prev-report') {
        state.reportStep = Math.max(1, state.reportStep - 1);
        render();
        window.scrollTo(0, 0);
        return
    }
    if (a === 'edit-report') {
        state.reportStep = Number(b.dataset.step);
        render();
        window.scrollTo(0, 0);
        return
    }
    if (a === 'remove-file') {
        state.files.splice(Number(b.dataset.index), 1);
        render();
        return
    }
    if (a === 'copy-access') {
        const c = state.completedCase;
        if (!c) return;
        const value = L('Numer zgłoszenia: ', 'Case number: ') + c.id + '\n' + L('Kod: ', 'Code: ') + c.code;
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(value).then(() => toast(L('Skopiowano dane dostępu.', 'Credentials copied.'))).catch(() => window.prompt(L('Skopiuj dane:', 'Copy the details:'), value))
        } else window.prompt(L('Skopiuj dane:', 'Copy the details:'), value);
        return
    }
    if (a === 'sample-status') {
        state.statusCase = {
            id: 'LM-2026-DEMO',
            code: 'LUMIO-DEMO',
            created: '26.11.2026',
            status: 2
        };
        state.statusError = '';
        render();
        return
    }
    if (a === 'reset-status') {
        state.statusCase = null;
        render();
        return
    }
    if (a === 'edu-filter') {
        state.eduFilter = b.dataset.filter;
        render();
        return
    }
    if (a === 'open-course') {
        state.modal = 'course:' + b.dataset.index;
        renderModal();
        return
    }
    if (a === 'policy-scroll') {
        document.getElementById('policy-' + b.dataset.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return
    }
    if (a === 'faq') {
        let idx = Number(b.dataset.index);
        state.faqOpen.has(idx) ? state.faqOpen.delete(idx) : state.faqOpen.add(idx);
        render();
        return
    }
    if (a === 'admin-recuse') {
        let c = state.adminCases.find(x => x.id === b.dataset.case);
        if (c) {
            c.recused = !c.recused;
            if (c.recused) {
                c.status = 4;
                c.owner = 'Niezależna komisja'
            } else {
                c.status = 1;
                c.owner = 'Zespół demonstracyjny'
            }
            render();
            toast(L('Zmieniono fikcyjny stan sprawy.', 'Sample case updated.'))
        }
        return
    }
});

document.addEventListener('input', ev => {
    const el = ev.target;
    if (el.hasAttribute('data-report-field')) {
        state.report[el.name] = el.value;
        return
    }
    if (el.id === 'course-search') {
        state.eduQuery = el.value;
        const grid = $('#course-grid');
        if (grid) grid.innerHTML = courseCards()
    }
});

document.addEventListener('change', ev => {
    const el = ev.target;
    if (el.name === 'anonymous-mode') {
        state.anon = el.value === 'yes';
        render();
        return
    }
    if (el.id === 'accept-terms') {
        state.accepted = el.checked;
        const btn = document.querySelector('[data-action="accept-terms"]');
        if (btn) btn.disabled = !state.accepted;
        return
    }
    if (el.hasAttribute('data-report-field')) {
        updateReportField(el);
        return
    }
    if (el.id === 'report-files') {
        addFiles(el.files);
        return
    }
    if (el.id === 'admin-filter') {
        state.adminFilter = el.value;
        render();
        return
    }
    if (el.hasAttribute('data-admin-status')) {
        const c = state.adminCases.find(x => x.id === el.dataset.adminStatus);
        if (c) {
            c.status = Number(el.value);
            render();
            toast(L('Zmieniono status przykładowej sprawy.', 'Sample case status changed.'))
        }
    }
});

document.addEventListener('dragover', ev => {
    const drop = ev.target.closest('[data-dropzone]');
    if (!drop) return;
    ev.preventDefault();
    drop.classList.add('dragging')
});

document.addEventListener('dragleave', ev => {
    const drop = ev.target.closest('[data-dropzone]');
    if (drop) drop.classList.remove('dragging')
});

document.addEventListener('drop', ev => {
    const drop = ev.target.closest('[data-dropzone]');
    if (!drop) return;
    ev.preventDefault();
    drop.classList.remove('dragging');
    addFiles(ev.dataTransfer.files)
});

document.addEventListener('submit', ev => {
    const form = ev.target.closest('form[data-form]');
    if (!form) return;
    ev.preventDefault();
    const kind = form.dataset.form;
    if (kind === 'report-identity') {
        if (!form.reportValidity()) return;
        state.reportStep = 2;
        render();
        window.scrollTo(0, 0);
        return
    }
    if (kind === 'report-incident') {
        if (!form.reportValidity()) return;
        state.reportStep = 3;
        render();
        window.scrollTo(0, 0);
        return
    }
    if (kind === 'report-review') {
        submitCase();
        return
    }
    if (kind === 'check-status') {
        let id = String(form.querySelector('[name="case-number"]').value).trim().toUpperCase(), code = String(form.querySelector('[name="case-code"]').value).trim().toUpperCase();
        let c = id === 'LM-2026-DEMO' && code === 'LUMIO-DEMO' ? {
            id,
            code,
            created: '26.11.2026',
            status: 2
        } : state.cases.get(id);
        if (c && c.code === code) {
            state.statusCase = c;
            state.statusError = ''
        } else state.statusError = L('Nie znaleziono sprawy lub kod jest nieprawidłowy.', 'Case not found or invalid access code.');
        render();
        return
    }
    if (kind === 'case-add') {
        toast(L(
            'Dodano przykładową notatkę. Nie została zapisana ani wysłana.',
            'Demo note acknowledged; it was not saved or sent.'
        ));
        form.reset();
        return
    }
    if (['booking', 'contact', 'positive', 'suggest'].includes(kind)) {
        toast(L(
            'Dziękujemy! Formularz demonstracyjny został sprawdzony. Niczego nie wysłano.',
            'Thanks! The demo form was validated. Nothing was sent.'
        ));
        form.reset();
        return
    }
});

window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#/')) navigate()
});

window.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && state.modal) {
        state.modal = null;
        renderModal()
    }
});

// ============================================================================
// 21. URUCHOMIENIE APLIKACJI
// ============================================================================

state.cases.set('LM-2026-DEMO', {
    id: 'LM-2026-DEMO',
    code: 'LUMIO-DEMO',
    created: '26.11.2026',
    status: 2
});

navigate();

