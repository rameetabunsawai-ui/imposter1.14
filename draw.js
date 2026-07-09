// draw.js — Drawing Mode logic

const DRAW_WORDS = [
  'ปากกา','ดินสอ','กรรไกร','ร่ม','นาฬิกา','แว่นตา','กุญแจ','โทรศัพท์','กล้อง','หูฟัง',
  'คอมพิวเตอร์','แล็ปท็อป','เมาส์','คีย์บอร์ด','จอมอนิเตอร์','โทรทัศน์','รีโมท','ลำโพง',
  'รถยนต์','รถบัส','รถไฟ','เครื่องบิน','เรือ','จักรยาน','มอเตอร์ไซค์','เฮลิคอปเตอร์','จรวด','โดรน',
  'บ้าน','ปราสาท','หอคอย','สะพาน','ประภาคาร','เต็นท์','กระท่อม',
  'ต้นไม้','ดอกไม้','ดวงอาทิตย์','ดวงจันทร์','ดาว','เมฆ','ภูเขา','เกาะ','น้ำตก',
  'แมว','สุนัข','ปลา','นก','กระต่าย','ช้าง','สิงโต','ยีราฟ','หมี','เพนกวิน',
  'ไดโนเสาร์','มังกร','ปลาฉลาม','ปลาวาฬ','กบ','เต่า',
  'เป็ด','ไก่','หมู','วัว','ม้า','แกะ','ลิง',
  'พิซซ่า','เค้ก','ไอศกรีม','โดนัท','เบอร์เกอร์','ขนมปัง','กาแฟ','ถ้วย','ชาม','ช้อน','ส้อม',
  'ลูกบอล','ไม้เทนนิส','กีตาร์','เปียโน','กลอง','ว่าว','ลูกโป่ง','เทียน','หนังสือ','สมุด',
  'ดาบ','โล่','มงกุฎ','ถุงเท้า','หมวก','รองเท้า','กระเป๋า','เนคไท',
];

const DRAW_SECONDS = 10; // เวลาวาดต่อคน

// ===== DRAW STATE =====
let drawMode = false;
let drawCanvas = null;
let drawCtx = null;
let isDrawing = false;
let drawSyncTimer = null;
let drawStrokePoints = [];
let allStrokes = [];
let strokeColor = '#1e3a5f';
let currentDrawGameData = null;
let drawGameDataListener = null;
let drawDataListener = null;
let drawTurnTimerInterval = null;
let hasAdvancedTurn = false; // prevent double advance

function getDrawRandom() { return DRAW_WORDS[Math.floor(Math.random() * DRAW_WORDS.length)]; }

// ===== CANVAS SETUP =====
function initDrawScreen() {
  drawCanvas = document.getElementById('drawCanvas');
  if(!drawCanvas) return;
  drawCtx = drawCanvas.getContext('2d');
  setCanvasSize();
  // Remove old listeners by cloning
  const newCanvas = drawCanvas.cloneNode(true);
  drawCanvas.parentNode.replaceChild(newCanvas, drawCanvas);
  drawCanvas = newCanvas;
  drawCtx = drawCanvas.getContext('2d');
  setupDrawEvents();
  redrawAllStrokes();
}

function setCanvasSize() {
  if(!drawCanvas) return;
  const wrap = drawCanvas.parentElement;
  const w = wrap.clientWidth || 500;
  const h = Math.min(Math.round(w * 0.55), 320);
  // Set actual pixel size (not CSS size)
  drawCanvas.width  = w;
  drawCanvas.height = h;
  drawCanvas.style.width  = w + 'px';
  drawCanvas.style.height = h + 'px';
}

// ===== COORDINATE HELPERS =====
// Must scale from CSS pixels → canvas pixels
function getPos(e) {
  const r    = drawCanvas.getBoundingClientRect();
  const scaleX = drawCanvas.width  / r.width;
  const scaleY = drawCanvas.height / r.height;
  return {
    x: (e.clientX - r.left) * scaleX,
    y: (e.clientY - r.top)  * scaleY
  };
}
function getTouchPos(e) {
  const r    = drawCanvas.getBoundingClientRect();
  const scaleX = drawCanvas.width  / r.width;
  const scaleY = drawCanvas.height / r.height;
  const t = e.touches[0] || e.changedTouches[0];
  return {
    x: (t.clientX - r.left) * scaleX,
    y: (t.clientY - r.top)  * scaleY
  };
}

// ===== DRAW EVENTS =====
function setupDrawEvents() {
  drawCanvas.addEventListener('mousedown',  e => { e.preventDefault(); startStroke(getPos(e)); });
  drawCanvas.addEventListener('mousemove',  e => { e.preventDefault(); continueStroke(getPos(e)); });
  drawCanvas.addEventListener('mouseup',    e => { e.preventDefault(); endStroke(); });
  drawCanvas.addEventListener('mouseleave', e => { if(isDrawing) endStroke(); });
  drawCanvas.addEventListener('touchstart', e => { e.preventDefault(); startStroke(getTouchPos(e)); },  { passive:false });
  drawCanvas.addEventListener('touchmove',  e => { e.preventDefault(); continueStroke(getTouchPos(e)); },{ passive:false });
  drawCanvas.addEventListener('touchend',   e => { e.preventDefault(); endStroke(); });
}

function canDrawNow() {
  const gd = currentDrawGameData;
  if(!gd) return false;
  const curId = gd.playerOrder[gd.currentTurnIndex];
  return curId === myId && gd.phase === 'draw_turn';
}

function startStroke(pos) {
  if(!canDrawNow()) return;
  isDrawing = true;
  drawStrokePoints = [pos];
  // Draw a dot immediately so single click shows
  drawCtx.beginPath();
  drawCtx.arc(pos.x, pos.y, 1.5, 0, Math.PI * 2);
  drawCtx.fillStyle = strokeColor;
  drawCtx.fill();
}

function continueStroke(pos) {
  if(!isDrawing || !canDrawNow()) return;
  drawStrokePoints.push(pos);
  const pts = drawStrokePoints;
  const n   = pts.length;
  // Redraw all + current stroke
  drawCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
  redrawAllStrokes();
  drawCtx.beginPath();
  drawCtx.strokeStyle = strokeColor;
  drawCtx.lineWidth   = 3;
  drawCtx.lineCap     = 'round';
  drawCtx.lineJoin    = 'round';
  drawCtx.moveTo(pts[0].x, pts[0].y);
  for(let i = 1; i < n - 1; i++) {
    const mx = (pts[i].x + pts[i+1].x) / 2;
    const my = (pts[i].y + pts[i+1].y) / 2;
    drawCtx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
  }
  if(n > 1) drawCtx.lineTo(pts[n-1].x, pts[n-1].y);
  drawCtx.stroke();
}

function endStroke() {
  if(!isDrawing) return;
  isDrawing = false;
  if(drawStrokePoints.length >= 1) {
    allStrokes.push({ pts: [...drawStrokePoints], color: strokeColor, w: 3 });
    syncStrokesToFirebase();
  }
  drawStrokePoints = [];
}

// ===== RENDER =====
function redrawAllStrokes() {
  if(!drawCtx || !drawCanvas) return;
  allStrokes.forEach(stroke => {
    const pts = stroke.pts;
    if(!pts || pts.length === 0) return;
    drawCtx.beginPath();
    drawCtx.strokeStyle = stroke.color || '#1e3a5f';
    drawCtx.lineWidth   = stroke.w || 3;
    drawCtx.lineCap     = 'round';
    drawCtx.lineJoin    = 'round';
    if(pts.length === 1) {
      // Single dot
      drawCtx.arc(pts[0].x, pts[0].y, 1.5, 0, Math.PI * 2);
      drawCtx.fillStyle = stroke.color || '#1e3a5f';
      drawCtx.fill();
      return;
    }
    drawCtx.moveTo(pts[0].x, pts[0].y);
    for(let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i+1].x) / 2;
      const my = (pts[i].y + pts[i+1].y) / 2;
      drawCtx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    drawCtx.lineTo(pts[pts.length-1].x, pts[pts.length-1].y);
    drawCtx.stroke();
  });
}

// ===== FIREBASE SYNC =====
function syncStrokesToFirebase() {
  if(drawSyncTimer) clearTimeout(drawSyncTimer);
  drawSyncTimer = setTimeout(async () => {
    drawSyncTimer = null;
    const compact = allStrokes.map(s => ({
      c: s.color, w: s.w,
      p: s.pts.map(pt => [Math.round(pt.x), Math.round(pt.y)])
    }));
    const json = JSON.stringify(compact);
    if(json.length > 900000) return;
    await dbUpdate('rooms/'+roomCode+'/drawData', { strokes: json });
  }, 150);
}

function loadStrokesFromFirebase(json, canvasW, canvasH) {
  if(!json) { allStrokes = []; redrawAllStrokes(); return; }
  try {
    const compact = JSON.parse(json);
    allStrokes = compact.map(s => ({ color: s.c, w: s.w, pts: s.p.map(([x,y]) => ({ x, y })) }));
    redrawAllStrokes();
  } catch(e) { console.error('stroke parse error', e); }
}

// ===== GAME FLOW =====
function startDrawMode(gd) {
  drawMode = true;
  currentDrawGameData = gd;
  allStrokes = [];
  showScreen('drawScreen');
  showRoleBadge();
  // Init canvas after screen is visible
  setTimeout(() => {
    initDrawScreen();
    setupDrawDataListener();
    setupDrawGameListener();
    updateDrawTurnUI(gd);
  }, 100);
}

function setupDrawDataListener() {
  if(drawDataListener) dbOff(drawDataListener);
  drawDataListener = dbOn('rooms/'+roomCode+'/drawData', snap => {
    if(!snap.exists()) return;
    const data = snap.val();
    if(data.strokes !== undefined) loadStrokesFromFirebase(data.strokes);
  });
  pendingListeners.push(drawDataListener);
}

function setupDrawGameListener() {
  if(drawGameDataListener) dbOff(drawGameDataListener);
  drawGameDataListener = dbOn('rooms/'+roomCode+'/gameData', snap => {
    if(!snap.exists()) return;
    const gd = snap.val();
    currentDrawGameData = gd;
    if(gd.phase === 'draw_turn') {
      clearDrawTimers();
      updateDrawTurnUI(gd);
    } else if(gd.phase === 'vote') {
      clearDrawTimers();
      dbOff(drawGameDataListener);
      startVotePhase(gd);
    } else if(gd.phase === 'result') {
      clearDrawTimers();
      dbOff(drawGameDataListener);
      showResult(gd);
    }
  });
  pendingListeners.push(drawGameDataListener);
}

function clearDrawTimers() {
  clearInterval(drawTurnTimerInterval);
  drawTurnTimerInterval = null;
}

function updateDrawTurnUI(gd) {
  currentDrawGameData = gd;
  hasAdvancedTurn = false;
  const idx   = gd.currentTurnIndex;
  const order = gd.playerOrder;
  const roles = gd.roles;
  const curId = order[idx];
  const D     = id => document.getElementById(id);

  D('drawRoundDisplay').textContent       = gd.currentRound;
  D('drawTotalRoundsDisplay').textContent = gd.totalRounds;
  D('drawCurrentPlayer').textContent      = roles[curId].name;
  D('drawTurnBadge').textContent          = roles[curId].order;

  // Order chips
  const orderList = D('drawPlayerOrderList');
  orderList.innerHTML = '';
  order.forEach((pid, i) => {
    const chip = document.createElement('div');
    chip.className = 'order-chip' + (i===idx?' active':'');
    chip.innerHTML = `<span class="num">${roles[pid].order}</span>${roles[pid].name}`;
    orderList.appendChild(chip);
  });

  const isMyTurn = curId === myId;
  D('drawMyTurnBanner').style.display  = isMyTurn ? 'block' : 'none';
  D('drawWaitingBanner').style.display = isMyTurn ? 'none'  : 'block';
  D('drawWaitingForName').textContent  = roles[curId].name;
  if(drawCanvas) {
    drawCanvas.style.cursor  = isMyTurn ? 'crosshair' : 'not-allowed';
    drawCanvas.style.opacity = '1';
  }

  // Timer
  clearDrawTimers();
  let secs = DRAW_SECONDS;
  D('drawTimerDisplay').textContent = `✏️ ${secs}`;
  D('drawTimerBar').style.width = '100%';
  D('drawTimerBar').classList.remove('urgent');

  drawTurnTimerInterval = setInterval(async () => {
    secs--;
    D('drawTimerDisplay').textContent = `✏️ ${secs}`;
    D('drawTimerBar').style.width = (secs/DRAW_SECONDS*100)+'%';
    if(secs <= 3) D('drawTimerBar').classList.add('urgent');
    if(secs <= 0) {
      clearDrawTimers();
      // Only the current player triggers advance
      if(isMyTurn && !hasAdvancedTurn) {
        hasAdvancedTurn = true;
        if(isDrawing) endStroke(); // commit current stroke
        await advanceDrawTurn();
      }
    }
  }, 1000);
}

async function advanceDrawTurn() {
  const snap = await dbGet('rooms/'+roomCode+'/gameData');
  const gd   = snap.val();
  // Guard: only advance if still in draw_turn
  if(gd.phase !== 'draw_turn') return;
  let idx   = gd.currentTurnIndex;
  let round = gd.currentRound;
  idx++;
  const isEndOfRound = idx >= gd.playerOrder.length;
  if(isEndOfRound) { idx = 0; round++; }
  if(round > gd.totalRounds) {
    await dbUpdate('rooms/'+roomCode+'/gameData', { phase:'vote' });
  } else {
    await dbUpdate('rooms/'+roomCode+'/gameData', { currentTurnIndex:idx, currentRound:round, phase:'draw_turn' });
  }
}

// ===== START DRAW GAME =====
window.startDrawGame = async function() {
  const snap    = await dbGet('rooms/'+roomCode);
  const data    = snap.val();
  const players = Object.values(data.players||{});
  if(players.length < 3) { showToast('ต้องมีอย่างน้อย 3 คน!'); return; }

  const word     = getDrawRandom();
  const shuffled = shuffle(players);
  const impIdx   = Math.floor(Math.random() * shuffled.length);
  const roles    = {};
  shuffled.forEach((p,i) => {
    roles[p.id] = { name:p.name, id:p.id, role:i===impIdx?'imposter':'word', order:i+1 };
  });

  await dbRemove('rooms/'+roomCode+'/drawData');
  await dbUpdate('rooms/'+roomCode, {
    status: 'draw_role_reveal',
    gameData: {
      word, roles,
      playerOrder: shuffled.map(p=>p.id),
      currentTurnIndex:0, currentRound:1,
      totalRounds: data.totalRounds||4,
      phase:'draw_role_reveal',
      confirmedRoles:{}, votes:{},
      gameMode:'draw'
    }
  });
};
