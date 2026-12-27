/* منصة «مستوى» — صفحة الواجهة (Landing) وصفحة الدخول، مع حركة وانتقالات. */
(function () {
  'use strict';

  /* تحميل Cairo للعناوين والأرقام (بدون تعديل index.html) */
  (function loadCairo() {
    if (document.querySelector('link[data-cairo]')) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.setAttribute('data-cairo', '1');
    l.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@700;800;900&display=swap';
    document.head.appendChild(l);
  })();

  const A = window.QDApp;
  const $ = (s) => document.querySelector(s);
  const esc = A.esc;

  const FEATURES = [
    { icon: 'target', title: 'اختبار يشبه الحقيقي', text: 'قسم لفظي ثم كمي، مؤقت واحد، بلا رجوع، وتسليم تلقائي عند انتهاء الوقت.' },
    { icon: 'chart', title: 'تحليل لكل مهارة', text: 'الدرجة وحدها لا تكفي: كل سؤال موسوم بمهارته الفرعية، وترى أداءك في كل واحدة.' },
    { icon: 'loop', title: 'تدريب على الضعف', text: 'بعد كل اختبار قائمة مرتّبة بأضعف مهاراتك، وضغطة واحدة تبدأ تدريبًا عليها وحدها.' },
    { icon: 'board', title: 'لوحة المعلم', text: 'طلابك مرتّبون بالجاهزية، وأضعف مهارة في الصف ظاهرة، وبنك أسئلة تُضيف إليه بنفسك.' }
  ];

  const STEPS = [
    { n: '1', t: 'ادخل باسمك', d: 'بلا حساب ولا كلمة مرور في النسخة التجريبية.' },
    { n: '2', t: 'اختبر نفسك', d: '40 سؤالًا في 40 دقيقة، أو اختبار سريع في 12 دقيقة.' },
    { n: '3', t: 'اعرف ضعفك', d: 'تحليل بالمهارة، ثم تدريب موجّه على الأضعف.' }
  ];

  const STATS = [
    { v: 66, l: 'سؤالًا موسومًا بمهارته' },
    { v: 8, l: 'مهارات فرعية' },
    { v: 40, l: 'سؤالًا في الاختبار' },
    { v: 100, l: 'درجة تقديرية' }
  ];

  /* ============ الحلقة (نفس الحلقة في المؤقت وفي لوحة الجاهزية) ============ */
  function ringSvg(size, value, opts) {
    const o = opts || {};
    const r = size / 2 - 14;
    const c = 2 * Math.PI * r;
    const v = Math.max(0, Math.min(100, value == null ? 0 : value));
    const off = c * (1 - v / 100);
    return '<svg class="ring-svg' + (o.cls ? ' ' + o.cls : '') + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + (o.label || '') + '">' +
      '<defs><linearGradient id="ringGrad' + size + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#12a184"/><stop offset="100%" stop-color="#a9f0d8"/>' +
      '</linearGradient></defs>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="14"/>' +
      '<circle class="ring-progress" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="url(#ringGrad' + size + ')" stroke-width="14" stroke-linecap="round"' +
        ' stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + c.toFixed(1) + '" data-target="' + off.toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
      '</svg>';
  }

  /* ============ المشهد: طالب داخل اختبار موقوت ============ */
  function sceneSvg() {
    let paper = '';
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      const y = 96 + r * 26;
      paper += '<rect x="18" y="' + y + '" width="86" height="3" rx="1.5" fill="#0b2a24" opacity=".28"/>';
      for (let b = 0; b < 4; b++) {
        paper += '<circle class="bub b' + r + '" cx="' + (18 + b * 24) + '" cy="' + (y + 14) + '" r="6" fill="none" stroke="#0b2a24" stroke-opacity=".35" stroke-width="1.6"/>';
      }
    }
    let motes = '';
    for (let i = 0; i < 9; i++) {
      const x = 40 + (i * 53) % 460;
      const y = 60 + (i * 97) % 300;
      motes += '<circle class="mote m' + (i % 5) + '" cx="' + x + '" cy="' + y + '" r="3" fill="#ffffff" opacity=".3"/>';
    }
    return '' +
      '<svg class="scene" id="scene" viewBox="0 0 520 420" role="img" aria-label="طالب داخل اختبار موقوت، مؤقت على الطاولة">' +
        '<defs>' +
          '<linearGradient id="roomGrad" x1="1" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#0d4a40"/><stop offset="55%" stop-color="#0a3a32"/><stop offset="100%" stop-color="#06201c"/>' +
          '</linearGradient>' +
          '<radialGradient id="headGlow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#a9f0d8" stop-opacity=".28"/><stop offset="100%" stop-color="#a9f0d8" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="deskGrad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="#0f5749"/><stop offset="100%" stop-color="#072a24"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="520" height="420" fill="url(#roomGrad)"/>' +
        '<circle cx="230" cy="150" r="130" fill="url(#headGlow)"/>' +
        '<circle cx="230" cy="150" r="150" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="1"/>' +
        '<circle cx="230" cy="150" r="200" fill="none" stroke="rgba(255,255,255,.04)" stroke-width="1"/>' +
        '<circle cx="230" cy="150" r="250" fill="none" stroke="rgba(255,255,255,.02)" stroke-width="1"/>' +
        motes +
        /* الطالب: ظهر وكتف ورأس بلا تفاصيل */
        '<path d="M214 300c0-42 24-70 60-70s60 28 60 70z" fill="#04211c"/>' +
        '<circle cx="274" cy="192" r="36" fill="#04211c"/>' +
        '<path d="M238 192c0-20 16-36 36-36s36 16 36 36c0-6-15-13-36-13s-36 7-36 13z" fill="#031a16"/>' +
        '<path d="M224 266c-18 10-28 22-34 36l16 6c6-14 14-24 30-32z" fill="#052621"/>' +
        /* الطاولة */
        '<rect x="40" y="300" width="440" height="10" rx="5" fill="url(#deskGrad)"/>' +
        '<rect x="40" y="310" width="440" height="18" rx="4" fill="#052621"/>' +
        '<rect x="70" y="328" width="14" height="70" rx="4" fill="#04201b"/>' +
        '<rect x="436" y="328" width="14" height="70" rx="4" fill="#04201b"/>' +
        /* ورقة الاختبار */
        '<g transform="translate(44 206) rotate(-6) scale(.86)">' +
          '<rect width="150" height="190" rx="6" fill="#f3efe2" opacity=".92"/>' +
          paper.replace(/x="18"/g, 'x="18"') +
          '<rect class="progress-line" x="16" y="172" width="118" height="3" rx="1.5" fill="#12a184" opacity="0"/>' +
        '</g>' +
        /* القلم */
        '<rect x="194" y="288" width="54" height="5" rx="2.5" fill="#e7d29a" transform="rotate(10 194 288)"/>' +
        /* الآلة الحاسبة */
        '<g transform="translate(268 268)">' +
          '<rect width="60" height="40" rx="5" fill="#0b3b33" stroke="rgba(255,255,255,.10)"/>' +
          '<rect x="6" y="6" width="48" height="9" rx="2" fill="#0a2f29"/>' +
          '<g fill="#8fd9c4" opacity=".8">' +
            '<circle cx="12" cy="24" r="2"/><circle cx="22" cy="24" r="2"/><circle cx="32" cy="24" r="2"/><circle cx="42" cy="24" r="2"/>' +
            '<circle cx="12" cy="33" r="2"/><circle cx="22" cy="33" r="2"/><circle cx="32" cy="33" r="2"/><circle cx="42" cy="33" r="2"/>' +
          '</g>' +
        '</g>' +
        /* كومة أوراق */
        '<g transform="translate(52 268)">' +
          '<rect width="52" height="8" rx="3" fill="#e9e3d2" opacity=".55"/>' +
          '<rect x="3" y="-8" width="52" height="8" rx="3" fill="#e9e3d2" opacity=".7"/>' +
          '<rect x="6" y="-16" width="52" height="8" rx="3" fill="#f3efe2" opacity=".85"/>' +
        '</g>' +
        /* الكوب */
        '<g transform="translate(352 262)">' +
          '<rect width="26" height="30" rx="5" fill="#0f5749" stroke="rgba(255,255,255,.12)"/>' +
          '<path d="M26 8h7a6 6 0 0 1 0 12h-7" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="3"/>' +
          '<path class="steam s1" d="M8 -6c3 4-3 8 0 12" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-linecap="round"/>' +
          '<path class="steam s2" d="M14 -4c3 4-3 8 0 12" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="2" stroke-linecap="round"/>' +
        '</g>' +
        /* ساعة الحائط: 40 دقيقة */
        '<g transform="translate(452 96)">' +
          '<circle r="26" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2"/>' +
          '<circle r="2" fill="rgba(255,255,255,.5)"/>' +
          '<line x1="0" y1="0" x2="0" y2="-14" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round"/>' +
          '<line class="clock-hand" x1="0" y1="0" x2="0" y2="-11" stroke="#a9f0d8" stroke-width="2.5" stroke-linecap="round" transform="rotate(0)"/>' +
        '</g>' +
        /* المؤقت: العنصر التفاعلي */
        '<g id="scene-timer" class="timer" transform="translate(372 268)" role="button" tabindex="0" aria-label="اضغط على المؤقت لبدء الاختبار">' +
          '<circle r="35" fill="#0b3b33" stroke="rgba(255,255,255,.18)" stroke-width="2"/>' +
          '<circle r="27" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="1"/>' +
          '<g class="ticks" stroke="rgba(255,255,255,.35)" stroke-width="1.6" stroke-linecap="round">' +
            '<line x1="0" y1="-31" x2="0" y2="-27"/><line x1="27" y1="0" x2="23" y2="0"/><line x1="0" y1="31" x2="0" y2="27"/><line x1="-27" y1="0" x2="-23" y2="0"/>' +
            '<line x1="19" y1="-19" x2="16.5" y2="-16.5"/><line x1="19" y1="19" x2="16.5" y2="16.5"/><line x1="-19" y1="19" x2="-16.5" y2="16.5"/><line x1="-19" y1="-19" x2="-16.5" y2="-16.5"/>' +
          '</g>' +
          '<line class="hand-h" x1="0" y1="0" x2="0" y2="-13" stroke="#a9f0d8" stroke-width="2.4" stroke-linecap="round"/>' +
          '<line class="hand-m" x1="0" y1="0" x2="0" y2="-20" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".85"/>' +
          '<circle r="2.6" fill="#a9f0d8"/>' +
          '<g class="knob"><rect x="-5" y="-44" width="10" height="9" rx="2.5" fill="#b8873b"/><rect x="-1.5" y="-36" width="3" height="6" fill="#8a6529"/></g>' +
        '</g>' +
      '</svg>';
  }

  function bindScene() {
    const scene = $('#scene');
    const timer = $('#scene-timer');
    if (!scene || !timer) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const toggle = () => {
      scene.classList.toggle('wound');
      const btn = $('#scene-hint');
      if (btn) btn.textContent = scene.classList.contains('wound') ? 'اضغط المؤقت مرة أخرى للإعادة' : 'اضغط على المؤقت لبدء الاختبار';
    };
    timer.addEventListener('click', toggle);
    timer.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    if (!reduce) {
      // يرسم الحلقة عند أول ظهور
      setTimeout(() => {
        document.querySelectorAll('.ring-progress').forEach((el) => {
          const t = el.getAttribute('data-target');
          if (t) el.style.strokeDashoffset = t;
        });
      }, 350);
    } else {
      document.querySelectorAll('.ring-progress').forEach((el) => {
        const t = el.getAttribute('data-target');
        if (t) el.style.strokeDashoffset = t;
      });
    }
  }

  /* كلمة كلمة: كل كلمة في span تدخل متأخرة 40ms عن التي قبلها */
  function wrapWords(root) {
    if (!root) return;
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const words = child.textContent.split(/(\s+)/);
          if (!words.join('').trim()) return;
          const frag = document.createDocumentFragment();
          words.forEach((w) => {
            if (!w.trim()) { frag.appendChild(document.createTextNode(w)); return; }
            const span = document.createElement('span');
            span.className = 'w';
            span.style.setProperty('--i', i++);
            span.textContent = w;
            frag.appendChild(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(root);
  }

  function skillCounts() {
    const list = (A.bank ? A.bank() : []) || [];
    const counts = {};
    list.forEach((q) => { counts[q.skill] = (counts[q.skill] || 0) + 1; });
    return counts;
  }

  const COMPARE = [
    ['حصة مباشرة داخل المنصة', true, 'لكل طالب رسوم'],
    ['رابط تقرير الفصل بضغطة', true, 'لا يوجد'],
    ['تحليل لكل مهارة فرعية', true, 'أحيانًا'],
    ['بنك أخطاء يعود إليه الطالب', true, 'لا يوجد'],
    ['خطة يومية على أضعف مهارة', true, 'لا يوجد'],
    ['بنك أسئلة أصلي بلا نقل', true, 'غير واضح']
  ];

  const FAQ = [
    ['هل الأسئلة من أسئلة قياس الفعلية؟', 'لا. كل سؤال من تأليفنا بأسلوب اختبار القدرات ومستواه، ولا ننقل أسئلة محمية الحقوق.'],
    ['هل الدرجة التي تظهر هي درجة قياس؟', 'لا. الدرجة تقديرية على مقياس 100 لقياس التقدم، ودرجة قياس الرسمية تُصدر من هيئة تقويم التعليم والتدريب.'],
    ['كم يستغرق إعداد الصف؟', 'دقيقتان: تلصق أسماء الطلاب، وتُرسل لهم رابطًا واحدًا. لا تثبيت ولا حسابات.'],
    ['هل تعمل الحصة المباشرة على الجوال؟', 'نعم، من المتصفح. تُنشئ الحصة برابط واحد وتُرسله للمجموعة، ويُحفظ الحضور في لوحة الصف.'],
    ['ماذا يحدث لبيانات الطالب؟', 'في النسخة التجريبية تبقى على متصفحه. في النسخة الكاملة تُحفظ في حساب المركز وتُحذف بطلبه.'],
    ['هل يمكن تجربة المنصة قبل الاشتراك؟', 'نعم، تجربة كاملة بلا بطاقة، ثم شهري أو فصلي، والمركز بترخيص سنوي.']
  ];

  function renderWelcome() {
    const html = '' +
      '<section class="land2">' +
        '<div class="land2-hero">' +
          '<div class="land2-glow" aria-hidden="true"></div>' +
          '<div class="land2-inner">' +
            '<div class="land2-scene">' +
              sceneSvg() +
              '<div class="scene-hint" id="scene-hint">اضغط على المؤقت لبدء الاختبار</div>' +
            '</div>' +
            '<div class="land2-text">' +
              '<div class="land2-badge enter-block b0">نسخة تجريبية · اختبار القدرات العام</div>' +
              '<h1 class="enter-block b1">جاهزيتك للقدرات<br><em>تقاس مهارة مهارة</em></h1>' +
              '<p class="land2-lead enter-block b2">اختبار موقوت يشبه الحقيقي، تحليل لكل مهارة فرعية، وتدريب موجّه على أضعف نقطة — مع لوحة للمعلم وحصة مباشرة.</p>' +
              '<div class="land2-cta enter-block b3">' +
                '<a class="btn solid-light lg" href="#/enter">ابدأ الآن</a>' +
                '<a class="btn glass lg" href="#/mock">اختبار سريع</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="land2-stats enter-block b4">' +
          STATS.map((s) => '<div class="lstat"><b data-count="' + s.v + '">0</b><span>' + s.l + '</span></div>').join('') +
        '</div>' +

        '<div class="land2-features">' +
          FEATURES.map((f, i) => '<article class="card lvl2 reveal">' +
            '<span class="tile">' + (A.icon ? A.icon(f.icon) : '') + '</span>' +
            '<h3>' + f.title + '</h3><p class="small muted">' + f.text + '</p></article>').join('') +
        '</div>' +

        '<div class="land2-how">' +
          '<h2 class="land2-h2 reveal">كيف تعمل في ثلاث خطوات</h2>' +
          STEPS.map((s) => '<div class="how-row reveal"><span class="how-n">' + s.n + '</span>' +
            '<div class="how-t"><b>' + s.t + '</b><span class="small muted">' + s.d + '</span></div></div>').join('') +
        '</div>' +

        '<div class="land2-preview reveal">' +
          '<div class="preview-copy">' +
            '<span class="eyebrow">للمعلم</span>' +
            '<h2 class="land2-h2">لوحة الصف: من هو جاهز، ومن يحتاج حصة</h2>' +
            '<p class="small muted">قائمة مرتّبة بالجاهزية، أضعف مهارة في الصف ظاهرة، وضغطة واحدة تفتح تقرير الفصل برابط يُرسل في مجموعة الصف.</p>' +
            '<a class="btn ghost" href="#/teacher">افتح لوحة المعلم</a>' +
          '</div>' +
          '<div class="browser">' +
            '<div class="browser-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span>' +
              '<span class="browser-url">mustawa.app/teacher</span></div>' +
            '<div class="browser-body">' +
              '<div class="bp-head"><b>الصف: ثالث ثانوي — أ</b><span class="chip">9 طلاب</span></div>' +
              [['نورة القحطاني', 92, 'التناظر'], ['عبدالله الحربي', 84, 'الخطأ السياقي'], ['فيصل العتيبي', 71, 'الهندسة'], ['سارة الدوسري', 58, 'الجبر']].map((r, i) =>
                '<div class="bp-row"><span class="rank' + (i === 0 ? ' top' : '') + '">' + (i + 1) + '</span>' +
                '<span class="bp-name"><b>' + r[0] + '</b><small>' + r[2] + '</small></span>' +
                '<span class="bar"><i style="width:' + r[1] + '%"></i></span>' +
                '<b class="bp-val">' + r[1] + '</b></div>').join('') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="land2-plans">' +
          '<h2 class="land2-h2 reveal">الأسعار</h2>' +
          '<div class="plan-grid">' +
            [['تجربة مجانية', '0', 'بلا بطاقة', false, '3 أيام من كل الميزات'],
             ['شهري', '49', 'ريال / شهر', true, 'محاولات غير محدودة وتحليل كامل'],
             ['فصلي', '129', 'ريال / فصل', false, 'كل الشهري وتوفير 12٪']].map((p) =>
              '<div class="' + (p[3] ? 'lvl3 plan-card' : 'lvl2 plan-card') + ' reveal">' +
                (p[3] ? '<span class="plan-flag">الأكثر اختيارًا</span>' : '') +
                '<b class="plan-name">' + p[0] + '</b>' +
                '<div class="plan-price">' + p[1] + ' <small>' + p[2] + '</small></div>' +
                '<p class="small muted">' + p[4] + '</p>' +
                '<a class="btn ' + (p[3] ? '' : 'ghost') + ' block" href="#/pricing">اختر</a>' +
              '</div>').join('') +
          '</div>' +
        '</div>' +

        '<div class="land2-skills">' +
          '<h2 class="land2-h2 reveal">ثماني مهارات، و128 سؤالًا موزّعة عليها</h2>' +
          '<p class="small muted reveal">كل سؤال موسوم بمهارته الفرعية، وله شرح عربي يوضّح لماذا هذه الإجابة صحيحة ولماذا غيرها خطأ.</p>' +
          '<div class="skill-table reveal">' +
            Object.keys(skillCounts()).map((k) => {
              const n = skillCounts()[k];
              const max = Math.max.apply(null, Object.keys(skillCounts()).map((x) => skillCounts()[x]));
              return '<div class="sk-row"><span class="sk-name">' + k + '</span>' +
                '<span class="bar"><i style="width:' + Math.round(n / max * 100) + '%"></i></span>' +
                '<b class="sk-n">' + n + '</b></div>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="land2-live">' +
          '<div class="live-copy">' +
            '<span class="eyebrow">الحصة المباشرة</span>' +
            '<h2 class="land2-h2">الحصة داخل المنصة، لا رابط خارجي</h2>' +
            '<p class="small muted">يفتح المعلم الحصة بضغطة، ويصل الرابط لكل طالب في الصف. الحضور يُسجَّل في لوحة الصف، والتسجيل يبقى لمن غاب.</p>' +
            '<ul class="live-list">' +
              '<li>بلا رسوم لكل طالب وبلا حدّ زمني</li>' +
              '<li>حضور الطلاب محفوظ مع الحصة</li>' +
              '<li>التسجيل يبقى بعد انتهاء الحصة</li>' +
            '</ul>' +
            '<a class="btn ghost" href="#/live">افتح الحصة المباشرة</a>' +
          '</div>' +
          '<div class="live-visual">' +
            '<div class="live-card glass-dark">' +
              '<div class="live-head"><span class="dot-live"></span> حصة جارية · مراجعة الخطأ السياقي</div>' +
              '<div class="live-row"><span class="avatar">م</span><div><b>أ. محمد الشهري</b><small>بدأ الحصة قبل 4 دقائق</small></div></div>' +
              '<div class="live-row"><span class="avatar">9</span><div><b>9 من 9 طلاب</b><small>دخلوا الحصة</small></div></div>' +
              '<div class="live-bar"><i style="width:100%"></i></div>' +
              '<div class="live-foot">التسجيل محفوظ · 38 دقيقة</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="land2-schools">' +
          '<span class="eyebrow reveal">للمراكز والمدارس</span>' +
          '<h2 class="land2-h2 reveal">كل الفصول في شاشة واحدة، وتقرير يُرسل برابط</h2>' +
          '<div class="school-grid">' +
            '<div class="lvl2 reveal"><span class="tile">' + (A.icon ? A.icon('board') : '') + '</span><b>لوحة المركز</b><p class="small muted">عدد الفصول والطلاب، متوسط الجاهزية، وأضعف مهارة في كل فصل.</p></div>' +
            '<div class="lvl2 reveal"><span class="tile">' + (A.icon ? A.icon('share') : '') + '</span><b>تقرير الفصل برابط</b><p class="small muted">رابط واحد يُرسل في مجموعة الصف، يفتح تقريرًا بلا تسجيل دخول.</p></div>' +
            '<div class="lvl3 reveal"><b class="lic">249 <small>ريال / طالب / سنة</small></b><p class="small muted">ترخيص سنوي بحد أدنى 30 طالبًا، ويشمل لوحة المركز وتقارير الفصول وبنك الأسئلة.</p><a class="btn block" href="#/school">افتح لوحة المركز</a></div>' +
          '</div>' +
        '</div>' +

        '<div class="land2-results">' +
          '<span class="eyebrow reveal">نتيجة حقيقية من المنصة</span>' +
          '<h2 class="land2-h2 reveal">من 58 إلى 84 في ستة أسابيع</h2>' +
          '<p class="small muted reveal">طالب في ثالث ثانوي، 14 محاولة، والتحسن جاء من المهارات الثلاث التي كان يخسر فيها أكثر.</p>' +
          '<div class="res-grid reveal">' +
            '<div class="res-before"><span>قبل</span><b>58</b><i>جاهزية</i></div>' +
            '<div class="res-arrow">←</div>' +
            '<div class="res-after"><span>بعد</span><b>84</b><i>جاهزية</i></div>' +
            '<div class="res-skills">' +
              [['الخطأ السياقي', 42, 79], ['الهندسة', 50, 74], ['إكمال الجمل', 61, 83]].map((r) =>
                '<div class="res-skill"><b>' + r[0] + '</b><span class="bar"><i style="width:' + r[2] + '%"></i></span><small>' + r[1] + ' ← ' + r[2] + '</small></div>').join('') +
            '</div>' +
          '</div>' +
          '<p class="tiny muted reveal">بيانات توضيحية لمسار طالب داخل المنصة، لا شهادة شخص.</p>' +
        '</div>' +

        '<div class="land2-sample">' +
          '<span class="eyebrow reveal">شاهد سؤالًا</span>' +
          '<h2 class="land2-h2 reveal">كل سؤال يشرح نفسه بعد الإجابة</h2>' +
          '<p class="small muted reveal">هذا سؤال من بنك المنصة، كما يراه الطالب في التدريب.</p>' +
          (function () {
            const q = (A.bank ? A.bank() : [])[0];
            if (!q) return '';
            const letters = A.LETTERS || ['أ', 'ب', 'ج', 'د'];
            return '<div class="sample-card lvl2 reveal">' +
              '<div class="sample-head"><span class="chip">' + q.skill + '</span><span class="tiny muted">سؤال تدريب</span></div>' +
              '<div class="q-text">' + A.esc(q.q) + '</div>' +
              '<div class="opts">' + (q.opts || []).map((o, i) =>
                '<div class="opt' + (i === q.a ? ' correct' : '') + '"><span class="k">' + letters[i] + '</span><span>' + A.esc(o) + '</span></div>').join('') + '</div>' +
              '<div class="explain"><b>الشرح</b><div>' + A.esc(q.exp || '') + '</div></div>' +
            '</div>';
          })() +
        '</div>' +

        '<div class="land2-compare">' +
          '<h2 class="land2-h2 reveal">ما الذي يختلف</h2>' +
          '<div class="cmp reveal">' +
            '<div class="cmp-head"><span></span><b>مستوى</b><span class="muted">السوق</span></div>' +
            COMPARE.map((r) => '<div class="cmp-row"><span>' + r[0] + '</span>' +
              '<b class="' + (r[1] ? 'yes' : 'no') + '">' + (r[1] ? (A.icon ? A.icon('check') : '✓') : '—') + '</b>' +
              '<span class="muted">' + r[2] + '</span></div>').join('') +
          '</div>' +
        '</div>' +

        '<div class="land2-faq">' +
          '<h2 class="land2-h2 reveal">أسئلة يطرحها المعلم عادة</h2>' +
          FAQ.map((f, i) => '<details class="faq-row reveal"' + (i === 0 ? ' open' : '') + '>' +
            '<summary><span>' + f[0] + '</span><span class="pm"></span></summary>' +
            '<p class="small muted">' + f[1] + '</p></details>').join('') +
        '</div>' +

        '<div class="land2-final reveal">' +
          '<div class="final-inner">' +
            '<h2>ابدأ باختبار واحد، وستعرف أين يقف طلابك</h2>' +
            '<p class="small">بلا بطاقة، بلا تثبيت، وبلا حساب في النسخة التجريبية.</p>' +
            '<div class="land2-cta">' +
              '<a class="btn solid-light lg" href="#/enter">ابدأ الآن</a>' +
              '<a class="btn glass lg" href="#/mock">اختبار سريع</a>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<footer class="land2-footer">' +
          '<div class="foot-inner">' +
            '<div class="foot-brand"><span class="logo-mark">م</span><div><b>مستوى</b><small>تدريب القدرات</small></div>' +
              '<p class="tiny">منصة تدريب على اختبار القدرات العام، بأسئلة أصلية وشرح عربي لكل سؤال.</p></div>' +
            '<div class="foot-col"><b>المنصة</b><a href="#/mock">اختبار تجريبي</a><a href="#/plan">خطتي اليومية</a><a href="#/mistakes">بنك أخطائي</a></div>' +
            '<div class="foot-col"><b>للمعلم</b><a href="#/teacher">لوحة المعلم</a><a href="#/school">لوحة المركز</a><a href="#/live">الحصة المباشرة</a></div>' +
            '<div class="foot-col"><b>الاشتراك</b><a href="#/pricing">الأسعار</a><a href="#/referral">أكواد الدعوة</a><a href="#/enter">تجربة مجانية</a></div>' +
          '</div>' +
          '<div class="foot-base"><span>© 2026 مستوى — نسخة تجريبية للعرض.</span><span>الدرجات تقديرية وليست درجات قياس الرسمية.</span></div>' +
        '</footer>' +
      '</section>';

    $('#welcome-body').innerHTML = html;
    wrapWords($('#welcome-body h1'));
    startCounters();
    observeReveals();
    bindScene();
  }

  function renderEnter() {
    const st = A.state();
    const role = st.role || 'student';
    const check = '<span class="check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>';
    $('#enter-body').innerHTML = '' +
      '<section class="enter2">' +
        '<aside class="enter2-side">' +
          '<div class="enter2-brand"><span class="logo-mark">م</span><span><b>مستوى</b><small>تدريب القدرات</small></span></div>' +
          '<div class="enter2-dial">' + ringSvg(180, 68, { label: 'متوسط جاهزية طلاب المركز' }) +
            '<div class="enter2-dial-val"><b>68</b></div>' +
          '</div>' +
          '<p class="enter2-dial-cap">متوسط جاهزية طلاب المركز</p>' +
          '<p class="enter2-proof">كل نتيجة تنتهي بخطوة: أضعف مهارة، ثم تدريب عليها، ثم اختبار جديد.</p>' +
        '</aside>' +
        '<div class="enter2-form">' +
          '<h1>اختر دورك وادخل</h1>' +
          '<p class="small muted">نسخة تجريبية: لا حساب ولا كلمة مرور، والبيانات على متصفحك فقط.</p>' +
          '<div class="role-rows">' +
            '<button class="role-row' + (role === 'student' ? ' on' : '') + '" data-role="student">' +
              '<span class="tile">' + (A.icon ? A.icon('user') : '') + '</span>' +
              '<span class="role-txt"><b>طالب</b><small>اختبار، تحليل، تدريب</small></span>' + check + '</button>' +
            '<button class="role-row' + (role === 'teacher' ? ' on' : '') + '" data-role="teacher">' +
              '<span class="tile">' + (A.icon ? A.icon('board') : '') + '</span>' +
              '<span class="role-txt"><b>معلم</b><small>طلاب، بنك أسئلة، حصص</small></span>' + check + '</button>' +
          '</div>' +
          '<label class="field"><span>الاسم</span>' +
            '<input id="enter-name" type="text" maxlength="40" placeholder="مثال: عبدالله الحربي" value="' + esc(st.student || '') + '"></label>' +
          '<button class="btn block" id="enter-go">دخول</button>' +
          '<div class="tiny muted" style="margin-top:10px">يفتح الدخول لوحة الطالب أو لوحة المعلم مباشرة.</div>' +
        '</div>' +
      '</section>';

    let chosen = role;
    $('#enter-body').querySelectorAll('[data-role]').forEach((b) => {
      b.onclick = () => {
        chosen = b.getAttribute('data-role');
        $('#enter-body').querySelectorAll('[data-role]').forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
      };
    });
    const go = () => {
      const st2 = A.state();
      const name = ($('#enter-name').value || '').trim();
      st2.role = chosen;
      st2.entered = true;
      if (name) st2.student = name;
      A.persist();
      A.go(chosen === 'teacher' ? '#/teacher' : '#/');
      A.route();
    };
    $('#enter-go').onclick = go;
    $('#enter-name').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    bindScene();
    observeReveals();
  }

  function startCounters() {
    const nodes = document.querySelectorAll('[data-count]');
    if (!nodes.length) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nodes.forEach((node) => {
      const target = Number(node.getAttribute('data-count')) || 0;
      if (reduce) { node.textContent = target; return; }
      const dur = 700;
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        node.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  let observer = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) return;
    if (observer) observer.disconnect();
    observer = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); observer.unobserve(en.target); } });
    }, { threshold: 0.15 });
    const all = Array.from(document.querySelectorAll('.reveal'));
    all.forEach((el) => {
      el.classList.add('pre');
      observer.observe(el);
    });
    /* شبكة أمان: أي قسم لم يُرصد خلال ثانية يظهر — لا مساحة بيضاء فارغة أبدًا */
    setTimeout(() => { all.forEach((el) => el.classList.add('in')); }, 900);
  }

  A.renderWelcome = renderWelcome;
  A.renderEnter = renderEnter;
})();
