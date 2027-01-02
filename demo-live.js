// Mesh Live Map "Try it live" demo: a made-up mesh around Corry that keeps moving, answering the page
// in place of the map program. No radio, no server, nothing is sent anywhere. Every weather alert
// is labeled as a demo. Loaded before the app's own script (see build-demo.ps1).
(function () {
  const NOW = () => Date.now() / 1000;
  const T = NOW();
  const ME = 0xA1000001, HILL = 0xA10000B2, RIDGE = 0xA10000C3;
  let k = 0x10;
  const N = (name, sn, lat, lon, x = {}) => ({ num: x.num || (0xA1000000 + (k += 7)), longName: name, shortName: sn,
    hwModel: x.hw || 'HELTEC_V3', role: x.role || 'CLIENT', lastHeard: T - (x.ago || 90), hopsAway: x.hops ?? 1,
    snr: x.snr ?? 3.5, lat: lat == null ? null : +(41.9203 + (lat - 41.9203) * 0.5).toFixed(5),
    lon: lon == null ? null : +(-79.6403 + (lon + 79.6403) * 0.5).toFixed(5), battery: x.bat ?? 88, voltage: 4.0, hasKey: true });
  const nodes = [
    N('Home Base', 'HOME', 41.9203, -79.6403, { num: ME, hops: 0, bat: 101, hw: 'HELTEC_V4' }),
    N('Hilltop Router', 'HILL', 41.9560, -79.5850, { num: HILL, hops: 0, snr: 8.25, role: 'ROUTER', hw: 'RAK4631', bat: 101 }),
    N('Ridge Relay', 'RDGE', 42.0050, -79.6250, { num: RIDGE, hops: 1, role: 'ROUTER', hw: 'RAK4631', bat: 97, ago: 240 }),
    N('Station 1', 'STA1', 41.9262, -79.6330, { hops: 0, snr: 9.5, hw: 'HELTEC_V4', bat: 101, ago: 40 }),
    N('Alice', 'ALIC', 41.9050, -79.6610, { hops: 0, snr: 2.25, ago: 150 }),
    N('Bob', 'BOB', 41.9420, -79.7020, { hops: 1, ago: 200, hw: 'TBEAM' }),
    N('Carol', 'CARL', 41.8800, -79.6000, { hops: 1, ago: 330 }),
    N('Dan (truck)', 'DAN', 41.9720, -79.5480, { hops: 1, ago: 60, hw: 'TRACKER_T1000_E' }),
    N('Erin', 'ERIN', 41.8580, -79.6820, { hops: 2, ago: 600 }),
    N('Frank', 'FRNK', 42.0350, -79.5800, { hops: 2, ago: 1500 }),
    N('Grace', 'GRCE', 41.8920, -79.7520, { hops: 1, ago: 420, hw: 'TBEAM' }),
    N('Lake Cabin', 'CABN', 41.9500, -79.4950, { hops: 2, ago: 3 * 3600 + 400, bat: 64 }),
    N('Pine Street', 'PINE', 41.9330, -79.6560, { hops: 0, snr: -4.5, ago: 900 }),
    N('Hank', 'HANK', null, null, { hops: 2, ago: 5000 }),
  ];
  const by = n => nodes.find(x => x.longName === n);
  const num = n => by(n).num;
  const home = by('Home Base');
  nodes.find(n => n.num === HILL).favorite = true;

  // ---------- history: packets, links, messages ----------
  const flows = [], events = [];
  let seq = 1, msgId = 100;
  const relayOf = n => n.hopsAway === 0 ? 0 : (n.lat && n.lat > 41.99 ? 0xC3 : 0xB2);
  const PORTS = ['POSITION_APP', 'TELEMETRY_APP', 'NODEINFO_APP', 'TELEMETRY_APP', 'POSITION_APP'];
  function heard(n, port, time, extra = {}) {
    const f = { seq: seq++, time, from: n.num, to: null, hops: n.hopsAway, relay: relayOf(n), snr: n.hopsAway === 0 ? n.snr : 4, port, ...extra };
    flows.push(f);
    events.unshift({ time, from: n.num, port, hops: n.hopsAway, snr: f.snr, ...(extra.text != null ? { text: extra.text, channel: extra.channel || 0 } : {}) });
    if (flows.length > 300) flows.shift();
    if (events.length > 200) events.pop();
    n.lastHeard = Math.max(n.lastHeard || 0, time);
  }
  const QUIET = ['Lake Cabin', 'Frank', 'Erin', 'Pine Street', 'Hank'];   // heard now and then, so the colors vary
  for (const n of nodes) if (n.num !== ME && !QUIET.includes(n.longName)) for (let i = 0; i < 3; i++) heard(n, PORTS[i % 5], T - 280 + i * 90 - (n.num % 60));
  flows.sort((a, b) => a.time - b.time); events.sort((a, b) => b.time - a.time);
  const links = [[HILL, ME], [num('Station 1'), ME], [num('Alice'), ME], [num('Pine Street'), ME], [num('Bob'), HILL], [num('Carol'), HILL],
    [num('Dan (truck)'), HILL], [RIDGE, HILL], [num('Grace'), HILL], [num('Frank'), RIDGE], [num('Erin'), RIDGE], [num('Lake Cabin'), RIDGE]]
    .map(([a, b]) => ({ a, b, n: 30, last: T - 300, src: 'packet' }));
  const M = (from, ago, channel, text, x = {}) => ({ id: msgId++, time: T - ago, from, to: null, channel, text, outgoing: from === ME,
    status: from === ME ? 'relayed by mesh' : undefined, ...x });
  const messages = [
    M(num('Alice'), 3300, 0, 'Good morning everyone! Anybody up early?'),
    M(num('Dan (truck)'), 3150, 0, 'Morning! Heading out on Route 6 now, signal is great today.'),
    M(ME, 3000, 0, 'Hearing you loud and clear through the Hilltop Router 👍'),
    M(num('Bob'), 2400, 0, 'Power is out on our road, glad the radios still work.'),
    M(num('Carol'), 1800, 0, 'Same here. Anyone need anything from town?'),
    M(num('Grace'), 900, 0, 'Could use a few bags of ice if you are going by the store'),
    M(num('Carol'), 840, 0, 'Will do, be there in 20 minutes.'),
    M(num('Station 1'), 2600, 1, '📟 Status: ✅ Available'),
    M(num('Dan (truck)'), 2000, 1, '📟 Status: 🚒 En route'),
    M(num('Alice'), 1700, 1, '📟 Status: 📍 On scene'),
    M(ME, 1650, 1, '🚨 Incident: Tree down, Hatch Hollow Rd'),
    M(num('Dan (truck)'), 1500, 1, 'Tree down across Hatch Hollow Rd, setting up detour'),
    M(ME, 1400, 1, '📟 Status: ✅ Available'),
    M(num('Station 1'), 300, 1, 'Road crew on the way. Thanks all, good work.'),
  ];
  const waypoints = [
    { id: 77, lat: 41.9327, lon: -79.6052, name: 'Detour', description: 'Hatch Hollow Rd closed', icon: '🚧', expire: T + 86400, from: num('Dan (truck)'), channel: 1, time: T - 1450 },
    { id: 78, lat: 41.9233, lon: -79.6300, name: 'Staging', description: 'Station lot', icon: '⛺', expire: T + 86400, from: num('Station 1'), channel: 1, time: T - 2500 }];

  // ---------- activity (coverage, network, replay, trails) ----------
  const act = [];
  for (let i = 0; i < 48; i++) {   // a drive around town earlier today
    const a = i / 48 * Math.PI * 2, m = [+(home.lat + 0.025 * Math.sin(a)).toFixed(5), +(home.lon + 0.05 * Math.sin(a)).toFixed(5)];
    const t = T - 6 * 3600 + i * 150;
    if (i % 2 === 0) act.push({ t, k: 'me', m });
    const far = Math.hypot(m[0] - home.lat, (m[1] - home.lon) * 0.75);
    act.push({ t: t + 20, f: HILL, h: 0, s: +(9 - far * 260).toFixed(2), r: -80, p: 'n', m });
  }
  for (const n of nodes) {
    if (n.num === ME || n.lat == null) continue;
    for (let i = 0; i < 14; i++) {
      const t = T - 22 * 3600 + i * 5400 + (n.num % 97) * 13;
      act.push(n.hopsAway === 0 ? { t, f: n.num, h: 0, s: n.snr, r: -85, p: i % 3 ? 'p' : 'm', la: n.lat, lo: n.lon, m: [home.lat, home.lon] }
        : { t, f: n.num, h: n.hopsAway, s: 4, r: -90, p: 'p', rl: relayOf(n), la: n.lat, lo: n.lon, m: [home.lat, home.lon] });
    }
  }

  // ---------- the state the page polls ----------
  const S = window.__S = {
    connected: true, port: 'Demo', me: ME, now: T, txEnabled: true,
    nodes, links, flows, events, traceroutes: [], messages, waypoints,
    channels: [{ index: 1, name: 'Team' }],
    prefs: { nicknames: {}, alerts: [], connection: { mode: 'usb', host: '' }, speak: 'off', share: { on: false, key: '' } },
    setup: { needed: false }, app: { platform: 'Demo', version: 'demo', built: '' },
    weather: { channel: 0, level: 'warnings', checked: 0, error: null, sent: 0 },
  };

  // ---------- life: the mesh keeps moving ----------
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const others = () => nodes.filter(n => n.num !== ME && n.lat != null && !QUIET.includes(n.longName));
  // Dan drives back and forth along Route 6
  const dan = by('Dan (truck)'), route = [[41.9720, -79.5480], [41.9560, -79.5850], [41.9380, -79.6100], [41.9262, -79.6330], [41.9380, -79.6100], [41.9560, -79.5850]]
    .map(([a, b]) => [41.9203 + (a - 41.9203) * 0.5, -79.6403 + (b + 79.6403) * 0.5]);
  let leg = 0, legT = 0;
  function moveDan() {
    legT += 0.08; if (legT >= 1) { legT = 0; leg = (leg + 1) % route.length; }
    const [a, b] = [route[leg], route[(leg + 1) % route.length]];
    dan.lat = +(a[0] + (b[0] - a[0]) * legT).toFixed(5); dan.lon = +(a[1] + (b[1] - a[1]) * legT).toFixed(5);
    heard(dan, 'POSITION_APP', NOW());
    act.push({ t: NOW(), f: dan.num, h: dan.hopsAway, s: 4, r: -90, p: 'p', rl: 0xB2, la: dan.lat, lo: dan.lon, m: [home.lat, home.lon] });
  }
  const CHAT = [
    [0, 'Alice', 'Anyone else see that hawk over Route 6?'], [0, 'Bob', 'Generator is running, we are fine here 👍'],
    [0, 'Grace', 'Thanks for the ice, Carol!'], [0, 'Frank', 'Checking in from up north, hearing the Ridge Relay fine.'],
    [0, 'Erin', 'Testing, can anyone hear me?'], [0, 'Pine Street', 'Power is back on at our end.'],
    [1, 'Dan (truck)', '📟 Status: 📍 On scene'], [1, 'Station 1', 'Detour signs are up on Hatch Hollow.'],
    [1, 'Alice', '✅ Checked in'], [1, 'Dan (truck)', 'Saw is running, about 20 more minutes.'], [1, 'Station 1', '📟 Status: ✅ Available'],
  ];
  let chatI = 0;
  function say(from, channel, text, x = {}) {
    const n = nodes.find(q => q.num === from);
    const m = { id: msgId++, time: NOW(), from, to: x.to ?? null, channel: x.to != null ? 0 : channel, text, outgoing: false, ...x };
    messages.push(m);
    heard(n, 'TEXT_MESSAGE_APP', m.time, { text, channel: m.channel });
  }
  setInterval(() => {   // a packet every couple of seconds
    const n = pick(others()); if (n === dan) return;
    heard(n, pick(PORTS), NOW());
  }, 2500);
  setInterval(moveDan, 6000);
  setInterval(() => { const [ch, who, text] = CHAT[chatI++ % CHAT.length]; say(num(who), ch, text); }, 40000);
  setInterval(() => { for (const n of nodes) if (n.battery && n.battery <= 100) n.battery = Math.max(20, n.battery - (Math.random() < .05 ? 1 : 0)); }, 60000);

  // answers to what the visitor sends
  const REPLIES = ['Copy that 👍', 'Got it, thanks!', 'Loud and clear here.', 'Roger.', '👍', 'Thanks for the update!'];
  function answer(sent) {
    const text = sent.text || '';
    const later = (ms, fn) => setTimeout(fn, ms);
    if (sent.emoji) return;
    if (/EMERGENCY/.test(text)) {
      later(5000, () => say(num('Station 1'), sent.channel || 0, "✅ Got your SOS, Station 1 is responding", { replyId: sent.id }));
      return;
    }
    if (/^📋 Roll call/.test(text)) {
      ['Alice', 'Dan (truck)', 'Station 1'].forEach((w, i) => later(3000 + i * 2500, () => say(num(w), sent.channel, "✅ I'm OK", { replyId: sent.id })));
      return;
    }
    if (/^(📟|✅ Checked in|🚨|🏁|⏱)/.test(text)) return;
    if (sent.to != null) {
      later(4000 + Math.random() * 3000, () => say(sent.to, 0, pick(REPLIES), { to: ME, replyId: sent.id }));
      return;
    }
    const who = sent.channel === 1 ? pick(['Alice', 'Dan (truck)', 'Station 1']) : pick(['Alice', 'Bob', 'Carol', 'Grace', 'Station 1']);
    later(4000 + Math.random() * 4000, () => say(num(who), sent.channel || 0, pick(REPLIES), { replyId: sent.id }));
  }
  // the outgoing message is "delivered" a moment later, like on a real mesh
  function send(b) {
    const m = { id: msgId++, time: NOW(), from: ME, to: b.to ?? null, channel: b.to != null ? 0 : (b.channel || 0), text: b.text, outgoing: true,
      status: 'sending', replyId: b.replyId, emoji: b.emoji };
    messages.push(m);
    flows.push({ seq: seq++, time: m.time, from: ME, to: m.to, out: true, port: 'TEXT_MESSAGE_APP' });
    events.unshift({ time: m.time, from: ME, to: m.to, channel: m.channel, outgoing: true, text: m.text, status: 'sending', port: 'TEXT_MESSAGE_APP' });
    setTimeout(() => { m.status = m.to != null ? 'delivered' : 'relayed by mesh'; }, 1800);
    answer(m);
    return { ok: true, id: m.id };
  }
  function traceroute(to) {
    const n = nodes.find(q => q.num === to), id = msgId++;
    const towards = n.hopsAway === 0 ? [ME, to] : n.hopsAway === 1 ? [ME, HILL, to] : [ME, HILL, RIDGE, to];
    const snr = towards.slice(1).map(() => +(2 + Math.random() * 7).toFixed(2));
    const tr = { id, to, time: NOW(), status: 'waiting', towards: null, back: null };
    S.traceroutes.push(tr);
    setTimeout(() => Object.assign(tr, { status: 'done', doneTime: NOW(), towards, back: towards.slice().reverse(), snrTowards: snr, snrBack: snr.slice().reverse() }), 3500 + towards.length * 900);
    return { ok: true, id };
  }

  // ---------- made-up weather (always labeled as a demo) ----------
  const iso = ms => new Date(ms).toISOString();
  const box = (a, b, c, d) => ({ type: 'Polygon', coordinates: [[[b, a], [d, a], [d, c], [b, c], [b, a]]] });
  const DEMO_NOTE = 'DEMO ONLY: this is not a real warning. Made up to show how the app displays weather alerts.';
  const wxLocal = [{ geometry: box(41.88, -79.72, 41.97, -79.56), properties: { id: 'urn:demo:svr', status: 'Actual', messageType: 'Alert',
    event: 'Severe Thunderstorm Warning (demo)', severity: 'Severe', areaDesc: 'Demo County', ends: iso(Date.now() + 45 * 60000),
    headline: 'Demo warning, not real', description: DEMO_NOTE, instruction: 'In a real warning, the National Weather Service instructions show here.' } }];
  const wxArea = wxLocal.concat([{ geometry: box(41.75, -79.95, 41.86, -79.70), properties: { id: 'urn:demo:wind', status: 'Actual', messageType: 'Alert',
    event: 'Wind Advisory (demo)', severity: 'Moderate', areaDesc: 'Demo County', ends: iso(Date.now() + 5 * 3600000), description: DEMO_NOTE } }]);
  function weather(url) {
    const now = Date.now();
    if (url.startsWith('https://api.weather.gov/points/'))
      return { properties: { observationStations: 'https://api.weather.gov/gridpoints/DEMO/1,1/stations', forecastHourly: 'https://api.weather.gov/gridpoints/DEMO/1,1/forecast/hourly' } };
    if (url.endsWith('/stations')) return { features: [{ properties: { stationIdentifier: 'KDEMO', name: 'Demo Weather Station (made up)' }, geometry: { coordinates: [-79.85, 42.05] } }] };
    if (url.includes('/observations/latest')) return { properties: { timestamp: iso(now - 14 * 60e3), windDirection: { value: 250 }, windSpeed: { value: 27.8 }, windGust: { value: 51.9 },
      temperature: { value: 6.1 }, relativeHumidity: { value: 24 }, textDescription: 'Partly Cloudy' } };
    if (url.endsWith('/forecast/hourly')) {
      const dirs = ['WSW', 'WSW', 'W', 'W', 'WNW', 'NW', 'NW', 'NNW'];
      return { properties: { periods: dirs.map((d, i) => ({ startTime: iso(now - 1800e3 + i * 3600e3), windDirection: d, windSpeed: (16 + i) + ' mph', temperature: 43 - i, temperatureUnit: 'F', shortForecast: 'Partly Cloudy' })) } };
    }
    if (url.startsWith('https://api.weather.gov/alerts')) return { features: url.includes('point=') ? wxLocal : wxArea };
    return null;
  }

  // ---------- the "server" ----------
  const reply = (o, status = 200) => ({ ok: status < 300, status, json: async () => o, text: async () => JSON.stringify(o) });
  const nope = what => reply({ error: `${what} isn't available in the demo. Install the app to use it with your radio.` }, 400);
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, opt = {}) => {
    const url = String(input && input.url || input);
    const path = url.replace(/^\.\//, '/');
    const body = (() => { try { return JSON.parse(opt.body || '{}'); } catch { return {}; } })();
    if (url.startsWith('https://api.weather.gov/')) { const w = weather(url); return w ? reply(w) : reply({}, 404); }
    if (!path.startsWith('/api/')) return realFetch(input, opt);
    if (path.startsWith('/api/state')) { S.now = NOW(); return reply(JSON.parse(JSON.stringify(S))); }
    if (path.startsWith('/api/history')) {
      const key = decodeURIComponent(path.split('thread=')[1] || '');
      return reply({ ok: true, messages: messages.filter(m => key === 'pub' ? (m.to == null && !m.channel) : key.startsWith('ch') ? (m.to == null && 'ch' + m.channel === key) : (m.to === +key || (m.from === +key && m.to === ME))) });
    }
    if (path.startsWith('/api/activity')) {
      const hours = +(new URLSearchParams(path.split('?')[1]).get('hours') || 24);
      return reply({ ok: true, now: NOW(), me: ME, items: act.filter(r => r.t >= NOW() - hours * 3600) });
    }
    if (path.startsWith('/api/send')) return reply(send(body));
    if (path.startsWith('/api/traceroute')) return reply(traceroute(body.to));
    if (path.startsWith('/api/trash')) return reply({ ok: true, keepDays: 30, items: [] });
    if (path.startsWith('/api/delete')) {
      if (body.thread) { const t = body.thread; for (let i = messages.length - 1; i >= 0; i--) { const m = messages[i];
        if (t === 'pub' ? (m.to == null && !m.channel) : t.startsWith('ch') ? 'ch' + m.channel === t && m.to == null : (m.to === +t || m.from === +t)) messages.splice(i, 1); } }
      for (const d of body.messages || []) { const i = messages.findIndex(m => m.from === d.from && m.id === d.id); if (i >= 0) messages.splice(i, 1); }
      return reply({ ok: true });
    }
    if (path.startsWith('/api/favorite')) { const n = nodes.find(q => q.num === body.num); if (n) n.favorite = !!body.on; return reply({ ok: true }); }
    if (path.startsWith('/api/waypoint')) {
      if (body.action === 'add') waypoints.push({ id: msgId++, lat: body.lat, lon: body.lon, name: body.name, description: body.description, icon: body.icon,
        expire: NOW() + (body.hours || 24) * 3600, from: ME, channel: body.channel || 0, time: NOW() });
      else { const i = waypoints.findIndex(w => w.id === body.id); if (i >= 0) waypoints.splice(i, 1); return reply({ ok: true, removed: 'everyone' }); }
      return reply({ ok: true });
    }
    if (path.startsWith('/api/tx')) { S.txEnabled = !!body.enabled; return reply({ ok: true, enabled: S.txEnabled }); }
    if (path.startsWith('/api/prefs')) {
      for (const key of ['speak', 'nicknames', 'alerts']) if (key in body) S.prefs[key] = body[key];
      if (body.weather) { Object.assign(S.weather, body.weather); return reply({ ok: true, weather: S.weather, prefs: S.prefs }); }
      if (body.share) return nope('Sharing the map');
      if (body.connection) return nope('Connecting to a radio');
      return reply({ ok: true, prefs: S.prefs });
    }
    if (path.startsWith('/api/settings')) {
      if (opt.method === 'POST') return nope('Changing radio settings');
      return reply({ ok: true, settings: { longName: 'Home Base', shortName: 'HOME', id: '!a1000001', hwModel: 'HELTEC_V4', region: 'US', preset: 'LONG_FAST',
        hopLimit: 3, txPower: 30, role: 'CLIENT', gpsMode: 'NOT_PRESENT', positionSecs: 3600, nodeInfoSecs: 3600 } });
    }
    if (path.startsWith('/api/channel')) return nope('Adding, creating or sharing channels');
    if (path.startsWith('/api/backup') || path.startsWith('/api/restore')) return nope('Backup and restore');
    if (path.startsWith('/api/update-check')) return reply({ ok: true, current: 'demo', newest: 'demo', update: null });
    if (path.startsWith('/api/log')) return reply({ ok: true, system: 'Web demo', lines: ['This is the web demo: there is no radio and nothing is logged.'] });
    return reply({ error: 'not in the demo' }, 404);
  };

  // "New on the mesh": this screen has known the mesh for two days (so the morning summary shows),
  // and a hiker's radio turns up through the Ridge Relay about 20 seconds in
  const knownNums = {}; for (const n of nodes) knownNums[n.num] = 0;
  localStorage.setItem('meshmap.known', JSON.stringify({ since: T - 2 * 86400, nums: knownNums }));
  localStorage.removeItem('meshmap.dailyShown');
  setTimeout(() => {
    const kate = N('Kate (hiking)', 'KATE', 42.0420, -79.6450, { hops: 2, ago: 1, hw: 'TBEAM', bat: 76 });
    kate.lastHeard = NOW();
    nodes.push(kate);
    heard(kate, 'NODEINFO_APP', NOW());
    flows[flows.length - 1].relay = 0xC3;
    links.push({ a: kate.num, b: RIDGE, n: 1, last: NOW(), src: 'packet' });
    setTimeout(() => say(kate.num, 0, 'Hi all! First time on the mesh, hiking the ridge trail today 🥾'), 15000);
  }, 20000);

  // quiet by default (a visitor can turn sound on with the Sound button), and no desktop pop-ups
  if (localStorage.getItem('meshmap.sound') == null) localStorage.setItem('meshmap.sound', 'false');
  try { if (window.Notification) Notification.requestPermission = async () => 'denied'; } catch {}

  window.__demo = { S, say, num, ME, sos() {
    say(num('Dan (truck)'), 1, `\u0007🆘 EMERGENCY: truck in the ditch, driver hurt 📍${dan.lat.toFixed(5)},${dan.lon.toFixed(5)}`);
  } };
})();
