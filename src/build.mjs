// Build every page: node src/build.mjs
import { write } from './lib.mjs';
import { home, story, committeePage, tableTennis } from './pages-a.mjs';
import { facilitiesPage, membership, events, gallery, contact, privacy } from './pages-b.mjs';

write('index.html', home());
write('story.html', story());
write('committee.html', committeePage());
write('table-tennis.html', tableTennis());
write('facilities.html', facilitiesPage());
write('membership.html', membership());
write('events.html', events());
write('gallery.html', gallery());
write('contact.html', contact());
write('privacy.html', privacy());
