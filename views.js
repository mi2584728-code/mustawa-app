/* منصة «مستوى» — شاشات النتيجة والتدريب ولوحة المعلم والحصص المباشرة والاشتراك. */
(function () {
  'use strict';

  const A = window.QDApp;
  const { esc, pct, clamp, skillStats, readinessOf, fmtTime, fmtDay, sessionStatus } = A;
  const SKILLS = A.SKILLS;
  const SKILL_ORDER = A.SKILL_ORDER;
  const LETTERS = A.LETTERS;
  const $ = (s) => document.querySelector(s);
  const bank = () => A.bank();
  const st = () => A.state();

  /* ================= الأيقونات: مجموعة واحدة، شبكة 24، سماكة 1.75 ================= */
  const ICON_PATHS = {
    /* مجموعة واحدة: شبكة 24، سماكة 1.75، أطراف دائرية، currentColor */
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8" fill="currentColor" stroke="none"/>',
    chart: '<path d="M4 20V6.5"/><path d="M4 20h16"/><rect x="7.5" y="13" width="3" height="4.5" rx="1"/><rect x="12.5" y="9.5" width="3" height="8" rx="1"/><rect x="17" y="11" width="3" height="6.5" rx="1"/>',
    loop: '<path d="M4.5 11a7.5 7.5 0 0 1 12.6-4.4L20 9"/><path d="M20 4.5V9h-4.5"/><path d="M19.5 13a7.5 7.5 0 0 1-12.6 4.4L4 15"/><path d="M4 19.5V15h4.5"/>',
    board: '<rect x="3.5" y="4.5" width="17" height="12.5" rx="2"/><path d="M12 17v3M8.5 20h7"/><path d="M7.5 12.5l2.5-3 2 2.5 2-3.5 2.5 4"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="14.5" r="1.2" fill="currentColor" stroke="none"/>',
    bookmark: '<path d="M6.5 4.5h11a1.5 1.5 0 0 1 1.5 1.5v14l-7-4-7 4V6a1.5 1.5 0 0 1 1.5-1.5Z"/>',
    bell: '<path d="M18 15.5V11a6 6 0 1 0-12 0v4.5L4.5 18h15Z"/><path d="M10 21h4"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4.5 17.5 10 12l4 4 2.5-2.5 3 3"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M3.5 13.5h17M12 9v11.5"/><path d="M12 9c-1.6-3-6-3.4-6-1s4.4 1 6 1Zm0 0c1.6-3 6-3.4 6-1s-4.4 1-6 1Z"/>',
    share: '<path d="M12 4v11"/><path d="M8.5 7.5 12 4l3.5 3.5"/><path d="M5.5 13v5.5a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V13"/>',
    spark: '<path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.5 10.1 12.8 4.5 10.9 10.1 9Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',
    mada: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/>',
    apple: '<path d="M15.5 3.5c.2 1.6-.5 3-1.5 4-.9.9-2.2 1.4-3.4 1.3-.2-1.6.6-3 1.5-3.9 1-1 2.3-1.5 3.4-1.4Z"/><path d="M12 9.5c1.5 0 2.3.7 3.3.7 1 0 2.2-.8 3.2-.8 1.6 0 2.6 1.7 2.6 3.3 0 2.6-1.9 6.3-3.6 6.3-.9 0-1.4-.6-2.4-.6s-1.6.6-2.4.6c-1.7 0-3.9-3.9-3.9-6.6 0-2.2 1.5-3.6 3.2-3.6Z"/>',
    stc: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1 1 2.1 1.5 3.5 1.5s2.4-.5 3.4-1.4"/><path d="M9 10.5h6"/>'
  };


  function icon(name, cls) {
    const d = ICON_PATHS[name];
    if (!d) return '';
    return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>';
  }

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };

  /* روابط المشاركة يجب أن تشير دائمًا إلى الموقع المنشور، لا إلى خادم تطوير محلي. */
  const CANONICAL_SITE = 'https://mi2584728-code.github.io/mustawa-app/';
  function siteBase() {
    const h = location.hostname;
    const dev = !h || h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0' || location.protocol === 'file:';
    return dev ? CANONICAL_SITE : location.origin + location.pathname;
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
  /* صيغة الجر: «من سؤال واحد / من سؤالين / من ٣ أسئلة» */
  const fromQ = (n) => {
    const x = Math.abs(n) % 100;
    if (n === 1) return 'من سؤال واحد';
    if (n === 2) return 'من سؤالين';
    if (x >= 3 && x <= 10) return 'من ' + n + ' أسئلة';
    return 'من ' + n + ' سؤالًا';
  };
  const S_FORMS = { one: 'طالب واحد', two: 'طالبان', few: 'طلاب', many: 'طالبًا' };
  const barClass = (v) => (v < 60 ? ' bad' : (v < 75 ? ' warn' : ''));
  const isTeacher = () => !!((st().session || {}).role === 'teacher');

  /* ================= شاشة النتيجة ================= */
  function renderResult(attemptId) {
    const a = (st().attempts || []).find((x) => x.id === attemptId) || (st().attempts || [])[(st().attempts || []).length - 1];
    if (!a) { A.go('#/mock'); return; }
    const per = a.perSkill || {};
    const rows = SKILL_ORDER.filter((s) => per[s]).map((s) => ({ s: s, c: per[s].c, t: per[s].t, v: pct(per[s].c, per[s].t) }));
    const ranked = rows.slice().sort((x, y) => x.v - y.v);
    const weak = ranked.slice(0, 3);

    const secRows = (a.sections || []).map((sec, si) => {
      const items = (a.items || []).filter((it) => it.section === si);
      if (!items.length) return '';
      const c = items.filter((it) => it.choice != null && it.choice === it.correct).length;
      const v = pct(c, items.length);
      return '<div class="skill-row"><span class="name">' + esc(sec.name) + '</span>' +
        '<span class="bar' + barClass(v) + '"><i style="width:' + v + '%"></i></span>' +
        '<span class="pct">' + c + ' من ' + items.length + '</span></div>';
    }).join('');

    const t = a.timeUsed || 0;
    const timeText = Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60);

    const dial = '<div class="score-dial">' +
      '<svg class="ring-svg" viewBox="0 0 240 240" role="img" aria-label="درجتك التقديرية">' +
        '<defs><linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#7fd6a8"/><stop offset="100%" stop-color="#CFE9D8"/></linearGradient></defs>' +
        '<circle cx="120" cy="120" r="104" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="14"/>' +
        '<circle class="ring-progress" cx="120" cy="120" r="104" fill="none" stroke="url(#scoreGrad)" stroke-width="14" stroke-linecap="round"' +
          ' stroke-dasharray="653.5" stroke-dashoffset="653.5" data-target="' + (653.5 * (1 - Math.max(0, Math.min(100, a.score)) / 100)).toFixed(1) + '"' +
          ' transform="rotate(-90 120 120)"/>' +
      '</svg>' +
      '<div class="score-dial-val"><b>' + a.score + '</b><span dir="ltr">/100</span></div>' +
    '</div>';

    const revCards = [];
    (a.items || []).forEach((it, i) => {
      const q = bank().find((x) => x.id === it.qid);
      if (!q) return;
      const ok = it.choice != null && it.choice === q.a;
      revCards.push({ ok: ok, html: '<div class="card" style="margin-bottom:10px;padding:14px">' +
        '<div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip grey">سؤال ' + (i + 1) + '</span>' +
        '<span class="chip">' + esc(it.skill) + '</span>' +
        (ok ? '<span class="chip ok">صحيحة</span>' : '<span class="chip bad">' + (it.choice == null ? 'متروكة' : 'خاطئة') + '</span>') + '</div>' +
        '<div class="q-text" style="font-size:var(--fs-small);margin-top:8px">' + esc(q.q) + '</div>' +
        '<div class="small" style="margin-top:8px;color:' + (ok ? 'var(--ok)' : 'var(--bad)') + '"><b>اخترت:</b> ' + (it.choice == null ? 'لم تُجب عن هذا السؤال' : esc(q.opts[it.choice])) + '</div>' +
        (ok ? '' : '<div class="small" style="margin-top:4px;color:var(--ok)"><b>الصحيحة:</b> ' + esc(q.opts[q.a]) + '</div>') +
        (q.exp ? '<div class="tiny muted" style="margin-top:6px;line-height:1.9">' + esc(q.exp) + '</div>' : '') +
      '</div>' });
    });
    const revWrong = revCards.filter((x) => !x.ok);
    const revHead = '<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
      '<span class="chip ok">' + a.correct + ' صحيحة</span>' +
      '<span class="chip bad">' + (a.total - a.correct) + ' خاطئة أو متروكة</span></div>';
    const revBlock = revWrong.length
      ? '<div class="row" style="gap:8px;margin-bottom:10px" id="rev-tabs">' +
          '<button class="btn sm" data-rev="wrong" aria-pressed="true">أخطائي (' + revWrong.length + ')</button>' +
          '<button class="btn sm ghost" data-rev="all" aria-pressed="false">كل الأسئلة (' + revCards.length + ')</button></div>' +
        '<div id="rev-wrong">' + revWrong.map((x) => x.html).join('') + '</div>' +
        '<div id="rev-all" style="display:none">' + revCards.map((x) => x.html).join('') + '</div>'
      : '<div class="small muted" style="margin-bottom:10px">كل أسئلة هذه المحاولة صحيحة.</div>' + revCards.map((x) => x.html).join('');

    const html = '' +
      '<div class="score-hero-card">' +
        '<div class="chip glass-chip">' + (a.kind === 'quick' ? 'اختبار سريع' : 'اختبار كامل') + ' · ' + (a.reason === 'time' ? 'تسليم تلقائي بانتهاء الوقت' : 'تسليم يدوي') + '</div>' +
        dial +
        '<div class="score-cap">درجة تقديرية على مقياس 100 — ليست درجة قياس الرسمية</div>' +
        '<div class="score-chips">' +
          '<span class="glass-chip">' + a.correct + ' صحيحة</span>' +
          '<span class="glass-chip">' + (a.total - a.correct) + ' خاطئة أو متروكة</span>' +
          '<span class="glass-chip">الوقت ' + timeText + '</span>' +
        '</div>' +
        '<div class="score-actions">' +
          '<a class="btn solid-light" href="#/mock">اختبار جديد</a>' +
          '<a class="btn glass" href="#/mistakes">بنك أخطائي</a>' +
          '<a class="btn glass" href="#/">الرئيسية</a>' +
        '</div>' +
      '</div>' +

      '<div class="lvl2"><div class="card-head"><h2>أداؤك حسب القسم</h2></div>' + secRows + '</div>' +

      '<h2 class="section-title">نقاط الضعف — من الأضعف</h2>' +
      (weak.length ? weak.map((w, i) =>
        '<div class="weak-card lvl2">' +
          '<span class="weak-accent' + (w.v < 60 ? ' bad' : '') + '"></span>' +
          '<div class="weak-main">' +
            '<div class="weak-top"><b>' + w.s + '</b><span class="weak-pct">' + w.v + '<small>٪</small></span></div>' +
            '<div class="bar' + barClass(w.v) + '"><i style="width:' + w.v + '%"></i></div>' +
            '<div class="weak-foot"><span class="tiny muted">' + w.c + ' صحيحة من ' + w.t + '</span>' +
              '<button class="btn sm ghost" data-drill="' + esc(w.s) + '">تدرّب على ' + w.s + '</button></div>' +
          '</div>' +
        '</div>').join('')
        : '<div class="lvl1 small muted">لا توجد بيانات كافية بعد.</div>') +

      '<h2 class="section-title">كل المهارات في هذه المحاولة</h2>' +
      '<div class="lvl2">' +
        rows.slice().sort((x, y) => y.v - x.v).map((r) =>
          '<div class="skill-row"><span class="name">' + r.s + '</span>' +
          '<span class="bar' + barClass(r.v) + '"><i style="width:' + r.v + '%"></i></span>' +
          '<span class="pct">' + r.v + '٪</span></div>').join('') +
      '</div>' +

      '<h2 class="section-title">راجع أسئلتك سؤالًا بسؤال</h2>' + revHead + revBlock +

      '<div class="lvl1"><div class="row"><span class="grow small muted">حُفظت هذه المحاولة باسم «' + esc(a.student) + '» وظهرت في لوحة المعلم.</span>' +
      '<a class="btn sm ghost" href="#/teacher">لوحة المعلم</a></div></div>';

    $('#result-body').innerHTML = html;
    $('#result-body').querySelectorAll('[data-drill]').forEach((b) => {
      b.onclick = () => startDrill(b.getAttribute('data-drill'));
    });
    const revTabs = $('#result-body #rev-tabs');
    if (revTabs) {
      revTabs.querySelectorAll('[data-rev]').forEach((b) => {
        b.onclick = () => {
          const which = b.getAttribute('data-rev');
          revTabs.querySelectorAll('[data-rev]').forEach((x) => {
            const on = x === b;
            x.classList.toggle('ghost', !on);
            x.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          const w = $('#result-body #rev-wrong'), al = $('#result-body #rev-all');
          if (w) w.style.display = which === 'wrong' ? '' : 'none';
          if (al) al.style.display = which === 'all' ? '' : 'none';
        };
      });
    }
    const rp = $('#result-body .ring-progress');
    if (rp) setTimeout(() => { rp.style.strokeDashoffset = rp.getAttribute('data-target'); }, 120);
  }

  /* ================= التدريب على مهارة ================= */
  const drill = { active: false, skill: '', items: [], idx: 0, answered: false, correct: 0, choice: null };

  function startDrill(skill, list, label) {
    const pool = list && list.length ? list : bank().filter((q) => q.skill === skill);
    if (!pool.length) {
      A.openModal('<h3>لا توجد أسئلة بعد</h3><p class="small muted">لم تُضف أسئلة لهذه المهارة. أضف سؤالًا من لوحة المعلم.</p><div style="margin-top:12px"><button class="btn block" onclick="document.getElementById(\'modal\').classList.remove(\'open\')">حسنًا</button></div>');
      return;
    }
    drill.active = true;
    drill.skill = skill;
    drill.label = label || skill;
    drill.results = {};
    const cap = list && list.length ? 10 : 6;
    drill.items = shuffle(pool).slice(0, Math.min(cap, pool.length)).map((q) => ({ q: q, order: shuffle([0, 1, 2, 3]) }));
    drill.idx = 0;
    drill.answered = false;
    drill.correct = 0;
    drill.choice = null;
    A.go('#/drill');
    A.route();
    renderDrill();
  }

  function renderDrill() {
    if (!drill.active) { A.go('#/mock'); return; }
    const it = drill.items[drill.idx];
    if (!it) { finishDrill(); return; }
    const q = it.q;

    const opts = it.order.map((orig, pos) => {
      let cls = '';
      if (drill.answered) {
        if (orig === q.a) cls = ' correct';
        else if (orig === drill.choice) cls = ' wrong';
      } else if (orig === drill.choice) cls = ' selected';
      return '<button class="opt' + cls + '" data-opt="' + orig + '"' + (drill.answered ? ' disabled' : '') + '><span class="k">' + LETTERS[pos] + '</span><span>' + esc(q.opts[orig]) + '</span></button>';
    }).join('');

    let extra = '';
    if (q.passage && window.QD.PASSAGES[q.passage]) {
      const p = window.QD.PASSAGES[q.passage];
      extra = '<div class="passage"><b>«' + p.title + '»</b>' + p.text + '</div>';
    }
    if (q.table && window.QD.TABLES[q.table]) {
      const t = window.QD.TABLES[q.table];
      extra = '<div class="datatable"><table><caption>' + t.caption + '</caption><thead><tr>' + t.head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
        t.rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    }

    let whyNote = '';
    if (drill.answered && drill.choice != null && drill.choice !== q.a && q.why && q.why[drill.choice]) {
      whyNote = '<div class="small" style="margin-top:8px"><b>لماذا الخيار الذي اخترته غير صحيح:</b> ' + esc(q.why[drill.choice]) + '</div>';
    }
    const explain = drill.answered
      ? '<div class="explain"><b>' + (drill.choice === q.a ? 'إجابة صحيحة.' : 'الإجابة الصحيحة: ' + esc(q.opts[q.a]) + '.') + '</b> ' + esc(q.exp) + whyNote + '</div>'
      : '';

    $('#drill-body').innerHTML = '' +
      '<div class="test-head">' +
        '<span class="chip">تدريب</span><span class="small muted">' + esc(drill.label || drill.skill) + '</span>' +
        '<span style="flex:1"></span><span class="chip grey">السؤال ' + (drill.idx + 1) + ' من ' + drill.items.length + '</span>' +
      '</div>' +
      '<div class="progress-line"><i style="width:' + (drill.idx / drill.items.length * 100) + '%"></i></div>' +
      '<div class="q-card">' +
        extra +
        '<div class="q-text">' + esc(q.q) + '</div>' +
        '<div class="opts">' + opts + '</div>' +
        explain +
        '<div class="test-actions">' +
          '<button class="btn ghost" id="drill-exit">إنهاء التدريب</button>' +
          '<button class="btn" id="drill-next"' + (drill.answered ? '' : ' disabled') + '>' + (drill.idx === drill.items.length - 1 ? 'عرض النتيجة' : 'السؤال التالي') + '</button>' +
        '</div>' +
      '</div>';

    $('#drill-body').querySelectorAll('[data-opt]').forEach((b) => {
      b.onclick = () => {
        if (drill.answered) return;
        drill.choice = Number(b.getAttribute('data-opt'));
        drill.answered = true;
        drill.results = drill.results || {};
        drill.results[q.id] = drill.choice === q.a;
        if (drill.choice === q.a) drill.correct += 1;
        renderDrill();
      };
    });
    $('#drill-next').onclick = () => { drill.idx += 1; drill.answered = false; drill.choice = null; renderDrill(); };
    $('#drill-exit').onclick = () => { drill.active = false; A.go('#/'); };
  }

  function finishDrill() {
    const total = drill.items.length;
    const correct = drill.correct;
    st().drills = (st().drills || []).concat([{ skill: drill.skill, correct: correct, total: total, at: Date.now() }]);
    const okIds = [], badIds = [];
    Object.keys(drill.results || {}).forEach((id) => { (drill.results[id] ? okIds : badIds).push(id); });
    if (A.recordDrill) A.recordDrill(drill.skill, okIds, badIds);
    A.persist();
    const v = pct(correct, total);
    A.openModal('<h3>انتهى التدريب</h3>' +
      '<p class="small muted">' + drill.skill + '</p>' +
      '<div class="score-hero" style="padding:14px 0"><div class="big">' + v + '<small>٪</small></div><div class="cap">' + correct + ' من ' + total + '</div></div>' +
      '<div class="bar' + barClass(v) + '" style="margin-bottom:14px"><i style="width:' + v + '%"></i></div>' +
      '<div style="display:grid;gap:8px"><button class="btn block" id="drill-again">تدريب آخر على ' + drill.skill + '</button>' +
      '<a class="btn ghost block" href="#/">العودة للرئيسية</a></div>');
    const again = document.getElementById('drill-again');
    if (again) again.onclick = () => { A.closeModal(); startDrill(drill.skill); };
    drill.active = false;
  }

  /* ================= لوحة المعلم ================= */
  function cohort() {
    const attempts = st().attempts || [];
    const groups = {};
    attempts.forEach((a) => {
      const name = String(a.student || st().student || 'طالب تجريبي').trim() || 'طالب تجريبي';
      if (!groups[name]) groups[name] = [];
      groups[name].push(a);
    });
    const real = Object.keys(groups).map((name) => {
      const mine = groups[name];
      const per = skillStats(mine);
      const clean = {};
      const counts = {};
      mine.forEach((a) => (a.items || []).forEach((it) => { counts[it.skill] = (counts[it.skill] || 0) + 1; }));
      SKILL_ORDER.forEach((s) => { if (per[s] != null) clean[s] = per[s]; });
      return {
        name: name,
        readiness: readinessOf(mine),
        attempts: mine.length,
        per: clean,
        counts: counts,
        last: Math.max.apply(null, mine.map((a) => a.endedAt || 0)),
        seed: false
      };
    }).sort((a, b) => b.readiness - a.readiness);
    const demo = (st().cohort || []).map((c) => ({ name: c.name, readiness: c.readiness, attempts: c.attempts, per: c.per, seed: true }))
      .sort((a, b) => b.readiness - a.readiness);
    return real.concat(demo);
  }

  /* قاعدة واحدة لأضعف مهارة: تُقرأ بنفس الترتيب في كل الشاشات،
     وتُرفق بعدد الأسئلة التي قاستها حتى لا يُقرأ «0٪» على أنه حكم نهائي. */
  function weakestOf(per, counts) {
    let best = null;
    SKILL_ORDER.forEach((s) => {
      const v = (per || {})[s];
      if (v == null) return;
      if (!best || v < best.v) best = { s: s, v: v, t: (counts && counts[s]) || 0 };
    });
    return best;
  }

  function classCounts(list) {
    const out = {};
    SKILL_ORDER.forEach((s) => { out[s] = 0; });
    list.forEach((c) => SKILL_ORDER.forEach((s) => { out[s] += (c.counts && c.counts[s]) || 0; }));
    return out;
  }

  function classSkills(list) {
    const acc = {};
    SKILL_ORDER.forEach((s) => { acc[s] = { sum: 0, n: 0 }; });
    list.forEach((c) => Object.keys(c.per || {}).forEach((s) => {
      if (c.per[s] == null) return;
      if (!acc[s]) acc[s] = { sum: 0, n: 0 };
      acc[s].sum += c.per[s];
      acc[s].n += 1;
    }));
    const out = {};
    SKILL_ORDER.forEach((s) => { out[s] = acc[s].n ? Math.round(acc[s].sum / acc[s].n) : null; });
    return out;
  }

  function renderTeacher() {
    const list = cohort();
    const real = list.filter((c) => !c.seed);
    const demo = list.filter((c) => c.seed);
    const basis = real.length ? real : demo;
    const skills = classSkills(basis);
    /* الأرقام الكبيرة من الطلاب الحقيقيين فقط؛ لا تُخلط ببيانات العرض أبدًا. */
    const avgReady = real.length ? Math.round(real.reduce((n, c) => n + c.readiness, 0) / real.length) : null;
    const demoAvg = demo.length ? Math.round(demo.reduce((n, c) => n + c.readiness, 0) / demo.length) : 0;
    const skillCounts = classCounts(basis);
    const weakest = real.length ? weakestOf(classSkills(real), classCounts(real)) : null;
    const demoWeakest = demo.length ? weakestOf(classSkills(demo), classCounts(demo)) : null;
    const totalAttempts = real.reduce((n, c) => n + c.attempts, 0);
    const demoAttempts = demo.reduce((n, c) => n + c.attempts, 0);
    const myName = String(st().student || '').trim();
    const asStudent = ((st().session || {}).role === 'student');
    const bankList = bank();

    const skillBars = SKILL_ORDER.map((s) => {
      const v = skills[s];
      return '<div class="skill-row"><span class="name">' + s + '</span>' +
        '<span class="bar' + (v == null ? '' : barClass(v)) + '"><i style="width:' + (v || 0) + '%"></i></span>' +
        '<span class="pct">' + (v == null ? '—' : v + '٪') + '</span></div>';
    }).join('');

    const rows = list.map((c, i) => {
      const w = weakestOf(c.per, c.counts);
      return '<div class="student-row">' +
        '<span class="rank' + (i < 3 ? ' top' : '') + '">' + (i + 1) + '</span>' +
        '<span class="who"><b>' + esc(c.name) + '</b>' +
          (c.seed ? ' <span class="chip grey">عرض</span>' : (asStudent && myName && c.name === myName ? ' <span class="chip gold">أنت</span>' : '')) +
        '<div class="tiny muted">أضعف: ' + (w ? w.s + ' · ' + w.v + '٪' + (w.t ? ' ' + fromQ(w.t) : '') : 'لا بيانات') + '</div></span>' +
        '<span class="ready"><b>' + c.readiness + '</b><span class="bar"><i style="width:' + c.readiness + '%"></i></span>' +
        '<span class="tiny muted">' + c.attempts + ' محاولة</span>' +
        '<button class="skill-btn" data-parent="' + i + '" style="margin-top:4px">رابط ولي الأمر</button></span>' +
        '</div>';
    }).join('');

    const sessions = (st().sessions || []).slice().sort((a, b) => a.start - b.start);

    const html = '' +
      '<header class="page-shell">' +
        '<span class="eyebrow">لوحة المعلم</span>' +
        '<h1>صفّك اليوم</h1>' +
        '<p class="page-sub">أ. عبدالرحمن الزهراني · القدرات · ' + arN(real.length, S_FORMS) + (demo.length ? ' · و' + arN(demo.length, S_FORMS) + ' للعرض' : '') + '</p>' +
        '<div class="demo-line">نسخة تجريبية — الطلاب المعروضون بعلامة «عرض» بيانات تجريبية، ولا تُحتسب في الأرقام الكبيرة. كل رقم كبير هنا من محاولات حقيقية.</div>' +
        '<div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">' +
          '<a class="btn sm" href="#/exam-wizard">اختبار جديد</a>' +
          '<a class="btn sm soft" href="#/exams">اختباراتي</a>' +
          '<a class="btn sm soft" href="#/school">لوحة المركز</a>' +
          '<a class="btn sm soft" href="#/daily-question">سؤال اليوم</a>' +
          '<a class="btn sm ghost" href="#/upload-question">سؤال من صورة</a>' +
          '<a class="btn sm ghost" href="#/worksheet">ورقة عمل للطباعة</a>' +
          '<button class="btn sm ghost" id="seed-demo">عبّئ بيانات العرض</button>' +
        '</div>' +
      '</header>' +

      '<div class="grid kpis" style="margin-top:12px">' +
        '<div class="kpi"><div class="label">الطلاب</div><div class="value">' + real.length + '</div>' +
          (demo.length ? '<div class="tiny muted" style="margin-top:3px;line-height:1.5"><span dir="ltr">+' + demo.length + '</span> طلاب للعرض</div>' : '') + '</div>' +
        '<div class="kpi"><div class="label">متوسط الجاهزية</div><div class="value">' + (avgReady == null ? '—' : avgReady) + (avgReady == null ? '' : '<small class="kpi-den" dir="ltr">/100</small>') + '</div>' +
          (demo.length ? '<div class="tiny muted" style="margin-top:3px;line-height:1.5">للعرض <span dir="ltr">' + demoAvg + '/100</span></div>' : '') +
          '<div class="tiny muted" style="margin-top:2px;line-height:1.5">' + (avgReady == null ? 'لا محاولات حقيقية بعد' : 'من درجة آخر ٣ محاولات لكل طالب') + '</div></div>' +
        '<div class="kpi"><div class="label">اختبارات مسجّلة</div><div class="value">' + totalAttempts + '</div>' +
          (demoAttempts ? '<div class="tiny muted" style="margin-top:3px;line-height:1.5"><span dir="ltr">+' + demoAttempts + '</span> للعرض</div>' : '') + '</div>' +
        '<div class="kpi"><div class="label">أضعف مهارة في الصف</div><div class="value" style="font-size:var(--fs-body)">' + (weakest ? weakest.s : '—') + '</div>' +
          (weakest
            ? '<div class="tiny muted" style="margin-top:3px;line-height:1.5">' + (weakest.t ? fromQ(weakest.t) : '') + '</div>'
            : '<div class="tiny muted" style="margin-top:3px;line-height:1.5">' + (demoWeakest ? 'بيانات العرض: ' + demoWeakest.s : 'لا محاولات حقيقية بعد') + '</div>') + '</div>' +
      '</div>' +

      '<div class="card" style="margin-top:12px">' +
        '<div class="card-head"><h2>الطلاب مرتّبين بالجاهزية</h2><span class="spacer"></span><span class="chip grey">تحديث لحظي</span></div>' +
        '<div class="student-list">' + rows + '</div>' +
        '<div class="tiny muted" style="margin-top:8px">كل اختبار يسجّله الطالب في المتصفح يظهر هنا مباشرة. البيانات المحفوظة على المتصفح فقط في هذه النسخة.</div>' +
        '<div class="notice" style="margin-top:10px">زر «عبّئ بيانات العرض» يملأ الصف بطلاب تجريبيين معلَّمين «عرض» فقط — لا يُنشئ طلابًا حقيقيين، ولا يدخلون في الأرقام الكبيرة. استخدمه قبل عرض على متصفح جديد.</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><h2>تقرير الصف برابط واحد</h2><span class="spacer"></span><span class="chip">بلا أسماء</span></div>' +
        '<div class="small muted">رابط واحد لمدير المركز أو لولي الأمر: عدد الطلاب، متوسط الجاهزية، وأضعف مهارة — دون أسماء أو أرقام.</div>' +
        '<div class="row" style="margin-top:10px"><button class="btn sm" id="make-report">إنشاء رابط التقرير</button></div>' +
        '<div id="report-out" style="margin-top:10px"></div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><h2>متوسط الصف حسب المهارة</h2><span class="spacer"></span>' + (real.length ? '' : '<span class="chip grey">بيانات العرض</span>') + '</div>' +
        skillBars +
        (weakest ? '<div class="notice" style="margin-top:10px">أضعف مهارة في الصف الآن: <b>' + weakest.s + '</b> بمتوسط ' + weakest.v + '٪' + (weakest.t ? ' ' + fromQ(weakest.t) : '') + '. اقتراح: حصة مباشرة قصيرة عليها ثم تدريب موجّه لكل طالب.</div>' : '') +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><h2>الحصص المباشرة</h2><span class="spacer"></span><button class="btn sm soft" id="schedule-toggle">جدولة حصة</button></div>' +
        '<div id="schedule-form" style="display:none">' +
          '<label class="field"><span>عنوان الحصة</span><input id="s-title" type="text" placeholder="مثال: مراجعة الخطأ السياقي"></label>' +
          '<label class="field"><span>المهارة</span><select id="s-skill">' + SKILL_ORDER.map((s) => '<option>' + s + '</option>').join('') + '</select></label>' +
          '<div class="grid two">' +
            '<label class="field"><span>التاريخ</span><input id="s-date" type="date" value="' + new Date().toISOString().slice(0, 10) + '"></label>' +
            '<label class="field"><span>الوقت (بتوقيت الرياض)</span><input id="s-time" type="time" value="18:00"></label>' +
          '</div>' +
          '<label class="field"><span>المدة بالدقائق</span><input id="s-min" type="number" min="15" max="180" value="60"></label>' +
          '<button class="btn block" id="s-save">أضف الحصة</button>' +
        '</div>' +
        sessions.map((s) => {
          const status = sessionStatus(s);
          return '<div class="skill-row"><span class="name">' + esc(s.title) +
            '<div class="tiny muted">' + fmtDay(s.start) + ' · ' + fmtTime(s.start) + ' · ' + s.minutes + ' دقيقة · ' + esc(s.teacher) + '</div></span>' +
            (status === 'live' ? '<span class="chip bad">جارية الآن</span>' : (status === 'ended' ? '<span class="chip grey">انتهت</span>' : (status === 'ready' ? '<span class="chip gold">جاهزة للبدء</span>' : '<span class="chip">قادمة</span>'))) +
            '<a class="btn sm ghost" href="#/room/' + s.id + '">' + (status === 'live' ? 'ادخل' : 'المعاينة') + '</a></div>';
        }).join('') +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><h2>بنك الأسئلة</h2><span class="spacer"></span><span class="chip">' + arN(bankList.length, Q_FORMS) + '</span><button class="btn sm" id="add-q">إضافة سؤال</button></div>' +
        '<div class="row" style="gap:6px;margin-bottom:6px" id="bank-filter">' +
          '<button class="skill-btn" data-filter="">الكل</button>' +
          SKILL_ORDER.map((s) => '<button class="skill-btn" data-filter="' + esc(s) + '">' + s + '</button>').join('') +
        '</div>' +
        '<div id="bank-list"></div>' +
      '</div>';

    $('#teacher-body').innerHTML = html;

    const seedBtn = $('#teacher-body #seed-demo');
    if (seedBtn) seedBtn.onclick = () => {
      st().cohort = A.cohortSeed();
      A.persist();
      renderTeacher();
      window.scrollTo(0, 0);
    };

    $('#teacher-body').querySelectorAll('[data-parent]').forEach((b) => {
      b.onclick = () => {
        const c = list[Number(b.getAttribute('data-parent'))];
        if (!c) return;
        const url = studentReportLink(c);
        A.openModal('<h3>رابط ولي الأمر — ' + esc(c.name) + '</h3>' +
          '<p class="small muted">يفتح تقريرًا لهذا الطالب وحده: الجاهزية، المهارات، وأضعف مهارة. لا أسماء أخرى ولا بقية المنصة.</p>' +
          '<div class="link-box" style="margin-top:10px"><input id="parent-url" type="text" readonly dir="ltr" style="text-align:left" value="' + esc(url) + '"></div>' +
          '<div class="tiny muted" style="margin-top:6px;word-break:break-all" dir="ltr">' + esc(url) + '</div>' +
          '<div class="row" style="margin-top:10px"><button class="btn sm" id="copy-parent">انسخ الرابط</button>' +
          '<a class="btn sm ghost" href="' + esc(url) + '" target="_blank" rel="noopener">افتحه</a></div>');
        const cp = $('#copy-parent');
        if (cp) cp.onclick = (e) => copyText(url, e.currentTarget);
      };
    });

    renderBank('');

    $('#bank-filter').querySelectorAll('[data-filter]').forEach((b) => {
      b.onclick = () => {
        $('#bank-filter').querySelectorAll('[data-filter]').forEach((x) => { x.style.background = ''; x.style.color = ''; });
        b.style.background = '#0f6e5c';
        b.style.color = '#fff';
        renderBank(b.getAttribute('data-filter'));
      };
    });

    $('#add-q').onclick = openAddQuestion;
    const mk = $('#make-report');
    if (mk) mk.onclick = () => {
      const url = reportLink();
      const out = $('#report-out');
      out.innerHTML = '<div class="link-box"><input id="rep-url" type="text" readonly value="' + esc(url) + '"></div>' +
        '<div class="row" style="margin-top:8px"><button class="btn sm soft" id="copy-rep">نسخ الرابط</button>' +
        '<a class="btn sm ghost" href="' + esc(url) + '" target="_blank" rel="noopener">افتح التقرير</a></div>';
      const cp = $('#copy-rep');
      if (cp) cp.onclick = (e) => copyText(url, e.currentTarget);
    };
    $('#schedule-toggle').onclick = () => {
      const f = $('#schedule-form');
      f.style.display = f.style.display === 'none' ? 'block' : 'none';
    };
    $('#s-save').onclick = addSession;
  }

  function renderBank(filter) {
    const list = bank().filter((q) => !filter || q.skill === filter);
    const html = list.map((q) => {
      const custom = (q.id || '').indexOf('custom-') === 0;
      return '<div class="bank-item">' +
        '<div class="q">' + esc(q.q.length > 120 ? q.q.slice(0, 120) + '…' : q.q) + '</div>' +
        '<div class="meta"><span class="chip">' + q.skill + '</span>' +
        '<span class="tiny muted">الإجابة: ' + esc(q.opts[q.a]) + '</span>' +
        (custom ? '<span class="chip gold">مضاف من المعلم</span><button class="skill-btn" data-del="' + esc(q.id) + '">حذف</button>' : '') +
        '</div></div>';
    }).join('');
    const node = $('#bank-list');
    if (!node) return;
    node.innerHTML = html || '<div class="small muted">لا أسئلة في هذا التصنيف بعد.</div>';
    node.querySelectorAll('[data-del]').forEach((b) => {
      b.onclick = () => {
        st().custom = (st().custom || []).filter((q) => q.id !== b.getAttribute('data-del'));
        A.persist();
        renderTeacher();
      };
    });
  }

  function openAddQuestion() {
    A.openModal('' +
      '<h3>إضافة سؤال</h3><p class="small muted">يُوسم السؤال بالمهارة الفرعية، ويظهر فورًا في بنك الأسئلة والتدريبات والاختبارات.</p>' +
      '<label class="field" style="margin-top:10px"><span>نص السؤال</span><textarea id="nq-q" placeholder="اكتب السؤال هنا"></textarea></label>' +
      '<label class="field"><span>المهارة الفرعية</span><select id="nq-skill">' + SKILL_ORDER.map((s) => '<option>' + s + '</option>').join('') + '</select></label>' +
      ['أ', 'ب', 'ج', 'د'].map((l, i) => '<label class="field"><span>الخيار ' + l + '</span><input id="nq-o' + i + '" type="text"></label>').join('') +
      '<label class="field"><span>الإجابة الصحيحة</span><select id="nq-a">' + ['أ', 'ب', 'ج', 'د'].map((l, i) => '<option value="' + i + '">' + l + '</option>').join('') + '</select></label>' +
      '<label class="field"><span>الشرح (يظهر بعد الإجابة)</span><textarea id="nq-exp" placeholder="اشرح لماذا هذه الإجابة صحيحة"></textarea></label>' +
      '<div id="nq-err" class="tiny" style="color:#b3261e;margin-bottom:8px"></div>' +
      '<div style="display:grid;gap:8px"><button class="btn block" id="nq-save">حفظ السؤال</button><button class="btn ghost block" id="nq-cancel">إلغاء</button></div>');
    $('#nq-cancel').onclick = A.closeModal;
    $('#nq-save').onclick = () => {
      const q = ($('#nq-q').value || '').trim();
      const opts = [0, 1, 2, 3].map((i) => ($('#nq-o' + i).value || '').trim());
      const exp = ($('#nq-exp').value || '').trim();
      const a = Number($('#nq-a').value);
      const skill = $('#nq-skill').value;
      if (q.length < 8) return ($('#nq-err').textContent = 'نص السؤال قصير جدًا.');
      if (opts.some((o) => !o)) return ($('#nq-err').textContent = 'املأ الخيارات الأربعة.');
      if (new Set(opts).size !== 4) return ($('#nq-err').textContent = 'الخيارات يجب أن تكون مختلفة.');
      if (exp.length < 10) return ($('#nq-err').textContent = 'أضف شرحًا قصيرًا على الأقل.');
      st().custom = (st().custom || []).concat([{ id: 'custom-' + Date.now(), skill: skill, q: q, opts: opts, a: a, exp: exp }]);
      A.persist();
      A.closeModal();
      renderTeacher();
    };
  }

  function addSession() {
    const title = ($('#s-title').value || '').trim() || 'حصة مباشرة';
    const skill = $('#s-skill').value;
    const date = $('#s-date').value;
    const time = $('#s-time').value || '18:00';
    const mins = clamp(Number($('#s-min').value) || 60, 15, 180);
    const parts = (date + 'T' + time).split(/[-T:]/).map(Number);
    const start = Date.now() + (new Date(parts[0], parts[1] - 1, parts[2], parts[3], parts[4]).getTime() - Date.now());
    st().sessions = (st().sessions || []).concat([{
      id: 'sess-' + Date.now(), title: title, skill: skill, start: start, minutes: mins,
      teacher: 'أ. عبدالرحمن الزهراني', joined: false
    }]);
    A.persist();
    renderTeacher();
  }

  /* ================= الحصص المباشرة ================= */
  const jitsiUrl = (room) => 'https://meet.jit.si/' + room;

  function roster() {
    return (st().cohort || []).map((c) => c.name);
  }

  function newRoom() {
    const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
    const buf = new Uint8Array(6);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(buf);
    else for (let i = 0; i < 6; i++) buf[i] = Math.floor(Math.random() * 256);
    let out = '';
    for (let i = 0; i < 6; i++) out += chars[buf[i] % chars.length];
    return 'mustawa-' + out;
  }

  function startSession(s) {
    s.startedAt = Date.now();
    s.endedAt = null;
    if (!s.room) s.room = newRoom();
    st().delivery = st().delivery || {};
    if (!st().delivery[s.id]) {
      const d = {};
      roster().forEach((n) => { d[n] = 'pending'; });
      st().delivery[s.id] = d;
    }
    A.persist();
    renderRoom(s.id);
  }

  function copyText(text, btn) {
    const done = () => {
      if (!btn) return;
      const old = btn.getAttribute('data-label') || btn.textContent;
      btn.setAttribute('data-label', old);
      btn.textContent = 'تم النسخ ✓';
      setTimeout(() => { btn.textContent = old; }, 1600);
    };
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* تجاهل */ }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
  }

  function deliveryState(s) {
    const d = (st().delivery || {})[s.id] || {};
    const names = roster();
    return {
      names: names,
      map: d,
      sent: names.filter((n) => d[n] === 'sent').length,
      pending: names.filter((n) => d[n] !== 'sent').length
    };
  }

  function sendAll(s) {
    const ds = deliveryState(s);
    const targets = ds.names.filter((n) => ds.map[n] !== 'sent');
    if (!targets.length) return;
    st().delivery = st().delivery || {};
    const d = st().delivery[s.id] || (st().delivery[s.id] = {});
    targets.forEach((n) => { d[n] = 'sending'; });
    A.persist();
    paintDelivery(s);
    targets.forEach((n, i) => {
      setTimeout(() => {
        const cur = ((st().delivery || {})[s.id]) || {};
        cur[n] = 'sent';
        A.persist();
        paintDelivery(s);
      }, 280 * (i + 1));
    });
  }

  const DELIVERY_CHIP = {
    sent: '<span class="chip ok">تم الإرسال</span>',
    sending: '<span class="chip gold">يُرسل الآن…</span>',
    pending: '<span class="chip grey">قيد الانتظار</span>'
  };

  function paintDelivery(s) {
    const ds = deliveryState(s);
    const list = document.getElementById('delivery-list');
    const count = document.getElementById('delivery-count');
    const btn = document.getElementById('send-all');
    if (list) {
      list.innerHTML = ds.names.map((n) => {
        const state = ds.map[n] || 'pending';
        return '<div class="person"><span class="avatar">' + esc(n.slice(0, 1)) + '</span>' +
          '<span class="nm">' + esc(n) + '</span>' + (DELIVERY_CHIP[state] || DELIVERY_CHIP.pending) + '</div>';
      }).join('');
    }
    if (count) count.textContent = ds.sent + ' من ' + ds.names.length;
    if (btn) {
      btn.disabled = ds.pending === 0;
      btn.textContent = ds.pending === 0 ? 'وصل الرابط للجميع ✓' : (ds.sent ? 'أعد إرسال الرابط للباقي' : 'أرسل الرابط للجميع');
    }
  }

  function renderLiveList() {
    const sessions = (st().sessions || []).slice().sort((a, b) => a.start - b.start);
    const rank = { live: 0, ready: 1, upcoming: 2, ended: 3 };
    sessions.sort((a, b) => rank[A.sessionStatus(a)] - rank[A.sessionStatus(b)] || a.start - b.start);

    const card = (s) => {
      const status = A.sessionStatus(s);
      const chip = status === 'live' ? '<span class="chip bad"><span class="dot-live" style="display:inline-block;margin-inline-end:5px"></span>جارية الآن</span>' :
        (status === 'ready' ? '<span class="chip gold">جاهزة للبدء</span>' :
          (status === 'ended' ? '<span class="chip grey">انتهت</span>' : '<span class="chip">قادمة</span>'));
      return '<div class="card">' +
        '<div class="row"><div class="grow"><h3 style="font-size:var(--fs-body)">' + esc(s.title) + '</h3>' +
        '<div class="small muted">' + esc(s.skill) + ' · ' + esc(s.teacher) + '</div></div>' + chip + '</div>' +
        '<div class="row" style="margin-top:10px"><span class="chip grey">' + fmtDay(s.start) + ' · ' + fmtTime(s.start) + '</span>' +
        '<span class="chip grey">' + s.minutes + ' دقيقة</span><span style="flex:1"></span>' +
        (status === 'live' && s.room ? '<a class="btn sm" href="' + jitsiUrl(s.room) + '" target="_blank" rel="noopener">انضم الآن</a>' : '') +
        '<a class="btn sm ' + (status === 'live' && s.room ? 'ghost' : '') + '" href="#/room/' + s.id + '">' + (status === 'ready' ? 'ابدأ الحصة' : 'شاشة الحصة') + '</a></div>' +
        '</div>';
    };

    $('#live-body').innerHTML = '' +
      '<h1 style="font-size:var(--fs-title)">الحصص المباشرة</h1>' +
      '<p class="small muted" style="margin-top:4px">المعلم يبدأ الحصة بضغطة واحدة، والمنصة تولّد رابط غرفة خاصًا بها وترسله لكل طالب.</p>' +
      '<div class="notice" style="margin-top:12px">الغرفة على سيرفر Jitsi العام المجاني (meet.jit.si): بلا تطبيق وبلا حساب للطلاب. المعلم يفتحها من حسابه في جوجل. الحصص هناك محدودة بـ95 دقيقة منذ أكتوبر 2026.</div>' +
      (sessions.length ? '<h2 class="section-title">الحصص</h2>' + sessions.map(card).join('') : '<div class="card" style="margin-top:12px"><div class="small muted">لا حصص. جدول حصة من لوحة المعلم.</div></div>');
  }

  function renderRoom(id) {
    const s = (st().sessions || []).find((x) => x.id === id) || (st().sessions || [])[0];
    if (!s) { A.go('#/live'); return; }
    const status = A.sessionStatus(s);
    const started = !!s.startedAt && status === 'live';
    const url = s.room ? jitsiUrl(s.room) : '';

    const notice = '<div class="notice"><b>عن الاعتمادية:</b> سيرفر Jitsi العام مجاني ومناسب لحصة عادية، لكنه قد يتباطأ مع الأعداد الكبيرة، والحصة عليه محدودة بـ95 دقيقة. للحصص الأطول أو الأعداد الكبيرة: سيرفر Jitsi خاص بالمركز (بلا حد للمدة أو العدد)، أو خادم صغير بنحو 14 دولارًا شهريًا.</div>';

    if (!started) {
      $('#room-body').innerHTML = '' +
        '<div class="row" style="margin-bottom:10px"><a class="btn sm ghost" href="#/live">← الحصص</a><span style="flex:1"></span>' +
        '<span class="chip ' + (status === 'ended' ? 'grey' : (status === 'ready' ? 'gold' : '')) + '">' +
        (status === 'ended' ? 'انتهت' : (status === 'ready' ? 'جاهزة للبدء' : 'لم تبدأ')) + '</span></div>' +
        '<h1 style="font-size:var(--fs-heading)">' + esc(s.title) + '</h1>' +
        '<div class="small muted">' + esc(s.teacher) + ' · ' + esc(s.skill) + ' · ' + fmtDay(s.start) + ' ' + fmtTime(s.start) + ' · ' + s.minutes + ' دقيقة</div>' +
        '<div class="card" style="margin-top:14px;text-align:center;padding:22px 16px">' +
          '<div class="chip gold">شاشة المعلم</div>' +
          '<h2 style="margin-top:10px;font-size:var(--fs-heading)">' + (status === 'ended' ? 'الحصة انتهت' : 'الحصة لم تبدأ بعد') + '</h2>' +
          '<p class="small muted" style="margin-top:6px">بالضغط على الزر تُنشأ غرفة خاصة بالحصة، ويظهر رابطها هنا لإرساله لكل الطلاب.</p>' +
          '<button class="btn block" id="start-class" style="margin-top:16px">' + (status === 'ended' ? 'ابدأ حصة جديدة' : 'ابدأ الحصة') + '</button>' +
          '<div class="tiny muted" style="margin-top:10px">يفتح المعلم الغرفة مسجّلًا بحسابه في جوجل — هذه طريقة سيرفر Jitsi العام الآن. الطلاب يدخلون بالرابط بلا حساب.</div>' +
        '</div>' +
        notice;
      $('#start-class').onclick = () => startSession(s);
      return;
    }

    const ds = deliveryState(s);
    const noteText = '🔔 بدأ ' + s.teacher + ' حصة «' + s.title + '» — انضم الآن: ' + url;
    const tgText = '🔴 الحصة بدأت الآن\n' + s.title + '\n' + s.skill + ' · ' + s.minutes + ' دقيقة\nرابط الانضمام: ' + url;

    $('#room-body').innerHTML = '' +
      '<div class="row" style="margin-bottom:10px"><a class="btn sm ghost" href="#/live">← الحصص</a><span style="flex:1"></span>' +
      '<span class="chip bad"><span class="dot-live" style="display:inline-block;margin-inline-end:5px"></span>جارية الآن</span></div>' +
      '<h1 style="font-size:var(--fs-heading)">' + esc(s.title) + '</h1>' +
      '<div class="small muted">' + esc(s.teacher) + ' · ' + esc(s.skill) + ' · ' + s.minutes + ' دقيقة</div>' +

      '<div class="card" style="margin-top:12px">' +
        '<div class="card-head"><h2>رابط الحصة</h2><span class="spacer"></span><span class="chip">غرفة خاصة بهذه الحصة</span></div>' +
        '<div class="link-box"><input id="room-url" type="text" readonly value="' + esc(url) + '"></div>' +
        '<div class="row" style="margin-top:10px">' +
          '<button class="btn sm soft" id="copy-link">نسخ الرابط</button>' +
          '<a class="btn sm" href="' + esc(url) + '" target="_blank" rel="noopener">افتح الغرفة</a>' +
          '<span style="flex:1"></span><button class="btn sm danger" id="end-class">إنهاء الحصة</button>' +
        '</div>' +
        '<div class="tiny muted" style="margin-top:8px">المعلم يفتح الغرفة من حسابه في جوجل (شرط meet.jit.si)، والطلاب يدخلون بالرابط مباشرة بلا حساب ولا تطبيق.</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><h2>إرسال الرابط للطلاب</h2><span class="spacer"></span><span class="chip" id="delivery-count">' + ds.sent + ' من ' + ds.names.length + '</span></div>' +
        '<button class="btn block" id="send-all"' + (ds.pending === 0 ? ' disabled' : '') + '>' + (ds.pending === 0 ? 'وصل الرابط للجميع ✓' : (ds.sent ? 'أعد إرسال الرابط للباقي' : 'أرسل الرابط للجميع')) + '</button>' +
        '<div class="people" id="delivery-list" style="margin-top:10px"></div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head"><h2>ما سيصل للطالب</h2></div>' +
        '<div class="msg" style="background:#fff"><b>إشعار داخل المنصة</b>' + esc(noteText) + '</div>' +
        '<div class="msg" style="margin-top:8px;background:#f2f8f5;border-color:#d6e9e0;white-space:pre-line"><b>رسالة تيليجرام</b>' + esc(tgText) + '</div>' +
        '<div class="tiny muted" style="margin-top:8px">الإرسال في هذه النسخة تجريبي: الحالة تتغير هنا فقط، ولا تُرسل رسائل حقيقية بعد.</div>' +
      '</div>' +

      notice;

    paintDelivery(s);
    $('#copy-link').onclick = (e) => copyText(url, e.currentTarget);
    $('#send-all').onclick = () => sendAll(s);
    $('#end-class').onclick = () => {
      s.endedAt = Date.now();
      A.persist();
      renderRoom(s.id);
    };
  }

  /* ================= الخطة اليومية التكيفية ================= */
  function renderPlan() {
    const stt = st();
    const today = A.riyadhDay();
    const exam = stt.examDate || '';
    let daysLeft = null;
    if (exam) {
      daysLeft = Math.round((new Date(exam + 'T12:00:00Z') - new Date(today + 'T12:00:00Z')) / 86400000);
      if (daysLeft < 0) daysLeft = 0;
    }
    const stats = skillStats(stt.attempts || []);
    const ranked = SKILL_ORDER.map((s) => ({ s: s, v: stats[s] })).filter((x) => x.v != null).sort((a, b) => a.v - b.v);
    const focus = (ranked.length ? ranked : SKILL_ORDER.map((s) => ({ s: s, v: null }))).slice(0, 3);
    const yesterday = A.riyadhDay(Date.now() - 86400000);
    const missed = (stt.activity || []).length > 0 && (stt.activity || []).indexOf(yesterday) < 0;
    const base = daysLeft && daysLeft < 14 ? 30 : 20;
    const target = base + (missed ? 5 : 0);
    const per = Math.ceil(target / focus.length);

    const week = [];
    for (let i = 6; i >= 0; i--) {
      const d = A.riyadhDay(Date.now() - i * 86400000);
      const done = (stt.activity || []).indexOf(d) >= 0;
      week.push('<span class="day-chip' + (done ? ' on' : '') + '">' + (i === 0 ? 'اليوم' : (i === 1 ? 'أمس' : 'ق-' + i)) + '</span>');
    }

    $('#plan-body').innerHTML = '' +
      '<h1 style="font-size:var(--fs-title)">خطتي اليومية</h1>' +
      '<p class="small muted" style="margin-top:4px">خطة تُبنى على أضعف مهاراتك وموعد اختبارك، وتُعاد صياغتها إذا فاتك يوم.</p>' +
      '<div class="card" style="margin-top:12px">' +
        '<label class="field"><span>موعد اختبار القدرات</span><input id="exam-date" type="date" value="' + esc(exam) + '"></label>' +
        (daysLeft != null
          ? '<div class="row"><span class="chip gold">باقٍ ' + daysLeft + ' يومًا</span><span class="chip">هدف اليوم ' + target + ' سؤالًا</span></div>'
          : '<div class="small muted">حدد الموعد لتصبح الخطة أدق.</div>') +
      '</div>' +
      (missed ? '<div class="notice" style="margin-top:12px">فاتك أمس. أعدنا توزيع الخطة: أضفنا ' + (target - base) + ' أسئلة على خطة اليوم لتغطية ما فات.</div>' : '') +
      '<div class="card"><div class="card-head"><h2>تركيز اليوم</h2><span class="spacer"></span><span class="chip">' + (ranked.length ? 'من نتائجك' : 'بداية متوازنة') + '</span></div>' +
        focus.map((f) => '<div class="skill-row"><span class="name">' + f.s + '<div class="tiny muted">' + (f.v == null ? 'لم تُقس بعد' : f.v + '٪') + '</div></span>' +
          '<span class="chip grey">' + per + ' سؤالًا</span></div>').join('') +
        '<button class="btn block" id="start-plan" style="margin-top:12px">ابدأ خطة اليوم (' + (per * focus.length) + ' سؤالًا)</button>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>التزامك هذا الأسبوع</h2></div><div class="row" style="gap:6px">' + week.join('') + '</div>' +
        '<div class="tiny muted" style="margin-top:8px">اختبار أو تدريب واحد في اليوم يحفظ السلسلة: ' + ((stt.streak && stt.streak.count) || 0) + ' يوم متتابع.</div>' +
      '</div>';

    const dateInput = $('#exam-date');
    if (dateInput) dateInput.onchange = () => { stt.examDate = dateInput.value; A.persist(); renderPlan(); };
    $('#start-plan').onclick = () => {
      const pool = [];
      focus.forEach((f) => {
        shuffle(bank().filter((q) => q.skill === f.s)).slice(0, per).forEach((q) => pool.push(q));
      });
      if (pool.length) startDrill('خطة اليوم', pool, 'خطة اليوم');
    };
  }

  /* ================= تقرير الصف برابط واحد ================= */
  function b64encode(str) {
    return btoa(unescape(encodeURIComponent(str))).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
  }
  function b64decode(str) {
    const s = str.replace(/-/g, '+').replace(/_/g, '/');
    return decodeURIComponent(escape(atob(s + '==='.slice((s.length + 3) % 4))));
  }

  /* NOTE for whoever builds the real version: the report payload below is
     base64 JSON in the URL, unsigned. Anyone can edit it. That is fine for a
     demo, but a production class report must be produced server-side and
     signed (or read by id from the database) so the numbers cannot be forged. */
  function buildClassReport(subset) {
    const list = subset && subset.length ? subset : cohort();
    const skills = classSkills(list);
    const avgReady = list.length ? Math.round(list.reduce((n, c) => n + c.readiness, 0) / list.length) : 0;
    const weakestIdx = SKILL_ORDER.map((s, i) => ({ i: i, v: skills[s] })).filter((x) => x.v != null).sort((a, b) => a.v - b.v)[0];
    return {
      n: list.length,
      a: list.reduce((n, c) => n + c.attempts, 0),
      r: avgReady,
      s: SKILL_ORDER.map((s) => (skills[s] == null ? -1 : skills[s])),
      w: weakestIdx ? weakestIdx.i : -1,
      t: Date.now()
    };
  }

  function buildStudentReport(c) {
    const per = c.per || {};
    const rows = SKILL_ORDER.map((sk) => ({ sk: sk, v: per[sk] == null ? -1 : per[sk] })).filter((x) => x.v >= 0);
    const weakest = rows.slice().sort((a, b) => a.v - b.v)[0];
    return {
      k: 's',
      nm: String(c.name || '').split(' ')[0],
      r: c.readiness || 0,
      a: c.attempts || 0,
      s: SKILL_ORDER.map((sk) => (per[sk] == null ? -1 : per[sk])),
      w: weakest ? SKILL_ORDER.indexOf(weakest.sk) : -1,
      t: Date.now()
    };
  }

  function studentReportLink(c) {
    return siteBase() + '#/report/' + b64encode(JSON.stringify(buildStudentReport(c)));
  }

  function reportLink() {
    const payload = b64encode(JSON.stringify(buildClassReport()));
    return siteBase() + '#/report/' + payload;
  }

  function ensureReportView() {
    if (document.getElementById('view-report')) return;
    const sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'view-report';
    sec.innerHTML = '<div id="report-body"></div>';
    const main = document.querySelector('main');
    if (main) main.appendChild(sec);
    /* الشاشة أُنشئت أثناء نفس المسار: لا تتركها مخفية */
    const routeNow = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
    if (routeNow === id) {
      document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
      sec.classList.add('active');
    }
  }

  function renderStudentReport(data) {
    const rows = SKILL_ORDER.map((sk, i) => ({ s: sk, v: data.s && data.s[i] != null ? data.s[i] : -1 })).filter((x) => x.v >= 0).sort((a, b) => b.v - a.v);
    const weak = rows.slice().sort((a, b) => a.v - b.v)[0];
    const when = new Date(data.t || Date.now());
    const stamp = A.fmtDay(when.getTime()) + ' · ' + A.fmtTime(when.getTime());
    $('#report-body').innerHTML = '' +
      '<div class="row" style="margin-bottom:10px"><span class="chip gold">تقرير ولي أمر</span><span style="flex:1"></span><span class="tiny muted">' + esc(stamp) + '</span></div>' +
      '<h1 style="font-size:var(--fs-title)">تقرير الطالب' + (data.nm ? ' — ' + esc(data.nm) : '') + '</h1>' +
      '<p class="small muted" style="margin-top:4px">ملخص أداء هذا الطالب وحده كما كان لحظة إنشاء الرابط. لا يحتوي بيانات أي طالب آخر، ولا يُظهر بقية المنصة.</p>' +
      '<div class="grid kpis" style="margin-top:12px">' +
        '<div class="kpi"><div class="label">الجاهزية الآن</div><div class="value">' + (data.r || 0) + '<small class="kpi-den" dir="ltr">/100</small></div></div>' +
        '<div class="kpi"><div class="label">اختبارات مسجّلة</div><div class="value">' + (data.a || 0) + '</div></div>' +
      '</div>' +
      (rows.length ? '<div class="card" style="margin-top:12px"><div class="card-head"><h2>المهارات</h2></div>' +
        rows.map((r) => '<div class="skill-row"><span class="name">' + r.s + '</span>' +
          '<span class="bar' + barClass(r.v) + '"><i style="width:' + r.v + '%"></i></span><span class="pct">' + r.v + '٪</span></div>').join('') +
        '</div>' : '') +
      (weak ? '<div class="notice" style="margin-top:12px">أضعف مهارة الآن: <b>' + weak.s + '</b> بمتوسط ' + weak.v + '٪. الخطة المقترحة: تدريب قصير عليها ثم اختبار سريع لقياس التحسن.</div>' : '') +
      '<p class="tiny muted" style="margin-top:12px">الأرقام تقديرية من نشاط الطالب داخل المنصة، وليست درجة رسمية من هيئة تقويم التعليم والتدريب. هذا الرابط ثابت: يعرض ما كان وقت إنشائه.</p>' +
      '<div class="row" style="margin-top:12px"><a class="btn ghost" href="#/welcome">عن المنصة</a></div>';
  }

  function renderReport(arg) {
    ensureReportView();
    let data = null;
    try { data = JSON.parse(b64decode(arg || '')); } catch (e) { data = null; }
    if (!data) {
      $('#report-body').innerHTML = '<div class="card"><b>الرابط غير صالح.</b><div class="small muted">اطلب من المعلم إرسال رابط التقرير مرة أخرى.</div></div>';
      return;
    }
    if (data.k === 's') { renderStudentReport(data); return; }
    const rows = SKILL_ORDER.map((s, i) => ({ s: s, v: data.s && data.s[i] != null ? data.s[i] : -1 })).filter((x) => x.v >= 0).sort((a, b) => a.v - b.v);
    const weakest = data.w >= 0 ? SKILL_ORDER[data.w] : (rows[0] ? rows[0].s : null);
    const when = new Date(data.t || Date.now());
    const stamp = A.fmtDay(when.getTime()) + ' · ' + A.fmtTime(when.getTime());

    $('#report-body').innerHTML = '' +
      '<div class="row" style="margin-bottom:10px"><span class="chip gold">تقرير مُشارك</span><span style="flex:1"></span><span class="tiny muted">' + esc(stamp) + '</span></div>' +
      '<h1 style="font-size:var(--fs-title)">تقرير صف القدرات</h1>' +
      '<p class="small muted" style="margin-top:4px">ملخص أداء الصف كما هو في لحظة إنشاء الرابط. لا يحتوي أسماء الطلاب ولا أرقامهم.</p>' +
      '<div class="grid kpis" style="margin-top:12px">' +
        '<div class="kpi"><div class="label">الطلاب</div><div class="value">' + (data.n || 0) + '</div></div>' +
        '<div class="kpi"><div class="label">متوسط الجاهزية</div><div class="value">' + (data.r || 0) + '<small class="kpi-den" dir="ltr">/100</small></div></div>' +
        '<div class="kpi"><div class="label">اختبارات مسجّلة</div><div class="value">' + (data.a || 0) + '</div></div>' +
        '<div class="kpi"><div class="label">أضعف مهارة</div><div class="value" style="font-size:var(--fs-body)">' + esc(weakest || '—') + '</div></div>' +
      '</div>' +
      '<div class="card" style="margin-top:12px"><div class="card-head"><h2>متوسط الصف حسب المهارة</h2></div>' +
        rows.map((r) => '<div class="skill-row"><span class="name">' + r.s + '</span>' +
          '<span class="bar' + barClass(r.v) + '"><i style="width:' + r.v + '%"></i></span>' +
          '<span class="pct">' + r.v + '٪</span></div>').join('') +
      '</div>' +
      '<div class="notice" style="margin-top:12px">هذا التقرير ثابت: يعرض ما كان وقت إنشاء الرابط. لتقرير محدّث يرسل المعلم رابطًا جديدًا.</div>' +
      '<div class="row" style="margin-top:14px"><a class="btn ghost" href="#/">فتح المنصة</a></div>';
  }

  /* ================= لوحة المركز (المدرسة) ================= */
  const SCHOOL_CLASSES = ['مجموعة أ — الصباحي', 'مجموعة ب — المسائي', 'مجموعة ج — المكثف'];

  function schoolClasses() {
    const list = cohort();
    const out = [];
    const per = Math.ceil(list.length / SCHOOL_CLASSES.length);
    SCHOOL_CLASSES.forEach((name, i) => {
      const slice = list.slice(i * per, (i + 1) * per);
      if (!slice.length) return;
      const skills = classSkills(slice);
      const avg = Math.round(slice.reduce((n, c) => n + c.readiness, 0) / slice.length);
      const weakest = Object.keys(skills).filter((k) => skills[k] != null).sort((a, b) => skills[a] - skills[b])[0];
      out.push({ name: name, students: slice, avg: avg, weakest: weakest, weakestVal: weakest ? skills[weakest] : null, attempts: slice.reduce((n, c) => n + c.attempts, 0) });
    });
    return out;
  }

  function ensureView(id, bodyId) {
    if (document.getElementById('view-' + id)) return;
    const sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'view-' + id;
    sec.innerHTML = '<div id="' + (bodyId || id + '-body') + '"></div>';
    const main = document.querySelector('main');
    if (main) main.appendChild(sec);
  }

  function renderSchool() {
    ensureView('school');
    const classes = schoolClasses();
    const students = classes.reduce((n, c) => n + c.students.length, 0);
    const avg = classes.length ? Math.round(classes.reduce((n, c) => n + c.avg * c.students.length, 0) / students) : 0;
    const licence = Math.max(students, 30) * 249;
    const allSkills = classSkills(cohort());
    const ranked = SKILL_ORDER.filter((k) => allSkills[k] != null).sort((a, b) => allSkills[a] - allSkills[b]).slice(0, 3);

    $('#school-body').innerHTML = '' +
      '<div class="row" style="margin-bottom:10px"><span class="chip gold">لوحة المركز</span><span style="flex:1"></span>' +
        (isTeacher() ? '<a class="btn sm ghost" href="#/teacher">لوحة المعلم</a>' : '') + '</div>' +
      '<h1 style="font-size:var(--fs-title)">مركز القدرات — نظرة المركز</h1>' +
      '<p class="small muted" style="margin-top:4px">كل الفصول في شاشة واحدة: العدد، الجاهزية، وأضعف مهارة في كل فصل.</p>' +
      '<div class="grid kpis" style="margin-top:12px">' +
        '<div class="kpi"><div class="label">الفصول</div><div class="value">' + classes.length + '</div></div>' +
        '<div class="kpi"><div class="label">الطلاب</div><div class="value">' + students + '</div></div>' +
        '<div class="kpi"><div class="label">متوسط الجاهزية</div><div class="value">' + avg + '<small class="kpi-den" dir="ltr">/100</small></div></div>' +
        '<div class="kpi"><div class="label">الترخيص السنوي</div><div class="value" style="font-size:var(--fs-body)">' + licence.toLocaleString('en-US') + ' <small>ريال</small></div></div>' +
      '</div>' +
      '<div class="card" style="margin-top:12px"><div class="card-head"><h2>الفصول</h2><span class="spacer"></span><span class="chip">249 ريال / طالب / سنة</span></div>' +
        classes.map((c, i) => '<div class="student-row" style="align-items:flex-start">' +
          '<span class="rank' + (i < 1 ? ' top' : '') + '">' + (i + 1) + '</span>' +
          '<span class="who"><b>' + esc(c.name) + '</b>' +
          '<div class="tiny muted">' + c.students.length + ' طالبًا · ' + c.attempts + ' اختبارًا · أضعف مهارة: ' + (c.weakest || '—') + (c.weakestVal != null ? ' · ' + c.weakestVal + '٪' : '') + '</div>' +
          '<div class="row" style="margin-top:6px;gap:6px"><span class="bar" style="flex:1;min-width:70px"><i style="width:' + c.avg + '%"></i></span><b style="font-size:var(--fs-label)">' + c.avg + '</b>' +
          '<button class="skill-btn" data-class-report="' + i + '">تقرير الفصل</button></div></span>' +
        '</div>').join('') +
        '<div id="class-report-out" style="margin-top:10px"></div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>أضعف مهارات المركز</h2></div>' +
        ranked.map((k) => '<div class="skill-row"><span class="name">' + k + '</span><span class="bar' + barClass(allSkills[k]) + '"><i style="width:' + allSkills[k] + '%"></i></span><span class="pct">' + allSkills[k] + '٪</span></div>').join('') +
        '<div class="notice" style="margin-top:10px">اقتراح للمركز: حصة مباشرة على «' + (ranked[0] || '—') + '» لكل الفصول، ثم تقرير أسبوعي برابط واحد لكل فصل.</div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>الترخيص</h2></div>' +
        '<div class="row"><div class="grow"><b>30 طالبًا كحد أدنى × 249 ريالًا = ' + licence.toLocaleString('en-US') + ' ريال سنويًا</b>' +
        '<div class="small muted">يشمل لوحة المركز، تقارير الفصول، وبنك الأسئلة. العرض التجريبي فيه ' + students + ' طلاب فقط، لذلك يُحسب الترخيص على الحد الأدنى.</div></div></div>' +
      '</div>';

    $('#school-body').querySelectorAll('[data-class-report]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.getAttribute('data-class-report'));
        const c = classes[i];
        const payload = b64encode(JSON.stringify(buildClassReport(c.students)));
        const url = siteBase() + '#/report/' + payload;
        const out = $('#class-report-out');
        out.innerHTML = '<div class="link-box"><input id="cls-url" type="text" readonly value="' + esc(url) + '"></div>' +
          '<div class="row" style="margin-top:8px"><button class="btn sm soft" id="copy-cls">نسخ رابط التقرير</button>' +
          '<a class="btn sm ghost" href="' + esc(url) + '" target="_blank" rel="noopener">افتح التقرير</a></div>';
        const cp = $('#copy-cls');
        if (cp) cp.onclick = (e) => copyText(url, e.currentTarget);
      };
    });
  }

  /* ================= سؤال اليوم (تيليجرام) ================= */
  const TELEGRAM_URL = 'https://t.me/';

  function dayNumber(d) {
    const start = Date.UTC(d.getFullYear(), 0, 0);
    const now = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.floor((now - start) / 86400000);
  }

  function isoDay(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function dailyQuestion(offset) {
    const list = bank();
    if (!list.length) return null;
    const d = new Date();
    d.setDate(d.getDate() - (offset || 0));
    return list[dayNumber(d) % list.length];
  }

  function dailySettings() {
    const s = st();
    s.daily = s.daily || { channel: '', time: '07:00', auto: false, answers: {} };
    if (!s.daily.answers) s.daily.answers = {};
    return s.daily;
  }

  function dailyLink() {
    return siteBase() + '#/daily-question';
  }

  function telegramText(q) {
    const cfg = dailySettings();
    const opts = (q.opts || []).map((o, i) => LETTERS[i] + ') ' + o).join('\n');
    return 'سؤال اليوم — القدرات 🎯\n' +
      'المهارة: ' + q.skill + '\n\n' +
      q.q + '\n\n' + opts + '\n\n' +
      'جرّب وأجب هنا: ' + dailyLink() +
      (cfg.channel ? '\n' + cfg.channel : '');
  }

  function renderDaily() {
    ensureView('daily-question', 'daily-body');
  ensureView('upload-question', 'up-body');
  ensureView('referral', 'ref-body');
  A.renderReferral = renderReferral;
  ensureView('exam-wizard', 'wiz-body');
  ensureView('exams', 'exams-body');
  ensureView('exam', 'exam-body');
  A.renderExamWizard = renderExamWizard;
  A.renderExams = renderExams;
  A.renderExamRun = renderExamRun;
  if (A.registerModule) A.registerModule({ id: 'exam-wizard', render: renderExamWizard });
  if (A.registerModule) A.registerModule({ id: 'exams', render: renderExams });
  if (A.registerModule) A.registerModule({ id: 'exam', render: renderExamRun });
  if (A.registerModule) A.registerModule({ id: 'referral', render: renderReferral });
  A.renderUpload = renderUpload;
  if (A.registerModule) A.registerModule({ id: 'upload-question', render: renderUpload });
    const cfg = dailySettings();
    const q = dailyQuestion(0);
    const today = isoDay(new Date());
    const picked = cfg.answers[today];
    const answered = picked != null;
    const opts = q.opts || [];
    const correct = answered && picked === q.a;

    const week = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const qq = dailyQuestion(i);
      week.push({ date: isoDay(d), day: fmtDay(d), skill: qq ? qq.skill : '—', today: i === 0 });
    }

    $('#daily-body').innerHTML = '' +
      '<div class="row" style="margin-bottom:10px"><span class="chip gold">سؤال اليوم</span><span style="flex:1"></span>' +
        (isTeacher() ? '<a class="btn sm ghost" href="#/teacher">لوحة المعلم</a>' : '') + '</div>' +
      '<h1 style="font-size:var(--fs-title)">سؤال اليوم على تيليجرام</h1>' +
      '<p class="small muted" style="margin-top:4px">سؤال واحد كل صباح في قناة الصف، ويفتح على نفس السؤال هنا ليحلّه الطالب ويشاهد الشرح.</p>' +
      '<div class="card" style="margin-top:12px"><div class="card-head"><h2>' + esc(q.skill) + '</h2><span class="spacer"></span><span class="chip">' + fmtDay(new Date()) + '</span></div>' +
        '<div class="q-text">' + esc(q.q) + '</div>' +
        '<div class="opts" id="daily-opts">' + opts.map((o, i) =>
          '<button class="opt' + (answered ? (i === q.a ? ' correct' : (i === picked ? ' wrong' : '')) : '') + '" data-opt="' + i + '"' + (answered ? ' disabled' : '') + '><span class="k">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>').join('') + '</div>' +
        (answered ? '<div class="explain"><b>' + (correct ? 'إجابة صحيحة ✓' : 'الإجابة الصحيحة: ' + LETTERS[q.a]) + '</b><div>' + esc(q.exp || '') + '</div></div>' +
          '<div class="row" style="margin-top:8px"><button class="btn sm soft" data-daily-drill>تدرّب على ' + esc(q.skill) + '</button><a class="btn sm ghost" href="#/mistakes">بنك أخطائي</a></div>' : '') +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>للمعلم — إعداد الإرسال</h2><span class="spacer"></span><span class="chip">نسخة تجريبية</span></div>' +
        '<label class="small muted">قناة أو مجموعة الصف</label>' +
        '<input id="tg-channel" type="text" value="' + esc(cfg.channel) + '" placeholder="@qudurat_class" style="margin:4px 0 10px">' +
        '<div class="row" style="gap:10px"><div class="grow"><label class="small muted">وقت الإرسال اليومي</label>' +
          '<input id="tg-time" type="time" value="' + esc(cfg.time) + '" style="margin-top:4px"></div>' +
          '<div class="grow"><label class="small muted">الإرسال التلقائي</label><div style="margin-top:6px"><button class="btn sm ' + (cfg.auto ? 'soft' : 'ghost') + '" id="tg-auto">' + (cfg.auto ? 'مُشغَّل' : 'متوقف') + '</button></div></div></div>' +
        '<div class="link-box" style="margin-top:12px"><div class="tiny muted" style="margin-bottom:6px">نص الرسالة التي تُرسل للقناة</div><div id="tg-preview" style="white-space:pre-wrap;font-size:var(--fs-label);line-height:1.7">' + esc(telegramText(q)) + '</div></div>' +
        '<div class="row" style="margin-top:10px;gap:8px"><button class="btn sm soft" id="tg-copy">نسخ رسالة تيليجرام</button>' +
          (cfg.channel ? '<a class="btn sm ghost" href="' + esc(TELEGRAM_URL + String(cfg.channel).replace(/^@/, '')) + '" target="_blank" rel="noopener">افتح القناة</a>' : '') +
          '<button class="btn sm ghost" id="tg-share">نسخ رابط السؤال</button></div>' +
        '<div class="notice" style="margin-top:10px">الإرسال التلقائي يحتاج بوت تيليجرام مربوطًا بالقناة (توكن على خادم). في النسخة التجريبية تُنسخ الرسالة وتُلصق في القناة، والرابط داخل الرسالة يفتح السؤال مباشرة.</div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>آخر ٧ أيام</h2></div>' +
        week.map((w) => '<div class="student-row"><span class="rank' + (w.today ? ' top' : '') + '">' + (w.today ? 'اليوم' : '·') + '</span>' +
          '<span class="who"><b>' + esc(w.day) + '</b><div class="tiny muted">' + esc(w.skill) + '</div></span></div>').join('') +
      '</div>';

    $('#daily-body').querySelectorAll('[data-opt]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.getAttribute('data-opt'));
        dailySettings().answers[today] = i;
        const qq = dailyQuestion(0);
        const sm = st().mistakes || (st().mistakes = {});
        if (i === qq.a) { if (sm[qq.id]) delete sm[qq.id]; }
        else { const cur = sm[qq.id] || { n: 0 }; sm[qq.id] = { skill: qq.skill, at: Date.now(), n: cur.n + 1 }; }
        A.persist();
        renderDaily();
      };
    });
    const drill = $('#daily-body [data-daily-drill]');
    if (drill) drill.onclick = () => startDrill(q.skill);

    const ch = $('#tg-channel');
    if (ch) ch.onchange = () => { dailySettings().channel = ch.value.trim(); A.persist(); renderDaily(); };
    const tm = $('#tg-time');
    if (tm) tm.onchange = () => { dailySettings().time = tm.value || '07:00'; A.persist(); renderDaily(); };
    const au = $('#tg-auto');
    if (au) au.onclick = () => { const c = dailySettings(); c.auto = !c.auto; A.persist(); renderDaily(); };
    const cp = $('#tg-copy');
    if (cp) cp.onclick = (e) => copyText(telegramText(dailyQuestion(0)), e.currentTarget);
    const sh = $('#tg-share');
    if (sh) sh.onclick = (e) => copyText(dailyLink(), e.currentTarget);
  }

  /* ================= سؤال من صورة أو PDF ================= */
  const UP_SKILLS = SKILL_ORDER;

  function uploadState() {
    const s = st();
    s.upload = s.upload || { items: [], draft: null };
    if (!s.upload.items) s.upload.items = [];
    return s.upload;
  }

  function uploadError(msg) {
    const el = $('#up-error');
    if (el) { el.textContent = msg || ''; el.style.display = msg ? 'block' : 'none'; }
  }

  function renderUpload() {
    ensureView('upload-question', 'up-body');
  ensureView('referral', 'ref-body');
  A.renderReferral = renderReferral;
  ensureView('exam-wizard', 'wiz-body');
  ensureView('exams', 'exams-body');
  ensureView('exam', 'exam-body');
  A.renderExamWizard = renderExamWizard;
  A.renderExams = renderExams;
  A.renderExamRun = renderExamRun;
  if (A.registerModule) A.registerModule({ id: 'exam-wizard', render: renderExamWizard });
  if (A.registerModule) A.registerModule({ id: 'exams', render: renderExams });
  if (A.registerModule) A.registerModule({ id: 'exam', render: renderExamRun });
  if (A.registerModule) A.registerModule({ id: 'referral', render: renderReferral });
    const us = uploadState();
    const items = us.items;
    const sel = $('#up-skill');
    const keepSkill = sel ? sel.value : UP_SKILLS[0];

    $('#up-body').innerHTML = '' +
      '<div class="row" style="margin-bottom:10px"><span class="chip gold">سؤال من صورة</span><span style="flex:1"></span>' +
        (isTeacher() ? '<a class="btn sm ghost" href="#/teacher">لوحة المعلم</a>' : '') + '</div>' +
      '<h1 style="font-size:var(--fs-title)">حوّل صورة سؤال إلى تدريب</h1>' +
      '<p class="small muted" style="margin-top:4px">صوّر سؤالًا من ملزمة أو ارفع PDF، أكّد النص، وأضفه إلى بنكك مع شرح عربي — ثم تدرّب عليه.</p>' +
      '<div class="card" style="margin-top:12px"><div class="card-head"><h2>١. الملف</h2></div>' +
        '<input id="up-file" type="file" accept="image/*,application/pdf" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0">' +
        '<label for="up-file" class="btn sm soft" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer">' + icon('image') + '<span>اختر صورة أو ملف PDF</span></label>' +
        '<div id="up-file-name" class="small muted" style="margin-top:8px">لم يُختر ملف بعد.</div>' +
        '<div id="up-preview" style="margin-top:8px"></div>' +
        '<div class="notice" style="margin-top:10px">في النسخة التجريبية لا يوجد محرّك قراءة نص (OCR) على الخادم، لذلك تُعرض الصورة للمراجعة ويُلصق النص أو يُكتب في الخطوة التالية. النسخة الكاملة تقرأ النص من الصورة تلقائيًا ثم تعرضه للتأكيد بنفس هذه الشاشة.</div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>٢. نص السؤال والخيارات</h2></div>' +
        '<div id="up-error" class="notice" style="display:none;border-color:#f0bdb8;background:#fdeceb"></div>' +
        '<label class="small muted">نص السؤال</label>' +
        '<textarea id="up-text" rows="3" placeholder="اكتب أو الصق نص السؤال" style="width:100%;margin:4px 0 10px;font-size:var(--fs-small);line-height:1.8"></textarea>' +
        '<div class="grid" style="gap:8px">' + [0, 1, 2, 3].map((i) =>
          '<div class="row" style="gap:8px;align-items:center"><input type="radio" name="up-correct" value="' + i + '"' + (i === 0 ? ' checked' : '') + ' style="flex:0 0 auto">' +
          '<span class="chip grey" style="flex:0 0 auto">' + LETTERS[i] + '</span>' +
          '<input class="up-opt" data-i="' + i + '" type="text" placeholder="الخيار ' + LETTERS[i] + '" style="flex:1;min-width:0"></div>').join('') + '</div>' +
        '<div class="tiny muted" style="margin-top:6px">اختر دائرة الخيار الصحيح.</div>' +
        '<div class="row" style="gap:10px;margin-top:10px"><div class="grow"><label class="small muted">المهارة</label>' +
          '<select id="up-skill" style="width:100%;margin-top:4px">' + UP_SKILLS.map((k) => '<option value="' + esc(k) + '"' + (k === keepSkill ? ' selected' : '') + '>' + esc(k) + '</option>').join('') + '</select></div></div>' +
        '<label class="small muted" style="display:block;margin-top:10px">الشرح</label>' +
        '<textarea id="up-exp" rows="3" placeholder="لماذا هذه الإجابة صحيحة ولماذا الأخطاء خاطئة" style="width:100%;margin:4px 0 0;font-size:var(--fs-small);line-height:1.8"></textarea>' +
        '<div class="row" style="margin-top:10px"><button class="btn" id="up-add">أضف السؤال إلى بنكي</button></div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>أسئلتي المضافة</h2><span class="spacer"></span><span class="chip">' + items.length + '</span></div>' +
        (items.length ? items.map((it, i) =>
          '<div class="weak-item"><div class="top"><span class="chip grey">' + esc(it.skill) + '</span><b style="font-size:var(--fs-small)">' + esc(it.text.length > 90 ? it.text.slice(0, 90) + '…' : it.text) + '</b></div>' +
          '<div class="row" style="gap:6px"><button class="btn sm soft" data-up-try="' + i + '">اختبرني</button><button class="btn sm ghost" data-up-del="' + i + '">حذف</button></div>' +
          '<div id="up-try-' + i + '"></div></div>').join('')
          : '<div class="tiny muted">لا أسئلة بعد. أضف أول سؤال من صورة.</div>') +
        (items.length ? '<div class="row" style="margin-top:10px"><button class="btn sm soft" id="up-drill-all">تدرّب على كل أسئلتي (' + items.length + ')</button></div>' : '') +
      '</div>';

    const file = $('#up-file');
    if (file) file.onchange = () => {
      const f = file.files && file.files[0];
      const prev = $('#up-preview');
      const nameEl = $('#up-file-name');
      if (!f) { if (nameEl) nameEl.textContent = 'لم يُختر ملف بعد.'; if (prev) prev.innerHTML = ''; return; }
      const kb = Math.max(1, Math.round(f.size / 1024));
      const isImg = /^image\//.test(f.type);
      if (nameEl) nameEl.innerHTML = 'الملف المختار: <b>' + esc(f.name) + '</b> · ' + kb + ' كيلوبايت' + (isImg ? '' : ' · PDF');
      if (isImg) {
        const url = URL.createObjectURL(f);
        prev.innerHTML = '<img alt="صورة السؤال" src="' + url + '" style="max-width:100%;border-radius:10px;border:1px solid var(--line)">';
      } else {
        prev.innerHTML = '<div class="notice">افتح ملف PDF في نافذة أخرى، وانسخ نص السؤال في الخطوة التالية.</div>';
      }
    };

    const add = $('#up-add');
    if (add) add.onclick = () => {
      const text = ($('#up-text').value || '').trim();
      const opts = Array.from(document.querySelectorAll('.up-opt')).map((i) => (i.value || '').trim());
      const exp = ($('#up-exp').value || '').trim();
      const skill = $('#up-skill').value;
      const radio = document.querySelector('input[name="up-correct"]:checked');
      const a = radio ? Number(radio.value) : 0;
      if (text.length < 8) return uploadError('اكتب نص السؤال أولًا.');
      if (opts.some((o) => !o)) return uploadError('املأ الخيارات الأربعة.');
      if (exp.length < 10) return uploadError('اكتب شرحًا قصيرًا على الأقل — كل سؤال في المنصة له شرح.');
      uploadError('');
      us.items.unshift({ id: 'u-' + Date.now(), text: text, opts: opts, a: a, skill: skill, exp: exp, at: Date.now() });
      A.persist();
      renderUpload();
    };

    $('#up-body').querySelectorAll('[data-up-del]').forEach((b) => {
      b.onclick = () => { us.items.splice(Number(b.getAttribute('data-up-del')), 1); A.persist(); renderUpload(); };
    });
    $('#up-body').querySelectorAll('[data-up-try]').forEach((b) => {
      b.onclick = () => showUploadQuestion(Number(b.getAttribute('data-up-try')), $('#up-try-' + b.getAttribute('data-up-try')));
    });
    const all = $('#up-drill-all');
    if (all) all.onclick = () => {
      us.drillIdx = 0;
      showUploadQuestion(0, $('#up-try-0'));
      const el = $('#up-try-0');
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    };
  }

  function showUploadQuestion(idx, host) {
    const us = uploadState();
    const it = us.items[idx];
    if (!it || !host) return;
    let picked = null;
    host.innerHTML = '<div class="q-text" style="font-size:var(--fs-small);margin-top:10px">' + esc(it.text) + '</div>' +
      '<div class="opts" id="up-opts-' + idx + '">' + it.opts.map((o, i) =>
        '<button class="opt" data-pick="' + i + '"><span class="k">' + LETTERS[i] + '</span><span>' + esc(o) + '</span></button>').join('') + '</div>' +
      '<div id="up-res-' + idx + '"></div>';
    host.querySelectorAll('[data-pick]').forEach((b) => {
      b.onclick = () => {
        picked = Number(b.getAttribute('data-pick'));
        host.querySelectorAll('.opt').forEach((o) => {
          const i = Number(o.getAttribute('data-pick'));
          o.disabled = true;
          if (i === it.a) o.classList.add('correct');
          else if (i === picked) o.classList.add('wrong');
        });
        $('#up-res-' + idx).innerHTML = '<div class="explain"><b>' + (picked === it.a ? 'إجابة صحيحة ✓' : 'الإجابة الصحيحة: ' + LETTERS[it.a]) + '</b><div>' + esc(it.exp) + '</div></div>';
      };
    });
  }

  /* ================= معالج إنشاء اختبار (للمعلم) ================= */
  const WIZ = { step: 1, fileName: '', rawText: '', pages: 0, noTextLayer: false, parsed: [], unparsed: [], count: 25, lang: 'ar', shuffleOpts: true, shuffleQs: true, showTimer: true, holdResult: false, klass: '', picked: {}, mode: 'all' };

  function wizState() { return WIZ; }


  /* ===== قراءة نص PDF عربي =====
     ملفات PDF العربية تخزّن الحروف بالترتيب البصري وبأشكال العرض (presentation forms).
     نجمّع القطع في سطور بحسب الموضع الرأسي، ثم نرتّب كل سطر أفقيًا، ونعكسه إن كان عربيًا
     لنعيده إلى الترتيب المنطقي، ثم نحمي الأرقام واللاتيني من العكس ونطبّع الأشكال. */
  const AR_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const LATIN_NUM = /[0-9A-Za-z\u0660-\u0669\u06F0-\u06F9%.,:\/+\-]/;

  function normalizeArabic(s) {
    let t = String(s || '');
    t = t.normalize ? t.normalize('NFKC') : t;
    t = t.replace(/[\u0640]/g, '');                       /* تطويل */
    t = t.replace(/[\uFE70-\uFEFF]/g, '');                /* بقايا أشكال عرض لم تُطبّع */
    t = t.replace(/[\u064B-\u065F\u0670]/g, '');          /* تشكيل متناثر من pdf.js */
    t = t.replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ''); /* علامات اتجاه مخفية */
    return t;
  }

  function reverseProtectingRuns(line) {
    const chars = Array.from(line).reverse();
    const out = [];
    let i = 0;
    while (i < chars.length) {
      if (LATIN_NUM.test(chars[i])) {
        let j = i;
        while (j < chars.length && LATIN_NUM.test(chars[j])) j += 1;
        out.push(chars.slice(i, j).reverse().join(''));
        i = j;
      } else { out.push(chars[i]); i += 1; }
    }
    return out.join('');
  }

  const MIRROR = { '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '«': '»', '»': '«', '<': '>', '>': '<' };

  function pdfPageText(items) {
    const rows = [];
    (items || []).forEach((it) => {
      const str = String(it.str == null ? '' : it.str);
      if (!str) return;
      const tr = it.transform || [1, 0, 0, 1, 0, 0];
      const fs = Math.hypot(tr[0], tr[1]) || 12;
      const y = tr[5] || 0;
      const x = tr[4] || 0;
      let row = rows.find((r) => Math.abs(r.y - y) <= 3);
      if (!row) { row = { y: y, parts: [] }; rows.push(row); }
      row.parts.push({ x: x, w: it.width || 0, s: str, fs: fs });
    });
    rows.sort((a, b) => b.y - a.y);
    return rows.map((row) => {
      const parts = row.parts.slice().sort((a, b) => a.x - b.x);
      const gaps = [];
      for (let i = 1; i < parts.length; i++) {
        const g = parts[i].x - (parts[i - 1].x + parts[i - 1].w);
        if (g >= 0 && !/\s$/.test(parts[i - 1].s) && !/^\s/.test(parts[i].s)) gaps.push(g);
      }
      gaps.sort((a, b) => a - b);
      const med = gaps.length ? gaps[Math.floor(gaps.length / 2)] : 0;
      const threshold = Math.max(1.6, med * 2.2);
      const hasSpaceGlyph = parts.some((pt) => /\s/.test(pt.s));
      let line = '';
      let prev = null;
      parts.forEach((pt) => {
        if (prev) {
          const gap = pt.x - (prev.x + prev.w);
          const spaced = /\s$/.test(prev.s) || /^\s/.test(pt.s);
          if (!hasSpaceGlyph && !spaced && gap > threshold) line += ' ';
        }
        line += pt.s;
        prev = pt;
      });
      const arabic = (line.match(/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]/g) || []).length;
      const latin = (line.match(/[A-Za-z]/g) || []).length;
      if (arabic > latin) {
        line = reverseProtectingRuns(line);
        line = Array.from(line).map((c) => MIRROR[c] || c).join('');
      }
      line = normalizeArabic(line);
      line = line.replace(/\u061F([0-9\u0660-\u0669\u06F0-\u06F9]+)/g, '$1\u061F');
      line = line.replace(/^([0-9\u0660-\u0669]+)([^\s.]+)\s*\.\s*/, (m, d, chunk) => d + '. ' + Array.from(chunk).reverse().join('') + ' ');
      line = line.replace(/^\.\s*([0-9\u0660-\u0669]+)/, '$1.');
      line = line.replace(/^([0-9\u0660-\u0669]+)\s+([\u0621-\u064A])/, '$1. $2');
      line = line.replace(/\s+([،؛:.!؟])/g, '$1');
      return line.replace(/\s{2,}/g, ' ').trim();
    }).filter(Boolean).join('\n');
  }


  /* ================= المستويات واختبار تحديد المستوى ================= */
  const TIERS = [{ k: 1, name: 'أساسي' }, { k: 2, name: 'متوسط' }, { k: 3, name: 'متقدم' }];
  const tierName = (k) => (TIERS.find((t) => t.k === Number(k)) || TIERS[1]).name;
  /* مستوى السؤال مشتق من معرّفه بشكل ثابت: توزيع متساوٍ داخل البنك التجريبي */
  function tierOf(q) {
    const s2 = String((q && q.id) || '');
    let h = 0;
    for (let i = 0; i < s2.length; i++) { h = (h * 31 + s2.charCodeAt(i)) >>> 0; }
    return (h % 3) + 1;
  }

  const PLACE = { qs: [], idx: 0, answers: {}, secondsLeft: 0, timer: null, done: false, score: null };

  function placeStop() { if (PLACE.timer) { clearInterval(PLACE.timer); PLACE.timer = null; } }

  function buildPlacement() {
    const pool = bank();
    const picked = [];
    TIERS.forEach((t) => {
      const inTier = pool.filter((q) => tierOf(q) === t.k);
      const bySkill = {};
      inTier.forEach((q) => { (bySkill[q.skill] = bySkill[q.skill] || []).push(q); });
      const skills = Object.keys(bySkill);
      let i = 0;
      while (picked.filter((q) => tierOf(q) === t.k).length < 5 && i < 40) {
        const sk = skills[i % Math.max(1, skills.length)];
        const list = bySkill[sk] || [];
        const q = list.shift();
        if (q && picked.indexOf(q) < 0) picked.push(q);
        i += 1;
        if (!list.length && skills.length) { skills.splice(skills.indexOf(sk), 1); if (!skills.length) break; }
      }
    });
    return picked.slice(0, 15);
  }

  function renderPlacement() {
    ensureView('placement', 'place-body');
    const st2 = st();
    if (PLACE.done) {
      const score = PLACE.score;
      const level = score >= 75 ? 3 : (score >= 50 ? 2 : 1);
      $('#place-body').innerHTML = '' +
        '<header class="page-shell"><span class="eyebrow">تحديد المستوى</span><h1>مستواك: ' + tierName(level) + '</h1>' +
        '<p class="page-sub">من ' + PLACE.qs.length + ' سؤالًا، أجبت ' + score + '٪ صحيحة.</p></header>' +
        '<div class="card"><div class="row" style="align-items:center;gap:14px;flex-wrap:wrap">' +
          '<div class="pred-num"><b>' + score + '</b><span dir="ltr">/100</span></div>' +
          '<div class="grow"><b>نقطة البداية المقترحة: ' + tierName(level) + '</b>' +
          '<div class="small muted">سنقترح عليك أسئلة بهذا المستوى في التدريب والاختبارات، ويمكنك الصعود في أي وقت.</div></div>' +
        '</div>' +
        '<div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">' +
          '<a class="btn" href="#/plan">ابدأ خطتي</a><a class="btn ghost" href="#/mistakes">بنك أخطائي</a>' +
          '<button class="btn ghost" id="place-again">أعد الاختبار</button></div></div>' +
        '<p class="tiny muted" style="margin-top:10px">التقدير من أدائك في هذه الأسئلة داخل المنصة، وليس تصنيفًا رسميًا من هيئة تقويم التعليم والتدريب.</p>';
      const again = $('#place-again');
      if (again) again.onclick = () => { PLACE.done = false; PLACE.qs = []; PLACE.idx = 0; PLACE.answers = {}; renderPlacement(); };
      return;
    }
    if (!PLACE.qs.length) {
      const done = st2.placements && st2.placements.length;
      $('#place-body').innerHTML = '' +
        '<header class="page-shell"><span class="eyebrow">تحديد المستوى</span><h1>اعرف نقطة بدايتك</h1>' +
        '<p class="page-sub">15 سؤالًا في 15 دقيقة، موزعة على المستويات الثلاثة، تحدد المستوى الذي تبدأ منه.</p></header>' +
        '<div class="card"><div class="wiz-sum">' +
          TIERS.map((t) => '<div><span class="tiny muted">' + t.name + '</span><b>' + arN(5, Q_FORMS) + '</b></div>').join('') +
        '</div>' +
        '<p class="small muted" style="margin-top:10px">لا توجد إجابة صحيحة أو خاطئة على مستواك كشخص — النتيجة تحدد الأسئلة التي تبدأ بها فقط.</p>' +
        (done ? '<p class="small muted">آخر نتيجة: ' + st2.placements[0].score + '٪ — ' + tierName(st2.placements[0].level) + '</p>' : '') +
        '<button class="btn block" id="place-start" style="margin-top:12px">ابدأ تحديد المستوى</button></div>';
      const b0 = $('#place-start');
      if (b0) b0.onclick = () => {
        PLACE.qs = buildPlacement();
        PLACE.idx = 0; PLACE.answers = {}; PLACE.done = false; PLACE.score = null;
        PLACE.secondsLeft = 15 * 60;
        placeStop();
        PLACE.timer = setInterval(() => {
          PLACE.secondsLeft -= 1;
          const el = document.getElementById('place-timer');
          if (el) el.textContent = fmtClock(Math.max(0, PLACE.secondsLeft));
          if (PLACE.secondsLeft <= 0) { placeStop(); placeFinish(); }
        }, 1000);
        renderPlacement();
      };
      return;
    }
    const q = PLACE.qs[PLACE.idx];
    const picked = PLACE.answers[PLACE.idx];
    const order = shuffle(q.opts.map((o, j) => ({ o: o, j: j })));
    $('#place-body').innerHTML = '' +
      '<div class="exam-shell">' +
        '<div class="exam-head"><span class="chip">تحديد المستوى</span><span class="spacer" style="flex:1"></span>' +
          '<span class="timer" id="place-timer">' + fmtClock(Math.max(0, PLACE.secondsLeft)) + '</span></div>' +
        '<div class="progress-line"><i style="width:' + ((PLACE.idx + 1) / PLACE.qs.length * 100) + '%"></i></div>' +
        '<div class="q-card"><div class="q-meta"><span class="chip grey">سؤال ' + (PLACE.idx + 1) + ' من ' + PLACE.qs.length + '</span>' +
          '<span class="chip">' + tierName(tierOf(q)) + '</span></div>' +
          '<div class="q-text">' + esc(q.q) + '</div>' +
          '<div class="opts" id="place-opts">' + order.map((o, pos) =>
            '<button class="opt' + (picked === o.j ? ' selected' : '') + '" data-opt="' + o.j + '"><span class="k">' + LETTERS[pos] + '</span><span>' + esc(o.o) + '</span></button>').join('') + '</div>' +
          '<div class="test-actions"><button class="btn ghost" id="place-exit">خروج</button>' +
            '<button class="btn" id="place-next">' + (PLACE.idx === PLACE.qs.length - 1 ? 'أنهِ الاختبار' : 'التالي') + '</button></div>' +
        '</div></div>';
    $('#place-body').querySelectorAll('[data-opt]').forEach((b) => {
      b.onclick = () => {
        PLACE.answers[PLACE.idx] = Number(b.getAttribute('data-opt'));
        $('#place-body').querySelectorAll('.opt').forEach((o) => o.classList.remove('selected'));
        b.classList.add('selected');
      };
    });
    $('#place-next').onclick = () => {
      if (PLACE.idx === PLACE.qs.length - 1) placeFinish();
      else { PLACE.idx += 1; renderPlacement(); }
    };
    $('#place-exit').onclick = () => {
      if (!window.confirm('الخروج من تحديد المستوى؟ لن تُحفظ إجاباتك.')) return;
      placeStop(); PLACE.qs = []; A.go('#/'); A.route();
    };
  }

  function placeFinish() {
    placeStop();
    let correct = 0;
    PLACE.qs.forEach((q, i) => { if (PLACE.answers[i] === q.a) correct += 1; });
    PLACE.score = Math.round(correct / Math.max(1, PLACE.qs.length) * 100);
    PLACE.done = true;
    const level = PLACE.score >= 75 ? 3 : (PLACE.score >= 50 ? 2 : 1);
    const st2 = st();
    st2.placements = st2.placements || [];
    st2.placements.unshift({ score: PLACE.score, level: level, at: Date.now(), total: PLACE.qs.length });
    st2.level = level;
    A.persist();
    renderPlacement();
  }

  function examsList() {
    const s = st();
    s.exams = s.exams || [];
    return s.exams;
  }

  function loadPdfJs(cb) {
    if (window.pdfjsLib) { cb(); return; }
    const sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    sc.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        cb();
      }
    };
    sc.onerror = () => cb(new Error('load'));
    document.head.appendChild(sc);
  }

  function parseQuestions(text) {
    const lines = String(text || '').split(/\r?\n/);
    const blocks = [];
    let cur = null;
    const isQ = (l) => /^\s*[\(\[]?\s*(?:\d{1,3}|[\u0660-\u0669]{1,3})\s*[\)\].\-:]\s+\S/.test(l);
    const isOpt = (l) => !isQ(l) && /^\s*(?:[\(\[]?\s*[\u0621-\u064Aa-dA-D]\s*[\)\].\-:]|[-•*])\s+\S/.test(l);
    lines.forEach((raw) => {
      const line = raw.trim();
      if (!line) return;
      if (isQ(line)) {
        if (cur) blocks.push(cur);
        cur = { stem: line.replace(/^\s*(?:[\(\[]?\s*(?:\d{1,3}|[\u0660-\u0669]{1,3})\s*[\)\].\-:]\s*)/, ''), opts: [] };
      } else if (isOpt(line) && cur) {
        cur.opts.push(line.replace(/^\s*(?:[أ-يa-dA-D]|[\(\[][أ-يa-dA-D][\)\]]|[\u0660-\u0669\d])\s*[\)\].\-:]\s+/, '').replace(/^[-•*]\s+/, ''));
      } else if (cur) {
        if (cur.opts.length) cur.opts[cur.opts.length - 1] += ' ' + line;
        else cur.stem += ' ' + line;
      } else {
        blocks.push({ stem: line, opts: [] });
      }
    });
    if (cur) blocks.push(cur);
    const parsed = [], unparsed = [];
    blocks.forEach((b, i) => {
      if (b.stem && b.opts.length >= 2) {
        const opts = b.opts.slice(0, 4);
        while (opts.length < 4) opts.push('—');
        parsed.push({ id: 'x-' + i, q: b.stem, opts: opts, a: null, skill: SKILL_ORDER[0], exp: '' });
      } else if (b.stem) {
        unparsed.push({ stem: b.stem, opts: b.opts });
      }
    });
    return { parsed: parsed, unparsed: unparsed };
  }

  function renderExamWizard() {
    ensureView('exam-wizard', 'wiz-body');
    const w = wizState();
    const classes = Array.from(new Set(cohort().map((c) => c.klass || 'ثالث ثانوي — أ')));
    const klass = w.klass || classes[0];
    const roster = cohort().filter((c) => (c.klass || 'ثالث ثانوي — أ') === klass);
    const picked = roster.filter((c) => w.picked[c.name]).length;

    const missing = (w.parsed || []).filter((q) => q.a == null || q.a === '' || Number.isNaN(Number(q.a))).length;
    const steps = ['الملف', 'المراجعة', 'العدد', 'العرض', 'الطلاب', 'النشر'];
    const stepBar = '<div class="wiz-stepbar"><span class="wiz-progress">خطوة ' + w.step + ' من ' + steps.length + '</span>' +
      '<div class="wiz-steps" id="wiz-steps">' + steps.map((t, i) =>
      '<button class="wiz-step' + (w.step === i + 1 ? ' on' : '') + (w.step > i + 1 ? ' done' : '') + '" data-step="' + (i + 1) + '">' +
      '<span class="n">' + (i + 1) + '</span><span>' + t + '</span></button>').join('') + '</div></div>';

    let body = '';
    if (w.step === 1) {
      body = '<div class="lvl2">' +
        '<h2 class="wiz-h">١. ارفع ملف الأسئلة</h2>' +
        '<p class="small muted">PDF أو نص ملصق. القراءة تحدث داخل المتصفح، والملف لا يُرفع إلى أي خادم.</p>' +
        '<input id="wiz-file" type="file" accept="application/pdf,.txt,text/plain" style="position:absolute;width:1px;height:1px;opacity:0">' +
        '<label for="wiz-file" class="btn soft" style="display:inline-flex;gap:8px;margin-top:12px">' + icon('image') + ' اختر ملف PDF أو نصًا</label>' +
        '<div class="tiny muted" id="wiz-file-name" style="margin-top:8px">' + (w.fileName ? esc(w.fileName) : 'لم يُختر ملف بعد.') + '</div>' +
        '<div class="wiz-or">أو الصق الأسئلة هنا</div>' +
        '<textarea id="wiz-text" rows="8" style="width:100%;font-size:var(--fs-small);line-height:1.9" placeholder="١. نص السؤال&#10;أ) خيار&#10;ب) خيار&#10;ج) خيار&#10;د) خيار">' + esc(w.rawText) + '</textarea>' +
        '<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">' +
          '<button class="skill-btn" id="wiz-raw-toggle">النص كما قرأه الملف</button>' +
          '<button class="skill-btn" id="wiz-flip">اعكس اتجاه النص</button>' +
        '</div>' +
        '<div id="wiz-raw" class="notice" style="display:none;margin-top:10px;white-space:pre-wrap;font-size:var(--fs-label);max-height:220px;overflow:auto"></div>' +
        '<div class="row" style="margin-top:12px"><button class="btn" id="wiz-parse">حلّل الأسئلة</button></div>' +
        '<div id="wiz-msg" class="notice" style="display:none;margin-top:12px"></div>' +
      '</div>';
    } else if (w.step === 2) {
      body = '<div class="lvl2">' +
        '<h2 class="wiz-h">٢. راجع الأسئلة</h2>' +
        '<p class="small muted">ما قرأناه من الملف. عدّل أو احذف ما تحتاجه — لا نحذف شيئًا بصمت.</p>' +
        '<div class="row" style="gap:8px;margin:10px 0;flex-wrap:wrap"><span class="chip">' + arN(w.parsed.length, Q_FORMS) + ' جاهزة</span>' +
          (missing ? '<span class="chip warn">' + missing + ' تحتاج إجابة صحيحة</span>' : '<span class="chip ok">كلها بإجابة محددة</span>') +
          (w.unparsed.length ? '<span class="chip bad">' + w.unparsed.length + ' مقطع لم يُفهم</span>' : '') + '</div>' +
        w.parsed.map((q, i) =>
          '<div class="wiz-q"><div class="row"><b class="grow">' + (i + 1) + '.</b>' +
            '<button class="skill-btn" data-del="' + i + '">حذف</button></div>' +
            '<textarea class="wiz-stem" data-i="' + i + '" rows="2">' + esc(q.q) + '</textarea>' +
            q.opts.map((o, j) => '<div class="row" style="gap:6px;margin-top:6px"><input type="radio" name="ans' + i + '" value="' + j + '"' + (q.a === j ? ' checked' : '') + ' data-ans="' + i + '"><input class="wiz-opt" data-i="' + i + '" data-j="' + j + '" type="text" value="' + esc(o) + '" style="flex:1"></div>').join('') +
          '</div>').join('') +
        (w.unparsed.length ? '<h3 class="wiz-h" style="margin-top:16px">مقاطع لم تُفهم كسؤال</h3>' +
          '<p class="tiny muted">هذه نصوص ظهرت في الملف ولم نستطع تقسيمها إلى سؤال وخيارات. انسخ ما تحتاجه إلى سؤال جديد أو تجاهلها.</p>' +
          w.unparsed.map((u, i) => '<div class="wiz-unp"><div class="small">' + esc(u.stem.slice(0, 220)) + '</div>' +
            '<div class="row" style="margin-top:6px"><button class="skill-btn" data-conv="' + i + '">حوّله إلى سؤال</button></div></div>').join('') : '') +
        '<div class="row" style="margin-top:14px"><button class="btn ghost" id="wiz-back1">رجوع</button><button class="btn" id="wiz-next2">التالي</button></div>' +
      '</div>';
    } else if (w.step === 3) {
      body = '<div class="lvl2"><h2 class="wiz-h">٣. كم سؤالًا يرى كل طالب؟</h2>' +
        '<p class="small muted">البنك فيه ' + arN(w.parsed.length, Q_FORMS) + '. كل طالب يأخذ عددًا عشوائيًا مختلفًا من البنك نفسه، فلا يتطابق طالبان.</p>' +
        '<label class="field"><span>عدد الأسئلة لكل طالب</span><input id="wiz-count" type="number" min="1" max="' + Math.max(1, w.parsed.length) + '" value="' + w.count + '"></label>' +
        '<div class="row" style="margin-top:14px"><button class="btn ghost" id="wiz-back2">رجوع</button><button class="btn" id="wiz-next3">التالي</button></div></div>';
    } else if (w.step === 4) {
      body = '<div class="lvl2"><h2 class="wiz-h">٤. كيف يظهر الاختبار للطالب</h2>' +
        '<label class="field"><span>لغة الاختبار</span><select id="wiz-lang">' +
          [['ar', 'عربي'], ['en', 'إنجليزي'], ['auto', 'حسب لغة الطالب']].map((o) => '<option value="' + o[0] + '"' + (w.lang === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') +
        '</select></label>' +
        [['shuffleOpts', 'خلط الخيارات داخل السؤال'], ['shuffleQs', 'خلط ترتيب الأسئلة'], ['showTimer', 'إظهار المؤقت'], ['holdResult', 'إخفاء النتيجة حتى يغلق المعلم الاختبار']].map((o) =>
          '<label class="wiz-toggle"><input type="checkbox" data-opt="' + o[0] + '"' + (w[o[0]] ? ' checked' : '') + '><span>' + o[1] + '</span></label>').join('') +
        '<div class="row" style="margin-top:14px"><button class="btn ghost" id="wiz-back3">رجوع</button><button class="btn" id="wiz-next4">التالي</button></div></div>';
    } else if (w.step === 5) {
      body = '<div class="lvl2"><h2 class="wiz-h">٥. لمن يُرسل؟</h2>' +
        '<label class="field"><span>الفصل</span><select id="wiz-class">' + classes.map((c) => '<option' + (c === klass ? ' selected' : '') + '>' + c + '</option>').join('') + '</select></label>' +
        '<label class="wiz-toggle"><input type="checkbox" id="wiz-all"' + (w.mode === 'all' ? ' checked' : '') + '><span>كل طلاب الفصل (' + roster.length + ')</span></label>' +
        '<div class="wiz-roster">' + roster.map((c) =>
          '<label class="wiz-student"><input type="checkbox" data-pick="' + esc(c.name) + '"' + (w.picked[c.name] ? ' checked' : '') + (w.mode === 'all' ? ' disabled' : '') + '><span>' + esc(c.name) + '</span></label>').join('') + '</div>' +
        '<div class="row" style="margin-top:14px"><button class="btn ghost" id="wiz-back4">رجوع</button><button class="btn" id="wiz-next5">التالي</button></div></div>';
    } else {
      const aud = w.mode === 'all' ? roster.length : picked;
      body = '<div class="lvl3"><h2 class="wiz-h">٦. تأكيد النشر</h2>' +
        '<div class="wiz-sum">' +
          '<div><span class="tiny muted">حجم البنك</span><b>' + w.parsed.length + '</b></div>' +
          '<div><span class="tiny muted">لكل طالب</span><b>' + w.count + '</b></div>' +
          '<div><span class="tiny muted">الفصل</span><b style="font-size:var(--fs-small)">' + esc(klass) + '</b></div>' +
          '<div><span class="tiny muted">المستلمون</span><b style="font-size:var(--fs-small)">' + arN(aud, S_FORMS) + '</b></div>' +
        '</div>' +
        '<p class="small muted">سيظهر الاختبار لطلاب الفصل المحدد فقط، ويستطيع المعلم إغلاقه في أي وقت.</p>' +
        '<p class="small">' + arN(w.parsed.length, Q_FORMS) + '، ' + ((w.parsed || []).every((q) => q.a != null && q.a !== '') ? 'كلها بإجابة صحيحة محددة.' : 'بعضها بلا إجابة صحيحة — لا يمكن النشر.') + '</p>' +
        '<div class="row" style="margin-top:14px"><button class="btn ghost" id="wiz-back5">رجوع</button><button class="btn" id="wiz-publish">انشر الاختبار</button></div></div>';
    }

    $('#wiz-body').innerHTML = '' +
      '<header class="page-shell"><span class="eyebrow">اختبار جديد</span><h1>أنشئ اختبارًا من ملف</h1>' +
      '<p class="page-sub">ارفع الأسئلة، راجعها، حدّد العدد والعرض والطلاب، ثم انشر.</p></header>' +
      stepBar + body;

    const activeStep = $('#wiz-body .wiz-step.on');
    if (activeStep && activeStep.scrollIntoView) activeStep.scrollIntoView({ inline: 'center', block: 'nearest' });
    const msg = (t) => { const el = $('#wiz-msg'); if (el) { el.textContent = t; el.style.display = t ? 'block' : 'none'; } };
    $('#wiz-body').querySelectorAll('[data-step]').forEach((b) => {
      b.onclick = () => { const n = Number(b.getAttribute('data-step')); if (n <= w.step || w.parsed.length) { w.step = n; renderExamWizard(); } };
    });

    const file = $('#wiz-file');
    if (file) file.onchange = () => {
      const f = file.files && file.files[0];
      if (!f) return;
      w.fileName = f.name;
      const nameEl = $('#wiz-file-name'); if (nameEl) nameEl.textContent = f.name;
      if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) {
        msg('جارٍ قراءة الملف…');
        const reader = new FileReader();
        reader.onload = () => {
          loadPdfJs((e) => {
            if (e || !window.pdfjsLib) { msg('تعذّر تحميل قارئ PDF. الصق النص في المربع بالأسفل.'); return; }
            const task = window.pdfjsLib.getDocument({ data: new Uint8Array(reader.result) });
            task.promise.then((pdf) => {
              w.pages = pdf.numPages;
              const texts = [];
              let done = 0;
              for (let i = 1; i <= pdf.numPages; i++) {
                pdf.getPage(i).then((pg) => pg.getTextContent()).then((tc) => {
                  texts[i - 1] = pdfPageText(tc.items);
                  done += 1;
                  if (done === pdf.numPages) {
                    const all = texts.join('\n');
                    w.rawText = all;
                    w.rawOriginal = all;
                    const ta = $('#wiz-text'); if (ta) ta.value = all.slice(0, 20000);
                    w.noTextLayer = all.replace(/\s/g, '').length < 20;
                    msg(w.noTextLayer ? 'هذا الملف لا يحتوي طبقة نص (غالبًا صورة ممسوحة). لا يمكن قراءة الأسئلة منه، ويحتاج OCR. الصق النص يدويًا أو استخدم ملفًا نصيًا.' : 'قُرئ ' + pdf.numPages + ' صفحة، و' + all.replace(/\s/g, '').length + ' حرفًا. راجع النص ثم حلّل الأسئلة.');
                  }
                }).catch(() => { msg('تعذّرت قراءة إحدى الصفحات.'); });
              }
            }).catch(() => msg('تعذّر فتح ملف PDF.'));
          });
        };
        reader.readAsArrayBuffer(f);
      } else {
        const r2 = new FileReader();
        r2.onload = () => { w.rawText = String(r2.result || ''); const ta = $('#wiz-text'); if (ta) ta.value = w.rawText.slice(0, 20000); msg('قُرئ الملف النصي.'); };
        r2.readAsText(f);
      }
    };

    const rawBtn = $('#wiz-raw-toggle');
    if (rawBtn) rawBtn.onclick = () => {
      const box = $('#wiz-raw');
      if (!box) return;
      const showing = box.style.display !== 'none';
      if (!showing) { box.textContent = w.rawOriginal || w.rawText || ''; box.style.display = 'block'; rawBtn.textContent = 'أخفِ النص الأصلي'; }
      else { box.style.display = 'none'; rawBtn.textContent = 'النص كما قرأه الملف'; }
    };
    const flipBtn = $('#wiz-flip');
    if (flipBtn) flipBtn.onclick = () => {
      const ta = $('#wiz-text');
      if (!ta) return;
      ta.value = ta.value.split('\n').map((ln) => Array.from(ln).reverse().join('')).join('\n');
      w.rawText = ta.value;
      msg('عُكس اتجاه النص. راجعه ثم حلّل الأسئلة.');
    };
    const parse = $('#wiz-parse');
    if (parse) parse.onclick = () => {
      const t = ($('#wiz-text').value || '').trim();
      if (!t) { msg('الصق نص الأسئلة أولًا أو ارفع ملفًا.'); return; }
      w.rawText = t;
      const r = parseQuestions(t);
      w.parsed = r.parsed; w.unparsed = r.unparsed;
      if (!r.parsed.length) { msg('لم نتعرّف على أي سؤال بالصيغة المتوقعة. تأكد أن كل سؤال يبدأ برقم وأن الخيارات تبدأ بأ/ب/ج/د أو A/B/C/D.'); return; }
      w.step = 2; renderExamWizard();
    };

    const del = (i) => { w.parsed.splice(i, 1); renderExamWizard(); };
    $('#wiz-body').querySelectorAll('[data-del]').forEach((b) => { b.onclick = () => del(Number(b.getAttribute('data-del'))); });
    $('#wiz-body').querySelectorAll('.wiz-stem').forEach((ta) => { ta.onchange = () => { w.parsed[Number(ta.getAttribute('data-i'))].q = ta.value; }; });
    $('#wiz-body').querySelectorAll('.wiz-opt').forEach((inp) => { inp.onchange = () => { w.parsed[Number(inp.getAttribute('data-i'))].opts[Number(inp.getAttribute('data-j'))] = inp.value; }; });
    $('#wiz-body').querySelectorAll('[data-ans]').forEach((r) => { r.onchange = () => { w.parsed[Number(r.getAttribute('data-ans'))].a = Number(r.value); }; });
    $('#wiz-body').querySelectorAll('[data-conv]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.getAttribute('data-conv'));
        const u = w.unparsed[i];
        w.parsed.push({ id: 'x-c' + Date.now(), q: u.stem, opts: (u.opts.length ? u.opts : ['', '', '', '']).slice(0, 4).concat(['', '', '', '']).slice(0, 4), a: 0, skill: SKILL_ORDER[0], exp: '' });
        w.unparsed.splice(i, 1); renderExamWizard();
      };
    });

    const back1 = $('#wiz-back1'); if (back1) back1.onclick = () => { w.step = 1; renderExamWizard(); };
    const next2 = $('#wiz-next2'); if (next2) next2.onclick = () => {
      const miss = (w.parsed || []).filter((q) => q.a == null || q.a === '').length;
      if (miss) { msg('حدّد الإجابة الصحيحة لكل سؤال أولًا — باقٍ ' + miss + '. لا نعرف الإجابة من الملف، والقائمة لا تُنشر بإجابة تخمينية.'); return; }
      w.step = 3; renderExamWizard();
    };
    const back2 = $('#wiz-back2'); if (back2) back2.onclick = () => { w.step = 2; renderExamWizard(); };
    const next3 = $('#wiz-next3'); if (next3) next3.onclick = () => { w.count = Math.max(1, Math.min(w.parsed.length, Number($('#wiz-count').value) || 1)); w.step = 4; renderExamWizard(); };
    const back3 = $('#wiz-back3'); if (back3) back3.onclick = () => { w.step = 3; renderExamWizard(); };
    const next4 = $('#wiz-next4'); if (next4) next4.onclick = () => {
      w.lang = $('#wiz-lang').value;
      $('#wiz-body').querySelectorAll('[data-opt]').forEach((c) => { w[c.getAttribute('data-opt')] = c.checked; });
      w.step = 5; renderExamWizard();
    };
    const back4 = $('#wiz-back4'); if (back4) back4.onclick = () => { w.step = 4; renderExamWizard(); };
    const cls = $('#wiz-class'); if (cls) cls.onchange = () => { w.klass = cls.value; w.picked = {}; renderExamWizard(); };
    const all = $('#wiz-all'); if (all) all.onchange = () => { w.mode = all.checked ? 'all' : 'some'; renderExamWizard(); };
    $('#wiz-body').querySelectorAll('[data-pick]').forEach((c) => { c.onchange = () => { w.picked[c.getAttribute('data-pick')] = c.checked; }; });
    const next5 = $('#wiz-next5'); if (next5) next5.onclick = () => { w.step = 6; renderExamWizard(); };
    const back5 = $('#wiz-back5'); if (back5) back5.onclick = () => { w.step = 5; renderExamWizard(); };
    const pub = $('#wiz-publish'); if (pub) pub.onclick = () => {
      const miss = (w.parsed || []).filter((q) => q.a == null || q.a === '').length;
      if (miss) { msg('لا يمكن النشر قبل تحديد الإجابة الصحيحة لكل سؤال — باقٍ ' + miss + '.'); return; }
      const roster2 = cohort().filter((c) => (c.klass || 'ثالث ثانوي — أ') === klass);
      const aud = w.mode === 'all' ? roster2.map((c) => c.name) : roster2.filter((c) => w.picked[c.name]).map((c) => c.name);
      const exam = {
        id: 'exam-' + Date.now(), title: 'اختبار ' + fmtDay(new Date()), at: Date.now(),
        bank: w.parsed.slice(), perStudent: w.count, lang: w.lang,
        shuffleOpts: w.shuffleOpts, shuffleQs: w.shuffleQs, showTimer: w.showTimer, holdResult: w.holdResult,
        klass: klass, audience: aud, status: 'live', source: w.fileName || 'نص ملصق'
      };
      examsList().unshift(exam);
      A.persist();
      WIZ.step = 1; WIZ.parsed = []; WIZ.unparsed = []; WIZ.rawText = ''; WIZ.fileName = '';
      A.go('#/exams'); A.route();
    };
  }

  /* ================= قائمة اختبارات المعلم ================= */
  function renderExams() {
    ensureView('exams', 'exams-body');
    const list = examsList();
    $('#exams-body').innerHTML = '' +
      '<header class="page-shell"><span class="eyebrow">اختباراتي</span><h1>الاختبارات المنشورة</h1>' +
      '<p class="page-sub">كل اختبار منشور بحالته وعدد طلابه. أغلق الاختبار متى شئت.</p>' +
      '<div class="row" style="margin-top:10px"><a class="btn sm" href="#/exam-wizard">اختبار جديد</a></div></header>' +
      (list.length ? list.map((e) => '<div class="lvl2 exam-row">' +
        '<div class="row"><b class="grow">' + esc(e.title) + '</b><span class="chip ' + (e.status === 'live' ? 'ok' : 'grey') + '">' + (e.status === 'live' ? 'جارٍ' : 'مغلق') + '</span></div>' +
        '<div class="tiny muted" style="margin-top:4px">' + esc(e.klass) + ' · ' + arN(e.perStudent, Q_FORMS) + ' لكل طالب · ' + arN(e.audience.length, S_FORMS) + ' · ' + esc(e.source) + '</div>' +
        '<div class="row" style="margin-top:8px">' +
          (e.status === 'live' ? '<button class="btn sm ghost" data-close="' + e.id + '">أغلق الاختبار</button>' : '') +
          '<a class="btn sm soft" href="#/exam/' + e.id + '">معاينة كطالب</a>' +
        '</div></div>').join('')
        : '<div class="lvl1 small muted">لا اختبارات بعد. ابدأ باختبار جديد من ملف.</div>');
    $('#exams-body').querySelectorAll('[data-close]').forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute('data-close');
        const e = examsList().find((x) => x.id === id);
        if (e) { e.status = 'closed'; A.persist(); renderExams(); }
      };
    });
  }

  /* ================= أداء الاختبار المنشور (من جهة الطالب) ================= */
  /* ================= أداء الاختبار المنشور: محرك موقوت حقيقي ================= */
  const EXAM = { id: null, qs: [], idx: 0, answers: {}, startedAt: 0, secondsLeft: 0, timer: null, submitted: false, score: null, hold: false, exam: null };

  function examStop() { if (EXAM.timer) { clearInterval(EXAM.timer); EXAM.timer = null; } }

  const fmtClock = (sec) => {
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  function examStart(e) {
    examStop();
    const draw = shuffle(e.bank.slice()).slice(0, Math.min(e.perStudent, e.bank.length));
    EXAM.id = e.id; EXAM.exam = e; EXAM.qs = draw; EXAM.idx = 0; EXAM.answers = {};
    EXAM.startedAt = Date.now(); EXAM.submitted = false; EXAM.score = null;
    EXAM.hold = !!e.holdResult;
    const minutes = e.durationMin || Math.max(1, Math.round(draw.length * 1.2));
    EXAM.secondsLeft = minutes * 60;
    if (e.showTimer !== false) {
      EXAM.timer = setInterval(() => {
        EXAM.secondsLeft -= 1;
        const el = document.getElementById('exam-timer');
        if (el) el.textContent = fmtClock(Math.max(0, EXAM.secondsLeft));
        if (EXAM.secondsLeft <= 0) { examStop(); examSubmit(true); }
      }, 1000);
    }
    renderExamRun(e.id);
  }

  function examSubmit(auto) {
    if (EXAM.submitted) return;
    examStop();
    let correct = 0;
    EXAM.qs.forEach((q, i) => { if (EXAM.answers[i] === q.a) correct += 1; });
    EXAM.submitted = true;
    EXAM.score = Math.round(correct / Math.max(1, EXAM.qs.length) * 100);
    const st2 = st();
    st2.examRuns = st2.examRuns || [];
    st2.examRuns.unshift({ examId: EXAM.id, at: Date.now(), score: EXAM.score, correct: correct, total: EXAM.qs.length, auto: !!auto, student: st2.student || '' });
    A.persist();
    renderExamRun(EXAM.id);
  }

  function renderExamRun(id) {
    ensureView('exam', 'exam-body');
    const e = examsList().find((x) => x.id === id);
    if (!e) { $('#exam-body').innerHTML = '<div class="lvl1">الاختبار غير موجود.</div>'; return; }
    if (EXAM.id !== id || !EXAM.qs.length) {
      $('#exam-body').innerHTML = '' +
        '<header class="page-shell"><span class="eyebrow">اختبار المعلم</span><h1>' + esc(e.title) + '</h1>' +
        '<p class="page-sub">' + esc(e.klass) + ' · ' + arN(Math.min(e.perStudent, e.bank.length), Q_FORMS) + ' · ' + (e.status === 'live' ? 'مفتوح' : 'مغلق') + '</p></header>' +
        '<div class="lvl2"><div class="wiz-sum">' +
          '<div><span class="tiny muted">الأسئلة</span><b>' + Math.min(e.perStudent, e.bank.length) + '</b></div>' +
          '<div><span class="tiny muted">المؤقت</span><b style="font-size:var(--fs-small)">' + (e.showTimer === false ? 'مخفي' : 'مفعّل') + '</b></div>' +
          '<div><span class="tiny muted">النتيجة</span><b style="font-size:var(--fs-small)">' + (e.holdResult ? 'عند المعلم' : 'فورية') + '</b></div>' +
        '</div>' +
        '<p class="small muted">أسئلة عشوائية من بنك الاختبار، بلا رجوع إلى سؤال سابق.</p>' +
        '<div class="row" style="margin-top:12px">' +
          (e.status === 'live' ? '<button class="btn" id="exam-start">ابدأ الاختبار</button>' : '<span class="chip grey">أُغلق هذا الاختبار</span>') +
          '<a class="btn ghost" href="#/exams">رجوع</a></div></div>';
      const b0 = $('#exam-start');
      if (b0) b0.onclick = () => examStart(e);
      return;
    }

    if (EXAM.submitted) {
      const r = EXAM.score;
      const shown = EXAM.hold ? null : r;
      $('#exam-body').innerHTML = '' +
        '<header class="page-shell"><span class="eyebrow">تسليم</span><h1>تم تسليم الاختبار</h1>' +
        '<p class="page-sub">' + esc(e.title) + '</p></header>' +
        (shown == null
          ? '<div class="lvl2"><b>أُرسلت إجاباتك إلى المعلم.</b><p class="small muted">النتيجة تظهر عند إعلانها من المعلم.</p><a class="btn ghost" href="#/">الرئيسية</a></div>'
          : '<div class="score-hero-card"><div class="score-dial"><svg class="ring-svg" viewBox="0 0 240 240"><circle cx="120" cy="120" r="104" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="14"/><circle class="ring-progress" cx="120" cy="120" r="104" fill="none" stroke="#CFE9D8" stroke-width="14" stroke-linecap="round" stroke-dasharray="653.5" stroke-dashoffset="' + (653.5 * (1 - shown / 100)).toFixed(1) + '" transform="rotate(-90 120 120)"/></svg>' +
            '<div class="score-dial-val"><b>' + shown + '</b><span dir="ltr">/100</span></div></div>' +
            '<div class="score-chips"><span class="glass-chip">' + EXAM.qs.length + ' أسئلة</span><span class="glass-chip">اختبار المعلم</span></div>' +
            '<div class="score-actions"><a class="btn solid-light" href="#/">الرئيسية</a><a class="btn glass" href="#/exams">اختباراتي</a></div></div>');
      return;
    }

    const q = EXAM.qs[EXAM.idx];
    const picked = EXAM.answers[EXAM.idx];
    const opts = q.opts.map((o, j) => ({ o: o, j: j }));
    const order = e.shuffleOpts === false ? opts : shuffle(opts);
    $('#exam-body').innerHTML = '' +
      '<div class="exam-shell">' +
        '<div class="exam-head"><span class="chip">' + esc(e.title) + '</span><span class="spacer" style="flex:1"></span>' +
        (e.showTimer === false ? '' : '<span class="timer" id="exam-timer">' + fmtClock(Math.max(0, EXAM.secondsLeft)) + '</span>') + '</div>' +
        '<div class="progress-line"><i style="width:' + ((EXAM.idx + 1) / EXAM.qs.length * 100) + '%"></i></div>' +
        '<div class="q-card"><div class="q-meta"><span class="chip grey">سؤال ' + (EXAM.idx + 1) + ' من ' + EXAM.qs.length + '</span></div>' +
          '<div class="q-text">' + esc(q.q) + '</div>' +
          '<div class="opts" id="exam-opts">' + order.map((o, pos) =>
            '<button class="opt' + (picked === o.j ? ' selected' : '') + '" data-opt="' + o.j + '"><span class="k">' + LETTERS[pos] + '</span><span>' + esc(o.o) + '</span></button>').join('') + '</div>' +
          '<div class="test-actions"><button class="btn ghost" id="exam-exit">خروج</button>' +
            '<button class="btn" id="exam-next">' + (EXAM.idx === EXAM.qs.length - 1 ? 'تسليم الاختبار' : 'التالي') + '</button></div>' +
        '</div>' +
      '</div>';

    $('#exam-body').querySelectorAll('[data-opt]').forEach((b) => {
      b.onclick = () => {
        EXAM.answers[EXAM.idx] = Number(b.getAttribute('data-opt'));
        $('#exam-body').querySelectorAll('.opt').forEach((o) => o.classList.remove('selected'));
        b.classList.add('selected');
      };
    });
    $('#exam-next').onclick = () => {
      if (EXAM.idx === EXAM.qs.length - 1) examSubmit(false);
      else { EXAM.idx += 1; renderExamRun(id); }
    };
    $('#exam-exit').onclick = () => {
      if (!window.confirm('الخروج من الاختبار؟ لن تُحفظ إجاباتك.')) return;
      examStop(); EXAM.qs = []; A.go('#/'); A.route();
    };
  }

  /* ================= أكواد الدعوة ================= */
  const REF_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  function refState() {
    const s = st();
    s.referral = s.referral || { code: '', invites: [], incoming: '', joined: false };
    if (!s.referral.invites) s.referral.invites = [];
    return s.referral;
  }

  /* الأكواد لاتينية دائمًا حتى تعمل في أي رابط أو رسالة دون ترميز. */
  function makeCode() {
    let tail = '';
    for (let i = 0; i < 4; i++) tail += REF_ALPHA[Math.floor(Math.random() * REF_ALPHA.length)];
    return 'MST-' + tail;
  }

  function refCode() {
    const r = refState();
    if (!r.code) { r.code = makeCode(); A.persist(); }
    return r.code;
  }

  function refLink(code) {
    return siteBase() + '#/referral/' + encodeURIComponent(code || refCode());
  }

  const REF_REWARD = { friend: 'خصم 25٪ لصديقك على أول شهر', you: 'شهر مجاني لك عند اشتراك كل صديق', cap: '3 أصدقاء = فصل دراسي كامل مجانًا' };

  function renderReferral(arg) {
    ensureView('referral', 'ref-body');
    const r = refState();
    const code = refCode();
    if (arg && arg !== code && !r.incoming) { r.incoming = decodeURIComponent(arg); A.persist(); }
    const invites = r.invites;
    const joined = invites.filter((i) => i.status === 'joined').length;
    const progress = Math.min(100, Math.round(joined / 3 * 100));
    const top = cohort().slice().sort((a, b) => ((b.attempts||0)*7+(b.readiness||0)) - ((a.attempts||0)*7+(a.readiness||0))).slice(0, 4).map((c, i) => ({ name: c.name, code: 'MST-' + String(1000 + (c.attempts || 0) * 7 + (c.readiness || 0)).slice(-4), n: Math.max(1, Math.round(((c.attempts || 0) * 7 + (c.readiness || 0)) / 12)) }));

    $('#ref-body').innerHTML = '' +
      '<div class="row" style="margin-bottom:10px"><span class="chip gold">أكواد الدعوة</span><span style="flex:1"></span>' +
        '<a class="btn sm ghost" href="#/pricing">الاشتراك</a></div>' +
      (r.incoming && r.incoming !== code ? '<div class="notice" style="margin-bottom:10px">وصلت عبر دعوة من <b>' + esc(r.incoming) + '</b> — خصم 25٪ على أول شهر لك.</div>' : '') +
      '<h1 style="font-size:var(--fs-title)">ادعُ صديقًا، واكسب شهرًا</h1>' +
      '<p class="small muted" style="margin-top:4px">كل صديق يشترك باسم كودك يمنحك شهرًا مجانًا، ويمنحه خصم 25٪ على أول شهر.</p>' +
      '<div class="card" style="margin-top:12px;text-align:center"><div class="tiny muted">كودك' + (st().student ? ' — ' + esc(st().student) : '') + '</div>' +
        '<div style="font-size:var(--fs-title);font-weight:800;letter-spacing:2px;margin:6px 0">' + esc(code) + '</div>' +
        '<div class="link-box"><input id="ref-url" type="text" readonly value="' + esc(refLink(code)) + '"></div>' +
        '<div class="row" style="margin-top:10px;gap:8px;justify-content:center"><button class="btn sm soft" id="ref-copy">نسخ رابط الدعوة</button>' +
          '<button class="btn sm ghost" id="ref-share">نسخ رسالة الدعوة</button></div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>مكافآتك</h2></div>' +
        '<div class="skill-row"><span class="name">' + REF_REWARD.you + '</span></div>' +
        '<div class="skill-row"><span class="name">' + REF_REWARD.friend + '</span></div>' +
        '<div class="skill-row"><span class="name">' + REF_REWARD.cap + '</span></div>' +
        '<div class="row" style="margin-top:10px"><span class="bar" style="flex:1"><i style="width:' + progress + '%"></i></span><b style="font-size:var(--fs-label)">' + joined + ' / 3</b></div>' +
        '<div class="tiny muted" style="margin-top:6px">' + (joined >= 3 ? 'وصلت إلى المكافأة الكاملة.' : 'باقٍ ' + (3 - joined) + ' أصدقاء على الفصل المجاني.') + '</div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>من دخل بكودك</h2><span class="spacer"></span><span class="chip">' + invites.length + '</span></div>' +
        (invites.length ? invites.map((iv) => '<div class="student-row"><span class="rank">·</span><span class="who"><b>' + esc(iv.name) + '</b>' +
          '<div class="tiny muted">' + esc(iv.day) + ' · ' + (iv.status === 'joined' ? 'اشترك — يُحسب لك شهر' : 'سجّل ولم يشترك بعد') + '</div></span></div>').join('')
          : '<div class="tiny muted">لا أحد بعد. انسخ الرابط وأرسله في مجموعة الصف.</div>') +
        '<div class="row" style="margin-top:10px"><button class="btn sm ghost" id="ref-demo">أضف إحالة تجريبية</button></div>' +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>أكثر الطلاب دعوة</h2><span class="spacer"></span><span class="chip">هذا الشهر</span></div>' +
        top.map((t, i) => '<div class="student-row"><span class="rank' + (i === 0 ? ' top' : '') + '">' + (i + 1) + '</span>' +
          '<span class="who"><b>' + esc(t.name) + '</b><div class="tiny muted">' + esc(t.code) + ' · ' + t.n + ' دعوة</div></span></div>').join('') +
      '</div>' +
      '<div class="card"><div class="card-head"><h2>للمعلم</h2></div>' +
        '<div class="small muted">كود المعلم يُستخدم في أول حصة: كل طالب يدخل به يُضاف إلى فصلك تلقائيًا، وتظهر إحالاته في لوحة المعلم.</div>' +
        '<div class="link-box" style="margin-top:8px"><input id="ref-teacher" type="text" readonly value="' + esc(siteBase() + '#/referral/USTADH-' + code.split('-').pop()) + '"></div>' +
        '<div class="row" style="margin-top:8px"><button class="btn sm soft" id="ref-teacher-copy">نسخ رابط المعلم</button></div>' +
      '</div>' +
      '<div class="notice">النسخة التجريبية تحسب الإحالات على هذا الجهاز فقط. النسخة الكاملة تربط الكود بحساب الطالب على الخادم، فتُحتسب الدعوة عند التسجيل والاشتراك فعلًا.</div>';

    const c1 = $('#ref-copy'); if (c1) c1.onclick = (e) => copyText(refLink(code), e.currentTarget);
    const c2 = $('#ref-share'); if (c2) c2.onclick = (e) => copyText('جرّب منصة مستوى للقدرات معي — خصم 25٪ على أول شهر بكود ' + code + '\n' + refLink(code), e.currentTarget);
    const c3 = $('#ref-teacher-copy'); if (c3) c3.onclick = (e) => copyText($('#ref-teacher').value, e.currentTarget);
    const demo = $('#ref-demo');
    if (demo) demo.onclick = () => {
      const names = ['صديق من مجموعة الصف', 'طالب من المدرسة', 'صديق من السناب'];
      r.invites.unshift({ name: names[r.invites.length % names.length], day: fmtDay(new Date()), status: r.invites.length % 2 === 0 ? 'joined' : 'registered' });
      A.persist(); renderReferral();
    };
  }

  /* ================= الاشتراك ================= */
  function renderPricing() {
    const plans = [
      { name: 'تجربة مجانية', price: '0', per: 'بلا بطاقة', best: false, cta: 'ابدأ التجربة', feats: ['3 أيام كاملة من كل الميزات', 'أو 10 أسئلة يوميًا بلا حد زمني', 'تحليل المهارات والشرح لكل سؤال', 'لا يُطلب أي بيانات دفع'] },
      { name: 'شهري', price: '49', per: 'ريال / شهر', best: true, cta: 'اشترك شهريًا', feats: ['محاولات اختبار كاملة غير محدودة', 'بنك الأخطاء والتدريب الموجّه', 'خطة يومية تكيفية حتى موعد الاختبار', 'حصص مباشرة أسبوعية'] },
      { name: 'فصلي', price: '129', per: 'ريال / فصل دراسي', best: false, cta: 'اشترك للفصل', feats: ['كل ما في الشهري', 'توفير نحو 12٪ عن الدفع الشهري', 'تقرير جاهزية قبل الاختبار', 'أولوية في الحصص المباشرة'] }
    ];

    $('#pricing-body').innerHTML = '' +
      '<h1 style="font-size:var(--fs-title)">الاشتراك</h1>' +
      '<p class="small muted" style="margin-top:4px">خطط لطلاب القدرات: تجربة مجانية بلا بطاقة، ثم شهري أو فصلي. الأسعار معروضة بالريال.</p>' +
      '<div class="plan-grid" style="margin-top:16px">' +
        plans.map((p) => '<div class="' + (p.best ? 'lvl3 plan-card' : 'lvl2 plan-card') + '">' +
          (p.best ? '<span class="plan-flag">الأكثر اختيارًا</span>' : '') +
          '<b class="plan-name">' + p.name + '</b>' +
          '<div class="plan-price">' + p.price + ' <small>' + p.per + '</small></div>' +
          '<ul class="plan-feats">' + p.feats.map((f) => '<li>' + f + '</li>').join('') + '</ul>' +
          '<a class="btn ' + (p.best ? '' : 'ghost') + ' block" href="#/mock">' + p.cta + '</a>' +
        '</div>').join('') +
      '</div>' +
      '<div class="card">' +
        '<div class="card-head"><h2>ترخيص مدرسة أو مركز</h2></div>' +
        '<div class="row"><div class="grow"><div class="price" style="font-size:var(--fs-title)">249 <small style="font-size:var(--fs-label);color:#64756d">ريال / طالب / سنة</small></div>' +
        '<div class="small muted">يشمل لوحة المعلم، تقرير الصف برابط واحد، ولوحة المركز لكل الفصول. الحد الأدنى 30 طالبًا.</div></div></div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="card-head"><h2>طرق الدفع</h2></div>' +
        '<div class="pay-methods">' +
          '<span class="pay"><span class="logo">' + icon('mada') + '</span>مدى</span>' +
          '<span class="pay"><span class="logo">' + icon('apple') + '</span>Apple Pay</span>' +
          '<span class="pay"><span class="logo">' + icon('stc') + '</span>STC Pay</span>' +
        '</div>' +
        '<div class="notice" style="margin-top:12px">الدفع غير مُفعّل في هذه النسخة التجريبية، ولن يُخصم أي مبلغ. عند التشغيل تُربط بوابة سعودية (ميسر أو سلة) بحساب المركز، فتُحصَّل الاشتراكات بمدى وApple Pay وSTC Pay.</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="card-head"><h2>ادعُ صديقًا</h2></div>' +
        '<div class="small muted">لكل طالب كود دعوة: صديقك يحصل على خصم 25٪ على أول شهر، وأنت على شهر مجاني لكل صديق يشترك، وفصل كامل عند ثلاثة.</div>' +
        '<div class="row" style="margin-top:10px"><a class="btn sm soft" href="#/referral">كودي ورابط الدعوة</a></div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="card-head"><h2>أسئلة متكررة</h2></div>' +
        '<div class="bank-item"><div class="q">هل الدرجة المعروضة هي درجة قياس؟</div><div class="small muted">لا. الدرجة تقديرية على مقياس 100 لقياس التقدم، ودرجة قياس الرسمية تُصدر من هيئة تقويم التعليم والتدريب.</div></div>' +
        '<div class="bank-item"><div class="q">هل الأسئلة من أسئلة قياس الفعلية؟</div><div class="small muted">لا. كل الأسئلة من تأليفنا بأسلوب اختبار القدرات ومستواه، ولا تنقل أسئلة محمية الحقوق.</div></div>' +
        '<div class="bank-item"><div class="q">كم مدة صلاحية درجة قياس؟</div><div class="small muted">خمس سنوات، ويمكن دخول الاختبار حتى خمس مرات.</div></div>' +
      '</div>';
  }

  /* ================= بنك الأخطاء ================= */

  /* ================= ورقة عمل قابلة للطباعة ================= */
  const SHEET = { n: 20, key: true, from: '' };

  function sheetPool() {
    const exams = (st().exams || []);
    if (SHEET.from) {
      const ex = exams.find((x) => x.id === SHEET.from);
      if (ex) return ex.bank.slice();
    }
    return bank().slice();
  }

  function renderWorksheet() {
    ensureView('worksheet', 'sheet-body');
    const pool = sheetPool();
    const count = Math.max(1, Math.min(pool.length, SHEET.n));
    const qs = pool.slice(0, count);
    const exams = (st().exams || []);
    $('#sheet-body').innerHTML = '' +
      '<header class="page-shell"><span class="eyebrow">طباعة</span><h1>ورقة عمل</h1>' +
      '<p class="page-sub">أسئلة مرتبة بمساحة للإجابة، ومفتاح إجابات في آخر الورقة. اطبعها أو احفظها PDF من نافذة الطباعة.</p></header>' +
      '<div class="card no-print"><div class="row" style="gap:10px;flex-wrap:wrap">' +
        '<label class="field" style="margin:0"><span>عدد الأسئلة</span><input id="sheet-n" type="number" min="1" max="' + pool.length + '" value="' + count + '"></label>' +
        (exams.length ? '<label class="field" style="margin:0"><span>المصدر</span><select id="sheet-from"><option value="">كل البنك</option>' +
          exams.map((e) => '<option value="' + esc(e.id) + '"' + (SHEET.from === e.id ? ' selected' : '') + '>' + esc(e.title) + '</option>').join('') + '</select></label>' : '') +
        '<label class="wiz-toggle" style="align-self:end"><input type="checkbox" id="sheet-key"' + (SHEET.key ? ' checked' : '') + '><span>مفتاح الإجابات</span></label>' +
        '<button class="btn" id="sheet-print" style="align-self:end">اطبع أو احفظ PDF</button>' +
      '</div></div>' +
      '<div class="sheet" id="sheet-printable">' +
        '<div class="sheet-head"><b>مستوى — ورقة عمل القدرات</b><span>' + arN(qs.length, Q_FORMS) + '</span></div>' +
        qs.map((q, i) => '<div class="sheet-q"><div class="sheet-stem">' + (i + 1) + '. ' + esc(q.q) + '</div>' +
          '<div class="sheet-opts">' + q.opts.map((o, j) => '<span>' + LETTERS[j] + ') ' + esc(o) + '</span>').join('') + '</div>' +
          '<div class="sheet-line"></div></div>').join('') +
        (SHEET.key ? '<div class="sheet-key"><b>مفتاح الإجابات</b><div dir="ltr" style="text-align:left">' + qs.map((q, i) => (i + 1) + ' — ' + LETTERS[q.a]).join(' · ') + '</div></div>' : '') +
        '<div class="sheet-foot">الأسئلة من تأليفنا بأسلوب اختبار القدرات العام — لا تنقل أسئلة هيئة تقويم التعليم والتدريب.</div>' +
      '</div>';
    const n = $('#sheet-n');
    if (n) n.onchange = () => { SHEET.n = Math.max(1, Math.min(pool.length, Number(n.value) || 1)); renderWorksheet(); };
    const from = $('#sheet-from');
    if (from) from.onchange = () => { SHEET.from = from.value; renderWorksheet(); };
    const key = $('#sheet-key');
    if (key) key.onchange = () => { SHEET.key = key.checked; renderWorksheet(); };
    const pr = $('#sheet-print');
    if (pr) pr.onclick = () => window.print();
  }

  function renderMistakes() {
    const list = A.mistakeList ? A.mistakeList() : [];
    const due = A.mistakeDue ? A.mistakeDue() : list;
    const bySkill = {};
    list.forEach((x) => { bySkill[x.q.skill] = (bySkill[x.q.skill] || 0) + 1; });
    const chips = Object.keys(bySkill).map((s) => '<span class="chip">' + s + ' · ' + bySkill[s] + '</span>').join(' ');
    const dayText = (ts) => {
      const d = Math.ceil((ts - Date.now()) / 86400000);
      if (d <= 0) return 'مستحق الآن';
      if (d === 1) return 'غدًا';
      if (d === 2) return 'بعد يومين';
      return 'بعد ' + arN(d, { one: 'يوم', two: 'يومين', few: 'أيام', many: 'يومًا' });
    };

    $('#mistakes-body').innerHTML = '' +
      '<h1 style="font-size:var(--fs-title)">بنك الأخطاء</h1>' +
      '<p class="small muted" style="margin-top:4px">كل سؤال أخطأت فيه يعود إليك على أربعة فواصل متزايدة — بعد يوم، ثم 3 أيام، ثم 7 أيام، ثم 16 يومًا — ويخرج من البنك بعد أربع مراجعات ناجحة.</p>' +
      (list.length
        ? '<div class="card" style="margin-top:12px"><div class="row" style="flex-wrap:wrap;gap:10px"><div class="grow">' +
            '<b>' + arN(list.length, Q_FORMS) + ' في البنك</b>' +
            '<div class="row" style="margin-top:6px;gap:5px">' + (due.length ? '<span class="chip warn">' + arN(due.length, Q_FORMS) + ' مستحق اليوم</span>' : '<span class="chip ok">لا شيء مستحق اليوم</span>') + chips + '</div></div>' +
            (due.length ? '<button class="btn" id="drill-mistakes">راجع المستحق (' + due.length + ')</button>' : '<button class="btn ghost" id="drill-mistakes">تدرّب على الكل</button>') + '</div></div>'
        : '<div class="card" style="margin-top:12px"><b>البنك فاضٍ.</b><div class="small muted">كل إجابة صحيحة تُخرج سؤالها من البنك بعد أربع مراجعات ناجحة. ابدأ اختبارًا ليظهر هنا ما يحتاج مراجعة.</div><a class="btn sm" style="margin-top:10px" href="#/mock">ابدأ اختبارًا</a></div>') +
      (list.length ? '<h2 class="section-title">الأسئلة</h2>' + list.map((x) =>
        '<div class="card" style="margin-bottom:10px"><div class="row" style="flex-wrap:wrap;gap:6px"><span class="chip">' + x.q.skill + '</span>' +
        '<span class="chip grey">المراجعة ' + Math.min(4, Math.max(1, x.box || 1)) + ' من 4</span>' +
        '<span class="chip' + (x.due <= Date.now() ? ' warn' : '') + '">' + dayText(x.due) + '</span></div>' +
        '<div class="q-text" style="font-size:var(--fs-small);margin-top:8px">' + esc(x.q.q.length > 150 ? x.q.q.slice(0, 150) + '…' : x.q.q) + '</div>' +
        '<div class="small" style="margin-top:6px;color:var(--ok)">الإجابة الصحيحة: ' + esc(x.q.opts[x.q.a]) + '</div>' +
        (x.q.exp ? '<div class="tiny muted" style="margin-top:6px;line-height:1.9">' + esc(x.q.exp) + '</div>' : '') +
        '</div>').join('') : '');

    const btn = $('#drill-mistakes');
    if (btn) btn.onclick = () => {
      const qs = (due.length ? due : list).map((x) => x.q);
      startDrill('أخطائي', qs, due.length ? 'مراجعة المستحق اليوم' : 'تدريب على أخطائي');
    };
  }

  /* ================= التصدير ================= */
  A.renderResult = renderResult;
  A.startDrill = startDrill;
  A.renderDrill = renderDrill;
  A.renderTeacher = renderTeacher;
  A.renderLiveList = renderLiveList;
  A.renderRoom = renderRoom;
  A.renderPricing = renderPricing;
  A.renderMistakes = renderMistakes;
  A.renderPlan = renderPlan;
  A.renderReport = renderReport;
  ensureReportView();
  if (A.registerModule) A.registerModule({ id: 'report', render: renderReport });
  A.renderSchool = renderSchool;
  ensureView('school');
  if (A.registerModule) A.registerModule({ id: 'school', render: renderSchool });
  ensureView('daily-question', 'daily-body');
  ensureView('upload-question', 'up-body');
  ensureView('referral', 'ref-body');
  A.renderReferral = renderReferral;
  ensureView('exam-wizard', 'wiz-body');
  ensureView('exams', 'exams-body');
  ensureView('exam', 'exam-body');
  A.renderExamWizard = renderExamWizard;
  A.renderExams = renderExams;
  A.renderExamRun = renderExamRun;
  if (A.registerModule) A.registerModule({ id: 'exam-wizard', render: renderExamWizard });
  if (A.registerModule) A.registerModule({ id: 'exams', render: renderExams });
  if (A.registerModule) A.registerModule({ id: 'exam', render: renderExamRun });
  if (A.registerModule) A.registerModule({ id: 'referral', render: renderReferral });
  A.renderUpload = renderUpload;
  if (A.registerModule) A.registerModule({ id: 'upload-question', render: renderUpload });
  A.renderDaily = renderDaily;
  if (A.registerModule) A.registerModule({ id: 'daily-question', render: renderDaily });
  if (A.registerModule) A.registerModule({ id: 'placement', render: renderPlacement });
  if (A.registerModule) A.registerModule({ id: 'worksheet', render: renderWorksheet });
  A.dailyQuestion = dailyQuestion;
  A.telegramText = telegramText;
  A.icon = icon;
  A.reportLink = reportLink;
  A.buildClassReport = buildClassReport;
  A.jitsiUrl = jitsiUrl;
})();
