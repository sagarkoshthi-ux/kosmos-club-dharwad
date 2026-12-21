import { t, tbc, I, btn, marker, img, video, page, ctaBand, pageHero, waHref, CLUB, enquiryForm } from './lib.mjs';

const wa = (kind = 'btn--light') => btn(waHref(), CLUB.whatsapp ? 'WhatsApp Us' : 'Message Us', CLUB.whatsapp ? 'ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಮಾಡಿ' : 'ಸಂದೇಶ ಕಳುಹಿಸಿ', { kind, icon: I.wa });

/* =========================================================================
   1. HOME
   ========================================================================= */
export const home = () => page({
  key: 'home', tone: 'light', loader: true,
  title: 'Kosmos Club, Dharwad · Table tennis, billiards, snooker and gym since 1924',
  description: 'Kosmos Club near Court Circle, Dharwad: a members’ club since 1924 for table tennis, billiards, snooker, the gym and good company. Send an enquiry to join.',
  body: `
<section class="hero">
  <div class="hero__frame">
    <div class="hero__media">${video('hero-rally.mp4', 'k-hero-hall.jpg', { id: 'heroVid' })}</div>
    <div class="orbit" aria-hidden="true" style="width:min(70vw,900px);height:min(22vw,280px);left:48%;top:44%;--orx:min(35vw,450px);opacity:.5"></div>
    <div class="hero__content">
      <div>
        <span class="chip chip--glass" data-reveal data-enter><span class="dot live"></span>${t('Members’ club · Court Circle, Dharwad', 'ಸದಸ್ಯರ ಕ್ಲಬ್ · ಕೋರ್ಟ್ ವೃತ್ತ, ಧಾರವಾಡ')}</span>
        <h1 class="mt-s" data-split data-enter>${t('Kosmos Club, Dharwad. <em>Since 1924.</em>', 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್, ಧಾರವಾಡ. <em>1924 ರಿಂದ.</em>')}</h1>
        <p class="hero__text" data-reveal data-enter>${t('Play table tennis, billiards and snooker, use the gym and meet good company near Court Circle.', 'ಕೋರ್ಟ್ ವೃತ್ತದ ಬಳಿ ಟೇಬಲ್ ಟೆನಿಸ್, ಬಿಲಿಯರ್ಡ್ಸ್ ಮತ್ತು ಸ್ನೂಕರ್ ಆಡಿ, ಜಿಮ್ ಬಳಸಿ ಮತ್ತು ಉತ್ತಮ ಒಡನಾಟ ಪಡೆಯಿರಿ.')}</p>
        <div class="row hero__ctas" data-reveal data-enter>${btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' })}${btn('contact.html', 'Visit the Club', 'ಕ್ಲಬ್‌ಗೆ ಭೇಟಿ ನೀಡಿ', { kind: 'btn--ghost', icon: I.pin })}</div>
      </div>
      <div class="hero__side" data-reveal data-enter>
        <a class="glass" href="events.html" style="display:block">
          <span class="chip chip--orange" style="font-size:.75rem;padding:5px 10px">${t('Weekly league', 'ವಾರದ ಲೀಗ್')}</span>
          <h3 class="mt-s">${t('72nd weekly table tennis league', '72ನೇ ವಾರದ ಟೇಬಲ್ ಟೆನಿಸ್ ಲೀಗ್')}</h3>
          <p>${t('Played 4 July 2026. See results and the next round.', '4 ಜುಲೈ 2026 ರಂದು ನಡೆಯಿತು. ಫಲಿತಾಂಶ ಮತ್ತು ಮುಂದಿನ ಸುತ್ತು ನೋಡಿ.')}</p>
          <div class="row between"><span style="font-size:.8rem;font-weight:700">${t('Events and results', 'ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ಫಲಿತಾಂಶ')}</span><span class="round-btn" style="width:40px;height:40px">${I.ne}</span></div>
        </a>
        <div class="glass">
          <div class="row" style="margin:0;gap:14px">
            <img src="assets/logo/kosmos-seal-white.svg" alt="" width="64" height="64" style="width:64px;height:64px">
            <div><h3>${t('100 years and counting', '100 ವರ್ಷಗಳ ಪಯಣ')}</h3><p>${t('Centenary celebrated on 29 December 2024.', 'ಶತಮಾನೋತ್ಸವ 29 ಡಿಸೆಂಬರ್ 2024 ರಂದು ಆಚರಿಸಲಾಯಿತು.')}</p></div>
          </div>
        </div>
      </div>
    </div>
    <div class="hero__giant" aria-hidden="true"><span>K</span><span>O</span><span>S</span><span>M</span><span>O</span><span>S</span></div>
    <div class="hero__base">
      <span class="scroll-cue"><i></i>${t('Scroll', 'ಕೆಳಗೆ ಸರಿಸಿ')}</span>
      <button class="vid-toggle" type="button" data-video-toggle="#heroVid" aria-label="Pause or play background video"><span class="vt-pause">${I.pause}${t('Pause video', 'ವಿಡಿಯೋ ನಿಲ್ಲಿಸಿ')}</span><span class="vt-play" hidden>${I.play}${t('Play video', 'ವಿಡಿಯೋ ಪ್ಲೇ')}</span></button>
    </div>
  </div>
</section>

<div class="marquee" aria-label="Quick facts">
  <div class="marquee__track">${[0, 1].map((k) => `<div class="marquee__item" ${k ? 'aria-hidden="true"' : ''}>
    <span>${t('Founded in 1924', '1924 ರಲ್ಲಿ ಸ್ಥಾಪನೆ')}</span><i></i>
    <span class="ol">${t('State ranking tournament host, 2024', 'ರಾಜ್ಯ ರ‍್ಯಾಂಕಿಂಗ್ ಟೂರ್ನಿ ಆತಿಥ್ಯ, 2024')}</span><i></i>
    <span>${t('Weekly table tennis league', 'ವಾರದ ಟೇಬಲ್ ಟೆನಿಸ್ ಲೀಗ್')}</span><i></i>
    <span class="ol">${t('Billiards · Snooker · Gym', 'ಬಿಲಿಯರ್ಡ್ಸ್ · ಸ್ನೂಕರ್ · ಜಿಮ್')}</span><i></i>
    <span lang="kn" style="display:inline!important">ಕಾಸ್ಮಸ್ ಕ್ಲಬ್, ಧಾರವಾಡ</span><i></i></div>`).join('')}</div>
</div>

<section class="sec">
  <div class="wrap">
    ${marker('A', 'About the club', 'ಕ್ಲಬ್ ಬಗ್ಗೆ')}
    <div class="split">
      <div class="split__text">
        <h2 data-split>${t('A hundred years of <em>play</em> on Court Road.', 'ಕೋರ್ಟ್ ರಸ್ತೆಯಲ್ಲಿ ನೂರು ವರ್ಷಗಳ <em>ಆಟ</em>.')}</h2>
        <p class="lead mt-m" data-reveal>${t('Kosmos Club has been part of Dharwad for over 100 years. Members and their families come here to play, stay fit and spend time together.', 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್ 100 ವರ್ಷಗಳಿಗೂ ಹೆಚ್ಚು ಕಾಲದಿಂದ ಧಾರವಾಡದ ಭಾಗವಾಗಿದೆ. ಸದಸ್ಯರು ಮತ್ತು ಅವರ ಕುಟುಂಬಗಳು ಇಲ್ಲಿ ಆಡಲು, ಸದೃಢರಾಗಿರಲು ಮತ್ತು ಒಟ್ಟಿಗೆ ಸಮಯ ಕಳೆಯಲು ಬರುತ್ತಾರೆ.')}</p>
        <a class="link mt-s" href="story.html" data-reveal>${t('Read Our Story', 'ನಮ್ಮ ಕಥೆ ಓದಿ')}${I.arrow}</a>
      </div>
      <div class="split__media">
        <div class="frame ratio-43" data-clip>${img('k-facade.jpg', 'The Kosmos Club building on Court Road, Dharwad, with its arched verandah and green shutters')}
          <span class="chip"><span class="dot"></span>${t('Court Road, Dharwad', 'ಕೋರ್ಟ್ ರಸ್ತೆ, ಧಾರವಾಡ')}</span></div>
      </div>
    </div>
    <div class="stats mt-l">
      <div class="stat" data-reveal><b><span data-count="1924" data-from="1800">1924</span></b><span>${t('The year the club began', 'ಕ್ಲಬ್ ಆರಂಭವಾದ ವರ್ಷ')}</span></div>
      <div class="stat" data-reveal style="--d:.08s"><b><span data-count="100">100</span><sup>+</sup></b><span>${t('Years in Dharwad', 'ಧಾರವಾಡದಲ್ಲಿ ವರ್ಷಗಳು')}</span></div>
      <div class="stat" data-reveal style="--d:.16s"><b><span data-count="123">123</span></b><span>${t('Members, reported at the centenary', 'ಶತಮಾನೋತ್ಸವದಲ್ಲಿ ವರದಿಯಾದ ಸದಸ್ಯರು')}</span></div>
      <div class="stat" data-reveal style="--d:.24s"><b><span data-count="72">72</span><sup>nd</sup></b><span>${t('Weekly league, July 2026', 'ವಾರದ ಲೀಗ್, ಜುಲೈ 2026')}</span></div>
    </div>
  </div>
</section>

<section class="sheet"><div class="panel on-blue sec">
  <div class="wrap">
    ${marker('B', 'Table tennis', 'ಟೇಬಲ್ ಟೆನಿಸ್')}
    <div class="grid g-12" style="align-items:end">
      <div class="span-7"><h2 data-split style="font-size:clamp(2.6rem,6vw,5.6rem)">${t('The club’s <em>strongest</em> game.', 'ಕ್ಲಬ್‌ನ <em>ಪ್ರಮುಖ</em> ಆಟ.')}</h2></div>
      <div class="span-5" data-reveal><p class="lead">${t('Students and members train here every day, from young players to seniors over 50. The weekly league keeps everyone match-sharp, and the club has hosted state-level tournaments.', 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸದಸ್ಯರು ಇಲ್ಲಿ ಪ್ರತಿದಿನ ಅಭ್ಯಾಸ ಮಾಡುತ್ತಾರೆ, ಯುವ ಆಟಗಾರರಿಂದ 50 ದಾಟಿದ ಹಿರಿಯರವರೆಗೆ. ವಾರದ ಲೀಗ್ ಎಲ್ಲರನ್ನೂ ಸಿದ್ಧವಾಗಿರಿಸುತ್ತದೆ; ಕ್ಲಬ್ ರಾಜ್ಯಮಟ್ಟದ ಟೂರ್ನಿಗಳಿಗೂ ಆತಿಥ್ಯ ವಹಿಸಿದೆ.')}</p>
        ${btn('table-tennis.html', 'See Table Tennis', 'ಟೇಬಲ್ ಟೆನಿಸ್ ನೋಡಿ', { kind: 'btn--light' })}</div>
    </div>
    <div class="grid g-12 mt-l">
      <div class="span-8 frame ratio-32" data-clip>${img('k-coach.jpg', 'A coach runs a multi-ball drill for young players at the club’s table tennis hall')}<span class="chip"><span class="dot live"></span>${t('Daily training', 'ದೈನಂದಿನ ತರಬೇತಿ')}</span></div>
      <div class="span-4 frame" style="min-height:100%" data-clip>${video('ball.mp4', 'poster-ball.jpg')}<span class="chip chip--glass">${t('Slow motion', 'ನಿಧಾನ ಚಲನೆ')}</span></div>
    </div>
  </div>
</div></section>

<section class="sec">
  <div class="wrap" data-rail>
    <div class="row between" style="align-items:end">
      <div>${marker('C', 'Facilities', 'ಸೌಲಭ್ಯಗಳು')}<h2 data-split>${t('Everything a member can use.', 'ಸದಸ್ಯರು ಬಳಸಬಹುದಾದ ಎಲ್ಲವೂ.')}</h2></div>
      <div class="rail-nav"><button type="button" data-dir="-1" aria-label="Previous">${I.left}</button><button type="button" data-dir="1" aria-label="Next">${I.right}</button></div>
    </div>
    <div class="rail mt-m">
      ${[
        ['table-tennis.html', 'tt-match.jpg', 'Table Tennis', 'ಟೇಬಲ್ ಟೆನಿಸ್', 'Training, league and tournaments', 'ತರಬೇತಿ, ಲೀಗ್, ಟೂರ್ನಿಗಳು', 'Players in a doubles rally at the table tennis hall'],
        ['facilities.html#billiards', 'k-billiards.jpg', 'Billiards', 'ಬಿಲಿಯರ್ಡ್ಸ್', 'English billiards under the lamps', 'ದೀಪಗಳ ಕೆಳಗೆ ಬಿಲಿಯರ್ಡ್ಸ್', 'A member lines up a billiards shot in the club’s cue room'],
        ['facilities.html#snooker', 'k-snooker.jpg', 'Snooker', 'ಸ್ನೂಕರ್', 'A full-size table, kept with care', 'ಎಚ್ಚರಿಕೆಯಿಂದ ಕಾಯ್ದ ಪೂರ್ಣ ಟೇಬಲ್', 'A snooker table seen from above with the reds racked'],
        ['facilities.html#gym', 'k-gym.jpg', 'Gym', 'ಜಿಮ್', 'Weights and cardio in daylight', 'ತೂಕ ಮತ್ತು ಕಾರ್ಡಿಯೋ', 'Members working out in the club gym under arched windows'],
        ['events.html', 'k-deepavali.jpg', 'Club life', 'ಕ್ಲಬ್ ಜೀವನ', 'Festivals, music and family evenings', 'ಹಬ್ಬ, ಸಂಗೀತ, ಕುಟುಂಬದ ಸಂಜೆಗಳು', 'Families celebrating Deepavali with lamps on the club steps'],
      ].map(([h, f, en, kn, sen, skn, alt]) => `<a href="${h}" class="frame">${img(f, alt)}<div class="frame__foot"><div><h3>${t(en, kn)}</h3><p>${t(sen, skn)}</p></div><span class="round-btn">${I.ne}</span></div></a>`).join('')}
      <div class="frame" style="display:grid;place-items:center;text-align:center;padding:24px;background:var(--sand)"><div><span class="icon-tile" style="margin-inline:auto">${I.doc}</span><h3>${t('Dining', 'ಉಪಾಹಾರ')}</h3><p class="muted mt-s">${tbc('Club to confirm dining and other spaces', 'ಉಪಾಹಾರ ಮತ್ತು ಇತರ ಸ್ಥಳಗಳನ್ನು ಕ್ಲಬ್ ಖಚಿತಪಡಿಸಬೇಕು')}</p></div></div>
    </div>
  </div>
</section>

<section class="sheet"><div class="panel on-green sec">
  <div class="wrap">
    ${marker('D', 'Why join', 'ಏಕೆ ಸೇರಬೇಕು')}
    <h2 data-split class="maxw-m">${t('Four good reasons to <em>belong</em> here.', 'ಇಲ್ಲಿ <em>ಸೇರಲು</em> ನಾಲ್ಕು ಕಾರಣಗಳು.')}</h2>
    <div class="grid g-4 mt-l">
      ${[
        [I.paddle, 'Sport and fitness', 'ಕ್ರೀಡೆ ಮತ್ತು ಸದೃಢತೆ', 'Table tennis, billiards, snooker and a gym under one roof.', 'ಟೇಬಲ್ ಟೆನಿಸ್, ಬಿಲಿಯರ್ಡ್ಸ್, ಸ್ನೂಕರ್ ಮತ್ತು ಜಿಮ್ ಒಂದೇ ಸೂರಿನಡಿ.'],
        [I.family, 'For the whole family', 'ಇಡೀ ಕುಟುಂಬಕ್ಕೆ', 'Members bring their families to play, train and celebrate.', 'ಸದಸ್ಯರು ಆಡಲು, ಅಭ್ಯಾಸಿಸಲು, ಸಂಭ್ರಮಿಸಲು ಕುಟುಂಬ ಸಮೇತ ಬರುತ್ತಾರೆ.'],
        [I.people, 'Friendships', 'ಸ್ನೇಹ', 'Meet people from across Dharwad, some of them for decades.', 'ಧಾರವಾಡದಾದ್ಯಂತದ ಜನರನ್ನು ಭೇಟಿಯಾಗಿ, ಕೆಲವರು ದಶಕಗಳ ಸ್ನೇಹಿತರು.'],
        [I.trophy, 'Club events', 'ಕ್ಲಬ್ ಕಾರ್ಯಕ್ರಮಗಳು', 'A weekly league, tournaments, festivals and music evenings.', 'ವಾರದ ಲೀಗ್, ಟೂರ್ನಿಗಳು, ಹಬ್ಬಗಳು ಮತ್ತು ಸಂಗೀತ ಸಂಜೆಗಳು.'],
      ].map(([ic, en, kn, pen, pkn], i) => `<div class="card" data-reveal style="--d:${i * 0.08}s"><span class="icon-tile">${ic}</span><h3>${t(en, kn)}</h3><p class="muted">${t(pen, pkn)}</p></div>`).join('')}
    </div>
  </div>
</div></section>

<section class="sheet mt-l"><div class="panel on-ink sec">
  <div class="wrap">
    <div class="row between" style="align-items:end">
      <div>${marker('E', 'Latest news', 'ಇತ್ತೀಚಿನ ಸುದ್ದಿ')}<h2 data-split>${t('Results and what’s next.', 'ಫಲಿತಾಂಶ ಮತ್ತು ಮುಂದೇನು.')}</h2></div>
      ${btn('events.html', 'All events', 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು', { kind: 'btn--light' })}
    </div>
    <div class="rows mt-m">
      ${[
        ['events.html#league', 'k-league.jpg', '4 Jul', '2026', 'ಜುಲೈ 4', '72nd weekly table tennis league', '72ನೇ ವಾರದ ಟೇಬಲ್ ಟೆನಿಸ್ ಲೀಗ್', [t('League result', 'ಲೀಗ್ ಫಲಿತಾಂಶ'), tbc('Winner and runner-up', 'ವಿಜೇತ ಮತ್ತು ರನ್ನರ್‌ಅಪ್')]],
        ['events.html#upcoming', 'k-hero-hall.jpg', tbc('Next date', 'ಮುಂದಿನ ದಿನಾಂಕ'), '', '', 'Next event at the club', 'ಕ್ಲಬ್‌ನ ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮ', [tbc('Name, time and who can attend', 'ಹೆಸರು, ಸಮಯ, ಯಾರು ಭಾಗವಹಿಸಬಹುದು')]],
        ['events.html#centenary', 'k-centenary.jpg', '29 Dec', '2024', 'ಡಿ. 29', 'Centenary ceremony', 'ಶತಮಾನೋತ್ಸವ ಸಮಾರಂಭ', [t('Club life', 'ಕ್ಲಬ್ ಜೀವನ'), t('Sannidhi Auditorium, JSS', 'ಸನ್ನಿಧಿ ಸಭಾಂಗಣ, ಜೆಎಸ್ಎಸ್')]],
        ['events.html#state-ranking', 'tt-player-red.jpg', 'Nov', '2024', 'ನವೆಂಬರ್', 'Karnataka state ranking table tennis tournament', 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ರ‍್ಯಾಂಕಿಂಗ್ ಟೇಬಲ್ ಟೆನಿಸ್ ಟೂರ್ನಿ', [t('Centenary tournament', 'ಶತಮಾನೋತ್ಸವ ಟೂರ್ನಿ'), t('Results', 'ಫಲಿತಾಂಶ')]],
      ].map(([h, im, d, y, dkn, en, kn, chips]) => `<a class="erow" href="${h}" data-img="assets/img/${im}"><div class="erow__date">${dkn ? t(d, dkn) : d}<small>${y}</small></div><div><div class="erow__title">${t(en, kn)}</div><div class="erow__meta">${chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div></div><span class="round-btn">${I.ne}</span></a>`).join('')}
    </div>
  </div>
</div></section>

<section class="sec">
  <div class="wrap">
    ${marker('F', 'What members say', 'ಸದಸ್ಯರ ಮಾತು')}
    <div class="grid g-12" style="align-items:stretch">
      <div class="span-7 card" data-reveal style="display:flex;flex-direction:column;justify-content:space-between;gap:40px;background:var(--paper)">
        <p class="quote">${tbc('A real quote from a member, used with their name and permission.', 'ಸದಸ್ಯರೊಬ್ಬರ ನಿಜವಾದ ಮಾತು, ಅವರ ಹೆಸರು ಮತ್ತು ಅನುಮತಿಯೊಂದಿಗೆ.')}</p>
        <div class="row between"><div><b>${tbc('Member name', 'ಸದಸ್ಯರ ಹೆಸರು')}</b><div class="muted" style="font-size:.9rem">${tbc('Member since [year]', 'ಸದಸ್ಯತ್ವ [ವರ್ಷ] ರಿಂದ')}</div></div><span class="chip"><span class="dot"></span>1 / 3</span></div>
      </div>
      <div class="span-5 frame" style="min-height:420px" data-clip>${img('k-seniors.jpg', 'Two senior members laughing during an early-morning game of table tennis')}
        <div class="frame__foot"><div><h3>${t('Players over 50, every morning', '50 ದಾಟಿದ ಆಟಗಾರರು, ಪ್ರತಿ ಮುಂಜಾನೆ')}</h3></div><a class="round-btn" href="table-tennis.html" aria-label="Table tennis">${I.ne}</a></div></div>
    </div>
  </div>
</section>

${ctaBand({ en: 'Come and see the club before you decide.', kn: 'ನಿರ್ಧರಿಸುವ ಮೊದಲು ಕ್ಲಬ್‌ಗೆ ಬಂದು ನೋಡಿ.', primary: btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' }), secondary: wa() })}
`,
});

/* =========================================================================
   2. OUR STORY
   ========================================================================= */
const tl = [
  { y: '19<em>24</em>', img: 'k-trophies.jpg', alt: 'The club’s trophy cabinet of silver cups', en: 'The club is founded', kn: 'ಕ್ಲಬ್ ಸ್ಥಾಪನೆ', pen: 'Kosmos Club begins in Dharwad, inspired by Rao Bahadur Gopal Anantagiri.', pkn: 'ರಾವ್ ಬಹದ್ದೂರ್ ಗೋಪಾಲ ಅನಂತಗಿರಿ ಅವರ ಪ್ರೇರಣೆಯಿಂದ ಧಾರವಾಡದಲ್ಲಿ ಕಾಸ್ಮಸ್ ಕ್ಲಬ್ ಆರಂಭ.' },
  { y: '19··', pending: true, en: 'Important years', kn: 'ಪ್ರಮುಖ ವರ್ಷಗಳು', pen: 'The years between 1924 and 2024: buildings, first tournaments, champions.', pkn: '1924 ರಿಂದ 2024 ರ ನಡುವಿನ ವರ್ಷಗಳು: ಕಟ್ಟಡಗಳು, ಮೊದಲ ಟೂರ್ನಿಗಳು, ಚಾಂಪಿಯನ್‌ಗಳು.' },
  { y: '20<em>17</em>', img: 'tt-match.jpg', alt: 'A doubles table tennis match with an umpire', en: 'Karnataka Olympics venue', kn: 'ಕರ್ನಾಟಕ ಒಲಿಂಪಿಕ್ಸ್ ತಾಣ', pen: 'Table tennis matches of the Karnataka Olympics are played at the club, 9–10 February.', pkn: 'ಕರ್ನಾಟಕ ಒಲಿಂಪಿಕ್ಸ್‌ನ ಟೇಬಲ್ ಟೆನಿಸ್ ಪಂದ್ಯಗಳು ಫೆಬ್ರವರಿ 9–10 ರಂದು ಕ್ಲಬ್‌ನಲ್ಲಿ.', check: true },
  { y: '20<em>24</em>', img: 'k-coach.jpg', alt: 'Young players training at the club', en: 'District school tournament', kn: 'ಜಿಲ್ಲಾ ಶಾಲಾ ಟೂರ್ನಿ', pen: 'The district primary and high school table tennis tournament is held on the club’s courts in August.', pkn: 'ಆಗಸ್ಟ್‌ನಲ್ಲಿ ಜಿಲ್ಲಾ ಪ್ರಾಥಮಿಕ ಮತ್ತು ಪ್ರೌಢಶಾಲಾ ಟೇಬಲ್ ಟೆನಿಸ್ ಟೂರ್ನಿ ಕ್ಲಬ್ ಅಂಕಣದಲ್ಲಿ.' },
  { y: '20<em>24</em>', img: 'k-league.jpg', alt: 'Spectators watch a tournament match', en: 'State ranking tournament', kn: 'ರಾಜ್ಯ ರ‍್ಯಾಂಕಿಂಗ್ ಟೂರ್ನಿ', pen: 'The centenary state ranking table tennis tournament brings Karnataka’s best players to Dharwad in November.', pkn: 'ನವೆಂಬರ್‌ನಲ್ಲಿ ಶತಮಾನೋತ್ಸವ ರಾಜ್ಯ ರ‍್ಯಾಂಕಿಂಗ್ ಟೂರ್ನಿ ಕರ್ನಾಟಕದ ಶ್ರೇಷ್ಠ ಆಟಗಾರರನ್ನು ಧಾರವಾಡಕ್ಕೆ ತಂದಿತು.' },
  { y: '20<em>24</em>', img: 'k-facade.jpg', alt: 'The club building', en: 'The centenary building', kn: 'ಶತಮಾನೋತ್ಸವ ಕಟ್ಟಡ', pen: 'A new building marks 100 years of the club.', pkn: 'ಕ್ಲಬ್‌ನ 100 ವರ್ಷಗಳ ನೆನಪಿಗೆ ಹೊಸ ಕಟ್ಟಡ.' },
  { y: '29·12', img: 'k-centenary.jpg', alt: 'A brass lamp is lit at the centenary ceremony', en: 'Centenary ceremony', kn: 'ಶತಮಾನೋತ್ಸವ ಸಮಾರಂಭ', pen: 'Members, families and guests celebrate a century at the Sannidhi Auditorium, with music by Sangeeta Katti.', pkn: 'ಸನ್ನಿಧಿ ಸಭಾಂಗಣದಲ್ಲಿ ಸದಸ್ಯರು, ಕುಟುಂಬಗಳು, ಅತಿಥಿಗಳು ಶತಮಾನ ಆಚರಿಸಿದರು; ಸಂಗೀತಾ ಕಟ್ಟಿ ಅವರ ಸಂಗೀತ.' },
  { y: '20<em>26</em>', img: 'tt-rally.jpg', alt: 'A player plays a forehand in the weekly league', en: '72nd weekly league', kn: '72ನೇ ವಾರದ ಲೀಗ್', pen: 'On 4 July the weekly table tennis league reaches its 72nd edition.', pkn: 'ಜುಲೈ 4 ರಂದು ವಾರದ ಟೇಬಲ್ ಟೆನಿಸ್ ಲೀಗ್ 72ನೇ ಆವೃತ್ತಿ ತಲುಪಿತು.' },
];

export const story = () => page({
  key: 'story', tone: 'light',
  title: 'Our Story · Kosmos Club, Dharwad since 1924',
  description: 'How Kosmos Club began in Dharwad in 1924, and a century of table tennis, billiards and club life on Court Road.',
  ogImage: 'k-facade.jpg',
  body: `
${pageHero({ en: 'A century of play in Dharwad.', kn: 'ಧಾರವಾಡದಲ್ಲಿ ಶತಮಾನದ ಆಟ.', pen: 'Kosmos Club began in 1924. A century later, members, families and students still use it to play and meet.', pkn: 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್ 1924 ರಲ್ಲಿ ಆರಂಭವಾಯಿತು. ಶತಮಾನದ ನಂತರವೂ ಸದಸ್ಯರು, ಕುಟುಂಬಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳು ಇಲ್ಲಿ ಆಡಲು ಮತ್ತು ಭೇಟಿಯಾಗಲು ಬರುತ್ತಾರೆ.', media: video('facade.mp4', 'k-facade.jpg'), chipEn: 'Our Story', chipKn: 'ನಮ್ಮ ಕಥೆ', big: '1924', ctas: btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' }) })}

<section class="sec">
  <div class="wrap">
    ${marker('A', 'The beginning', 'ಆರಂಭ')}
    <div class="grid g-12">
      <div class="span-7">
        <h2 data-split>${t('Kosmos Club began in 1924, inspired by <em>Rao Bahadur Gopal Anantagiri.</em>', 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್ 1924 ರಲ್ಲಿ <em>ರಾವ್ ಬಹದ್ದೂರ್ ಗೋಪಾಲ ಅನಂತಗಿರಿ</em> ಅವರ ಪ್ರೇರಣೆಯಿಂದ ಆರಂಭವಾಯಿತು.')}</h2>
        <p class="lead mt-m" data-reveal>${t('A century later, members, families and students still use it to play and meet. The club grew from a meeting place for the town’s residents into one of Dharwad’s best-known homes for table tennis.', 'ಶತಮಾನದ ನಂತರವೂ ಸದಸ್ಯರು, ಕುಟುಂಬಗಳು, ವಿದ್ಯಾರ್ಥಿಗಳು ಇಲ್ಲಿ ಆಡುತ್ತಾರೆ, ಭೇಟಿಯಾಗುತ್ತಾರೆ. ಊರಿನ ನಿವಾಸಿಗಳ ಸಭಾಸ್ಥಾನವಾಗಿದ್ದ ಕ್ಲಬ್, ಧಾರವಾಡದ ಪ್ರಸಿದ್ಧ ಟೇಬಲ್ ಟೆನಿಸ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಒಂದಾಗಿ ಬೆಳೆಯಿತು.')}</p>
        <p class="muted" data-reveal>${tbc('Confirm the spelling of the founder’s name and add a short biography: who he was, and why the club was started.', 'ಸಂಸ್ಥಾಪಕರ ಹೆಸರಿನ ಕಾಗುಣಿತ ಖಚಿತಪಡಿಸಿ ಮತ್ತು ಕಿರು ಪರಿಚಯ ಸೇರಿಸಿ.')}</p>
      </div>
      <div class="span-5" data-reveal>
        <div class="card" style="background:var(--green);color:var(--cream);text-align:center;padding:40px 28px;border:0">
          <img src="assets/logo/kosmos-seal-cream.svg" alt="" width="220" height="220" style="width:220px;margin-inline:auto">
          <h3 class="mt-m">${t('Rao Bahadur Gopal Anantagiri', 'ರಾವ್ ಬಹದ್ದೂರ್ ಗೋಪಾಲ ಅನಂತಗಿರಿ')}</h3>
          <p class="muted mt-s">${t('The inspiration behind the club', 'ಕ್ಲಬ್‌ನ ಪ್ರೇರಣೆ')}</p>
          <p class="mt-s" style="font-size:.88rem">${tbc('Portrait photograph from the club', 'ಕ್ಲಬ್‌ನಿಂದ ಭಾವಚಿತ್ರ')}</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="htl on-sand" aria-label="Timeline">
  <div class="htl__sticky">
    <div class="wrap" style="margin-bottom:28px">${marker('B', 'Timeline · 1924 to today', 'ಕಾಲರೇಖೆ · 1924 ರಿಂದ ಇಂದಿನವರೆಗೆ')}<h2 data-split>${t('One hundred years, one club.', 'ನೂರು ವರ್ಷ, ಒಂದು ಕ್ಲಬ್.')}</h2></div>
    <div class="htl__track">
      ${tl.map((c) => c.pending
        ? `<article class="tl-card tl-card--pending"><div class="tl-card__body"><div class="tl-card__year">${c.y}</div><h3>${t(c.en, c.kn)}</h3><p class="muted">${tbc(c.pen, c.pkn)}</p></div></article>`
        : `<article class="tl-card"><div class="frame">${img(c.img, c.alt)}</div><div class="tl-card__body"><div class="tl-card__year">${c.y}</div><h3>${t(c.en, c.kn)}</h3><p class="muted" style="margin:0">${t(c.pen, c.pkn)}${c.check ? ' ' + tbc('Confirm', 'ಖಚಿತಪಡಿಸಿ') : ''}</p></div></article>`).join('')}
    </div>
    <div class="tl-progress" aria-hidden="true"><i></i></div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    ${marker('C', 'Stories from 100 years', '100 ವರ್ಷಗಳ ಕಥೆಗಳು')}
    <h2 data-split class="maxw-m">${t('The people and places that made the club.', 'ಕ್ಲಬ್ ಕಟ್ಟಿದ ಜನ ಮತ್ತು ಸ್ಥಳಗಳು.')}</h2>
    <div class="grid g-3 mt-l">
      ${[
        ['k-trophies.jpg', 'Silver cups from decades of tournaments', 'The founder', 'ಸಂಸ್ಥಾಪಕರು', 'Why Rao Bahadur Gopal Anantagiri wanted a club for Dharwad.', 'ರಾವ್ ಬಹದ್ದೂರ್ ಗೋಪಾಲ ಅನಂತಗಿರಿ ಅವರು ಧಾರವಾಡಕ್ಕೆ ಕ್ಲಬ್ ಏಕೆ ಬಯಸಿದರು.'],
        ['heritage-arcade.jpg', 'An arched heritage verandah', 'The old building', 'ಹಳೆಯ ಕಟ್ಟಡ', 'The rooms where the first members met and played.', 'ಮೊದಲ ಸದಸ್ಯರು ಭೇಟಿಯಾಗಿ ಆಡುತ್ತಿದ್ದ ಕೊಠಡಿಗಳು.'],
        ['tt-hall.jpg', 'A table tennis table in a dark hall', 'The first tournament', 'ಮೊದಲ ಟೂರ್ನಿ', 'When Kosmos first opened its tables to other clubs.', 'ಕಾಸ್ಮಸ್ ಮೊದಲ ಬಾರಿ ಇತರ ಕ್ಲಬ್‌ಗಳಿಗೆ ಟೇಬಲ್ ತೆರೆದಾಗ.'],
        ['tt-player-blue.jpg', 'A table tennis player mid-stroke', 'A champion', 'ಒಬ್ಬ ಚಾಂಪಿಯನ್', 'A player who trained here and went on to state or national level.', 'ಇಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡಿ ರಾಜ್ಯ ಅಥವಾ ರಾಷ್ಟ್ರಮಟ್ಟ ತಲುಪಿದ ಆಟಗಾರ.'],
        ['k-seniors.jpg', 'Two long-time members playing', 'A long-time member', 'ದೀರ್ಘಕಾಲದ ಸದಸ್ಯ', 'Fifty years of mornings at the same table.', 'ಅದೇ ಟೇಬಲ್‌ನಲ್ಲಿ ಐವತ್ತು ವರ್ಷಗಳ ಮುಂಜಾನೆಗಳು.'],
        ['k-centenary.jpg', 'The centenary ceremony', 'The centenary', 'ಶತಮಾನೋತ್ಸವ', 'How the club marked 100 years on 29 December 2024.', '29 ಡಿಸೆಂಬರ್ 2024 ರಂದು ಕ್ಲಬ್ 100 ವರ್ಷ ಆಚರಿಸಿದ ಬಗೆ.'],
      ].map(([f, alt, en, kn, pen, pkn], i) => `<article data-reveal style="--d:${(i % 3) * 0.08}s"><div class="frame ratio-43 zoom">${img(f, alt)}<span class="chip">0${i + 1}</span></div><h3 class="mt-s">${t(en, kn)}</h3><p class="muted" style="margin:.4rem 0 0">${t(pen, pkn)}</p><p style="font-size:.85rem;margin-top:.4rem">${tbc('Story and archive photo from the club', 'ಕ್ಲಬ್‌ನಿಂದ ಕಥೆ ಮತ್ತು ಹಳೆಯ ಚಿತ್ರ')}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="sheet"><div class="panel on-green sec">
  <div class="wrap center">
    ${marker('D', 'What the club stands for', 'ಕ್ಲಬ್‌ನ ಮೌಲ್ಯಗಳು')}
    <p class="quote" style="max-width:24ch;margin-inline:auto" data-reveal>${tbc('Two or three lines from the committee on what Kosmos Club stands for.', 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್‌ನ ಮೌಲ್ಯಗಳ ಬಗ್ಗೆ ಆಡಳಿತ ಮಂಡಳಿಯ ಎರಡು-ಮೂರು ಸಾಲುಗಳು.')}</p>
    <div class="row mt-m" style="justify-content:center">${btn('committee.html', 'Meet the committee', 'ಆಡಳಿತ ಮಂಡಳಿ ಪರಿಚಯ', { kind: 'btn--light' })}</div>
  </div>
</div></section>

${ctaBand({ en: 'Be part of the next hundred years.', kn: 'ಮುಂದಿನ ನೂರು ವರ್ಷಗಳ ಭಾಗವಾಗಿ.', primary: btn('membership.html', 'Become a Member', 'ಸದಸ್ಯರಾಗಿ', { kind: 'btn--orange' }), tone: 'on-ink' })}
`,
});

/* =========================================================================
   7. COMMITTEE
   ========================================================================= */
const committee = [
  ['Nitin Tagarapur', 'ನಿತಿನ್ ಟಗರಪುರ', 'President', 'ಅಧ್ಯಕ್ಷರು'],
  ['M. M. Hiremath', 'ಎಂ.ಎಂ. ಹಿರೇಮಠ', 'Vice President', 'ಉಪಾಧ್ಯಕ್ಷರು'],
  ['Ashok Hiremath', 'ಅಶೋಕ ಹಿರೇಮಠ', 'Secretary', 'ಕಾರ್ಯದರ್ಶಿ'],
  ['S. M. Rudraswamy', 'ಎಸ್.ಎಂ. ರುದ್ರಸ್ವಾಮಿ', 'Joint Secretary', 'ಜಂಟಿ ಕಾರ್ಯದರ್ಶಿ'],
  ['S. B. Kittur', 'ಎಸ್.ಬಿ. ಕಿತ್ತೂರ', 'Treasurer', 'ಖಜಾಂಚಿ'],
  ['Vijay Sunagar', 'ವಿಜಯ ಸುಣಗಾರ', 'Committee member', 'ಸದಸ್ಯರು'],
  ['B. N. Jamakhandi', 'ಬಿ.ಎನ್. ಜಮಖಂಡಿ', 'Committee member', 'ಸದಸ್ಯರು'],
  ['M. S. Halabhavi', 'ಎಂ.ಎಸ್. ಹಾಲಭಾವಿ', 'Committee member', 'ಸದಸ್ಯರು'],
  ['C. H. Jogihalli', 'ಸಿ.ಎಚ್. ಜೋಗಿಹಳ್ಳಿ', 'Committee member', 'ಸದಸ್ಯರು'],
  ['H. F. Hebbal', 'ಎಚ್.ಎಫ್. ಹೆಬ್ಬಾಳ', 'Committee member', 'ಸದಸ್ಯರು'],
];
const initials = (n) => n.replace(/\./g, '').split(' ').filter(Boolean).map((w) => w[0]).slice(-2).join('');

export const committeePage = () => page({
  key: 'committee', tone: 'light',
  title: 'Committee · Kosmos Club, Dharwad',
  description: 'The President, office bearers and committee members who run Kosmos Club, Dharwad, with the President’s message to new members.',
  body: `
<section class="page-hero page-hero--plain"><div class="page-hero__frame">
  <div class="page-hero__big" aria-hidden="true">KOSMOS</div>
  <div class="crumbs" data-reveal data-enter><a class="chip chip--glass" href="story.html">${t('Our Story', 'ನಮ್ಮ ಕಥೆ')}</a><span class="chip chip--glass"><span class="dot"></span>${t('Committee', 'ಆಡಳಿತ ಮಂಡಳಿ')}</span></div>
  <div class="page-hero__row">
    <h1 data-split data-enter>${t('The people who run the club.', 'ಕ್ಲಬ್ ನಡೆಸುವ ಜನ.')}</h1>
    <div data-reveal data-enter><p>${t('An elected committee looks after the club, its sport and its members.', 'ಚುನಾಯಿತ ಆಡಳಿತ ಮಂಡಳಿ ಕ್ಲಬ್, ಅದರ ಕ್ರೀಡೆ ಮತ್ತು ಸದಸ್ಯರನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತದೆ.')}</p>${btn('contact.html', 'Contact the Office', 'ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ', { kind: 'btn--light' })}</div>
  </div>
</div></section>

<section class="sec">
  <div class="wrap">
    ${marker('A', 'President’s message', 'ಅಧ್ಯಕ್ಷರ ಸಂದೇಶ')}
    <div class="grid g-12" style="align-items:center">
      <div class="span-4 person" data-reveal><div class="frame"><span class="initials">NT</span><span class="chip">${tbc('Photo', 'ಭಾವಚಿತ್ರ')}</span></div></div>
      <div class="span-8">
        <p class="quote" data-reveal>${tbc('An 80 to 100 word message from the President on the club and its welcome to new members.', 'ಕ್ಲಬ್ ಮತ್ತು ಹೊಸ ಸದಸ್ಯರಿಗೆ ಸ್ವಾಗತದ ಬಗ್ಗೆ ಅಧ್ಯಕ್ಷರ 80–100 ಪದಗಳ ಸಂದೇಶ.')}</p>
        <p class="mt-m" data-reveal><b>${t('Nitin Tagarapur', 'ನಿತಿನ್ ಟಗರಪುರ')}</b><br><span class="muted">${t('President, Kosmos Club', 'ಅಧ್ಯಕ್ಷರು, ಕಾಸ್ಮಸ್ ಕ್ಲಬ್')}</span></p>
      </div>
    </div>
  </div>
</section>

<section class="sec on-paper">
  <div class="wrap">
    <div class="row between" style="align-items:end">
      <div>${marker('B', 'Current committee', 'ಪ್ರಸ್ತುತ ಆಡಳಿತ ಮಂಡಳಿ')}<h2 data-split>${t('Office bearers and members.', 'ಪದಾಧಿಕಾರಿಗಳು ಮತ್ತು ಸದಸ್ಯರು.')}</h2></div>
      <span class="chip"><span class="dot"></span>${t('Committee for 2024 to', 'ಆಡಳಿತ ಮಂಡಳಿ 2024 ರಿಂದ')} ${tbc('[year]', '[ವರ್ಷ]')}</span>
    </div>
    <div class="grid g-4 mt-l">
      ${committee.map(([en, kn, ren, rkn], i) => `<article class="person" data-reveal style="--d:${(i % 4) * 0.06}s"><div class="frame"><span class="initials">${initials(en)}</span></div><h3>${t(en, kn)}</h3><p>${t(ren, rkn)}</p></article>`).join('')}
    </div>
    <p class="muted mt-m" style="font-size:.9rem">${t('Names as reported at the centenary press conference, December 2024.', 'ಡಿಸೆಂಬರ್ 2024 ರ ಶತಮಾನೋತ್ಸವ ಪತ್ರಿಕಾಗೋಷ್ಠಿಯಲ್ಲಿ ವರದಿಯಾದ ಹೆಸರುಗಳು.')} ${tbc('Confirm names, spellings, roles and photos', 'ಹೆಸರು, ಕಾಗುಣಿತ, ಹುದ್ದೆ, ಚಿತ್ರ ಖಚಿತಪಡಿಸಿ')}</p>
  </div>
</section>

<section class="sec">
  <div class="wrap grid g-12">
    <div class="span-6">
      ${marker('C', 'Past presidents', 'ಹಿಂದಿನ ಅಧ್ಯಕ್ಷರು')}
      <h2 data-split>${t('A century of leadership.', 'ಶತಮಾನದ ನಾಯಕತ್ವ.')}</h2>
      <p class="muted mt-s" data-reveal>${tbc('Names and years from the club records', 'ಕ್ಲಬ್ ದಾಖಲೆಗಳಿಂದ ಹೆಸರು ಮತ್ತು ವರ್ಷಗಳು')}</p>
    </div>
    <div class="span-6">
      <dl class="ilist" data-reveal>
        ${['1924 –', '…', '…', '2024 –'].map((y, i) => `<div><dt>${y}</dt><dd>${i === 3 ? t('Nitin Tagarapur', 'ನಿತಿನ್ ಟಗರಪುರ') : tbc('Name', 'ಹೆಸರು')}</dd></div>`).join('')}
      </dl>
    </div>
  </div>
</section>

<section class="sheet"><div class="panel on-green sec">
  <div class="wrap grid g-12" style="align-items:center">
    <div class="span-7"><h2 data-split>${t('Write to the office, not to committee members’ phones.', 'ಆಡಳಿತ ಮಂಡಳಿ ಸದಸ್ಯರ ಫೋನ್‌ಗೆ ಅಲ್ಲ, ಕಚೇರಿಗೆ ಬರೆಯಿರಿ.')}</h2></div>
    <div class="span-5" data-reveal>
      <p class="lead">${t('The club office handles membership, training and event questions.', 'ಸದಸ್ಯತ್ವ, ತರಬೇತಿ, ಕಾರ್ಯಕ್ರಮಗಳ ಪ್ರಶ್ನೆಗಳನ್ನು ಕ್ಲಬ್ ಕಚೇರಿ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ.')}</p>
      <div class="row">${btn(CLUB.phoneHref, CLUB.phoneDisplay, CLUB.phoneDisplay, { kind: 'btn--light', icon: I.phone })}${btn('contact.html', 'Contact the Office', 'ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ', { kind: 'btn--ghost' })}</div>
    </div>
  </div>
</div></section>
`,
});

/* =========================================================================
   3. TABLE TENNIS
   ========================================================================= */
export const tableTennis = () => page({
  key: 'tt', tone: 'light',
  title: 'Table Tennis at Kosmos Club, Dharwad · Training, weekly league, tournaments',
  description: 'Daily table tennis training, a weekly league and state-level tournaments at Kosmos Club near Court Circle, Dharwad. Ask about training.',
  ogImage: 'k-coach.jpg',
  body: `
${pageHero({ en: 'Table tennis at Kosmos Club.', kn: 'ಕಾಸ್ಮಸ್ ಕ್ಲಬ್‌ನಲ್ಲಿ ಟೇಬಲ್ ಟೆನಿಸ್.', pen: 'Students and members train here every day, from young players to seniors over 50. The club has also hosted state-level tournaments.', pkn: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸದಸ್ಯರು ಇಲ್ಲಿ ಪ್ರತಿದಿನ ಅಭ್ಯಾಸ ಮಾಡುತ್ತಾರೆ, ಯುವ ಆಟಗಾರರಿಂದ 50 ದಾಟಿದ ಹಿರಿಯರವರೆಗೆ. ಕ್ಲಬ್ ರಾಜ್ಯಮಟ್ಟದ ಟೂರ್ನಿಗಳಿಗೂ ಆತಿಥ್ಯ ವಹಿಸಿದೆ.', media: img('k-hero-hall.jpg', 'Two players rally in the sunlit table tennis hall', { eager: true }), chipEn: 'Table Tennis', chipKn: 'ಟೇಬಲ್ ಟೆನಿಸ್', big: 'TT', ctas: btn('#enquire', 'Ask About Training', 'ತರಬೇತಿ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ', { kind: 'btn--orange' }) + wa('btn--ghost') })}

<div class="marquee" aria-hidden="true" style="--dur:30s"><div class="marquee__track">${[0, 1].map(() => `<div class="marquee__item"><span>${t('Daily practice', 'ದೈನಂದಿನ ಅಭ್ಯಾಸ')}</span><i></i><span class="ol">${t('Weekly league', 'ವಾರದ ಲೀಗ್')}</span><i></i><span>${t('Juniors to over-50s', 'ಕಿರಿಯರಿಂದ 50 ದಾಟಿದವರವರೆಗೆ')}</span><i></i><span class="ol">${t('National-standard courts', 'ರಾಷ್ಟ್ರಮಟ್ಟದ ಗುಣಮಟ್ಟದ ಅಂಕಣ')}</span><i></i></div>`).join('')}</div></div>

<section class="sec">
  <div class="wrap">
    ${marker('A', 'The courts', 'ಅಂಕಣಗಳು')}
    <div class="split">
      <div class="split__media"><div class="frame ratio-45" style="max-height:720px;margin-inline:auto" data-clip>${video('ball.mp4', 'poster-ball.jpg')}</div></div>
      <div class="split__text">
        <h2 data-split>${t('Courts built for <em>serious</em> play.', '<em>ಗಂಭೀರ</em> ಆಟಕ್ಕಾಗಿ ಅಂಕಣಗಳು.')}</h2>
        <p class="lead mt-m" data-reveal>${t('The club’s table tennis courts are described in the press as national standard, and have hosted state and national level matches.', 'ಕ್ಲಬ್‌ನ ಟೇಬಲ್ ಟೆನಿಸ್ ಅಂಕಣಗಳು ರಾಷ್ಟ್ರಮಟ್ಟದ ಗುಣಮಟ್ಟದವು ಎಂದು ಪತ್ರಿಕೆಗಳು ವರದಿ ಮಾಡಿವೆ; ರಾಜ್ಯ ಮತ್ತು ರಾಷ್ಟ್ರಮಟ್ಟದ ಪಂದ್ಯಗಳು ಇಲ್ಲಿ ನಡೆದಿವೆ.')}</p>
        <dl class="ilist mt-m" data-reveal>
          <div><dt>${t('Tables', 'ಟೇಬಲ್‌ಗಳು')}</dt><dd>${tbc('Number of tables', 'ಟೇಬಲ್‌ಗಳ ಸಂಖ್ಯೆ')}</dd></div>
          <div><dt>${t('Equipment', 'ಉಪಕರಣ')}</dt><dd>${tbc('Table brand', 'ಟೇಬಲ್ ಬ್ರ್ಯಾಂಡ್')}</dd></div>
          <div><dt>${t('Floor and light', 'ನೆಲ ಮತ್ತು ಬೆಳಕು')}</dt><dd>${tbc('Flooring and lighting', 'ನೆಲಹಾಸು ಮತ್ತು ಬೆಳಕು')}</dd></div>
        </dl>
      </div>
    </div>
  </div>
</section>

<section class="sheet"><div class="panel on-blue sec">
  <div class="wrap">
    ${marker('B', 'Training', 'ತರಬೇತಿ')}
    <div class="grid g-12">
      <div class="span-6"><h2 data-split>${t('Coaching for every age.', 'ಎಲ್ಲಾ ವಯಸ್ಸಿನವರಿಗೆ ತರಬೇತಿ.')}</h2>
        <p class="lead mt-m" data-reveal>${t('Dozens of students and members train at the club’s sports complex every day.', 'ಕ್ಲಬ್‌ನ ಕ್ರೀಡಾ ಸಂಕೀರ್ಣದಲ್ಲಿ ಹತ್ತಾರು ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸದಸ್ಯರು ಪ್ರತಿದಿನ ಅಭ್ಯಾಸ ಮಾಡುತ್ತಾರೆ.')}</p>
        <div class="row mt-m" data-reveal>${btn('#enquire', 'Ask About Training', 'ತರಬೇತಿ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ', { kind: 'btn--light' })}</div></div>
      <div class="span-6">
        <dl class="ilist" data-reveal style="border-color:var(--line-on-dark)">
          ${[['Coach', 'ತರಬೇತುದಾರರು', 'Coach name and experience', 'ತರಬೇತುದಾರರ ಹೆಸರು ಮತ್ತು ಅನುಭವ'], ['Age groups', 'ವಯೋಮಾನ', 'Age groups', 'ವಯೋಮಾನ ಗುಂಪುಗಳು'], ['Days and times', 'ದಿನ ಮತ್ತು ಸಮಯ', 'Batch days and timings', 'ಬ್ಯಾಚ್ ದಿನ ಮತ್ತು ಸಮಯ'], ['Fees', 'ಶುಲ್ಕ', 'Fees, or “contact the office”', 'ಶುಲ್ಕ, ಅಥವಾ “ಕಚೇರಿ ಸಂಪರ್ಕಿಸಿ”'], ['Non-members', 'ಸದಸ್ಯರಲ್ಲದವರು', 'Whether non-members can join', 'ಸದಸ್ಯರಲ್ಲದವರು ಸೇರಬಹುದೇ']]
            .map(([a, b, c, d]) => `<div style="border-color:var(--line-on-dark)"><dt>${t(a, b)}</dt><dd>${tbc(c, d)}</dd></div>`).join('')}
        </dl>
      </div>
    </div>
    <div class="grid g-3 mt-l">
      <div class="frame ratio-43" data-clip>${img('k-coach.jpg', 'A coach feeds balls to students in a multi-ball drill')}</div>
      <div class="frame ratio-43" data-clip style="--d:.1s">${img('tt-serve-bw.jpg', 'A player prepares to serve, in black and white')}</div>
      <div class="frame ratio-43" data-clip style="--d:.2s">${img('k-seniors.jpg', 'Two senior members enjoying a morning game')}</div>
    </div>
  </div>
</div></section>

<section class="sec" id="league">
  <div class="wrap">
    ${marker('C', 'Weekly league', 'ವಾರದ ಲೀಗ್')}
    <div class="grid g-12" style="align-items:start">
      <div class="span-5"><h2 data-split>${t('Every week, a new winner.', 'ಪ್ರತಿ ವಾರ, ಹೊಸ ವಿಜೇತ.')}</h2>
        <p class="lead mt-m" data-reveal>${t('The club’s weekly league gives members regular competitive matches. It reached its 72nd edition on 4 July 2026.', 'ಕ್ಲಬ್‌ನ ವಾರದ ಲೀಗ್ ಸದಸ್ಯರಿಗೆ ನಿಯಮಿತ ಸ್ಪರ್ಧಾತ್ಮಕ ಪಂದ್ಯಗಳನ್ನು ನೀಡುತ್ತದೆ. 4 ಜುಲೈ 2026 ರಂದು 72ನೇ ಆವೃತ್ತಿ ತಲುಪಿತು.')}</p></div>
      <div class="span-7 grid g-2">
        ${[[I.calendar, 'Day and time', 'ದಿನ ಮತ್ತು ಸಮಯ', 'Weekly league day and start time', 'ಲೀಗ್ ದಿನ ಮತ್ತು ಆರಂಭ ಸಮಯ'], [I.people, 'Who can enter', 'ಯಾರು ಭಾಗವಹಿಸಬಹುದು', 'Members, guests, age limits', 'ಸದಸ್ಯರು, ಅತಿಥಿಗಳು, ವಯೋಮಿತಿ'], [I.paddle, 'How it works', 'ಹೇಗೆ ನಡೆಯುತ್ತದೆ', 'Format: groups, knock-out, best of five', 'ಮಾದರಿ: ಗುಂಪು, ನಾಕೌಟ್, ಐದರಲ್ಲಿ ಉತ್ತಮ'], [I.trophy, 'Latest winners', 'ಇತ್ತೀಚಿನ ವಿಜೇತರು', '72nd league: winner and runner-up', '72ನೇ ಲೀಗ್: ವಿಜೇತ ಮತ್ತು ರನ್ನರ್‌ಅಪ್']]
          .map(([ic, a, b, c, d], i) => `<div class="card" data-reveal style="--d:${i * 0.06}s"><span class="icon-tile">${ic}</span><h3 style="font-size:1.2rem">${t(a, b)}</h3><p class="muted" style="margin:0">${tbc(c, d)}</p></div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="sheet"><div class="panel on-ink sec">
  <div class="wrap">
    ${marker('D', 'Try a rally', 'ಒಂದು ರ‍್ಯಾಲಿ ಆಡಿ')}
    <div class="grid g-12" style="align-items:end">
      <div class="span-7"><h2 data-split>${t('How long can you keep the ball in play?', 'ಚೆಂಡನ್ನು ಎಷ್ಟು ಹೊತ್ತು ಆಟದಲ್ಲಿಡಬಲ್ಲಿರಿ?')}</h2></div>
      <div class="span-5" data-reveal><p class="muted">${t('Move your mouse or finger up and down to return the ball. It gets faster with every hit.', 'ಚೆಂಡನ್ನು ಹಿಂತಿರುಗಿಸಲು ಮೌಸ್ ಅಥವಾ ಬೆರಳನ್ನು ಮೇಲೆ ಕೆಳಗೆ ಸರಿಸಿ. ಪ್ರತಿ ಹೊಡೆತಕ್ಕೂ ವೇಗ ಹೆಚ್ಚುತ್ತದೆ.')}</p></div>
    </div>
    <div class="game mt-m" data-reveal>
      <canvas aria-label="Table tennis rally game"></canvas>
      <div class="game__hud"><div><span class="eyebrow">${t('Rally', 'ರ‍್ಯಾಲಿ')}</span><div class="game__score">0</div></div><div style="text-align:right"><span class="eyebrow">${t('Best', 'ಉತ್ತಮ')}</span><div class="game__score game__best" style="font-size:2rem">0</div></div></div>
      <div class="game__overlay"><div>
        <h3>${t('Rally with Kosmos', 'ಕಾಸ್ಮಸ್ ಜೊತೆ ರ‍್ಯಾಲಿ')}</h3>
        <p class="game__msg" hidden>${t('You kept it going for <b data-n>0</b> shots. The real thing is better.', 'ನೀವು <b data-n-kn>0</b> ಹೊಡೆತ ಆಡಿದಿರಿ. ನಿಜವಾದ ಆಟ ಇನ್ನೂ ಚೆನ್ನ.')}</p>
        <div class="row" style="justify-content:center"><button class="btn btn--orange" type="button">${t('Start rally', 'ರ‍್ಯಾಲಿ ಆರಂಭಿಸಿ')}<span class="ic">${I.play}</span></button>${btn('#enquire', 'Play for real', 'ನಿಜವಾಗಿ ಆಡಿ', { kind: 'btn--light' })}</div>
      </div></div>
    </div>
  </div>
</div></section>

<section class="sec">
  <div class="wrap">
    ${marker('E', 'Tournament history', 'ಟೂರ್ನಿ ಇತಿಹಾಸ')}
    <h2 data-split class="maxw-m">${t('Where Karnataka comes to play.', 'ಕರ್ನಾಟಕ ಆಡಲು ಬರುವ ಸ್ಥಳ.')}</h2>
    <div class="rows rows--light mt-m">
      <div class="erow" data-img="assets/img/tt-player-red.jpg"><div class="erow__date">${t('Nov', 'ನವೆಂಬರ್')}<small>2024</small></div><div><div class="erow__title">${t('Karnataka state ranking tournament', 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ರ‍್ಯಾಂಕಿಂಗ್ ಟೂರ್ನಿ')}</div><div class="erow__meta"><span class="chip">${t('Men: Shreyal Telang', 'ಪುರುಷರು: ಶ್ರೇಯಲ್ ತೆಲಂಗ್')}</span><span class="chip">${t('Women: Vedalakshmi D. K.', 'ಮಹಿಳೆಯರು: ವೇದಲಕ್ಷ್ಮಿ ಡಿ.ಕೆ.')}</span><span class="chip">${t('U-19 boys: Vibhas V. G.', '19ರ ಒಳಗಿನ ಬಾಲಕರು: ವಿಭಾಸ್ ವಿ.ಜಿ.')}</span></div></div><a class="round-btn" href="events.html#state-ranking" aria-label="Results">${I.ne}</a></div>
      <div class="erow" data-img="assets/img/k-coach.jpg"><div class="erow__date">${t('Aug', 'ಆಗಸ್ಟ್')}<small>2024</small></div><div><div class="erow__title">${t('District school tournament', 'ಜಿಲ್ಲಾ ಶಾಲಾ ಟೂರ್ನಿ')}</div><div class="erow__meta"><span class="chip">${t('U-17 boys: K. E. Board High School', '17ರ ಒಳಗಿನ ಬಾಲಕರು: ಕೆ.ಇ. ಬೋರ್ಡ್ ಪ್ರೌಢಶಾಲೆ')}</span><span class="chip">${t('Host: Shanti Sadan High School', 'ಆತಿಥ್ಯ: ಶಾಂತಿ ಸದನ ಪ್ರೌಢಶಾಲೆ')}</span></div></div><a class="round-btn" href="events.html#district-schools" aria-label="Results">${I.ne}</a></div>
      <div class="erow" data-img="assets/img/tt-match.jpg"><div class="erow__date">${t('Feb', 'ಫೆಬ್ರವರಿ')}<small>2017</small></div><div><div class="erow__title">${t('Karnataka Olympics, table tennis', 'ಕರ್ನಾಟಕ ಒಲಿಂಪಿಕ್ಸ್, ಟೇಬಲ್ ಟೆನಿಸ್')}</div><div class="erow__meta"><span class="chip">${tbc('Confirm', 'ಖಚಿತಪಡಿಸಿ')}</span></div></div><span class="round-btn">${I.ne}</span></div>
      <div class="erow"><div class="erow__date">${tbc('Year', 'ವರ್ಷ')}</div><div><div class="erow__title">${tbc('Other tournaments from the club records', 'ಕ್ಲಬ್ ದಾಖಲೆಗಳಿಂದ ಇತರ ಟೂರ್ನಿಗಳು')}</div></div><span class="round-btn">${I.ne}</span></div>
    </div>
  </div>
</section>

<section class="sec on-paper">
  <div class="wrap">
    ${marker('F', 'Our players', 'ನಮ್ಮ ಆಟಗಾರರು')}
    <div class="grid g-12" style="align-items:end"><div class="span-7"><h2 data-split>${t('Trained at Kosmos, ranked in Karnataka.', 'ಕಾಸ್ಮಸ್‌ನಲ್ಲಿ ತರಬೇತಿ, ಕರ್ನಾಟಕದಲ್ಲಿ ರ‍್ಯಾಂಕ್.')}</h2></div><div class="span-5"><p class="muted" data-reveal>${t('Many players trained at the club have been recognised at state and national level.', 'ಕ್ಲಬ್‌ನಲ್ಲಿ ತರಬೇತಿ ಪಡೆದ ಹಲವು ಆಟಗಾರರು ರಾಜ್ಯ ಮತ್ತು ರಾಷ್ಟ್ರಮಟ್ಟದಲ್ಲಿ ಗುರುತಿಸಿಕೊಂಡಿದ್ದಾರೆ.')}</p></div></div>
    <div class="grid g-4 mt-l">
      ${['tt-player-blue.jpg', 'tt-action-bw.jpg', 'tt-match.jpg', 'tt-player-red.jpg'].map((f, i) => `<article class="person" data-reveal style="--d:${i * 0.06}s"><div class="frame">${img(f, 'A Kosmos table tennis player in action')}<span class="chip">${tbc('With permission', 'ಅನುಮತಿಯೊಂದಿಗೆ')}</span></div><h3>${tbc('Player name', 'ಆಟಗಾರರ ಹೆಸರು')}</h3><p>${tbc('State or national achievement', 'ರಾಜ್ಯ/ರಾಷ್ಟ್ರ ಸಾಧನೆ')}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="sheet" id="enquire"><div class="panel on-green sec">
  <div class="wrap grid g-12">
    <div class="span-5">
      ${marker('G', 'Enquiry', 'ವಿಚಾರಣೆ')}
      <h2 id="tt-title" data-split>${t('Ask about training.', 'ತರಬೇತಿ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ.')}</h2>
      <p class="lead mt-m muted" data-reveal>${t('Tell us who wants to play and their age. The club office will call you back.', 'ಯಾರು ಆಡಲು ಬಯಸುತ್ತಾರೆ ಮತ್ತು ಅವರ ವಯಸ್ಸು ತಿಳಿಸಿ. ಕ್ಲಬ್ ಕಚೇರಿ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.')}</p>
      <div class="row mt-m">${wa()}${btn(CLUB.phoneHref, 'Call the Club', 'ಕ್ಲಬ್‌ಗೆ ಕರೆ ಮಾಡಿ', { kind: 'btn--ghost', icon: I.phone })}</div>
    </div>
    <div class="span-7"><div class="card" style="background:var(--cream);color:var(--ink)">${enquiryForm('tt', 'training')}</div></div>
  </div>
</div></section>
`,
});
