import json, re

# ============ 1. الهيكل: نصف بصري أولًا ثم البطاقة ============
base = open('/workspace/ref.body.final.html', encoding='utf-8').read()

# زر المصباح يخص المشهد القديم
lamp_btn = '''        <button type="button" class="icon-btn lamp-shortcut-btn" onclick="QDLogin.toggleLamp()" title="اختصار لوحة المفاتيح: L">
          <span>المصباح</span>
          <kbd>L</kbd>
        </button>

'''
assert lamp_btn in base
base = base.replace(lamp_btn, '')

# الاسم في عنصر واحد
base = base.replace('<div class="brand-title">رسوخ</div>',
                    '<div class="brand-title" data-brand>رسوخ</div>')

# أزرار الصوت والمظهر تنتقل داخل البانر (لا شريط فوق الصفحة)
def take_div(src, marker):
    k = src.find(marker)
    assert k != -1, marker
    i = k
    depth = 0
    while True:
        o = src.find('<div', i)
        c = src.find('</div>', i)
        if c == -1:
            raise AssertionError('unbalanced')
        if o != -1 and o < c:
            depth += 1
            i = o + 4
        else:
            depth -= 1
            i = c + 6
            if depth == 0:
                return src[:k] + src[i:], src[k:i]

base, CONTROLS = take_div(base, '<div class="header-controls">')
CONTROLS = CONTROLS.replace('\n      ', '\n        ')
base = base.replace('حيّاك الله في رسوخ',
                    'حيّاك الله في <span data-brand>رسوخ</span>')

HERO = '''
    <!-- النصف البصري: العنوان والمسارات الثلاثة (تركيب مستوحى من ملقن) -->
    <section class="hero-col" aria-label="مسارات التدريب">
      <div class="hero-brand">
        <span class="hero-lockup"><b data-brand>رسوخ</b><i>تدريب القدرات</i></span>
        __CONTROLS__
      </div>

      <h2 class="hero-title">اعرف وين ينقصك<span>قبل يوم الاختبار.</span></h2>
      <p class="hero-sub">تدريب وتحليل يبيّن لك أضعف مهارة عندك.</p>

      <div class="hero-areas" role="group" aria-label="اختر مسارك">
        <button type="button" class="hero-area" data-area="verbal" onclick="QDLogin.startArea('verbal')">
          <span class="area-ico" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h7v14H4z"/><path d="M13 5h7v14h-7z"/><path d="M6 9h3M6 13h3M15 9h3M15 13h3"/></svg>
          </span>
          <span class="area-name">لفظي</span>
          <span class="area-note">التناظر وإكمال الجمل</span>
        </button>
        <button type="button" class="hero-area" data-area="quant" onclick="QDLogin.startArea('quant')">
          <span class="area-ico" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          </span>
          <span class="area-name">كمي</span>
          <span class="area-note">الحساب والهندسة</span>
        </button>
        <button type="button" class="hero-area" data-area="reasoning" onclick="QDLogin.startArea('reasoning')">
          <span class="area-ico" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/></svg>
          </span>
          <span class="area-name">استدلال</span>
          <span class="area-note">التحليل والاستنتاج</span>
        </button>
      </div>
    </section>
'''

i = base.find('<main class="main-grid">')
j = base.find('</main>')
inner = base[i + len('<main class="main-grid">'):j]

s_show = inner.find('<section class="showcase-col">')
s_card = inner.find('<section class="tilt-stage">')
assert 0 < s_card < s_show
c_start = inner.find('<!-- Showcase Side')
if c_start == -1 or c_start < s_card:
    c_start = s_show
card_block = inner[s_card:c_start].rstrip()
assert card_block.endswith('</section>')
HERO = HERO.replace('__CONTROLS__', CONTROLS)
new_inner = '\n' + HERO + '\n' + card_block + '\n  '
html = base[:i + len('<main class="main-grid">')] + new_inner + base[j:]

# ============ 2. الستايل ============
css = open('/workspace/ref.css.scoped.final.css', encoding='utf-8').read()
css += '''
/* ===================== تركيب «ملقن»: نصف بصري داكن ثم البطاقة ===================== */
.qlogin[data-theme="light"] { background: #FBF8F2; }
.qlogin[data-theme="dark"]  { background: #07160F; }

/* الرأس مخفي: الأزرار داخل البانر */
.qlogin .header-wrap { display: none; }
.qlogin .hero-brand { justify-content: space-between; }
.qlogin .hero-lockup { flex: 1; }
.qlogin .icon-btn { background: rgba(255,255,255,.10); border: 1px solid rgba(233,206,146,.34); color: #F3E6C8; height: 36px; min-width: 36px; }
.qlogin .icon-btn:hover { background: rgba(255,255,255,.16); color: #FFF8E6; }

/* الشبكة: بانر + بطاقة */
.qlogin .main-grid { display: grid; grid-template-columns: minmax(0,1fr); gap: 14px;
  max-width: 1120px; margin: 0 auto; padding: 10px 12px 26px; align-items: start; }
.qlogin .tilt-stage { order: 0; }
@media (min-width: 1000px) {
  .qlogin .main-grid { grid-template-columns: minmax(0,.96fr) minmax(0,1.04fr); gap: 26px;
    padding: 24px 26px 44px; align-items: center; min-height: calc(100vh - 96px); }
}

/* البانر */
.qlogin .hero-col { position: relative; overflow: hidden; border-radius: 26px; padding: 24px 22px 26px;
  color: #F7F2E7; border: 1px solid rgba(233,206,146,.22);
  background:
    radial-gradient(115% 80% at 88% -6%, rgba(184,135,59,.30), transparent 58%),
    linear-gradient(165deg, #0C3B2A 0%, #08291E 52%, #051C14 100%);
  box-shadow: 0 30px 70px -40px rgba(4,24,17,.9); }
.qlogin .hero-col::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(70% 50% at 10% 106%, rgba(0,108,53,.50), transparent 70%); }
.qlogin .hero-brand { position: relative; z-index: 1; display: flex; align-items: center; gap: 11px; margin-bottom: 18px; }
.qlogin .hero-lockup b { display: block; font-size: 2.15rem; font-weight: 900; letter-spacing: -.8px; line-height: 1.05; color: #FBF7EE; }
.qlogin .hero-lockup i { display: block; font-style: normal; font-size: .68rem; font-weight: 700; color: rgba(233,206,146,.85); margin-top: 4px; letter-spacing: .02em; }
.qlogin .hero-title { position: relative; z-index: 1; font-size: 1.72rem !important; line-height: 1.32 !important; font-weight: 900 !important;
  letter-spacing: -.7px; color: #FBF7EE; }
.qlogin .hero-title span { display: block; color: #E9CE92; }
.qlogin .hero-sub { position: relative; z-index: 1; margin-top: 13px; font-size: .84rem; line-height: 1.7;
  font-weight: 600; color: rgba(247,242,231,.70); max-width: 32ch; }

/* المسارات الثلاثة */
.qlogin .hero-areas { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 9px; margin-top: 22px; }
.qlogin .hero-area { display: flex; flex-direction: column; align-items: flex-start; gap: 7px; text-align: start;
  padding: 13px 12px 12px; border-radius: 18px; cursor: pointer; color: #F7F2E7; font-family: inherit;
  background: linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,.035));
  border: 1px solid rgba(233,206,146,.26);
  transition: transform .18s ease, border-color .18s ease, background .18s ease; }
.qlogin .hero-area:hover { transform: translateY(-2px); border-color: rgba(233,206,146,.55);
  background: linear-gradient(180deg, rgba(255,255,255,.15), rgba(255,255,255,.06)); }
.qlogin .hero-area:active { transform: translateY(0); }
.qlogin .hero-area:focus-visible { outline: 2px solid #E9CE92; outline-offset: 2px; }
.qlogin .area-ico { width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center;
  background: rgba(184,135,59,.18); border: 1px solid rgba(233,206,146,.30); color: #E9CE92; }
.qlogin .area-name { font-size: .95rem; font-weight: 900; letter-spacing: -.1px; }
.qlogin .area-note { font-size: .63rem; font-weight: 600; line-height: 1.45; color: rgba(247,242,231,.60); }

@media (min-width: 1000px) {
  .qlogin .hero-col { display: flex; flex-direction: column; justify-content: center; padding: 44px 38px; border-radius: 30px; align-self: stretch; }
  .qlogin .hero-title { font-size: 2.15rem !important; letter-spacing: -1px; }
  .qlogin .hero-sub { font-size: .92rem; max-width: 34ch; }
  .qlogin .hero-areas { margin-top: 30px; gap: 12px; }
  .qlogin .hero-area { padding: 16px 14px 14px; }
  .qlogin .area-note { font-size: .68rem; }
}
@media (max-width: 999px) {
  .qlogin .tilt-stage { padding: 0 0 4px; }
  .qlogin .hero-title { font-size: 1.68rem !important; }
}
@media (max-width: 400px) {
  .qlogin .hero-title { font-size: 1.56rem !important; }
  .qlogin .hero-area { padding: 11px 9px 10px; border-radius: 16px; }
  .qlogin .area-note { font-size: .58rem; }
}

/* شريط الآيات: في آخر الصفحة، لا يغطي زر الدخول */
.qlogin .verse-bar { position: static; border-top: 1px solid var(--border-subtle); margin-top: 4px; }
.qlogin .verse-inner { padding: 7px 16px; }
.qlogin .verse-text { font-size: .95rem; }
@media (max-width: 999px) { .qlogin .main-grid { padding-bottom: 18px; } }
'''

# ============ 3. الجافاسكربت: الاسم في ثابت واحد + سلوك المسارات ============
core = open('/workspace/login-core.js', encoding='utf-8').read()

TAIL = r'''
  /* ================= اسم المنصة: مكان واحد فقط ================= */
  var PLATFORM_NAME = 'رسوخ';
  function applyBrand() {
    var nodes = document.querySelectorAll('.qlogin [data-brand]');
    for (var i = 0; i < nodes.length; i += 1) nodes[i].textContent = PLATFORM_NAME;
  }

  /* ================= المسارات الثلاثة: كل واحد يفتح شاشته الحقيقية ================= */
  var AREA_TARGETS = {
    verbal:    { skill: 'التناظر اللفظي' },
    quant:     { skill: 'الحساب' },
    reasoning: { hash: '#/placement' }
  };

  function startArea(area) {
    var api = A();
    if (!api || !api.signIn) return;
    var target = AREA_TARGETS[area] || {};
    var accounts = api.ACCOUNTS || {};
    var email = null;
    Object.keys(accounts).forEach(function (k) {
      if (!email && accounts[k].role === 'student') email = k;
    });
    if (!email) { showToast('الحساب التجريبي غير متاح في هذه النسخة'); return; }
    var res = api.signIn(email, accounts[email].password);
    if (!res || !res.ok) { showToast('تعذّر الدخول التجريبي'); return; }
    unmount();
    setTimeout(function () {
      if (target.skill && api.startDrill) { api.startDrill(target.skill); return; }
      api.go(target.hash || '#/');
      api.route();
    }, 120);
  }

  /* الاسم يُطبَّق بعد كل تركيب للشاشة */
  var _renderLogin = window.QDLogin.render;
  window.QDLogin.render = function () {
    _renderLogin.apply(this, arguments);
    applyBrand();
  };
  window.QDLogin.startArea = startArea;
  applyBrand();
'''

out = ("/* منصة «مستوى» — شاشة الدخول. */\n(function () {\n  'use strict';\n"
       "  const CSS = " + json.dumps(css, ensure_ascii=False) + ";\n\n"
       "  const HTML = " + json.dumps(html, ensure_ascii=False) + ";\n"
       + core + "\n" + TAIL + "\n})();\n")
open('/workspace/qudurat/login.js', 'w', encoding='utf-8').write(out)
print('built mulaqn composition', len(out))
