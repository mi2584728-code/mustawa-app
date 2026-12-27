/* منصة «مستوى» — منطق الواجهة. لا سيرفر: كل الحالة في localStorage. */
(function () {
  'use strict';

  const D = window.QD;
  const SKILLS = D.SKILLS;
  const QUESTIONS = D.QUESTIONS;
  const PASSAGES = D.PASSAGES;
  const TABLES = D.TABLES;
  const SECTIONS = D.SECTIONS;
  const SKILL_NAMES = Object.keys(SKILLS);
  const STORE = 'mustawa_state_v1';
  const SESS = 'mustawa_session_v1';
  const LETTERS = ['أ', 'ب', 'ج', 'د'];
  const SHORT = {
    'التناظر اللفظي': 'التناظر', 'إكمال الجمل': 'إكمال الجمل', 'الخطأ السياقي': 'الخطأ السياقي',
    'استيعاب المقروء': 'الاستيعاب', 'الحساب': 'الحساب', 'الجبر': 'الجبر', 'الهندسة': 'الهندسة', 'تحليل البيانات': 'تحليل البيانات'
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const pct = (c, t) => (t ? Math.round((c / t) * 100) : 0);

  /* ================= الحالة والتخزين ================= */
  const SKILL_ORDER = SKILL_NAMES;

  function cohortSeed() {
    const rows = [
      ['نورة القحطاني', 88, 6, [92, 88, 85, 90, 90, 84, 86, 88]],
      ['عبدالله الحربي', 84, 5, [86, 80, 78, 84, 90, 82, 88, 80]],
      ['فيصل العتيبي', 79, 4, [80, 76, 70, 82, 84, 78, 80, 72]],
      ['سارة الدوسري', 75, 3, [78, 74, 72, 80, 76, 70, 74, 72]],
      ['محمد الشهري', 71, 4, [72, 70, 64, 76, 74, 68, 72, 66]],
      ['ريم الغامدي', 68, 3, [70, 66, 60, 74, 68, 64, 70, 62]],
      ['خالد المطيري', 63, 2, [64, 60, 56, 68, 66, 58, 62, 56]],
      ['لمى الزهراني', 59, 2, [60, 56, 50, 64, 60, 54, 58, 52]],
      ['يوسف السبيعي', 54, 2, [56, 50, 44, 58, 54, 48, 52, 46]]
    ];
    return rows.map((r) => {
      const per = {};
      SKILL_ORDER.forEach((s, i) => { per[s] = r[3][i]; });
      return { name: r[0], readiness: r[1], attempts: r[2], per: per, seed: true };
    });
  }

  function seedSessions() {
    const now = Date.now();
    return [
      { id: 'sess-live-1', title: 'مراجعة التناظر اللفظي — مجموعة أ', skill: 'التناظر اللفظي', start: now - 2 * 60000, minutes: 90, teacher: 'أ. عبدالرحمن الزهراني', room: null, startedAt: null, endedAt: null },
      { id: 'sess-next-1', title: 'ورشة الهندسة: المساحات والزوايا', skill: 'الهندسة', start: now + 21 * 3600000, minutes: 75, teacher: 'أ. عبدالرحمن الزهراني', room: null, startedAt: null, endedAt: null }
    ];
  }

  function freshState() {
    return {
      version: 2,
      student: '',
      entered: false,
      session: null,
      role: 'student',
      attempts: [],
      drills: [],
      custom: [],
      sessions: seedSessions(),
      mistakes: {},
      streak: { day: '', count: 0 },
      points: 0,
      examDate: '',
      activity: [],
      chat: {},
      cohort: cohortSeed()
    };
  }

  let state = null;

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (raw && raw.version === 2) {
        state = raw;
        if (!Array.isArray(state.sessions) || !state.sessions.length) state.sessions = seedSessions();
        if (!Array.isArray(state.cohort) || !state.cohort.length) state.cohort = cohortSeed();
        if (!state.mistakes) state.mistakes = {};
        if (!state.streak) state.streak = { day: '', count: 0 };
        if (typeof state.points !== 'number') state.points = 0;
        if (!Array.isArray(state.activity)) state.activity = [];
        if (typeof state.examDate !== 'string') state.examDate = '';
        restoreSession();
        return;
      }
    } catch (e) { /* تجاهل التخزين التالف */ }
    state = freshState();
    restoreSession();
    persist();
  }

  /* الجلسة تُقرأ من جلسة المتصفح فقط، وتُشتق منها هوية الحساب ودوره.
     لا دور من حالة محفوظة، ولا دور افتراضي، ولا دور من الرابط. */
  function restoreSession() {
    let s = null;
    try { s = JSON.parse(sessionStorage.getItem(SESS) || 'null'); } catch (e) { s = null; }
    const acc = s && s.email ? ACCOUNTS[String(s.email).toLowerCase()] : null;
    if (!s || !acc) {
      state.session = null;
      state.role = 'student';
      state.student = '';
      state.entered = false;
      return;
    }
    state.session = { email: String(s.email).toLowerCase(), role: acc.role, name: acc.name, at: s.at || Date.now() };
    state.role = acc.role;
    state.student = acc.name;
    state.entered = true;
  }

  function persist() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* وضع التصفح الخاص */ }
  }

  /* توزيع الإجابة الصحيحة على الخيارات: البنك كُتب وكل إجاباته في الخيار الأول،
     فنعيد ترتيب خيارات كل سؤال بشكل ثابت بحسب معرّفه حتى تتوزع أ/ب/ج/د. */
  const OPT_PATTERN = [1, 3, 0, 2, 2, 0, 3, 1];
  function rotateOpts(q, i) {
    const k = OPT_PATTERN[(i || 0) % OPT_PATTERN.length];
    if (!k) return q;
    const opts = q.opts.slice(k).concat(q.opts.slice(0, k));
    return Object.assign({}, q, { opts: opts, a: (q.a - k + 4) % 4 });
  }

  let BANK_CACHE = null;
  let BANK_KEY = '';
  const bank = () => {
    const custom = state.custom || [];
    const key = custom.length + ':' + (custom[custom.length - 1] ? custom[custom.length - 1].id : '');
    if (!BANK_CACHE || BANK_KEY !== key) {
      BANK_CACHE = QUESTIONS.concat(custom).map((q, i) => rotateOpts(q, i));
      BANK_KEY = key;
    }
    return BANK_CACHE;
  };

  /* ================= أدوات مساعدة ================= */
  function seededRandom(seedStr) {
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6d2b79f5;
      let t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  const fmtClock = (sec) => {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  };

  const RIYADH = { timeZone: 'Asia/Riyadh', hour: '2-digit', minute: '2-digit', hour12: true };
  function fmtTime(ts) {
    try {
      return new Intl.DateTimeFormat('ar-SA-u-nu-latn', Object.assign({ numberingSystem: 'latn' }, RIYADH)).format(new Date(ts));
    } catch (e) { return new Date(ts).toLocaleTimeString('ar'); }
  }
  function fmtDay(ts) {
    const d = new Date(ts);
    const now = new Date();
    const days = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    if (days === 0) return 'اليوم';
    if (days === 1) return 'غدًا';
    if (days === -1) return 'أمس';
    try {
      return new Intl.DateTimeFormat('ar-SA-u-nu-latn', { timeZone: 'Asia/Riyadh', numberingSystem: 'latn', weekday: 'long', day: 'numeric', month: 'long' }).format(d);
    } catch (e) { return d.toLocaleDateString('ar'); }
  }

  function sessionStatus(s) {
    if (s.endedAt) return 'ended';
    if (s.startedAt) return 'live';
    return Date.now() >= s.start ? 'ready' : 'upcoming';
  }

  /* ================= التنقل ================= */
  const VIEWS = {
    welcome: () => window.QDApp.renderWelcome(),
    enter: () => window.QDApp.renderEnter(),
    home: renderHome,
    mock: renderMockStart,
    test: () => {},
    result: (arg) => window.QDApp.renderResult(arg),
    drill: () => {},
    teacher: () => window.QDApp.renderTeacher(),
    live: () => window.QDApp.renderLiveList(),
    room: (arg) => window.QDApp.renderRoom(arg),
    pricing: () => window.QDApp.renderPricing(),
    plan: () => window.QDApp.renderPlan(),
    report: (arg) => window.QDApp.renderReport(arg),
    mistakes: () => window.QDApp.renderMistakes()
  };

  /* تُعرَّف واجهات النتيجة والتدريب ولوحة المعلم في views.js بعد هذا الملف */
  function startDrill(skill) { window.QDApp.startDrill(skill); }

  function go(hash) { location.hash = hash; }

  function moduleView(name) {
    const list = window.QDModules || [];
    const m = list.find((x) => x.id === name);
    return m ? (arg) => m.render(arg) : null;
  }

  /* حسابات تجريبية: الجلسة محلية في المتصفح، وليست مصادقة حقيقية. */
  const ACCOUNTS = {
    'teacher@mustawa.sa': { password: 'mustawa123', role: 'teacher', name: 'أ. عبدالرحمن الزهراني' },
    'student@mustawa.sa': { password: 'mustawa123', role: 'student', name: 'عبدالله الحربي' }
  };
  const PUBLIC_VIEWS = ['welcome', 'enter', 'report'];
  const TEACHER_BLOCKED = ['home', 'mock', 'test', 'plan', 'mistakes', 'result', 'drill', 'exam', 'daily-question', 'referral', 'placement'];
  const STUDENT_BLOCKED = ['teacher', 'school', 'exam-wizard', 'exams', 'upload-question', 'worksheet'];

  function signIn(email, password) {
    const key = String(email || '').trim().toLowerCase();
    const pw = String(password == null ? '' : password);
    if (!key) return { ok: false, error: 'أدخل البريد الإلكتروني.' };
    if (!pw.trim()) return { ok: false, error: 'أدخل كلمة المرور.' };
    const acc = ACCOUNTS[key];
    if (!acc || acc.password !== pw) return { ok: false, error: 'البريد أو كلمة المرور غير صحيحة.' };
    state.session = { email: key, role: acc.role, name: acc.name, at: Date.now() };
    state.role = acc.role;
    state.student = acc.name;
    state.entered = true;
    try { sessionStorage.setItem(SESS, JSON.stringify(state.session)); } catch (e) { /* تجاهل */ }
    persist();
    return { ok: true, role: acc.role };
  }

  function signOut() {
    state.session = null;
    state.role = 'student';
    state.student = '';
    state.entered = false;
    try { sessionStorage.removeItem(SESS); } catch (e) { /* تجاهل */ }
    persist();
  }

  function homeFor(role) { return role === 'teacher' ? '#/teacher' : '#/'; }

  function guard(view) {
    if (!state.session) {
      if (PUBLIC_VIEWS.indexOf(view) >= 0) return null;
      return '#/enter';
    }
    const role = state.session.role;
    if (role === 'teacher' && TEACHER_BLOCKED.indexOf(view) >= 0) return '#/teacher';
    if (role === 'student' && STUDENT_BLOCKED.indexOf(view) >= 0) return '#/';
    if (view === 'enter') return homeFor(role);
    return null;
  }

  /* ظل الهيدر بعد التمرير، ونقطة التبويب النشط */
  function bindTopbarScroll() {
    if (window.__topbarBound) return;
    window.__topbarBound = true;
    const bar = document.querySelector('.topbar');
    if (!bar) return;
    const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function route() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('/');
    const name = parts[0] || 'home';
    const arg = parts[1] || '';
    const known = VIEWS[name] ? name : (moduleView(name) ? name : 'home');
    let view = known;
    const redirect = guard(view);
    if (redirect) {
      if (location.hash !== redirect) { location.replace('#' + redirect.replace(/^#/, '')); return; }
      view = redirect.replace(/^#\/?/, '').split('/')[0] || 'home';
    }
    closeModal();
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const el = $('#view-' + view);
    if (el) el.classList.add('active');

    const navKey = { home: 'home', mock: 'mock', test: 'mock', result: 'home', drill: 'mock', teacher: 'teacher', live: 'live', room: 'live', pricing: 'pricing' }[view] || 'home';
    document.querySelectorAll('[data-nav]').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-nav') === navKey);
    });
    /* شريط التنقل العلوي لا يعرض وجهة تخص الدور الآخر */
    const rl = state.session ? state.session.role : null;
    document.querySelectorAll('#desktop-nav [data-nav]').forEach((a) => {
      const k = a.getAttribute('data-nav');
      const hide = (rl === 'student' && k === 'teacher') || (rl === 'teacher' && (k === 'home' || k === 'mock')) || (!rl && k !== 'pricing');
      a.style.display = hide ? 'none' : '';
    });
    syncTabbar();

    const fn = VIEWS[view] || moduleView(view);
    if (fn) fn(arg);
    /* بعض الشاشات تُنشأ عند أول زيارة: لا تتركها بلا تفعيل */
    const el2 = document.getElementById('view-' + view);
    if (el2 && !el2.classList.contains('active')) {
      document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
      el2.classList.add('active');
    }

    document.body.classList.toggle('landing-mode', view === 'welcome' || view === 'enter');
    document.body.classList.toggle('testing', view === 'test');
    document.body.classList.toggle('report-mode', view === 'report');
    const act = document.getElementById('topbar-action');
    if (act) act.style.display = view === 'enter' ? 'none' : '';
    if (act) {
      if (state.session) {
        act.textContent = 'خروج';
        act.onclick = (e) => { e.preventDefault(); signOut(); go('#/enter'); route(); };
      } else {
        act.textContent = 'دخول';
        act.onclick = (e) => { e.preventDefault(); go('#/enter'); route(); };
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    bindTopbarScroll();
  }


  /* شريط التبويب: يخفي ما لا يخص الدور ويضيف زر خروج */
  function syncTabbar() {
    const bar = document.getElementById('tabbar');
    if (!bar) return;
    const role = state.session ? state.session.role : null;
    bar.querySelectorAll('[data-nav]').forEach((a) => {
      const k = a.getAttribute('data-nav');
      const hide = (role === 'teacher' && (k === 'home' || k === 'mock')) || (role !== 'teacher' && k === 'teacher');
      a.style.display = hide ? 'none' : '';
    });
    let out = bar.querySelector('[data-nav="out"]');
    if (state.session && !out) {
      out = document.createElement('a');
      out.setAttribute('data-nav', 'out');
      out.href = '#/enter';
      out.innerHTML = '<svg viewBox="0 0 20 20"><path d="M12.5 6.2V4.6A1.6 1.6 0 0 0 10.9 3H4.6A1.6 1.6 0 0 0 3 4.6v10.8A1.6 1.6 0 0 0 4.6 17h6.3a1.6 1.6 0 0 0 1.6-1.6v-1.6"/><path d="M8.5 10h8M14 7.2 16.8 10 14 12.8"/></svg>خروج';
      out.onclick = (e) => { e.preventDefault(); signOut(); location.hash = '#/enter'; route(); };
      bar.appendChild(out);
    }
    if (out) out.style.display = state.session ? '' : 'none';
  }

  function scoreItems(items) {
    let correct = 0;
    const per = {};
    items.forEach((it) => {
      const q = bank().find((x) => x.id === it.qid);
      it.correct = q.a;
      const ok = it.choice != null && it.choice === q.a;
      if (ok) correct += 1;
      if (!per[it.skill]) per[it.skill] = { c: 0, t: 0 };
      per[it.skill].t += 1;
      if (ok) per[it.skill].c += 1;
    });
    return { correct: correct, per: per };
  }

  function seedDemoAttempts() {
    const prof = {
      'التناظر اللفظي': 0.85, 'إكمال الجمل': 0.8, 'الخطأ السياقي': 0.5, 'استيعاب المقروء': 0.75,
      'الحساب': 0.85, 'الجبر': 0.7, 'الهندسة': 0.6, 'تحليل البيانات': 0.8
    };
    if (!state.student) state.student = 'عبدالله الحربي';
    const days = [18, 11, 5, 1];
    const out = [];
    days.forEach((d, k) => {
      const kind = k % 2 ? 'quick' : 'full';
      const id = 'demo-' + k;
      const rnd = seededRandom(id);
      const items = buildItems(kind);
      items.forEach((it) => {
        const q = bank().find((x) => x.id === it.qid);
        it.order = shuffled([0, 1, 2, 3], rnd);
        it.correct = q.a;
        const p = (prof[it.skill] == null ? 0.7 : prof[it.skill]) + k * 0.05;
        const good = rnd() < p;
        const wrongs = [0, 1, 2, 3].filter((i) => i !== q.a);
        it.choice = good ? q.a : wrongs[Math.floor(rnd() * 3)];
      });
      const sc = scoreItems(items);
      const endedAt = Date.now() - d * 86400000;
      out.push({
        id: id, kind: kind, student: state.student, demo: true,
        startedAt: endedAt - 26 * 60000, endedAt: endedAt,
        minutes: blueprintMinutes(BLUEPRINTS[kind]),
        sections: BLUEPRINTS[kind].sections.map((x) => ({ name: x.name, minutes: x.minutes })),
        items: items, correct: sc.correct, total: items.length,
        score: pct(sc.correct, items.length), perSkill: sc.per,
        timeUsed: 22 * 60 + k * 60, reason: 'done', submitted: true
      });
    });
    state.attempts = out.concat(state.attempts || []);
    persist();
    renderHome();
  }


  function riyadhDay(ts) {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Riyadh', numberingSystem: 'latn' }).format(new Date(ts || Date.now()));
    } catch (e) { return new Date(ts || Date.now()).toISOString().slice(0, 10); }
  }

  function markActivity() {
    const day = riyadhDay();
    state.activity = state.activity || [];
    if (state.activity.indexOf(day) < 0) state.activity.push(day);
    state.activity = state.activity.slice(-60);
  }

  function bumpStreak() {
    markActivity();
    const today = riyadhDay();
    const yest = riyadhDay(Date.now() - 86400000);
    const st2 = state.streak || (state.streak = { day: '', count: 0 });
    if (st2.day === today) return;
    st2.count = st2.day === yest ? (st2.count || 0) + 1 : 1;
    st2.day = today;
  }

  /* تكرار متباعد: كل إجابة صحيحة تنقل السؤال صندوقًا للأمام، والإجابة الخاطئة تعيده للصندوق الأول */
  const SRS_DAYS = [1, 3, 7, 16];
  function srsAdvance(id, skill) {
    const cur = state.mistakes[id];
    const box = (cur ? (cur.box || 1) : 0) + 1;
    if (box > SRS_DAYS.length) { delete state.mistakes[id]; return; }
    const days = SRS_DAYS[box - 1];
    state.mistakes[id] = { skill: (cur && cur.skill) || skill, n: cur ? cur.n : 1, box: box, at: Date.now(), due: Date.now() + days * 86400000 };
  }
  function srsLapse(id, skill) {
    const cur = state.mistakes[id] || { n: 0 };
    state.mistakes[id] = { skill: skill, n: (cur.n || 0) + 1, box: 1, at: Date.now(), due: Date.now() + SRS_DAYS[0] * 86400000 };
  }

  function recordAttemptBookkeeping(a) {
    state.mistakes = state.mistakes || {};
    a.items.forEach((it) => {
      const ok = it.choice != null && it.choice === it.correct;
      if (ok) { if (state.mistakes[it.qid]) srsAdvance(it.qid, it.skill); }
      else { srsLapse(it.qid, it.skill); }
    });
    state.points = (state.points || 0) + a.correct * 2 + 5;
    bumpStreak();
    persist();
  }

  function recordDrill(skill, correctIds, wrongIds) {
    state.mistakes = state.mistakes || {};
    correctIds.forEach((id) => { if (state.mistakes[id]) srsAdvance(id, skill); });
    wrongIds.forEach((id) => { srsLapse(id, skill); });
    state.points = (state.points || 0) + correctIds.length * 2;
    bumpStreak();
    persist();
  }

  function mistakeList() {
    const m = state.mistakes || {};
    return Object.keys(m).map((id) => {
      const q = bank().find((x) => x.id === id);
      return q ? { q: q, n: m[id].n || 1, box: m[id].box || 1, due: m[id].due || m[id].at || 0 } : null;
    }).filter(Boolean).sort((a, b) => a.due - b.due);
  }

  function mistakeDue() {
    const now = Date.now();
    return mistakeList().filter((x) => x.due <= now);
  }

  /* ================= لوحة الطالب ================= */
  function skillStats(attempts) {
    const acc = {};
    SKILL_ORDER.forEach((s) => { acc[s] = { c: 0, t: 0 }; });
    attempts.forEach((a) => {
      (a.items || []).forEach((it) => {
        if (!acc[it.skill]) acc[it.skill] = { c: 0, t: 0 };
        acc[it.skill].t += 1;
        if (it.choice != null && it.choice === it.correct) acc[it.skill].c += 1;
      });
    });
    const out = {};
    SKILL_ORDER.forEach((s) => { out[s] = acc[s].t ? pct(acc[s].c, acc[s].t) : null; });
    return out;
  }

  function readinessOf(attempts) {
    if (!attempts.length) return null;
    const last = attempts.slice(-3);
    const w = [1, 2, 3].slice(3 - last.length);
    let sum = 0, tw = 0;
    last.forEach((a, i) => { sum += a.score * w[i]; tw += w[i]; });
    return Math.round(sum / tw);
  }

  /* عدّ عربي صحيح: 1 مفرد، 2 مثنى، 3-10 جمع، 11+ تمييز مفرد */
  function arN(n, forms) {
    const x = Math.abs(n) % 100;
    if (n === 1) return forms.one;
    if (n === 2) return forms.two;
    if (x >= 3 && x <= 10) return n + ' ' + forms.few;
    return n + ' ' + forms.many;
  }
  const Q_FORMS = { one: 'سؤال واحد', two: 'سؤالان', few: 'أسئلة', many: 'سؤالًا' };
  const S_FORMS = { one: 'طالب واحد', two: 'طالبان', few: 'طلاب', many: 'طالبًا' };

  /* الدرجة المتوقعة: تقدير من محاولات الطالب وتدريباته واختبارات معلمه */
  function predictedOf() {
    const attempts = (state.attempts || []).slice().sort((a, b) => a.endedAt - b.endedAt);
    const drills = (state.drills || []).slice().sort((a, b) => a.at - b.at);
    const runs = (state.examRuns || []).slice().sort((a, b) => a.at - b.at);
    const parts = [];
    if (attempts.length) {
      const last = attempts.slice(-4);
      let sum = 0, tw = 0;
      last.forEach((a, i) => { const w = i + 1; sum += a.score * w; tw += w; });
      parts.push({ v: sum / tw, w: 0.6 });
    }
    if (runs.length) {
      const last = runs.slice(-3);
      parts.push({ v: last.reduce((s2, r) => s2 + r.score, 0) / last.length, w: 0.25 });
    }
    if (drills.length) {
      const last = drills.slice(-6);
      const tot = last.reduce((s2, d) => s2 + (d.total || 0), 0);
      const cor = last.reduce((s2, d) => s2 + (d.correct || 0), 0);
      if (tot) parts.push({ v: pct(cor, tot), w: 0.15 });
    }
    if (!parts.length) return null;
    const tw = parts.reduce((s2, p2) => s2 + p2.w, 0);
    const base = parts.reduce((s2, p2) => s2 + p2.v * p2.w, 0) / tw;
    const n = attempts.length * 3 + runs.length * 2 + drills.length;
    const margin = Math.max(4, Math.round(14 - n * 0.6));
    const value = Math.round(clamp(base, 1, 99));
    return { value: value, lo: Math.max(0, value - margin), hi: Math.min(100, value + margin), attempts: attempts.length, drills: drills.length, runs: runs.length };
  }

  function duePhrase(n) {
    if (n === 1) return 'سؤال واحد مستحق اليوم للمراجعة.';
    if (n === 2) return 'سؤالان مستحقان اليوم للمراجعة.';
    if (n >= 3 && n <= 10) return n + ' أسئلة مستحقة اليوم للمراجعة.';
    return n + ' سؤالًا مستحقًا اليوم للمراجعة.';
  }

  function predCard() {
    const p = predictedOf();
    if (!p) {
      return '<section class="pred"><div class="pred-head"><span class="eyebrow">تقدير</span><h2>درجتك المتوقعة</h2></div>' +
        '<p class="pred-empty">تظهر بعد أول اختبار أو تدريب. نقدّرها من نتائجك في المنصة، لا من اختبار رسمي.</p>' +
        '<a class="btn sm" href="#/mock">ابدأ اختبارًا قصيرًا</a></section>';
    }
    return '<section class="pred"><div class="pred-head"><span class="eyebrow">تقدير</span><h2>درجتك المتوقعة يوم الاختبار</h2></div>' +
      '<p class="pred-sub">الجاهزية أعلاه تقيس إتقانك اليوم؛ هذا الرقم يترجمه إلى نتيجة متوقعة على مقياس 100.</p>' +
      '<div class="pred-row"><div class="pred-num"><b>' + p.value + '</b><span dir="ltr">/100</span></div>' +
        '<div class="pred-side"><span class="chip">النطاق <span dir="ltr">' + p.lo + '-' + p.hi + '</span></span>' +
        '<div class="tiny muted">من ' + arN(p.attempts, { one: 'محاولة واحدة', two: 'محاولتين', few: 'محاولات', many: 'محاولة' }) +
          (p.drills ? ' و' + arN(p.drills, { one: 'تدريب واحد', two: 'تدريبين', few: 'تدريبات', many: 'تدريبًا' }) : '') +
          (p.runs ? ' و' + arN(p.runs, { one: 'اختبار معلم', two: 'اختبارَي معلم', few: 'اختبارات معلم', many: 'اختبار معلم' }) : '') + '.</div></div></div>' +
      '<div class="pred-bar"><i style="inset-inline-start:' + p.lo + '%;width:' + Math.max(4, p.hi - p.lo) + '%"></i></div>' +
      '<p class="pred-note">تقدير من بياناتك داخل المنصة — ليس درجة رسمية من هيئة تقويم التعليم والتدريب.</p></section>';
  }

  function ring(pctValue) {
    const r = 40, c = 2 * Math.PI * r;
    const val = pctValue == null ? 0 : clamp(pctValue, 0, 100);
    const off = c - (val / 100) * c;
    return '<div class="ring"><svg width="96" height="96" viewBox="0 0 96 96">' +
      '<circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="8"/>' +
      '<circle cx="48" cy="48" r="40" fill="none" stroke="#7fd7bd" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '"/>' +
      '</svg><div class="ring-label"><div><b>' + (pctValue == null ? '—' : val) + '</b><span>جاهزيتك الآن</span></div></div></div>';
  }

  function renderHome() {
    const attempts = (state.attempts || []).slice().sort((a, b) => a.endedAt - b.endedAt);
    const readiness = readinessOf(attempts);
    const stats = skillStats(attempts);
    const last = attempts[attempts.length - 1];
    const name = state.student || 'طالب تجريبي';

    const ranked = SKILL_ORDER
      .map((s) => ({ s: s, v: stats[s] }))
      .filter((x) => x.v != null)
      .sort((a, b) => a.v - b.v);

    const trend = attempts.slice(-6).map((a) => {
      const h = clamp(a.score, 6, 100);
      const top = a === last ? ' class="top"' : '';
      return '<a class="col" href="#/result/' + a.id + '" title="افتح نتيجة هذه المحاولة"><i' + top + ' style="height:' + h + '%"></i><span>' + a.score + '</span></a>';
    }).join('');

    const board = (state.cohort || []).map((c) => ({ name: c.name, pts: c.attempts * 40 + c.readiness }))
      .concat([{ name: state.student || 'أنت', pts: state.points || 0, you: true }])
      .sort((x, y) => y.pts - x.pts)
      .slice(0, 5);
    const liveNow = state.sessions.filter((s) => sessionStatus(s) === 'live' && s.room);
    const readyNow = state.sessions.filter((s) => sessionStatus(s) === 'ready');
    const nextUp = state.sessions.filter((s) => sessionStatus(s) === 'upcoming').sort((a, b) => a.start - b.start)[0];
    const liveS = liveNow[0];
    const liveHref = liveS ? 'https://meet.jit.si/' + liveS.room : '#/live';
    const liveTarget = liveS ? ' target="_blank" rel="noopener"' : '';
    const liveText = liveS ? 'حصة جارية الآن — انضم بالرابط مباشرة.'
      : (readyNow.length ? 'موعد الحصة حان — المعلم لم يبدأها بعد.' : (nextUp ? 'الحصة القادمة ' + fmtDay(nextUp.start) + ' ' + fmtTime(nextUp.start) + '.' : 'لا حصص مجدولة الآن.'));

    const ic = (n, cls) => (window.QDApp && window.QDApp.icon ? window.QDApp.icon(n, cls) : '');
    const firstRun = attempts.length === 0;

    let html = '' +
      '<div class="hero section-dark">' +
        '<h1>أهلًا' + (state.student ? '، ' + esc(state.student) : '') + '</h1>' +
        (firstRun
          ? '<p>لم تبدأ بعد. أول اختبار قصير — 12 سؤالًا في 12 دقيقة — يعطيك درجة تقديرية وخطة على أضعف مهاراتك.</p>' +
            '<div class="row" style="gap:10px;margin-top:16px;flex-wrap:wrap">' +
              '<button class="btn gold" id="hero-quick">' + ic('target') + ' ابدأ أول اختبار</button>' +
              '<button class="btn ghost" id="hero-drill">' + ic('loop') + ' اختر مهارة</button>' +
            '</div>'
          : '<p>جاهزيتك محسوبة من محاولاتك ومهاراتك الفرعية.</p>' +
            '<div class="hero-row">' +
              ring(readiness) +
              '<div class="hero-stats">' +
                '<div class="hero-stat"><b>' + attempts.length + '</b><span>محاولة</span></div>' +
                '<div class="hero-stat"><b>' + (last ? last.score : '—') + '</b><span>آخر نتيجة</span></div>' +
                '<div class="hero-stat"><b>' + (ranked.length ? (SHORT[ranked[0].s] || ranked[0].s) : '—') + '</b><span>أضعف مهارة</span></div>' +
              '</div>' +
            '</div>') +
      '</div>' +

      predCard() +

      '<div class="quick-actions">' +
        '<a class="qa" href="#/mock"><span class="ico">' + ic('target') + '</span><b>اختبار تجريبي</b><span>120 سؤالًا في 125 دقيقة، بخمسة أقسام وتحليل بعد التسليم.</span></a>' +
        '<a class="qa" href="#/placement"><span class="ico">' + ic('grid') + '</span><b>تحديد المستوى</b><span>' + (state.level ? 'مستواك الحالي: ' + (state.level === 1 ? 'أساسي' : state.level === 2 ? 'متوسط' : 'متقدم') + '. أعد الاختبار متى شئت.' : '15 سؤالًا في 15 دقيقة تحدد نقطة بدايتك.') + '</span></a>' +
        '<button class="qa" id="qa-drill"><span class="ico">' + ic('loop') + '</span><b>تدريب على مهارة</b><span>أسئلة من مهارة واحدة، مع الشرح بعد كل سؤال.</span></button>' +
        '<a class="qa qa-wide" href="' + liveHref + '"' + liveTarget + '><span class="ico">' + ic('calendar') + '</span><b>' + (liveS ? 'انضم للحصة المباشرة' : 'الحصص المباشرة') + '</b><span>' + liveText + '</span></a>' +
        '<a class="qa qa-wide" href="#/plan"><span class="ico">' + ic('grid') + '</span><b>خطتي اليومية</b><span>' + (state.examDate ? 'باقٍ ' + Math.max(0, Math.round((new Date(state.examDate + 'T12:00:00Z') - new Date(riyadhDay() + 'T12:00:00Z')) / 86400000)) + ' يومًا على اختبارك.' : 'خطة يومية على أضعف مهاراتك حتى موعد الاختبار.') + '</span></a>' +
        '<a class="qa qa-wide" href="#/daily-question"><span class="ico">' + ic('bell') + '</span><b>سؤال اليوم</b><span>سؤال واحد كل صباح على قناة الصف، مع الشرح هنا مباشرة.</span></a>' +
        '<a class="qa qa-wide" href="#/mistakes"><span class="ico">' + ic('bookmark') + '</span><b>بنك أخطائي</b><span>' + (mistakeDue().length ? duePhrase(mistakeDue().length) : (mistakeList().length ? 'لا شيء مستحق اليوم — ' + arN(mistakeList().length, Q_FORMS) + ' في البنك.' : 'الأسئلة التي تخطئ فيها تُجمع هنا وتعود على فواصل متزايدة.')) + '</span></a>' +
      '</div>' +

      (attempts.length ? '<div class="grid two" style="margin-top:12px">' +
        '<div class="card" style="margin:0"><div class="tiny muted">سلسلة الأيام</div>' +
          '<div class="row" style="align-items:baseline;gap:6px"><b style="font-size:var(--fs-title)">' + ((state.streak && state.streak.count) || 0) + '</b><span class="small muted">يوم متتابع</span></div>' +
          '<div class="tiny muted" style="margin-top:2px">اختبار أو تدريب اليوم يحفظ السلسلة.</div></div>' +
        '<div class="card" style="margin:0"><div class="tiny muted">نقاطك</div>' +
          '<div class="row" style="align-items:baseline;gap:6px"><b style="font-size:var(--fs-title)">' + (state.points || 0) + '</b><span class="small muted">نقطة</span></div>' +
          '<div class="tiny muted" style="margin-top:2px">إجابة صحيحة = نقطتان، واختبار مكتمل = 5 نقاط.</div></div>' : '') +
      '</div>' +

      '<div class="card"><div class="card-head"><h2>لوحة الصدارة هذا الأسبوع</h2><span class="spacer"></span><span class="chip grey">الصف</span></div>' +
        board.map((b, i) => '<div class="student-row"><span class="rank' + (i < 3 ? ' top' : '') + '">' + (i + 1) + '</span>' +
          '<span class="who"><b>' + esc(b.name) + '</b>' + (b.you ? ' <span class="chip gold">أنت</span>' : '') + '</span>' +
          '<span class="ready"><b>' + b.pts + '</b><span class="tiny muted">نقطة</span></span></div>').join('') +
      '</div>' +


      (attempts.length ? '<div class="card" style="margin-top:12px"><div class="card-head"><h2>تطور النتيجة</h2><span class="spacer"></span><span class="chip grey">آخر ' + Math.min(6, attempts.length) + ' محاولات</span></div><div class="trend">' + trend + '</div><div class="tiny muted" style="margin-top:8px">الدرجة تقديرية على مقياس 100، وليست درجة قياس الرسمية.</div></div>' : '') +

      '<h2 class="section-title">المهارات الفرعية</h2>' +
      '<div class="card">' +
        '<div class="card-head"><h3>الأقوى والأضعف</h3><span class="spacer"></span><button class="btn sm ghost" id="qa-all">كل المهارات</button></div>' +
        (ranked.length
          ? ranked.slice(0, 5).map((x) =>
              '<div class="skill-row"><span class="name">' + x.s + '</span>' +
              '<span class="bar' + (x.v < 60 ? ' bad' : (x.v < 75 ? ' warn' : '')) + '"><i style="width:' + x.v + '%"></i></span>' +
              '<span class="pct">' + x.v + '٪</span>' +
              '<button class="skill-btn" data-drill="' + esc(x.s) + '">تدرّب</button></div>').join('')
          : '<div class="small muted">تظهر المهارات بعد أول اختبار. عدد الأسئلة المتاحة الآن: ' + QUESTIONS.length + ' سؤالًا موزعة على ' + SKILL_NAMES.length + ' مهارات.</div>') +
      '</div>';

    $('#home-body').innerHTML = html;
    $('#qa-drill').onclick = openSkillPicker;
    const hq = $('#hero-quick');
    if (hq) hq.onclick = () => beginAttempt('quick');
    const hd = $('#hero-drill');
    if (hd) hd.onclick = openSkillPicker;
    const allBtn = $('#qa-all');
    if (allBtn) allBtn.onclick = openSkillPicker;
    $('#home-body').querySelectorAll('[data-drill]').forEach((b) => {
      b.onclick = () => startDrill(b.getAttribute('data-drill'));
    });
  }

  function openSkillPicker() {
    const stats = skillStats(state.attempts || []);
    const body = '<h3>اختر مهارة للتدريب</h3><p class="small muted">التدريب يجلب أسئلة من هذه المهارة فقط، ويعرض الشرح بعد كل سؤال.</p>' +
      '<div style="margin-top:12px">' + SKILL_ORDER.map((s) => {
        const n = bank().filter((q) => q.skill === s).length;
        return '<div class="skill-row"><span class="name">' + s + '<div class="tiny muted">' + SKILLS[s].blurb + '</div></span>' +
          '<span class="chip grey">' + n + ' سؤالًا</span>' +
          '<button class="skill-btn" data-pick="' + esc(s) + '">ابدأ</button></div>';
      }).join('') + '</div>';
    openModal(body);
    $('#modal-body').querySelectorAll('[data-pick]').forEach((b) => {
      b.onclick = () => { closeModal(); startDrill(b.getAttribute('data-pick')); };
    });
  }

  /* ================= بدء الاختبار ================= */
  const BLUEPRINTS = {
    full: {
      label: 'الاختبار الكامل',
      sections: [
        { name: 'القسم الأول — لفظي', minutes: 25, plan: { 'التناظر اللفظي': 12, 'إكمال الجمل': 12 } },
        { name: 'القسم الثاني — لفظي', minutes: 25, plan: { 'الخطأ السياقي': 10, 'استيعاب المقروء': 14 } },
        { name: 'القسم الثالث — كمي', minutes: 25, plan: { 'الحساب': 12, 'الجبر': 12 } },
        { name: 'القسم الرابع — كمي', minutes: 25, plan: { 'الهندسة': 12, 'تحليل البيانات': 12 } },
        { name: 'القسم الخامس — مختلط', minutes: 25, count: 24 }
      ]
    },
    quick: {
      label: 'اختبار سريع',
      sections: [
        { name: 'قسم لفظي', minutes: 6, plan: { 'التناظر اللفظي': 2, 'إكمال الجمل': 2, 'الخطأ السياقي': 1, 'استيعاب المقروء': 1 } },
        { name: 'قسم كمي', minutes: 6, plan: { 'الحساب': 2, 'الجبر': 2, 'الهندسة': 1, 'تحليل البيانات': 1 } }
      ]
    }
  };

  function blueprintCount(bp) {
    return bp.sections.reduce((n, sec) => n + (sec.count || Object.values(sec.plan || {}).reduce((a, b) => a + b, 0)), 0);
  }
  function blueprintMinutes(bp) {
    return bp.sections.reduce((n, sec) => n + sec.minutes, 0);
  }

  function renderMockStart() {
    const full = BLUEPRINTS.full, quick = BLUEPRINTS.quick;
    const count = blueprintCount;
    const html = '' +
      '<h1 style="font-size:var(--fs-title)">اختبار تجريبي</h1>' +
      '<p class="small muted" style="margin-top:4px">محاكاة لبنية اختبار القدرات: قسم لفظي ثم قسم كمي، مؤقت واحد، ولا رجوع إلى سؤال سابق.</p>' +
      '<div class="card" style="margin-top:14px">' +
        '<label class="field"><span>الاسم الذي يظهر في النتيجة ولوحة المعلم</span>' +
        '<input id="student-name" type="text" maxlength="40" placeholder="مثال: عبدالله الحربي" value="' + esc(state.student) + '"></label>' +
        '<div class="grid two" style="margin-top:6px">' +
          '<div class="kpi"><div class="label">' + full.label + '</div><div class="value">' + count(full) + ' <small>سؤالًا</small></div><div class="tiny muted">' + full.sections.length + ' أقسام · ' + blueprintMinutes(full) + ' دقيقة</div></div>' +
          '<div class="kpi"><div class="label">' + quick.label + '</div><div class="value">' + count(quick) + ' <small>سؤالًا</small></div><div class="tiny muted">' + quick.sections.length + ' أقسام · ' + blueprintMinutes(quick) + ' دقيقة</div></div>' +
        '</div>' +
        '<div class="btn-row" style="display:grid;gap:8px;margin-top:12px">' +
          '<button class="btn block" id="start-full">ابدأ الاختبار الكامل (' + count(full) + ' سؤالًا · ' + blueprintMinutes(full) + ' دقيقة)</button>' +
          '<button class="btn ghost block" id="start-quick">اختبار سريع (' + count(quick) + ' سؤالًا · ' + blueprintMinutes(quick) + ' دقيقة)</button>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<h3 style="font-size:var(--fs-body)">قبل أن تبدأ</h3>' +
        '<ul class="small" style="margin-top:8px;color:#33473f">' +
          '<li>' + full.sections.length + ' أقسام بالترتيب، كل قسم ' + full.sections[0].minutes + ' دقيقة، ولا رجوع إلى قسم سابق.</li>' +
          '<li>لا يمكن الرجوع إلى سؤال سابق، ولا تغيير إجابة بعد الانتقال.</li>' +
          '<li>ينتقل تلقائيا إلى القسم التالي عند انتهاء وقته، ويتم تسليم الاختبار عند نهاية القسم الأخير.</li>' +
          '<li>بعد التسليم تظهر الدرجة وتحليل لكل مهارة فرعية، ثم تدريب موجّه على أضعف المهارات.</li>' +
        '</ul>' +
        '<div class="tiny muted" style="margin-top:8px">الأسئلة من تأليفنا بأسلوب اختبار القدرات، والدرجة تقديرية على مقياس 100 وليست درجة قياس الرسمية.</div>' +
      '</div>';
    $('#mock-body').innerHTML = html;
    $('#start-full').onclick = () => beginAttempt('full');
    $('#start-quick').onclick = () => beginAttempt('quick');
  }

  /* ================= تشغيل الاختبار ================= */
  const runner = { active: false, attempt: null, secIdx: 0, idx: 0, timer: null, deadline: 0, atBreak: false, selected: null };

  function buildItems(kind) {
    const bp = BLUEPRINTS[kind];
    const pool = bank();
    const used = new Set();
    const items = [];
    bp.sections.forEach((sec, si) => {
      const picked = [];
      if (sec.plan) {
        Object.keys(sec.plan).forEach((skill) => {
          const avail = pool.filter((q) => q.skill === skill && !used.has(q.id));
          shuffled(avail, Math.random).slice(0, sec.plan[skill]).forEach((q) => { used.add(q.id); picked.push(q); });
        });
      } else {
        const avail = pool.filter((q) => !used.has(q.id));
        shuffled(avail, Math.random).slice(0, sec.count || 24).forEach((q) => { used.add(q.id); picked.push(q); });
      }
      shuffled(picked, Math.random).forEach((q) => items.push({ qid: q.id, skill: q.skill, section: si }));
    });
    return items;
  }

  function beginAttempt(kind) {
    const nameInput = $('#student-name');
    const name = (nameInput && nameInput.value.trim()) || state.student || 'طالب تجريبي';
    state.student = name;
    persist();

    const id = 'att-' + Date.now();
    const items = buildItems(kind);
    const bp = BLUEPRINTS[kind];
    const rnd = seededRandom(id);

    items.forEach((it) => {
      const q = bank().find((x) => x.id === it.qid);
      it.order = shuffled([0, 1, 2, 3], rnd);
      it.correct = q.a;
      it.choice = null;
    });

    runner.active = true;
    runner.attempt = {
      id: id,
      kind: kind,
      student: name,
      startedAt: Date.now(),
      sections: bp.sections.map((x) => ({ name: x.name, minutes: x.minutes })),
      items: items,
      score: 0,
      correct: 0,
      total: items.length
    };
    runner.secIdx = 0;
    runner.idx = 0;
    runner.atBreak = false;
    runner.selected = null;
    runner.deadline = Date.now() + bp.sections[0].minutes * 60000;

    go('#/test');
    route();
    renderRunner();
    startTimer();
  }

  function startSection(si) {
    const a = runner.attempt;
    if (!a) return;
    runner.secIdx = si;
    runner.atBreak = false;
    runner.deadline = Date.now() + a.sections[si].minutes * 60000;
    startTimer();
    renderRunner();
  }

  function startTimer() {
    if (runner.timer) clearInterval(runner.timer);
    runner.timer = setInterval(() => {
      const left = (runner.deadline - Date.now()) / 1000;
      const node = $('#timer');
      if (node) {
        node.textContent = fmtClock(left);
        node.classList.toggle('low', left <= 120);
      }
      if (left <= 0) {
        const a = runner.attempt;
        if (a && runner.secIdx < a.sections.length - 1) startSection(runner.secIdx + 1);
        else finishAttempt('time');
      }
    }, 1000);
  }

  function stopTimer() {
    if (runner.timer) clearInterval(runner.timer);
    runner.timer = null;
  }

  function currentItem() { return runner.attempt ? runner.attempt.items[runner.idx] : null; }

  function renderRunner() {
    const a = runner.attempt;
    if (!a) { go('#/mock'); return; }
    const sec = a.sections[runner.secIdx];
    const it = a.items[runner.idx];
    const left = Math.max(0, (runner.deadline - Date.now()) / 1000);

    if (runner.atBreak) {
      const prev = a.sections[runner.secIdx - 1];
      const nextCount = a.items.filter((x) => x.section === runner.secIdx).length;
      $('#test-body').innerHTML = '' +
        '<div class="q-card center" style="padding:28px 18px">' +
          '<div class="chip gold">انتقال بين الأقسام</div>' +
          '<h2 style="margin-top:12px;font-size:var(--fs-heading)">انتهى ' + esc(prev ? prev.name : 'القسم') + '</h2>' +
          '<p class="small muted" style="margin-top:6px">لا يمكن الرجوع إلى أسئلة القسم السابق. التالي: ' + esc(sec.name) + ' (' + nextCount + ' سؤالًا · ' + sec.minutes + ' دقيقة).</p>' +
          '<button class="btn block" id="start-section" style="margin-top:16px">ابدأ ' + esc(sec.name) + '</button>' +
        '</div>';
      $('#start-section').onclick = () => startSection(runner.secIdx);
      return;
    }

    const q = bank().find((x) => x.id === it.qid);
    const answered = a.items.filter((x) => x.choice != null).length;
    const secItems = a.items.filter((x) => x.section === runner.secIdx);
    const posInSec = secItems.indexOf(it) + 1;

    let extra = '';
    if (q.passage && PASSAGES[q.passage]) {
      const p = PASSAGES[q.passage];
      extra = '<div class="passage"><b>«' + p.title + '»</b>' + p.text + '</div>';
    }
    if (q.table && TABLES[q.table]) {
      const t = TABLES[q.table];
      extra = '<div class="datatable"><table><caption>' + t.caption + '</caption><thead><tr>' +
        t.head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
        t.rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></div>';
    }

    const optsHtml = it.order.map((origIdx, pos) => {
      const sel = it.choice === origIdx ? ' selected' : '';
      return '<button class="opt' + sel + '" data-opt="' + origIdx + '"><span class="k">' + LETTERS[pos] + '</span><span>' + esc(q.opts[origIdx]) + '</span></button>';
    }).join('');

    const isLastOverall = runner.idx === a.items.length - 1;

    $('#test-body').innerHTML = '' +
      '<div class="test-head">' +
        '<span class="chip">' + esc(sec.name) + '</span>' +
        '<span class="small muted">قسم ' + (runner.secIdx + 1) + ' من ' + a.sections.length + '</span>' +
        '<span class="spacer" style="flex:1"></span>' +
        '<button class="test-exit" id="test-exit" aria-label="خروج من الاختبار">✕</button>' +
        '<span class="timer' + (left <= 120 ? ' low' : '') + '" id="timer">' + fmtClock(left) + '</span>' +
      '</div>' +
      '<div class="progress-line"><i style="width:' + ((posInSec - 1) / secItems.length * 100) + '%"></i></div>' +
      '<div class="q-card">' +
        '<div class="q-meta"><span class="chip grey">سؤال ' + posInSec + ' من ' + secItems.length + '</span>' +
        '<span class="chip grey">تمت الإجابة عن ' + answered + ' من ' + a.total + '</span></div>' +
        extra +
        '<div class="q-text">' + esc(q.q) + '</div>' +
        '<div class="opts" id="opts">' + optsHtml + '</div>' +
        '<div class="test-actions">' +
          '<button class="btn ghost" id="skip">تخطّي</button>' +
          '<button class="btn" id="next"' + (it.choice == null ? ' disabled' : '') + '>' + (isLastOverall ? 'إنهاء الاختبار' : 'التالي') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="tiny muted center" style="margin-top:10px">لا رجوع إلى سؤال سابق. عند انتهاء وقت القسم ينتقل تلقائيًا إلى القسم التالي.</div>';

    $('#opts').querySelectorAll('[data-opt]').forEach((b) => {
      b.onclick = () => {
        it.choice = Number(b.getAttribute('data-opt'));
        $('#opts').querySelectorAll('.opt').forEach((o) => o.classList.remove('selected'));
        b.classList.add('selected');
        const next = $('#next');
        if (next) next.disabled = false;
      };
    });

    const exitBtn = $('#test-exit');
    if (exitBtn) exitBtn.onclick = () => {
      if (!window.confirm('الخروج من الاختبار؟ لن تُحفظ إجاباتك في هذه المحاولة.')) return;
      if (runner.timer) clearInterval(runner.timer);
      runner.active = false;
      document.body.classList.remove('testing');
      go('#/');
      route();
    };
    $('#skip').onclick = () => { it.choice = null; advance(); };
    $('#next').onclick = () => advance();
  }

  function advance() {
    const a = runner.attempt;
    const it = a.items[runner.idx];
    const nextItem = a.items[runner.idx + 1];
    if (!nextItem) { finishAttempt('done'); return; }
    if (nextItem.section !== it.section) {
      runner.idx += 1;
      runner.secIdx = nextItem.section;
      runner.atBreak = true;
      renderRunner();
      return;
    }
    runner.idx += 1;
    renderRunner();
  }

  function finishAttempt(reason) {
    stopTimer();
    const a = runner.attempt;
    if (!a) return;
    const endedAt = Date.now();
    let correct = 0;
    const per = {};
    a.items.forEach((it) => {
      const q = bank().find((x) => x.id === it.qid);
      if (!q) return;
      const isCorrect = it.choice != null && it.choice === q.a;
      it.correct = q.a;
      if (isCorrect) correct += 1;
      if (!per[it.skill]) per[it.skill] = { c: 0, t: 0 };
      per[it.skill].t += 1;
      if (isCorrect) per[it.skill].c += 1;
    });
    a.correct = correct;
    a.score = pct(correct, a.total);
    a.endedAt = endedAt;
    a.timeUsed = Math.round((endedAt - a.startedAt) / 1000);
    a.perSkill = per;
    a.reason = reason;
    a.submitted = true;

    state.attempts = (state.attempts || []).concat([a]);
    recordAttemptBookkeeping(a);

    runner.active = false;
    runner.attempt = null;
    go('#/result/' + a.id);
  }

  /* ================= نافذة عامة ================= */
  function openModal(html) {
    $('#modal-body').innerHTML = html;
    $('#modal').classList.add('open');
  }
  function closeModal() {
    $('#modal').classList.remove('open');
  }

  window.QDApp = {
    state: () => state,
    persist: persist,
    bank: bank,
    esc: esc,
    pct: pct,
    clamp: clamp,
    skillStats: skillStats,
    readinessOf: readinessOf,
    fmtTime: fmtTime,
    fmtDay: fmtDay,
    sessionStatus: sessionStatus,
    openModal: openModal,
    closeModal: closeModal,
    go: go,
    route: route,
    load: load,
    SKILL_ORDER: SKILL_ORDER,
    SKILLS: SKILLS,
    QUESTIONS: QUESTIONS,
    LETTERS: LETTERS,
    cohortSeed: cohortSeed,
    seedSessions: seedSessions,
    seedDemoAttempts: seedDemoAttempts,
    recordDrill: recordDrill,
    mistakeList: mistakeList,
    mistakeDue: mistakeDue,
    riyadhDay: riyadhDay,
    bumpStreak: bumpStreak,
    registerModule: (mod) => { window.QDModules = window.QDModules || []; window.QDModules.push(mod); },
    modules: () => window.QDModules || [],
    BLUEPRINTS: BLUEPRINTS,
    LETTERS: LETTERS,
    ACCOUNTS: ACCOUNTS,
    signIn: signIn,
    signOut: signOut,
    homeFor: homeFor
  };

  /* ================= الإقلاع ================= */
  document.addEventListener('DOMContentLoaded', function () {
    load();
    if (/^#\/(test|drill)/.test(location.hash || '')) location.hash = '#/mock';
    const h = location.hash || '';
    if (!state.session && h === '') location.hash = '#/enter';
    route();
    window.addEventListener('hashchange', route);
    const modal = document.getElementById('modal');
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  });
})();
