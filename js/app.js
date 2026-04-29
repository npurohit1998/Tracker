// ===== RPSC 2026 TRACKER — APP.JS =====

const STORAGE_KEY = 'rpsc2026_v3';

// ===== STATE =====
let state = {
  topics: {},       // { topicId: true/false }
  todos: [],        // [{ id, text, priority, done, ts }]
  mocks: [],        // [{ id, p1, p2, ts }]
  todayP1: null,    // topic id chosen for today P1
  todayP2: null,    // topic id chosen for today P2
  todayDate: '',    // 'YYYY-MM-DD'
  todayP1Done: false,
  todayP2Done: false,
};

// ===== LOAD / SAVE =====
function loadState() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) {
      const parsed = JSON.parse(s);
      state = { ...state, ...parsed };
    }
  } catch(e) {}
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ===== HELPERS =====
function todayStr() {
  return new Date().toISOString().split('T')[0];
}
function formatDate(d) {
  const days = ['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'];
  const months = ['जनवरी','फरवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितम्बर','अक्टूबर','नवम्बर','दिसम्बर'];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}
function showToast(msg, dur=2000) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), dur);
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

// ===== COUNTDOWN =====
function updateCountdown() {
  const exam = new Date(EXAM_DATE);
  const now = new Date();
  now.setHours(0,0,0,0);
  const diff = Math.ceil((exam - now) / 86400000);
  document.getElementById('days-left').textContent = diff;
}

// ===== PROGRESS BARS =====
function calcProgress(subjects) {
  let total = 0, done = 0;
  subjects.forEach(subj => {
    subj.topics.forEach(t => {
      total++;
      if (state.topics[t.id] !== undefined ? state.topics[t.id] : t.done) done++;
    });
  });
  return total ? Math.round(done * 100 / total) : 0;
}
function updateProgressBars() {
  const p1 = calcProgress(PAPER1_SUBJECTS);
  const p2 = calcProgress(PAPER2_SUBJECTS);
  document.getElementById('p1-bar').style.width = p1 + '%';
  document.getElementById('p2-bar').style.width = p2 + '%';
  document.getElementById('p1-pct').textContent = p1 + '%';
  document.getElementById('p2-pct').textContent = p2 + '%';
}

// ===== GET TOPIC DONE STATE =====
function isTopicDone(topic) {
  if (state.topics[topic.id] !== undefined) return state.topics[topic.id];
  return topic.done;
}
function setTopicDone(topicId, val) {
  state.topics[topicId] = val;
  saveState();
}

// ===== GET SUGGESTED TOPICS FOR TODAY =====
function getSuggestedTopics(paper) {
  const today = todayStr();
  const subjects = paper === 1 ? PAPER1_SUBJECTS : PAPER2_SUBJECTS;
  const dateKey = today;

  // First check if TODAY_PLAN_DATA has entry
  if (TODAY_PLAN_DATA[dateKey]) {
    const planned = TODAY_PLAN_DATA[dateKey][paper === 1 ? 'p1' : 'p2'];
    // Find matching undone topics
    for (const subj of subjects) {
      if (subj.priority === 'done') continue;
      for (const t of subj.topics) {
        if (!isTopicDone(t)) return t.id;
      }
    }
  }

  // Smart suggestion: first undone high-priority topic
  const order = ['high', 'medium', 'low', 'done'];
  for (const pri of order) {
    for (const subj of subjects) {
      if (subj.priority !== pri) continue;
      for (const t of subj.topics) {
        if (!isTopicDone(t)) return t.id;
      }
    }
  }
  return null;
}

function getTopicById(id, paper) {
  const subjects = paper === 1 ? PAPER1_SUBJECTS : PAPER2_SUBJECTS;
  for (const subj of subjects) {
    for (const t of subj.topics) {
      if (t.id === id) return { topic: t, subject: subj };
    }
  }
  return null;
}
function getTopicDescription(topicId, paper) {
  const r = getTopicById(topicId, paper);
  if (!r) return '—';
  return `${r.subject.subject} → ${r.topic.name}`;
}
function getTodayPlannedText(paper) {
  const today = todayStr();
  if (TODAY_PLAN_DATA[today]) {
    return TODAY_PLAN_DATA[today][paper === 1 ? 'p1' : 'p2'];
  }
  return null;
}

// ===== TODAY TAB =====
function renderToday() {
  const today = todayStr();
  document.getElementById('today-date').textContent = formatDate(new Date());

  // Reset today selections if date changed
  if (state.todayDate !== today) {
    state.todayDate = today;
    state.todayP1 = getSuggestedTopics(1);
    state.todayP2 = getSuggestedTopics(2);
    state.todayP1Done = false;
    state.todayP2Done = false;
    saveState();
  } else {
    if (!state.todayP1) state.todayP1 = getSuggestedTopics(1);
    if (!state.todayP2) state.todayP2 = getSuggestedTopics(2);
  }

  const container = document.getElementById('today-plan');
  container.innerHTML = '';

  // Plan text from data
  const plannedText = getTodayPlannedText(1);
  const plannedTextP2 = getTodayPlannedText(2);

  // P1 card - अगर पूरा हो गया है तो Success Message दिखाएं
  if (state.todayP1Done) {
    const doneCard = document.createElement('div');
    doneCard.className = 'today-card';
    doneCard.style.textAlign = 'center';
    doneCard.innerHTML = `<h3 style="color:var(--green); margin:10px 0;">🎉 Paper-1 का आज का काम पूरा!</h3>`;
    container.appendChild(doneCard);
  } else {
    container.appendChild(buildTodayCard(1, state.todayP1, plannedText, false));
  }

  // P2 card - अगर पूरा हो गया है तो Success Message दिखाएं
  if (state.todayP2Done) {
    const doneCard = document.createElement('div');
    doneCard.className = 'today-card p2';
    doneCard.style.textAlign = 'center';
    doneCard.innerHTML = `<h3 style="color:var(--green); margin:10px 0;">🎉 Paper-2 का आज का काम पूरा!</h3>`;
    container.appendChild(doneCard);
  } else {
    container.appendChild(buildTodayCard(2, state.todayP2, plannedTextP2, false));
  }

  // Routine
  const rg = document.getElementById('routine-grid');
  rg.innerHTML = '';
  DAILY_ROUTINE.forEach(r => {
    const div = document.createElement('div');
    div.className = 'routine-item';
    div.innerHTML = `
      <span class="routine-icon">${r.icon}</span>
      <span class="routine-time">${r.time}</span>
      <span class="routine-task">${r.task}</span>
    `;
    rg.appendChild(div);
  });
}

function buildTodayCard(paper, topicId, plannedText, isDone) {
  const card = document.createElement('div');
  card.className = 'today-card' + (paper === 2 ? ' p2' : '');

  const label = paper === 1 ? 'Paper-1 — आज का Topic' : 'Paper-2 — आज का Topic';
  const topicDesc = topicId ? getTopicDescription(topicId, paper) : 'सभी topics पूरे! 🎉';

  // लॉजिक: चेक करें कि क्या यूज़र ने टॉपिक को खुद बदला है
  const suggestedId = getSuggestedTopics(paper);
  const isManual = topicId !== suggestedId;

  // अगर खुद बदला है, तो बदला हुआ नाम दिखाएं। वरना प्लान किया हुआ टेक्स्ट दिखाएं।
  const planned = isManual ? topicDesc : (plannedText || topicDesc);

  card.innerHTML = `
    <div class="today-card-label">${label}</div>
    <div class="today-card-topic">${planned}</div>
    ${topicId && !isManual && plannedText ? `
    <div style="font-size:11px; color:var(--text3); margin-bottom:10px;">
      📌 Suggested: <em>${topicDesc}</em>
    </div>` : ''}
    <div class="today-card-actions">
      <button class="btn-done" id="done-btn-${paper}">✔ Mark Done</button>
      <button class="btn-change" id="change-btn-${paper}">✏ Topic बदलें</button>
    </div>
  `;

  // Done बटन क्लिक होने पर
  card.querySelector(`#done-btn-${paper}`).addEventListener('click', () => {
    if (paper === 1) {
      state.todayP1Done = true;
      if (topicId) setTopicDone(topicId, true);
    } else {
      state.todayP2Done = true;
      if (topicId) setTopicDone(topicId, true);
    }
    saveState();
    
    // बाकी टैब्स में भी काउंट्स अपडेट करें
    updateProgressBars();
    if (paper === 1) renderPaperTab(PAPER1_SUBJECTS, 'paper1-list', 'p1-done-count');
    if (paper === 2) renderPaperTab(PAPER2_SUBJECTS, 'paper2-list', 'p2-done-count');

    // UI रिफ्रेश करें (कार्ड हट जाएगा)
    renderToday();
    showToast('🎉 Topic complete!');
  });

  card.querySelector(`#change-btn-${paper}`).addEventListener('click', () => {
    openTopicModal(paper);
  });

  return card;
}
// ===== TOPIC SELECTOR MODAL =====
let modalFor = 1;
function openTopicModal(paper) {
  modalFor = paper;
  const subjects = paper === 1 ? PAPER1_SUBJECTS : PAPER2_SUBJECTS;
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body');
  body.innerHTML = `<div class="modal-title">Paper-${paper} — Topic चुनें</div>`;

  subjects.forEach(subj => {
    const grp = document.createElement('div');
    grp.className = 'modal-subject-group';
    grp.innerHTML = `<div class="modal-subject-label">${subj.subject}</div>`;

    subj.topics.forEach(t => {
      const done = isTopicDone(t);
      const btn = document.createElement('button');
      btn.className = 'modal-topic-btn' + (done ? ' is-done' : '');
      btn.innerHTML = `<span class="done-dot"></span>${t.name} <span style="font-size:10px; color:var(--text3); margin-left:auto;">${t.day || ''}</span>`;
      btn.addEventListener('click', () => {
        if (paper === 1) { state.todayP1 = t.id; state.todayP1Done = false; }
        else { state.todayP2 = t.id; state.todayP2Done = false; }
        saveState();
        closeModal();
        renderToday();
        showToast(`✅ Topic set: ${t.name}`);
      });
      grp.appendChild(btn);
    });
    body.appendChild(grp);
  });

  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close-btn';
  closeBtn.textContent = '✕ बंद करें';
  closeBtn.addEventListener('click', closeModal);
  body.appendChild(closeBtn);

  overlay.classList.remove('hidden');
}
function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

// ===== PAPER-1 & PAPER-2 TABS =====
function renderPaperTab(subjects, listId, countId) {
  const list = document.getElementById(listId);
  list.innerHTML = '';
  let totalDone = 0, totalAll = 0;

  subjects.forEach(subj => {
    let subjDone = 0;
    subj.topics.forEach(t => { if (isTopicDone(t)) subjDone++; });
    totalDone += subjDone;
    totalAll += subj.topics.length;

    const card = document.createElement('div');
    card.className = 'subject-card';

    const priTag = subj.priority === 'high' ? '<span class="badge-high">HIGH</span>'
      : subj.priority === 'medium' ? '<span class="badge-medium">MEDIUM</span>'
      : '<span class="badge-done-tag">✓ Done</span>';

    card.innerHTML = `
      <div class="subject-header">
        <span class="subject-dot" style="background:${subj.color}"></span>
        <span class="subject-name">${subj.subject}</span>
        <div class="subject-meta">
          <span class="subject-avgq">~${subj.avgQ}Q</span>
          <span class="subject-prog">${subjDone}/${subj.topics.length}</span>
          ${priTag}
          <span class="chevron">▼</span>
        </div>
      </div>
      <div class="topic-items"></div>
    `;

    const header = card.querySelector('.subject-header');
    const items = card.querySelector('.topic-items');

    subj.topics.forEach(t => {
      const done = isTopicDone(t);
      const row = document.createElement('div');
      row.className = 'topic-row' + (done ? ' done' : '');
      row.innerHTML = `
        <div class="topic-check"></div>
        <div class="topic-info">
          <div class="topic-name">${t.name}</div>
          ${t.day && t.day !== '-' ? `<div class="topic-day">📅 ${t.day}</div>` : ''}
        </div>
        <span class="priority-dot" style="background:${subj.color}"></span>
      `;
      row.addEventListener('click', () => {
        const newVal = !isTopicDone(t);
        setTopicDone(t.id, newVal);
        row.classList.toggle('done', newVal);
        row.querySelector('.topic-check');
        updateProgressBars();
        // Recount
        let sd = 0;
        subj.topics.forEach(tt => { if (isTopicDone(tt)) sd++; });
        card.querySelector('.subject-prog').textContent = `${sd}/${subj.topics.length}`;
        renderPaperTab(subjects, listId, countId);
        showToast(newVal ? '✅ Marked done!' : '↩ Unmarked');
      });
      items.appendChild(row);
    });

    header.addEventListener('click', () => {
      card.classList.toggle('expanded');
    });

    list.appendChild(card);
  });

  document.getElementById(countId).textContent = `${totalDone}/${totalAll} टॉपिक`;
}

// ===== TODO TAB =====
function renderTodos() {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  if (!state.todos.length) {
    list.innerHTML = `<div class="empty-state"><div class="emoji">📝</div><p>कोई task नहीं है। ऊपर जोड़ें!</p></div>`;
    return;
  }
  const colorMap = { high: '#f87171', med: '#fbbf24', low: '#4ade80' };
  // Sort: undone first, then by priority
  const priOrder = { high: 0, med: 1, low: 2 };
  const sorted = [...state.todos].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return (priOrder[a.priority] || 1) - (priOrder[b.priority] || 1);
  });
  sorted.forEach(todo => {
    const item = document.createElement('div');
    item.className = 'todo-item' + (todo.done ? ' done-todo' : '');
    item.innerHTML = `
      <div class="todo-cb">${todo.done ? '✓' : ''}</div>
      <span class="todo-text">${todo.text}</span>
      <span class="todo-priority-dot" style="background:${colorMap[todo.priority] || '#888'}"></span>
      <button class="todo-del" title="Delete">✕</button>
    `;
    item.querySelector('.todo-cb').addEventListener('click', () => {
      const idx = state.todos.findIndex(t => t.id === todo.id);
      if (idx !== -1) state.todos[idx].done = !state.todos[idx].done;
      saveState();
      renderTodos();
    });
    item.querySelector('.todo-del').addEventListener('click', () => {
      state.todos = state.todos.filter(t => t.id !== todo.id);
      saveState();
      renderTodos();
      showToast('🗑 Task हटाया');
    });
    list.appendChild(item);
  });
}
function addTodo() {
  const input = document.getElementById('todo-input');
  const priority = document.getElementById('todo-priority').value;
  const text = input.value.trim();
  if (!text) return;
  state.todos.unshift({ id: uid(), text, priority, done: false, ts: Date.now() });
  saveState();
  renderTodos();
  input.value = '';
  showToast('✅ Task जोड़ा!');
}

// ===== STATS TAB =====
function renderStats() {
  // Stats cards
  const p1pct = calcProgress(PAPER1_SUBJECTS);
  const p2pct = calcProgress(PAPER2_SUBJECTS);
  const mocks = state.mocks || [];
  const lastMock = mocks.length ? mocks[mocks.length - 1] : null;
  const avgP1 = mocks.length ? Math.round(mocks.reduce((s,m) => s + parseFloat(m.p1||0), 0) / mocks.length * 10) / 10 : 0;
  const avgP2 = mocks.length ? Math.round(mocks.reduce((s,m) => s + parseFloat(m.p2||0), 0) / mocks.length * 10) / 10 : 0;

  // Exam date countdown
  const exam = new Date(EXAM_DATE);
  const now = new Date(); now.setHours(0,0,0,0);
  const daysLeft = Math.ceil((exam - now) / 86400000);
  const syllabusDeadline = new Date(SYLLABUS_COMPLETE_DATE);
  const daysToSyllabus = Math.max(0, Math.ceil((syllabusDeadline - now) / 86400000));

  const grid = document.getElementById('stats-grid');
  grid.innerHTML = `
    <div class="stat-card">
      <div class="stat-val" style="color:var(--accent)">${p1pct}%</div>
      <div class="stat-label">Paper-1 Complete</div>
    </div>
    <div class="stat-card">
      <div class="stat-val" style="color:var(--green)">${p2pct}%</div>
      <div class="stat-label">Paper-2 Complete</div>
    </div>
    <div class="stat-card">
      <div class="stat-val" style="color:var(--accent2)">${daysLeft}</div>
      <div class="stat-label">परीक्षा तक दिन</div>
      <div class="stat-sub">31 मई 2026</div>
    </div>
    <div class="stat-card">
      <div class="stat-val" style="color:var(--purple)">${daysToSyllabus}</div>
      <div class="stat-label">Syllabus Deadline</div>
      <div class="stat-sub">15 मई तक</div>
    </div>
    <div class="stat-card">
      <div class="stat-val" style="color:var(--accent)">${avgP1 || '—'}</div>
      <div class="stat-label">Avg Mock Paper-1</div>
      <div class="stat-sub">लक्ष्य: 65+</div>
    </div>
    <div class="stat-card">
      <div class="stat-val" style="color:var(--green)">${avgP2 || '—'}</div>
      <div class="stat-label">Avg Mock Paper-2</div>
      <div class="stat-sub">लक्ष्य: 200+</div>
    </div>
    ${mocks.length ? `
    <div class="stat-card" style="grid-column:1/-1;">
      <div class="stat-val" style="color:${(parseFloat(lastMock.p1)+parseFloat(lastMock.p2)) >= 300 ? 'var(--green)' : 'var(--accent2)'}">
        ${parseFloat(lastMock.p1||0) + parseFloat(lastMock.p2||0)}
      </div>
      <div class="stat-label">Last Mock Combined</div>
      <div class="stat-sub">P1: ${lastMock.p1} | P2: ${lastMock.p2} | Target: 310+</div>
    </div>` : ''}
  `;

  // Mock list
  const mockList = document.getElementById('mock-list');
  mockList.innerHTML = '';
  if (!mocks.length) {
    mockList.innerHTML = `<div class="empty-state"><div class="emoji">📊</div><p>अभी तक कोई mock add नहीं किया</p></div>`;
    return;
  }
  [...mocks].reverse().forEach((m, i) => {
    const total = parseFloat(m.p1||0) + parseFloat(m.p2||0);
    const p1Pass = parseFloat(m.p1||0) >= 60;
    const item = document.createElement('div');
    item.className = 'mock-item';
    item.innerHTML = `
      <span class="mock-num">Mock ${mocks.length - i}</span>
      <div class="mock-scores">
        <div class="mock-total">${total.toFixed(2)}</div>
        <div class="mock-breakdown">P1: ${m.p1} / 150 &nbsp;|&nbsp; P2: ${m.p2} / 300</div>
      </div>
      <span class="mock-status ${p1Pass ? 'mock-pass' : 'mock-fail'}">${p1Pass ? '✓ P1 Pass' : '✗ P1 Fail'}</span>
      <button class="mock-del" data-id="${m.id}">✕</button>
    `;
    item.querySelector('.mock-del').addEventListener('click', () => {
      state.mocks = state.mocks.filter(x => x.id !== m.id);
      saveState();
      renderStats();
    });
    mockList.appendChild(item);
  });
}
function addMock() {
  const p1 = parseFloat(document.getElementById('mock-p1').value);
  const p2 = parseFloat(document.getElementById('mock-p2').value);
  if (isNaN(p1) || isNaN(p2)) { showToast('⚠ दोनों marks डालें'); return; }
  if (p1 < 0 || p1 > 150 || p2 < 0 || p2 > 300) { showToast('⚠ Invalid marks'); return; }
  state.mocks.push({ id: uid(), p1, p2, ts: Date.now() });
  saveState();
  renderStats();
  document.getElementById('mock-p1').value = '';
  document.getElementById('mock-p2').value = '';
  const p1Pass = p1 >= 60;
  showToast(p1Pass ? `✅ Mock added! Combined: ${(p1+p2).toFixed(2)}` : `⚠ P1 में 40% नहीं! (${p1}/150)`);
}

// ===== TAB SWITCHING =====
function switchTab(name) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('.tab-content').forEach(s => s.classList.toggle('active', s.id === 'tab-' + name));
  if (name === 'paper1') renderPaperTab(PAPER1_SUBJECTS, 'paper1-list', 'p1-done-count');
  if (name === 'paper2') renderPaperTab(PAPER2_SUBJECTS, 'paper2-list', 'p2-done-count');
  if (name === 'todos') renderTodos();
  if (name === 'stats') renderStats();
  if (name === 'today') renderToday();
}

// ===== PWA INSTALL =====
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('install-banner').classList.remove('hidden');
});
document.getElementById('install-btn').addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    document.getElementById('install-banner').classList.add('hidden');
  }
});
document.getElementById('dismiss-btn').addEventListener('click', () => {
  document.getElementById('install-banner').classList.add('hidden');
});

// ===== REGISTER SERVICE WORKER =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// ===== BUILD MODAL HTML =====
function buildModal() {
  const overlay = document.createElement('div');
  overlay.id = 'modal-overlay';
  overlay.className = 'modal-overlay hidden';
  overlay.innerHTML = `<div class="modal-box"><div id="modal-body"></div></div>`;
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
}

// ===== INIT =====
function init() {
  loadState();
  buildModal();
  updateCountdown();
  updateProgressBars();
  renderToday();

  // Also load initial paper counts without expanding
  let p1done=0, p1total=0, p2done=0, p2total=0;
  PAPER1_SUBJECTS.forEach(s => s.topics.forEach(t => { p1total++; if(isTopicDone(t)) p1done++; }));
  PAPER2_SUBJECTS.forEach(s => s.topics.forEach(t => { p2total++; if(isTopicDone(t)) p2done++; }));
  document.getElementById('p1-done-count').textContent = `${p1done}/${p1total} टॉपिक`;
  document.getElementById('p2-done-count').textContent = `${p2done}/${p2total} टॉपिक`;

  // Nav tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Todo add
  document.getElementById('todo-add-btn').addEventListener('click', addTodo);
  document.getElementById('todo-input').addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });

  // Mock add
  document.getElementById('mock-add-btn').addEventListener('click', addMock);

  // Refresh countdown every minute
  setInterval(updateCountdown, 60000);
}

document.addEventListener('DOMContentLoaded', init);
