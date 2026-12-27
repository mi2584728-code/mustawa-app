/* منصة «مستوى» — صفحة الواجهة (Landing) وصفحة الدخول، مع حركة وانتقالات. */
(function () {
  'use strict';

  const A = window.QDApp;
  const $ = (s) => document.querySelector(s);
  const esc = A.esc;

  const FEATURES = [
    { icon: 'live', title: 'اختبار يشبه الحقيقي', text: 'قسم لفظي ثم كمي، مؤقت واحد، بلا رجوع، وتسليم تلقائي عند انتهاء الوقت.' },
    { icon: 'drill', title: 'تحليل لكل مهارة', text: 'الدرجة وحدها لا تكفي: كل سؤال موسوم بمهارته الفرعية، وترى أداءك في كل واحدة.' },
    { icon: 'mistakes', title: 'تدريب على الضعف', text: 'بعد كل اختبار قائمة مرتّبة بأضعف مهاراتك، وضغطة واحدة تبدأ تدريبًا عليها وحدها.' },
    { icon: 'school', title: 'لوحة المعلم', text: 'طلابك مرتّبون بالجاهزية، وأضعف مهارة في الصف ظاهرة، وبنك أسئلة تُضيف إليه بنفسك.' }
  ];

  const STEPS = [
    { n: '1', t: 'ادخل باسمك', d: 'بلا حساب ولا كلمة مرور في النسخة التجريبية.' },
    { n: '2', t: 'اختبر نفسك', d: '40 سؤالًا في 40 دقيقة، أو اختبار سريع في 12 دقيقة.' },
    { n: '3', t: 'اعرف ضعفك', d: 'تحليل بالمهارة، ثم تدريب موجّه على الأضعف.' }
  ];

  function renderWelcome() {
    const html = '' +
      '<section class="land">' +
        '<div class="land-hero">' +
          '<div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>' +
          '<div class="land-badge reveal">نسخة تجريبية · اختبار القدرات العام</div>' +
          '<h1 class="reveal d1">جاهزيتك للقدرات<br><em>تقاس مهارة مهارة</em></h1>' +
          '<p class="land-lead reveal d2">اختبار تجريبي موقوت، تحليل لكل مهارة فرعية، وتدريب موجّه على أضعف نقطة — مع لوحة للمعلم وحصص مباشرة.</p>' +
          '<div class="land-cta reveal d3">' +
            '<a class="btn lg" href="#/enter">ابدأ الآن</a>' +
            '<a class="btn ghost lg" href="#/mock">اختبار سريع</a>' +
          '</div>' +
          '<div class="land-stats reveal d4">' +
            '<div class="ls"><b data-count="66">0</b><span>سؤالًا موسومًا بمهارته</span></div>' +
            '<div class="ls"><b data-count="8">0</b><span>مهارات فرعية</span></div>' +
            '<div class="ls"><b data-count="40">0</b><span>سؤالًا في الاختبار</span></div>' +
            '<div class="ls"><b data-count="100">0</b><span>درجة تقديرية</span></div>' +
          '</div>' +
        '</div>' +

        '<div class="land-features">' +
          FEATURES.map((f, i) => '<article class="feat reveal d' + (i + 1) + '">' +
            '<span class="feat-ico">' + (A.icon ? A.icon(f.icon, 'i-lg') : '') + '</span>' +
            '<h3>' + f.title + '</h3><p>' + f.text + '</p></article>').join('') +
        '</div>' +

        '<div class="land-steps">' +
          STEPS.map((s) => '<div class="step reveal"><span class="step-n">' + s.n + '</span>' +
            '<div><b>' + s.t + '</b><div class="small muted">' + s.d + '</div></div></div>').join('') +
        '</div>' +

        '<div class="land-band reveal">' +
          '<div><b>«الدرجة تخبرك أين أنت، والمهارة تخبرك ماذا تفعل.»</b>' +
          '<span class="small">هكذا بُنيت المنصة: كل نتيجة تنتهي بخطوة تالية واضحة.</span></div>' +
          '<a class="btn" href="#/enter">جرّبها الآن</a>' +
        '</div>' +
      '</section>';

    $('#welcome-body').innerHTML = html;
    startCounters();
    observeReveals();
  }

  function renderEnter() {
    const st = A.state();
    const role = st.role || 'student';
    $('#enter-body').innerHTML = '' +
      '<section class="enter">' +
        '<div class="enter-card reveal">' +
          '<div class="enter-logo"><span class="logo-mark">م</span><div><b>مستوى</b><div class="tiny muted">تدريب القدرات</div></div></div>' +
          '<h1>اختر دورك وادخل</h1>' +
          '<p class="small muted">نسخة تجريبية: لا حساب ولا كلمة مرور، والبيانات على متصفحك فقط.</p>' +
          '<div class="role-grid" style="margin-top:16px">' +
            '<button class="role' + (role === 'student' ? ' on' : '') + '" data-role="student">' +
              '<span class="role-ico"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.2 12 5l9 4.2-9 4.2z"/><path d="M6.5 11v4.2c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4V11"/></svg></span><b>طالب</b><span class="tiny muted">اختبار، تحليل، تدريب</span></button>' +
            '<button class="role' + (role === 'teacher' ? ' on' : '') + '" data-role="teacher">' +
              '<span class="role-ico"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.4 19.4c0-3 2.5-5.2 5.6-5.2s5.6 2.2 5.6 5.2"/><path d="M16.2 6.6a2.9 2.9 0 0 1 0 5.6M18.6 19.2c0-2-.6-3.6-1.7-4.7"/></svg></span><b>معلم</b><span class="tiny muted">طلاب، بنك أسئلة، حصص</span></button>' +
          '</div>' +
          '<label class="field" style="margin-top:14px"><span>الاسم</span>' +
            '<input id="enter-name" type="text" maxlength="40" placeholder="مثال: عبدالله الحربي" value="' + esc(st.student || '') + '"></label>' +
          '<button class="btn block" id="enter-go">دخول</button>' +
          '<div class="tiny muted center" style="margin-top:10px">يفتح الدخول لوحة الطالب أو لوحة المعلم مباشرة.</div>' +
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
    observeReveals();
  }

  function startCounters() {
    const nodes = document.querySelectorAll('[data-count]');
    if (!nodes.length) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nodes.forEach((node) => {
      const target = Number(node.getAttribute('data-count')) || 0;
      if (reduce) { node.textContent = target; return; }
      const dur = 900;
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
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('pre');
      observer.observe(el);
    });
  }

  A.renderWelcome = renderWelcome;
  A.renderEnter = renderEnter;
})();
