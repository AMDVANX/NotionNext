
/* eslint-disable react/no-unknown-property */

/**
 * VIGRID 主题样式系统
 * 只对 #theme-vigrid 作用域生效，避免污染其它主题。
 * 全部使用原生 CSS，不使用 @apply。
 */

const FONTS = `
  /* EB Garamond —— 旧体衬线，给图注式的小字用。
     Inter 那种中性 grotesque 放在全大写小字上很像机器排的，
     换成 Garamond 的老式数字与细衬线，才像印刷图廓上的注记。 */
  @font-face {
    font-family: 'EB Garamond';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('/fonts/ebgaramond/ebgaramond-400-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'EB Garamond';
    font-style: normal;
    font-weight: 500;
    font-display: swap;
    src: url('/fonts/ebgaramond/ebgaramond-500-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  /* OCR-A —— 只用于紧急行动电文页（John Sauter 制作，公有领域）。
     只有拉丁字母、数字和符号，中文由 Noto Serif SC 接手。 */
  @font-face {
    font-family: 'OCR-A';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('/fonts/ocr-a.ttf') format('truetype');
  }
  /* Inter —— 瑞士国际主义风格的现代无衬线：Helvetica 之后最中性的 grotesque。
     界面上的所有小字、标签、编号、读数都用它，不再用等宽终端字体。 */
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 300;
    font-display: swap;
    src: url('/fonts/inter/inter-300-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 300;
    font-display: swap;
    src: url('/fonts/inter/inter-300-latin-ext.woff2') format('woff2');
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('/fonts/inter/inter-400-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('/fonts/inter/inter-400-latin-ext.woff2') format('woff2');
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 500;
    font-display: swap;
    src: url('/fonts/inter/inter-500-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 500;
    font-display: swap;
    src: url('/fonts/inter/inter-500-latin-ext.woff2') format('woff2');
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 600;
    font-display: swap;
    src: url('/fonts/inter/inter-600-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 600;
    font-display: swap;
    src: url('/fonts/inter/inter-600-latin-ext.woff2') format('woff2');
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
  }

  /* Futura 的几何无衬线兜底：Jost（开源 Futura 近亲）。
     真机上有 Futura 时会优先用 Futura，没有时用 Jost，视觉几乎一致。 */
  @font-face {
    font-family: 'Futura Alt';
    font-style: normal;
    font-weight: 500;
    font-display: swap;
    src: url('/fonts/jost-500-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'Futura Alt';
    font-style: normal;
    font-weight: 600;
    font-display: swap;
    src: url('/fonts/jost-600-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
  @font-face {
    font-family: 'Futura Alt';
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url('/fonts/jost-700-latin.woff2') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
  }
`

const TOKENS = `
  #theme-vigrid {
    /* 仪表盘式数字：等宽字形，读数变化时宽度不跳 */
    font-variant-numeric: tabular-nums;
    /* 选中文字反白，像在终端里划词 */
    scrollbar-color: var(--vg-sunken) var(--vg-bg);
    scrollbar-width: thin;
    --vg-bg: #08080a;
    --vg-panel: #0f0f12;
    --vg-sunken: #17171b;
    --vg-ink: #f0f0ee;
    --vg-ink-2: #c6c6c2;
    /* 这两个值是按最亮的那个面板算的：天气块底色是 --vg-sunken (#17171b)，
       原来的 #7b7b7e 落在这块上只有 4.2:1，够不到 4.5。纸张黑底上无所谓，
       面板上的小字必须能看清，所以整体提一档。 */
    --vg-muted: #a0a09c;
    --vg-faint: #8d8d90;
    --vg-line: rgba(240, 240, 238, 0.42);
    --vg-line-soft: rgba(240, 240, 238, 0.22);
    --vg-line-hair: rgba(240, 240, 238, 0.1);
    --vg-accent: #8c9aa4;
    --vg-hot: #ff6a1a;
    --vg-danger: #e0453a;
    --vg-ok: #7a9a88;

    /* 全部自托管，不依赖任何系统字体：
       拉丁 = Futura Alt（Jost），中日韩 = Noto Serif SC，
       界面小字 = Inter（瑞士风格 grotesque，替代原来的等宽终端字体）。 */
    --vg-display: 'Futura Alt', 'Noto Serif SC', serif;
    --vg-title: 'Futura Alt', 'Noto Serif SC', serif;
    --vg-serif: 'Noto Serif SC', serif;
    --vg-body: 'Noto Serif SC', serif;
    --vg-sans: 'Futura Alt', 'Noto Serif SC', serif;
    --vg-ui: 'Inter', 'Noto Serif SC', sans-serif;
    --vg-mono: 'Inter', 'Noto Serif SC', sans-serif;
    --vg-imprint: 'EB Garamond', 'Noto Serif SC', serif;

    --vg-pad: 16px;
    --vg-max: 1180px;

    background: var(--vg-bg);
    color: var(--vg-ink);
    font-family: var(--vg-sans);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  /* 本主题只提供深色模式：同时压掉 body 底色，避免移动端回弹时露出白底 */
  body {
    background-color: #08080a;
  }
`

const BASE = `
  #theme-vigrid *,
  #theme-vigrid *::before,
  #theme-vigrid *::after {
    box-sizing: border-box;
  }

  #theme-vigrid a {
    color: inherit;
    text-decoration: none;
  }

  #theme-vigrid img {
    display: block;
    max-width: 100%;
  }

  #theme-vigrid ::selection {
    background: var(--vg-ink);
    color: var(--vg-bg);
  }

  /* 极细滚动条 */
  #theme-vigrid ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  #theme-vigrid ::-webkit-scrollbar-thumb {
    background: var(--vg-line-soft);
  }

  /* ---------- 打字系统 ---------- */
  .vg-display {
    font-family: var(--vg-display);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    line-height: 1;
  }

  .vg-label {
    font-family: var(--vg-display);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 11px;
    line-height: 1.2;
    color: var(--vg-muted);
  }

  .vg-mono {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.04em;
    color: var(--vg-muted);
    font-variant-numeric: tabular-nums;
  }

  .vg-serif {
    font-family: var(--vg-serif);
    font-weight: 700;
  }

  /* ---------- 外壳 ---------- */
  .vg-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--vg-bg);
  }


  .vg-main {
    flex: 1 1 auto;
    width: 100%;
    max-width: var(--vg-max);
    margin: 0 auto;
    padding: 0 var(--vg-pad) calc(var(--vg-pad) * 2);
  }


  /* ---------- 顶栏 ---------- */
  .vg-head {
    position: sticky;
    top: 0;
    z-index: 40;
    background: var(--vg-bg);
  }

  .vg-head-inner {
    max-width: var(--vg-max);
    margin: 0 auto;
    padding: 0 var(--vg-pad);
    height: 52px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  /* 品牌不参与收缩：顶栏挤的时候宁可先掉导航，
     也不能把 VIGRID 缩成「VI…」。 */
  .vg-brand {
    display: flex;
    align-items: baseline;
    gap: 9px;
    flex: 0 0 auto;
    min-width: 0;
  }

  .vg-brand-name {
    /* 顶栏站名 VIGRID⁵ 跟欢迎语一样用常规字重的 Futura Medium（500），
       没有 Futura 的设备用同字重的 Jost 兜底 */
    font-family: 'Futura', var(--vg-display);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 17px;
    line-height: 1;
    white-space: nowrap;
    flex: none;
  }

  .vg-brand-sub {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    color: var(--vg-muted);
    white-space: nowrap;
    display: none;
  }

  /* 720–1023 之间放不下「品牌 + 副标题 + 六项导航」，
     副标题和 Notion 菜单一起退场，只留品牌与三个主导航。
     （Notion 菜单那两项是长中文标题，正是把顶栏挤爆的原因。） */
  @media (min-width: 1024px) {
    .vg-brand-sub {
      display: inline;
    }
  }

  @media (min-width: 720px) {
    .vg-head-inner {
      height: 60px;
    }
  }

  .vg-head-spacer {
    flex: 1 1 auto;
  }


  .vg-head-link {
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 10.5px;
    letter-spacing: 0.05em;
    color: var(--vg-muted);
    padding: 6px 8px;
    white-space: nowrap;
  }

  .vg-head-link:hover,
  .vg-head-link.is-active {
    color: var(--vg-ink);
  }

  .vg-head-action {
    width: 44px;
    height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-right: -10px;
    color: var(--vg-ink);
  }

  /* ===== 移动端抽屉菜单 =====
     手机没有横向空间放导航，左侧竖线改为三条横线，点开是抽屉。 */
  .vg-burger {
    display: none;
    flex: 0 0 auto;
    width: 40px;
    height: 40px;
    margin-left: -8px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    color: var(--vg-ink);
  }

  .vg-burger-bar {
    display: block;
    width: 18px;
    height: 1.5px;
    background: currentColor;
    transition: transform 0.18s ease, opacity 0.18s ease;
  }

  .vg-head.is-open .vg-burger-bar:nth-child(1) {
    transform: translateY(6.5px) rotate(45deg);
  }
  .vg-head.is-open .vg-burger-bar:nth-child(2) {
    opacity: 0;
  }
  .vg-head.is-open .vg-burger-bar:nth-child(3) {
    transform: translateY(-6.5px) rotate(-45deg);
  }

  /* 菜单打开时把顶栏钉在屏幕顶端，保证关闭按钮一直点得到 */
  .vg-head.is-open {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
  }

  .vg-drawer {
    position: fixed;
    inset: 52px 0 0 0;
    z-index: 60;
    background: var(--vg-bg);
    border-top: 1px solid var(--vg-line);
    padding: 18px var(--vg-pad) 40px;
    overflow-y: auto;
    animation: vg-drawer-in 0.18s ease;
  }

  @keyframes vg-drawer-in {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: none; }
  }

  .vg-drawer-close {
    position: absolute;
    top: 6px;
    right: 10px;
    width: 40px;
    height: 40px;
    font-size: 22px;
    line-height: 1;
    background: none;
    border: 0;
    color: var(--vg-ink);
    cursor: pointer;
  }

  .vg-drawer-nav {
    display: flex;
    flex-direction: column;
  }

  .vg-drawer-group {
    padding: 10px 0;
    border-bottom: 1px solid var(--vg-line-soft);
  }

  .vg-drawer-head {
    padding: 2px 0 6px;
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--vg-faint);
  }

  .vg-drawer-link {
    display: block;
    padding: 9px 0;
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.03em;
    color: var(--vg-ink);
  }

  .vg-drawer-link.is-sub {
    padding: 7px 0 7px 14px;
    font-size: 13px;
    font-weight: 500;
    color: var(--vg-muted);
  }

  .vg-drawer-link.is-active {
    color: var(--vg-hot);
  }

  .vg-drawer-foot {
    margin-top: 26px;
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--vg-faint);
  }

  @media (min-width: 720px) {
    .vg-drawer {
      display: none;
    }
  }

  /* 桌面端顶栏不留左侧竖线（历史遗留的分隔条） */
  #theme-vigrid .vg-head-inner,
  #theme-vigrid .vg-brand {
    border-left: 0 !important;
  }

  #theme-vigrid .vg-brand::before,
  #theme-vigrid .vg-brand::after {
    content: none !important;
    display: none !important;
  }

  @media (max-width: 719px) {
    .vg-burger {
      display: inline-flex;
    }
    .vg-head .vg-nav,
    .vg-head .vg-head-link {
      display: none !important;
    }
  }


  /* 桌面导航 */
  .vg-nav {
    display: none;
    align-items: center;
    gap: 4px;
    flex: 0 1 auto;
    min-width: 0;
  }

  @media (min-width: 720px) {
    .vg-nav {
      display: flex;
    }
  }

  .vg-nav-item {
    position: relative;
    display: inline-flex;
    align-items: center;
    height: 44px;
    padding: 0 12px;
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--vg-ink-2);
    border-bottom: 2px solid transparent;
    transition: color 0.15s, border-color 0.15s;
  }

  .vg-nav-item:hover,
  .vg-nav-item.is-active {
    color: var(--vg-ink);
    border-bottom-color: var(--vg-ink);
  }

  .vg-nav-drop {
    position: absolute;
    top: 100%;
    left: 0;
    min-width: 200px;
    background: var(--vg-panel);
    border: 1px solid var(--vg-line);
    display: none;
    flex-direction: column;
  }

  .vg-nav-item:hover .vg-nav-drop,
  .vg-nav-item:focus-within .vg-nav-drop {
    display: flex;
  }

  .vg-nav-drop a {
    padding: 12px 14px;
    font-size: 13px;
    border-bottom: 1px solid var(--vg-line-hair);
    min-height: 44px;
    display: flex;
    align-items: center;
  }

  .vg-nav-drop a:last-child {
    border-bottom: 0;
  }

  .vg-nav-drop a:hover {
    background: var(--vg-sunken);
  }

  /* ---------- 分类标签：左侧竖标记 + 字，不用实心色块 ---------- */
  .vg-chip {
    display: inline-flex;
    align-items: center;
    height: 15px;
    padding-left: 7px;
    border-left: 2px solid var(--vg-ink);
    background: transparent;
    color: var(--vg-ink);
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 9.5px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    line-height: 1;
    white-space: nowrap;
  }

  .vg-chip--ghost {
    border-left-color: var(--vg-line-soft);
    color: var(--vg-muted);
  }

  .vg-chip--accent {
    border-left-color: var(--vg-hot);
    color: var(--vg-hot);
  }

  .vg-chip--light {
    border-left-color: rgba(255, 255, 255, 0.75);
    color: #fff;
  }

  .vg-chip--danger {
    border-left-color: var(--vg-danger);
    color: var(--vg-danger);
  }

  /* ---------- 区块标题：标题 + 细引线 + 右侧入口 ---------- */
  .vg-sec {
    margin-top: 34px;
  }

  .vg-sec-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 2px;
  }

  .vg-sec-idx {
    font-family: var(--vg-mono);
    font-size: 10px;
    color: var(--vg-faint);
    flex: none;
  }

  .vg-sec-title {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 14px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 1;
    flex: none;
  }


  .vg-sec-more {
    flex: none;
    font-family: var(--vg-imprint);
    font-size: 11.5px;
    font-feature-settings: 'lnum' 1;
    letter-spacing: 0.06em;
    color: var(--vg-muted);
    display: inline-flex;
    align-items: center;
    gap: 5px;
    height: 24px;
    padding: 0 2px;
  }

  .vg-sec-more:hover {
    color: var(--vg-ink);
  }

  /* ---------- 首图卡片 ---------- */
  .vg-hero {
    margin-top: 18px;
    background: var(--vg-panel);
    display: block;
    position: relative;
    overflow: hidden;
  }

  .vg-hero-media {
    display: block;
    position: relative;
    aspect-ratio: 4 / 3;
    /* 745 B 的同图模糊版。首图在 Notion 图床上是 1 MB 的 PNG，
       从国内访问常常要三秒——这段时间里不该只给一个空黑框。
       原图加载完会盖在上面，看不出接缝。换掉欢迎篇的封面时，
       用 _tools/mk-lqip.py 重新生成这张。 */
    background: var(--vg-sunken) center / cover no-repeat
      url('/images/hero-welcome-lqip.jpg');
    overflow: hidden;
  }

  @media (min-width: 720px) {
    .vg-hero-media {
      aspect-ratio: 21 / 9;
    }
  }

  /* 首图比正文栏更宽：正文 860，图左右各多出 110，合计 1080。
     一页里应该有一个东西明显最大，这里就是它。
     写成「宽度 + 对称负边距」而不是固定宽 + 单边 margin-left：
     后者会让盒子的布局宽度仍是 860、只有视觉上被拉过去，
     一旦出现滚动条，左右边距就不相等了。 */
  @media (min-width: 1180px) {
    .vg-home .vg-hero--overlay {
      width: calc(100% + 220px);
      margin-inline: -110px;
    }
  }

  .vg-hero-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to top,
      rgba(0, 0, 0, 0.94) 0%,
      rgba(0, 0, 0, 0.72) 30%,
      rgba(0, 0, 0, 0.18) 62%,
      rgba(0, 0, 0, 0) 100%
    );
    pointer-events: none;
  }

  .vg-hero-overlay {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 14px;
    display: block;
    color: #fff;
  }

  @media (min-width: 720px) {
    .vg-hero-overlay {
      padding: 24px 26px;
    }
  }

  .vg-hero--overlay .vg-hero-title {
    color: #fff;
    margin: 9px 0 5px;
  }

  .vg-hero--overlay .vg-hero-sum {
    color: rgba(255, 255, 255, 0.74);
  }

  .vg-hero-date {
    font-family: var(--vg-imprint);
    font-size: 12px;
    letter-spacing: 0.03em;
    color: rgba(255, 255, 255, 0.7);
  }

  .vg-hero-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(1) contrast(1.05);
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .vg-hero:hover .vg-hero-media img {
    transform: scale(1.03);
  }

  .vg-hero-body {
    display: block;
    padding: 14px;
  }

  .vg-hero-title {
    font-family: var(--vg-serif);
    font-weight: 700;
    font-size: 24px;
    line-height: 1.32;
    letter-spacing: -0.01em;
    margin: 9px 0 6px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  @media (min-width: 720px) {
    .vg-hero-title {
      font-size: 34px;
      line-height: 1.24;
    }
  }

  .vg-hero-sum {
    font-size: 13px;
    line-height: 1.6;
    color: var(--vg-muted);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ---------- 情报流（列表项） ---------- */
  .vg-feed {
  }

  .vg-row {
    display: flex;
    gap: 12px;
    padding: 11px 0;
    align-items: flex-start;
    min-height: 44px;
  }

  .vg-row:hover .vg-row-title {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .vg-row-main {
    min-width: 0;
    flex: 1 1 auto;
  }

  .vg-row-kicker {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
  }

  /* 分类名与日期不再顶着左边缘、也不再挂竖线：
     竖线本来是把标签"钉"在栏首的记号，去掉后靠居中定位。 */
  .vg-row-kicker .vg-chip {
    border-left: 0;
    padding-left: 0;
    height: auto;
    font-size: 11px;
    letter-spacing: 0.08em;
  }

  /* 列表里的日期原本走 .vg-mono（Inter），机械感重。
     改用图注衬线 + 细字距，像地图边上的印次与年月。 */
  .vg-row-kicker .vg-mono {
    font-family: var(--vg-imprint);
    font-size: 13.5px;
    letter-spacing: 0.03em;
    font-feature-settings: 'lnum' 1;
    color: var(--vg-muted);
  }

  .vg-row-title {
    font-family: var(--vg-serif);
    font-weight: 700;
    font-size: 16px;
    line-height: 1.45;
    margin: 0;
    letter-spacing: -0.005em;
  }

  .vg-row-sum {
    font-size: 12.5px;
    line-height: 1.6;
    color: var(--vg-muted);
    margin-top: 4px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .vg-row-thumb {
    display: block;
    width: 84px;
    height: 62px;
    flex: none;
    background: var(--vg-sunken);
    overflow: hidden;
  }

  .vg-row-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(1);
  }

  @media (min-width: 720px) {
    .vg-row-thumb {
      width: 132px;
      height: 86px;
    }
    .vg-row-title {
      font-size: 17px;
    }
  }

  /* ---------- 分类索引 ---------- */
  .vg-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0;
  }

  @media (min-width: 720px) {
    .vg-grid--3 {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }
  }

  .vg-mini {
    display: block;
    background: var(--vg-panel);
    padding: 12px;
    margin-top: 12px;
  }

  .vg-mini:hover {
    background: var(--vg-sunken);
  }

  .vg-mini-idx {
    display: block;
    font-family: var(--vg-mono);
    font-size: 10px;
    color: var(--vg-faint);
  }

  .vg-mini-title {
    font-family: var(--vg-serif);
    font-weight: 700;
    font-size: 15px;
    line-height: 1.45;
    margin: 6px 0 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }


  /* 度量条分隔符 */
  .vg-metabar-sep {
    font-family: var(--vg-mono);
    font-size: 11px;
    color: var(--vg-faint);
    opacity: 0.7;
  }

  /* 目录跳转时避开吸顶顶栏 */
  #theme-vigrid .vg-article .notion-header-anchor {
    scroll-margin-top: 84px;
  }

  /* ---------- 文章页 ---------- */
  .vg-post-head {
    padding: 34px 0 0;
    text-align: center;
  }

  .vg-post-head .vg-row-kicker {
    justify-content: center;
  }

  .vg-post-title {
    font-family: var(--vg-title);
    font-weight: 700;
    font-size: 34px;
    line-height: 1.26;
    letter-spacing: -0.01em;
    margin: 14px 0 12px;
    text-align: center;
  }

  @media (min-width: 720px) {
    .vg-post-title {
      font-size: 46px;
      line-height: 1.2;
    }
  }

  @media (min-width: 1024px) {
    .vg-post-title {
      font-size: 58px;
      line-height: 1.16;
      letter-spacing: -0.015em;
    }
  }

  .vg-post-sum {
    font-family: var(--vg-body);
    font-size: 15px;
    line-height: 1.7;
    color: var(--vg-ink-2);
    max-width: 660px;
    margin: 0 auto 16px;
    text-align: center;
  }

  .vg-metabar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0 14px;
    padding: 8px 0;
    margin: 14px 0 0;
  }

  .vg-metabar-item {
    font-family: var(--vg-imprint);
    font-size: 13px;
    letter-spacing: 0.01em;
    font-feature-settings: 'lnum' 1;
    color: var(--vg-muted);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    line-height: 1.8;
  }

  .vg-metabar-item b {
    color: var(--vg-ink);
    font-weight: 400;
  }

  .vg-cover {
    margin: 18px 0 0;
    overflow: hidden;
    background: var(--vg-sunken);
  }

  .vg-cover img {
    width: 100%;
    height: auto;
    filter: grayscale(1);
  }

  /* 正文 + 目录（单栏居中，桌面端也不做侧边栏） */
  .vg-post-body {
    margin-top: 22px;
  }

  .vg-post-aside {
    margin-bottom: 18px;
  }

  @media (min-width: 1024px) {
    .vg-post-body {
      max-width: 780px;
      margin-left: auto;
      margin-right: auto;
      margin-top: 30px;
    }

    .vg-post-aside {
      margin-bottom: 26px;
    }

    /* 标题 / 目录 / 正文 / 分页统一到同一条中轴 */
    .vg-post-head,
    .vg-post-tags,
    .vg-pager,
    article > .vg-sec {
      max-width: 780px;
      margin-left: auto;
      margin-right: auto;
    }

    /* 封面比正文略宽，形成版面节奏 */
    .vg-cover {
      max-width: 1000px;
      margin-left: auto;
      margin-right: auto;
    }

    .vg-cover img {
      width: 100%;
      max-height: 520px;
      object-fit: cover;
    }

    /* 桌面端目录排两列，避免一个长条占满屏 */
    .vg-toc-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 18px;
    }
  }

  /* 正文 */
  .vg-article {
    margin-top: 22px;
    font-family: var(--vg-body);
    font-size: 16.5px;
    line-height: 1.95;
    color: var(--vg-ink);
    overflow-wrap: break-word;
    word-break: normal;
  }

  .vg-article p {
    margin: 0 0 1.15em;
  }

  .vg-article h1,
  .vg-article h2,
  .vg-article h3,
  .vg-article h4 {
    font-family: var(--vg-serif);
    font-weight: 700;
    line-height: 1.4;
    margin: 1.8em 0 0.7em;
  }

  .vg-article h1 { font-size: 1.62em; letter-spacing: 0.01em; }
  .vg-article h2 { font-size: 1.3em; font-weight: 600; }
  .vg-article h3 { font-size: 1.14em; font-weight: 600; }
  .vg-article h4 { font-size: 1.04em; }

  .vg-article blockquote {
    margin: 1.4em 0;
    padding: 4px 0 4px 14px;
    color: var(--vg-ink-2);
    font-style: normal;
  }

  /* KaTeX 公式块在窄屏会横向溢出，这里强制可滚动而不裁切 */
  .vg-article .notion-equation,
  .vg-article .katex-display {
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
  }

  .vg-article img {
    margin: 1.2em 0;
  }

  .vg-article a {
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-thickness: 1px;
  }

  .vg-article hr {
    border: 0;
    height: 1px;
    background: rgba(240, 240, 238, 0.24);
    margin: 0.7em 0;
  }

  .vg-article table {
    display: block;
    overflow-x: auto;
    max-width: 100%;
  }

  .vg-article pre {
    overflow-x: auto;
    max-width: 100%;
  }

  /* ---------- 目录 ---------- */
  .vg-toc {
    background: var(--vg-panel);
    margin-top: 20px;
  }

  .vg-toc > summary {
    list-style: none;
    cursor: pointer;
    padding: 11px 13px;
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 44px;
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .vg-toc > summary::-webkit-details-marker {
    display: none;
  }

  .vg-toc > summary::after {
    content: '+';
    margin-left: auto;
    font-family: var(--vg-mono);
    font-size: 15px;
  }

  .vg-toc[open] > summary::after {
    content: '\\2212';
  }

  .vg-toc-list {
    padding: 6px 0;
  }

  .vg-toc-list a {
    display: block;
    padding: 7px 13px;
    font-size: 13px;
    line-height: 1.5;
    color: var(--vg-ink-2);
    border-left: 2px solid transparent;
  }

  .vg-toc-list a:hover {
    background: var(--vg-sunken);
    border-left-color: var(--vg-ink);
    color: var(--vg-ink);
  }

  .vg-toc-list a.lv3 {
    padding-left: 26px;
    font-size: 12.5px;
    color: var(--vg-muted);
  }

  /* 滚动跟随：当前所在章节 */
  .vg-toc-list a.is-on {
    color: var(--vg-ink);
    border-left-color: var(--vg-accent);
    background: var(--vg-sunken);
  }

  .vg-toc-now {
    margin-left: 9px;
    display: flex;
    align-items: center;
    gap: 1px;
    min-width: 0;
    font-family: var(--vg-ui);
    font-weight: 400;
    letter-spacing: 0.04em;
    color: var(--vg-faint);
    text-transform: none;
  }

  .vg-toc-now b {
    font-weight: 500;
    color: var(--vg-ink);
    font-variant-numeric: tabular-nums;
  }

  .vg-toc-now i {
    font-style: normal;
    opacity: 0.5;
  }

  .vg-toc-now em {
    font-style: normal;
    margin-left: 10px;
    padding-left: 10px;
    border-left: 1px solid var(--vg-line);
    color: var(--vg-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* 左下角的章节读数：只在真正读到正文之后出现，和右下角的回到顶部对称 */
  .vg-ticker {
    position: fixed;
    left: 16px;
    bottom: 22px;
    z-index: 40;
    display: none;
    align-items: center;
    gap: 2px;
    padding: 7px 11px;
    background: rgba(12, 12, 14, .9);
    border: 1px solid var(--vg-line);
    font-family: var(--vg-ui);
    font-size: 11px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
    pointer-events: none;
    backdrop-filter: blur(6px);
  }

  .vg-ticker[hidden] {
    display: none !important;
  }

  .vg-ticker b {
    font-weight: 500;
    color: var(--vg-ink);
    font-variant-numeric: tabular-nums;
  }

  .vg-ticker i {
    font-style: normal;
    opacity: .5;
  }

  .vg-ticker em {
    font-style: normal;
    margin-left: 9px;
    padding-left: 9px;
    border-left: 1px solid var(--vg-line);
    color: var(--vg-muted);
    max-width: 120px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 只在正文两侧真有边距的宽屏出现，否则会压在正文上 */
  @media (min-width: 1280px) {
    .vg-ticker {
      display: flex;
    }
  }


  @media (min-width: 1024px) {
    .vg-home-cols {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 312px;
      gap: 44px;
      align-items: start;
    }

    .vg-home-main > .vg-sec:first-child,
    .vg-home-side > .vg-sec:first-child {
      margin-top: 34px;
    }

    /* 侧栏只有 312px，分类卡片改成单列列表 */
    .vg-home-side .vg-grid--3 {
      grid-template-columns: 1fr;
    }
  }

  /* ---------- 顶部 HUD：小世界地图（晨昏线）+ 四城时钟 + 拉普兰天气 ---------- */
  .vg-hud {
    background: var(--vg-panel);
    margin-top: 12px;
    display: flex;
    flex-direction: column;
  }

  @media (min-width: 720px) {
    .vg-hud {
      flex-direction: row;
      align-items: stretch;
    }
  }

  /* 左半：地图在上、时钟一排在下，总高度和原来的时钟区差不多 */
  .vg-hud-time-half {
    flex: 2 1 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
    padding: 8px 10px 7px;
  }

  .vg-hud-mapbox {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 14px;
    min-width: 0;
  }

  /* 地图：宽高比固定为 360:126（经度 360°，纬度 76°N–50°S） */
  .vg-hud-map {
    position: relative;
    flex: none;
    width: min(100%, 300px);
    aspect-ratio: 360 / 126;
    background: #0b0b0e;
    outline: 1px solid var(--vg-line-hair);
    overflow: hidden;
  }

  @media (min-width: 720px) {
    .vg-hud-map {
      width: auto;
      height: 82px;
    }
  }

  .vg-hud-map-land,
  .vg-hud-map-shade,
  .vg-hud-map-over {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    user-select: none;
    pointer-events: none;
  }

  .vg-hud-map-term {
    fill: none;
    stroke: rgba(240, 240, 238, 0.5);
    stroke-width: 0.8;
    vector-effect: non-scaling-stroke;
  }

  .vg-hud-map-city {
    fill: var(--vg-ink-2);
  }
  .vg-hud-map-city.is-night {
    fill: var(--vg-accent);
  }

  .vg-hud-map-vigrid circle:first-child {
    fill: none;
    stroke: var(--vg-hot);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .vg-hud-map-vigrid circle:last-child {
    fill: var(--vg-hot);
  }

  /* 地图两侧的读数：手机上放不下，只在桌面显示 */
  .vg-hud-map-note {
    display: none;
  }

  @media (min-width: 720px) {
    .vg-hud-map-note {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 3px;
      flex: 1 1 0;
      min-width: 0;
      padding-bottom: 1px;
    }
    .vg-hud-map-note.is-right {
      align-items: flex-start;
    }
  }

  .vg-hud-map-label {
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 8.5px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--vg-faint);
    white-space: nowrap;
  }

  .vg-hud-map-val {
    font-family: var(--vg-imprint);
    font-size: 11.5px;
    letter-spacing: 0.03em;
    font-feature-settings: 'lnum' 1;
    color: var(--vg-ink-2);
    white-space: nowrap;
  }

  /* 时钟：一排四格，紧凑版 */
  .vg-hud-clocks {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    min-width: 0;
  }

  .vg-hud-cell {
    display: flex;
    flex-direction: column;
    padding: 0 4px;
    min-width: 0;
  }

  .vg-hud-cell-head {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }

  .vg-hud-city {
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 8.5px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--vg-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* 第二行：时间 + 时区读数（窄屏横排；宽屏拆成两列，见下方 960px 规则） */
  .vg-hud-line {
    display: flex;
    align-items: baseline;
    margin-top: 2px;
    line-height: 1;
    white-space: nowrap;
    min-width: 0;
    overflow: hidden;
  }

  .vg-hud-time {
    display: inline-flex;
    align-items: baseline;
    font-variant-numeric: tabular-nums;
  }

  .vg-hud-meta {
    display: inline-flex;
    align-items: baseline;
    line-height: 1;
  }

  .vg-hud-hm {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 15px;
    letter-spacing: 0.01em;
    color: var(--vg-ink);
  }

  @media (min-width: 720px) {
    .vg-hud-hm {
      font-size: 17px;
    }
  }

  .vg-hud-sec {
    font-family: var(--vg-imprint);
    font-size: 9.5px;
    color: var(--vg-faint);
    margin-left: 1px;
  }

  /* 时区偏移和夏令时：手机上放不下，只在桌面显示 */
  .vg-hud-tz,
  .vg-hud-dst {
    display: none;
  }

  @media (min-width: 720px) {
    .vg-hud-tz,
    .vg-hud-dst {
      display: inline;
    }
  }

  .vg-hud-tz {
    font-family: var(--vg-imprint);
    font-size: 10px;
    letter-spacing: 0.03em;
    font-feature-settings: 'lnum' 1;
    color: var(--vg-muted);
    margin-left: 5px;
  }

  /* 夏令时指示：STD 灰、DST 亮 */
  .vg-hud-dst {
    font-family: var(--vg-imprint);
    font-size: 8.5px;
    letter-spacing: 0.04em;
    color: var(--vg-faint);
    margin-left: 3px;
  }

  .vg-hud-dst.is-dst {
    color: var(--vg-ink-2);
  }

  /* 地图左下角的日期 / 直射点小字：只在宽屏（地图贴满左框）时出现 */
  .vg-hud-map-cap {
    display: none;
  }

  /* ---------- 宽屏（≥960）：左框里地图贴满上下左三边，时钟竖排在右侧 ---------- */
  @media (min-width: 960px) {
    .vg-hud-time-half {
      flex-direction: row;
      align-items: stretch;
      justify-content: flex-start;
      gap: 0;
      padding: 0;
    }

    .vg-hud-mapbox {
      display: block;
      flex: none;
    }

    .vg-hud-map-note {
      display: none;
    }

    .vg-hud-map {
      height: 136px;
      width: auto;
      outline: 0;
    }

    .vg-hud-map-cap {
      display: block;
      position: absolute;
      left: 6px;
      bottom: 5px;
      padding: 1px 5px 2px;
      background: rgba(8, 8, 10, 0.6);
      font-family: var(--vg-imprint);
      font-size: 10px;
      letter-spacing: 0.04em;
      font-feature-settings: 'lnum' 1;
      color: var(--vg-muted);
      white-space: nowrap;
      pointer-events: none;
    }

    .vg-hud-map-cap-sep {
      margin: 0 5px;
      color: var(--vg-faint);
    }

    .vg-hud-clocks {
      flex: 1 1 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 2px 14px 2px 16px;
    }

    /* 每座城市一行：左边城市名 + 时区，右边大号时间 */
    .vg-hud-cell {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas:
        'head head'
        'meta time';
      align-items: end;
      column-gap: 10px;
      row-gap: 0;
      padding: 1px 0 2px;
      border-top: 1px solid var(--vg-line-hair);
    }

    .vg-hud-cell:first-child {
      border-top: 0;
    }

    .vg-hud-line {
      display: contents;
    }

    .vg-hud-cell-head {
      grid-area: head;
    }

    .vg-hud-time {
      grid-area: time;
      justify-self: end;
    }

    .vg-hud-meta {
      grid-area: meta;
      padding-left: 8px;
    }

    .vg-hud-hm {
      font-size: 16px;
    }

    .vg-hud-tz {
      margin-left: 0;
    }

    .vg-hud-meta {
      padding-bottom: 1px;
    }
  }

  /* 整条 HUD（地图读数、时钟、天气）统一用 Futura Medium（500）：
     Mac / iPhone 用系统自带的 Futura，其他设备用同字重的 Jost（Futura Alt）兜底。
     用 #theme-vigrid 提高优先级，盖过上面各元素自己的字体和字重。 */
  #theme-vigrid .vg-hud,
  #theme-vigrid .vg-hud * {
    font-family: 'Futura', var(--vg-display);
    font-weight: 500;
  }

  /* 窄桌面（720–959）每格只有一百像素左右，放不下 DST/STD，先藏起来 */
  @media (min-width: 720px) and (max-width: 959px) {
    .vg-hud-dst {
      display: none;
    }
  }

  /* 城市名前的小方块：和地图上的光点同色（白天浅、夜里蓝灰） */
  .vg-hud-dot {
    flex: none;
    width: 4px;
    height: 4px;
    background: var(--vg-ink-2);
    display: inline-block;
  }

  .vg-hud-dot.is-night {
    background: var(--vg-accent);
  }

  /* ---------- 伊瓦洛天气（右侧 1/3，用底层色与时钟区分） ---------- */
  .vg-hud-wx {
    padding: 8px 12px 9px;
    background: var(--vg-sunken);
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    flex: 1 1 0;
    min-width: 0;
  }

  @media (min-width: 720px) {
    .vg-hud-wx {
      border-top: 0;
    }
  }

  .vg-hud-wx-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }

  .vg-hud-wx-name {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.02em;
    color: var(--vg-ink);
    text-transform: none;
  }

  .vg-hud-wx-coord {
    font-family: var(--vg-mono);
    font-size: 8.5px;
    color: var(--vg-faint);
    letter-spacing: 0.06em;
    white-space: nowrap;
  }

  .vg-hud-wx-body {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    min-width: 0;
  }

  .vg-hud-wx-temp {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 46px;
    line-height: 0.9;
    color: var(--vg-ink);
    letter-spacing: -0.01em;
  }

  .vg-hud-wx-lines {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    min-width: 0;
    text-align: right;
  }

  .vg-hud-wx-cond {
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 10px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--vg-ink-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .vg-hud-wx-sun {
    display: flex;
    gap: 16px;
    justify-content: space-between;
  }

  .vg-hud-wx-kv {
    font-family: var(--vg-mono);
    font-size: 9px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
    white-space: nowrap;
  }

  .vg-hud-wx-kv b {
    color: var(--vg-ink-2);
    font-weight: 400;
  }

  .vg-hud-wx-sep {
    margin: 0 5px;
    opacity: 0.45;
  }

  .vg-hud-wx-flag {
    min-height: 13px;
  }

  .vg-hud-wx-polar {
    display: inline-block;
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 9px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    background: var(--vg-accent);
    color: #fff;
    padding: 2px 6px;
    line-height: 1.25;
  }

  /* ---------- 紧急行动电文（EAM）：头图与 HUD 之间的入口条 + 电文页 ---------- */
  .vg-eam-link {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 40px;
    margin-top: 12px;
    padding: 0 14px;
    background: var(--vg-panel);
    color: var(--vg-ink-2);
    transition: background 0.16s ease, color 0.16s ease;
  }

  /* 入口条和 HUD 是一组，挨近一点 */
  .vg-eam-link + .vg-hud {
    margin-top: 6px;
  }

  #theme-vigrid .vg-eam-link {
    font-family: 'Futura', var(--vg-display);
    font-weight: 500;
  }

  /* 电文页整页用 OCR-A（机读电文的字形），中文回落到 Noto Serif SC */
  #theme-vigrid .vg-eam,
  #theme-vigrid .vg-eam * {
    font-family: 'OCR-A', 'Noto Serif SC', serif;
  }

  .vg-eam-link-text {
    font-size: 13px;
    letter-spacing: 0.04em;
    line-height: 1.4;
  }

  .vg-eam-link-arrow {
    flex: none;
    width: 14px;
    height: 14px;
    margin-left: auto;
    color: var(--vg-muted);
    transition: transform 0.16s ease, color 0.16s ease;
  }

  .vg-eam-link:hover,
  .vg-eam-link:focus-visible {
    background: var(--vg-sunken);
    color: var(--vg-ink);
  }

  .vg-eam-link:hover .vg-eam-link-arrow,
  .vg-eam-link:focus-visible .vg-eam-link-arrow {
    color: var(--vg-hot);
    transform: translateX(3px);
  }

  /* 告警灯：慢速明灭，不闪烁 */
  .vg-eam-lamp {
    flex: none;
    display: inline-block;
    width: 6px;
    height: 6px;
    background: var(--vg-hot);
    animation: vg-eam-lamp 2.4s ease-in-out infinite;
  }

  @keyframes vg-eam-lamp {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.25; }
  }

  .vg-eam {
    --vg-eam-x: 16px;
    max-width: 640px;
    margin: 24px auto 0;
  }

  .vg-eam-title {
    margin: 0;
    font-weight: 700;
    font-size: 26px;
    line-height: 1.3;
  }

  /* 电文纸：抬头条、原文、译文是同一张纸，只用细线分段 */
  .vg-eam-sheet {
    margin-top: 18px;
    background: var(--vg-panel);
  }

  .vg-eam-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 2px 16px;
    padding: 12px var(--vg-eam-x);
    border-bottom: 1px solid var(--vg-line-hair);
    font-size: 12px;
    letter-spacing: 0.05em;
    line-height: 1.5;
  }

  .vg-eam-label {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    color: var(--vg-ink);
    text-transform: uppercase;
  }

  .vg-eam-time {
    color: var(--vg-muted);
  }

  @media (min-width: 720px) {
    .vg-eam {
      --vg-eam-x: 28px;
      margin-top: 40px;
    }
    .vg-eam-title {
      font-size: 34px;
    }
    .vg-eam-sheet {
      margin-top: 22px;
    }
  }

  /* 原文：报文行距收紧，字母组排得像一整块电传纸 */
  #theme-vigrid .vg-eam .vg-article {
    margin: 0;
    padding: 20px var(--vg-eam-x) 0;
    /* 报文每行约 27 个字符，窄屏按宽度缩字号，避免折行 */
    font-size: clamp(12px, 3.9vw, 15px);
    line-height: 1.6;
    letter-spacing: 0.03em;
  }

  /* 渲染器外层自带 overflow:hidden、上下留白和固定行高，会裁掉折叠条，这里归零 */
  #theme-vigrid .vg-eam .vg-article > div {
    overflow: visible;
  }

  #theme-vigrid .vg-eam .vg-article .notion {
    display: block;
    margin: 0;
    padding: 0;
    font-size: inherit;
    line-height: inherit;
  }

  /* notion.css 里这两项带 !important，只能同样压回去 */
  #theme-vigrid .vg-eam .vg-article .notion-text {
    margin: 0 0 20px !important;
    padding: 0 !important;
    line-height: inherit;
  }

  #theme-vigrid .vg-eam .vg-article .notion-blank {
    display: none;
  }

  /* 译文：折叠条左右撑满电文纸 */
  #theme-vigrid .vg-eam .notion-toggle {
    width: auto;
    margin: 0 calc(-1 * var(--vg-eam-x));
    padding: 0;
    border-top: 1px solid var(--vg-line-hair);
  }

  #theme-vigrid .vg-eam .notion-toggle > summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 50px;
    padding: 0 var(--vg-eam-x);
    font-size: 14px;
    letter-spacing: 0.06em;
    line-height: 1.4;
    color: var(--vg-ink);
    cursor: pointer;
    list-style: none;
    transition: background 0.16s ease;
  }

  .vg-eam .notion-toggle > summary::-webkit-details-marker {
    display: none;
  }

  /* 右侧加号，展开后变减号 */
  .vg-eam .notion-toggle > summary::after {
    content: '';
    flex: none;
    width: 11px;
    height: 11px;
    background:
      linear-gradient(var(--vg-hot), var(--vg-hot)) center / 11px 1.5px no-repeat,
      linear-gradient(var(--vg-hot), var(--vg-hot)) center / 1.5px 11px no-repeat;
  }

  .vg-eam .notion-toggle[open] > summary::after {
    background: linear-gradient(var(--vg-hot), var(--vg-hot)) center / 11px 1.5px no-repeat;
  }

  #theme-vigrid .vg-eam .notion-toggle > summary:hover,
  #theme-vigrid .vg-eam .notion-toggle > summary:focus-visible {
    background: var(--vg-sunken);
  }

  #theme-vigrid .vg-eam .notion-toggle > div {
    margin: 0;
    padding: 6px var(--vg-eam-x) 10px;
    font-size: 15px;
    line-height: 1.85;
    letter-spacing: 0;
    color: var(--vg-ink-2);
  }

  #theme-vigrid .vg-eam .vg-article .notion-toggle .notion-text {
    margin: 0 0 14px !important;
  }

  #theme-vigrid .vg-eam .notion-toggle b {
    color: var(--vg-ink);
  }

  /* 渲染器把每一条编号拆成单独的 ol；OCR-A 的数字宽，左边多留一点才不会被切掉 */
  #theme-vigrid .vg-eam .notion-toggle .notion-list {
    margin: 0 0 10px;
    padding-left: 2.1em;
  }

  #theme-vigrid .vg-eam .notion-toggle .notion-list li {
    margin: 0;
    padding: 0 0 0 0.2em;
  }

  /* 一段编号结束、下一个小标题之前，空得多一点 */
  #theme-vigrid .vg-eam .notion-toggle .notion-list + .notion-text {
    padding-top: 12px !important;
  }

  .vg-eam-sum {
    margin: 10px 0 0;
    font-family: var(--vg-body);
    font-size: 15px;
    line-height: 1.7;
    color: var(--vg-ink-2);
  }

  .vg-eam-back {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    margin-top: 30px;
    font-size: 13px;
    color: var(--vg-muted);
  }

  .vg-eam-back:hover {
    color: var(--vg-ink);
  }

  @media (prefers-reduced-motion: reduce) {
    .vg-eam-lamp {
      animation: none;
    }
  }

  /* ---------- 文章标签 ---------- */
  .vg-post-tags {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 12px;
    margin-top: 26px;
    padding-top: 14px;
  }

  .vg-post-tags-label {
    font-family: var(--vg-mono);
    font-size: 9.5px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
  }

  /* ---------- 阅读进度条 ---------- */
  .vg-progress {
    position: fixed;
    left: 0;
    right: 0;
    top: 52px;
    height: 2px;
    z-index: 45;
    background: transparent;
    pointer-events: none;
  }

  @media (min-width: 720px) {
    .vg-progress {
      top: 60px;
    }
  }

  .vg-progress span {
    display: block;
    height: 100%;
    background: var(--vg-accent);
    transition: width 0.08s linear;
  }

  /* ---------- 回到顶部 ---------- */
  .vg-top {
    position: fixed;
    right: 14px;
    bottom: 18px;
    z-index: 46;
    width: 42px;
    height: 42px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--vg-panel);
    border: 1px solid var(--vg-line-soft);
    color: var(--vg-ink);
    cursor: pointer;
    opacity: 0;
    transform: translateY(6px);
    pointer-events: none;
    transition: opacity 0.2s, transform 0.2s;
  }

  .vg-top svg {
    width: 15px;
    height: 15px;
  }

  .vg-top.is-show {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }

  .vg-top:hover {
    border-color: var(--vg-line);
  }

  /* ---------- 页脚 ---------- */
  .vg-foot {
    border-top: 1px solid var(--vg-line);
    margin-top: 44px;
    padding: 18px var(--vg-pad) 26px;
    max-width: var(--vg-max);
    margin-left: auto;
    margin-right: auto;
  }

  .vg-foot-inner {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 18px;
    align-items: center;
    justify-content: space-between;
  }

  .vg-foot-note {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
    text-transform: uppercase;
  }

  /* ---------- 搜索 ---------- */
  .vg-search {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin: 16px 0 4px;
  }

  .vg-search-input {
    flex: 1 1 220px;
    min-width: 0;
    height: 44px;
    padding: 0 2px;
    border: 0;
    border-bottom: 1px solid var(--vg-line-soft);
    background: transparent;
    color: var(--vg-ink);
    font-family: var(--vg-mono);
    font-size: 14px;
    letter-spacing: 0.04em;
    border-radius: 0;
    outline: none;
    -webkit-appearance: none;
    appearance: none;
  }


  /* 隐藏 WebKit 原生搜索清除按钮，避免出现蓝色图标 */
  .vg-search-input::-webkit-search-cancel-button,
  .vg-search-input::-webkit-search-decoration {
    -webkit-appearance: none;
    appearance: none;
    display: none;
  }

  .vg-search-input::placeholder {
    color: var(--vg-faint);
    font-size: 11px;
    letter-spacing: 0.05em;
  }

  .vg-search-input:focus {
    border-bottom-color: var(--vg-ink);
  }

  .vg-search-clear {
    height: 32px;
    padding: 0 8px;
    border: 0;
    background: transparent;
    color: var(--vg-muted);
    font-family: var(--vg-display);
    font-weight: 600;
    font-size: 10px;
    letter-spacing: 0.05em;
    cursor: pointer;
  }

  .vg-search-clear:hover {
    color: var(--vg-ink);
  }

  .vg-search-count {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
    white-space: nowrap;
  }

  /* ---------- 空状态 ---------- */
  .vg-empty {
    padding: 40px 16px;
    text-align: center;
    color: var(--vg-muted);
    font-family: var(--vg-mono);
    font-size: 12px;
    letter-spacing: 0.1em;
  }

  /* 这一页真的有内容要说的时候用这套。标签页十七篇都没打标签，
     所以它事实上只会停在这里：说清为什么空，再给三个出口。 */
  .vg-void {
    padding: 44px 0 20px;
    max-width: 52ch;
  }

  .vg-void-line {
    margin: 0;
    font-family: var(--vg-title);
    font-size: clamp(22px, 3vw, 30px);
    line-height: 1.3;
    color: var(--vg-ink);
  }

  .vg-void-note {
    margin: 10px 0 0;
    font-size: 16px;
    line-height: 1.7;
    color: var(--vg-muted);
  }

  .vg-void-acts {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }

  /* ---------- 分页 ---------- */
  .vg-pager {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 26px;
    flex-wrap: wrap;
  }

  .vg-pager a,
  .vg-pager span {
    min-width: 40px;
    height: 40px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: var(--vg-mono);
    font-size: 12px;
  }

  .vg-pager .is-current {
    background: var(--vg-ink);
    color: var(--vg-bg);
    border-color: var(--vg-ink);
  }

  /* ---------- 修复 Notion 内容自带样式 ---------- */
  .vg-article .notion-page {
    padding: 0 !important;
    max-width: 100% !important;
  }

  .vg-article .notion-title {
    display: none;
  }

  .vg-article .notion-page-icon-inline,
  .vg-article .notion-page-cover-wrapper {
    display: none !important;
  }

  .vg-article .notion-bookmark {
    border-radius: 0;
  }

  /* Notion 自带彩色底与圆角，与黑白硬边语言冲突，统一压平。
     注意：styles/notion.css 里有 html.dark .notion-callout { … !important }
     优先级为 (0,2,1)，因此这里必须用 #theme-vigrid 的 ID 选择器才压得住。 */
  #theme-vigrid .vg-article .notion-callout {
    background: var(--vg-panel) !important;
    border-radius: 0 !important;
    color: var(--vg-ink) !important;
  }

  #theme-vigrid .vg-article .notion-callout .notion-callout-text,
  #theme-vigrid .vg-article .notion-callout .notion-text,
  #theme-vigrid .vg-article .notion-callout .notion-semantic-string {
    color: var(--vg-ink) !important;
  }

  #theme-vigrid .vg-article .notion-quote {
    background: transparent !important;
    border-radius: 0 !important;
    color: var(--vg-ink-2) !important;
  }

  #theme-vigrid .vg-article .notion-table-of-contents {
    background: var(--vg-panel) !important;
    border-radius: 0 !important;
    padding: 12px 14px !important;
  }

  #theme-vigrid .vg-article .notion-table-of-contents a {
    color: var(--vg-ink-2) !important;
  }

  /* 本主题自带自动生成的目录（.vg-toc），
     隐藏 Notion 正文里的目录块，避免同一页出现两份目录。 */
  #theme-vigrid .vg-article .notion-table-of-contents {
    display: none !important;
  }

  .vg-article .notion-quote,
  .vg-article .notion-equation,
  .vg-article .notion-page-icon,
  .vg-article .notion-code,
  .vg-article .notion-collection,
  .vg-article .notion-collection-card,
  .vg-article .notion-bookmark,
  .vg-article .notion-callout,
  .vg-article .notion-table-of-contents,
  .vg-article .notion-asset-wrapper {
    border-radius: 0 !important;
  }

  .vg-article .notion-code,
  .vg-article pre {
    border-radius: 0;
  }

  /* ---------- 首页：单栏居中 ---------- */
  .vg-home {
    width: 100%;
    max-width: 860px;
    margin: 0 auto;
  }

  /* ---------- 欢迎语 ---------- */
  .vg-welcome {
    margin: 22px 0 20px;
    text-align: center;
  }

  .vg-welcome-text {
    /* 欢迎语用常规字重的 Futura：Mac / iPhone 自带 Futura，系统里它的
       「常规」字面就是 Futura Medium（500）；没有 Futura 的设备用同字重的
       Jost 兜底。 */
    font-family: 'Futura', var(--vg-title);
    font-weight: 500;
    font-size: clamp(26px, 5.4vw, 54px);
    line-height: 1.18;
    letter-spacing: 0.01em;
    color: var(--vg-ink);
    margin: 0;
    text-transform: uppercase;
    text-wrap: balance;
  }


  @media (min-width: 720px) {
    /* 尺寸已经由 clamp 一处管到底，这里不再覆盖 —— 之前留着一个
       固定 27px，把桌面端的标题压成了小字 */
    .vg-welcome {
      margin-top: 26px;
    }
  }



  /* ---------- 上一篇 / 下一篇 ---------- */
  .vg-postnav {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    margin-top: 40px;
  }

  @media (min-width: 720px) {
    .vg-postnav {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }
  }

  .vg-postnav-item {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 9px;
    min-height: 92px;
    padding: 18px 20px;
    background: var(--vg-sunken);
  }

  @media (min-width: 720px) {
    .vg-postnav-item {
      min-height: 110px;
      padding: 22px 24px;
    }
  }

  .vg-postnav-item--next {
    align-items: flex-end;
    text-align: right;
  }

  .vg-postnav-item--empty {
    background: transparent;
  }

  a.vg-postnav-item:hover {
    background: #212127;
  }

  .vg-postnav-label {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.05em;
    color: var(--vg-muted);
  }

  .vg-postnav-title {
    font-family: var(--vg-title);
    font-weight: 700;
    font-size: 17px;
    line-height: 1.42;
    color: var(--vg-ink);
  }

  @media (min-width: 720px) {
    .vg-postnav-title {
      font-size: 19px;
    }
  }

  /* ---------- 移动端：天气排在时钟之前 ---------- */
  @media (max-width: 719px) {
    .vg-hud-wx {
      order: -1;
    }
  }

  /* 正文内 Notion 自带边框（标注块紫框 / 引用卡浅灰框 / 分隔线）一并去掉 */
  #theme-vigrid .vg-article .notion-bookmark,
  #theme-vigrid .vg-article .notion-hr {
    border: 0 !important;
  }

  /* 标注块（callout）：当初为了去掉 Notion 的紫框，把背景和边框一并压平，
     结果底色 --vg-panel(15,15,18) 与页底 --vg-bg(8,8,10) 只差 7 个灰阶，
     又没有边框，读起来跟普通段落没有分别。
     这里恢复“左侧一道色条 + 下沉底”的标记感，颜色按 Notion 的
     *_background_co 语义映射，四色以内，不回到彩色贴纸。 */
  #theme-vigrid .vg-article .notion-callout {
    background: var(--vg-sunken) !important;
    border: 0 !important;
    border-radius: 0 !important;
    padding: 14px 16px 14px 14px !important;
  }
  /* 正文里 L1823 那条规则把 .notion-page-icon-inline 一律 display:none，
     callout 的图标恰好用的是同一个类，于是标注块的图标从不出现。
     这里只对 callout 内部放行，正文其它位置的内联图标保持隐藏。 */
  #theme-vigrid .vg-article .notion-callout .notion-page-icon-inline,
  #theme-vigrid .vg-article .notion-callout .notion-page-icon {
    display: flex !important;
    width: 18px !important;
    height: 18px !important;
    flex: 0 0 18px;
    align-self: flex-start;
    margin-top: 3px;
  }
  #theme-vigrid .vg-article .notion-callout .notion-page-icon-inline img,
  #theme-vigrid .vg-article .notion-callout img.notion-page-icon {
    width: 18px !important;
    height: 18px !important;
    object-fit: contain;
  }

  /* Notion divider 在 react-notion-x 里渲染成 <hr class="notion-hr">。
     上游这里写的是 border:0（见 L2021），线被彻底压掉，只剩上下 2em 空白；
     用 height + background 画 1px 细线。
     2026-12 作者反馈线两侧离标题和正文都太远：外层边距收到 0.7em，
     正文容器是 flex 列，相邻 margin 不折叠而是相加，所以同时压了
     标题的下边距（h1 0.55em / h2 0.55em），实测 h1 到线约 29px、
     线到正文约 11px、线到 h2 约 37px。 */
  #theme-vigrid .vg-article .notion-hr {
    margin: 0.7em 0;
    border: 0 !important;
    height: 1px;
    background: rgba(240, 240, 238, 0.24);
  }


  /* ================= 视觉强化 ================= */

  /* 1) 首图：胶片处理（高对比 + 颗粒 + 四角定位标） */
  .vg-hero--overlay .vg-hero-media img {
    filter: grayscale(1) contrast(1.18) brightness(0.92);
  }

  .vg-hero-media::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.07;
    mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  /* 2) 引文：放大成拉引（pull quote），不用水印字形 */
  #theme-vigrid .vg-article .notion-equation-block {
    margin: 2.6em 0;
    text-align: center;
  }

  #theme-vigrid .vg-article .notion-equation-block .katex,
  #theme-vigrid .vg-article .notion-equation-block .katex-html,
  #theme-vigrid .vg-article .notion-equation-block .katex .mord,
  #theme-vigrid .vg-article .notion-equation-block .katex .mtext {
    font-family: var(--vg-title) !important;
    font-size: 1.16em !important;
    line-height: 1.75 !important;
  }

  /* 3) 全页暗角：把视觉重心收进画面中央 */
  #theme-vigrid::after {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 20;
    pointer-events: none;
    background: radial-gradient(
      130% 90% at 50% 42%,
      rgba(0, 0, 0, 0) 42%,
      rgba(0, 0, 0, 0.42) 100%
    );
  }

  /* ---------- 态势地图 ---------- */
  .vg-map {
    margin-top: 24px;
  }

  .vg-map-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 14px;
  }

  .vg-map-title {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 15px;
    letter-spacing: 0.05em;
    color: var(--vg-ink);
  }

  .vg-map-sub {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
  }


  .vg-map-tally {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin: -4px 0 14px;
    font-family: var(--vg-mono);
    font-size: 9.5px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
  }

  .vg-map-tally-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .vg-map-tally-item b {
    color: var(--vg-ink-2);
    font-weight: 400;
  }

  .vg-map-tally-item i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    border: 1.5px solid var(--vg-faint);
    display: block;
  }

  .vg-map-tally-item.is-alert i {
    border-color: var(--vg-hot);
  }

  .vg-map-tally-item.is-contested i {
    border-color: var(--vg-danger);
  }

  .vg-map-tally-sep {
    width: 1px;
    height: 10px;
    background: var(--vg-line-hair);
  }

  .vg-map-body {
    display: grid;
    grid-template-columns: 1fr;
    align-items: start;
    gap: 16px;
  }

  .vg-map-canvas {
    position: relative;
    background: var(--vg-sunken);
    overflow: hidden;
  }

  .vg-map-canvas img {
    display: block;
    width: 100%;
    height: auto;
    filter: none;
  }

  .vg-map-layer {
    position: absolute;
    inset: 0;
  }

  /* 测绘十字线：跟随指针的经纬细线 + 坐标读数 */
  .vg-map-cross {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 4;
  }

  .vg-map-cross i {
    position: absolute;
    display: block;
    background: rgba(255, 255, 255, 0.22);
  }

  .vg-map-cross .is-v {
    top: 0;
    bottom: 0;
    width: 1px;
  }

  .vg-map-cross .is-h {
    left: 0;
    right: 0;
    height: 1px;
  }

  .vg-map-cross-tag {
    position: absolute;
    display: block;
    padding: 3px 6px;
    background: var(--vg-bg);
    border: 1px solid var(--vg-line-soft);
    color: var(--vg-ink);
    font-family: var(--vg-mono);
    font-size: 10px;
    font-style: normal;
    letter-spacing: 0.04em;
    line-height: 1.2;
    white-space: nowrap;
  }

  /* ---- 沙盘台面 ---- */
  #theme-vigrid .vg-map-canvas {
    border-bottom: 8px solid #14151a;
    box-shadow:
      0 30px 64px -24px rgba(0, 0, 0, 0.85),
      0 0 0 1px rgba(255, 255, 255, 0.05) inset;
  }

  /* 台面网格：每 10% 一条极细的分度线，像沙盘上的坐标格 */
  #theme-vigrid .vg-map-canvas::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background-image:
      repeating-linear-gradient(
        to right,
        rgba(255, 255, 255, 0.07) 0 1px,
        transparent 1px 10%
      ),
      repeating-linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.07) 0 1px,
        transparent 1px 10%
      );
  }

  #theme-vigrid .vg-map-layer {
    z-index: 3;
  }

  /* ---- 时间线刻尺 ---- */
  #theme-vigrid .vg-tl-axis::before {
    content: '';
    position: absolute;
    left: -4px;
    width: 9px;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      to bottom,
      var(--vg-line-hair) 0 1px,
      transparent 1px 26px
    );
  }

  #theme-vigrid .vg-tl-list {
    position: relative;
  }

  /* 两端端点：起点空心，终点（现在）发光 */
  #theme-vigrid .vg-tl-row:first-child .vg-tl-axis::after,
  #theme-vigrid .vg-tl-row:last-child .vg-tl-axis::after {
    content: '';
    position: absolute;
    left: 50%;
    width: 1px;
    height: 14px;
    background: var(--vg-line-soft);
  }

  #theme-vigrid .vg-tl-row:first-child .vg-tl-axis::after {
    top: -14px;
  }

  #theme-vigrid .vg-tl-row:last-child .vg-tl-axis::after {
    bottom: -14px;
    background: var(--vg-accent);
  }

  #theme-vigrid .vg-tl-row:last-child .vg-tl-axis i {
    background: var(--vg-accent);
    box-shadow:
      0 0 0 1px var(--vg-accent);
  }

  /* 地区热点 */
  .vg-map-hot {
    position: absolute;
    transform: translate(-50%, -50%);
    width: 18px;
    height: 18px;
    font-size: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border-radius: 0;
    border: 1.5px solid var(--vg-ink);
    background: rgba(250, 249, 245, 0.9);
    color: #101010;
    font-family: var(--vg-mono);
    line-height: 1;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: transform 0.14s ease, background 0.14s ease, color 0.14s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  }

  .vg-map-hot.is-alert {
    border-color: var(--vg-hot);
  }

  .vg-map-hot.is-contested {
    border-color: var(--vg-danger);
  }

  .vg-map-hot:hover {
    transform: translate(-50%, -50%) scale(1.18);
  }

  .vg-map-hot.is-active {
    background: var(--vg-ink);
    color: var(--vg-bg);
    border-color: var(--vg-ink);
    transform: translate(-50%, -50%) scale(1.24);
  }

  /* 聚落标记 */
  .vg-map-city {
    position: absolute;
    width: 5px;
    height: 5px;
    margin: -2.5px 0 0 -2.5px;
    background: #101010;
    transform: rotate(45deg);
    opacity: 0.55;
    pointer-events: none;
  }

  /* 面板 */
  .vg-map-panel {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .vg-map-idle {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 18px 16px;
    background: var(--vg-panel);
  }

  .vg-map-idle-title {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 0.06em;
    color: var(--vg-muted);
  }

  .vg-map-idle-sub {
    font-family: var(--vg-body);
    font-size: 12.5px;
    line-height: 1.7;
    color: var(--vg-faint);
  }

  .vg-map-dossier {
    padding: 16px;
    background: var(--vg-panel);
  }

  .vg-map-dossier-head {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }

  .vg-map-dossier-id {
    font-family: var(--vg-mono);
    font-size: 20px;
    line-height: 1;
    color: var(--vg-ink);
    padding-top: 1px;
  }

  .vg-map-dossier-names {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
    min-width: 0;
  }

  /* 三层地名：中文为正名（最大），瑞典语是地图上的标注，
     芬兰语是当地人的叫法（没有就不出现）。 */
  .vg-map-dossier-cn {
    font-family: var(--vg-title);
    font-size: 19px;
    line-height: 1.25;
    color: var(--vg-ink);
  }

  .vg-map-dossier-sv,
  .vg-map-dossier-fi {
    display: flex;
    align-items: baseline;
    gap: 7px;
    font-family: var(--vg-ui);
    min-width: 0;
  }

  .vg-map-dossier-sv {
    font-size: 12px;
    letter-spacing: 0.06em;
    color: var(--vg-ink);
    opacity: 0.72;
  }

  .vg-map-dossier-fi {
    font-size: 11px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
  }

  .vg-name-tag {
    font-style: normal;
    font-size: 8.5px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
    border: 1px solid var(--vg-line);
    padding: 0 3px;
    flex: none;
  }

  .vg-map-dossier-fi .vg-name-tag {
    opacity: 0.7;
  }

  .vg-map-close {
    border: 0;
    background: transparent;
    color: var(--vg-faint);
    font-size: 18px;
    line-height: 1;
    padding: 0 2px;
    cursor: pointer;
  }

  .vg-map-close:hover {
    color: var(--vg-ink);
  }

  .vg-map-rows {
    margin-top: 14px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .vg-map-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .vg-map-key {
    font-family: var(--vg-mono);
    font-size: 9.5px;
    letter-spacing: 0.04em;
    color: var(--vg-faint);
    white-space: nowrap;
  }

  .vg-map-val {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--vg-ink-2);
    text-align: right;
  }

  .vg-map-status {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--vg-muted);
  }

  .vg-map-status.is-alert {
    color: var(--vg-hot);
  }

  .vg-map-status.is-contested {
    color: var(--vg-danger);
  }

  .vg-map-threat {
    display: inline-flex;
    gap: 3px;
  }

  .vg-map-threat span {
    width: 12px;
    height: 4px;
    background: var(--vg-line-hair);
    display: block;
  }

  .vg-map-threat span.on {
    background: var(--vg-ink);
  }

  .vg-map-sites {
    margin-top: 14px;
  }

  .vg-map-sites ul {
    list-style: none;
    margin: 6px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .vg-map-sites li {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.04em;
    color: var(--vg-ink-2);
    padding-left: 10px;
    position: relative;
  }

  .vg-map-sites li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.55em;
    width: 4px;
    height: 1px;
    background: var(--vg-faint);
  }

  .vg-map-text {
    margin: 14px 0 0;
    font-family: var(--vg-body);
    font-size: 13px;
    line-height: 1.85;
    color: var(--vg-ink-2);
  }

  .vg-map-text--empty {
    color: var(--vg-faint);
  }

  /* 地区索引 */
  .vg-map-index {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
    gap: 4px;
  }

  .vg-map-index-item {
    display: flex;
    align-items: baseline;
    gap: 5px;
    padding: 7px 8px;
    border: 0;
    background: var(--vg-sunken);
    color: var(--vg-muted);
    font-family: var(--vg-mono);
    font-size: 9.5px;
    letter-spacing: 0.04em;
    cursor: pointer;
    text-align: left;
    overflow: hidden;
  }

  .vg-map-index-item b {
    color: var(--vg-ink-2);
    font-weight: 400;
    flex: none;
  }

  .vg-map-index-item span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .vg-map-index-item:hover,
  .vg-map-index-item.is-active {
    background: var(--vg-ink);
    color: var(--vg-bg);
  }

  .vg-map-index-item.is-active b,
  .vg-map-index-item:hover b {
    color: var(--vg-bg);
  }

  /* 图例 */
  .vg-map-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 14px;
    font-family: var(--vg-mono);
    font-size: 9.5px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
  }

  .vg-map-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .vg-map-legend .dot {
    width: 7px;
    height: 7px;
    border: 1.5px solid var(--vg-faint);
    border-radius: 50%;
    display: block;
  }

  .vg-map-legend .dot.is-alert {
    border-color: var(--vg-hot);
  }

  .vg-map-legend .dot.is-contested {
    border-color: var(--vg-danger);
  }

  .vg-map-legend .dot.is-city {
    border: 0;
    background: var(--vg-faint);
    transform: rotate(45deg);
    width: 6px;
    height: 6px;
  }

  @media (min-width: 1024px) {
    .vg-map-body {
      grid-template-columns: 1fr 320px;
      gap: 20px;
    }
    .vg-map-hot {
      width: 30px;
      height: 30px;
      font-size: 11px;
    }
  }


  /* 分区计划：五类区域配色 */
  #theme-vigrid {
    --vg-zone-a: var(--vg-danger);
    --vg-zone-b: var(--vg-hot);
    --vg-zone-c: var(--vg-accent);
    --vg-zone-d: var(--vg-ok);
    --vg-zone-e: var(--vg-ink);
    --vg-zone-none: var(--vg-faint);
  }

  .vg-map-hot.is-zone-a { border-color: var(--vg-zone-a); }
  .vg-map-hot.is-zone-b { border-color: var(--vg-zone-b); }
  .vg-map-hot.is-zone-c { border-color: var(--vg-zone-c); }
  .vg-map-hot.is-zone-d { border-color: var(--vg-zone-d); }
  .vg-map-hot.is-zone-e { border-color: var(--vg-zone-e); }
  .vg-map-hot.is-zone-none { border-color: var(--vg-zone-none); }

  .vg-map-tally-item.is-a i { border-color: var(--vg-zone-a); }
  .vg-map-tally-item.is-b i { border-color: var(--vg-zone-b); }
  .vg-map-tally-item.is-c i { border-color: var(--vg-zone-c); }
  .vg-map-tally-item.is-d i { border-color: var(--vg-zone-d); }
  .vg-map-tally-item.is-e i { border-color: var(--vg-zone-e); }

  .vg-map-legend .dot.is-a { border-color: var(--vg-zone-a); }
  .vg-map-legend .dot.is-b { border-color: var(--vg-zone-b); }
  .vg-map-legend .dot.is-c { border-color: var(--vg-zone-c); }
  .vg-map-legend .dot.is-d { border-color: var(--vg-zone-d); }
  .vg-map-legend .dot.is-e { border-color: var(--vg-zone-e); }

  /* 索引条：左侧色标 */
  .vg-map-index-item.is-zone-a { box-shadow: inset 2px 0 0 var(--vg-zone-a); }
  .vg-map-index-item.is-zone-b { box-shadow: inset 2px 0 0 var(--vg-zone-b); }
  .vg-map-index-item.is-zone-c { box-shadow: inset 2px 0 0 var(--vg-zone-c); }
  .vg-map-index-item.is-zone-d { box-shadow: inset 2px 0 0 var(--vg-zone-d); }
  .vg-map-index-item.is-zone-e { box-shadow: inset 2px 0 0 var(--vg-zone-e); }
  .vg-map-index-item.is-zone-none { box-shadow: inset 2px 0 0 var(--vg-zone-none); }
  .vg-map-index-item:hover,
  .vg-map-index-item.is-active { box-shadow: none; }

  /* 分区徽标 */
  .vg-zone-badge {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    padding: 1px 6px;
    border: 1px solid currentColor;
    white-space: nowrap;
  }

  .vg-zone-badge.is-a { color: var(--vg-zone-a); }
  .vg-zone-badge.is-b { color: var(--vg-zone-b); }
  .vg-zone-badge.is-c { color: var(--vg-zone-c); }
  .vg-zone-badge.is-d { color: var(--vg-zone-d); }
  .vg-zone-badge.is-e { color: var(--vg-zone-e); }
  .vg-zone-badge.is-none { color: var(--vg-zone-none); }

  .vg-map-zone-note {
    margin: 12px 0 0;
    font-family: var(--vg-body);
    font-size: 12px;
    line-height: 1.75;
    color: var(--vg-muted);
    padding-left: 10px;
    border-left: 2px solid var(--vg-line-soft);
  }

  /* 分区计划说明 */
  .vg-map-glossary,
  .vg-map-oob {
    margin-top: 40px;
  }

  .vg-map-sec-title {
    display: block;
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.05em;
    color: var(--vg-ink);
    margin-bottom: 12px;
  }

  .vg-map-sec-intro {
    margin: 0 0 20px;
    max-width: 780px;
    font-family: var(--vg-body);
    font-size: 13.5px;
    line-height: 1.9;
    color: var(--vg-muted);
  }

  .vg-map-zone-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .vg-zone-card {
    padding: 16px;
    background: var(--vg-panel);
    border-left: 2px solid var(--vg-zone-none);
  }

  .vg-zone-card.is-a { border-left-color: var(--vg-zone-a); }
  .vg-zone-card.is-b { border-left-color: var(--vg-zone-b); }
  .vg-zone-card.is-c { border-left-color: var(--vg-zone-c); }
  .vg-zone-card.is-d { border-left-color: var(--vg-zone-d); }
  .vg-zone-card.is-e { border-left-color: var(--vg-zone-e); }

  .vg-zone-card header {
    display: flex;
    align-items: baseline;
    gap: 10px;
    flex-wrap: wrap;
  }

  .vg-zone-code {
    font-family: var(--vg-mono);
    font-size: 20px;
    line-height: 1;
    color: var(--vg-ink);
  }

  .vg-zone-name {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 12.5px;
    letter-spacing: 0.1em;
    color: var(--vg-ink);
  }

  .vg-zone-en {
    font-family: var(--vg-mono);
    font-size: 9.5px;
    letter-spacing: 0.04em;
    color: var(--vg-faint);
  }

  .vg-zone-brief {
    margin: 10px 0 0;
    font-family: var(--vg-body);
    font-size: 13px;
    line-height: 1.8;
    color: var(--vg-ink-2);
  }

  .vg-zone-detail {
    margin: 8px 0 0;
    font-family: var(--vg-body);
    font-size: 12.5px;
    line-height: 1.85;
    color: var(--vg-muted);
  }

  /* VMFO 编制 */
  .vg-oob-list {
    display: flex;
    flex-direction: column;
    gap: 1px;
    background: var(--vg-line-hair);
  }

  .vg-oob-row {
    display: flex;
    gap: 14px;
    padding: 13px 14px;
    background: var(--vg-panel);
  }

  .vg-oob-code {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    color: var(--vg-faint);
    width: 44px;
    flex: none;
    padding-top: 2px;
  }

  .vg-oob-body {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .vg-oob-name {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 0.08em;
    color: var(--vg-ink);
  }

  .vg-oob-name em {
    font-style: normal;
    font-weight: 600;
    font-size: 9.5px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
    margin-left: 8px;
  }

  .vg-oob-loc {
    font-family: var(--vg-mono);
    font-size: 9.5px;
    letter-spacing: 0.06em;
    color: var(--vg-muted);
  }

  .vg-oob-note {
    font-family: var(--vg-body);
    font-size: 12.5px;
    line-height: 1.75;
    color: var(--vg-muted);
  }

  .vg-oob-cap,
  .vg-oob-roe {
    margin-top: 22px;
    padding: 16px;
    background: var(--vg-panel);
  }

  .vg-oob-cap-body {
    margin-top: 8px;
  }

  .vg-oob-cap-lacks {
    margin: 0;
    font-family: var(--vg-body);
    font-size: 13px;
    line-height: 1.8;
    color: var(--vg-ink-2);
  }

  .vg-oob-cap-has {
    margin: 8px 0 0;
    font-family: var(--vg-body);
    font-size: 13px;
    line-height: 1.85;
    color: var(--vg-muted);
  }

  .vg-oob-roe-list {
    list-style: none;
    margin: 10px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .vg-oob-roe-list li {
    font-family: var(--vg-body);
    font-size: 13px;
    line-height: 1.8;
    color: var(--vg-ink-2);
    padding-left: 12px;
    position: relative;
  }

  .vg-oob-roe-list li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.62em;
    width: 5px;
    height: 1px;
    background: var(--vg-faint);
  }

  .vg-oob-coda {
    margin: 14px 0 0;
    font-family: var(--vg-heading, var(--vg-title));
    font-size: 14px;
    line-height: 1.7;
    color: var(--vg-ink);
  }

  @media (min-width: 1024px) {
    .vg-map-zone-list {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  /* ══════════════════════════════════════════════════════
     CODEX — 世界观实体索引
     ══════════════════════════════════════════════════════ */

  .vg-codex-head {
    margin-bottom: 22px;
  }
  .vg-codex-title {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: clamp(34px, 5vw, 54px);
    line-height: 0.95;
    letter-spacing: -0.02em;
    margin: 0 0 10px;
  }
  .vg-codex-sub {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
    margin: 0;
  }

  /* 工具条 */
  .vg-codex-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
    padding: 12px 0;
    border-top: 1px solid var(--vg-line);
    border-bottom: 1px solid var(--vg-line);
    margin-bottom: 26px;
  }
  .vg-codex-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .vg-codex-tab {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
    background: transparent;
    border: 0;
    padding: 6px 9px;
    cursor: pointer;
    transition: color 0.18s ease, background 0.18s ease;
  }
  .vg-codex-tab:hover {
    color: var(--vg-ink);
  }
  .vg-codex-tab.is-on {
    color: var(--vg-bg);
    background: var(--vg-ink);
  }
  .vg-codex-search input {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    color: var(--vg-ink);
    background: transparent;
    border: 0;
    border-bottom: 1px solid var(--vg-line);
    padding: 6px 2px;
    width: 132px;
    outline: none;
  }
  .vg-codex-search input::placeholder {
    color: var(--vg-faint);
  }
  .vg-codex-search input::-webkit-search-cancel-button {
    -webkit-appearance: none;
    display: none;
  }

  /* 主体两栏 */
  .vg-codex-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 26px;
    align-items: start;
  }
  @media (min-width: 1024px) {
    .vg-codex-grid {
      grid-template-columns: 300px 1fr;
      gap: 44px;
    }
  }

  /* 列表 */
  .vg-codex-group {
    margin-bottom: 26px;
  }
  .vg-codex-group-head {
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-family: var(--vg-mono);
    font-size: 10px;
    font-weight: 400;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
    margin: 0 0 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--vg-line);
  }
  .vg-codex-group-head em {
    font-style: normal;
    opacity: 0.6;
  }
  .vg-codex-group-head b {
    margin-left: auto;
    font-weight: 400;
    color: var(--vg-dim);
  }
  .vg-codex-item {
    display: flex;
    align-items: baseline;
    gap: 10px;
    width: 100%;
    text-align: left;
    background: transparent;
    border: 0;
    border-left: 2px solid transparent;
    padding: 9px 10px 9px 10px;
    cursor: pointer;
    transition: border-color 0.18s ease, background 0.18s ease;
  }
  .vg-codex-item:hover {
    background: var(--vg-sunken);
  }
  .vg-codex-item.is-active {
    border-left-color: var(--vg-accent);
    background: var(--vg-sunken);
  }
  .vg-codex-item-code {
    font-family: var(--vg-mono);
    font-size: 9px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
    flex: 0 0 auto;
    min-width: 42px;
  }
  .vg-codex-item.is-active .vg-codex-item-code {
    color: var(--vg-accent);
  }
  .vg-codex-item-names {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .vg-codex-item-cn {
    font-family: var(--vg-body);
    font-size: 15px;
    line-height: 1.3;
    color: var(--vg-ink);
  }
  .vg-codex-item-en {
    font-family: var(--vg-mono);
    font-size: 9px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .vg-codex-empty {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
    padding: 28px 0;
  }

  /* 档案 */
  .vg-codex-dossier {
    border: 1px solid var(--vg-line);
    background: var(--vg-panel);
    padding: 22px 20px 26px;
  }
  @media (min-width: 720px) {
    .vg-codex-dossier {
      padding: 30px 32px 34px;
    }
  }
  .vg-codex-dossier-top {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
    margin-bottom: 16px;
  }
  .vg-codex-dossier-code {
    color: var(--vg-accent);
  }
  .vg-codex-dossier-type {
    margin-left: auto;
  }
  .vg-codex-back {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.05em;
    color: var(--vg-ink);
    background: transparent;
    border: 0;
    padding: 0;
    cursor: pointer;
  }
  .vg-codex-dossier-title {
    font-family: var(--vg-title);
    font-weight: 700;
    font-size: clamp(26px, 3.6vw, 38px);
    line-height: 1.15;
    letter-spacing: 0.01em;
    margin: 0 0 6px;
  }
  .vg-codex-dossier-en {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    color: var(--vg-dim);
    margin: 0 0 22px;
  }
  .vg-codex-dossier-en em {
    font-style: normal;
    color: var(--vg-faint);
  }

  /* 属性表 */
  .vg-codex-rows {
    border-top: 1px solid var(--vg-line);
    margin-bottom: 24px;
  }
  .vg-codex-row {
    display: flex;
    align-items: baseline;
    gap: 14px;
    padding: 9px 0;
    border-bottom: 1px solid var(--vg-line);
  }
  .vg-codex-key {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
    flex: 0 0 auto;
    min-width: 108px;
  }
  .vg-codex-val,
  .vg-codex-status {
    font-family: var(--vg-mono);
    font-size: 11.5px;
    letter-spacing: 0.08em;
    color: var(--vg-ink);
    margin-left: auto;
    text-align: right;
  }
  .vg-codex-status.is-hot {
    color: var(--vg-danger, #e2564a);
  }
  .vg-codex-status.is-live {
    color: var(--vg-ok, #8fbf7f);
  }
  .vg-codex-status.is-dim {
    color: var(--vg-dim);
  }
  .vg-codex-threat {
    margin-left: auto;
    display: inline-flex;
    gap: 3px;
  }
  .vg-codex-threat span {
    width: 14px;
    height: 4px;
    background: var(--vg-line);
  }
  .vg-codex-threat span.on {
    background: var(--vg-ink);
  }
  .vg-codex-threat.is-none {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
  }

  /* 正文 */
  .vg-codex-body p {
    font-family: var(--vg-body);
    font-size: 15.5px;
    line-height: 1.95;
    color: var(--vg-ink);
    margin: 0 0 1.1em;
    text-align: justify;
  }
  .vg-codex-body p:last-child {
    margin-bottom: 0;
  }

  /* 交叉引用 */
  .vg-codex-related {
    margin-top: 26px;
    padding-top: 18px;
    border-top: 1px solid var(--vg-line);
  }
  .vg-codex-related-label {
    display: block;
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
    margin-bottom: 10px;
  }
  .vg-codex-related-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .vg-codex-chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: var(--vg-body);
    font-size: 13.5px;
    color: var(--vg-ink);
    background: var(--vg-sunken);
    border: 1px solid var(--vg-line);
    padding: 6px 10px;
    cursor: pointer;
    transition: border-color 0.18s ease, color 0.18s ease;
  }
  .vg-codex-chip:hover {
    border-color: var(--vg-accent);
    color: var(--vg-accent);
  }
  .vg-codex-chip-code {
    font-family: var(--vg-mono);
    font-size: 9px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
  }

  .vg-codex-source {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 24px;
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--vg-dim);
    text-decoration: none;
    border-bottom: 1px solid var(--vg-line);
    padding-bottom: 3px;
    transition: color 0.18s ease, border-color 0.18s ease;
  }
  .vg-codex-source:hover {
    color: var(--vg-accent);
    border-color: var(--vg-accent);
  }

  /* 移动端：列表 / 详情二选一 */
  @media (max-width: 1023px) {
    .vg-codex:not(.has-pick) .vg-codex-detail {
      display: none;
    }
    .vg-codex.has-pick .vg-codex-list {
      display: none;
    }
  }


  /* ---------- TIMELINE ---------- */
  #theme-vigrid .vg-tl {
    padding-bottom: 40px;
  }
  #theme-vigrid .vg-tl-head {
    margin-bottom: 26px;
  }
  #theme-vigrid .vg-tl-kicker {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--vg-dim);
    margin: 0 0 10px;
  }
  #theme-vigrid .vg-tl-title {
    font-family: var(--vg-display);
    font-weight: 700;
    font-size: clamp(36px, 6vw, 64px);
    line-height: 0.98;
    letter-spacing: -0.01em;
    margin: 0 0 12px;
  }
  #theme-vigrid .vg-tl-sub {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
    margin: 0;
  }
  #theme-vigrid .vg-tl-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 12px 0;
    border-top: 1px solid var(--vg-line);
    border-bottom: 1px solid var(--vg-line);
    margin-bottom: 34px;
  }
  #theme-vigrid .vg-tl-tab {
    background: none;
    border: 0;
    cursor: pointer;
    color: var(--vg-dim);
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.05em;
    padding: 6px 10px;
    transition: color 0.18s ease, background 0.18s ease;
  }
  #theme-vigrid .vg-tl-tab em {
    font-style: normal;
    font-size: 10px;
    opacity: 0.55;
    margin-left: 6px;
  }
  #theme-vigrid .vg-tl-tab:hover {
    color: var(--vg-ink);
  }
  #theme-vigrid .vg-tl-tab.is-on {
    background: var(--vg-ink);
    color: var(--vg-bg);
  }
  #theme-vigrid .vg-tl-tab.is-on em {
    opacity: 0.6;
  }

  #theme-vigrid .vg-tl-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  #theme-vigrid .vg-tl-row {
    display: grid;
    grid-template-columns: 150px 1px minmax(0, 1fr);
    gap: 0 26px;
    padding-bottom: 2px;
  }
  #theme-vigrid .vg-tl-date {
    text-align: right;
    padding: 14px 0 34px;
  }
  #theme-vigrid .vg-tl-date b {
    display: block;
    font-family: var(--vg-mono);
    font-size: 15px;
    letter-spacing: 0.04em;
    color: var(--vg-ink);
    font-weight: 400;
  }
  #theme-vigrid .vg-tl-date span {
    display: block;
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
    margin-top: 5px;
  }
  #theme-vigrid .vg-tl-axis {
    position: relative;
    background: var(--vg-line);
  }
  #theme-vigrid .vg-tl-axis i {
    position: absolute;
    top: 20px;
    left: 50%;
    width: 7px;
    height: 7px;
    margin-left: -3.5px;
    border-radius: 50%;
    background: var(--vg-bg);
    box-shadow: 0 0 0 1px var(--vg-line-soft);
  }
  #theme-vigrid .vg-tl-row.is-rise .vg-tl-axis i {
    background: var(--vg-hot);
    box-shadow: 0 0 0 1px var(--vg-hot);
  }
  #theme-vigrid .vg-tl-row.is-war .vg-tl-axis i {
    background: var(--vg-danger);
    box-shadow: 0 0 0 1px var(--vg-danger);
  }
  #theme-vigrid .vg-tl-row.is-post .vg-tl-axis i {
    background: var(--vg-accent);
    box-shadow: 0 0 0 1px var(--vg-accent);
  }
  #theme-vigrid .vg-tl-body {
    padding: 10px 0 34px;
  }
  #theme-vigrid .vg-tl-et {
    font-family: var(--vg-display);
    font-size: 19px;
    font-weight: 600;
    line-height: 1.4;
    margin: 0 0 10px;
  }
  #theme-vigrid .vg-tl-et em {
    display: block;
    font-family: var(--vg-mono);
    font-style: normal;
    font-size: 10px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
    margin-top: 6px;
    font-weight: 400;
  }
  #theme-vigrid .vg-tl-txt {
    font-family: var(--vg-body);
    font-size: 15px;
    line-height: 1.85;
    color: var(--vg-dim-2);
    margin: 0 0 12px;
    max-width: 62ch;
  }
  #theme-vigrid .vg-tl-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  #theme-vigrid .vg-tl-chip {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--vg-dim);
    border: 1px solid var(--vg-line-soft);
    padding: 4px 8px;
    transition: color 0.16s ease, border-color 0.16s ease;
  }
  #theme-vigrid .vg-tl-chip:hover {
    color: var(--vg-ink);
    border-color: var(--vg-ink);
  }
  #theme-vigrid .vg-tl-src {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
    margin-left: 4px;
    border-bottom: 1px solid transparent;
    transition: color 0.16s ease, border-color 0.16s ease;
  }
  #theme-vigrid .vg-tl-src:hover {
    color: var(--vg-ink);
    border-bottom-color: var(--vg-ink);
  }
  #theme-vigrid .vg-tl-note {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.04em;
    color: var(--vg-faint);
    border-top: 1px solid var(--vg-line);
    padding-top: 16px;
    margin: 0;
  }

  @media (max-width: 719px) {
    #theme-vigrid .vg-tl-row {
      grid-template-columns: 1px minmax(0, 1fr);
      gap: 0 18px;
    }
    #theme-vigrid .vg-tl-date {
      grid-column: 2;
      text-align: left;
      padding: 16px 0 4px;
    }
    #theme-vigrid .vg-tl-date b {
      display: inline;
      font-size: 13px;
      margin-left: 6px;
    }
    #theme-vigrid .vg-tl-date span {
      display: inline;
      margin-left: 10px;
    }
    #theme-vigrid .vg-tl-axis {
      grid-row: 1 / span 2;
      grid-column: 1;
    }
    #theme-vigrid .vg-tl-body {
      grid-column: 2;
      padding: 4px 0 30px;
    }
    #theme-vigrid .vg-tl-et {
      font-size: 17px;
    }
    #theme-vigrid .vg-tl-src {
      margin-left: 0;
    }
  }

  /* ---------- RELATED DOSSIERS ---------- */
  #theme-vigrid .vg-rel {
    margin: 56px 0 0;
    padding-top: 18px;
    border-top: 1px solid var(--vg-line);
  }
  #theme-vigrid .vg-rel-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 14px;
  }
  #theme-vigrid .vg-rel-kicker {
    font-family: var(--vg-mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--vg-dim);
  }
  #theme-vigrid .vg-rel-count {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
  }
  #theme-vigrid .vg-rel-list {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--vg-line);
  }
  #theme-vigrid .vg-rel-item + .vg-rel-item {
    border-top: 1px solid var(--vg-line);
  }
  #theme-vigrid .vg-rel-link {
    display: grid;
    grid-template-columns: 74px minmax(0, 1fr) auto 18px;
    align-items: center;
    gap: 14px;
    padding: 14px 2px;
    transition: background 0.16s ease, padding-left 0.16s ease;
  }
  #theme-vigrid .vg-rel-link:hover {
    background: var(--vg-panel);
    padding-left: 10px;
  }
  #theme-vigrid .vg-rel-code {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
  }
  #theme-vigrid .vg-rel-body {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  #theme-vigrid .vg-rel-cn {
    font-family: var(--vg-title);
    font-size: 16px;
    color: var(--vg-ink);
    line-height: 1.3;
  }
  #theme-vigrid .vg-rel-en {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--vg-faint);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  #theme-vigrid .vg-rel-status {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.05em;
    color: var(--vg-dim);
    white-space: nowrap;
  }
  #theme-vigrid .vg-rel-status.is-hot {
    color: var(--vg-danger);
  }
  #theme-vigrid .vg-rel-arrow {
    font-family: var(--vg-mono);
    font-size: 12px;
    color: var(--vg-faint);
    text-align: right;
    transition: transform 0.16s ease, color 0.16s ease;
  }
  #theme-vigrid .vg-rel-link:hover .vg-rel-arrow {
    transform: translateX(3px);
    color: var(--vg-ink);
  }

  @media (max-width: 719px) {
    #theme-vigrid .vg-rel-link {
      grid-template-columns: 62px minmax(0, 1fr) auto;
      gap: 10px;
      padding: 12px 0;
    }
    #theme-vigrid .vg-rel-arrow {
      display: none;
    }
    #theme-vigrid .vg-rel-cn {
      font-size: 15px;
    }
  }

  /* ---------- MOTION ---------- */
  @keyframes vg-rise {
    from {
      opacity: 0;
      transform: translate3d(0, 12px, 0);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes vg-fade {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  @keyframes vg-sweep {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  #theme-vigrid .vg-welcome,
  #theme-vigrid .vg-hero,
  #theme-vigrid .vg-hud,
  #theme-vigrid .vg-feed,
  #theme-vigrid .vg-post-head,
  #theme-vigrid .vg-article,
  #theme-vigrid .vg-codex,
  #theme-vigrid .vg-map,
  #theme-vigrid .vg-tl {
    animation: vg-rise 0.42s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  }
  #theme-vigrid .vg-hud {
    animation-delay: 0.06s;
  }
  #theme-vigrid .vg-feed,
  #theme-vigrid .vg-article {
    animation-delay: 0.12s;
  }
  #theme-vigrid .vg-rel,
  #theme-vigrid .vg-postnav {
    animation: vg-fade 0.5s ease both;
    animation-delay: 0.16s;
  }

  /* 版块标题的下划线从左掠过 */
  #theme-vigrid .vg-sec-head::after {
    transform-origin: left center;
    animation: vg-sweep 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) both;
  }

  @media (prefers-reduced-motion: reduce) {
    #theme-vigrid .vg-welcome,
    #theme-vigrid .vg-hero,
    #theme-vigrid .vg-hud,
    #theme-vigrid .vg-feed,
    #theme-vigrid .vg-post-head,
    #theme-vigrid .vg-article,
    #theme-vigrid .vg-codex,
    #theme-vigrid .vg-map,
    #theme-vigrid .vg-tl,
    #theme-vigrid .vg-rel,
    #theme-vigrid .vg-postnav,
    #theme-vigrid .vg-sec-head::after {
      animation: none !important;
    }
  }

  /* ---------- CONTENT TYPES ---------- */
  #theme-vigrid .vg-type-tag {
    font-family: var(--vg-mono);
    font-size: 10px;
    letter-spacing: 0.07em;
    color: var(--vg-faint);
    border-left: 1px solid var(--vg-line-soft);
    padding-left: 10px;
    margin-left: 10px;
  }

  /* 长文：更宽的视距、更大的行距 */
  #theme-vigrid .vg-type-motive .vg-article {
    font-size: 17.5px;
  }
  #theme-vigrid .vg-type-motive .vg-article .notion-text {
    line-height: 1.98;
  }
  #theme-vigrid .vg-type-motive .vg-post-title {
    font-size: clamp(34px, 6.4vw, 66px);
  }

  /* 档案：正文收窄；标题不再带左侧标尺，竖线在 2026-12 按作者要求整体去掉 */
  #theme-vigrid .vg-type-interludium .vg-article {
    font-size: 16px;
  }
  #theme-vigrid .vg-type-interludium .vg-post-title {
    font-family: var(--vg-title);
  }

  /* 登记处：条文式的规章页。正文排版略紧；
     callout 不再做「左侧编号条文」的特殊化，与正文保持同一种样式。 */
  #theme-vigrid .vg-type-compose .vg-article {
    font-size: 16px;
    line-height: 1.85;
  }

  /* 开发日志：行号气质、紧凑 */
  #theme-vigrid .vg-type-dev .vg-article {
    font-family: var(--vg-mono);
    font-size: 13.5px;
    line-height: 1.8;
  }
  #theme-vigrid .vg-type-dev .vg-post-title {
    font-family: var(--vg-display);
    font-size: clamp(28px, 4.6vw, 46px);
  }

  /* 警告：红色标尺与加粗引言 */
  #theme-vigrid .vg-type-caution .vg-post-head {
    border-top: 2px solid var(--vg-danger);
    padding-top: 22px;
  }
  #theme-vigrid .vg-type-caution .vg-type-tag {
    color: var(--vg-danger);
    border-left-color: var(--vg-danger);
  }
  #theme-vigrid .vg-type-caution .vg-post-title {
    font-size: clamp(32px, 5.6vw, 58px);
  }

  @media (max-width: 719px) {
    #theme-vigrid .vg-type-motive .vg-article {
      font-size: 16.5px;
    }
    #theme-vigrid .vg-type-caution .vg-post-head {
      padding-left: 14px;
    }
  }

  /* ---------- 标题层级 ----------
     一级：纯靠字号和字重压住；二级：中等加粗；三级：小字弱化。
     不再使用章节序号、左侧竖线和 h1 下划线。
     2026-12 作者反馈：原 h1/h2 字号差只有 3px，两层都带 3px 左竖线，
     深色底上根本分不出层级；编号小字又占掉一行，标题显得更弱。
     现在 h1 上限 32px、h2 落在 21px 一带，h3 收成 14px 弱色，
     层级只由字号、字重、明度拉开，不加任何装饰线；
     h1 与 h2 之间 11px 的字号落差承担全部分区职责。 */
  #theme-vigrid .vg-article .notion-h1 {
    font-family: var(--vg-title);
    font-weight: 700;
    font-size: clamp(24px, 2.6vw, 32px);
    line-height: 1.32;
    letter-spacing: 0.01em;
    margin-top: 1.9em;
    margin-bottom: 0.55em;
    scroll-margin-top: 84px;
  }
  #theme-vigrid .vg-article .notion-h2 {
    font-family: var(--vg-title);
    font-weight: 600;
    font-size: clamp(17px, 1.8vw, 21px);
    line-height: 1.42;
    color: var(--vg-ink);
    margin-top: 1.25em;
    margin-bottom: 0.55em;
  }
  #theme-vigrid .vg-article .notion-h3 {
    font-family: var(--vg-sans);
    font-weight: 600;
    font-size: 14px;
    letter-spacing: 0.06em;
    color: var(--vg-muted);
    margin-top: 1.9em;
    margin-bottom: 0.7em;
  }
  @media (max-width: 719px) {
    #theme-vigrid .vg-article .notion-h1 {
      font-size: 22px;
      margin-top: 1.9em;
    }
  }

  /* ==========================================================
     CODEX —— 书末索引式排版（取代原侧栏 + 面板的应用式布局）
     规则：一行一条、多栏、无外框、只有规则线。
     ========================================================== */
  #theme-vigrid .vg-codex {
    width: 100%;
  }

  #theme-vigrid .vg-codex-head {
    margin-bottom: 34px;
  }

  #theme-vigrid .vg-codex-title {
    font-family: var(--vg-display);
    font-size: clamp(44px, 7vw, 92px);
    font-weight: 600;
    line-height: 0.92;
    letter-spacing: -0.03em;
    margin: 0;
    color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-sub {
    font-family: var(--vg-ui);
    font-size: 12px;
    letter-spacing: 0.04em;
    color: var(--vg-muted);
    margin: 14px 0 0;
  }

  /* 筛选：一排下划线单词，不是按钮块 */
  #theme-vigrid .vg-codex-filter {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--vg-line-soft);
  }

  #theme-vigrid .vg-codex-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 22px;
  }

  #theme-vigrid .vg-codex-tab {
    appearance: none;
    background: none;
    border: 0;
    padding: 4px 0;
    font-family: var(--vg-ui);
    font-size: 13px;
    letter-spacing: 0.02em;
    color: var(--vg-muted);
    cursor: pointer;
    border-bottom: 1px solid transparent;
    transition: color 0.15s ease, border-color 0.15s ease;
  }

  #theme-vigrid .vg-codex-tab em {
    font-style: normal;
    font-size: 10px;
    color: var(--vg-faint);
    margin-left: 5px;
    vertical-align: super;
  }

  #theme-vigrid .vg-codex-tab:hover {
    color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-tab.is-on {
    color: var(--vg-ink);
    border-bottom-color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-tab.is-on em {
    color: var(--vg-ink-2);
  }

  #theme-vigrid .vg-codex-search input {
    appearance: none;
    background: none;
    border: 0;
    border-bottom: 1px solid var(--vg-line-hair);
    padding: 4px 2px;
    width: 148px;
    font-family: var(--vg-ui);
    font-size: 13px;
    letter-spacing: 0.02em;
    color: var(--vg-ink);
    outline: none;
  }

  #theme-vigrid .vg-codex-search input::placeholder {
    color: var(--vg-faint);
  }

  #theme-vigrid .vg-codex-search input:focus {
    border-bottom-color: var(--vg-ink);
  }

  /* 索引：三栏书末索引 */
  #theme-vigrid .vg-codex-index {
    column-count: 3;
    column-gap: 56px;
    margin-top: 40px;
    margin-bottom: 12px;
  }

  #theme-vigrid .vg-codex-group {
    break-inside: avoid;
    margin-bottom: 34px;
  }

  #theme-vigrid .vg-codex-group-head {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin: 0 0 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--vg-line-soft);
    font-family: var(--vg-ui);
    font-weight: 500;
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-group-head em {
    font-style: normal;
    font-weight: 400;
    letter-spacing: 0.02em;
    color: var(--vg-muted);
    text-transform: none;
  }

  #theme-vigrid .vg-codex-group-head b {
    margin-left: auto;
    font-weight: 400;
    color: var(--vg-faint);
  }

  #theme-vigrid .vg-codex-lines {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  /* 一行一条：名字在左，出处指向右边（书末索引的做法） */
  #theme-vigrid .vg-codex-line {
    appearance: none;
    background: none;
    border: 0;
    width: 100%;
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 7px 0;
    text-align: left;
    cursor: pointer;
    color: inherit;
    border-left: 0 solid var(--vg-ink);
    padding-left: 0;
    transition: padding-left 0.15s ease, border-left-width 0.15s ease,
      color 0.15s ease;
  }

  #theme-vigrid .vg-codex-line:hover,
  #theme-vigrid .vg-codex-line.is-active {
    padding-left: 8px;
    border-left-width: 1px;
  }

  #theme-vigrid .vg-codex-line-main {
    min-width: 0;
    flex: 1 1 auto;
  }

  #theme-vigrid .vg-codex-line-num {
    font-style: normal;
    font-family: var(--vg-ui);
    font-size: 10px;
    letter-spacing: 0.04em;
    color: var(--vg-faint);
    margin-right: 7px;
    vertical-align: 0.1em;
  }

  #theme-vigrid .vg-codex-line-cn {
    display: block;
    font-family: var(--vg-body);
    font-size: 15px;
    line-height: 1.4;
    color: var(--vg-ink-2);
  }

  #theme-vigrid .vg-codex-line:hover .vg-codex-line-cn,
  #theme-vigrid .vg-codex-line.is-active .vg-codex-line-cn {
    color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-line-en {
    display: block;
    font-family: var(--vg-ui);
    font-size: 11px;
    letter-spacing: 0.02em;
    color: var(--vg-faint);
    margin-top: 1px;
  }

  #theme-vigrid .vg-codex-line-src {
    flex: 0 0 auto;
    font-family: var(--vg-ui);
    font-size: 10px;
    letter-spacing: 0.03em;
    color: var(--vg-faint);
    opacity: 0;
    transition: opacity 0.15s ease;
    white-space: nowrap;
  }

  /* ==========================================================
     沙盘台面：把地图从「一张图」做成「一块板」
     物理线索只做三样——板厚、四角螺孔、顶光。
     ========================================================== */
  #theme-vigrid .vg-map-canvas {
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-bottom-width: 12px;
    border-bottom-color: #101116;
    border-radius: 2px;
    box-shadow: 0 34px 70px -28px rgba(0, 0, 0, 0.9),
      0 2px 0 rgba(255, 255, 255, 0.05) inset,
      0 -30px 50px -34px rgba(255, 255, 255, 0.18) inset;
  }

  /* 四角螺孔 */
  #theme-vigrid .vg-map-canvas::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
    background-image: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.42) 0 1.1px,
      rgba(0, 0, 0, 0.65) 1.7px 2.6px,
      transparent 3.1px
    );
    background-repeat: no-repeat;
    background-size: 26px 26px;
    background-position: 6px 6px, calc(100% - 6px) 6px, 6px calc(100% - 6px),
      calc(100% - 6px) calc(100% - 6px);
  }

  /* 热点做成立在板上的钉子 */
  #theme-vigrid .vg-map-hot {
    box-shadow: 0 7px 16px -5px rgba(0, 0, 0, 0.8),
      0 1px 0 rgba(255, 255, 255, 0.32) inset;
    transition: transform 0.16s ease, box-shadow 0.16s ease;
  }

  #theme-vigrid .vg-map-hot:hover {
    transform: translate(-50%, -50%) translateY(-3px);
    box-shadow: 0 12px 22px -6px rgba(0, 0, 0, 0.85),
      0 1px 0 rgba(255, 255, 255, 0.4) inset;
  }

  /* 索引从侧栏移到板下的横向条带 */
  #theme-vigrid .vg-map-index {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
    margin-top: 12px;
    max-width: 100%;
  }

  #theme-vigrid .vg-map-index-item {
    flex: 0 0 auto;
    background: transparent;
    border-bottom: 1px solid transparent;
    box-shadow: none;
    padding: 5px 9px 6px;
    font-size: 10px;
    letter-spacing: 0.03em;
  }

  #theme-vigrid .vg-map-index-item.is-zone-a,
  #theme-vigrid .vg-map-index-item.is-zone-b,
  #theme-vigrid .vg-map-index-item.is-zone-c,
  #theme-vigrid .vg-map-index-item.is-zone-d,
  #theme-vigrid .vg-map-index-item.is-zone-e,
  #theme-vigrid .vg-map-index-item.is-zone-none {
    box-shadow: none;
  }

  #theme-vigrid .vg-map-index-item:hover,
  #theme-vigrid .vg-map-index-item.is-active {
    background: var(--vg-sunken);
    border-bottom-color: var(--vg-ink);
    /* 早期样式把选中态做成「反白」，这里把底改成深色后
       必须把字色一起改回来，否则近黑底上写近黑字 */
    color: var(--vg-ink);
  }
  #theme-vigrid .vg-map-index-item:hover b,
  #theme-vigrid .vg-map-index-item.is-active b {
    color: var(--vg-ink);
  }

  @media (max-width: 719px) {
    #theme-vigrid .vg-map-canvas {
      border-bottom-width: 8px;
    }
    #theme-vigrid .vg-map-canvas::before {
      background-size: 18px 18px;
      background-position: 3px 3px, calc(100% - 3px) 3px, 3px calc(100% - 3px),
        calc(100% - 3px) calc(100% - 3px);
    }
    #theme-vigrid .vg-map-index {
      gap: 1px;
    }
    #theme-vigrid .vg-map-index-item {
      padding: 4px 6px;
      font-size: 9.5px;
    }
    /* 手机上编号牌会盖住地图本身：缩小并去掉大面积留白 */
    #theme-vigrid .vg-map-hot {
      min-width: 20px;
      padding: 1px 4px;
      font-size: 9px;
      line-height: 1.4;
    }
    /* 顶部导航在 390 宽会溢出把 TIME 挤出去：收紧间距与字号 */
    #theme-vigrid .vg-head {
      gap: 12px;
      max-width: 100vw;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
    }
    #theme-vigrid .vg-head::-webkit-scrollbar {
      display: none;
    }
    #theme-vigrid .vg-head-link {
      font-size: 10px;
      letter-spacing: 0.03em;
    }
    #theme-vigrid .vg-head-action {
      margin-left: 2px;
    }
  }

  /* ==========================================================
     TIMELINE —— 年度分带
     每年第一行：右栏排一个大年份，整行加一道横线，
     读者靠横线跳读，而不是靠一条竖线往下找。
     ========================================================== */
  #theme-vigrid .vg-tl-row.is-year-start {
    border-top: 1px solid var(--vg-line);
  }

  #theme-vigrid .vg-tl-row.is-year-start:first-child {
    border-top: 0;
  }

  #theme-vigrid .vg-tl-year {
    display: block;
    font-family: var(--vg-display);
    font-size: 30px;
    line-height: 1;
    letter-spacing: -0.02em;
    color: var(--vg-ink);
    margin: 18px 0 10px;
  }

  #theme-vigrid .vg-tl-era {
    display: block;
    font-family: var(--vg-ui);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--vg-faint);
    margin-top: 5px;
  }

  /* 年末最后一行留白收束 */
  #theme-vigrid .vg-tl-row.is-year-start .vg-tl-date {
    padding-top: 0;
  }

  #theme-vigrid .vg-tl-row.is-year-start .vg-tl-axis i {
    top: 26px;
  }

  /* 轴上的年份刻度：每行一小格，年份起点加粗 */
  #theme-vigrid .vg-tl-axis::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: repeating-linear-gradient(
      to bottom,
      var(--vg-line-hair) 0 1px,
      transparent 1px 26px
    );
    opacity: 0.5;
  }

  #theme-vigrid .vg-tl-row.is-year-start .vg-tl-axis::before {
    background: repeating-linear-gradient(
      to bottom,
      var(--vg-line-soft) 0 1px,
      transparent 1px 26px
    );
    opacity: 1;
  }

  /* 终点：最后一个节点做成方块，表示「时间到此为止」 */
  #theme-vigrid .vg-tl-list > .vg-tl-row:last-child .vg-tl-axis i {
    border-radius: 0;
    width: 9px;
    height: 9px;
    margin-left: -4.5px;
  }

  @media (max-width: 719px) {
    #theme-vigrid .vg-tl-year {
      font-size: 22px;
      margin: 14px 0 6px;
    }
  }

  #theme-vigrid .vg-codex-line:hover .vg-codex-line-src,
  #theme-vigrid .vg-codex-line.is-active .vg-codex-line-src {
    opacity: 1;
  }

  #theme-vigrid .vg-codex-file-src {
    color: var(--vg-faint);
  }

  /* 档案：索引下方整幅展开 */
  #theme-vigrid .vg-codex-file {
    margin-top: 46px;
    padding-top: 30px;
    border-top: 1px solid var(--vg-line);
  }

  #theme-vigrid .vg-codex-hint {
    font-family: var(--vg-ui);
    font-size: 13px;
    color: var(--vg-faint);
    margin: 0;
  }

  #theme-vigrid .vg-codex-file-inner {
    max-width: 760px;
  }

  #theme-vigrid .vg-codex-file-top {
    display: flex;
    align-items: baseline;
    gap: 14px;
    font-family: var(--vg-ui);
    font-size: 11px;
    letter-spacing: 0.05em;
    color: var(--vg-faint);
  }

  #theme-vigrid .vg-codex-file-type {
    text-transform: uppercase;
  }

  #theme-vigrid .vg-codex-back {
    margin-left: auto;
    appearance: none;
    background: none;
    border: 0;
    padding: 0;
    font-family: var(--vg-ui);
    font-size: 11px;
    letter-spacing: 0.05em;
    color: var(--vg-muted);
    cursor: pointer;
  }

  #theme-vigrid .vg-codex-back:hover {
    color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-file-title {
    font-family: var(--vg-title);
    font-size: clamp(30px, 4.6vw, 50px);
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.01em;
    margin: 10px 0 6px;
    color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-file-en {
    font-family: var(--vg-ui);
    font-size: 13px;
    letter-spacing: 0.02em;
    color: var(--vg-muted);
    margin: 0 0 26px;
  }

  #theme-vigrid .vg-codex-file-en em {
    font-style: normal;
    color: var(--vg-faint);
  }

  /* 属性表：只有细线，没有底色 */
  #theme-vigrid .vg-codex-rows {
    border-top: 1px solid var(--vg-line-hair);
    margin-bottom: 30px;
  }

  #theme-vigrid .vg-codex-row {
    display: flex;
    align-items: baseline;
    gap: 16px;
    padding: 9px 0;
    border-bottom: 1px solid var(--vg-line-hair);
  }

  #theme-vigrid .vg-codex-key {
    flex: 0 0 118px;
    font-family: var(--vg-ui);
    font-size: 11px;
    letter-spacing: 0.04em;
    color: var(--vg-faint);
  }

  #theme-vigrid .vg-codex-val,
  #theme-vigrid .vg-codex-status {
    font-family: var(--vg-ui);
    font-size: 13px;
    color: var(--vg-ink-2);
    letter-spacing: 0.01em;
  }

  #theme-vigrid .vg-codex-status.is-hot {
    color: var(--vg-danger);
  }

  #theme-vigrid .vg-codex-status.is-dim {
    color: var(--vg-muted);
  }

  #theme-vigrid .vg-codex-status.is-live {
    color: var(--vg-ok);
  }

  #theme-vigrid .vg-codex-threat {
    display: inline-flex;
    gap: 3px;
    align-items: center;
  }

  #theme-vigrid .vg-codex-threat span {
    width: 14px;
    height: 2px;
    background: var(--vg-line-hair);
  }

  #theme-vigrid .vg-codex-threat span.on {
    background: var(--vg-ink-2);
  }

  #theme-vigrid .vg-codex-body p {
    font-family: var(--vg-body);
    font-size: 16px;
    line-height: 1.92;
    color: var(--vg-ink-2);
    margin: 0 0 1.15em;
  }

  #theme-vigrid .vg-codex-related {
    margin-top: 30px;
  }

  #theme-vigrid .vg-codex-related-label {
    display: block;
    font-family: var(--vg-ui);
    font-size: 11px;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--vg-faint);
    margin-bottom: 10px;
  }

  #theme-vigrid .vg-codex-related-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  #theme-vigrid .vg-codex-chip {
    appearance: none;
    background: none;
    border: 1px solid var(--vg-line-soft);
    padding: 5px 10px;
    font-family: var(--vg-ui);
    font-size: 12px;
    color: var(--vg-ink-2);
    cursor: pointer;
    transition: border-color 0.15s ease, color 0.15s ease;
  }

  #theme-vigrid .vg-codex-chip:hover {
    border-color: var(--vg-ink);
    color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-chip-code {
    color: var(--vg-faint);
    margin-right: 7px;
    font-size: 10px;
  }

  #theme-vigrid .vg-codex-source {
    display: inline-block;
    margin-top: 24px;
    font-family: var(--vg-ui);
    font-size: 12px;
    letter-spacing: 0.03em;
    color: var(--vg-muted);
    text-decoration: none;
    border-bottom: 1px solid var(--vg-line-hair);
    padding-bottom: 2px;
  }

  #theme-vigrid .vg-codex-source:hover {
    color: var(--vg-ink);
    border-bottom-color: var(--vg-ink);
  }

  #theme-vigrid .vg-codex-empty {
    font-family: var(--vg-ui);
    font-size: 13px;
    color: var(--vg-faint);
  }

  @media (max-width: 1023px) {
    #theme-vigrid .vg-codex-index {
      column-count: 2;
      column-gap: 40px;
    }
  }

  @media (max-width: 719px) {
    #theme-vigrid .vg-codex-index {
      column-count: 1;
      margin-top: 26px;
    }
    #theme-vigrid .vg-codex-file {
      margin-top: 30px;
      padding-top: 22px;
    }
    #theme-vigrid .vg-codex-key {
      flex: 0 0 92px;
    }
    #theme-vigrid .vg-codex-filter {
      gap: 12px;
    }
  }

  /* ============================================================
     可访问性 —— 键盘焦点与减少动效
     捕获式样式，只在 :focus-visible 时出现，不干扰鼠标点击
     ============================================================ */

  #theme-vigrid a:focus-visible,
  #theme-vigrid button:focus-visible,
  #theme-vigrid input:focus-visible,
  #theme-vigrid [tabindex]:focus-visible {
    outline: 2px solid var(--vg-accent);
    outline-offset: 3px;
    border-radius: 1px;
  }

  /* 索引行是全宽的，焦点框贴着文字而不是整行，读起来更清楚 */
  #theme-vigrid .vg-codex-line:focus-visible,
  #theme-vigrid .vg-codex-tab:focus-visible {
    outline: 1px solid var(--vg-accent);
    outline-offset: 2px;
  }

  #theme-vigrid .vg-codex-chip:focus-visible,
  #theme-vigrid .vg-map-hot:focus-visible,
  #theme-vigrid .vg-map-index-item:focus-visible {
    outline: 1px solid var(--vg-accent);
    outline-offset: 3px;
  }

  /* 跳转链接：Tab 第一下就能跳过导航 */
  #theme-vigrid .vg-skip {
    position: absolute;
    left: -9999px;
    top: 0;
    z-index: 200;
    padding: 10px 16px;
    background: var(--vg-ink);
    color: var(--vg-bg);
    font-family: var(--vg-ui);
    font-size: 12px;
    letter-spacing: .06em;
  }
  #theme-vigrid .vg-skip:focus {
    left: 12px;
    top: 12px;
  }

  @media (prefers-reduced-motion: reduce) {
    #theme-vigrid *,
    #theme-vigrid *::before,
    #theme-vigrid *::after {
      animation-duration: .001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: .001ms !important;
      scroll-behavior: auto !important;
    }
    #theme-vigrid .vg-map-hot:hover {
      transform: none;
    }
  }

  /* ---------------- 时代分带 ----------------
     年表的两级结构：时代（4 段）→ 年份（14 段）→ 条目（17 条）。
     时代带横贯整行，用 1px 标尺 + 大字标签，像档案的章扉页。 */
  #theme-vigrid .vg-tl-eraband {
    display: flex;
    align-items: baseline;
    gap: 14px;
    padding: 26px 0 10px;
    margin-top: 14px;
    border-top: 1px solid var(--vg-line);
    list-style: none;
  }
  #theme-vigrid .vg-tl-eraband-label {
    display: flex;
    align-items: baseline;
    gap: 10px;
    font-family: var(--vg-ui);
    font-size: 15px;
    font-weight: 600;
    letter-spacing: .14em;
    color: var(--vg-ink);
    text-transform: uppercase;
  }
  #theme-vigrid .vg-tl-eraband-label em {
    font-style: normal;
    font-size: 12px;
    font-weight: 400;
    letter-spacing: .04em;
    color: var(--vg-faint);
  }
  #theme-vigrid .vg-tl-eraband-range {
    margin-left: auto;
    font-family: var(--vg-ui);
    font-size: 11px;
    letter-spacing: .1em;
    color: var(--vg-faint);
  }
  #theme-vigrid .vg-tl-eraband.is-pre   .vg-tl-eraband-label { color: var(--vg-muted); }
  #theme-vigrid .vg-tl-eraband.is-rise  .vg-tl-eraband-label { color: var(--vg-hot); }
  #theme-vigrid .vg-tl-eraband.is-war   .vg-tl-eraband-label { color: var(--vg-danger); }
  #theme-vigrid .vg-tl-eraband.is-post  .vg-tl-eraband-label { color: var(--vg-ok); }
  #theme-vigrid .vg-tl-eraband.is-pre   { border-top-color: var(--vg-line-soft); }
  #theme-vigrid .vg-tl-eraband.is-war   { border-top: 2px solid var(--vg-danger); }
  #theme-vigrid .vg-tl-eraband + .vg-tl-row.is-year-start { border-top: 0; }

  @media (max-width: 719px) {
    #theme-vigrid .vg-tl-eraband {
      flex-wrap: wrap;
      gap: 6px;
      padding-top: 20px;
    }
    #theme-vigrid .vg-tl-eraband-label { font-size: 13px; }
    #theme-vigrid .vg-tl-eraband-range { margin-left: 0; }
  }

  /* ---------------- 正文专名交叉引用 ----------------
     只在整篇第一次出现时链一次。样式上必须极轻：
     读的时候几乎看不见，鼠标移上去才显出是链接。 */
  #theme-vigrid .vg-xref {
    color: inherit;
    text-decoration: none;
    border-bottom: 1px dotted rgba(240, 240, 238, 0.34);
    transition: color .16s ease, border-color .16s ease;
  }
  #theme-vigrid .vg-xref:hover,
  #theme-vigrid .vg-xref:focus-visible {
    color: var(--vg-accent);
    border-bottom-color: var(--vg-accent);
  }
/* ------------------------------------------------------------------ */
/* 页面过渡（View Transitions）                                        */
/* 旧页轻微上移淡出，新页从下方淡入；顶栏单独成层，保持不动。          */
/* ------------------------------------------------------------------ */
@keyframes vg-vt-out {
  to { opacity: 0; transform: translateX(-16px) scale(0.996); }
}
@keyframes vg-vt-in {
  from { opacity: 0; transform: translateX(18px) scale(0.996); }
}
#theme-vigrid .vg-head { view-transition-name: vg-head; }
::view-transition-old(vg-head),
::view-transition-new(vg-head) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-old(root) {
  animation: vg-vt-out 180ms cubic-bezier(.4, 0, 1, 1) both;
}
::view-transition-new(root) {
  animation: vg-vt-in 260ms cubic-bezier(0, 0, .2, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(root),
  ::view-transition-new(root),
  ::view-transition-old(vg-head),
  ::view-transition-new(vg-head) {
    animation: none !important;
  }
}
/* ------------------------------------------------------------------ */
/* 镜头：把指针当机位                                                    */
/* 配方来自 video-shotcraft 的 camera 类：                                */
/*  depth-layer-moves —— 三层视差，层间系数至少差两倍，可读的那层保持锐利 */
/*  crash-zoom-punch —— 动作 6 帧才叫「急」，超过 10 帧就只是「慢推」     */
/* 它的已知坑也照抄了：整屏 filter:blur() 每帧变化很贵，模糊别挂在铺满   */
/* 画面的容器上；这里干脆不用模糊，靠位移与缩放做纵深。                  */
/* ------------------------------------------------------------------ */
#theme-vigrid .vg-map-body {
  perspective: 1400px;
}

#theme-vigrid .vg-map-canvas {
  --cam-x: 0;
  --cam-y: 0;
  --glow-x: 50%;
  --glow-y: 50%;
  transform: none;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 远景：底图，走得最少 */
#theme-vigrid .vg-map-canvas picture {
  display: block;
  transform: none;
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 中景：沙盘分度网（canvas 的 ::after） */
#theme-vigrid .vg-map-canvas::after {
  transform: none;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 近景：编号钉，走得最多——钉子本来就该浮在图上面 */
#theme-vigrid .vg-map-layer {
  transform: none;
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 跟着指针走的一束光，只用来交代台面是凸的 */
#theme-vigrid .vg-map-glow { display: none; }
#theme-vigrid .vg-map-canvas:hover .vg-map-glow {
  opacity: 1;
}

#theme-vigrid .vg-map-hot:active {
  transform: translate(-50%, -50%) scale(0.9);
}

/* 触屏没有指针，整组镜头关掉 */
@media (hover: none), (max-width: 1023px) {
  #theme-vigrid .vg-map-canvas,
  #theme-vigrid .vg-map-layer,
  #theme-vigrid .vg-map-canvas picture {
    transform: none;
  }
  #theme-vigrid .vg-map-glow {
    display: none;
  }
}

/* 首图落位时推一口气：1.055 → 1。
   故意不写 fill-mode，动画结束后回到基础值，hover 的 1.03 放大照常生效。 */
@keyframes vg-hero-push {
  from { transform: scale(1.055); }
  to { transform: scale(1); }
}
#theme-vigrid .vg-hero--overlay .vg-hero-media img {
  animation: vg-hero-push 1.05s cubic-bezier(0.22, 1, 0.36, 1);
}
/* ------------------------------------------------------------------ */
  /* ---------- 触摸目标 ----------
     WCAG 2.2 Target Size（AA）要求指针目标至少 24×24 CSS px。
     三处视觉尺寸不变，只把命中区撑到 24 以上：
     地图钉 20→32（透明伪元素，不影响描边与选中态）；
     品牌链接 17→25、年表 SOURCE 16→24（各加 4px 上下内边距）。 */
  /* 三层叠印：底图在流里定尺寸，两个标图层绝对定位盖上去 */
  .vg-map-plate {
    display: block;
    width: 100%;
    height: auto;
  }
  .vg-map-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: auto;
    pointer-events: none;
    transform-origin: 50% 50%;
    transition: opacity 220ms ease;
  }

  /* 图层开关：贴在放大按钮下面，跟图例一样是纸上的东西 */
  .vg-map-layers {
    position: absolute;
    top: 46px;
    right: 10px;
    display: flex;
    gap: 4px;
    z-index: 6;
  }
  .vg-map-layer-btn {
    padding: 4px 7px;
    font-family: var(--vg-mono);
    font-size: 9px;
    letter-spacing: 0.14em;
    color: var(--vg-faint);
    background: rgba(12, 12, 14, 0.82);
    border: 1px solid var(--vg-line-soft);
    cursor: pointer;
    transition: color 160ms, border-color 160ms, background-color 160ms;
  }
  .vg-map-layer-btn.is-on {
    color: var(--vg-ink);
    border-color: var(--vg-ink);
    background: rgba(12, 12, 14, 0.94);
  }
  .vg-map-layer-btn:hover {
    color: var(--vg-ink);
  }

  .vg-map-hot::before {
    content: '';
    position: absolute;
    inset: -6px;
    border-radius: 50%;
  }

  .vg-brand {
    padding-block: 4px;
  }

  .vg-tl-src {
    padding-block: 4px;
  }
/* 放大：图廓注记在 860px 显示宽度下读不出来，得能看原图 */
.vg-map-zoom-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 6;
  padding: 5px 9px;
  font-family: var(--vg-mono);
  font-size: 9px;
  letter-spacing: 0.14em;
  color: var(--vg-ink);
  background: rgba(8, 8, 10, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.28);
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.vg-map-zoom-btn:hover {
  background: rgba(8, 8, 10, 0.92);
  border-color: var(--vg-ink);
}

.vg-map-zoom {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  background: rgba(4, 4, 6, 0.96);
}
.vg-map-zoom-stage {
  flex: 1;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
}
.vg-map-zoom-stage:active {
  cursor: grabbing;
}
.vg-map-zoom-stage img {
  max-width: none;
  width: min(92vw, 1800px);
  transform-origin: center center;
  user-select: none;
}
.vg-map-zoom-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 16px;
  font-family: var(--vg-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--vg-faint);
  border-top: 1px solid var(--vg-line);
}
.vg-map-zoom-bar button {
  padding: 5px 10px;
  font-family: inherit;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--vg-ink);
  background: none;
  border: 1px solid var(--vg-line);
  cursor: pointer;
}
.vg-map-zoom-bar button:hover {
  border-color: var(--vg-ink);
}
.vg-map-zoom-bar {
  color: var(--vg-muted);
  background: #0b0b0d;
}

/* 剖面：图纸上的一条线，落到网页就是一张测绘图 */
#theme-vigrid .vg-map-section {
  margin-top: 14px;
  border-top: 1px solid var(--vg-line);
  padding-top: 12px;
}
#theme-vigrid .vg-map-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
}
#theme-vigrid .vg-map-section-title {
  font-family: var(--vg-ui);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--vg-ink);
}
#theme-vigrid .vg-map-section-meta {
  font-family: var(--vg-ui);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--vg-faint);
  font-variant-numeric: tabular-nums;
}
#theme-vigrid .vg-map-section-svg { display: block; width: 100%; height: auto }
#theme-vigrid .vg-sec-grid { stroke: var(--vg-line-hair); stroke-width: 1 }
#theme-vigrid .vg-sec-tick { font-family: var(--vg-ui); font-size: 9px; fill: var(--vg-faint) }
#theme-vigrid .vg-sec-fill { fill: rgba(240, 240, 238, 0.07) }
#theme-vigrid .vg-sec-line { fill: none; stroke: var(--vg-ink); stroke-width: 1.6; stroke-linejoin: round }
#theme-vigrid .vg-sec-end {
  font-family: var(--vg-ui);
  font-size: 10px;
  letter-spacing: 0.12em;
  fill: var(--vg-muted);
}

/* 打印：一篇文章应该能打成一份纸质档案                                */
/* 现在直接打印会输出整版纯黑，既费墨又看不清。                        */
/* 这一块把屏幕上的界面皮全部脱掉，只留标题、元信息、正文。            */
/* ===== 404 —— 被涂黑的档案 ===== */
#theme-vigrid .vg-404-head {
  position: relative;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--vg-line);
}
#theme-vigrid .vg-404-kicker {
  font-family: var(--vg-ui);
  font-size: 11px;
  letter-spacing: .06em;
  color: var(--vg-faint);
}
#theme-vigrid .vg-404-title {
  margin: 6px 0 0;
  font-family: var(--vg-display);
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1;
  letter-spacing: -.03em;
  color: var(--vg-ink);
}
#theme-vigrid .vg-404-stamp {
  position: absolute;
  right: 0;
  top: 6px;
  transform: rotate(-7deg);
  border: 2px solid var(--vg-danger);
  padding: 5px 12px;
  color: var(--vg-danger);
  font-family: var(--vg-ui);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .18em;
  opacity: .82;
}
#theme-vigrid .vg-404-stamp::after {
  content: '';
  position: absolute;
  inset: 2px;
  border: 1px solid currentColor;
  pointer-events: none;
}
#theme-vigrid .vg-404-sheet {
  max-width: 640px;
  padding: 34px 0 0;
}
#theme-vigrid .vg-404-redact {
  display: flex;
  flex-direction: column;
  gap: 11px;
  margin-bottom: 34px;
}
#theme-vigrid .vg-404-redact span {
  display: block;
  height: 14px;
  /* 斜线网纹——读起来是「被涂掉」，不是「正在加载」 */
  background-image: repeating-linear-gradient(45deg, #35353c 0 2px, #26262b 2px 5px);
  border-top: 1px solid rgba(255, 255, 255, .05);
  border-bottom: 1px solid rgba(0, 0, 0, .5);
}
#theme-vigrid .vg-404-meta {
  margin: 0 0 22px;
  font-family: var(--vg-ui);
  font-size: 11px;
  letter-spacing: .06em;
}
#theme-vigrid .vg-404-meta > div {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 9px 0;
  border-bottom: 1px solid var(--vg-line-hair);
}
#theme-vigrid .vg-404-meta dt {
  flex: 0 0 78px;
  color: var(--vg-faint);
}
#theme-vigrid .vg-404-meta dd {
  margin: 0;
  color: var(--vg-ink);
}
#theme-vigrid .vg-404-meta dd code {
  font-family: var(--vg-ui);
  font-size: 12px;
  word-break: break-all;
}
#theme-vigrid .vg-404-meta dd.is-warn {
  color: var(--vg-danger);
  font-weight: 600;
  letter-spacing: .1em;
}
#theme-vigrid .vg-404-note {
  margin: 0 0 30px;
  font-family: var(--vg-body);
  font-size: 15px;
  line-height: 1.85;
  color: var(--vg-dim);
}
#theme-vigrid .vg-404-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
#theme-vigrid .vg-404-btn {
  display: inline-flex;
  align-items: center;
  padding: 9px 16px;
  border: 1px solid var(--vg-line);
  color: var(--vg-dim);
  font-family: var(--vg-ui);
  font-size: 12px;
  letter-spacing: .05em;
  text-decoration: none;
  transition: border-color .18s, color .18s, background-color .18s;
}
#theme-vigrid .vg-404-btn:hover,
#theme-vigrid .vg-404-btn:focus-visible {
  border-color: var(--vg-ink);
  color: var(--vg-ink);
}
#theme-vigrid .vg-404-btn.is-primary {
  border-color: var(--vg-ink);
  background: var(--vg-ink);
  color: var(--vg-bg);
}
#theme-vigrid .vg-404-btn.is-primary:hover,
#theme-vigrid .vg-404-btn.is-primary:focus-visible {
  background: transparent;
  color: var(--vg-ink);
}
@media (max-width: 560px) {
  #theme-vigrid .vg-404-stamp {
    position: static;
    display: inline-block;
    margin-top: 14px;
    transform: rotate(-4deg);
  }
}
/* ===== 首页 WORLD 入口条 ===== */
#theme-vigrid .vg-world-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 14px;
  border-top: 1px solid var(--vg-line);
}
#theme-vigrid .vg-world-item {
  position: relative;
  display: block;
  padding: 20px 22px 20px 0;
  border-right: 1px solid var(--vg-line-soft);
  text-decoration: none;
  transition: background-color .18s;
}
#theme-vigrid .vg-world-item:last-child {
  border-right: 0;
}
#theme-vigrid .vg-world-item:hover,
#theme-vigrid .vg-world-item:focus-visible {
  background: rgba(255, 255, 255, .025);
}
#theme-vigrid .vg-world-num {
  display: block;
  font-family: var(--vg-display);
  font-size: clamp(30px, 4.4vw, 44px);
  line-height: 1;
  letter-spacing: -.02em;
  color: var(--vg-ink);
  transition: color .18s;
}
#theme-vigrid .vg-world-unit {
  display: block;
  margin-top: 10px;
  font-family: var(--vg-ui);
  font-size: 10px;
  letter-spacing: .07em;
  color: var(--vg-faint);
}
#theme-vigrid .vg-world-cn {
  display: block;
  margin-top: 4px;
  font-family: var(--vg-body);
  font-size: 13px;
  color: var(--vg-dim);
  transition: color .18s;
}
#theme-vigrid .vg-world-item:hover .vg-world-num,
#theme-vigrid .vg-world-item:hover .vg-world-cn,
#theme-vigrid .vg-world-item:focus-visible .vg-world-num,
#theme-vigrid .vg-world-item:focus-visible .vg-world-cn {
  color: var(--vg-accent);
}
@media (max-width: 560px) {
  #theme-vigrid .vg-world-item {
    padding: 16px 10px 16px 0;
  }
  #theme-vigrid .vg-world-num {
    font-size: 26px;
  }
  #theme-vigrid .vg-world-cn {
    font-size: 12px;
  }
}
/* ===== 档案总目 /archive —— 账簿式 ===== */
#theme-vigrid .vg-ledger-sub {
  margin: 8px 0 26px;
  font-family: var(--vg-ui);
  font-size: 10px;
  letter-spacing: .07em;
  color: var(--vg-faint);
}
#theme-vigrid .vg-ledger-group + .vg-ledger-group {
  margin-top: 34px;
}
#theme-vigrid .vg-ledger-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vg-line);
}
#theme-vigrid .vg-ledger-key {
  font-family: var(--vg-display);
  font-size: 22px;
  letter-spacing: -.01em;
  color: var(--vg-ink);
}
#theme-vigrid .vg-ledger-count {
  font-family: var(--vg-ui);
  font-size: 10px;
  letter-spacing: .08em;
  color: var(--vg-faint);
}
#theme-vigrid .vg-ledger-rows {
  list-style: none;
  margin: 0;
  padding: 0;
}
#theme-vigrid .vg-ledger-row {
  display: grid;
  grid-template-columns: 96px 108px minmax(0, 1fr) 46px;
  align-items: baseline;
  gap: 14px;
  padding: 11px 0;
  border-bottom: 1px solid var(--vg-line-hair);
  text-decoration: none;
  transition: background-color .16s, padding-left .16s;
}
#theme-vigrid .vg-ledger-row:hover,
#theme-vigrid .vg-ledger-row:focus-visible {
  background: rgba(255, 255, 255, .022);
  padding-left: 6px;
}
#theme-vigrid .vg-ledger-date {
  font-family: var(--vg-ui);
  font-size: 11px;
  letter-spacing: .04em;
  color: var(--vg-faint);
}
#theme-vigrid .vg-ledger-cat {
  font-family: var(--vg-ui);
  font-size: 10px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--vg-faint);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#theme-vigrid .vg-ledger-title {
  font-family: var(--vg-title);
  font-size: 16px;
  line-height: 1.4;
  color: var(--vg-ink);
  transition: color .16s;
}
#theme-vigrid .vg-ledger-row:hover .vg-ledger-title,
#theme-vigrid .vg-ledger-row:focus-visible .vg-ledger-title {
  color: var(--vg-accent);
}
#theme-vigrid .vg-ledger-n {
  text-align: right;
  font-family: var(--vg-ui);
  font-size: 10px;
  letter-spacing: .06em;
  color: var(--vg-faint);
}
@media (max-width: 719px) {
  #theme-vigrid .vg-ledger-row {
    grid-template-columns: minmax(0, 1fr) 38px;
    grid-template-areas:
      'meta n'
      'title n';
    row-gap: 4px;
  }
  #theme-vigrid .vg-ledger-date {
    grid-area: meta;
    display: inline;
  }
  #theme-vigrid .vg-ledger-cat {
    display: none;
  }
  #theme-vigrid .vg-ledger-title {
    grid-area: title;
    font-size: 15px;
  }
  #theme-vigrid .vg-ledger-n {
    grid-area: n;
    align-self: start;
  }
}
/* ===== 栏目索引 /category —— 卷宗厚度 ===== */
#theme-vigrid .vg-catlist {
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
}
#theme-vigrid .vg-catrow {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) 40px 168px;
  align-items: center;
  gap: 16px;
  padding: 15px 0;
  border-bottom: 1px solid var(--vg-line-hair);
  text-decoration: none;
  transition: padding-left .16s, background-color .16s;
}
#theme-vigrid .vg-catrow:hover,
#theme-vigrid .vg-catrow:focus-visible {
  padding-left: 6px;
  background: rgba(255, 255, 255, .022);
}
#theme-vigrid .vg-catrow-idx {
  font-family: var(--vg-ui);
  font-size: 11px;
  letter-spacing: .06em;
  color: var(--vg-faint);
}
#theme-vigrid .vg-catrow-name {
  font-family: var(--vg-title);
  font-size: 19px;
  letter-spacing: .01em;
  color: var(--vg-ink);
  transition: color .16s;
}
#theme-vigrid .vg-catrow:hover .vg-catrow-name,
#theme-vigrid .vg-catrow:focus-visible .vg-catrow-name {
  color: var(--vg-accent);
}
#theme-vigrid .vg-catrow-n {
  text-align: right;
  font-family: var(--vg-ui);
  font-size: 12px;
  letter-spacing: .04em;
  color: var(--vg-dim);
}
/* 厚度条：把「这个栏目有多少篇」变成可见的量 */
#theme-vigrid .vg-catrow-bar {
  display: block;
  height: 4px;
  background: var(--vg-line-soft);
}
#theme-vigrid .vg-catrow-bar i {
  display: block;
  height: 100%;
  background: var(--vg-ink);
  opacity: .8;
  transition: background-color .16s, opacity .16s;
}
#theme-vigrid .vg-catrow:hover .vg-catrow-bar i,
#theme-vigrid .vg-catrow:focus-visible .vg-catrow-bar i {
  background: var(--vg-accent);
}
@media (max-width: 719px) {
  #theme-vigrid .vg-catrow {
    grid-template-columns: 32px minmax(0, 1fr) 34px;
    gap: 10px;
  }
  #theme-vigrid .vg-catrow-bar {
    display: none;
  }
  #theme-vigrid .vg-catrow-name {
    font-size: 17px;
  }
}
/* ===== CODEX 档案页底部：这篇文章在哪几篇正文里被提到 ===== */
#theme-vigrid .vg-codex-appears {
  margin-top: 26px;
  padding-top: 18px;
  border-top: 1px solid var(--vg-line-hair);
}
#theme-vigrid .vg-codex-appears-list {
  list-style: none;
  margin: 10px 0 0;
  padding: 0;
}
#theme-vigrid .vg-codex-appears-list a {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr) 18px;
  align-items: baseline;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--vg-line-hair);
  text-decoration: none;
  transition: padding-left .16s;
}
#theme-vigrid .vg-codex-appears-list a:hover,
#theme-vigrid .vg-codex-appears-list a:focus-visible {
  padding-left: 6px;
}
#theme-vigrid .vg-codex-appears-cat {
  font-family: var(--vg-ui);
  font-size: 9.5px;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--vg-faint);
}
#theme-vigrid .vg-codex-appears-title {
  font-family: var(--vg-title);
  font-size: 15px;
  color: var(--vg-dim);
  transition: color .16s;
}
#theme-vigrid .vg-codex-appears-list a:hover .vg-codex-appears-title,
#theme-vigrid .vg-codex-appears-list a:focus-visible .vg-codex-appears-title {
  color: var(--vg-ink);
}
#theme-vigrid .vg-codex-appears-go {
  text-align: right;
  color: var(--vg-faint);
  font-size: 11px;
}
@media (max-width: 640px) {
  #theme-vigrid .vg-codex-appears-list a {
    grid-template-columns: minmax(0, 1fr) 16px;
    grid-template-areas:
      'cat go'
      'title go';
    row-gap: 3px;
  }
  #theme-vigrid .vg-codex-appears-cat {
    grid-area: cat;
  }
  #theme-vigrid .vg-codex-appears-title {
    grid-area: title;
  }
  #theme-vigrid .vg-codex-appears-go {
    grid-area: go;
    align-self: center;
  }
}
/* ------------------------------------------------------------------ */
@media print {
  @page {
    margin: 16mm 15mm 18mm;
  }

  html,
  body,
  #__next,
  #theme-vigrid,
  #theme-vigrid .vg-shell,
  #theme-vigrid .vg-main {
    background: #fff !important;
    color: #111 !important;
  }

  /* 界面件全部不打印 */
  #theme-vigrid .vg-head,
  #theme-vigrid .vg-foot,
  #theme-vigrid .vg-top,
  #theme-vigrid .vg-skip,
  #theme-vigrid .vg-progress,
  #theme-vigrid .vg-post-aside,
  #theme-vigrid .vg-post-tags,
  #theme-vigrid .vg-rel,
  #theme-vigrid .vg-postnav {
    display: none !important;
  }

  #theme-vigrid .vg-post-head,
  #theme-vigrid .vg-post-body,
  #theme-vigrid .vg-article {
    max-width: none !important;
    width: auto !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  #theme-vigrid .vg-post-title {
    color: #111 !important;
    font-size: 26pt !important;
    line-height: 1.15 !important;
  }

  #theme-vigrid .vg-post-sum,
  #theme-vigrid .vg-metabar,
  #theme-vigrid .vg-metabar-item,
  #theme-vigrid .vg-type-tag,
  #theme-vigrid .vg-kicker {
    color: #555 !important;
    font-size: 8pt !important;
    letter-spacing: 0.04em !important;
  }

  #theme-vigrid .vg-article {
    font-size: 10pt !important;
    line-height: 1.75 !important;
    color: #111 !important;
    counter-reset: none !important;
  }

  /* 正文内部大量节点自己带 color（--vg-ink 接近白），
     只改容器是没用的，必须逐层压黑，否则纸上几乎看不见。 */
  #theme-vigrid .vg-article *,
  #theme-vigrid .vg-post-sum,
  #theme-vigrid .vg-post-title {
    color: #111 !important;
  }

  /* 图注、摘要这类次要文字留一点灰，别全黑 */
  #theme-vigrid .vg-article .notion-caption,
  #theme-vigrid .vg-article .notion-bookmark-description,
  #theme-vigrid .vg-article figcaption {
    color: #666 !important;
  }

  /* 屏幕样式里正文各块是带 !important 的，通配选择器压不住，
     这里把常见块按同样结构再写一遍，靠「打印规则在最后」取胜。 */
  #theme-vigrid .vg-article .notion-text,
  #theme-vigrid .vg-article .notion-callout,
  #theme-vigrid .vg-article .notion-callout-text,
  #theme-vigrid .vg-post-head,
  #theme-vigrid .vg-post-head *,
  #theme-vigrid .vg-article .notion-callout .notion-callout-text,
  #theme-vigrid .vg-article .notion-callout .notion-text,
  #theme-vigrid .vg-article .notion-quote,
  #theme-vigrid .vg-article .notion-bookmark,
  #theme-vigrid .vg-article figure,
  #theme-vigrid .vg-article li,
  #theme-vigrid .vg-article td,
  #theme-vigrid .vg-article th,
  #theme-vigrid .vg-article h1,
  #theme-vigrid .vg-article h2,
  #theme-vigrid .vg-article h3,
  #theme-vigrid .vg-article strong,
  #theme-vigrid .vg-article em {
    color: #111 !important;
  }

  /* 屏幕上很多块是靠 opacity 变淡的（callout、元信息、入场动画），
     纸上必须全部归位，否则看着像没印清楚。 */
  #theme-vigrid .vg-post-head,
  #theme-vigrid .vg-post-head *,
  #theme-vigrid .vg-article,
  #theme-vigrid .vg-article * {
    opacity: 1 !important;
    animation: none !important;
    transition: none !important;
  }

  #theme-vigrid .vg-article .notion-h,
  #theme-vigrid .vg-article .notion-h1,
  #theme-vigrid .vg-article .notion-h2,
  #theme-vigrid .vg-article .notion-h3 {
    color: #111 !important;
    page-break-after: avoid;
    break-after: avoid;
  }

  /* 章节编号在纸上没有意义，反而干扰 */
  #theme-vigrid .vg-article .notion-h1::before {
    display: none !important;
  }

  #theme-vigrid .vg-article .notion-callout,
  #theme-vigrid .vg-article .notion-quote,
  #theme-vigrid .vg-article figure,
  #theme-vigrid .vg-article .notion-bookmark {
    background: none !important;
    border: 0 !important;
    border-left: 2px solid #ccc !important;
    padding-left: 12px !important;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  #theme-vigrid .vg-cover img,
  #theme-vigrid .vg-article img {
    max-width: 100% !important;
    filter: grayscale(1) !important;
    page-break-inside: avoid;
    break-inside: avoid;
  }

  /* 交叉引用在纸上是死链，压成普通文字加下划线 */
  #theme-vigrid .vg-xref {
    color: #111 !important;
    border-bottom: 0 !important;
    text-decoration: underline;
    text-decoration-color: #bbb;
  }

  /* 链接打印出目标地址，纸上才知道指向哪 */
  #theme-vigrid .vg-article a[href^='http']::after {
    content: ' (' attr(href) ')';
    font-size: 7.5pt;
    color: #777;
    word-break: break-all;
  }
}
`

const Style = () => {
  return (
    <style jsx global>{`

  /* 剖面游标：鼠标在下面的剖面上移动时，地图上同一位置亮一条竖线。
     两边共用 secT（0–1），所以看到的永远是同一处地形。 */
  #theme-vigrid .vg-map-canvas::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--vg-hot);
    left: var(--sec, -100%);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.12s linear;
    z-index: 6;
  }
  /* 剖面线是斜的，竖线指不准；改用沿线移动的圆点 */
  #theme-vigrid .vg-map-canvas[data-sec]:not([data-sec=''])::after {
    opacity: 0;
  }
  #theme-vigrid .vg-sec-pick {
    position: absolute;
    width: 14px;
    height: 14px;
    margin: -7px 0 0 -7px;
    border: 2px solid #f0f0ee;
    background: rgba(240, 240, 238, 0.16);
    transform: rotate(45deg);
    box-shadow: 0 0 0 2px rgba(8, 8, 10, 0.6);
    pointer-events: none;
    z-index: 7;
  }
  #theme-vigrid .vg-sec-dot {
    position: absolute;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border: 1.5px solid var(--vg-hot);
    border-radius: 50%;
    background: rgba(255, 106, 26, 0.18);
    box-shadow: 0 0 0 3px rgba(8, 8, 10, 0.55);
    pointer-events: none;
    z-index: 6;
    transition: left 0.05s linear, top 0.05s linear;
  }
      ${FONTS}
      ${TOKENS}
      ${BASE}
    `}</style>
  )
}

export { Style }
