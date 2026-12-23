{
const $ = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];

// download details, from release.js
all('[data-download]').forEach(a => { if (RELEASE.url) { a.href = RELEASE.url; } else if (a.closest('.sheet')) { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.textContent = 'Coming soon'; } });
$('[data-size]').textContent = RELEASE.zip ? `${RELEASE.zip}, Windows 10 or 11` : 'Windows 10 or 11, 64-bit';
$('[data-version]').textContent = RELEASE.version || 'Not out yet';
$('[data-sizes]').textContent = RELEASE.zip ? `${RELEASE.zip} to download, ${RELEASE.unpacked} on disk` : 'Not known yet';
$('[data-hash]').textContent = RELEASE.sha256 ? `SHA-256 ${RELEASE.sha256}` : 'Not known yet';

// the lift
const floors = [
  { level: 'Reception', name: 'The Contract', alt: 'A long office corridor with wood panelling and a wet, shining floor', jobs: ['Clock in at the reception desk', 'Fit fuses in the electrical panel', 'Find the employee records'] },
  { level: 'Level -2', name: 'The Maintenance Department', alt: 'A concrete service corridor painted green and yellow', jobs: ['Start three generators', 'Restart security: two people, same moment', "Play the supervisor's recording"] },
  { level: 'Level -5', name: 'The Laboratories', alt: 'White tiled laboratories with a dirty ceiling', jobs: ['Restore the laboratory computers', 'Work out the door code', 'Get through the security door'] },
  { level: 'Level -9', name: 'Containment', alt: 'A dark hall lined with cell doors', jobs: ['Route power through the grid', 'Shut down the purge systems', 'Recover the Project REMNANT files'] },
  { level: 'Level -14', name: 'The Core', alt: 'A huge machine hall around a glowing reactor', jobs: ['Carry power cores to the reactor', 'Open the original chamber', 'Decide what happens next'] }
];
const box = $('.floors');
const go = i => {
  const f = floors[i]; all('button', box).forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
  $('#floor-pic').src = `img/ch${i + 1}.webp`; $('#floor-pic').alt = f.alt; $('#floor-level').textContent = f.level; $('#floor-name').textContent = f.name;
  $('#floor-jobs').replaceChildren(...f.jobs.map(j => { const li = document.createElement('li'); li.textContent = j; return li; }));
};
floors.forEach((f, i) => {
  const b = document.createElement('button'); b.textContent = i + 1; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'floor'); b.setAttribute('aria-label', `Chapter ${i + 1}: ${f.name}`); b.onclick = () => go(i);
  b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + floors.length) % floors.length; go(n); box.children[n].focus(); } };
  box.append(b);
});
go(0);

// pictures
const shots = [['s1', 'The Worker at the end of an office corridor'], ['s2', 'The entrance to Station 09 in the snow'], ['s3', 'The van on the road to the station'], ['s4', 'A laboratory under green light'], ['s5', 'The reactor hall']];
const big = $('#big');
$('.shots').append(...shots.map(([n, t]) => { const b = document.createElement('button'), i = new Image(); i.src = `img/${n}.webp`; i.alt = t; i.loading = 'lazy'; i.width = 1600; i.height = 900; b.setAttribute('aria-label', `Enlarge: ${t}`); b.append(i); b.onclick = () => { $('img', big).src = i.src; $('img', big).alt = t; big.showModal(); }; return b; }));
big.onclick = () => big.close();

// snow over the first screen only
const c = $('#snow'), g = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)'); let flakes = [], on = false, last = 0;
const fit = () => { const r = c.getBoundingClientRect(); c.width = r.width; c.height = r.height; flakes = Array.from({ length: Math.min(110, r.width / 11) }, () => ({ x: Math.random() * r.width, y: Math.random() * r.height, z: .4 + Math.random() * 1.7, p: Math.random() * 7 })); };
const fall = t => { if (!on) { return; } const d = Math.min(50, t - last) / 16; last = t; g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#e8efec'; for (const f of flakes) { f.y += f.z * .75 * d; f.x += (Math.sin(t / 1900 + f.p) * .35 - .4 * f.z) * d; if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width * 1.2; } if (f.x < -4) { f.x = c.width + 3; } g.globalAlpha = .16 + f.z * .24; g.beginPath(); g.arc(f.x, f.y, f.z, 0, 7); g.fill(); } requestAnimationFrame(fall); };
const sizes = new ResizeObserver(fit); sizes.observe(c);
const seen = new IntersectionObserver(e => { const want = e[0].isIntersecting && !still.matches; if (want && !on) { on = true; last = performance.now(); requestAnimationFrame(fall); } else if (!want) { on = false; } }); seen.observe(c);
}
