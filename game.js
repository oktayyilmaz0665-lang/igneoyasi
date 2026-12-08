// Renk Paleti
const THREAD_COLORS = {
  green: { name: 'Zümrüt Yeşili', hex: '#2e7d47', light: '#57b575', dark: '#1b4d2b' },
  red:   { name: 'Nar Çiçeği',    hex: '#c93838', light: '#f06565', dark: '#821d1d' },
  gold:  { name: 'Altın Sarısı',  hex: '#d99b26', light: '#f7c55e', dark: '#94650c' }
};

// 3 Özgün İğne Oyası Motifi
const LEVELS = [
  {
    title: 'Yonca Yaprağı',
    nodes: [
      { id: 0, x: 0.50, y: 0.82 }, // Kök alt
      { id: 1, x: 0.50, y: 0.56 }, // Merkez göbek
      { id: 2, x: 0.26, y: 0.52 }, // Sol yaprak uç
      { id: 3, x: 0.36, y: 0.36 }, // Sol üst
      { id: 4, x: 0.74, y: 0.52 }, // Sağ yaprak uç
      { id: 5, x: 0.64, y: 0.36 }, // Sağ üst
      { id: 6, x: 0.50, y: 0.22 }  // Tepe tomurcuk
    ],
    edges: [
      { u: 0, v: 1, color: 'green' },
      { u: 1, v: 2, color: 'green' },
      { u: 2, v: 3, color: 'green' },
      { u: 3, v: 1, color: 'green' },
      { u: 1, v: 4, color: 'green' },
      { u: 4, v: 5, color: 'green' },
      { u: 5, v: 1, color: 'green' },
      { u: 3, v: 6, color: 'red' },
      { u: 6, v: 5, color: 'red' },
      { u: 1, v: 6, color: 'gold' }
    ]
  },
  {
    title: 'Lale Oyası',
    nodes: [
      { id: 0, x: 0.50, y: 0.85 }, // Sap alt
      { id: 1, x: 0.50, y: 0.62 }, // Çanak tabanı
      { id: 2, x: 0.28, y: 0.68 }, // Sol yaprak
      { id: 3, x: 0.72, y: 0.68 }, // Sağ yaprak
      { id: 4, x: 0.30, y: 0.42 }, // Sol taç orta
      { id: 5, x: 0.70, y: 0.42 }, // Sağ taç orta
      { id: 6, x: 0.34, y: 0.22 }, // Sol sivri uç
      { id: 7, x: 0.50, y: 0.32 }, // Orta iç vadi
      { id: 8, x: 0.66, y: 0.22 }, // Sağ sivri uç
      { id: 9, x: 0.50, y: 0.16 }  // Tepe sivri uç
    ],
    edges: [
      { u: 0, v: 1, color: 'green' },
      { u: 0, v: 2, color: 'green' },
      { u: 2, v: 1, color: 'green' },
      { u: 0, v: 3, color: 'green' },
      { u: 3, v: 1, color: 'green' },
      { u: 1, v: 4, color: 'red' },
      { u: 4, v: 6, color: 'red' },
      { u: 6, v: 7, color: 'red' },
      { u: 7, v: 8, color: 'red' },
      { u: 8, v: 5, color: 'red' },
      { u: 5, v: 1, color: 'red' },
      { u: 6, v: 9, color: 'gold' },
      { u: 9, v: 8, color: 'gold' }
    ]
  },
  {
    title: 'Karanfil Oyası',
    nodes: [
      { id: 0, x: 0.45, y: 0.86 }, // Sap alt
      { id: 1, x: 0.48, y: 0.66 }, // Sap orta
      { id: 2, x: 0.28, y: 0.58 }, // Sol yaprak
      { id: 3, x: 0.68, y: 0.72 }, // Sağ yaprak
      { id: 4, x: 0.50, y: 0.50 }, // Çanak merkez
      { id: 5, x: 0.26, y: 0.36 }, // Sol taç alt
      { id: 6, x: 0.36, y: 0.20 }, // Sol taç üst
      { id: 7, x: 0.50, y: 0.26 }, // Orta taç vadi
      { id: 8, x: 0.64, y: 0.20 }, // Sağ taç üst
      { id: 9, x: 0.74, y: 0.36 }, // Sağ taç alt
      { id: 10, x: 0.50, y: 0.38 } // Altın tohum merkezi
    ],
    edges: [
      { u: 0, v: 1, color: 'green' },
      { u: 1, v: 2, color: 'green' },
      { u: 1, v: 3, color: 'green' },
      { u: 1, v: 4, color: 'green' },
      { u: 4, v: 5, color: 'red' },
      { u: 5, v: 6, color: 'red' },
      { u: 6, v: 7, color: 'red' },
      { u: 7, v: 8, color: 'red' },
      { u: 8, v: 9, color: 'red' },
      { u: 9, v: 4, color: 'red' },
      { u: 4, v: 10, color: 'gold' },
      { u: 10, v: 6, color: 'gold' },
      { u: 10, v: 8, color: 'gold' }
    ]
  }
];

// Oyun Durumu
let currentLevelIdx = 0;
let selectedColor = 'green';
let stitchedEdges = []; // { u, v, color }
let remainingThread = {};
let activeNodeId = null;
let pointerPos = null;
let isDragging = false;

// DOM Referansları
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const levelNumEl = document.getElementById('level-num');
const levelTitleEl = document.getElementById('level-title');
const previewSvgEl = document.getElementById('preview-svg');
const spoolsContainerEl = document.getElementById('spools-container');
const statusToastEl = document.getElementById('status-toast');
const winModalEl = document.getElementById('win-modal');
const winTitleEl = document.getElementById('win-title');

// Web Audio API ile Hafif Dikiş Sesi
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playStitchSound(type = 'stitch') {
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'stitch') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.07);
    } else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, audioCtx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.16);
    } else if (type === 'win') {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        o.connect(g);
        g.connect(audioCtx.destination);
        g.gain.setValueAtTime(0.1, audioCtx.currentTime + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + idx * 0.09 + 0.25);
        o.start(audioCtx.currentTime + idx * 0.09);
        o.stop(audioCtx.currentTime + idx * 0.09 + 0.26);
      });
    }
  } catch (e) {}
}

function triggerHaptic(pattern = 15) {
  if (navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

function showToast(msg, isError = false) {
  statusToastEl.textContent = msg;
  statusToastEl.classList.toggle('error', isError);
  if (isError) {
    clearTimeout(statusToastEl._timer);
    statusToastEl._timer = setTimeout(() => {
      statusToastEl.classList.remove('error');
      statusToastEl.textContent = 'Parmağını altın noktalardan sürükle';
    }, 1800);
  }
}

// Canvas Boyutlandırma (Retina / Yüksek DPI uyumlu)
function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  render();
}
window.addEventListener('resize', resizeCanvas);

// Seviye Yükleme
function loadLevel(idx) {
  currentLevelIdx = idx % LEVELS.length;
  const level = LEVELS[currentLevelIdx];
  stitchedEdges = [];
  activeNodeId = null;
  pointerPos = null;
  isDragging = false;

  // İplik sayılarını hesapla
  remainingThread = {};
  level.edges.forEach(e => {
    remainingThread[e.color] = (remainingThread[e.color] || 0) + 1;
  });

  const colors = Object.keys(remainingThread);
  selectedColor = colors[0];

  levelNumEl.textContent = `Bölüm ${currentLevelIdx + 1}`;
  levelTitleEl.textContent = level.title;
  winModalEl.classList.add('hidden');
  showToast('Parmağını altın noktalardan sürükle');

  renderPreviewSVG(level);
  renderSpools();
  resizeCanvas();
}

// Üst Ortadaki Küçük Önizleme SVG
function renderPreviewSVG(level) {
  previewSvgEl.innerHTML = '';
  level.edges.forEach(e => {
    const n1 = level.nodes[e.u];
    const n2 = level.nodes[e.v];
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', n1.x * 100);
    line.setAttribute('y1', n1.y * 100);
    line.setAttribute('x2', n2.x * 100);
    line.setAttribute('y2', n2.y * 100);
    line.setAttribute('stroke', THREAD_COLORS[e.color].hex);
    line.setAttribute('stroke-width', '5');
    line.setAttribute('stroke-linecap', 'round');
    previewSvgEl.appendChild(line);
  });
}

// Alt Makaraları Oluşturma
function renderSpools() {
  spoolsContainerEl.innerHTML = '';
  Object.keys(remainingThread).forEach(colorKey => {
    const count = remainingThread[colorKey];
    const colorInfo = THREAD_COLORS[colorKey];

    const item = document.createElement('div');
    item.className = 'spool-item' +
      (selectedColor === colorKey ? ' active' : '') +
      (count === 0 ? ' empty' : '');

    item.innerHTML = `
      <div class="spool-visual">
        <div class="spool-cap"></div>
        <div class="spool-thread" style="background-color: ${colorInfo.hex};"></div>
        <div class="spool-cap"></div>
      </div>
      <div class="spool-count">${count}</div>
    `;

    item.addEventListener('click', () => {
      selectedColor = colorKey;
      triggerHaptic(10);
      renderSpools();
      render();
    });

    spoolsContainerEl.appendChild(item);
  });
}

// Çizgi Kesişme Kontrolü (Düğüm Önleme Mekaniği)
function segmentsIntersect(a, b, c, d) {
  // Ortak uç noktaları paylaşıyorlarsa kesişme sayılmaz
  if ((a.x === c.x && a.y === c.y) || (a.x === d.x && a.y === d.y) ||
      (b.x === c.x && b.y === c.y) || (b.x === d.x && b.y === d.y)) {
    return false;
  }
  const ccw = (p1, p2, p3) => (p3.y - p1.y) * (p2.x - p1.x) > (p2.y - p1.y) * (p3.x - p1.x);
  return (ccw(a, c, d) !== ccw(b, c, d)) && (ccw(a, b, c) !== ccw(a, b, d));
}

function isSameEdge(e1, u, v) {
  return (e1.u === u && e1.v === v) || (e1.u === v && e1.v === u);
}

// Dikiş Atma Mantığı
function tryStitch(fromId, toId) {
  if (fromId === toId) return false;
  const level = LEVELS[currentLevelIdx];

  // Bu kenar şablonda var mı?
  const targetEdge = level.edges.find(e => isSameEdge(e, fromId, toId));
  if (!targetEdge) {
    playStitchSound('error');
    triggerHaptic([30, 40, 30]);
    showToast('Burada dikiş izi yok!', true);
    return false;
  }

  // Zaten dikilmiş mi?
  if (stitchedEdges.some(e => isSameEdge(e, fromId, toId))) {
    return false;
  }

  // Renk doğru mu?
  if (targetEdge.color !== selectedColor) {
    playStitchSound('error');
    triggerHaptic([30, 40, 30]);
    showToast(`Bu çizgi için ${THREAD_COLORS[targetEdge.color].name} seçmelisin!`, true);
    return false;
  }

  // İp kalmış mı?
  if (remainingThread[selectedColor] <= 0) {
    playStitchSound('error');
    showToast('Bu makarada ip bitti!', true);
    return false;
  }

  // Kesişme (düğüm) kontrolü
  const nA = level.nodes[fromId];
  const nB = level.nodes[toId];
  const hasCrossing = stitchedEdges.some(stitched => {
    const nC = level.nodes[stitched.u];
    const nD = level.nodes[stitched.v];
    return segmentsIntersect(nA, nB, nC, nD);
  });

  if (hasCrossing) {
    playStitchSound('error');
    triggerHaptic([40, 50, 40]);
    showToast('İpler çapraz geçemez, düğüm olur!', true);
    return false;
  }

  // Başarılı Dikiş
  stitchedEdges.push({ u: fromId, v: toId, color: selectedColor });
  remainingThread[selectedColor]--;
  playStitchSound('stitch');
  triggerHaptic(18);

  // Eğer seçili ip bittiyse otomatik sıradaki ipi seç
  if (remainingThread[selectedColor] === 0) {
    const nextColor = Object.keys(remainingThread).find(c => remainingThread[c] > 0);
    if (nextColor) selectedColor = nextColor;
  }

  renderSpools();
  checkWin();
  return true;
}

function checkWin() {
  const level = LEVELS[currentLevelIdx];
  if (stitchedEdges.length === level.edges.length) {
    playStitchSound('win');
    triggerHaptic([30, 50, 30, 50, 60]);
    winTitleEl.textContent = level.title;
    setTimeout(() => {
      winModalEl.classList.remove('hidden');
    }, 350);
  }
}

// Dokunmatik / Fare Etkileşimleri
function getCanvasCoords(evt) {
  const rect = canvas.getBoundingClientRect();
  const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
  const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
    w: rect.width,
    h: rect.height
  };
}

function findNearestNode(pos, threshold = 26) {
  const level = LEVELS[currentLevelIdx];
  let best = null;
  let minDist = threshold;
  level.nodes.forEach(node => {
    const nx = node.x * pos.w;
    const ny = node.y * pos.h;
    const dist = Math.hypot(pos.x - nx, pos.y - ny);
    if (dist < minDist) {
      minDist = dist;
      best = node;
    }
  });
  return best;
}

function onPointerDown(evt) {
  evt.preventDefault();
  const pos = getCanvasCoords(evt);
  const node = findNearestNode(pos, 30);
  if (node) {
    isDragging = true;
    activeNodeId = node.id;
    pointerPos = pos;
    triggerHaptic(8);
    render();
  }
}

function onPointerMove(evt) {
  if (!isDragging) return;
  evt.preventDefault();
  const pos = getCanvasCoords(evt);
  pointerPos = pos;

  const targetNode = findNearestNode(pos, 24);
  if (targetNode && targetNode.id !== activeNodeId) {
    const stitched = tryStitch(activeNodeId, targetNode.id);
    if (stitched) {
      activeNodeId = targetNode.id;
    }
  }
  render();
}

function onPointerUp() {
  isDragging = false;
  activeNodeId = null;
  pointerPos = null;
  render();
}

canvas.addEventListener('mousedown', onPointerDown);
window.addEventListener('mousemove', onPointerMove);
window.addEventListener('mouseup', onPointerUp);

canvas.addEventListener('touchstart', onPointerDown, { passive: false });
window.addEventListener('touchmove', onPointerMove, { passive: false });
window.addEventListener('touchend', onPointerUp);

// Geri Al (Sök) ve Sıfırla Butonları
document.getElementById('btn-undo').addEventListener('click', () => {
  if (stitchedEdges.length === 0) return;
  const last = stitchedEdges.pop();
  remainingThread[last.color]++;
  selectedColor = last.color;
  triggerHaptic(12);
  showToast('Son ilmek söküldü');
  renderSpools();
  render();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  triggerHaptic(15);
  loadLevel(currentLevelIdx);
});

document.getElementById('btn-next').addEventListener('click', () => {
  loadLevel(currentLevelIdx + 1);
});

// Örgü İpliği Dokusu Çizimi
function drawEmbroideredThread(x1, y1, x2, y2, colorKey) {
  const col = THREAD_COLORS[colorKey];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);

  ctx.save();
  // Gölge
  ctx.beginPath();
  ctx.moveTo(x1, y1 + 3);
  ctx.lineTo(x2, y2 + 3);
  ctx.strokeStyle = 'rgba(45, 31, 20, 0.25)';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Ana İplik Gövdesi
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = col.hex;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();

  // İğne Oyası İlmek Boğumları
  ctx.translate(x1, y1);
  ctx.rotate(angle);
  const step = 7;
  for (let d = 4; d < dist - 3; d += step) {
    ctx.beginPath();
    ctx.ellipse(d, 0, 3.5, 4.2, 0.35, 0, Math.PI * 2);
    ctx.fillStyle = col.light;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = col.dark;
    ctx.stroke();
  }
  ctx.restore();
}

// Ana Sahne Çizimi
function render() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);

  const level = LEVELS[currentLevelIdx];

  // 1. Teyel (Kesikli Hedef) Çizgileri
  level.edges.forEach(edge => {
    const isDone = stitchedEdges.some(s => isSameEdge(s, edge.u, edge.v));
    if (isDone) return;

    const n1 = level.nodes[edge.u];
    const n2 = level.nodes[edge.v];
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([6, 6]);
    ctx.moveTo(n1.x * w, n1.y * h);
    ctx.lineTo(n2.x * w, n2.y * h);
    ctx.strokeStyle = 'rgba(120, 92, 66, 0.45)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  });

  // 2. Örülmüş İplikler
  stitchedEdges.forEach(edge => {
    const n1 = level.nodes[edge.u];
    const n2 = level.nodes[edge.v];
    drawEmbroideredThread(n1.x * w, n1.y * h, n2.x * w, n2.y * h, edge.color);
  });

  // 3. Sürüklenen Aktif İplik ve İğne Ucu
  if (isDragging && activeNodeId !== null && pointerPos) {
    const startNode = level.nodes[activeNodeId];
    const sx = startNode.x * w;
    const sy = startNode.y * h;
    const col = THREAD_COLORS[selectedColor];

    // Gergin İplik
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(pointerPos.x, pointerPos.y);
    ctx.strokeStyle = col.hex;
    ctx.lineWidth = 4;
    ctx.setLineDash([4, 3]);
    ctx.stroke();

    // Metal Dikiş İğnesi İllüstrasyonu
    ctx.translate(pointerPos.x, pointerPos.y);
    ctx.rotate(-Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(42, -3);
    ctx.lineTo(44, 0);
    ctx.lineTo(42, 3);
    ctx.closePath();
    ctx.fillStyle = '#d1d5db';
    ctx.fill();
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // 4. Altın Düğüm Noktaları (Pimler)
  level.nodes.forEach(node => {
    const nx = node.x * w;
    const ny = node.y * h;
    const isActive = node.id === activeNodeId;

    ctx.save();
    if (isActive) {
      ctx.beginPath();
      ctx.arc(nx, ny, 14, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(217, 155, 38, 0.35)';
      ctx.fill();
    }

    const grad = ctx.createRadialGradient(nx - 2, ny - 2, 1, nx, ny, 7);
    grad.addColorStop(0, '#fff3b0');
    grad.addColorStop(0.5, '#d99b26');
    grad.addColorStop(1, '#785312');

    ctx.beginPath();
    ctx.arc(nx, ny, isActive ? 8 : 6.5, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#5c3d0c';
    ctx.stroke();
    ctx.restore();
  });
}

// Başlat
loadLevel(0);
