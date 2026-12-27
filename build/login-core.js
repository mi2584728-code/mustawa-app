
  /* ======================= منصة «مستوى» — شاشة الدخول ======================= */
  const A = () => window.QDApp;
  const THEME_KEY = 'mustawa_login_theme';
  const $ = (id) => document.getElementById('q-' + id);
  const el = (sel) => document.querySelector('.qlogin ' + sel);

  let timers = [];
  let audioCtx = null;
  let soundEnabled = true;
  let currentRole = 'student';
  let qIdx = 0;
  let score = 0;
  let locked = false;
  let answeredAny = false;
  let nafathTimer = null;

  function clearTimers() {
    timers.forEach((t) => { clearInterval(t); clearTimeout(t); });
    timers = [];
    clearInterval(nafathTimer);
    nafathTimer = null;
  }

  function injectAssets() {
    if (!document.getElementById('qlogin-css')) {
      const st = document.createElement('style');
      st.id = 'qlogin-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    if (!document.getElementById('qlogin-amiri')) {
      const l = document.createElement('link');
      l.id = 'qlogin-amiri';
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap';
      document.head.appendChild(l);
    }
  }

  /* ---------- 1. تنبيه عائم ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const t = $('toast');
    const m = $('toast-msg');
    if (!t || !m) return;
    m.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  /* ---------- 3. نغمة خفيفة (Web Audio) ---------- */
  function playChime(freq, duration) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq || 520, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (duration || 0.09));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (duration || 0.09));
    } catch (e) { /* الصوت اختياري */ }
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    const on = $('icon-sound-on'), off = $('icon-sound-off');
    if (on) on.classList.toggle('hidden', !soundEnabled);
    if (off) off.classList.toggle('hidden', soundEnabled);
    if (soundEnabled) playChime(660, 0.09);
    showToast(soundEnabled ? 'المؤثرات الصوتية مفعّلة' : 'المؤثرات الصوتية مكتومة');
  }

  /* ---------- 4. الوضع الفاتح والداكن ---------- */
  function applyTheme(theme) {
    const root = el('.qlogin') || document.querySelector('.qlogin');
    if (root) root.setAttribute('data-theme', theme);
    const sun = $('icon-sun'), moon = $('icon-moon');
    if (sun) sun.classList.toggle('hidden', theme === 'dark');
    if (moon) moon.classList.toggle('hidden', theme !== 'dark');
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* وضع التصفح الخاص */ }
    if (document.body.classList.contains('qlogin-active')) {
      document.body.style.background = theme === 'dark' ? '#041A14' : '#FBF8F2';
    }
  }

  function toggleTheme() {
    const root = document.querySelector('.qlogin');
    const isDark = root && root.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
    playChime(isDark ? 600 : 420, 0.08);
  }

  /* ---------- 5. مصباح نحاسي متأرجح + اختصار L ---------- */
  function toggleLamp() {
    const root = document.querySelector('.qlogin');
    const pivot = $('lamp-pivot');
    if (!root || !pivot) return;
    root.classList.toggle('lamp-off');
    pivot.classList.remove('lamp-entrance', 'lamp-swinging');
    void pivot.offsetWidth;
    pivot.classList.add('lamp-swinging');
    /* بعد تأرجح السحب يعود المصباح إلى تأرجحه الهادئ */
    const back = () => {
      pivot.classList.remove('lamp-swinging');
      pivot.removeEventListener('animationend', back);
    };
    pivot.addEventListener('animationend', back);
    playChime(root.classList.contains('lamp-off') ? 340 : 580, 0.12);
  }

  /* تأرجح افتتاحي واضح لحظة ظهور الشاشة، ثم يهدأ إلى الحركة المحيطة */
  function startLampEntrance() {
    const pivot = $('lamp-pivot');
    if (!pivot) return;
    pivot.classList.add('lamp-entrance');
    const done = () => {
      pivot.classList.remove('lamp-entrance');
      pivot.removeEventListener('animationend', done);
    };
    pivot.addEventListener('animationend', done);
  }

  /* ---------- 6. تبويبا الدور وحساباتهما ---------- */
  function accountFor(role) {
    const accounts = (A() && A().ACCOUNTS) || {};
    const keys = Object.keys(accounts);
    for (let i = 0; i < keys.length; i += 1) {
      if (accounts[keys[i]].role === role) return { email: keys[i], password: accounts[keys[i]].password, name: accounts[keys[i]].name };
    }
    return null;
  }

  function switchRole(role, silent) {
    currentRole = role === 'teacher' ? 'teacher' : 'student';
    const tabs = $('role-tabs');
    if (tabs) {
      tabs.setAttribute('data-role', currentRole);
      tabs.querySelectorAll('.role-tab-btn').forEach((btn) => {
        const active = btn.getAttribute('data-role') === currentRole;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }
    const isTeacher = currentRole === 'teacher';
    const sub = $('card-sub');
    if (sub) {
      sub.textContent = isTeacher
        ? 'سجّل دخولك لإدارة الاختبارات ومتابعة جاهزية الطلاب'
        : 'سجّل دخولك لمتابعة اختباراتك وتدريبك على القدرات';
    }
    const ss = $('screen-student'), stt = $('screen-teacher');
    if (ss) ss.classList.toggle('hidden', isTeacher);
    if (stt) stt.classList.toggle('hidden', !isTeacher);
    const acc = accountFor(currentRole);
    const idEl = $('id-input');
    if (acc && idEl && !silent) {
      idEl.value = acc.email;
      const pw = $('pwd-input');
      if (pw) pw.value = '';
      setError('');
    }
    updateReadiness();
    if (!silent) playChime(isTeacher ? 540 : 480, 0.08);
  }

  function demoFillRole(role) {
    switchRole(role, true);
    const acc = accountFor(role);
    if (!acc) { showToast('الحساب التجريبي غير متاح في هذه النسخة'); return; }
    const idEl = $('id-input'), pw = $('pwd-input');
    if (idEl) idEl.value = acc.email;
    if (pw) pw.value = acc.password;
    updateReadiness();
    playChime(620, 0.1);
    showToast(role === 'teacher' ? 'حساب معلم تجريبي — جارٍ الدخول' : 'حساب طالب تجريبي — جارٍ الدخول');
    submitLogin();
  }

  /* ---------- 7. مؤشرات الجاهزية وكلمة المرور ---------- */
  function updateReadiness() {
    const idEl = $('id-input'), pw = $('pwd-input');
    if (!idEl || !pw) return;
    /* يبدأ من صفر: بريد صحيح الشكل ٤٠٪، وكلمة مرور بطول حقيقي تكمل الباقي */
    const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(idEl.value.trim());
    const pwLen = Math.min(pw.value.length, 8);
    let pct = 0;
    if (mailOk) pct += 40;
    if (pwLen > 0) pct += Math.round((pwLen / 8) * 60);
    if (!mailOk && pwLen > 0) pct = Math.min(pct, 60);
    const fill = $('readiness-fill'), pill = $('readiness-pill');
    if (fill) fill.style.width = pct + '%';
    if (pill) pill.textContent = pct + '%';
    const len = pw.value.length;
    const bar = $('pwd-bar-fill');
    if (bar) {
      bar.style.width = Math.min(len * 12, 100) + '%';
      bar.style.background = len >= 8 ? '#10B981' : (len >= 4 ? '#D4AF37' : '#F43F5E');
    }
  }

  function togglePassword() {
    const pw = $('pwd-input');
    if (pw) pw.type = pw.type === 'password' ? 'text' : 'password';
  }

  function setError(msg) {
    const e = $('login-error');
    if (!e) return;
    e.textContent = msg || '';
    e.classList.toggle('show', !!msg);
  }

  /* ---------- تسجيل الدخول: نفس الحسابات التجريبية ونفس بوابة المسارات ---------- */
  function submitLogin(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const idEl = $('id-input'), pw = $('pwd-input');
    const email = ((idEl && idEl.value) || '').trim();
    const pass = (pw && pw.value) || '';
    if (!email || !pass) { setError('أدخل البريد الإلكتروني وكلمة المرور.'); return; }
    const api = A();
    if (!api || !api.signIn) { setError('تعذّر الدخول في هذه النسخة.'); return; }
    setError('');
    const res = api.signIn(email, pass);
    if (!res || !res.ok) {
      setError((res && res.error) || 'البريد أو كلمة المرور غير صحيحة.');
      playChime(280, 0.12);
      return;
    }
    /* التبويب يتبع الحساب الذي دخل فعلًا، فلا يبقى تبويب الطالب وحساب المعلم داخلًا */
    if (res.role && res.role !== currentRole) switchRole(res.role, true);
    const btn = $('submit-btn'), txt = $('submit-text'), arrow = $('submit-arrow'), spin = $('submit-spinner');
    if (txt) txt.textContent = 'جارٍ الدخول...';
    if (arrow) arrow.classList.add('hidden');
    if (spin) spin.classList.remove('hidden');
    if (btn) btn.disabled = true;
    playChime(620, 0.1);
    timers.push(setTimeout(() => {
      unmount();
      api.go(api.homeFor ? api.homeFor(res.role) : '#/');
      api.route();
    }, 320));
  }

  /* ---------- 8. بقعة ذهبية تتبع المؤشر + زر مغناطيسي ---------- */
  function wirePointer() {
    const wrap = $('meteor-card-wrap');
    const card = $('login-card');
    if (wrap && card) {
      wrap.addEventListener('mousemove', (e) => {
        const rect = wrap.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');
        const rx = ((y / rect.height) - 0.5) * -5;
        const ry = ((x / rect.width) - 0.5) * 5;
        wrap.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
      });
      wrap.addEventListener('mouseleave', () => { wrap.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
    }
    const btn = $('submit-btn');
    if (btn) {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.08;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
        btn.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0, 0)'; });
    }
  }

  /* ---------- 9. أرقام حقيقية من المنصة ---------- */
  function initTelemetry() {
    const api = A();
    const q = $('stat-questions'), sk = $('stat-skills'), at = $('stat-attempts');
    try {
      const bank = api && api.bank ? api.bank() : [];
      if (q) q.textContent = String(bank.length);
      if (sk) sk.textContent = String((api && api.SKILL_ORDER ? api.SKILL_ORDER.length : 0));
      const st = api && api.state ? api.state() : null;
      if (at) at.textContent = String(((st && st.attempts) || []).length);
    } catch (e) {
      if (q) q.textContent = '—';
      if (sk) sk.textContent = '—';
      if (at) at.textContent = '—';
    }
  }

  /* ---------- 10. تحدي سريع من سؤالين ---------- */
  const QUESTIONS = [
    {
      topic: 'التناظر اللفظي',
      question: 'أي زوج يكمل العلاقة نفسها: «مفتاح : قفل»؟',
      code: 'العلاقة: أداة تفتح ما يقابلها',
      options: ['كلمة مرور : حساب', 'باب : خشب', 'قلم : دفتر'],
      correctIndex: 0,
      explanation: 'المفتاح يفتح القفل، وكلمة المرور تفتح الحساب؛ كلاهما أداة تفتح ما يقابلها.'
    },
    {
      topic: 'استيعاب المقروء',
      question: 'قبل اعتماد إجابة في سؤال استيعاب، ما الخطوة الأدق؟',
      code: 'المراجعة: عُد إلى الجملة التي تحمل المعنى',
      options: ['اختيار أطول خيار', 'العودة إلى الجملة التي تحمل المعنى', 'البحث عن كلمة واحدة وردت في النص'],
      correctIndex: 1,
      explanation: 'الإجابة الصحيحة تُسند إلى الجملة التي تحمل المعنى، لا إلى طول الخيار أو كلمة منفردة.'
    }
  ];

  function renderQuestion() {
    locked = false;
    const q = QUESTIONS[qIdx];
    const label = $('quiz-step-label'), topic = $('quiz-topic'), text = $('quiz-question'), code = $('quiz-code'), fb = $('quiz-feedback'), box = $('quiz-options');
    if (!q || !box) return;
    if (label) label.textContent = 'السؤال ' + (qIdx + 1) + ' من ' + QUESTIONS.length;
    if (topic) topic.textContent = q.topic;
    if (text) text.textContent = q.question;
    /* لا يظهر أي شرح أو تلميح قبل أن يجيب الزائر */
    if (code) { code.textContent = ''; code.classList.add('hidden'); }
    if (fb) fb.textContent = '';
    const replay = $('replay-btn');
    if (replay) replay.classList.toggle('hidden', !answeredAny);
    box.innerHTML = '';
    q.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt';
      b.textContent = opt;
      b.onclick = () => selectAnswer(b, i);
      box.appendChild(b);
    });
  }

  function selectAnswer(btn, idx) {
    if (locked) return;
    locked = true;
    answeredAny = true;
    const replayBtn = $('replay-btn');
    if (replayBtn) replayBtn.classList.remove('hidden');
    const q = QUESTIONS[qIdx];
    const opts = document.querySelectorAll('#q-quiz-options .quiz-opt');
    opts.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correctIndex) b.classList.add('correct');
    });
    const fb = $('quiz-feedback');
    const badge = $('score-badge');
    if (idx === q.correctIndex) {
      score += 1;
      if (badge) badge.innerHTML = '<bdi>' + score + '</bdi> من <bdi>' + QUESTIONS.length + '</bdi>';
      if (fb) { fb.textContent = 'إجابة صحيحة! ' + q.explanation; fb.style.color = '#10B981'; }
      playChime(680, 0.1);
    } else {
      btn.classList.add('wrong');
      if (fb) { fb.textContent = 'إجابة غير صحيحة — ' + q.explanation; fb.style.color = '#F43F5E'; }
      playChime(280, 0.12);
    }
    timers.push(setTimeout(() => {
      if (qIdx < QUESTIONS.length - 1) {
        qIdx += 1;
        renderQuestion();
      } else {
        const body = $('quiz-body'), done = $('quiz-done'), msg = $('quiz-final-msg');
        if (body) body.classList.add('hidden');
        if (done) done.classList.remove('hidden');
        const perfect = score === QUESTIONS.length;
        if (msg) msg.textContent = perfect ? 'ممتاز! أجبت على السؤالين بشكل صحيح' : 'أحسنت! نتيجتك ' + score + ' من ' + QUESTIONS.length;
        if (perfect) {
          const card = $('challenge-card');
          if (card) { card.classList.remove('celebrate-burst'); void card.offsetWidth; card.classList.add('celebrate-burst'); }
          playChime(880, 0.18);
          showToast('علامة كاملة ' + QUESTIONS.length + '/' + QUESTIONS.length + ' في تحدي القدرات السريع');
        }
      }
    }, 1300));
  }

  function resetChallenge() {
    qIdx = 0;
    score = 0;
    answeredAny = false;
    const badge = $('score-badge');
    if (badge) badge.innerHTML = '<bdi>0</bdi> من <bdi>' + QUESTIONS.length + '</bdi>';
    const replay = $('replay-btn');
    if (replay) replay.classList.add('hidden');
    const card = $('challenge-card'), body = $('quiz-body'), done = $('quiz-done');
    if (card) card.classList.remove('celebrate-burst');
    if (body) body.classList.remove('hidden');
    if (done) done.classList.add('hidden');
    renderQuestion();
  }

  /* ---------- 11. نفاذ: عرض تجريبي صريح ---------- */
  function openNafathModal() {
    const m = $('nafath-modal');
    if (!m) return;
    m.classList.remove('hidden');
    ['nafath-step-1', 'nafath-step-2', 'nafath-step-3'].forEach((id, i) => {
      const s = $(id);
      if (s) s.classList.toggle('hidden', i !== 0);
    });
    clearInterval(nafathTimer);
  }
  function closeNafathModal() {
    const m = $('nafath-modal');
    if (m) m.classList.add('hidden');
    clearInterval(nafathTimer);
  }
  function startNafathStep2() {
    const code = $('nafath-code');
    if (code) code.textContent = String(Math.floor(10 + Math.random() * 89));
    const s1 = $('nafath-step-1'), s2 = $('nafath-step-2');
    if (s1) s1.classList.add('hidden');
    if (s2) s2.classList.remove('hidden');
    let t = 60;
    const tm = $('nafath-timer');
    if (tm) tm.textContent = String(t);
    clearInterval(nafathTimer);
    nafathTimer = setInterval(() => {
      t = t > 0 ? t - 1 : 0;
      if (tm) tm.textContent = String(t);
      if (t === 0) clearInterval(nafathTimer);
    }, 1000);
    playChime(580, 0.1);
  }
  function completeNafathStep3() {
    clearInterval(nafathTimer);
    const s2 = $('nafath-step-2'), s3 = $('nafath-step-3');
    if (s2) s2.classList.add('hidden');
    if (s3) s3.classList.remove('hidden');
    playChime(820, 0.16);
  }

  /* ---------- 12. شريط الآيات ---------- */
  const VERSES = [
    '﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾',
    '﴿ يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ﴾',
    '﴿ وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ ﴾',
    '﴿ إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ مَنْ أَحْسَنَ عَمَلًا ﴾'
  ];
  let vIdx = 0;
  function rotateVerse() {
    const text = $('verse-text'), prog = $('verse-progress');
    if (!text || !prog) return;
    prog.style.transition = 'none';
    prog.style.width = '0%';
    timers.push(setTimeout(() => {
      prog.style.transition = 'width 6s linear';
      prog.style.width = '100%';
    }, 40));
    timers.push(setTimeout(() => {
      text.style.opacity = '0';
      timers.push(setTimeout(() => {
        vIdx = (vIdx + 1) % VERSES.length;
        text.textContent = VERSES[vIdx];
        text.style.opacity = '1';
      }, 300));
    }, 5650));
  }

  /* ---------- الترويسة: تحية زمنية وتاريخ هجري وميلادي ---------- */
  function initHeaderMeta() {
    const now = new Date();
    const hour = now.getHours();
    const g = $('time-greeting');
    if (g) g.textContent = hour < 12 ? 'صباح النشاط' : (hour < 17 ? 'طاب يومك' : 'مساء الإنجاز');
    const d = $('dual-date');
    if (!d) return;
    try {
      const hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
      const greg = new Intl.DateTimeFormat('ar-SA', { day: 'numeric', month: 'short', year: 'numeric' }).format(now);
      d.textContent = hijri + '  •  ' + greg;
    } catch (e) {
      d.textContent = now.toLocaleDateString('ar-SA');
    }
  }

  /* ---------- التركيب ---------- */
  function render() {
    const host = document.getElementById('enter-body');
    if (!host) return;
    clearTimers();
    injectAssets();
    document.body.classList.add('qlogin-active');
    let theme = 'light';
    try { theme = localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { theme = 'light'; }
    host.innerHTML = '<div class="qlogin" data-theme="' + (theme === 'dark' ? 'dark' : 'light') + '">' + HTML + '</div>';
    const root = document.querySelector('.qlogin');
    if (root) root.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    applyTheme(theme === 'dark' ? 'dark' : 'light');

    initHeaderMeta();
    initTelemetry();
    renderQuestion();
    rotateVerse();
    timers.push(setInterval(rotateVerse, 6000));
    wirePointer();
    switchRole('student', true);
    startLampEntrance();
    const idEl = $('id-input');
    if (idEl) {
      idEl.value = '';
      idEl.addEventListener('input', updateReadiness);
    }
    const pwEl = $('pwd-input');
    if (pwEl) {
      pwEl.addEventListener('input', updateReadiness);
      pwEl.addEventListener('keyup', (e) => {
        const c = $('caps-warn');
        if (c) c.classList.toggle('show', !!(e.getModifierState && e.getModifierState('CapsLock')));
      });
    }
    updateReadiness();
  }

  function unmount() {
    clearTimers();
    document.body.classList.remove('qlogin-active');
    document.body.style.background = '';
  }

  /* اختصارات لوحة المفاتيح: L للمصباح، Enter ينتقل إلى كلمة المرور */
  document.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('qlogin-active')) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea') {
      if (e.key === 'Enter' && e.target && e.target.id === 'q-id-input') {
        const pw = $('pwd-input');
        if (pw) { e.preventDefault(); pw.focus(); }
      }
      return;
    }
    if (e.key === 'l' || e.key === 'L' || e.key === 'م') toggleLamp();
  });

  /* مغادرة شاشة الدخول بأي طريق ترفع غلاف الصفحة */
  window.addEventListener('hashchange', () => {
    if (location.hash.indexOf('#/enter') !== 0) unmount();
  });

  window.QDLogin = {
    render: render,
    unmount: unmount,
    switchRole: switchRole,
    demoFillRole: demoFillRole,
    toggleSound: toggleSound,
    toggleTheme: toggleTheme,
    toggleLamp: toggleLamp,
    togglePassword: togglePassword,
    handleLogin: submitLogin,
    submitLogin: submitLogin,
    showToast: showToast,
    openNafathModal: openNafathModal,
    closeNafathModal: closeNafathModal,
    startNafathStep2: startNafathStep2,
    completeNafathStep3: completeNafathStep3,
    resetChallenge: resetChallenge
  };
