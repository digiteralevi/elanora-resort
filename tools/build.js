#!/usr/bin/env node
/* Builds site/index.html (the whole website) and site/api/_kb.json (what the AI concierge knows). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(R, f), 'utf8');
const { D, c } = require('../src/content.js');
const ctx = {}; vm.createContext(ctx);
vm.runInContext('const CSS=' + JSON.stringify(rd('src/style.css')) + ';\n' + rd('src/runtime.js') + '\n' + rd('src/engine.js') + '\nthis.X={body,cssFor,runData};', ctx);
const { body, cssFor, runData } = ctx.X;
const VER = Date.now().toString(36);
const html = body(c, D), css = cssFor(D), js = runData(D, { key: 'elanora', pre: 'EL', demo: true, ai: 'api/chat', owner: 'owner.html', hook: '', messenger: '', hello: 'Welcome to Élanora. Tell me how many you are and when you would like to come, or ask me anything in English or Taglish.' });
const desc = 'Rooms, a restaurant, pools and event halls in one garden in Pangasinan. A concept website by Digitera Levi.';
const og = D.I.hero + '?auto=format&fit=crop&w=1200&h=630&q=80';
fs.writeFileSync(path.join(R, 'site/assets/site.css'), rd('src/fonts.css') + css);
fs.writeFileSync(path.join(R, 'site/assets/site.js'), js);
fs.writeFileSync(path.join(R, 'site/index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Élanora, resort and dining in Pangasinan</title><meta name="description" content="${desc}"><meta name="robots" content="noindex"><meta name="theme-color" content="${D.C.n}">
<meta property="og:title" content="Élanora, resort and dining in Pangasinan"><meta property="og:description" content="${desc}"><meta property="og:image" content="${og.replace(/&/g, '&amp;')}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="preconnect" href="https://images.unsplash.com" crossorigin><link rel="preload" href="assets/fonts/italiana.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css?v=${VER}"><script>document.documentElement.className='js'</script></head><body data-fc-grandresort>
${html}
<script src="assets/site.js?v=${VER}"></script></body></html>`);
const strip = o => { const x = Object.assign({}, o); delete x.img; delete x.g2; return x; };
fs.writeFileSync(path.join(R, 'site/api/_kb.json'), JSON.stringify({ rooms: D.rooms.map(strip), menu: D.menu.map(m => ({ name: m.name, items: m.items.map(strip) })), extras: D.extras, day: { sessions: D.day.sessions, passes: D.day.passes, cabanas: D.day.cabanas, rules: D.day.rules }, events: { max: D.events.max, occasions: D.events.occasions, venues: D.events.venues.map(strip), packages: D.events.packages, addons: D.events.addons }, faq: D.faq, includes: D.includes, long: D.long, contact: { phone: D.phone, email: D.email, addr: D.addr, hours: D.hours, checkin: D.checkin, checkout: D.checkout } }));
/* data for the owner's page */
vm.runInContext('this.T=tile', ctx);
fs.writeFileSync(path.join(R, 'site/assets/owner-data.js'), 'window.ELD=' + JSON.stringify({ C: D.C, rooms: D.rooms.map(r => ({ id: r.id, n: r.n, p: r.p, pw: r.pw, g: r.g })), menu: D.menu.map(m => ({ name: m.name, items: m.items.map(i => ({ id: i.id, n: i.n, p: i.o[0][1] })) })) }) + ';window.ELT=' + ctx.T.toString() + ';');
fs.writeFileSync(path.join(R, 'site/assets/icon.svg'), ctx.T('Élanora', D.C).replace('<svg class="tl"', '<svg xmlns="http://www.w3.org/2000/svg"'));
console.log('index', html.length, 'css', css.length, 'js', js.length);
