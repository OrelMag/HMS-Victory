import * as THREE from 'three';
import { HATCHES } from './config.js';
import { Doors } from './doors.js';
import { Strike } from './strike.js';
const PORT_SKY = 32; // brightness of the sky seen through an open gunport
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Environment, LanternLights } from './environment.js';
import { lightAt } from './crew.js';
import { title } from './company.js';
import { Roster } from './roster.js';
import { Sea, waterWall } from './sea.js';
import { Ship, POSES } from './ship.js';
import { UI } from './ui.js';
import { findClashes, yardClearance } from './clash.js';
import { Cutaway, LEVELS } from './cutaway.js';
import { Rooms } from './rooms.js';
import { DECK_NAMES, ROOMS, PLACES, LEVEL_OF } from './roomData.js';
import { reveal, boxForRoom } from './reveal.js';
import { IsoMode } from './iso.js';
import { Post } from './post.js';
import { sailLight } from './materials.js';
import { loadModels } from './models.js';
import { studio } from './studio.js';
import { drawDetail } from './detail.js';
import { Tour } from './tour.js';
import { BATTLE } from './battle.js';
import { Fleet } from './fleet.js';
import { Weather } from './weather.js';
import { SeaLife } from './sealife.js';
import { Sound } from './sound.js';
import { Labels } from './labels.js';

// Build everything once the loading screen has had a chance to paint.
function start() {
  const params = new URLSearchParams(location.search);

  // Quality: high on desktops, low on phones and small tablets, overridable (saved in the browser).
  const touch = matchMedia('(pointer: coarse)').matches;
  const autoQuality = touch && Math.min(screen.width, screen.height) < 900 ? 'low' : 'high';
  let quality = params.get('quality') || localStorage.getItem('victory-quality') || autoQuality;
  const renderer = new THREE.WebGLRenderer({ antialias: quality !== 'low', stencil: true, preserveDrawingBuffer: params.has('shot') });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality === 'high' ? 2 : quality === 'medium' ? 1.5 : 1));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.55;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  document.getElementById('app').appendChild(renderer.domElement);

  drawDetail(renderer, autoQuality === 'low' ? 512 : 1024); // before any material is made
  if (params.has('models') || params.has('men')) { studio(params, renderer); return; }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.15, 9000);
  scene.userData.camera = camera;

  // Sky, light and time of day.
  let post = null; // created after the scene is built
  const env = new Environment(renderer, scene);
  const sunLight = env.sun;
  env.setTime('day');
  const envMap = scene.environment;

  const sea = new Sea(envMap, autoQuality === 'low');
  scene.add(sea.mesh);

  const weather = new Weather(scene, env, autoQuality === 'low');
  const sound = new Sound();
  weather.onThunder = (delay, near) => sound.thunder(delay, near);

  const ship = new Ship(scene, sea, autoQuality === 'low');
  scene.add(ship.root);

  const fleet = new Fleet(scene, sea, ship.effects);
  const life = new SeaLife(scene, sea, ship.effects, autoQuality === 'low');
  life.onBlow = (pos) => sound.blow(THREE.MathUtils.clamp(40 / camera.position.distanceTo(pos), 0.05, 1));
  ship.effects.onMusket = () => sound.musket();
  ship.fittings.onStroke = () => sound.bell();
  ship.effects.onShot = (pos) => sound.gun(iso.active ? 0.8 : THREE.MathUtils.clamp(60 / camera.position.distanceTo(pos), 0.06, 1));

  const info = document.getElementById('info');
  function showRoom(r) {
    info.classList.remove('company');
    info.innerHTML = `<span class="close">×</span><h2>${r.name}</h2><div class="deck">${DECK_NAMES[r.deck]}</div>
      <div>${r.note}</div>${r.source ? `<div class="src">Source: ${r.source}</div>` : ''}`;
    info.style.display = 'block';
    info.querySelector('.close').onclick = () => { info.style.display = 'none'; };
  }
  const roster = new Roster({ crew: ship.crew, info, onMan: (m) => { showMan(m); goToMan(m); } });
  // Click a man to see who he is and how he spends his day.
  let marked = null; // the man whose card is up: a mark stands over him
  const mark = document.createElement('div'); mark.id = 'mark'; document.body.appendChild(mark);
  function showMan(m, duty = '') {
    info.classList.remove('company'); info.scrollTop = 0; marked = m; mark.textContent = title(m);
    const c = ship.crew.card(m), hh = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
    info.innerHTML = `<span class="close">×</span><h2>${c.name}</h2><div class="deck">${[c.rank, c.watch, c.mess].filter(Boolean).join(' · ')}</div>${duty && `<p>${duty}</p>`}
      ${roster.chain(m)}
      <div><b>Now:</b> ${c.now}.<br><b>Sleeps:</b> ${c.berth}.<br><b>In action:</b> ${c.action}.${c.division ? `<br><b>Division:</b> ${title(c.division)}.` : ''}</div>
      <table class="day">${c.day.map(([h, n, w], k) => `<tr${k === ship.crew.slot ? ' class="now"' : ''}><td>${hh(h)}</td><td>${n}<br><i>${w}</i></td></tr>`).join('')}</table>${c.source ? `<div class="src">Source: ${c.source}</div>` : ''}`;
    info.style.display = 'block'; info.querySelector('.close').onclick = () => { info.style.display = 'none'; };
  }
  {
    let from = null; const el = renderer.domElement, ray = new THREE.Raycaster();
    el.addEventListener('pointerdown', (e) => { from = e.button === 0 ? [e.clientX, e.clientY] : null; });
    el.addEventListener('pointerup', (e) => {
      if (!from || iso.active || tour.active || labels.on || Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 5) return;
      ray.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), camera);
      const m = ship.crew.pick(ray.ray.clone().applyMatrix4(ship.body.matrixWorld.clone().invert()), (x, y, z) => cut.keeps(x, y, z)); if (m) showMan(m);
    });
  }
  const rooms = new Rooms(ship.body, document.body, (r) => (iso.active ? showRoom(r) : r.eye ? showPlace(r) : openRoom(r)));
  ship.clearables.push(rooms);
  const doors = new Doors(rooms, ship);
  ship.strike = new Strike(ship, rooms, doors);
  rooms.setCleared(ship.isCleared);
  const cut = new Cutaway(ship, sunLight, rooms);
  cut.water = waterWall(sea);
  ship.body.add(cut.water);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minDistance = 0.8;
  controls.maxDistance = 600;

  // Camera presets: [position, target] in ship coordinates.
  const VIEWS = {
    quarter: [[78, 24, 96], [0, 22, 0]],
    broadside: [[4, 18, 132], [2, 24, 0]],
    bow: [[92, 14, 34], [12, 20, 0]],
    stern: [[-84, 20, -46], [-14, 16, 0]],
    deck: [[-21, 15.5, 7], [10, 9, 0]],
    aloft: [[30, 76, 52], [0, 30, 0]],
    galleries: [[-44, 9, 24], [-28.5, 7, 0]],
    head: [[44, 9, 16], [30, 8, 0]],
    inside: [[-26, 34, 46], [0, 2, 0]],
    section: [[2.5, 5.5, 62], [2.5, 3.6, 0]],
  };
  let follow = true;
  function setView(name, instant = false) {
    const v = VIEWS[name];
    if (!v) return;
    setSection(name === 'section');
    const p = new THREE.Vector3(...v[0]), t = new THREE.Vector3(...v[1]);
    if (name === 'section') { // stem to stern on a narrow screen too, and clear of the panel
      const side = ui && window.innerWidth >= 700 && !document.querySelector('.collapsed') ? Math.min(0.4, 310 / window.innerWidth) : 0;
      p.z *= Math.max(1, 1.7 / (camera.aspect * (1 - side)));
      p.x = t.x -= side * p.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
    }
    if (instant) {
      camera.position.copy(p);
      controls.target.copy(t);
    } else {
      camTween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: p, t1: t, k: 0 };
    }
  }
  let camTween = null;
  // The side section: how she was cut before it is put back when it ends (unless something else is wanted: restore false).
  let whole = null;
  function setSection(on, restore = true) {
    if (on === cut.sectioned) return;
    if (on) {
      shutRoom();
      whole = { level: cut.level, cutZ: cut.cutZ, xray: cut.xray };
      if (whole.xray) cut.setXray(false);
      setLevel('all');
      cut.setSection(true);
    } else {
      cut.setSection(false);
      if (restore) { setLevel(whole.level); cut.setCutPlane(whole.cutZ, 1); if (whole.xray) cut.setXray(true); }
      whole = null;
    }
    ui?.setCut(cut.cutZ > 50 ? 0 : (9 - cut.cutZ) / 8.97); ui?.setXray(cut.xray); ui?.setSection(on);
  }

  const ui = params.get('ui') === '0' ? null : new UI({
    onPose: (p) => {
      ship.setPose(p);
      if (timeName === 'day') setTime('day'); // the sun is where it stood at that hour
      const w = POSES[p].wind;
      if (w) setWind(w.dir, w.str);
    },
    onTour: () => tour.start(),
    onBattle: () => tour.start(0, { stops: BATTLE }),
    onWeather: (w) => setWeather(w),
    onSound: (on) => sound.setOn(on),
    onView: (v) => setView(v),
    onFire: (side) => ship.fireBroadside(side),
    onBoat: (out) => ship.hoist.set(out),
    onWind: (dir, str) => ship.setWind(dir, str),
    wind: { dir: +(params.get('wind') ?? -135), str: +(params.get('windStr') ?? 0.6) },
    levels: Object.keys(LEVELS),
    onLevel: (l) => { setSection(false); shutRoom(false); setLevel(l); },
    rooms: Object.entries(DECK_NAMES).map(([d, name]) => [name, ROOMS.filter((r) => r.deck === d).map((r) => r.name)]).concat([['In the open', PLACES.map((p) => p.name)]]),
    onRoom: (name) => { const r = ROOMS.find((q) => q.name === name), p = PLACES.find((q) => q.name === name); if (r) openRoom(r); else if (p) showPlace(p); else { shutRoom(); info.style.display = 'none'; } },
    onWhole: (on) => iso.setWhole(on),
    onLabels: (on) => rooms.setEnabled(on), onAsk: () => labels.set(!labels.on), onCompany: () => roster.show(),
    onCut: (f) => { setSection(false, false); shutRoom(false); cut.setCut(f); ui?.setCut(f); },
    onXray: (on) => { setSection(false); cut.setXray(on); ui?.setXray(on); },
    onMode: (m) => setMode(m),
    onTime: (tm) => setTime(tm),
    onHour: (h) => setHour(h),
    onRun: (on) => { running = on; },
    onQuality: (q) => setQuality(q),
    touch,
    poses: ship.poseNames(),
    views: Object.keys(VIEWS),
  });
  function setWind(dir, str, instant = false) { ship.setWind(dir, str, instant); ui?.windSet(dir, str); }
  function setLevel(l) { cut.setLevel(l); rooms.setLevel(l); ui?.setLevel(l); }
  // Open one room and leave the ship whole. The camera comes round to it from the side it is on.
  let before = null; // how she was cut before a room was opened
  // Somewhere in the open air: nothing to cut away, only a look at it and its story.
  function showPlace(p, instant = false) {
    if (iso.active) { ui?.setRoom(''); showRoom(p); return; }
    setSection(false); shutRoom();
    before = { level: cut.level, cutZ: cut.cutZ }; // she is made whole to look at it, and cut again after
    if (cut.xray) { cut.setXray(false); ui?.setXray(false); }
    cut.setCutPlane(1e5, 1); setLevel('all');
    showRoom(p);
    ui?.setRoom(p.name);
    const eye = new THREE.Vector3(...p.eye), look = new THREE.Vector3(...p.look);
    if (instant) { camera.position.copy(eye); controls.target.copy(look); } else camTween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: eye, t1: look, k: 0 };
  }
  function openRoom(r, instant = false) {
    setSection(false);
    showRoom(r);
    if (iso.active) { iso.goTo(r); ui?.setRoom(''); return; }
    before ??= { level: cut.level, cutZ: cut.cutZ };
    if (cut.xray) cut.setXray(false);
    cut.setCutPlane(1e5, 1);
    const box = boxForRoom(r), at = box.lo.clone().add(box.hi).multiplyScalar(0.5);
    at.y += box.deck.x + box.deck.y * at.x;
    cut.setLevel('all'); cut.openBox(box); ui?.setLevel('all');
    rooms.setLevel(LEVEL_OF[r.deck]); rooms.setHere(r.name);
    ship.stock.setWhole(r.deck);
    ui?.setRoom(r.name);
    const away = camera.position.clone().sub(controls.target).setY(0);
    // Look across the ship, not along her, and from a little abaft or before the beam.
    const a = (away.z < 0 ? -1 : 1) * THREE.MathUtils.degToRad(away.x < 0 ? 125 : 55);
    const far = THREE.MathUtils.clamp(Math.max(box.hi.x - box.lo.x, box.hi.z - box.lo.z) * 2.6, 24, 44), up = 0.7;
    const p = new THREE.Vector3(Math.cos(a) * Math.cos(up), Math.sin(up), Math.sin(a) * Math.cos(up)).multiplyScalar(far).add(at);
    if (instant) { camera.position.copy(p); controls.target.copy(at); } else camTween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: p, t1: at, k: 0 };
  }
  // To where a man is now: the decks above him are taken off, and Esc puts them back. A man aloft is looked up to.
  function goToMan(m) {
    if (tour.active) return; if (iso.active) setMode('free');
    setSection(false);
    const was = before ?? { level: cut.level, cutZ: cut.cutZ }, up = m.hold?.p?.aloft || ship.crew.aloft.has(m);
    shutRoom(false); info.style.display = 'block'; before = was;
    if (cut.xray) { cut.setXray(false); ui?.setXray(false); }
    cut.setCutPlane(1e5, 1); ui?.setCut(0); setLevel(up || m.level === 'poop' ? 'all' : LEVEL_OF[m.level]);
    if (up) { setView('aloft'); return; }
    ship.stock.setWhole(m.level); ship.body.updateMatrixWorld();
    const at = ship.body.localToWorld(new THREE.Vector3(m.x, m.y + 0.9, m.z)), side = camera.position.z < at.z ? -1 : 1; if (window.innerWidth < 700) at.y -= 1.3; // (over the card, which lies along the bottom)
    camTween = { p0: camera.position.clone(), t0: controls.target.clone(), p1: at.clone().add(new THREE.Vector3(-2.6, 5.2, side * 4.2)), t1: at, k: 0 };
  }
  function shutRoom(restore = true) {
    if (!before) return;
    cut.openBox(null);
    rooms.setHere(null);
    ship.stock.setWhole(null);
    ui?.setRoom('');
    info.style.display = 'none';
    if (restore) { setLevel(before.level); cut.setCutPlane(before.cutZ, 1); }
    before = null;
  }
  window.addEventListener('keydown', (e) => { if (e.code === 'Escape' && !iso.active && !tour.active && !labels.on) shutRoom(); });
  function setWeather(w, instant = false) { weather.set(w, instant); ui?.setWeather(weather.name); }
  const iso = new IsoMode({ ship, cut, rooms, renderer, ui, onWind: (dir, str) => setWind(dir, str) });
  const labels = new Labels({ ship, cut, scene, sea, iso, camera, info, canvas: renderer.domElement, showMan, onChange: (on) => { iso.asking = on; if (on) iso.letGo(); ui?.setAsk(on); } });
  // Things that glow after dark, and lantern light below decks.
  env.nightMaterials.push(...ship.nightMaterials);
  const lanternLights = new LanternLights(ship, ship.lanterns);
  const HOURS = { day: 12.25, dusk: 18.5, night: 23 };
  let timeName = 'day', running = false; // running: the ship's clock goes, an hour in two minutes
  // The clock: it sets the light, and the crew go by it (crew.js). jump: put on or back by hand, so nobody walks there.
  function setHour(h, jump = true) {
    ship.hour = h; if (jump) ship.clockSet = true;
    if (lightAt(h) !== timeName) setTime(lightAt(h), true); else ui?.setHour(h, ship.isCleared);
  }
  function setTime(name, byClock = false) {
    timeName = name;
    if (!byClock) { if (lightAt(ship.hour) !== name) ship.hour = HOURS[name] ?? 12.25; ship.clockSet = true; }
    env.setTime(name, sea, POSES[ship.pose].sun);
    ship.wake.uniforms.uLight.value = env.light * (env.night > 0.9 ? 0.45 : 1);
    ship.effects.light = env.light;
    ship.night = env.night;
    sea.uniforms.uLight.value = env.light;
    sea.deep.material.color.set('#0b2f40').multiplyScalar(env.light);
    ui?.setTime(name); ui?.setHour(ship.hour, ship.isCleared);
    if (post) tuneBloom();
  }
  function setMode(m) {
    if (m !== 'free' && !iso.active) { setSection(false); shutRoom(); iso.enter(); controls.enabled = false; }
    if (m === 'free' && iso.active) { iso.exit(); controls.enabled = true; } else if (m !== 'free') iso.setEyes(m === 'first');
    ui?.setMode(m);
  }
  ui?.setMode('free');
  // V: from the free camera too, straight into the first person.
  window.addEventListener('keydown', (e) => { if (e.code === 'KeyV' && !e.repeat && !e.ctrlKey && !e.metaKey && !iso.active && !tour.active && !labels.on && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName)) { e.stopImmediatePropagation(); setMode('first'); } }, true);

  const tour = new Tour({
    ship, camera, canvas: renderer.domElement, target: controls.target,
    // Remember how the visitor had things, and give back a way to restore it.
    save() {
      const sailor = iso.active, section = cut.sectioned;
      labels.set(false);
      setSection(false);
      setMode('free');
      shutRoom();
      camTween = null;
      const was = { weather: weather.name, pose: ship.pose, wind: { ...ship.windTarget }, time: timeName, hour: ship.hour, level: cut.level, cutZ: cut.cutZ, xray: cut.xray, p: camera.position.clone(), t: controls.target.clone(), fov: camera.fov };
      info.style.display = 'none';
      controls.enabled = false;
      if (was.xray) cut.setXray(false);
      cut.setCutPlane(1e5, 1);
      setLevel('all');
      setWeather('auto', true);
      return () => {
        setWeather(was.weather, true);
        ship.stock.setWhole(null);
        fleet.set(null);
        ship.damage.set(); ship.below = null; ship.signal.show(false);
        ship.readyGuns();
        ship.setPose(was.pose, true);
        ui?.setPose(was.pose);
        setWind(was.wind.dir, was.wind.str, true);
        setTime(was.time); setHour(was.hour);
        setLevel(was.level);
        cut.setCutPlane(was.cutZ, 1);
        if (was.xray) cut.setXray(true);
        camera.position.copy(was.p);
        controls.target.copy(was.t);
        camera.fov = was.fov;
        camera.clearViewOffset(); // (updates the projection too)
        controls.enabled = true;
        if (section) setSection(true);
        if (sailor) setMode('sailor');
      };
    },
    state(s, instant) {
      fleet.set(s.fleet ?? null);
      ship.damage.set(s.hurt); ship.below = s.below ?? null; ship.signal.show(!!s.signal);
      const turned = ship.pose !== s.pose;
      if (turned || (instant && ship.tween)) ship.setPose(s.pose, instant);
      ship.readyGuns();
      setWind(...s.wind, instant);
      if (turned || timeName !== s.time) setTime(s.time); // (a pose may have a sun of its own)
      ship.stock.setWhole(s.whole ?? s.deck ?? null); // on a slow device too: Nelson and the gun crews count as extras
    },
  });

  ship.setPose(params.get('pose') || 'sail', true);
  {
    const pw = POSES[ship.pose].wind;
    const dir = +(params.get('wind') ?? pw?.dir ?? -135), str = +(params.get('windStr') ?? pw?.str ?? 0.6);
    ship.setWind(dir, str, true);
    ui?.windSet(dir, str);
  }
  setTime(params.get('time') || 'day'); if (params.has('hour')) setHour(+params.get('hour')); if (params.has('run')) running = true;
  setView(params.get('view') || 'quarter', true);
  if (params.has('cam')) {
    const c = params.get('cam').split(',').map(Number);
    camera.position.set(c[0], c[1], c[2]);
    controls.target.set(c[3], c[4], c[5]);
  }
  ui?.setPose(ship.pose);
  setWeather(params.get('weather') || 'auto', true);
  if (params.has('level')) { cut.setLevel(params.get('level')); rooms.setLevel(params.get('level')); ui?.setLevel(params.get('level')); }
  if (params.has('cut')) cut.setCut(+params.get('cut'));
  if (params.has('room')) { const r = ROOMS.find((q) => q.name.toLowerCase().startsWith(params.get('room').toLowerCase())), p = PLACES.find((q) => q.name.toLowerCase().startsWith(params.get('room').toLowerCase())); if (r) openRoom(r, true); else if (p) showPlace(p, true); }
  if (params.has('xray')) cut.setXray(true);
  if (params.has('helm')) { ship.helm = +params.get('helm'); ship.steering.update(99, ship.helm); }
  if (params.get('boat') === 'out') ship.hoist.set(true, true);
  if (params.has('fire')) setTimeout(() => ship.fireBroadside(params.get('fire') === 'port' ? -1 : 1), 300);
  if (/^(sailor|first)$/.test(params.get('mode'))) {
    if (params.has('peel')) iso.setWhole(false);
    if (params.has('sx')) { iso.sailor.x = +params.get('sx'); iso.sailor.z = +params.get('sz'); iso.sailor.level = params.get('sl') || 'qd'; }
    if (params.has('zoom')) iso.zoom = +params.get('zoom');
    setMode(params.get('mode')); if (params.has('look')) [iso.gaze.h, iso.gaze.p] = params.get('look').split(',').map(Number);
  }

  if (params.has('labels')) labels.set(true); // ?labels, or ?labels=x,y to ask about a spot too (in hundredths of the window)
  if (params.has('sealife')) life.call(params.get('sealife')); // dolphins, gulls or whale, at once

  post = new Post(renderer, scene, camera);
  function setQuality(q) {
    quality = q;
    localStorage.setItem('victory-quality', q);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, q === 'high' ? 2 : q === 'medium' ? 1.5 : 1));
    renderer.setSize(window.innerWidth, window.innerHeight);
    post.setSize(window.innerWidth, window.innerHeight);
    post.aoWanted = q === 'high';
    // Changing multisampling needs the targets rebuilt.
    const samples = q === 'low' ? 0 : 4;
    for (const rt of [post.composer.renderTarget1, post.composer.renderTarget2]) {
      if (rt.samples !== samples) { rt.samples = samples; rt.dispose(); }
    }
    renderer.shadowMap.enabled = q !== 'low';
    ship.stock.setSparse(q === 'low');
    reveal.uRoomDither.value = q === 'low' ? 1 : 0;
    const ms = q === 'high' ? 4096 : 2048;
    if (env.sun.shadow.mapSize.x !== ms) {
      env.sun.shadow.mapSize.set(ms, ms);
      env.sun.shadow.map?.dispose();
      env.sun.shadow.map = null;
    }
    scene.traverse((o) => { if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true; });
    ui?.setQuality(q);
  }
  function tuneBloom() {
    // The sky round the sun is far brighter than anything on the ship, so bloom only by night.
    post.bloom.enabled = env.night > 0.9 && quality !== 'low';
    post.bloom.threshold = 0.75;
    post.bloom.strength = 0.55;
  }
  tuneBloom();
  setQuality(quality);
  // ?tour=3 opens at the third stop (and waits there, for a screenshot).
  if (params.has('battle')) tour.start(THREE.MathUtils.clamp(Math.round(+params.get('battle') || 1), 1, BATTLE.length) - 1, { cut: true, paused: params.has('shot'), stops: BATTLE });
  else if (params.has('tour')) tour.start(THREE.MathUtils.clamp(Math.round(+params.get('tour') || 1), 1, tour.stops.length) - 1, { cut: true, paused: params.has('shot') });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    post.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  const fixedT = params.has('t') ? parseFloat(params.get('t')) : null;
  let t = fixedT ?? 0;
  let frames = 0;

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    t = fixedT ?? t + dt;
    if (running && !tour.active) setHour((ship.hour + dt / 120) % 24, false);
    ship.strike.off = tour.active; // (there the words go on, and the guns are waited for)
    ship.update(t, fixedT != null ? 1 / 30 : dt);
    tour.update(dt);
    if (tour.active && fleet.ships.length) {
      const s = tour.shown, wind = ship.W.apparent.clone().multiplyScalar(0.5);
      fleet.update(tour.t, t, ship.W.toward);
      if (s.shoot && !tour.paused) fleet.shoot(dt, s.shoot, wind);
      if (s.snipe && !tour.paused) fleet.snipe(dt, wind);
    }
    // Seen from some way off, or from above her decks, with the ship whole, nobody below decks is drawn (or walks).
    ship.crew.closed = !iso.active && !cut.active && !cut.xray && !cut.inboard && !(cut.opened > 0) && (camera.position.length() > 45 || camera.position.y > 10);
    ship.crew.sailor = iso.active ? iso.sailor : null;
    ship.crew.look(iso.active ? iso.camera : camera, ship.body, innerHeight);
    ship.crew.eye = tour.active || iso.eyes ? ship.body.worldToLocal((iso.eyes ? iso.camera : camera).position.clone()) : null;
    cut.update(iso.active ? iso.camera : camera);
    { // whoever may want a door opened: the sailor (or the eye between decks), and the crew as they walk about
      const me = iso.active ? iso.sailor : cut.inboard ? Doors.under(cut.eye) : null, crew = ship.crew.men.filter((m) => m.moving);
      doors.update(Math.min(dt, 0.1), me ? [me, ...crew] : crew, tour.active);
    }
    sea.update(t, ship.distance);
    life.update(fixedT != null ? 0 : dt, { speed: ship.W.speed, waves: ship.W.waveScale, night: env.night, rain: weather.now.rain, far: weather.now.far, quiet: !ship.isCleared, battle: fleet.ships.length > 0 });
    if (cut.sectioned) for (const m of [life.dolphins, life.whale, life.body, life.wing, life.fold]) m.visible = false; // (they would hang in the air where the sea is cut away)

    if (camTween) {
      camTween.k = Math.min(1, camTween.k + dt / 1.6);
      const e = camTween.k < 0.5 ? 2 * camTween.k ** 2 : 1 - (-2 * camTween.k + 2) ** 2 / 2;
      camera.position.lerpVectors(camTween.p0, camTween.p1, e);
      controls.target.lerpVectors(camTween.t0, camTween.t1, e);
      if (camTween.k >= 1) camTween = null;
    }
    // Weather, and what is heard of it. The eye is under cover between decks or in the cabins.
    const view = iso.active ? iso.camera : camera, belowDeck = cut.inboard || (iso.active && !iso.sailor.outside);
    weather.update(fixedT != null ? 1 / 30 : dt, { wind: ship.windNow.str, windVec: ship.W.apparent, eye: iso.active && !iso.eyes ? iso.focus : view.position, under: belowDeck });
    env.sky.material.uniforms.time.value = t * 6;
    { const o = ship.portsOpen, U = cut.uniforms; U.uPortOpen.value.set(o * ship.carry.lowerPorts, o, o); U.uPortSky.value.set('#dfe8f2').lerp(env.sun.color, 0.25).multiplyScalar(env.light * PORT_SKY * (1 - 0.35 * weather.now.grey)); ship.rain = weather.now.rain; }
    ship.wet = weather.now.rain > 0.1;
    cut.uniforms.uWet.value = sea.uniforms.uRain.value = Math.min(1, weather.now.rain * 1.5);
    sound.update(dt, { wind: ship.W.U, speed: ship.W.speed, waves: ship.W.waveScale, rain: weather.now.rain, roll: ship.root.rotation.x, under: belowDeck, night: env.night > 0.9, crest: Math.sin(t * 0.8) * 0.5 + Math.sin(t * 0.53) * 0.5 });
    // Lanterns nearest what you are looking at light up after dark.
    const focus = iso.active ? iso.sailor.figure.position.clone() : ship.body.worldToLocal(controls.target.clone());
    // Between decks with the ship whole the eye loses the sky, and the lanterns do the work.
    const shut = cut.inboard && !cut.active && !cut.xray && (!iso.active || iso.eyes) ? 1 : 0, B = cut.uniforms.uBelow;
    B.value += (1 - shut - B.value) * (fixedT != null ? 1 : 1 - Math.exp(-dt * 3));
    lanternLights.day = ship.portsOpen * env.light; lanternLights.update(dt, shut ? cut.eye : focus, env.night, cut.uniforms.uCutY.value, 1 - B.value, !cut.active && !cut.xray && !cut.inboard && (!iso.active || iso.eyes), cut.opened * reveal.uRoomLit.value);
    let cam = camera;
    if (iso.active) { iso.update(fixedT != null ? 1 / 30 : dt); cam = iso.camera; } else if (!tour.active) controls.update();
    // Sun direction in view space, for light through the sails.
    sailLight.uSunView.value.copy(env.sun.position).normalize().transformDirection(cam.matrixWorldInverse);
    sailLight.uSunCol.value.copy(env.sun.color).multiplyScalar(env.sun.intensity / 3.2);
    labels.update();
    { // the mark over the man whose card is up, while he can be seen
      const on = marked && info.style.display === 'block' && info.querySelector('.chain') && !tour.active && !iso.active && ship.crew.visible(marked), q = on && ship.body.localToWorld(new THREE.Vector3(marked.x, marked.y + (marked.hold?.berth ? 0.6 : /sit|write|chess/.test(marked.hold?.name) ? 1.5 : 1.9), marked.z)).project(cam);
      mark.style.display = on && q.z < 1 && Math.abs(q.x) < 1 && Math.abs(q.y) < 1 ? 'block' : 'none'; if (on) mark.style.transform = `translate(-50%, -100%) translate(${(q.x + 1) / 2 * window.innerWidth}px, ${(1 - q.y) / 2 * window.innerHeight}px)`;
    }
    cut.look(cam, env.sun.position.clone().sub(env.sun.target.position), fixedT != null ? 1 / 30 : dt);
    post.setCamera(cam);
    post.render(cut.active || cut.xray, cut.inboard, Math.min(1, Math.max(0, ship.effects.smoke.list.length - 150) / 300 + Math.max(0, 1 - weather.now.far / 1300) * (cut.inboard ? 0 : 1)));
    rooms.render(scene, cam, window.innerWidth, window.innerHeight);
    if (frames++ % 15 === 0) { ui?.report(ship); ui?.setHour(ship.hour, ship.isCleared); }
    if (frames === 3 && /,/.test(params.get('labels'))) { const [x, y] = params.get('labels').split(',').map(Number); labels.ask(x / 100 * innerWidth, y / 100 * innerHeight); }
    if (frames === 3) window.__ready = true;
    requestAnimationFrame(frame);
  }
  frame();
  const loading = document.getElementById('loading');
  if (loading) { loading.classList.add('done'); setTimeout(() => loading.remove(), 700); }
  window.__victory = { roster, flying: () => !!camTween, labels, setHour, setTime, HATCHES, doors, rooms, ship, camera, controls, scene, setView, cut, iso, tour, BATTLE, fleet, life, weather, sound, env, sea, setMode, ROOMS, PLACES, post, clashes: () => findClashes(ship), clearance: () => yardClearance(ship) };
}
requestAnimationFrame(() => setTimeout(() => loadModels().then(start).catch((e) => {
  console.error(e);
  const l = document.getElementById('loading');
  if (l) l.innerHTML = `The ship could not be loaded<small>${e.message}</small>`;
}), 30));
