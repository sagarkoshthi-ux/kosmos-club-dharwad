// Shared helpers and the page shell for the Kosmos Club site.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ---------- Club settings: fill these in when the club confirms them ---------- */
export const CLUB = {
  phoneDisplay: '0836 244 1720',
  phoneHref: 'tel:+918362441720',
  whatsapp: '',        // e.g. '919876543210' (country code, no +). Empty = buttons go to the enquiry form.
  email: '',           // e.g. 'office@kosmosclub.in'
  facebook: '',        // full URL
  instagram: '',       // full URL
  mapsQuery: 'Kosmos Club, Court Road, Line Bazar, Dharwad, Karnataka 580001',
};
export const waHref = (msg = 'Hello Kosmos Club, I would like to know more.') =>
  CLUB.whatsapp ? `https://wa.me/${CLUB.whatsapp}?text=${encodeURIComponent(msg)}` : 'contact.html#enquire';
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CLUB.mapsQuery)}`;

/* ---------- Bilingual text ---------- */
export const t = (en, kn) => `<span data-en>${en}</span><span lang="kn">${kn ?? en}</span>`;
export const tbc = (en, kn) => `<mark class="tbc" title="To be confirmed by the club">${t(en, kn)}</mark>`;

/* ---------- Icons ---------- */
const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
export const I = {
  arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  ne: sv('<path d="M7 17L17 7M8 7h9v9"/>'),
  left: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  right: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  down: sv('<path d="M6 9l6 6 6-6"/>'),
  phone: sv('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
  wa: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>`,
  mail: sv('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  pin: sv('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>`,
  close: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  fb: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>`,
  ig: sv('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'),
  paddle: sv('<circle cx="9.5" cy="9.5" r="6.5"/><path d="M14 14l6 6"/><circle cx="19" cy="5" r="1.6" fill="currentColor"/>'),
  family: sv('<circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="6" r="2.5"/><circle cx="12" cy="12" r="2"/><path d="M4 21v-5a4 4 0 0 1 8 0M12 21v-3M12 16a4 4 0 0 1 8 0v5"/>'),
  people: sv('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
  trophy: sv('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>'),
  dumbbell: sv('<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>'),
  cue: sv('<circle cx="7" cy="17" r="3.5"/><circle cx="15.5" cy="17" r="3.5"/><path d="M3 4l14 9"/>'),
  calendar: sv('<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>'),
  doc: sv('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>'),
};

/* ---------- Logo (inline, currentColor, unique ids) ---------- */
const logoSrc = (f) => fs.readFileSync(path.join(ROOT, 'assets/logo', f), 'utf8').replace(/<title>[^<]*<\/title>/, '');
let uid = 0;
export function logo(kind, cls = '', label = 'Kosmos Club') {
  uid++;
  return logoSrc(`kosmos-${kind}-current.svg`)
    .replace(/id="([^"]+)"/g, `id="$1-${uid}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${uid})`)
    .replace('<svg ', `<svg class="${cls}" `).replace(/aria-label="[^"]*"/, `aria-label="${label}"`);
}

/* ---------- Building blocks ---------- */
export const btn = (href, en, kn, { kind = '', icon = I.arrow, attrs = '' } = {}) =>
  `<a class="btn ${kind}" href="${href}" data-magnetic ${attrs}>${t(en, kn)}<span class="ic">${icon}</span></a>`;
export const marker = (letter, en, kn) => `<div class="marker"><b>${letter}</b>${t(en, kn)}</div>`;
export const img = (file, alt, { cls = '', eager = false, w = 1600, h = 1067 } = {}) =>
  `<img src="assets/img/${file}" alt="${alt}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" class="${cls}">`;
export const video = (file, poster, { id = '', cls = '' } = {}) =>
  `<video ${id ? `id="${id}"` : ''} class="${cls}" src="assets/video/${file}" poster="assets/img/${poster}" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>`;

/* ---------- Navigation ---------- */
export const NAV = [
  { href: 'index.html', en: 'Home', kn: 'ಮುಖಪುಟ', key: 'home' },
  { href: 'story.html', en: 'Our Story', kn: 'ನಮ್ಮ ಕಥೆ', key: 'story', children: [
    { href: 'story.html', en: 'Our Story', kn: 'ನಮ್ಮ ಕಥೆ', sen: '100 years in Dharwad', skn: 'ಧಾರವಾಡದಲ್ಲಿ 100 ವರ್ಷಗಳು', key: 'story' },
    { href: 'committee.html', en: 'Committee', kn: 'ಆಡಳಿತ ಮಂಡಳಿ', sen: 'Who runs the club', skn: 'ಕ್ಲಬ್ ನಡೆಸುವವರು', key: 'committee' },
  ] },
  { href: 'table-tennis.html', en: 'Table Tennis', kn: 'ಟೇಬಲ್ ಟೆನಿಸ್', key: 'tt' },
  { href: 'facilities.html', en: 'Facilities', kn: 'ಸೌಲಭ್ಯಗಳು', key: 'facilities' },
  { href: 'events.html', en: 'Events', kn: 'ಕಾರ್ಯಕ್ರಮಗಳು', key: 'events' },
  { href: 'gallery.html', en: 'Gallery', kn: 'ಗ್ಯಾಲರಿ', key: 'gallery' },
  { href: 'contact.html', en: 'Contact', kn: 'ಸಂಪರ್ಕ', key: 'contact' },
];

function header(page) {
  const links = NAV.map((n) => {
    if (n.children) {
      const cur = n.children.some((c) => c.key === page.key);
      return `<div class="nav__drop ${cur ? 'is-current' : ''}"><button type="button" aria-haspopup="true">${t(n.en, n.kn)}${I.down}</button>
        <div class="nav__menu">${n.children.map((c) => `<a href="${c.href}" ${c.key === page.key ? 'aria-current="page"' : ''}>${t(c.en, c.kn)}<small>${t(c.sen, c.skn)}</small></a>`).join('')}</div></div>`;
    }
    return `<a href="${n.href}" ${n.key === page.key ? 'aria-current="page"' : ''}>${t(n.en, n.kn)}</a>`;
  }).join('');
  return `
<header class="header" data-tone="${page.tone || 'light'}">
  <div class="wrap"><div class="header__bar">
    <a class="brand" href="index.html" aria-label="Kosmos Club, home">${logo('horizontal', 'brand__full')}${logo('monogram', 'brand__mono')}</a>
    <nav class="nav" aria-label="Main">${links}</nav>
    <div class="header__actions">
      <div class="lang" role="group" aria-label="Language / ಭಾಷೆ"><span class="lang__pill" aria-hidden="true"></span><button type="button" data-set="en" lang="en" aria-label="English">EN</button><button type="button" data-set="kn" aria-label="ಕನ್ನಡ">ಕ</button></div>
      ${btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange btn--sm' })}
      <button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-aria-en="Open menu" data-aria-kn="ಮೆನು ತೆರೆಯಿರಿ" aria-label="Open menu"><span></span><span></span></button>
    </div>
  </div></div>
</header>
<div class="menu" id="menu">
  <nav aria-label="Mobile">
    ${[...NAV.flatMap((n) => n.children ? n.children : [n]), { href: 'membership.html', en: 'Membership', kn: 'ಸದಸ್ಯತ್ವ' }].map((n, i) => `<a href="${n.href}"><small>0${i + 1}</small>${t(n.en, n.kn)}</a>`).join('')}
  </nav>
  <div class="row mt-m">${btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' })}${btn(CLUB.phoneHref, 'Call the Club', 'ಕರೆ ಮಾಡಿ', { kind: 'btn--light', icon: I.phone })}</div>
</div>`;
}

function footer() {
  const socials = (CLUB.facebook || CLUB.instagram)
    ? `<div class="socials">${CLUB.facebook ? `<a href="${CLUB.facebook}" aria-label="Facebook">${I.fb}</a>` : ''}${CLUB.instagram ? `<a href="${CLUB.instagram}" aria-label="Instagram">${I.ig}</a>` : ''}</div>`
    : `<p class="mt-s">${tbc('Facebook and Instagram links', 'ಫೇಸ್‌ಬುಕ್ ಮತ್ತು ಇನ್‌ಸ್ಟಾಗ್ರಾಂ ಲಿಂಕ್‌ಗಳು')}</p>`;
  return `
<footer class="footer">
  <div class="footer__top">
    <div>
      <p class="footer__lead">${t('A century of play, in the heart of Dharwad.', 'ಧಾರವಾಡದ ಹೃದಯಭಾಗದಲ್ಲಿ ಶತಮಾನದ ಆಟ.')}</p>
      ${btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' })}
    </div>
    <div>
      <h4>${t('Visit', 'ಭೇಟಿ')}</h4>
      <p class="footer__addr">${t('Court Road, Line Bazar, opposite Apsara Hotel, near Court Circle, Dharwad 580001', 'ಕೋರ್ಟ್ ರಸ್ತೆ, ಲೈನ್ ಬಜಾರ್, ಅಪ್ಸರಾ ಹೋಟೆಲ್ ಎದುರು, ಕೋರ್ಟ್ ವೃತ್ತದ ಬಳಿ, ಧಾರವಾಡ 580001')}</p>
      <p class="footer__addr"><a class="link" href="${directions}" target="_blank" rel="noopener">${t('Get directions', 'ದಾರಿ ತೋರಿಸಿ')}${I.ne}</a></p>
    </div>
    <div>
      <h4>${t('Talk to us', 'ಮಾತನಾಡಿ')}</h4>
      <ul>
        <li><a href="${CLUB.phoneHref}">${CLUB.phoneDisplay}</a></li>
        <li>${CLUB.email ? `<a href="mailto:${CLUB.email}">${CLUB.email}</a>` : tbc('Email address', 'ಇಮೇಲ್ ವಿಳಾಸ')}</li>
        <li class="footer__addr">${tbc('Opening hours', 'ತೆರೆಯುವ ಸಮಯ')}</li>
      </ul>
      ${socials}
    </div>
    <div>
      <h4>${t('The club', 'ಕ್ಲಬ್')}</h4>
      <ul>
        <li><a href="story.html">${t('Our Story', 'ನಮ್ಮ ಕಥೆ')}</a></li>
        <li><a href="committee.html">${t('Committee', 'ಆಡಳಿತ ಮಂಡಳಿ')}</a></li>
        <li><a href="table-tennis.html">${t('Table Tennis', 'ಟೇಬಲ್ ಟೆನಿಸ್')}</a></li>
        <li><a href="facilities.html">${t('Facilities', 'ಸೌಲಭ್ಯಗಳು')}</a></li>
        <li><a href="events.html">${t('Events and Results', 'ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ಫಲಿತಾಂಶ')}</a></li>
        <li><a href="gallery.html">${t('Gallery', 'ಗ್ಯಾಲರಿ')}</a></li>
        <li><a href="membership.html">${t('Membership', 'ಸದಸ್ಯತ್ವ')}</a></li>
      </ul>
    </div>
  </div>
  <div class="footer__giant" aria-hidden="true" data-reveal><span>K</span><span class="o">O</span><span>SMOS</span></div>
  <div class="footer__bar">
    <span>© <span data-year>2026</span> Kosmos Club, Dharwad · ${t('Est. 1924', '1924 ರಲ್ಲಿ ಸ್ಥಾಪನೆ')}</span>
    <span><a href="privacy.html">${t('Privacy policy', 'ಗೌಪ್ಯತೆ ನೀತಿ')}</a> · <a href="brand/index.html">${t('Brand guidelines', 'ಬ್ರ್ಯಾಂಡ್ ಮಾರ್ಗಸೂಚಿ')}</a></span>
  </div>
</footer>
<nav class="actionbar" aria-label="Quick actions">
  <a href="${CLUB.phoneHref}">${I.phone}${t('Call', 'ಕರೆ')}</a>
  <a class="is-wa" href="${waHref()}">${I.wa}${CLUB.whatsapp ? 'WhatsApp' : t('Message', 'ಸಂದೇಶ')}</a>
  <a class="is-join" href="membership.html">${t('Join', 'ಸೇರಿ')}</a>
</nav>`;
}

export function page(p) {
  const desc = p.description;
  return `<!DOCTYPE html>
<html lang="en" data-lang="en" class="${p.loader ? '' : 'no-loader'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${p.title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#17402F">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="assets/img/${p.ogImage || 'k-hero-hall.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/logo/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,400..800,0..100,0..1;1,9..144,400..800,0..100,0..1&family=Noto+Sans+Kannada:wght@400..800&family=Noto+Serif+Kannada:wght@500..800&display=swap">
<link rel="stylesheet" href="assets/css/kosmos.css">
<script>(function(){var d=document.documentElement;try{var l=localStorage.getItem('kosmos-lang');if(l)d.dataset.lang=l;if(sessionStorage.getItem('kosmos-seen'))d.classList.add('no-loader');}catch(e){}})();</script>
${p.head || ''}
</head>
<body class="page-${p.key}">
<a class="skip" href="#main">${t('Skip to content', 'ವಿಷಯಕ್ಕೆ ಹೋಗಿ')}</a>
${p.loader ? `<div class="loader" aria-hidden="true"><div class="loader__inner">${logo('monogram', '', '')}<div class="loader__year">1924</div><div class="loader__bar"><i></i></div></div></div>` : ''}
<div class="curtain" aria-hidden="true">${logo('monogram', '', '')}</div>
${header(p)}
<main id="main">
${p.body}
</main>
${footer()}
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js" defer></script>
<script src="assets/js/kosmos.js" defer></script>
</body>
</html>
`;
}

/* ---------- Shared sections ---------- */
export function enquiryForm(id = 'enquire', preset = 'membership') {
  const opt = (v, en, kn) => `<label><input type="radio" name="interest" value="${v}" ${v === preset ? 'checked' : ''}><span>${t(en, kn)}</span></label>`;
  return `
<form class="form" data-enquiry novalidate aria-labelledby="${id}-title">
  <div class="grid g-2">
    <div class="field" data-field="name"><label for="${id}-name">${t('Your name', 'ನಿಮ್ಮ ಹೆಸರು')}</label><input class="input" id="${id}-name" name="name" autocomplete="name" required><span class="err" role="alert"></span></div>
    <div class="field" data-field="phone"><label for="${id}-phone">${t('Phone number', 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ')}</label><input class="input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required><span class="err" role="alert"></span></div>
  </div>
  <div class="field" data-field="area"><label for="${id}-area">${t('Area of Dharwad, or your city', 'ಧಾರವಾಡದ ಪ್ರದೇಶ ಅಥವಾ ನಿಮ್ಮ ನಗರ')}</label><input class="input" id="${id}-area" name="area" autocomplete="address-level2" required data-ph-en="e.g. Saptapur, Malmaddi, Hubballi" data-ph-kn="ಉದಾ. ಸಪ್ತಾಪುರ, ಮಾಳಮಡ್ಡಿ, ಹುಬ್ಬಳ್ಳಿ" placeholder="e.g. Saptapur, Malmaddi, Hubballi"><span class="err" role="alert"></span></div>
  <fieldset class="field" data-field="interest" style="border:0;padding:0;margin:0"><legend style="font-size:.88rem;font-weight:650;margin-bottom:6px">${t('I am asking about', 'ನನ್ನ ವಿಚಾರಣೆ')}</legend>
    <div class="choices">${opt('membership', 'Membership', 'ಸದಸ್ಯತ್ವ')}${opt('training', 'Table Tennis Training', 'ಟೇಬಲ್ ಟೆನಿಸ್ ತರಬೇತಿ')}${opt('events', 'Events', 'ಕಾರ್ಯಕ್ರಮಗಳು')}${opt('other', 'Other', 'ಇತರೆ')}</div><span class="err" role="alert"></span></fieldset>
  <div class="field"><label for="${id}-msg">${t('Message', 'ಸಂದೇಶ')} <small>${t('(optional)', '(ಐಚ್ಛಿಕ)')}</small></label><textarea class="input" id="${id}-msg" name="message"></textarea></div>
  <div class="row between mt-s" style="align-items:center">
    <p class="form__note maxw" style="margin:0">${t('This is an enquiry, not a membership application. We will use your details only to reply.', 'ಇದು ವಿಚಾರಣೆ ಮಾತ್ರ, ಸದಸ್ಯತ್ವ ಅರ್ಜಿ ಅಲ್ಲ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಉತ್ತರಿಸಲು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ.')} <a class="link" href="privacy.html">${t('Privacy', 'ಗೌಪ್ಯತೆ')}</a></p>
    <button class="btn btn--orange" type="submit" data-magnetic>${t('Send Enquiry', 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ')}<span class="ic">${I.arrow}</span></button>
  </div>
  <p class="form__fail" role="alert" hidden style="color:#C0392B;font-weight:600">${t('Sorry, that did not send. Please call the club on ', 'ಕ್ಷಮಿಸಿ, ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕ್ಲಬ್‌ಗೆ ಕರೆ ಮಾಡಿ: ')}<a href="${CLUB.phoneHref}">${CLUB.phoneDisplay}</a></p>
</form>
<div class="form-done" role="status">
  <div class="tick">${I.check}</div>
  <h3>${t('Thank you.', 'ಧನ್ಯವಾದಗಳು.')}</h3>
  <p class="lead mt-s">${t('We have received your enquiry. The club office will contact you on the number you gave.', 'ನಿಮ್ಮ ವಿಚಾರಣೆ ತಲುಪಿದೆ. ನೀವು ನೀಡಿದ ಸಂಖ್ಯೆಗೆ ಕ್ಲಬ್ ಕಚೇರಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.')}</p>
</div>`;
}

export function ctaBand({ en, kn, primary, secondary, tone = 'on-green' }) {
  return `
<section class="sheet mt-l"><div class="panel ${tone}">
  <div class="cta-band">
    <span class="eyebrow">${t('Kosmos Club · Dharwad', 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್ · ಧಾರವಾಡ')}</span>
    <h2 class="mt-s" data-split>${t(en, kn)}</h2>
    <div class="row">${primary}${secondary || ''}</div>
  </div>
</div></section>`;
}

export function pageHero({ en, kn, pen, pkn, media, chipEn, chipKn, ctas = '', big = '' }) {
  return `
<section class="page-hero"><div class="page-hero__frame">
  <div class="media">${media}</div>
  ${big ? `<div class="page-hero__big" aria-hidden="true">${big}</div>` : ''}
  <div class="crumbs" data-reveal data-enter><a class="chip chip--glass" href="index.html">${t('Home', 'ಮುಖಪುಟ')}</a><span class="chip chip--glass"><span class="dot"></span>${t(chipEn, chipKn)}</span></div>
  <div class="page-hero__row">
    <h1 data-split data-enter>${t(en, kn)}</h1>
    <div data-reveal data-enter><p>${t(pen, pkn)}</p><div class="row">${ctas}</div></div>
  </div>
</div></section>`;
}

export function write(file, html) {
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('wrote', file, (html.length / 1024).toFixed(0) + ' KB');
}
