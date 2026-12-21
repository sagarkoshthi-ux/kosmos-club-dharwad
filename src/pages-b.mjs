import { t, tbc, I, btn, marker, img, video, page, ctaBand, pageHero, waHref, CLUB, enquiryForm, directions } from './lib.mjs';

const wa = (kind = 'btn--light') => btn(waHref(), CLUB.whatsapp ? 'WhatsApp Us' : 'Message Us', CLUB.whatsapp ? 'ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಮಾಡಿ' : 'ಸಂದೇಶ ಕಳುಹಿಸಿ', { kind, icon: I.wa });
const visit = (kind = 'btn--orange') => btn('contact.html', 'Visit the Club', 'ಕ್ಲಬ್‌ಗೆ ಭೇಟಿ ನೀಡಿ', { kind, icon: I.pin });

/* =========================================================================
   4. SPORTS AND FACILITIES
   ========================================================================= */
const facilities = [
  { id: 'table-tennis', img: 'k-hero-hall.jpg', alt: 'The table tennis hall with sunlight through arched windows', en: 'Table Tennis', kn: 'ಟೇಬಲ್ ಟೆನಿಸ್', pen: 'The club’s main sport: daily training, a weekly league and state-level tournaments on national-standard courts.', pkn: 'ಕ್ಲಬ್‌ನ ಪ್ರಮುಖ ಕ್ರೀಡೆ: ರಾಷ್ಟ್ರಮಟ್ಟದ ಅಂಕಣಗಳಲ್ಲಿ ದೈನಂದಿನ ತರಬೇತಿ, ವಾರದ ಲೀಗ್, ರಾಜ್ಯಮಟ್ಟದ ಟೂರ್ನಿಗಳು.', facts: [['Timings', 'ಸಮಯ', tbc('Hall hours', 'ಹಾಲ್ ಸಮಯ')], ['Who may use it', 'ಯಾರು ಬಳಸಬಹುದು', t('Members and trainees', 'ಸದಸ್ಯರು ಮತ್ತು ತರಬೇತುದಾರರು')]], link: true },
  { id: 'billiards', img: 'k-billiards.jpg', alt: 'A member plays English billiards under brass lamps', en: 'Billiards', kn: 'ಬಿಲಿಯರ್ಡ್ಸ್', pen: 'A quiet, lamp-lit room for English billiards, a game members have played here for generations.', pkn: 'ತಲೆಮಾರುಗಳಿಂದ ಸದಸ್ಯರು ಆಡುತ್ತಿರುವ ಇಂಗ್ಲಿಷ್ ಬಿಲಿಯರ್ಡ್ಸ್‌ಗಾಗಿ ದೀಪದ ಬೆಳಕಿನ ಶಾಂತ ಕೊಠಡಿ.', facts: [['Tables', 'ಟೇಬಲ್‌ಗಳು', tbc('Number of tables', 'ಟೇಬಲ್‌ಗಳ ಸಂಖ್ಯೆ')], ['Timings', 'ಸಮಯ', tbc('Room hours', 'ಕೊಠಡಿ ಸಮಯ')], ['Rules', 'ನಿಯಮಗಳು', tbc('Booking and play rules', 'ಬುಕ್ಕಿಂಗ್ ಮತ್ತು ಆಟದ ನಿಯಮ')], ['Who may use it', 'ಯಾರು ಬಳಸಬಹುದು', t('Members', 'ಸದಸ್ಯರು')]] },
  { id: 'snooker', img: 'k-snooker.jpg', alt: 'A snooker table seen from above', en: 'Snooker', kn: 'ಸ್ನೂಕರ್', pen: 'A full-size snooker table, kept with care, for a frame after work or a long weekend match.', pkn: 'ಕೆಲಸದ ನಂತರದ ಆಟಕ್ಕೆ ಅಥವಾ ವಾರಾಂತ್ಯದ ದೀರ್ಘ ಪಂದ್ಯಕ್ಕೆ, ಎಚ್ಚರಿಕೆಯಿಂದ ಕಾಯ್ದ ಪೂರ್ಣ ಅಳತೆಯ ಸ್ನೂಕರ್ ಟೇಬಲ್.', facts: [['Tables', 'ಟೇಬಲ್‌ಗಳು', tbc('Number of tables', 'ಟೇಬಲ್‌ಗಳ ಸಂಖ್ಯೆ')], ['Timings', 'ಸಮಯ', tbc('Room hours', 'ಕೊಠಡಿ ಸಮಯ')], ['Rules', 'ನಿಯಮಗಳು', tbc('Booking and play rules', 'ಬುಕ್ಕಿಂಗ್ ಮತ್ತು ಆಟದ ನಿಯಮ')], ['Who may use it', 'ಯಾರು ಬಳಸಬಹುದು', t('Members', 'ಸದಸ್ಯರು')]] },
  { id: 'gym', img: 'k-gym.jpg', alt: 'Members working out in the club gym', en: 'Gym', kn: 'ಜಿಮ್', pen: 'Weights and cardio machines in a bright room, so members can train before or after a game.', pkn: 'ಆಟದ ಮೊದಲು ಅಥವಾ ನಂತರ ವ್ಯಾಯಾಮಕ್ಕಾಗಿ ಬೆಳಕಿನ ಕೊಠಡಿಯಲ್ಲಿ ತೂಕ ಮತ್ತು ಕಾರ್ಡಿಯೋ ಯಂತ್ರಗಳು.', facts: [['Equipment', 'ಉಪಕರಣ', tbc('Equipment list', 'ಉಪಕರಣಗಳ ಪಟ್ಟಿ')], ['Timings', 'ಸಮಯ', tbc('Gym hours', 'ಜಿಮ್ ಸಮಯ')], ['Trainer', 'ತರಬೇತುದಾರ', tbc('Trainer', 'ತರಬೇತುದಾರ')], ['Women', 'ಮಹಿಳೆಯರು', tbc('Separate hours for women', 'ಮಹಿಳೆಯರಿಗೆ ಪ್ರತ್ಯೇಕ ಸಮಯ')]] },
];

export const facilitiesPage = () => page({
  key: 'facilities', tone: 'light',
  title: 'Sports and Facilities · Kosmos Club, Dharwad',
  description: 'Table tennis, billiards, snooker and a gym at Kosmos Club, Dharwad, with timings, who may use them and the club’s house rules.',
  ogImage: 'k-billiards.jpg',
  body: `
${pageHero({ en: 'Everything a member can use.', kn: 'ಸದಸ್ಯರು ಬಳಸಬಹುದಾದ ಎಲ್ಲವೂ.', pen: 'Four sports under one heritage roof, a short walk from Court Circle.', pkn: 'ಕೋರ್ಟ್ ವೃತ್ತದಿಂದ ಕೆಲವೇ ಹೆಜ್ಜೆ ದೂರದಲ್ಲಿ, ಒಂದೇ ಪಾರಂಪರಿಕ ಸೂರಿನಡಿ ನಾಲ್ಕು ಕ್ರೀಡೆಗಳು.', media: video('billiards.mp4', 'k-billiards.jpg'), chipEn: 'Sports and Facilities', chipKn: 'ಕ್ರೀಡೆ ಮತ್ತು ಸೌಲಭ್ಯಗಳು', big: 'PLAY', ctas: visit() })}

<section class="sec">
  <div class="wrap">
    ${marker('A', 'Sports', 'ಕ್ರೀಡೆಗಳು')}
    <div class="flist">
      <div class="flist__media" aria-hidden="true">${facilities.map((f) => img(f.img, '')).join('')}</div>
      <div>
        ${facilities.map((f, i) => `<article class="fitem" id="${f.id}">
          <div class="fitem__head"><h3>${t(f.en, f.kn)}</h3><span class="fitem__tag">0${i + 1}</span></div>
          <div class="fitem__body"><p style="margin:0" class="lead">${t(f.pen, f.pkn)}</p>
            <dl class="facts">${f.facts.map(([a, b, v]) => `<div><dt>${t(a, b)}</dt><dd>${v}</dd></div>`).join('')}</dl>
            ${f.link ? `<a class="link" href="table-tennis.html">${t('See Table Tennis', 'ಟೇಬಲ್ ಟೆನಿಸ್ ನೋಡಿ')}${I.arrow}</a>` : ''}
          </div>
          <div class="mob-img">${img(f.img, f.alt)}</div>
        </article>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="sheet"><div class="panel on-gray sec">
  <div class="wrap grid g-12">
    <div class="span-5">
      ${marker('B', 'House rules', 'ಕ್ಲಬ್ ನಿಯಮಗಳು')}
      <h2 data-split>${t('A few rules keep the club good for everyone.', 'ಕೆಲವು ನಿಯಮಗಳು ಕ್ಲಬ್ ಅನ್ನು ಎಲ್ಲರಿಗೂ ಉತ್ತಮವಾಗಿರಿಸುತ್ತವೆ.')}</h2>
      <div class="row mt-m" data-reveal>${visit()}</div>
    </div>
    <div class="span-7">
      <div class="acc" data-reveal>
        ${[['Dress code', 'ಉಡುಪು ಸಂಹಿತೆ', 'Dress code for the sports halls and the club rooms', 'ಕ್ರೀಡಾಂಗಣ ಮತ್ತು ಕ್ಲಬ್ ಕೊಠಡಿಗಳ ಉಡುಪು ಸಂಹಿತೆ'], ['Guests', 'ಅತಿಥಿಗಳು', 'How members sign in a guest, and any guest charges', 'ಸದಸ್ಯರು ಅತಿಥಿಯನ್ನು ಕರೆತರುವ ವಿಧಾನ ಮತ್ತು ಶುಲ್ಕ'], ['Children', 'ಮಕ್ಕಳು', 'Hours when children may use the facilities', 'ಮಕ್ಕಳು ಸೌಲಭ್ಯ ಬಳಸಬಹುದಾದ ಸಮಯ'], ['Booking a table', 'ಟೇಬಲ್ ಕಾಯ್ದಿರಿಸುವಿಕೆ', 'How tables are shared at busy times', 'ಹೆಚ್ಚು ಜನರಿರುವಾಗ ಟೇಬಲ್ ಹಂಚಿಕೆ']]
          .map(([a, b, c, d], i) => `<details ${i === 0 ? 'open' : ''}><summary>${t(a, b)}<i aria-hidden="true"></i></summary><div class="acc__body">${tbc(c, d)}</div></details>`).join('')}
      </div>
    </div>
  </div>
</div></section>

${ctaBand({ en: 'Walk in, look around, then decide.', kn: 'ಒಳಗೆ ಬನ್ನಿ, ನೋಡಿ, ನಂತರ ನಿರ್ಧರಿಸಿ.', primary: visit(), secondary: btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--light' }) })}
`,
});

/* =========================================================================
   5. MEMBERSHIP
   ========================================================================= */
export const membership = () => page({
  key: 'membership', tone: 'light',
  title: 'Become a Member · Kosmos Club, Dharwad',
  description: 'How to join Kosmos Club, Dharwad: what members get, who can join, membership types, documents and an enquiry form. The office will call you back.',
  ogImage: 'k-deepavali.jpg',
  body: `
${pageHero({ en: 'Become a member of Kosmos Club.', kn: 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್‌ನ ಸದಸ್ಯರಾಗಿ.', pen: 'New members are welcome. Send an enquiry and the club office will explain the next step.', pkn: 'ಹೊಸ ಸದಸ್ಯರಿಗೆ ಸ್ವಾಗತ. ವಿಚಾರಣೆ ಕಳುಹಿಸಿ, ಮುಂದಿನ ಹಂತವನ್ನು ಕ್ಲಬ್ ಕಚೇರಿ ವಿವರಿಸುತ್ತದೆ.', media: img('k-deepavali.jpg', 'Families celebrating Deepavali on the club steps', { eager: true }), chipEn: 'Membership', chipKn: 'ಸದಸ್ಯತ್ವ', big: 'JOIN', ctas: btn('#enquire', 'Send Enquiry', 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ', { kind: 'btn--orange' }) + btn(CLUB.phoneHref, 'Call the Club', 'ಕರೆ ಮಾಡಿ', { kind: 'btn--ghost', icon: I.phone }) })}

<section class="sec">
  <div class="wrap">
    ${marker('A', 'What you get', 'ನಿಮಗೆ ಸಿಗುವುದು')}
    <h2 data-split class="maxw-m">${t('One membership, the whole club.', 'ಒಂದು ಸದಸ್ಯತ್ವ, ಇಡೀ ಕ್ಲಬ್.')}</h2>
    <div class="grid g-4 mt-l">
      ${[[I.paddle, 'Sports facilities', 'ಕ್ರೀಡಾ ಸೌಲಭ್ಯಗಳು', t('Table tennis, billiards, snooker and the gym.', 'ಟೇಬಲ್ ಟೆನಿಸ್, ಬಿಲಿಯರ್ಡ್ಸ್, ಸ್ನೂಕರ್, ಜಿಮ್.')], [I.family, 'Family use', 'ಕುಟುಂಬದ ಬಳಕೆ', t('Members and their families use the sports complex.', 'ಸದಸ್ಯರು ಮತ್ತು ಕುಟುಂಬಗಳು ಕ್ರೀಡಾ ಸಂಕೀರ್ಣ ಬಳಸುತ್ತಾರೆ.')], [I.trophy, 'League and events', 'ಲೀಗ್ ಮತ್ತು ಕಾರ್ಯಕ್ರಮ', t('The weekly league, tournaments and club celebrations.', 'ವಾರದ ಲೀಗ್, ಟೂರ್ನಿಗಳು, ಕ್ಲಬ್ ಆಚರಣೆಗಳು.')], [I.doc, 'More benefits', 'ಇನ್ನಷ್ಟು ಪ್ರಯೋಜನ', tbc('Other member benefits', 'ಇತರ ಸದಸ್ಯ ಪ್ರಯೋಜನಗಳು')]]
        .map(([ic, a, b, c], i) => `<div class="card" data-reveal style="--d:${i * 0.06}s"><span class="icon-tile">${ic}</span><h3>${t(a, b)}</h3><p class="muted" style="margin:0">${c}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="sec on-gray">
  <div class="wrap grid g-12">
    <div class="span-5">
      ${marker('B', 'Who can join', 'ಯಾರು ಸೇರಬಹುದು')}
      <h2 data-split>${t('Who can join, and what it costs.', 'ಯಾರು ಸೇರಬಹುದು, ಎಷ್ಟು ವೆಚ್ಚ.')}</h2>
      <p class="lead mt-m" data-reveal>${tbc('Minimum age, city, profession or other conditions', 'ಕನಿಷ್ಠ ವಯಸ್ಸು, ನಗರ, ವೃತ್ತಿ ಅಥವಾ ಇತರ ಷರತ್ತುಗಳು')}</p>
    </div>
    <div class="span-7" data-reveal>
      <div class="rows rows--light">
        ${[['Individual', 'ವೈಯಕ್ತಿಕ'], ['Family', 'ಕುಟುಂಬ'], ['Student / trainee', 'ವಿದ್ಯಾರ್ಥಿ / ತರಬೇತಿ']].map(([a, b]) => `<div class="erow" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="erow__title">${tbc(a, b)}</div><div class="erow__meta"><span class="chip">${tbc('Who it suits', 'ಯಾರಿಗೆ ಸೂಕ್ತ')}</span><span class="chip">${tbc('Joining fee', 'ಪ್ರವೇಶ ಶುಲ್ಕ')}</span><span class="chip">${tbc('Yearly fee', 'ವಾರ್ಷಿಕ ಶುಲ್ಕ')}</span></div></div><a class="round-btn" href="#enquire" aria-label="Enquire">${I.ne}</a></div>`).join('')}
      </div>
      <p class="muted mt-s">${t('If fees are not published: “Contact the office for current fees.”', 'ಶುಲ್ಕ ಪ್ರಕಟಿಸದಿದ್ದರೆ: “ಪ್ರಸ್ತುತ ಶುಲ್ಕಕ್ಕಾಗಿ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.”')}</p>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${marker('C', 'How to join', 'ಸೇರುವುದು ಹೇಗೆ')}
    <div class="row between" style="align-items:end"><h2 data-split>${t('Five steps to your membership.', 'ಸದಸ್ಯತ್ವಕ್ಕೆ ಐದು ಹಂತಗಳು.')}</h2><span class="chip">${tbc('Confirm steps', 'ಹಂತಗಳನ್ನು ಖಚಿತಪಡಿಸಿ')}</span></div>
    <div class="steps mt-l">
      ${[['Send an enquiry', 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ'], ['The office contacts you', 'ಕಚೇರಿ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ'], ['Visit the club', 'ಕ್ಲಬ್‌ಗೆ ಭೇಟಿ ನೀಡಿ'], ['Submit the form and documents', 'ಅರ್ಜಿ ಮತ್ತು ದಾಖಲೆ ಸಲ್ಲಿಸಿ'], ['The club confirms your membership', 'ಕ್ಲಬ್ ನಿಮ್ಮ ಸದಸ್ಯತ್ವ ಖಚಿತಪಡಿಸುತ್ತದೆ']]
        .map(([a, b], i) => `<div class="step" data-reveal style="--d:${i * 0.07}s"><h3>${t(a, b)}</h3></div>`).join('')}
    </div>
    <div class="grid g-12 mt-l">
      <div class="span-5" data-reveal>
        <h3>${t('Documents to bring', 'ತರಬೇಕಾದ ದಾಖಲೆಗಳು')}</h3>
        <ul class="list-check">${[['ID proof', 'ಗುರುತಿನ ಚೀಟಿ'], ['Address proof', 'ವಿಳಾಸ ಪುರಾವೆ'], ['Passport-size photos', 'ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರಗಳು'], ['Recommendation from a member', 'ಸದಸ್ಯರಿಂದ ಶಿಫಾರಸು']].map(([a, b]) => `<li>${tbc(a, b)}</li>`).join('')}</ul>
      </div>
      <div class="span-7">
        <h3 data-reveal>${t('Common questions', 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು')}</h3>
        <div class="acc mt-s" data-reveal>
          ${[['Can my family use the club?', 'ನನ್ನ ಕುಟುಂಬ ಕ್ಲಬ್ ಬಳಸಬಹುದೇ?', t('Yes. Members and their families use the sports complex.', 'ಹೌದು. ಸದಸ್ಯರು ಮತ್ತು ಅವರ ಕುಟುಂಬಗಳು ಕ್ರೀಡಾ ಸಂಕೀರ್ಣ ಬಳಸುತ್ತಾರೆ.') + ' ' + tbc('Who counts as family', 'ಕುಟುಂಬದಲ್ಲಿ ಯಾರು ಸೇರುತ್ತಾರೆ')],
            ['Can I bring a guest?', 'ಅತಿಥಿಯನ್ನು ಕರೆತರಬಹುದೇ?', tbc('Guest rules and charges', 'ಅತಿಥಿ ನಿಯಮ ಮತ್ತು ಶುಲ್ಕ')],
            ['Can I visit before joining?', 'ಸೇರುವ ಮೊದಲು ಭೇಟಿ ನೀಡಬಹುದೇ?', t('Call the office on ', 'ಭೇಟಿಗಾಗಿ ಕಚೇರಿಗೆ ಕರೆ ಮಾಡಿ: ') + `<a class="link" href="${CLUB.phoneHref}">${CLUB.phoneDisplay}</a> ` + tbc('Visiting hours', 'ಭೇಟಿಯ ಸಮಯ')],
            ['How long does approval take?', 'ಅನುಮೋದನೆಗೆ ಎಷ್ಟು ಸಮಯ?', tbc('Usual approval time', 'ಸಾಮಾನ್ಯ ಅನುಮೋದನೆ ಸಮಯ')],
            ['Are there monthly charges?', 'ಮಾಸಿಕ ಶುಲ್ಕ ಇದೆಯೇ?', tbc('Monthly or yearly charges', 'ಮಾಸಿಕ ಅಥವಾ ವಾರ್ಷಿಕ ಶುಲ್ಕ')]]
            .map(([a, b, c]) => `<details><summary>${t(a, b)}<i aria-hidden="true"></i></summary><div class="acc__body">${c}</div></details>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="sheet" id="enquire"><div class="panel on-gray sec">
  <div class="wrap grid g-12">
    <div class="span-5">
      ${marker('D', 'Enquiry form', 'ವಿಚಾರಣಾ ನಮೂನೆ')}
      <h2 id="m-title" data-split>${t('Send an enquiry.', 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ.')}</h2>
      <p class="lead mt-m muted" data-reveal>${t('It takes a minute. The office replies by phone.', 'ಒಂದು ನಿಮಿಷ ಸಾಕು. ಕಚೇರಿ ಫೋನ್ ಮೂಲಕ ಉತ್ತರಿಸುತ್ತದೆ.')}</p>
      <div class="frame ratio-43 mt-m" data-clip>${img('k-league.jpg', 'Members watching a league match together')}</div>
    </div>
    <div class="span-7"><div class="card" style="background:#fff">${enquiryForm('m', 'membership')}</div></div>
  </div>
</div></section>
`,
});

/* =========================================================================
   6. EVENTS AND RESULTS
   ========================================================================= */
export const events = () => page({
  key: 'events', tone: 'light',
  title: 'Events and Results · Kosmos Club, Dharwad',
  description: 'Upcoming events, weekly table tennis league results, past tournaments and club life at Kosmos Club, Dharwad.',
  ogImage: 'k-league.jpg',
  body: `
${pageHero({ en: 'Events and results.', kn: 'ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಫಲಿತಾಂಶಗಳು.', pen: 'Weekly league results, tournaments and club celebrations, updated as they happen.', pkn: 'ವಾರದ ಲೀಗ್ ಫಲಿತಾಂಶ, ಟೂರ್ನಿಗಳು ಮತ್ತು ಕ್ಲಬ್ ಆಚರಣೆಗಳು, ನಡೆದಂತೆ ಹೊಸದಾಗಿ.', media: video('league.mp4', 'k-league.jpg'), chipEn: 'Events and Results', chipKn: 'ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ಫಲಿತಾಂಶ', big: 'LIVE', ctas: btn('#host', 'Ask About an Event', 'ಕಾರ್ಯಕ್ರಮದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ', { kind: 'btn--orange' }) })}

<section class="sec" id="upcoming">
  <div class="wrap">
    ${marker('A', 'Upcoming', 'ಮುಂಬರುವ')}
    <div class="card center" data-reveal style="padding:clamp(40px,6vw,80px) 24px;border-style:dashed;background:transparent">
      <span class="icon-tile" style="margin-inline:auto">${I.calendar}</span>
      <h3>${t('No upcoming events right now.', 'ಸದ್ಯಕ್ಕೆ ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ.')}</h3>
      <p class="muted mt-s">${t('See our latest results below.', 'ನಮ್ಮ ಇತ್ತೀಚಿನ ಫಲಿತಾಂಶಗಳನ್ನು ಕೆಳಗೆ ನೋಡಿ.')}</p>
      <p style="font-size:.85rem">${tbc('Each event: name, date, time, place, who can attend, contact person', 'ಪ್ರತಿ ಕಾರ್ಯಕ್ರಮ: ಹೆಸರು, ದಿನಾಂಕ, ಸಮಯ, ಸ್ಥಳ, ಯಾರು ಭಾಗವಹಿಸಬಹುದು, ಸಂಪರ್ಕ ವ್ಯಕ್ತಿ')}</p>
    </div>
  </div>
</section>

<section class="sheet" id="league"><div class="panel on-gray sec">
  <div class="wrap grid g-12" style="align-items:center">
    <div class="span-6">
      ${marker('B', 'Weekly league', 'ವಾರದ ಲೀಗ್')}
      <div class="tl-card__year" style="font-size:clamp(5rem,12vw,10rem);font-weight:600;letter-spacing:-.05em" data-reveal><span data-count="72">72</span><em style="font-size:.4em">nd</em></div>
      <h2 class="mt-s" data-split>${t('Weekly table tennis league', 'ವಾರದ ಟೇಬಲ್ ಟೆನಿಸ್ ಲೀಗ್')}</h2>
      <p class="lead mt-s" data-reveal>${t('Saturday, 4 July 2026', 'ಶನಿವಾರ, 4 ಜುಲೈ 2026')}</p>
      <dl class="ilist mt-m" data-reveal>
        ${[['Winner', 'ವಿಜೇತ'], ['Runner-up', 'ರನ್ನರ್‌ಅಪ್'], ['Semi-finalists', 'ಸೆಮಿಫೈನಲಿಸ್ಟ್‌ಗಳು']].map(([a, b]) => `<div><dt>${t(a, b)}</dt><dd>${tbc('Name', 'ಹೆಸರು')}</dd></div>`).join('')}
      </dl>
    </div>
    <div class="span-6 frame ratio-45" data-clip>${img('tt-rally.jpg', 'A player hits a forehand during the weekly league')}<span class="chip">${t('League photo', 'ಲೀಗ್ ಚಿತ್ರ')}</span></div>
  </div>
</div></section>

<section class="sec">
  <div class="wrap">
    ${marker('C', 'Past tournaments', 'ಹಿಂದಿನ ಟೂರ್ನಿಗಳು')}
    <h2 data-split>${t('Results from the club’s courts.', 'ಕ್ಲಬ್ ಅಂಕಣಗಳ ಫಲಿತಾಂಶಗಳು.')}</h2>
    <div class="grid g-12 mt-l" id="state-ranking">
      <div class="span-5 frame ratio-45" data-clip>${img('tt-player-red.jpg', 'A player concentrates before returning a serve')}</div>
      <div class="span-7" data-reveal>
        <span class="chip"><span class="dot"></span>${t('November 2024 · Centenary', 'ನವೆಂಬರ್ 2024 · ಶತಮಾನೋತ್ಸವ')}</span>
        <h3 class="mt-s" style="font-size:clamp(1.6rem,2.8vw,2.4rem)">${t('Karnataka state ranking table tennis tournament', 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ರ‍್ಯಾಂಕಿಂಗ್ ಟೇಬಲ್ ಟೆನಿಸ್ ಟೂರ್ನಿ')}</h3>
        <dl class="ilist mt-m">
          <div><dt>${t('Men’s singles', 'ಪುರುಷರ ಸಿಂಗಲ್ಸ್')}</dt><dd>${t('<b>Shreyal Telang</b> beat Samarth Kurdikeri 4–2', '<b>ಶ್ರೇಯಲ್ ತೆಲಂಗ್</b> ಅವರು ಸಮರ್ಥ ಕುರ್ಡಿಕೇರಿ ಅವರನ್ನು 4–2 ರಿಂದ ಸೋಲಿಸಿದರು')}</dd></div>
          <div><dt>${t('Women’s singles', 'ಮಹಿಳೆಯರ ಸಿಂಗಲ್ಸ್')}</dt><dd>${t('<b>Vedalakshmi D. K.</b> beat Anarghya Manjunath 4–1', '<b>ವೇದಲಕ್ಷ್ಮಿ ಡಿ.ಕೆ.</b> ಅವರು ಅನರ್ಘ್ಯ ಮಂಜುನಾಥ್ ಅವರನ್ನು 4–1 ರಿಂದ ಸೋಲಿಸಿದರು')}</dd></div>
          <div><dt>${t('Under-19 boys', '19ರ ಒಳಗಿನ ಬಾಲಕರು')}</dt><dd>${t('<b>Vibhas V. G.</b>', '<b>ವಿಭಾಸ್ ವಿ.ಜಿ.</b>')}</dd></div>
        </dl>
        <p class="muted mt-s" style="font-size:.88rem">${t('Source: Prajavani.', 'ಮೂಲ: ಪ್ರಜಾವಾಣಿ.')} ${tbc('Other categories and photos', 'ಇತರ ವಿಭಾಗಗಳು ಮತ್ತು ಚಿತ್ರಗಳು')}</p>
      </div>
    </div>
    <div class="grid g-12 mt-l" id="district-schools">
      <div class="span-7" data-reveal>
        <span class="chip"><span class="dot"></span>${t('August 2024', 'ಆಗಸ್ಟ್ 2024')}</span>
        <h3 class="mt-s" style="font-size:clamp(1.6rem,2.8vw,2.4rem)">${t('District primary and high school tournament', 'ಜಿಲ್ಲಾ ಪ್ರಾಥಮಿಕ ಮತ್ತು ಪ್ರೌಢಶಾಲಾ ಟೂರ್ನಿ')}</h3>
        <dl class="ilist mt-m">
          <div><dt>${t('Under-17 boys', '17ರ ಒಳಗಿನ ಬಾಲಕರು')}</dt><dd>${t('1. K. E. Board High School, Dharwad · 2. Don Bosco English Medium School, Hubballi', '1. ಕೆ.ಇ. ಬೋರ್ಡ್ ಪ್ರೌಢಶಾಲೆ, ಧಾರವಾಡ · 2. ಡಾನ್ ಬಾಸ್ಕೋ ಆಂಗ್ಲ ಮಾಧ್ಯಮ ಶಾಲೆ, ಹುಬ್ಬಳ್ಳಿ')}</dd></div>
          <div><dt>${t('Under-17 girls', '17ರ ಒಳಗಿನ ಬಾಲಕಿಯರು')}</dt><dd>${t('1. Rotary English Medium School, Navanagar · 2. N. K. Thakkar School, Hubballi', '1. ರೋಟರಿ ಆಂಗ್ಲ ಮಾಧ್ಯಮ ಶಾಲೆ, ನವನಗರ · 2. ಎನ್.ಕೆ. ಠಕ್ಕರ್ ಶಾಲೆ, ಹುಬ್ಬಳ್ಳಿ')}</dd></div>
          <div><dt>${t('Under-14 boys', '14ರ ಒಳಗಿನ ಬಾಲಕರು')}</dt><dd>${t('1. Don Bosco School, Hubballi · 2. MIES Lion School, Hubballi', '1. ಡಾನ್ ಬಾಸ್ಕೋ ಶಾಲೆ, ಹುಬ್ಬಳ್ಳಿ · 2. ಎಂಐಇಎಸ್ ಲಯನ್ ಶಾಲೆ, ಹುಬ್ಬಳ್ಳಿ')}</dd></div>
          <div><dt>${t('Under-14 girls', '14ರ ಒಳಗಿನ ಬಾಲಕಿಯರು')}</dt><dd>${t('1. M. R. Sakre School, Vidyanagar · 2. Rotary English Medium School, Navanagar', '1. ಎಂ.ಆರ್. ಸಾಕ್ರೆ ಶಾಲೆ, ವಿದ್ಯಾನಗರ · 2. ರೋಟರಿ ಆಂಗ್ಲ ಮಾಧ್ಯಮ ಶಾಲೆ, ನವನಗರ')}</dd></div>
        </dl>
        <p class="muted mt-s" style="font-size:.88rem">${t('Organised by the Education Department with Shanti Sadan High School as host. Source: Kannada Prabha.', 'ಶಿಕ್ಷಣ ಇಲಾಖೆ ಆಯೋಜನೆ, ಶಾಂತಿ ಸದನ ಪ್ರೌಢಶಾಲೆ ಆತಿಥ್ಯ. ಮೂಲ: ಕನ್ನಡಪ್ರಭ.')}</p>
      </div>
      <div class="span-5 frame ratio-45" data-clip>${img('k-coach.jpg', 'Young players training on the club’s tables')}</div>
    </div>
  </div>
</section>

<section class="sheet" id="centenary"><div class="panel on-white sec">
  <div class="wrap">
    ${marker('D', 'Club life', 'ಕ್ಲಬ್ ಜೀವನ')}
    <h2 data-split class="maxw-m">${t('Festivals, music and a hundredth birthday.', 'ಹಬ್ಬಗಳು, ಸಂಗೀತ ಮತ್ತು ನೂರನೇ ಹುಟ್ಟುಹಬ್ಬ.')}</h2>
    <div class="grid g-12 mt-l">
      <a class="span-7 frame ratio-32" href="gallery.html" data-clip>${img('k-centenary.jpg', 'A brass lamp is lit to open the centenary ceremony')}<div class="frame__foot"><div><h3>${t('Centenary ceremony', 'ಶತಮಾನೋತ್ಸವ ಸಮಾರಂಭ')}</h3><p>${t('29 December 2024 · Sannidhi Auditorium, JSS · Music by Sangeeta Katti', '29 ಡಿಸೆಂಬರ್ 2024 · ಸನ್ನಿಧಿ ಸಭಾಂಗಣ, ಜೆಎಸ್ಎಸ್ · ಸಂಗೀತಾ ಕಟ್ಟಿ ಅವರ ಸಂಗೀತ')}</p></div><span class="round-btn">${I.ne}</span></div></a>
      <a class="span-5 frame" href="gallery.html" data-clip>${img('k-deepavali.jpg', 'Families with lamps and sparklers at Deepavali')}<div class="frame__foot"><div><h3>${t('Festivals and family evenings', 'ಹಬ್ಬಗಳು ಮತ್ತು ಕುಟುಂಬದ ಸಂಜೆಗಳು')}</h3><p>${tbc('Dates and photos', 'ದಿನಾಂಕ ಮತ್ತು ಚಿತ್ರಗಳು')}</p></div><span class="round-btn">${I.ne}</span></div></a>
    </div>
  </div>
</div></section>

<section class="sec" id="host">
  <div class="wrap grid g-12" style="align-items:center">
    <div class="span-6">
      ${marker('E', 'Host or sponsor an event', 'ಕಾರ್ಯಕ್ರಮ ಆಯೋಜಿಸಿ ಅಥವಾ ಪ್ರಾಯೋಜಿಸಿ')}
      <h2 data-split>${t('Bring your tournament to Kosmos.', 'ನಿಮ್ಮ ಟೂರ್ನಿಯನ್ನು ಕಾಸ್ಮಸ್‌ಗೆ ತನ್ನಿ.')}</h2>
      <p class="lead mt-m" data-reveal>${t('Schools, associations and businesses can hold or sponsor a tournament at the club, as the Education Department did for its district school championship.', 'ಶಿಕ್ಷಣ ಇಲಾಖೆ ತನ್ನ ಜಿಲ್ಲಾ ಶಾಲಾ ಚಾಂಪಿಯನ್‌ಶಿಪ್ ನಡೆಸಿದಂತೆ, ಶಾಲೆಗಳು, ಸಂಘಗಳು ಮತ್ತು ಉದ್ಯಮಗಳು ಕ್ಲಬ್‌ನಲ್ಲಿ ಟೂರ್ನಿ ನಡೆಸಬಹುದು ಅಥವಾ ಪ್ರಾಯೋಜಿಸಬಹುದು.')}</p>
      <div class="row mt-m" data-reveal>${btn('contact.html#enquire', 'Ask About an Event', 'ಕಾರ್ಯಕ್ರಮದ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ', { kind: 'btn--orange' })}${wa('btn--ghost')}</div>
    </div>
    <div class="span-6 frame ratio-43" data-clip>${img('k-trophies.jpg', 'The club’s trophy cabinet')}</div>
  </div>
</section>
`,
});

/* =========================================================================
   8. GALLERY
   ========================================================================= */
const albums = [
  ['table-tennis', 'Table tennis', 'ಟೇಬಲ್ ಟೆನಿಸ್'],
  ['facilities', 'Facilities', 'ಸೌಲಭ್ಯಗಳು'],
  ['club-life', 'Club life', 'ಕ್ಲಬ್ ಜೀವನ'],
  ['centenary', 'Centenary', 'ಶತಮಾನೋತ್ಸವ'],
  ['old-kosmos', 'Old Kosmos', 'ಹಳೆಯ ಕಾಸ್ಮಸ್'],
];
const shots = [
  ['k-hero-hall.jpg', 'table-tennis', 'Practice in the hall', 'ಹಾಲ್‌ನಲ್ಲಿ ಅಭ್ಯಾಸ', 16, 9],
  ['k-coach.jpg', 'table-tennis', 'Multi-ball training', 'ಮಲ್ಟಿ-ಬಾಲ್ ತರಬೇತಿ', 3, 2],
  ['tt-action-bw.jpg', 'table-tennis', 'Forehand', 'ಫೋರ್‌ಹ್ಯಾಂಡ್', 3, 2],
  ['k-league.jpg', 'table-tennis', 'Weekly league', 'ವಾರದ ಲೀಗ್', 16, 9],
  ['k-ball.jpg', 'table-tennis', 'Ready to serve', 'ಸರ್ವ್‌ಗೆ ಸಿದ್ಧ', 4, 5],
  ['tt-match.jpg', 'table-tennis', 'Doubles', 'ಡಬಲ್ಸ್', 3, 2],
  ['k-seniors.jpg', 'club-life', 'Morning regulars', 'ಮುಂಜಾನೆಯ ಆಟಗಾರರು', 3, 2],
  ['k-billiards.jpg', 'facilities', 'Billiards room', 'ಬಿಲಿಯರ್ಡ್ಸ್ ಕೊಠಡಿ', 3, 2],
  ['k-snooker.jpg', 'facilities', 'Snooker table', 'ಸ್ನೂಕರ್ ಟೇಬಲ್', 16, 9],
  ['k-gym.jpg', 'facilities', 'The gym', 'ಜಿಮ್', 3, 2],
  ['k-facade.jpg', 'facilities', 'The building', 'ಕಟ್ಟಡ', 16, 9],
  ['tt-serve-bw.jpg', 'table-tennis', 'The serve', 'ಸರ್ವ್', 3, 2],
  ['k-deepavali.jpg', 'club-life', 'Deepavali', 'ದೀಪಾವಳಿ', 16, 9],
  ['k-centenary.jpg', 'centenary', 'Lighting the lamp', 'ದೀಪ ಬೆಳಗುವಿಕೆ', 16, 9],
  ['k-trophies.jpg', 'old-kosmos', 'The trophy cabinet', 'ಟ್ರೋಫಿ ಕಪಾಟು', 3, 2],
  ['snooker-rack.jpg', 'facilities', 'Reds racked', 'ಕೆಂಪು ಚೆಂಡುಗಳು', 3, 2],
  ['tt-rally.jpg', 'table-tennis', 'Rally', 'ರ‍್ಯಾಲಿ', 3, 2],
  ['billiards-players.jpg', 'club-life', 'An evening at the table', 'ಟೇಬಲ್ ಬಳಿ ಸಂಜೆ', 3, 2],
  ['trophy-wall.jpg', 'old-kosmos', 'Cups through the years', 'ವರ್ಷಗಳ ಕಪ್‌ಗಳು', 3, 2],
  ['tt-paddles-blue.jpg', 'table-tennis', 'Bats and ball', 'ಬ್ಯಾಟ್ ಮತ್ತು ಚೆಂಡು', 3, 2],
];
export const gallery = () => page({
  key: 'gallery', tone: 'light',
  title: 'Gallery · Kosmos Club, Dharwad',
  description: 'Photos of table tennis, billiards, snooker, the gym, festivals and the centenary at Kosmos Club, Dharwad.',
  ogImage: 'k-deepavali.jpg',
  body: `
<section class="page-hero page-hero--plain"><div class="page-hero__frame" style="min-height:56svh">
  <div class="page-hero__big" aria-hidden="true">LIFE</div>
  <div class="crumbs" data-reveal data-enter><a class="chip chip--glass" href="index.html">${t('Home', 'ಮುಖಪುಟ')}</a><span class="chip chip--glass"><span class="dot"></span>${t('Gallery', 'ಗ್ಯಾಲರಿ')}</span></div>
  <div class="page-hero__row">
    <h1 data-split data-enter>${t('Club life, in pictures.', 'ಚಿತ್ರಗಳಲ್ಲಿ ಕ್ಲಬ್ ಜೀವನ.')}</h1>
    <div data-reveal data-enter><p>${t('Training, tournaments, festivals and a hundred years of the club.', 'ತರಬೇತಿ, ಟೂರ್ನಿಗಳು, ಹಬ್ಬಗಳು ಮತ್ತು ಕ್ಲಬ್‌ನ ನೂರು ವರ್ಷಗಳು.')}</p>${btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' })}</div>
  </div>
</div></section>

<section class="sec">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Albums" data-reveal>
      <button type="button" data-filter="all" aria-pressed="true">${t('All', 'ಎಲ್ಲಾ')}</button>
      ${albums.map(([k, en, kn]) => `<button type="button" data-filter="${k}" aria-pressed="false">${t(en, kn)}</button>`).join('')}
    </div>
    <div class="masonry mt-m">
      ${shots.map(([f, a, en, kn, w, h]) => {
        const alb = albums.find((x) => x[0] === a);
        return `<a class="g-item" href="assets/img/${f}" data-album="${a}" data-reveal>${img(f, en, { w: w * 100, h: h * 100 })}<span class="g-cap"><span>${t(en, kn)}</span><span>${t(alb[1], alb[2])}</span></span></a>`;
      }).join('')}
    </div>
    <p class="muted mt-m center" style="font-size:.9rem">${tbc('Old Kosmos album: historic photos, documents and trophies from the club archive', 'ಹಳೆಯ ಕಾಸ್ಮಸ್: ಕ್ಲಬ್ ದಾಖಲೆಗಳಿಂದ ಐತಿಹಾಸಿಕ ಚಿತ್ರಗಳು, ದಾಖಲೆಗಳು ಮತ್ತು ಟ್ರೋಫಿಗಳು')}</p>
  </div>
</section>

<div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer">
  <div class="lightbox__top"><span class="lightbox__count">1 / 1</span><button type="button" data-lb="close" aria-label="Close">${I.close}</button></div>
  <div class="lightbox__stage"><img src="" alt=""></div>
  <div class="lightbox__nav"><button type="button" data-lb="prev" aria-label="Previous photo">${I.left}</button><span class="lightbox__cap" style="align-self:center;min-width:200px;text-align:center"></span><button type="button" data-lb="next" aria-label="Next photo">${I.right}</button></div>
</div>

${ctaBand({ en: 'Come and be in the next photo.', kn: 'ಮುಂದಿನ ಚಿತ್ರದಲ್ಲಿ ನೀವಿರಿ.', primary: btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' }), secondary: visit('btn--light') })}
`,
});

/* =========================================================================
   9. CONTACT
   ========================================================================= */
export const contact = () => page({
  key: 'contact', tone: 'light',
  title: 'Contact · Kosmos Club, Court Road, Dharwad',
  description: 'Call 0836 244 1720, send an enquiry or visit Kosmos Club on Court Road, Line Bazar, opposite Apsara Hotel, near Court Circle, Dharwad 580001.',
  ogImage: 'k-facade.jpg',
  body: `
${pageHero({ en: 'Call, message or visit.', kn: 'ಕರೆ ಮಾಡಿ, ಸಂದೇಶ ಕಳುಹಿಸಿ ಅಥವಾ ಭೇಟಿ ನೀಡಿ.', pen: 'Court Road, Line Bazar, opposite Apsara Hotel, near Court Circle, Dharwad 580001.', pkn: 'ಕೋರ್ಟ್ ರಸ್ತೆ, ಲೈನ್ ಬಜಾರ್, ಅಪ್ಸರಾ ಹೋಟೆಲ್ ಎದುರು, ಕೋರ್ಟ್ ವೃತ್ತದ ಬಳಿ, ಧಾರವಾಡ 580001.', media: img('k-facade.jpg', 'The Kosmos Club building on Court Road', { eager: true }), chipEn: 'Contact', chipKn: 'ಸಂಪರ್ಕ', big: 'HELLO', ctas: btn(CLUB.phoneHref, 'Call the Club', 'ಕ್ಲಬ್‌ಗೆ ಕರೆ ಮಾಡಿ', { kind: 'btn--orange', icon: I.phone }) + btn(directions, 'Get Directions', 'ದಾರಿ ತೋರಿಸಿ', { kind: 'btn--ghost', icon: I.pin, attrs: 'target="_blank" rel="noopener"' }) })}

<section class="sec">
  <div class="wrap grid g-12">
    <div class="span-6">
      ${marker('A', 'Reach the club', 'ಕ್ಲಬ್ ಸಂಪರ್ಕಿಸಿ')}
      <dl class="ilist" data-reveal>
        <div><dt>${t('Address', 'ವಿಳಾಸ')}</dt><dd>${t('Court Road, Line Bazar, opposite Apsara Hotel, near Court Circle, Dharwad 580001', 'ಕೋರ್ಟ್ ರಸ್ತೆ, ಲೈನ್ ಬಜಾರ್, ಅಪ್ಸರಾ ಹೋಟೆಲ್ ಎದುರು, ಕೋರ್ಟ್ ವೃತ್ತದ ಬಳಿ, ಧಾರವಾಡ 580001')}</dd></div>
        <div><dt>${t('Phone', 'ದೂರವಾಣಿ')}</dt><dd><a class="link" href="${CLUB.phoneHref}">${CLUB.phoneDisplay}</a></dd></div>
        <div><dt>WhatsApp</dt><dd>${CLUB.whatsapp ? `<a class="link" href="${waHref()}">+${CLUB.whatsapp}</a>` : tbc('WhatsApp number', 'ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಸಂಖ್ಯೆ')}</dd></div>
        <div><dt>${t('Email', 'ಇಮೇಲ್')}</dt><dd>${CLUB.email ? `<a class="link" href="mailto:${CLUB.email}">${CLUB.email}</a>` : tbc('Email address', 'ಇಮೇಲ್ ವಿಳಾಸ')}</dd></div>
        <div><dt>${t('Office hours', 'ಕಚೇರಿ ಸಮಯ')}</dt><dd>${tbc('Office hours', 'ಕಚೇರಿ ಸಮಯ')}</dd></div>
        <div><dt>${t('Club hours', 'ಕ್ಲಬ್ ಸಮಯ')}</dt><dd>${tbc('Club hours and weekly holiday', 'ಕ್ಲಬ್ ಸಮಯ ಮತ್ತು ವಾರದ ರಜೆ')}</dd></div>
      </dl>
    </div>
    <div class="span-6">
      ${marker('B', 'Whom to ask', 'ಯಾರನ್ನು ಕೇಳಬೇಕು')}
      <div class="grid" data-reveal>
        ${[[I.people, 'Membership', 'ಸದಸ್ಯತ್ವ', 'membership'], [I.paddle, 'Table tennis training', 'ಟೇಬಲ್ ಟೆನಿಸ್ ತರಬೇತಿ', 'training'], [I.calendar, 'Events and tournaments', 'ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ಟೂರ್ನಿ', 'events']]
          .map(([ic, a, b]) => `<a class="card row" href="#enquire" style="gap:18px;flex-wrap:nowrap"><span class="icon-tile" style="margin:0">${ic}</span><div style="flex:1"><h3 style="font-size:1.2rem;margin:0">${t(a, b)}</h3><p class="muted" style="margin:2px 0 0;font-size:.9rem">${tbc('Name of the person who answers', 'ಉತ್ತರಿಸುವವರ ಹೆಸರು')}</p></div><span class="round-btn" style="background:var(--sand)">${I.ne}</span></a>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="sheet"><div class="panel wrap">
  <div class="map" data-reveal>
    <iframe title="Map showing Kosmos Club, Court Road, Dharwad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(CLUB.mapsQuery)}&output=embed"></iframe>
  </div>
  <div class="row mt-s" style="justify-content:center">${btn(directions, 'Get Directions', 'ದಾರಿ ತೋರಿಸಿ', { kind: 'btn--orange', icon: I.pin, attrs: 'target="_blank" rel="noopener"' })}</div>
</div></section>

<section class="sec">
  <div class="wrap">
    ${marker('C', 'Plan your visit', 'ನಿಮ್ಮ ಭೇಟಿ ಯೋಜಿಸಿ')}
    <div class="grid g-4">
      ${[[I.pin, 'Finding us', 'ನಮ್ಮನ್ನು ತಲುಪುವುದು', t('Opposite Apsara Hotel, a short walk from Court Circle.', 'ಅಪ್ಸರಾ ಹೋಟೆಲ್ ಎದುರು, ಕೋರ್ಟ್ ವೃತ್ತದಿಂದ ಕೆಲವೇ ಹೆಜ್ಜೆ.')], [I.doc, 'Parking', 'ವಾಹನ ನಿಲುಗಡೆ', tbc('Two- and four-wheeler parking', 'ದ್ವಿಚಕ್ರ ಮತ್ತು ನಾಲ್ಕುಚಕ್ರ ವಾಹನ ನಿಲುಗಡೆ')], [I.people, 'Guests', 'ಅತಿಥಿಗಳು', tbc('Guest rules for visitors', 'ಸಂದರ್ಶಕರಿಗೆ ಅತಿಥಿ ನಿಯಮ')], [I.check, 'Access', 'ಪ್ರವೇಶ', tbc('Wheelchair access', 'ಗಾಲಿಕುರ್ಚಿ ಪ್ರವೇಶ')]]
        .map(([ic, a, b, c], i) => `<div class="card" data-reveal style="--d:${i * 0.06}s"><span class="icon-tile">${ic}</span><h3 style="font-size:1.2rem">${t(a, b)}</h3><p class="muted" style="margin:0">${c}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="sheet" id="enquire"><div class="panel on-gray sec">
  <div class="wrap grid g-12">
    <div class="span-5">
      ${marker('D', 'Enquiry', 'ವಿಚಾರಣೆ')}
      <h2 id="c-title" data-split>${t('Send a message to the office.', 'ಕಚೇರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.')}</h2>
      <p class="lead mt-m muted" data-reveal>${t('Membership, training or events: one short form, and the office calls you back.', 'ಸದಸ್ಯತ್ವ, ತರಬೇತಿ ಅಥವಾ ಕಾರ್ಯಕ್ರಮ: ಒಂದು ಚಿಕ್ಕ ನಮೂನೆ, ಕಚೇರಿ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.')}</p>
      <div class="row mt-m">${btn(CLUB.phoneHref, CLUB.phoneDisplay, CLUB.phoneDisplay, { kind: 'btn--light', icon: I.phone })}</div>
    </div>
    <div class="span-7"><div class="card" style="background:#fff">${enquiryForm('c', 'membership')}</div></div>
  </div>
</div></section>
`,
});

/* =========================================================================
   PRIVACY
   ========================================================================= */
export const privacy = () => page({
  key: 'privacy', tone: 'light',
  title: 'Privacy policy · Kosmos Club, Dharwad',
  description: 'What the Kosmos Club enquiry forms collect, why, who sees it and how to ask for your details to be deleted.',
  body: `
<section class="page-hero page-hero--plain"><div class="page-hero__frame" style="min-height:48svh">
  <div class="crumbs" data-reveal data-enter><a class="chip chip--glass" href="index.html">${t('Home', 'ಮುಖಪುಟ')}</a><span class="chip chip--glass"><span class="dot"></span>${t('Privacy', 'ಗೌಪ್ಯತೆ')}</span></div>
  <h1 data-split data-enter>${t('Privacy policy.', 'ಗೌಪ್ಯತೆ ನೀತಿ.')}</h1>
</div></section>
<section class="sec">
  <div class="wrap" style="max-width:860px">
    ${[
      ['What we collect', 'ನಾವು ಸಂಗ್ರಹಿಸುವುದು', 'The enquiry forms ask for your name, phone number, area or city, what you are asking about and an optional message. The site sets no advertising or tracking cookies. It remembers your language choice in your own browser.', 'ವಿಚಾರಣಾ ನಮೂನೆಗಳು ನಿಮ್ಮ ಹೆಸರು, ದೂರವಾಣಿ ಸಂಖ್ಯೆ, ಪ್ರದೇಶ ಅಥವಾ ನಗರ, ವಿಚಾರಣೆಯ ವಿಷಯ ಮತ್ತು ಐಚ್ಛಿಕ ಸಂದೇಶವನ್ನು ಕೇಳುತ್ತವೆ. ಈ ತಾಣ ಜಾಹೀರಾತು ಅಥವಾ ಟ್ರ್ಯಾಕಿಂಗ್ ಕುಕೀಗಳನ್ನು ಬಳಸುವುದಿಲ್ಲ. ನಿಮ್ಮ ಭಾಷೆಯ ಆಯ್ಕೆಯನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನೆನಪಿಡುತ್ತದೆ.'],
      ['Why', 'ಏಕೆ', 'Only to reply to your enquiry. We do not use your details for marketing and we do not sell or share them.', 'ನಿಮ್ಮ ವಿಚಾರಣೆಗೆ ಉತ್ತರಿಸಲು ಮಾತ್ರ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಮಾರಾಟಕ್ಕೆ ಬಳಸುವುದಿಲ್ಲ, ಮಾರುವುದಿಲ್ಲ ಅಥವಾ ಹಂಚುವುದಿಲ್ಲ.'],
      ['Who sees it', 'ಯಾರು ನೋಡುತ್ತಾರೆ', 'The club office and the committee member who answers enquiries. The form sends your details to the club office by email, through the website host (Vercel) and an email delivery service (Resend); they do not use them for anything else.', 'ಕ್ಲಬ್ ಕಚೇರಿ ಮತ್ತು ವಿಚಾರಣೆಗಳಿಗೆ ಉತ್ತರಿಸುವ ಆಡಳಿತ ಮಂಡಳಿ ಸದಸ್ಯರು. ಫಾರ್ಮ್ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ವೆಬ್‌ಸೈಟ್ ಹೋಸ್ಟ್ (Vercel) ಮತ್ತು ಇಮೇಲ್ ಸೇವೆ (Resend) ಮೂಲಕ ಕ್ಲಬ್ ಕಚೇರಿಗೆ ಇಮೇಲ್ ಮಾಡುತ್ತದೆ; ಅವರು ಅವುಗಳನ್ನು ಬೇರೆ ಯಾವುದಕ್ಕೂ ಬಳಸುವುದಿಲ್ಲ.'],
      ['How long we keep it', 'ಎಷ್ಟು ಕಾಲ ಇಡುತ್ತೇವೆ', 'Until your enquiry is answered, then for no longer than the club needs it.', 'ನಿಮ್ಮ ವಿಚಾರಣೆಗೆ ಉತ್ತರಿಸುವವರೆಗೆ; ನಂತರ ಕ್ಲಬ್‌ಗೆ ಅಗತ್ಯವಿರುವಷ್ಟು ಕಾಲ ಮಾತ್ರ.'],
      ['Deleting your details', 'ನಿಮ್ಮ ವಿವರ ಅಳಿಸುವುದು', `Call the office on ${CLUB.phoneDisplay} and ask us to delete your enquiry. We will confirm when it is done.`, `ನಿಮ್ಮ ವಿಚಾರಣೆ ಅಳಿಸಲು ಕಚೇರಿಗೆ ${CLUB.phoneDisplay} ಗೆ ಕರೆ ಮಾಡಿ. ಅಳಿಸಿದ ನಂತರ ಖಚಿತಪಡಿಸುತ್ತೇವೆ.`],
    ].map(([a, b, c, d]) => `<div class="grid g-12" style="padding:28px 0;border-top:1px solid var(--line)" data-reveal><h2 class="span-4" style="font-size:1.5rem">${t(a, b)}</h2><p class="span-8 lead" style="margin:0">${t(c, d)}</p></div>`).join('')}
    <p class="muted mt-m">${t('Last updated: December 2026.', 'ಕೊನೆಯ ಪರಿಷ್ಕರಣೆ: ಡಿಸೆಂಬರ್ 2026.')} ${tbc('Committee approval', 'ಆಡಳಿತ ಮಂಡಳಿ ಅನುಮೋದನೆ')}</p>
  </div>
</section>
`,
});
