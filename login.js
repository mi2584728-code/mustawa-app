/* منصة «مستوى» — شاشة الدخول (نسخة مرجع العميل، مبنية على نفس الحسابات التجريبية). */
(function () {
  'use strict';
  const CSS = ".qlogin {\n      --bg-canvas: #041A14;\n      --bg-canvas-2: #06281F;\n      --bg-card: rgba(9, 42, 33, 0.78);\n      --bg-card-solid: #092A21;\n      --bg-input: rgba(4, 26, 20, 0.82);\n      --primary: #10B981;\n      --primary-deep: #059669;\n      --gold: #D4AF37;\n      --gold-bright: #E5C158;\n      --gold-soft: rgba(212, 175, 55, 0.14);\n      --primary-soft: rgba(16, 185, 129, 0.14);\n      --text-main: #F8F6F0;\n      --text-muted: #9EB9AE;\n      --border-subtle: rgba(212, 175, 55, 0.28);\n      --border-card: rgba(212, 175, 55, 0.18);\n      --spotlight-color: rgba(229, 193, 88, 0.48);\n      --shadow-card: 0 30px 80px -24px rgba(0, 0, 0, 0.78);\n      --skyline-fill: rgba(212, 175, 55, 0.08);\n      --pattern-color: rgba(212, 175, 55, 0.045);\n      --noise-opacity: 0.035;\n    }\n.qlogin[data-theme=\"light\"] {\n      --bg-canvas: #FBF8F2;\n      --bg-canvas-2: #F1EADC;\n      --bg-card: rgba(255, 255, 255, 0.92);\n      --bg-card-solid: #FFFFFF;\n      --bg-input: #F9F7F2;\n      --primary: #006C35;\n      --primary-deep: #005228;\n      --gold: #B8873B;\n      --gold-bright: #8A6320;\n      --gold-soft: rgba(184, 135, 59, 0.14);\n      --primary-soft: rgba(0, 108, 53, 0.08);\n      --text-main: #14211B;\n      --text-muted: #5F6E63;\n      --border-subtle: rgba(184, 135, 59, 0.36);\n      --border-card: rgba(0, 108, 53, 0.14);\n      --spotlight-color: rgba(184, 135, 59, 0.38);\n      --shadow-card: 0 24px 60px -20px rgba(0, 108, 53, 0.16);\n      --skyline-fill: rgba(0, 108, 53, 0.07);\n      --pattern-color: rgba(0, 108, 53, 0.04);\n      --noise-opacity: 0.025;\n    }\n.qlogin *, .qlogin *::before, .qlogin *::after {\n      box-sizing: border-box;\n      margin: 0;\n      padding: 0;\n    }\n.qlogin {\n      font-family: 'Cairo', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n      background: radial-gradient(circle at 18% 8%, var(--bg-canvas-2) 0%, var(--bg-canvas) 62%);\n      color: var(--text-main);\n      min-height: 100vh;\n      overflow-x: hidden;\n      display: flex;\n      flex-direction: column;\n      line-height: 1.5;\n      transition: background 0.45s ease, color 0.35s ease;\n    }\n.qlogin .font-amiri { font-family: 'Amiri', Georgia, serif; }\n.qlogin .code-ltr { direction: ltr; unicode-bidi: embed; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }\n.qlogin .hidden { display: none !important; }\n.qlogin .noise-overlay {\n      position: fixed;\n      inset: 0;\n      z-index: 0;\n      pointer-events: none;\n      opacity: var(--noise-opacity);\n      background-image: url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\");\n    }\n.qlogin .najdi-pattern {\n      position: fixed;\n      inset: 0;\n      z-index: 0;\n      pointer-events: none;\n      background-image:\n        radial-gradient(var(--pattern-color) 1.5px, transparent 1.5px),\n        linear-gradient(45deg, transparent 48%, var(--pattern-color) 49%, var(--pattern-color) 51%, transparent 52%),\n        linear-gradient(-45deg, transparent 48%, var(--pattern-color) 49%, var(--pattern-color) 51%, transparent 52%);\n      background-size: 48px 48px;\n    }\n.qlogin .shooting-stars {\n      position: fixed;\n      inset: 0;\n      z-index: 1;\n      pointer-events: none;\n      overflow: hidden;\n    }\n.qlogin[data-theme=\"light\"] .shooting-stars { display: none; }\n.qlogin .shooting-star {\n      position: absolute;\n      width: 140px;\n      height: 1.8px;\n      border-radius: 999px;\n      background: linear-gradient(90deg, rgba(255, 248, 220, 0.95), rgba(212, 175, 55, 0.55), transparent);\n      transform: rotate(-32deg);\n      opacity: 0;\n      animation: shootStar 8.5s ease-in-out infinite;\n    }\n.qlogin .shooting-star.emerald {\n      background: linear-gradient(90deg, rgba(167, 243, 208, 0.95), rgba(16, 185, 129, 0.55), transparent);\n    }\n@keyframes shootStar{\n      0% { transform: translate(0, 0) rotate(-32deg); opacity: 0; }\n      5% { opacity: 0.95; }\n      20% { transform: translate(-420px, 260px) rotate(-32deg); opacity: 0; }\n      100% { transform: translate(-420px, 260px) rotate(-32deg); opacity: 0; }\n    }\n.qlogin .hairline-gold {\n      height: 1px;\n      border: none;\n      background: linear-gradient(90deg, transparent, var(--gold), transparent);\n      opacity: 0.45;\n    }\n.qlogin .header-wrap {\n      position: relative;\n      z-index: 20;\n      width: 100%;\n      max-width: 1200px;\n      margin: 0 auto;\n      padding: 16px 16px 8px;\n    }\n.qlogin .glass-header {\n      background: var(--bg-card);\n      backdrop-filter: blur(18px);\n      -webkit-backdrop-filter: blur(18px);\n      border: 1px solid var(--border-card);\n      border-radius: 20px;\n      padding: 12px 20px;\n      box-shadow: 0 12px 32px -18px rgba(0, 0, 0, 0.45);\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      flex-wrap: wrap;\n    }\n.qlogin .brand {\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      text-decoration: none;\n      color: var(--text-main);\n    }\n.qlogin .brand-icon {\n      width: 40px;\n      height: 40px;\n      border-radius: 12px;\n      display: grid;\n      place-items: center;\n      color: #FFFFFF;\n      background: linear-gradient(135deg, var(--primary), var(--primary-deep));\n      border: 1.5px solid var(--gold);\n      box-shadow: 0 6px 16px -6px rgba(16, 185, 129, 0.45);\n      flex-shrink: 0;\n    }\n.qlogin .brand-title { font-size: 1.1rem; font-weight: 900; line-height: 1.1; }\n.qlogin .brand-sub { font-size: 0.7rem; color: var(--text-muted); font-weight: 600; margin-top: 2px; }\n.qlogin .header-controls {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n    }\n.qlogin .icon-btn {\n      height: 38px;\n      min-width: 38px;\n      padding: 0 10px;\n      border-radius: 12px;\n      background: var(--bg-input);\n      border: 1px solid var(--border-subtle);\n      color: var(--gold-bright);\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      cursor: pointer;\n      font-family: inherit;\n      font-size: 0.72rem;\n      font-weight: 700;\n      transition: transform 0.2s ease, border-color 0.2s ease;\n    }\n.qlogin .icon-btn:hover { transform: scale(1.04); border-color: var(--gold); }\n.qlogin .icon-btn kbd {\n      padding: 1px 5px;\n      border-radius: 5px;\n      font-size: 0.65rem;\n      font-weight: 900;\n      background: var(--gold-soft);\n      border: 1px solid var(--border-subtle);\n      color: var(--gold-bright);\n    }\n.qlogin .status-strip {\n      margin-top: 10px;\n      padding: 9px 16px;\n      border-radius: 14px;\n      background: var(--bg-card);\n      backdrop-filter: blur(14px);\n      -webkit-backdrop-filter: blur(14px);\n      border: 1px solid var(--border-card);\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      flex-wrap: wrap;\n      gap: 10px;\n      font-size: 0.76rem;\n      font-weight: 700;\n    }\n.qlogin .status-pill {\n      display: inline-flex;\n      align-items: center;\n      gap: 8px;\n      color: var(--text-main);\n    }\n.qlogin .live-dot {\n      width: 8px;\n      height: 8px;\n      border-radius: 50%;\n      background: #10B981;\n      flex-shrink: 0;\n      animation: livePulse 2s infinite;\n    }\n@keyframes livePulse{\n      0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }\n      70% { box-shadow: 0 0 0 7px rgba(16, 185, 129, 0); }\n      100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }\n    }\n.qlogin .status-meta {\n      display: flex;\n      align-items: center;\n      flex-wrap: wrap;\n      gap: 8px;\n    }\n.qlogin .greeting-badge {\n      padding: 2px 10px;\n      border-radius: 999px;\n      font-size: 0.7rem;\n      font-weight: 800;\n      background: var(--gold-soft);\n      border: 1px solid var(--border-subtle);\n      color: var(--gold-bright);\n    }\n.qlogin .date-badge {\n      color: var(--text-muted);\n      font-size: 0.72rem;\n      font-weight: 600;\n    }\n.qlogin .main-grid {\n      position: relative;\n      z-index: 10;\n      flex: 1;\n      width: 100%;\n      max-width: 1200px;\n      margin: 0 auto;\n      padding: 18px 16px 84px;\n      display: grid;\n      grid-template-columns: 1.15fr 0.85fr;\n      gap: 28px;\n      align-items: center;\n    }\n.qlogin .showcase-col {\n      display: flex;\n      flex-direction: column;\n      gap: 16px;\n    }\n.qlogin .scene-stage {\n      position: relative;\n      border-radius: 26px;\n      background: linear-gradient(165deg, rgba(9, 42, 33, 0.75), rgba(4, 26, 20, 0.94));\n      border: 1px solid var(--border-subtle);\n      box-shadow: var(--shadow-card);\n      overflow: hidden;\n    }\n.qlogin[data-theme=\"light\"] .scene-stage {\n      background: linear-gradient(165deg, rgba(255, 255, 255, 0.96), rgba(236, 229, 216, 0.94));\n    }\n.qlogin .scene-hint {\n      position: absolute;\n      top: 14px;\n      right: 14px;\n      z-index: 2;\n      padding: 4px 12px;\n      border-radius: 999px;\n      font-size: 0.68rem;\n      font-weight: 700;\n      background: var(--gold-soft);\n      border: 1px solid var(--border-subtle);\n      color: var(--gold-bright);\n      backdrop-filter: blur(8px);\n    }\n.qlogin .lamp-pivot {\n      transform-origin: 260px 0px;\n      cursor: pointer;\n    }\n.qlogin .lamp-swinging {\n      animation: brassPendulum 2.4s cubic-bezier(0.22, 1, 0.36, 1);\n    }\n@keyframes brassPendulum{\n      0% { transform: rotate(0deg); }\n      18% { transform: rotate(7.5deg); }\n      38% { transform: rotate(-5.5deg); }\n      58% { transform: rotate(3.2deg); }\n      78% { transform: rotate(-1.5deg); }\n      100% { transform: rotate(0deg); }\n    }\n.qlogin .lamp-cone-group { transition: opacity 0.45s ease; }\n.qlogin.lamp-off .lamp-cone-group { opacity: 0; }\n.qlogin.lamp-off #q-lamp-bulb-glow { fill: #475569; }\n.qlogin.lamp-off #q-laptop-ambient-glow { opacity: 0.25; }\n@keyframes gentleBreathe{ 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }\n@keyframes handStudy{ 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-5deg) translateY(-2px); } }\n@keyframes steamRise{ 0% { opacity: 0; transform: translateY(6px); } 40% { opacity: 0.7; } 100% { opacity: 0; transform: translateY(-22px); } }\n@keyframes laptopBreath{ 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }\n@keyframes floatSym{ 0%, 100% { transform: translateY(0); opacity: 0.3; } 50% { transform: translateY(-10px); opacity: 0.85; } }\n@keyframes moteFloat{ 0%, 100% { transform: translateY(0); opacity: 0.25; } 50% { transform: translateY(-12px); opacity: 0.9; } }\n.qlogin .student-body { animation: gentleBreathe 4.2s ease-in-out infinite; transform-origin: 225px 250px; }\n.qlogin .student-hand { animation: handStudy 3.8s ease-in-out infinite; transform-origin: 245px 245px; }\n.qlogin .steam-1 { animation: steamRise 3.2s ease-in-out infinite; }\n.qlogin .steam-2 { animation: steamRise 3.8s ease-in-out 1.1s infinite; }\n.qlogin #q-laptop-ambient-glow { animation: laptopBreath 3.4s ease-in-out infinite; }\n.qlogin .code-sym-1 { animation: floatSym 4.2s ease-in-out infinite; }\n.qlogin .code-sym-2 { animation: floatSym 5.0s ease-in-out 1.3s infinite; }\n.qlogin .mote-1 { animation: moteFloat 4.6s ease-in-out infinite; }\n.qlogin .mote-2 { animation: moteFloat 5.4s ease-in-out 0.9s infinite; }\n.qlogin .telemetry-grid {\n      display: grid;\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n      gap: 10px;\n    }\n.qlogin .telemetry-chip {\n      background: var(--bg-card);\n      backdrop-filter: blur(14px);\n      -webkit-backdrop-filter: blur(14px);\n      border: 1px solid var(--border-card);\n      border-radius: 16px;\n      padding: 10px 12px;\n      text-align: center;\n      transition: border-color 0.25s ease, transform 0.25s ease;\n    }\n.qlogin .telemetry-chip:hover { border-color: var(--gold); transform: translateY(-2px); }\n.qlogin .telemetry-label {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      font-size: 0.68rem;\n      font-weight: 700;\n      color: var(--text-muted);\n    }\n.qlogin .telemetry-val {\n      font-size: 1rem;\n      font-weight: 900;\n      margin-top: 2px;\n      font-variant-numeric: tabular-nums;\n    }\n.qlogin .challenge-card {\n      position: relative;\n      background: var(--bg-card);\n      backdrop-filter: blur(18px);\n      -webkit-backdrop-filter: blur(18px);\n      border: 1px solid var(--border-card);\n      border-radius: 22px;\n      padding: 18px 20px;\n      box-shadow: var(--shadow-card);\n      transition: border-color 0.3s ease;\n    }\n@keyframes goldCelebrate{\n      0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.78); }\n      50% { box-shadow: 0 0 42px 8px rgba(229, 193, 88, 0.45); }\n      100% { box-shadow: var(--shadow-card); }\n    }\n.qlogin .celebrate-burst {\n      animation: goldCelebrate 1.4s ease-out;\n      border-color: var(--gold-bright) !important;\n    }\n.qlogin .quiz-head {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 10px;\n      margin-bottom: 10px;\n    }\n.qlogin .quiz-title {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      font-size: 0.88rem;\n      font-weight: 900;\n      color: var(--gold-bright);\n    }\n.qlogin .score-badge {\n      padding: 2px 10px;\n      border-radius: 999px;\n      font-size: 0.7rem;\n      font-weight: 800;\n      background: var(--primary-soft);\n      border: 1px solid var(--border-card);\n      color: var(--primary);\n    }\n.qlogin .quiz-replay-btn {\n      background: none;\n      border: none;\n      color: var(--gold-bright);\n      font-family: inherit;\n      font-size: 0.72rem;\n      font-weight: 700;\n      cursor: pointer;\n    }\n.qlogin .quiz-replay-btn:hover { text-decoration: underline; }\n.qlogin .quiz-meta {\n      display: flex;\n      justify-content: space-between;\n      font-size: 0.7rem;\n      font-weight: 700;\n      color: var(--text-muted);\n      margin-bottom: 6px;\n    }\n.qlogin .quiz-question { font-size: 0.86rem; font-weight: 700; margin-bottom: 8px; }\n.qlogin .quiz-code {\n      padding: 8px 12px;\n      border-radius: 12px;\n      background: var(--bg-input);\n      border: 1px solid var(--border-card);\n      color: var(--gold-bright);\n      text-align: center;\n      font-size: 0.82rem;\n      font-weight: 700;\n      margin-bottom: 10px;\n    }\n.qlogin .quiz-options {\n      display: grid;\n      grid-template-columns: repeat(3, minmax(0, 1fr));\n      gap: 8px;\n    }\n.qlogin .quiz-opt {\n      padding: 9px 6px;\n      border-radius: 12px;\n      background: var(--bg-input);\n      border: 1.5px solid var(--border-card);\n      color: var(--text-main);\n      font-family: inherit;\n      font-size: 0.8rem;\n      font-weight: 800;\n      cursor: pointer;\n      transition: all 0.2s ease;\n    }\n.qlogin .quiz-opt:hover:not(:disabled) { border-color: var(--gold); background: var(--gold-soft); transform: translateY(-1px); }\n.qlogin .quiz-opt.correct { background: rgba(16, 185, 129, 0.18); border-color: #10B981; color: #10B981; }\n.qlogin .quiz-opt.wrong { background: rgba(244, 63, 94, 0.14); border-color: #F43F5E; color: #F43F5E; }\n.qlogin .quiz-feedback { font-size: 0.72rem; font-weight: 700; margin-top: 8px; min-height: 18px; color: var(--text-muted); }\n.qlogin @property --angle {\n      syntax: \"<angle>\";\n      initial-value: 0deg;\n      inherits: false;\n    }\n@keyframes spinMeteor{\n      to { --angle: 360deg; }\n    }\n.qlogin .tilt-stage {\n      perspective: 1200px;\n      display: flex;\n      justify-content: center;\n    }\n.qlogin .meteor-card-wrap {\n      position: relative;\n      width: 100%;\n      max-width: 440px;\n      border-radius: 28px;\n      padding: 2.2px;\n      overflow: hidden;\n      background: var(--border-card);\n      box-shadow: var(--shadow-card);\n      transform-style: preserve-3d;\n      transition: transform 0.16s ease-out;\n    }\n.qlogin .meteor-card-wrap::before {\n      content: \"\";\n      position: absolute;\n      inset: -45%;\n      background: conic-gradient(\n        from var(--angle),\n        transparent 0deg,\n        transparent 255deg,\n        rgba(16, 185, 129, 0.3) 292deg,\n        var(--primary) 324deg,\n        var(--gold) 348deg,\n        #FFF7D6 358deg,\n        transparent 360deg\n      );\n      animation: spinMeteor 4.2s linear infinite;\n      pointer-events: none;\n      z-index: 0;\n    }\n.qlogin .login-card {\n      position: relative;\n      z-index: 1;\n      border-radius: 26px;\n      padding: 28px 26px;\n      background: var(--bg-card-solid);\n      overflow: hidden;\n    }\n.qlogin .login-card::before {\n      content: \"\";\n      position: absolute;\n      inset: 0;\n      border-radius: inherit;\n      padding: 1.5px;\n      background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), var(--spotlight-color), transparent 65%);\n      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);\n      -webkit-mask-composite: xor;\n      mask-composite: exclude;\n      pointer-events: none;\n      opacity: 0;\n      transition: opacity 0.25s ease;\n    }\n.qlogin .login-card:hover::before { opacity: 1; }\n.qlogin .readiness-track {\n      position: absolute;\n      top: 0;\n      right: 0;\n      left: 0;\n      height: 3.5px;\n      background: var(--border-card);\n    }\n.qlogin .readiness-fill {\n      height: 100%;\n      width: 33%;\n      background: linear-gradient(90deg, var(--primary), var(--gold-bright));\n      box-shadow: 0 0 12px rgba(212, 175, 55, 0.55);\n      transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);\n    }\n.qlogin .role-tabs {\n      position: relative;\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      padding: 5px;\n      border-radius: 16px;\n      background: var(--bg-input);\n      border: 1px solid var(--border-card);\n      margin-bottom: 18px;\n    }\n.qlogin .role-slider {\n      position: absolute;\n      top: 5px;\n      bottom: 5px;\n      right: 5px;\n      width: calc(50% - 5px);\n      border-radius: 12px;\n      background: linear-gradient(135deg, var(--primary), var(--primary-deep));\n      border: 1px solid rgba(229, 193, 88, 0.38);\n      box-shadow: 0 8px 20px -8px var(--primary);\n      transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);\n      z-index: 0;\n    }\n.qlogin .role-tabs[data-role=\"teacher\"] .role-slider { transform: translateX(-100%); }\n.qlogin .role-tab-btn {\n      position: relative;\n      z-index: 1;\n      padding: 9px 12px;\n      border: none;\n      background: transparent;\n      font-family: inherit;\n      font-size: 0.92rem;\n      font-weight: 800;\n      color: var(--text-muted);\n      cursor: pointer;\n      transition: color 0.25s ease;\n    }\n.qlogin .role-tab-btn.active { color: #FFFFFF; }\n.qlogin .card-head { margin-bottom: 16px; }\n.qlogin .card-head-row {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      margin-bottom: 4px;\n    }\n.qlogin .card-title { font-size: 1.35rem; font-weight: 900; }\n.qlogin .readiness-pill {\n      font-size: 0.68rem;\n      font-weight: 800;\n      padding: 2px 9px;\n      border-radius: 999px;\n      background: var(--primary-soft);\n      border: 1px solid var(--border-card);\n      color: var(--primary);\n    }\n.qlogin .card-sub { font-size: 0.78rem; color: var(--text-muted); font-weight: 600; margin-bottom: 12px; }\n.qlogin .demo-btns {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 8px;\n    }\n.qlogin .demo-btn {\n      padding: 7px 10px;\n      border-radius: 11px;\n      font-family: inherit;\n      font-size: 0.72rem;\n      font-weight: 800;\n      cursor: pointer;\n      transition: transform 0.2s ease;\n    }\n.qlogin .demo-btn:hover { transform: scale(1.02); }\n.qlogin .demo-student { background: var(--gold-soft); border: 1px solid var(--border-subtle); color: var(--gold-bright); }\n.qlogin .demo-teacher { background: var(--primary-soft); border: 1px solid var(--border-card); color: var(--primary); }\n.qlogin .form-stack { display: flex; flex-direction: column; gap: 14px; }\n.qlogin .meteor-input-wrap {\n      position: relative;\n      border-radius: 15.5px;\n      padding: 1.8px;\n      background: var(--border-card);\n      overflow: hidden;\n      transition: box-shadow 0.25s ease;\n    }\n.qlogin .meteor-input-wrap::before {\n      content: \"\";\n      position: absolute;\n      inset: -120%;\n      background: conic-gradient(\n        from var(--angle),\n        transparent 0deg,\n        transparent 275deg,\n        rgba(16, 185, 129, 0.45) 315deg,\n        var(--gold) 348deg,\n        transparent 360deg\n      );\n      opacity: 0.4;\n      animation: spinMeteor 5.5s linear infinite;\n      pointer-events: none;\n      z-index: 0;\n      transition: opacity 0.25s ease;\n    }\n.qlogin .meteor-input-wrap:focus-within {\n      box-shadow: 0 0 18px -4px rgba(212, 175, 55, 0.48);\n    }\n.qlogin .meteor-input-wrap:focus-within::before {\n      opacity: 1;\n      background: conic-gradient(\n        from var(--angle),\n        transparent 0deg,\n        transparent 225deg,\n        rgba(16, 185, 129, 0.8) 285deg,\n        var(--gold) 338deg,\n        #FFFBEB 356deg,\n        transparent 360deg\n      );\n      animation-duration: 2.2s;\n    }\n.qlogin .float-group {\n      position: relative;\n      z-index: 1;\n      border-radius: 14px;\n      background: var(--bg-input);\n    }\n.qlogin .float-input {\n      width: 100%;\n      padding: 20px 16px 8px 66px;\n      border: none;\n      border-radius: 14px;\n      background: transparent;\n      color: var(--text-main);\n      font-family: inherit;\n      font-size: 0.92rem;\n      font-weight: 600;\n      outline: none;\n    }\n.qlogin .float-label {\n      position: absolute;\n      right: 16px;\n      top: 50%;\n      transform: translateY(-50%);\n      color: var(--text-muted);\n      font-size: 0.84rem;\n      font-weight: 600;\n      pointer-events: none;\n      transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n    }\n.qlogin .float-input:focus + .float-label, .qlogin .float-input:not(:placeholder-shown) + .float-label {\n      top: 8px;\n      transform: translateY(0);\n      font-size: 0.68rem;\n      font-weight: 700;\n      color: var(--gold-bright);\n    }\n.qlogin .input-icon-left {\n      position: absolute;\n      left: 14px;\n      top: 50%;\n      transform: translateY(-50%);\n      color: var(--text-muted);\n      display: flex;\n      align-items: center;\n      gap: 6px;\n    }\n.qlogin .pwd-toggle-btn {\n      background: none;\n      border: none;\n      color: var(--text-muted);\n      cursor: pointer;\n      display: grid;\n      place-items: center;\n      padding: 2px;\n    }\n.qlogin .pwd-toggle-btn:hover { color: var(--text-main); }\n.qlogin #q-pwd-lock-icon { transition: color 0.25s ease, filter 0.25s ease; }\n.qlogin .float-input:focus ~ .input-icon-left #q-pwd-lock-icon {\n      color: var(--gold-bright);\n      filter: drop-shadow(0 0 6px rgba(229, 193, 88, 0.8));\n    }\n.qlogin .pwd-bar-track {\n      margin-top: 7px;\n      height: 4px;\n      border-radius: 999px;\n      background: var(--border-card);\n      overflow: hidden;\n    }\n.qlogin .pwd-bar-fill {\n      height: 100%;\n      width: 0%;\n      border-radius: 999px;\n      background: var(--gold);\n      transition: width 0.3s ease, background 0.3s ease;\n    }\n.qlogin .pwd-meta {\n      margin-top: 6px;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      font-size: 0.7rem;\n      font-weight: 700;\n    }\n.qlogin .caps-warn { color: #F59E0B; opacity: 0; transition: opacity 0.2s ease; }\n.qlogin .caps-warn.show { opacity: 1; }\n.qlogin .forgot-link { color: var(--gold-bright); text-decoration: none; }\n.qlogin .forgot-link:hover { text-decoration: underline; }\n.qlogin .btn-primary {\n      position: relative;\n      overflow: hidden;\n      width: 100%;\n      padding: 13px 18px;\n      border: none;\n      border-radius: 16px;\n      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-deep) 68%, #9D7F2A 100%);\n      color: #FFFFFF;\n      font-family: inherit;\n      font-size: 0.96rem;\n      font-weight: 800;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 8px;\n      box-shadow: 0 12px 28px -10px rgba(16, 185, 129, 0.5);\n      transition: transform 0.18s ease-out, box-shadow 0.2s ease;\n    }\n.qlogin .btn-primary::after {\n      content: \"\";\n      position: absolute;\n      top: 0;\n      bottom: 0;\n      left: -60%;\n      width: 45%;\n      background: linear-gradient(110deg, transparent 0%, rgba(255, 255, 255, 0.28) 50%, transparent 100%);\n      transform: skewX(-20deg);\n      animation: btnShimmer 4.5s ease-in-out infinite;\n      pointer-events: none;\n    }\n@keyframes btnShimmer{\n      0%, 58% { left: -60%; }\n      100% { left: 135%; }\n    }\n.qlogin .btn-primary:hover { box-shadow: 0 16px 34px -10px rgba(16, 185, 129, 0.62); }\n.qlogin .divider-row {\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      margin: 18px 0;\n      font-size: 0.72rem;\n      font-weight: 700;\n      color: var(--text-muted);\n    }\n.qlogin .divider-row .hairline-gold { flex: 1; }\n.qlogin .btn-nafath {\n      width: 100%;\n      padding: 12px 16px;\n      border-radius: 16px;\n      background: var(--bg-input);\n      border: 1.5px solid var(--border-subtle);\n      color: var(--text-main);\n      font-family: inherit;\n      font-size: 0.84rem;\n      font-weight: 800;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 10px;\n      transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;\n    }\n.qlogin .btn-nafath:hover { border-color: var(--gold); background: var(--gold-soft); transform: translateY(-1px); }\n.qlogin .verse-bar {\n      position: fixed;\n      bottom: 0;\n      inset-x: 0;\n      z-index: 30;\n      background: var(--bg-card);\n      backdrop-filter: blur(18px);\n      -webkit-backdrop-filter: blur(18px);\n      border-top: 1px solid var(--border-subtle);\n    }\n.qlogin .verse-progress {\n      height: 2px;\n      width: 0%;\n      background: linear-gradient(90deg, var(--primary), var(--gold-bright));\n      transition: width 6s linear;\n    }\n.qlogin .verse-inner {\n      max-width: 900px;\n      margin: 0 auto;\n      padding: 9px 16px;\n      text-align: center;\n    }\n.qlogin .verse-text {\n      font-size: 1.08rem;\n      color: var(--text-main);\n      transition: opacity 0.3s ease;\n    }\n.qlogin #q-toast {\n      position: fixed;\n      top: 18px;\n      left: 50%;\n      z-index: 120;\n      transform: translate(-50%, -160%);\n      opacity: 0;\n      pointer-events: none;\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      padding: 12px 20px;\n      border-radius: 16px;\n      background: var(--bg-card-solid);\n      border: 1px solid var(--border-subtle);\n      color: var(--text-main);\n      font-size: 0.82rem;\n      font-weight: 700;\n      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);\n      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;\n    }\n.qlogin #q-toast.show { transform: translate(-50%, 0); opacity: 1; }\n.qlogin .toast-dot { width: 9px; height: 9px; border-radius: 50%; background: #10B981; }\n.qlogin .modal-backdrop {\n      position: fixed;\n      inset: 0;\n      z-index: 100;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      padding: 16px;\n      background: rgba(4, 26, 20, 0.78);\n      backdrop-filter: blur(8px);\n      -webkit-backdrop-filter: blur(8px);\n    }\n.qlogin .modal-box {\n      position: relative;\n      width: 100%;\n      max-width: 380px;\n      background: var(--bg-card-solid);\n      border: 1px solid var(--border-subtle);\n      border-radius: 26px;\n      padding: 26px 24px;\n      box-shadow: var(--shadow-card);\n      text-align: center;\n    }\n.qlogin .modal-close {\n      position: absolute;\n      top: 14px;\n      left: 14px;\n      width: 32px;\n      height: 32px;\n      border-radius: 10px;\n      border: none;\n      background: var(--bg-input);\n      color: var(--text-muted);\n      font-size: 1.2rem;\n      font-weight: 700;\n      cursor: pointer;\n    }\n.qlogin .nafath-input {\n      width: 100%;\n      padding: 12px 14px;\n      border-radius: 12px;\n      border: 1px solid var(--border-subtle);\n      background: var(--bg-input);\n      color: var(--text-main);\n      text-align: center;\n      font-family: inherit;\n      font-size: 0.96rem;\n      font-weight: 800;\n      letter-spacing: 0.14em;\n      outline: none;\n      margin: 10px 0 14px;\n    }\n.qlogin .nafath-code-box {\n      font-size: 2.5rem;\n      font-weight: 900;\n      letter-spacing: 0.12em;\n      padding: 16px;\n      border-radius: 18px;\n      background: var(--gold-soft);\n      border: 1px solid var(--gold);\n      color: var(--gold-bright);\n      margin: 12px 0;\n    }\n@keyframes spin{ to { transform: rotate(360deg); } }\n.qlogin .spinner {\n      width: 18px;\n      height: 18px;\n      border: 2.5px solid rgba(255, 255, 255, 0.35);\n      border-top-color: #FFFFFF;\n      border-radius: 50%;\n      animation: spin 0.7s linear infinite;\n    }\n@media (max-width: 960px) {\n.qlogin .main-grid { grid-template-columns: 1fr; padding-top: 12px; }\n.qlogin .tilt-stage { order: -1; }\n.qlogin .lamp-shortcut-btn { display: none; }\n}\nbody.qlogin-active .tabbar, body.qlogin-active > footer { display: none !important; }\n.qlogin { min-height: 100vh; display: block; }\n.qlogin .q-error { display: none; margin: 2px 0 8px; font-size: 0.78rem; font-weight: 800; color: #E11D48; }\n.qlogin .q-error.show { display: block; }\n.qlogin[data-theme=\"light\"] .q-error { color: #B3261E; }\n.qlogin .q-demo-tag { display: inline-flex; align-items: center; gap: 4px; font-size: 0.62rem; font-weight: 900; letter-spacing: .02em;\n  padding: 2px 8px; border-radius: 999px; border: 1px solid var(--border-subtle); color: var(--gold-bright); background: var(--gold-soft); }\n\n/* ===== تكامل مع غلاف المنصة: إخفاء شرائط التطبيق وإصلاح تعارض أسماء الأصناف ===== */\nbody.qlogin-active > header.topbar,\nbody.qlogin-active .tabbar,\nbody.qlogin-active > footer { display: none !important; }\nbody.qlogin-active { background: #FBF8F2; }\n.qlogin { min-height: 100vh; display: block; }\n.qlogin .card-head { display: block; align-items: initial; justify-content: initial; gap: normal; }\n.qlogin .scene-hint { position: static; }\n.qlogin p { margin: 0; }\n.qlogin input, .qlogin button, .qlogin select { font-family: inherit; }\n.qlogin .q-error { display: none; margin: 2px 0 8px; font-size: 0.78rem; font-weight: 800; color: #E11D48; }\n.qlogin .q-error.show { display: block; }\n.qlogin[data-theme=\"light\"] .q-error { color: #B3261E; }\n.qlogin .q-demo-tag { display: inline-flex; align-items: center; font-size: 0.6rem; font-weight: 900;\n  padding: 1px 7px; border-radius: 999px; border: 1px solid var(--border-subtle); color: var(--gold-bright); background: var(--gold-soft); }\n@media (max-width: 560px) {\n  .qlogin .header-wrap { padding: 10px 12px 6px; }\n  .qlogin .main-grid { padding: 12px 12px 70px; }\n  .qlogin .login-card { padding: 20px 16px; border-radius: 22px; }\n  .qlogin .card-title { font-size: 1.22rem; line-height: 1.5; }\n  .qlogin .status-strip { flex-wrap: wrap; gap: 6px; padding: 8px 12px; }\n  .qlogin .status-meta { flex-wrap: wrap; gap: 6px; }\n  .qlogin .glass-header { padding: 10px 12px; }\n  .qlogin .demo-btn { font-size: 0.68rem; }\n}\n\n/* ===== تغليب تنسيق المرجع على قواعد المنصة العامة ===== */\n.qlogin .card-title {\n  font-size: 1.35rem !important;\n  line-height: 1.5 !important;\n  font-family: 'Cairo', system-ui, sans-serif !important;\n  letter-spacing: 0 !important;\n  font-weight: 900 !important;\n}\n.qlogin input[type=\"text\"], .qlogin input[type=\"password\"] {\n  min-height: 0; border: 0; border-radius: 14px; padding: 20px 16px 8px 66px;\n  background: transparent; color: var(--text-main); font-size: 0.92rem;\n}\n.qlogin input:focus { box-shadow: none; border-color: transparent; }\n\n/* شريط الآيات: المرجع يستخدم inset-x وهي غير مدعومة، فنثبته بعرض الشاشة */\n.qlogin .verse-bar { position: fixed; left: 0; right: 0; bottom: 0; width: auto; }\n\n/* حركة دخول الشاشة عند المنصة تنشئ حاوية للعناصر المثبتة، فنوقفها على شاشة الدخول\n   حتى يثبت شريط الآيات على أسفل الشاشة فعلًا */\nbody.qlogin-active #view-enter.active,\nbody.qlogin-active #view-enter.active > *,\nbody.qlogin-active #enter-body { animation: none !important; transform: none !important; }\n\n/* ===== الجاهزية على صف كلمة المرور، والأزرار التجريبية ثانوية أمام زر الدخول ===== */\n.qlogin .q-meter { display: inline-flex; align-items: center; gap: 6px; }\n.qlogin .q-meter-cap { font-size: 0.66rem; font-weight: 800; color: var(--text-muted); }\n.qlogin .pwd-meta { flex-wrap: wrap; gap: 8px; }\n.qlogin .readiness-pill { font-size: 0.66rem; padding: 1px 8px; }\n.qlogin .demo-btn {\n  background: transparent !important;\n  border: 1px dashed var(--border-subtle) !important;\n  color: var(--text-muted) !important;\n  font-weight: 700 !important;\n  font-size: 0.7rem !important;\n  padding: 6px 10px !important;\n  box-shadow: none !important;\n  opacity: 0.92;\n}\n.qlogin .demo-btn:hover { color: var(--gold-bright) !important; border-color: var(--gold) !important; transform: none; }\n.qlogin .btn-primary { box-shadow: 0 18px 40px -18px rgba(0, 108, 53, 0.55); }\n\n/* ===== المشهد: البطاقة الرئيسية في نصف الصفحة، وحياة هادئة بداخلها ===== */\n.qlogin .showcase-col { gap: 0; }\n.qlogin .scene-stage {\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  padding: 0 0 10px;\n  overflow: hidden;\n  background-image: radial-gradient(120% 80% at 50% 0%, rgba(212, 175, 55, 0.10), transparent 62%);\n}\n.qlogin[data-theme=\"light\"] .scene-stage {\n  background-image: radial-gradient(120% 80% at 50% 0%, rgba(184, 135, 59, 0.10), transparent 62%);\n}\n.qlogin .scene-stage > svg {\n  width: 100%;\n  height: auto;\n  max-height: none;\n  display: block;\n  width: 116%;\n  margin-inline: -8%;\n  order: 1;\n}\n.qlogin .scene-hint {\n  order: 2;\n  position: static;\n  align-self: center;\n  top: auto;\n  right: auto;\n  left: auto;\n  margin: 4px auto 0;\n  width: max-content;\n  max-width: calc(100% - 24px);\n  transform: none;\n  text-align: center;\n}\n\n/* المصباح يتأرجح من نفسه فور الفتح، ثم يتنفس ضوءه */\n.qlogin .lamp-pivot { animation: lampAmbient 7.5s ease-in-out infinite; }\n.qlogin .lamp-entrance { animation: brassPendulum 3.4s cubic-bezier(0.22, 1, 0.36, 1) 1; }\n.qlogin .lamp-swinging { animation: brassPendulum 2.4s cubic-bezier(0.22, 1, 0.36, 1) 1; }\n.qlogin .lamp-cone-group { animation: coneBreath 6.5s ease-in-out infinite; }\n.qlogin.lamp-off .lamp-cone-group { animation: none; }\n.qlogin #q-lamp-bulb-glow { animation: bulbPulse 5.2s ease-in-out infinite; }\n.qlogin .skyline { animation: skylineDrift 14s ease-in-out infinite; }\n.qlogin .mote-3 { animation: moteFloat 6.2s ease-in-out 0.6s infinite; }\n.qlogin .mote-4 { animation: moteFloat 7.1s ease-in-out 1.8s infinite; }\n.qlogin .mote-5 { animation: moteFloat 8.0s ease-in-out 2.6s infinite; }\n.qlogin #q-screen-student rect, .qlogin #q-screen-teacher rect {\n  animation: screenAlive 5.4s ease-in-out infinite;\n}\n.qlogin #q-screen-student rect:nth-child(2) { animation-delay: 0.7s; }\n.qlogin #q-screen-student rect:nth-child(3) { animation-delay: 1.4s; }\n.qlogin #q-screen-student circle { animation: screenAlive 3.6s ease-in-out infinite; }\n\n@keyframes lampAmbient {\n  0%, 100% { transform: rotate(-1.4deg); }\n  50% { transform: rotate(1.4deg); }\n}\n@keyframes coneBreath {\n  0%, 100% { opacity: 0.86; }\n  50% { opacity: 1; }\n}\n@keyframes bulbPulse {\n  0%, 100% { opacity: 0.85; transform: scale(1); transform-origin: 260px 82px; }\n  50% { opacity: 1; transform: scale(1.06); transform-origin: 260px 82px; }\n}\n@keyframes skylineDrift {\n  0%, 100% { opacity: 0.85; transform: translateY(0); }\n  50% { opacity: 1; transform: translateY(-2px); }\n}\n@keyframes screenAlive {\n  0%, 100% { opacity: 0.78; }\n  50% { opacity: 1; }\n}\n\n@media (max-width: 560px) {\n  .qlogin .scene-stage { min-height: 0; padding: 0; }\n  .qlogin .scene-hint { font-size: 0.62rem; padding: 3px 10px; }\n}\n\n/* من يفضّل تقليل الحركة يحصل على مشهد ساكن تمامًا */\n@media (prefers-reduced-motion: reduce) {\n  .qlogin *, .qlogin *::before, .qlogin *::after {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n\n/* أيقونة القفل داخل حقل كلمة المرور كانت تظهر وحيدة في وسط الحقل — تُخفى ليبقى زر العين وحده */\n.qlogin #q-pwd-lock-icon { display: none; }\n\n/* لا مساحة ميتة أسفل شاشة الدخول: نلغي حشوة الشريط السفلي المخفي، ونترك فقط فراغ شريط الآية الثابت */\nbody.qlogin-active { padding-bottom: 0 !important; }\nbody.qlogin-active main { padding-bottom: 0 !important; }\n.qlogin { padding-bottom: 58px; }\n\n/* رأس التحدي: العنوان والسكور في سطر، وزر الإعادة ينزل سطرًا مستقلاً بعد الإجابة */\n.qlogin .quiz-head { flex-wrap: wrap; row-gap: 6px; }\n.qlogin .quiz-title > span:first-child { white-space: nowrap; }\n.qlogin .score-badge { white-space: nowrap; flex: 0 0 auto; }\n.qlogin .quiz-replay-btn { white-space: nowrap; flex: 0 0 100%; text-align: start; margin-top: 2px; }\n";

  const HTML = "\n  <!-- Tactile SVG Grain & Najdi Geometric Overlays -->\n  <div class=\"noise-overlay\" aria-hidden=\"true\"></div>\n  <div class=\"najdi-pattern\" aria-hidden=\"true\"></div>\n\n  <!-- 3 Ambient Diagonal Shooting Stars (Dark Mode) -->\n  <div class=\"shooting-stars\" aria-hidden=\"true\">\n    <span class=\"shooting-star\" style=\"top: 11%; right: 10%; animation-delay: 0s;\"></span>\n    <span class=\"shooting-star emerald\" style=\"top: 28%; right: 34%; animation-delay: 3.2s;\"></span>\n    <span class=\"shooting-star\" style=\"top: 9%; right: 60%; animation-delay: 5.8s;\"></span>\n  </div>\n\n  <!-- Toast Notification -->\n  <div id=\"q-toast\" role=\"status\" aria-live=\"polite\">\n    <span class=\"toast-dot\"></span>\n    <span id=\"q-toast-msg\">تمت العملية بنجاح</span>\n  </div>\n\n  <!-- Top Floating Glass Header & Live Status Strip -->\n  <header class=\"header-wrap\">\n    <div class=\"glass-header\">\n      <a href=\"#\" class=\"brand\">\n        <div class=\"brand-icon\" aria-hidden=\"true\">\n          <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n            <path d=\"M12 2L2 7l10 5 10-5-10-5z\"/>\n            <path d=\"M2 17l10 5 10-5\"/>\n            <path d=\"M2 12l10 5 10-5\"/>\n          </svg>\n        </div>\n        <div>\n          <div class=\"brand-title\">مستوى</div>\n          <div class=\"brand-sub\">تدريب القدرات</div>\n        </div>\n      </a>\n\n      <div class=\"header-controls\">\n        <button type=\"button\" class=\"icon-btn lamp-shortcut-btn\" onclick=\"QDLogin.toggleLamp()\" title=\"اختصار لوحة المفاتيح: L\">\n          <span>المصباح</span>\n          <kbd>L</kbd>\n        </button>\n\n        <button id=\"q-sound-toggle\" type=\"button\" class=\"icon-btn\" onclick=\"QDLogin.toggleSound()\" aria-label=\"تشغيل أو كتم الصوت\" title=\"المؤثرات الصوتية\">\n          <svg id=\"q-icon-sound-on\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n            <polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/>\n            <path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\"/>\n          </svg>\n          <svg id=\"q-icon-sound-off\" class=\"hidden\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n            <polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/>\n            <line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/>\n            <line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/>\n          </svg>\n        </button>\n\n        <button id=\"q-theme-toggle\" type=\"button\" class=\"icon-btn\" onclick=\"QDLogin.toggleTheme()\" aria-label=\"تبديل الوضع الليلي والنهاري\" title=\"تبديل المظهر\">\n          <svg id=\"q-icon-sun\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n            <circle cx=\"12\" cy=\"12\" r=\"4\"/>\n            <path d=\"M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41\"/>\n          </svg>\n          <svg id=\"q-icon-moon\" class=\"hidden\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n            <path d=\"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z\"/>\n          </svg>\n        </button>\n      </div>\n    </div>\n\n    <div class=\"status-strip\">\n      <div class=\"status-pill\">\n        <span class=\"live-dot\" aria-hidden=\"true\"></span>\n        <span>تدريب القدرات متاح الآن</span>\n      </div>\n      <div class=\"status-meta\">\n        <span id=\"q-time-greeting\" class=\"greeting-badge\">صباح النشاط</span>\n        <span id=\"q-dual-date\" class=\"date-badge\">—</span>\n      </div>\n    </div>\n  </header>\n\n  <!-- Main Split-Screen Content -->\n  <main class=\"main-grid\">\n\n    <!-- Login Card Side (Right/Start in RTL) -->\n    <section class=\"tilt-stage\">\n      <div id=\"q-meteor-card-wrap\" class=\"meteor-card-wrap\">\n        <div id=\"q-login-card\" class=\"login-card\">\n          <div class=\"readiness-track\" aria-hidden=\"true\">\n            <div id=\"q-readiness-fill\" class=\"readiness-fill\"></div>\n          </div>\n\n          <!-- Strictly TWO Role Tabs: طالب | معلم -->\n          <div id=\"q-role-tabs\" class=\"role-tabs\" data-role=\"student\" role=\"tablist\" aria-label=\"اختر نوع الحساب\">\n            <div class=\"role-slider\" aria-hidden=\"true\"></div>\n            <button type=\"button\" class=\"role-tab-btn active\" data-role=\"student\" role=\"tab\" aria-selected=\"true\" onclick=\"QDLogin.switchRole('student')\">طالب</button>\n            <button type=\"button\" class=\"role-tab-btn\" data-role=\"teacher\" role=\"tab\" aria-selected=\"false\" onclick=\"QDLogin.switchRole('teacher')\">معلم</button>\n          </div>\n\n          <div class=\"card-head\">\n            <div class=\"card-head-row\">\n              <h1 id=\"q-card-title\" class=\"card-title\">حيّاك الله في مستوى</h1>\n            </div>\n            <p id=\"q-card-sub\" class=\"card-sub\">سجّل دخولك لمتابعة تدريبك على اختبار القدرات</p>\n\n            <div class=\"demo-btns\">\n              <button type=\"button\" class=\"demo-btn demo-student\" onclick=\"QDLogin.demoFillRole('student')\">⚡ تجربة طالب</button>\n              <button type=\"button\" class=\"demo-btn demo-teacher\" onclick=\"QDLogin.demoFillRole('teacher')\">✦ تجربة معلم</button>\n            </div>\n          </div>\n\n          <form id=\"q-login-form\" class=\"form-stack\" onsubmit=\"QDLogin.handleLogin(event)\">\n            <div class=\"meteor-input-wrap\">\n              <div class=\"float-group\">\n                <input id=\"q-id-input\" type=\"text\" class=\"float-input\" placeholder=\" \" required autocomplete=\"username\" />\n                <label id=\"q-id-label\" for=\"q-id-input\" class=\"float-label\">البريد الإلكتروني</label>\n                <span class=\"input-icon-left\" aria-hidden=\"true\">\n                  <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\">\n                    <path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>\n                  </svg>\n                </span>\n              </div>\n            </div>\n\n            <div>\n              <div class=\"meteor-input-wrap\">\n                <div class=\"float-group\">\n                  <input id=\"q-pwd-input\" type=\"password\" class=\"float-input\" placeholder=\" \" required autocomplete=\"current-password\" />\n                  <label for=\"q-pwd-input\" class=\"float-label\">كلمة المرور</label>\n                  <div class=\"input-icon-left\">\n                    <span id=\"q-pwd-lock-icon\" aria-hidden=\"true\">\n                      <svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\">\n                        <rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>\n                      </svg>\n                    </span>\n                    <button type=\"button\" class=\"pwd-toggle-btn\" onclick=\"QDLogin.togglePassword()\" aria-label=\"إظهار أو إخفاء كلمة المرور\">\n                      <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\">\n                        <path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>\n                      </svg>\n                    </button>\n                  </div>\n                </div>\n              </div>\n              <div class=\"pwd-bar-track\"><div id=\"q-pwd-bar-fill\" class=\"pwd-bar-fill\"></div></div>\n              <div class=\"pwd-meta\">\n                <span class=\"q-meter\">\n                  <span id=\"q-readiness-pill\" class=\"readiness-pill\">0%</span>\n                  <span class=\"q-meter-cap\">جاهزية الدخول</span>\n                </span>\n                <span id=\"q-caps-warn\" class=\"caps-warn\">⚠ مفتاح Caps Lock مفعّل</span>\n                <a href=\"#\" class=\"forgot-link\" onclick=\"QDLogin.showToast('استعادة كلمة المرور غير مفعّلة في نسخة العرض — استخدم الحسابات التجريبية'); return false;\">نسيت كلمة المرور؟</a>\n              </div>\n            </div>\n\n            <p id=\"q-login-error\" class=\"q-error\" role=\"alert\"></p>\n            <button id=\"q-submit-btn\" type=\"submit\" class=\"btn-primary\">\n              <span id=\"q-submit-text\">تسجيل الدخول</span>\n              <span id=\"q-submit-arrow\">←</span>\n              <span id=\"q-submit-spinner\" class=\"spinner hidden\" aria-hidden=\"true\"></span>\n            </button>\n          </form>\n\n          <div class=\"divider-row\">\n            <hr class=\"hairline-gold\" />\n            <span>أو</span>\n            <hr class=\"hairline-gold\" />\n          </div>\n\n          <button type=\"button\" class=\"btn-nafath\" onclick=\"QDLogin.openNafathModal()\">\n            <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"var(--primary)\" stroke-width=\"2\">\n              <path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/>\n              <path d=\"M9 12l2 2 4-4\"/>\n            </svg>\n            <span>الدخول عبر نفاذ <span class=\"q-demo-tag\">عرض تجريبي</span></span>\n          </button>\n        </div>\n      </div>\n    </section>\n\n    <!-- Showcase Side (Left/End in RTL): Riyadh Skyline, Lamp, Student SVG, Telemetry & Quiz -->\n    <section class=\"showcase-col\">\n      <div class=\"scene-stage\">\n        <div class=\"scene-hint\">✦ اسحب الحبل أو اضغط حرف L لإضاءة المصباح</div>\n\n        <svg viewBox=\"0 0 560 315\" width=\"100%\" style=\"display:block; height:auto;\" role=\"img\" aria-label=\"طالب سعودي يذاكر على مكتبه أمام اللابتوب والكتاب المفتوح وفنجان القهوة العربية تحت المصباح النحاسي\">\n          <defs>\n            <linearGradient id=\"q-coneGrad\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"#E5C158\" stop-opacity=\"0.34\"/>\n              <stop offset=\"55%\" stop-color=\"#D4AF37\" stop-opacity=\"0.1\"/>\n              <stop offset=\"100%\" stop-color=\"#10B981\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"q-brassShade\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"#E5C158\"/>\n              <stop offset=\"50%\" stop-color=\"#B89352\"/>\n              <stop offset=\"100%\" stop-color=\"#785B26\"/>\n            </linearGradient>\n            <linearGradient id=\"q-laptopGlowGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"#10B981\" stop-opacity=\"0.3\"/>\n              <stop offset=\"100%\" stop-color=\"#10B981\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"q-bulbGlow\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#FFFBEB\"/>\n              <stop offset=\"65%\" stop-color=\"#FDE68A\"/>\n              <stop offset=\"100%\" stop-color=\"#D4AF37\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <pattern id=\"q-shemaghPat\" width=\"10\" height=\"10\" patternUnits=\"userSpaceOnUse\">\n              <rect width=\"10\" height=\"10\" fill=\"#F8F6F0\"/>\n              <path d=\"M0 0 L10 10 M10 0 L0 10\" stroke=\"#B91C1C\" stroke-width=\"1.3\" opacity=\"0.85\"/>\n              <rect x=\"4\" y=\"4\" width=\"2\" height=\"2\" fill=\"#991B1B\" opacity=\"0.7\"/>\n            </pattern>\n          </defs>\n\n          <!-- Minimalist Riyadh Skyline Silhouette -->\n          <g class=\"skyline\" fill=\"var(--skyline-fill)\">\n            <rect x=\"18\" y=\"212\" width=\"28\" height=\"103\" rx=\"2\"/>\n            <rect x=\"54\" y=\"192\" width=\"22\" height=\"123\" rx=\"2\"/>\n            <path d=\"M98 315 L108 138 L118 138 Q128 170 138 138 L148 138 L158 315 Z\"/>\n            <path d=\"M416 315 L436 130 L456 315 Z\"/>\n            <circle cx=\"436\" cy=\"184\" r=\"7\"/>\n            <rect x=\"470\" y=\"198\" width=\"26\" height=\"117\" rx=\"2\"/>\n            <rect x=\"504\" y=\"176\" width=\"32\" height=\"139\" rx=\"2\"/>\n          </g>\n\n          <!-- Damped-Pendulum Hanging Brass Lamp -->\n          <g id=\"q-lamp-pivot\" class=\"lamp-pivot\" onclick=\"QDLogin.toggleLamp()\">\n            <line x1=\"260\" y1=\"0\" x2=\"260\" y2=\"54\" stroke=\"#D4AF37\" stroke-width=\"2.2\"/>\n            <g class=\"lamp-cone-group\">\n              <polygon points=\"236,80 284,80 420,280 110,280\" fill=\"url(#q-coneGrad)\"/>\n              <circle cx=\"235\" cy=\"145\" r=\"2.2\" fill=\"#E5C158\" class=\"mote-1\"/>\n              <circle cx=\"252\" cy=\"176\" r=\"1.5\" fill=\"#FEF3C7\" class=\"mote-3\"/>\n              <circle cx=\"300\" cy=\"150\" r=\"1.9\" fill=\"#E5C158\" class=\"mote-4\"/>\n              <circle cx=\"318\" cy=\"196\" r=\"1.3\" fill=\"#FDE68A\" class=\"mote-5\"/>\n              <circle cx=\"282\" cy=\"165\" r=\"1.8\" fill=\"#FEF3C7\" class=\"mote-2\"/>\n            </g>\n            <path d=\"M226 80 Q260 44 294 80 Z\" fill=\"url(#q-brassShade)\" stroke=\"#FDE68A\" stroke-width=\"0.8\"/>\n            <ellipse cx=\"260\" cy=\"80\" rx=\"34\" ry=\"5\" fill=\"#42310E\"/>\n            <circle id=\"q-lamp-bulb-glow\" cx=\"260\" cy=\"82\" r=\"11\" fill=\"url(#q-bulbGlow)\"/>\n            <line x1=\"286\" y1=\"80\" x2=\"286\" y2=\"118\" stroke=\"#E5C158\" stroke-width=\"1.6\"/>\n            <circle cx=\"286\" cy=\"121\" r=\"4.5\" fill=\"#D4AF37\" stroke=\"#FEF3C7\" stroke-width=\"1\"/>\n          </g>\n\n          <!-- Study Desk -->\n          <rect x=\"65\" y=\"264\" width=\"430\" height=\"12\" rx=\"6\" fill=\"#0F3D31\" stroke=\"#D4AF37\" stroke-width=\"0.8\" stroke-opacity=\"0.45\"/>\n          <rect x=\"95\" y=\"276\" width=\"10\" height=\"39\" fill=\"#092920\"/>\n          <rect x=\"455\" y=\"276\" width=\"10\" height=\"39\" fill=\"#092920\"/>\n\n          <!-- Laptop Breathing Glow & Floating Code Symbols -->\n          <polygon id=\"q-laptop-ambient-glow\" points=\"295,208 365,208 365,264 235,264\" fill=\"url(#q-laptopGlowGrad)\"/>\n          <text x=\"394\" y=\"196\" fill=\"#E5C158\" font-size=\"13\" font-weight=\"700\" font-family=\"ui-monospace, monospace\" class=\"code-sym-1\">{}</text>\n          <text x=\"346\" y=\"184\" fill=\"#34D399\" font-size=\"11\" font-weight=\"700\" font-family=\"ui-monospace, monospace\" class=\"code-sym-2\">&lt;/&gt;</text>\n\n          <!-- Open Book -->\n          <g>\n            <path d=\"M275 264 L312 256 L312 264 Z\" fill=\"#EFEAE0\"/>\n            <path d=\"M312 256 L350 264 L312 264 Z\" fill=\"#F8F6F0\"/>\n            <line x1=\"275\" y1=\"264\" x2=\"350\" y2=\"264\" stroke=\"#B89352\" stroke-width=\"1.5\"/>\n          </g>\n\n          <!-- Glowing Laptop (Dynamic Student Code / Teacher Chart) -->\n          <g>\n            <polygon points=\"348,210 422,210 432,264 358,264\" fill=\"#062119\" stroke=\"#10B981\" stroke-width=\"1.5\"/>\n            <polygon points=\"354,216 417,216 424,258 362,258\" fill=\"#041A14\"/>\n            <g id=\"q-screen-student\">\n              <rect x=\"364\" y=\"224\" width=\"44\" height=\"6\" rx=\"2\" fill=\"#34D399\" opacity=\"0.9\"/>\n              <rect x=\"364\" y=\"234\" width=\"32\" height=\"5\" rx=\"2\" fill=\"#E5C158\" opacity=\"0.85\"/>\n              <rect x=\"364\" y=\"243\" width=\"38\" height=\"5\" rx=\"2\" fill=\"#6EE7B7\" opacity=\"0.8\"/>\n              <circle cx=\"412\" cy=\"245\" r=\"3\" fill=\"#10B981\"/>\n            </g>\n            <g id=\"q-screen-teacher\" class=\"hidden\">\n              <rect x=\"366\" y=\"242\" width=\"8\" height=\"12\" rx=\"1.5\" fill=\"#10B981\"/>\n              <rect x=\"378\" y=\"232\" width=\"8\" height=\"22\" rx=\"1.5\" fill=\"#E5C158\"/>\n              <rect x=\"390\" y=\"236\" width=\"8\" height=\"18\" rx=\"1.5\" fill=\"#34D399\"/>\n              <rect x=\"402\" y=\"224\" width=\"8\" height=\"30\" rx=\"1.5\" fill=\"#D4AF37\"/>\n              <polyline points=\"366,238 382,228 394,232 406,221\" fill=\"none\" stroke=\"#F8F6F0\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n            </g>\n            <rect x=\"330\" y=\"260\" width=\"106\" height=\"5\" rx=\"2.5\" fill=\"#0B3227\" stroke=\"#D4AF37\" stroke-width=\"0.6\"/>\n          </g>\n\n          <!-- Steaming Arabic Coffee Cup (Finjan) -->\n          <g>\n            <path d=\"M138 247 L154 247 L151 264 L141 264 Z\" fill=\"#F8F6F0\" stroke=\"#D4AF37\" stroke-width=\"1.2\"/>\n            <line x1=\"140\" y1=\"253\" x2=\"152\" y2=\"253\" stroke=\"#D4AF37\" stroke-width=\"1.2\"/>\n            <path d=\"M144 242 Q140 234 145 226\" fill=\"none\" stroke=\"#E5C158\" stroke-width=\"1.5\" stroke-linecap=\"round\" class=\"steam-1\"/>\n            <path d=\"M149 242 Q153 233 148 224\" fill=\"none\" stroke=\"#F8F6F0\" stroke-width=\"1.2\" stroke-linecap=\"round\" class=\"steam-2\"/>\n          </g>\n\n          <!-- Saudi Student in White Thobe, Red Shemagh & Black Egal -->\n          <g class=\"student-body\">\n            <path d=\"M168 182 Q162 226 172 276 L185 276 Q176 226 182 182 Z\" fill=\"#0B3227\" stroke=\"#D4AF37\" stroke-width=\"0.9\"/>\n            <path d=\"M188 264 L192 200 Q212 184 238 198 L262 248 L248 264 Z\" fill=\"#F8F6F0\"/>\n            <path d=\"M214 194 L228 210 L236 198\" fill=\"none\" stroke=\"#CBD5E1\" stroke-width=\"1.5\"/>\n            <circle cx=\"222\" cy=\"172\" r=\"19\" fill=\"#D8A77E\"/>\n            <circle cx=\"231\" cy=\"170\" r=\"1.8\" fill=\"#1E293B\"/>\n            <path d=\"M229 179 Q234 181 237 179\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n            <path d=\"M201 164 Q222 142 243 162 L241 192 Q224 190 212 202 L186 214 Q192 181 201 164 Z\" fill=\"url(#q-shemaghPat)\" stroke=\"#991B1B\" stroke-width=\"0.7\"/>\n            <rect x=\"201\" y=\"154\" width=\"40\" height=\"7\" rx=\"3.5\" fill=\"#111827\" stroke=\"#374151\" stroke-width=\"0.8\"/>\n            <g class=\"student-hand\">\n              <path d=\"M236 212 L278 246 L272 256 L228 226 Z\" fill=\"#F1EFE8\"/>\n              <circle cx=\"280\" cy=\"252\" r=\"6\" fill=\"#D8A77E\"/>\n            </g>\n          </g>\n        </svg>\n      </div>\n\n      <!-- Replayable 'تحدي التطبيق السريع' Mini-Challenge Widget -->\n      <div id=\"q-challenge-card\" class=\"challenge-card\">\n        <div class=\"quiz-head\">\n          <div class=\"quiz-title\">\n            <span>⚡ تحدي القدرات السريع</span>\n            <span id=\"q-score-badge\" class=\"score-badge\"><bdi>0</bdi> من <bdi>2</bdi></span>\n          </div>\n          <button type=\"button\" id=\"q-replay-btn\" class=\"quiz-replay-btn hidden\" onclick=\"QDLogin.resetChallenge()\">إعادة التحدي ↻</button>\n        </div>\n\n        <div id=\"q-quiz-body\">\n          <div class=\"quiz-meta\">\n            <span id=\"q-quiz-step-label\">السؤال 1 من 2</span>\n            <span id=\"q-quiz-topic\">التطبيقات العملية</span>\n          </div>\n          <p id=\"q-quiz-question\" class=\"quiz-question\"></p>\n          <div id=\"q-quiz-code\" class=\"quiz-code hidden\"></div>\n          <div id=\"q-quiz-options\" class=\"quiz-options\"></div>\n          <p id=\"q-quiz-feedback\" class=\"quiz-feedback\"></p>\n        </div>\n\n        <div id=\"q-quiz-done\" class=\"hidden\" style=\"text-align:center; padding:10px 0;\">\n          <div style=\"font-size:1.75rem; margin-bottom:4px;\">🏆</div>\n          <p id=\"q-quiz-final-msg\" style=\"font-size:0.9rem; font-weight:900; margin-bottom:10px;\"></p>\n          <button type=\"button\" class=\"btn-primary\" style=\"width:auto; display:inline-flex; padding:8px 20px; font-size:0.78rem;\" onclick=\"QDLogin.resetChallenge()\">إعادة المحاولة</button>\n        </div>\n      </div>\n    </section>\n  </main>\n\n  <!-- Fixed Bottom Rotating Quranic Verses Bar (Amiri) -->\n  <footer class=\"verse-bar\">\n    <div id=\"q-verse-progress\" class=\"verse-progress\"></div>\n    <div class=\"verse-inner\">\n      <p id=\"q-verse-text\" class=\"verse-text font-amiri\">﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾</p>\n    </div>\n  </footer>\n\n  <!-- Interactive 3-Step Nafath Verification Modal -->\n  <div id=\"q-nafath-modal\" class=\"modal-backdrop hidden\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"q-nafath-title\">\n    <div class=\"modal-box\">\n      <button type=\"button\" class=\"modal-close\" onclick=\"QDLogin.closeNafathModal()\" aria-label=\"إغلاق\">×</button>\n      <h2 id=\"q-nafath-title\" style=\"font-size:1.15rem; font-weight:900; margin-bottom:4px;\">النفاذ الوطني الموحد — عرض تجريبي</h2>\n      <p style=\"font-size:0.76rem; color:var(--text-muted); margin-bottom:10px;\">هذه محاكاة لخطوات نفاذ داخل نسخة العرض. لا يوجد تحقق حقيقي من الهوية، ولا يتم تسجيل دخول من هذا النافذة.</p>\n\n      <div id=\"q-nafath-step-1\">\n        <label for=\"q-nafath-id-input\" style=\"font-size:0.74rem; font-weight:700; color:var(--text-muted);\">رقم الهوية الوطنية أو الإقامة</label>\n        <input id=\"q-nafath-id-input\" type=\"text\" maxlength=\"10\" placeholder=\"10XXXXXXXX\" class=\"nafath-input\" />\n        <button type=\"button\" class=\"btn-primary\" onclick=\"QDLogin.startNafathStep2()\">إرسال طلب التحقق (تجريبي)</button>\n      </div>\n\n      <div id=\"q-nafath-step-2\" class=\"hidden\">\n        <p style=\"font-size:0.78rem; color:var(--text-muted);\">افتح تطبيق <strong>نفاذ</strong> على جوالك واختر الرقم التالي:</p>\n        <div id=\"q-nafath-code\" class=\"nafath-code-box\">47</div>\n        <p style=\"font-size:0.74rem; font-weight:700; color:var(--text-muted); margin-bottom:12px;\">\n          ينتهي الطلب خلال <span id=\"q-nafath-timer\" style=\"color:var(--gold-bright);\">60</span> ثانية\n        </p>\n        <button type=\"button\" class=\"btn-primary\" onclick=\"QDLogin.completeNafathStep3()\">تأكيد الموافقة (تجريبي)</button>\n      </div>\n\n      <div id=\"q-nafath-step-3\" class=\"hidden\" style=\"padding:12px 0;\">\n        <div style=\"width:54px;height:54px;border-radius:50%;margin:0 auto 10px;display:grid;place-items:center;background:rgba(16,185,129,0.16);color:#10B981;font-size:1.6rem;font-weight:900;\">✓</div>\n        <h3 style=\"font-size:1rem; font-weight:900; margin-bottom:4px;\">انتهت خطوات العرض التجريبي</h3>\n        <p style=\"font-size:0.78rem; color:var(--text-muted);\">لم يحدث تحقق حقيقي من الهوية. للدخول استخدم بريد الحساب التجريبي وكلمة المرور في البطاقة.</p>\n      </div>\n    </div>\n  </div>\n\n  ";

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

})();
