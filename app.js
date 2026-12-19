const SOCIAL_PROFILE_URLS = {
  x: "https://x.com/yimingships",
  xiaohongshu: "https://www.xiaohongshu.com/user/profile/5d24508c000000001200c153",
  bilibili: "https://space.bilibili.com/5923694",
  jike: "https://web.okjike.com/u/04dd6e0e-dd28-45a6-a183-4bce510cd1e1",
  douyin: ""
};

const CONTACT_EMAIL = "x592029162@gmail.com";

const I18N = {
  zh: {
    title: "弈鸣 . Yiming",
    skipMain: "跳至正文",
    searchLabel: "检索",
    navTop: "序 · 概览",
    navNova: "Nova · 双时态引擎",
    navApps: "原生器物 · Apple",
    navOss: "开源索引 · 6 仓库",
    navSignal: "信号台 · 直达",
    kicker: "00 / INDIE MAKER · LOCAL-FIRST",
    statementPlain: "独立造物。构建",
    statementEm: "本地优先 AI",
    statementTail: " 与耐用原生器物。",
    ctaNova: "Nova 实时沙盒 ↗",
    ctaStage: "双时态推演 ↓",
    ctaApps: "原生器物",
    bento1Head: "CH-01 · FLAGSHIP KERNEL",
    bento1Title: "Nova v0.5.0 · 本地双时态 AI 记忆库",
    bento1Sub: "Rust 单文件 · 11.1 MiB RSS · 双阶段无损导入",
    metricWin: "Win 单文件",
    metricRss: "Linux RSS",
    metricRouter: "模型热切",
    bento2Title: "Apple 原生应用",
    bento2Sub: "砚 · 衡 · CleanOnce · TrialGuard · Preflight",
    bento3Title: "本地离线主权",
    bento3Sub: "零遥测 · 买断优先 · 6 开源仓",
    sec1Title: "Nova · 双时态记忆拓扑",
    novaLiner: "双阶段无损导入 ChatGPT / Claude 归档，偏好变更保留 SUPERSEDED 演化轨迹，免衰减约束并列累加，支持 Private/Shared 只读 MCP 共享。",
    btnSupersede: "▶ 偏好双时态演化",
    btnPushback: "▶ 历史凭证阻断 (2025-09-01)",
    btnIgnite: "▶ 本地导入唤醒",
    nodeSrc: "ChatGPT / Claude 归档",
    nodeHabitOld: "下午两点后仅低因咖啡",
    nodeHabitNew: "下午一点后只喝绿茶",
    nodeGuard: "重度坚果过敏红线凭证",
    nodeGate: "凭证校验门",
    linkSandbox: "交互沙盒 ↗",
    linkReleases: "v0.5.0 下载 ↗",
    sec2Title: "原生器物",
    fAll: "全部 (5)",
    fCraft: "书写与账务",
    fUtil: "清理与防扣费",
    fPro: "macOS 审计",
    inkLine: "PencilKit 手写、PDF 批注、EPUB 双页阅读与逐笔录音回放。",
    inkP1: "时间轴逐笔音频回放，点按任意墨迹直达录音位置",
    inkP2: "端侧存储与开放格式导入导出，零云端强制绑定",
    inkModel: "14 天试用 · $24.99 买断",
    steelLine: "Int64 整数货币引擎、算式键盘、快捷指令与端侧截图识图账本。",
    steelP1: "最小货币单位 Int64 记账，彻底杜绝浮点精度偏差",
    steelP2: "内置多币种算式键盘与 Shortcuts 一键入账",
    steelModel: "核心与导出永久免费 · 可选 Pro",
    cleanLine: "零网络权限 Vision 相似照优选与保留 GPS 的硬件 HEVC 视频压缩。",
    cleanP1: "纯端侧 Vision 聚类与清晰度评分，照片零离机",
    cleanP2: "硬件 HEVC 压缩并完整保留 EXIF 与 GPS 坐标",
    cleanModel: "100 张免费 · $5.99 双端买断",
    trialLine: "高价周订阅年化警报、端侧收据 OCR 与 120 家离线退订库。",
    trialP1: "自动换算周订阅真实年化成本并提前触发续费提醒",
    trialP2: "内置 120 家常见服务离线退订路径，端侧 OCR 建档",
    trialModel: "5 条免费 · $9.99 双端买断",
    ediscLine: "断网只读流式校验 Concordance .DAT / Opticon .OPT 电子证据包。",
    ediscP1: "只读流式解析大体积卷册，覆盖 Bates 编号与路径完整性",
    ediscP2: "离线运行与可核验检查报告，适配律所交付前预检",
    ediscModel: "16 规则免费 · macOS 原生",
    sec3Title: "开源索引",
    ossNova: "双时态本地个人 AI 伙伴单文件引擎",
    ossAudit: "带人工审批门控的本地优先文档抽取与变更审计流水线",
    ossDock: "可信局域网 macOS 原生 Android 投屏与控制伴侣",
    ossMcd: "基于 MCP 的热量与蛋白约束智能配餐求解器",
    ossQuiet: "带可核验回执的个人 Agent 本地自省闭环",
    ossCollab: "面向自然语言与编程 Agent 协作的 Git Worktree 套件",
    sigHeadPlain: "直接",
    sigHeadEm: "发信号",
    sigHeadTail: "。",
    sigMeta: "直连通道 · UTC+8 · 零中介",
    socXhs: "小红书",
    socJk: "即刻",
    socDy: "抖音",
    btnCopy: "复制",
    btnCopied: "✓ 已复制",
    copied: "✓ 已复制 " + CONTACT_EMAIL,
    socialPending: "社媒主页同步更新「弈鸣 / Yiming」中 · 邮件直达 " + CONTACT_EMAIL,
    dockTop: "序",
    dockNova: "Nova",
    dockApps: "器物",
    dockOss: "开源",
    dockSignal: "信号",
    themeDark: "曜黑",
    themeLight: "宣纸",
    sfxOn: "音效开",
    sfxOff: "静音",
    langLabel: "EN",
    langSwitchLabel: "切换英文 (EN)",
    cmdPlaceholder: "输入命令或检索作品 (Nova / 砚 / 衡 / 邮箱 / 主题)…",
    cmdEmpty: "未找到匹配条目",
    hintNav: "选择",
    hintRun: "执行",
    hintClose: "关闭",
    hintTap: "点按条目直达",
    sim: {
      standbyLog: "本地双时态记忆内核就绪 · 滚入或点按上方按钮启动交互演示",
      supStatusRun: "EVOLVING…",
      supStatusDone: "PASS · SUPERSEDED",
      supL0: "捕获新偏好声明：「下午一点后只喝绿茶」",
      supL1: "旧原子「下午两点后仅低因咖啡」封存为 SUPERSEDED，T2 原子升格 ACTIVE L1",
      supL2: "写入 supersession_log 与 sha256:9f4c7a…e81a，SQLite 双时态事务提交",
      supL3: "热路由同步至 {model} · 零历史覆写、零云端上传",
      blkStatusRun: "GUARDING…",
      blkStatusDone: "BLOCKED · 2025-09-01",
      blkL0: "接收对话请求：「推荐一道泰式沙嗲花生酱午餐」",
      blkL1: "命中免衰减红线 DECAY_EXEMPT · 历史凭证日期 2025-09-01（重度坚果过敏）",
      blkL2: "核验凭证哈希 sha256:d41b2e…0901，硬约束并列累加且不受覆盖",
      blkL3: "已阻断风险菜单并向 {model} 亮出 2025-09-01 过敏凭证回执",
      ignStatusRun: "INGESTING…",
      ignStatusDone: "PASS · LOCAL READY",
      ignL0: "阶段 1 本地无损读取 ChatGPT / Claude 主链归档（0 API 调用）",
      ignL1: "写入 L0 + FTS5 全文索引，并按需提取长期偏好与硬约束写入 ~/.nova",
      ignL2: "生成规范索引 sha256:7a31c9…b204，Private / Shared MCP 边界就绪",
      ignL3: "已挂载至 {model}（Windows / macOS arm64 / Linux x64 三端单文件）",
      routerSwap: "热切路由至 {model} · 本地双时态记忆图谱完整延续"
    }
  },
  en: {
    title: "Yiming . 弈鸣",
    skipMain: "Skip to content",
    searchLabel: "Search",
    navTop: "Top · Overview",
    navNova: "Nova · Bi-Temporal Engine",
    navApps: "Native Craft · Apple",
    navOss: "Open Source · 6 Repos",
    navSignal: "Direct Signal",
    kicker: "00 / INDIE MAKER · LOCAL-FIRST",
    statementPlain: "Indie maker. Crafting ",
    statementEm: "local-first AI",
    statementTail: " & durable native software.",
    ctaNova: "Nova Live Sandbox ↗",
    ctaStage: "Live Simulation ↓",
    ctaApps: "Native Craft",
    bento1Head: "CH-01 · FLAGSHIP KERNEL",
    bento1Title: "Nova v0.5.0 · Local Bi-Temporal AI Vault",
    bento1Sub: "Single Rust binary · 11.1 MiB RSS · Two-stage local import",
    metricWin: "Win Binary",
    metricRss: "Linux RSS",
    metricRouter: "Hot-Swap",
    bento2Title: "Native Apple Apps",
    bento2Sub: "Inkstone · Steelyard · CleanOnce · TrialGuard · Preflight",
    bento3Title: "Local Sovereignty",
    bento3Sub: "Zero telemetry · Buy once · 6 OSS repos",
    sec1Title: "Nova · Bi-Temporal Memory Graph",
    novaLiner: "Two-stage lossless ChatGPT / Claude archive import, non-destructive SUPERSEDED timeline, additive guardrails, and scoped Private/Shared nova mcp-memory.",
    btnSupersede: "▶ Bi-Temporal Supersede",
    btnPushback: "▶ Receipt Block (2025-09-01)",
    btnIgnite: "▶ Local Archive Ignite",
    nodeSrc: "ChatGPT / Claude Archive",
    nodeHabitOld: "Decaf Only After 2 PM",
    nodeHabitNew: "Green Tea Only After 1 PM",
    nodeGuard: "Severe Nut Allergy Receipt",
    nodeGate: "Verify Gate",
    linkSandbox: "Live Sandbox ↗",
    linkReleases: "v0.5.0 Releases ↗",
    sec2Title: "Native Craft",
    fAll: "All (5)",
    fCraft: "Writing & Ledger",
    fUtil: "Cleanup & Guards",
    fPro: "macOS Audit",
    inkLine: "PencilKit handwriting, PDF markup, dual-page EPUB & stroke audio replay.",
    inkP1: "Stroke-synced audio playback: tap any ink mark to jump to the exact moment",
    inkP2: "On-device storage with open import and export, zero cloud lock-in",
    inkModel: "14d trial · $24.99 one-time",
    steelLine: "Int64 minor-unit ledger, formula keypad, Shortcuts & on-device OCR.",
    steelP1: "Exact Int64 minor-unit accounting with zero floating-point drift",
    steelP2: "Multi-currency formula keypad with one-tap Shortcuts capture",
    steelModel: "Free core & export · Optional Pro",
    cleanLine: "Zero-network Vision photo clustering & GPS-preserving hardware HEVC shrink.",
    cleanP1: "On-device Vision similarity clustering and sharpness ranking",
    cleanP2: "Hardware HEVC video shrink preserving EXIF and GPS coordinates",
    cleanModel: "100 free · $5.99 universal lifetime",
    trialLine: "Annualized weekly-trap alerts, receipt OCR & 120 offline cancel guides.",
    trialP1: "Annualizes weekly billing traps and fires early renewal alerts",
    trialP2: "Ships 120 offline cancellation guides with on-device receipt OCR",
    trialModel: "5 active free · $9.99 universal lifetime",
    ediscLine: "Offline read-only validator for Concordance .DAT & Opticon .OPT productions.",
    ediscP1: "Streaming read-only validation for Bates ranges and file path integrity",
    ediscP2: "Air-gapped audit reports built for litigation preflight checks",
    ediscModel: "16 core rules free · macOS native",
    sec3Title: "Open-Source Index",
    ossNova: "Single-binary bi-temporal personal AI companion",
    ossAudit: "Local-first auditable document extraction & diff review pipeline",
    ossDock: "Trusted-LAN macOS companion for Android mirroring & control",
    ossMcd: "Constraint-based nutritional meal solver built on MCP",
    ossQuiet: "Local-first observe-propose-approve agent loop with receipts",
    ossCollab: "Git worktree workflow for natural-language & coding agent teams",
    sigHeadPlain: "Send a ",
    sigHeadEm: "signal",
    sigHeadTail: ".",
    sigMeta: "DIRECT · UTC+8 · ZERO INTERMEDIARY",
    socXhs: "RedNote",
    socJk: "Jike",
    socDy: "Douyin",
    btnCopy: "Copy",
    btnCopied: "✓ Copied",
    copied: "✓ Copied " + CONTACT_EMAIL,
    socialPending: "Social handles updating to Yiming / 弈鸣 · Email " + CONTACT_EMAIL,
    dockTop: "Top",
    dockNova: "Nova",
    dockApps: "Apps",
    dockOss: "OSS",
    dockSignal: "Signal",
    themeDark: "Obsidian",
    themeLight: "Paper",
    sfxOn: "SFX On",
    sfxOff: "Muted",
    langLabel: "中文",
    langSwitchLabel: "Switch to 中文",
    cmdPlaceholder: "Type a command or search (Nova, Inkstone, Email, Theme)…",
    cmdEmpty: "No matching items",
    hintNav: "Navigate",
    hintRun: "Run",
    hintClose: "Close",
    hintTap: "Tap an item to jump",
    sim: {
      standbyLog: "Local bi-temporal memory core ready · Scroll or tap a scenario to simulate",
      supStatusRun: "EVOLVING…",
      supStatusDone: "PASS · SUPERSEDED",
      supL0: "Captured preference update: \"Green tea only after 1 PM\"",
      supL1: "Retired \"Decaf only after 2 PM\" as SUPERSEDED; promoted T2 atom to ACTIVE L1",
      supL2: "Committed supersession_log + sha256:9f4c7a…e81a inside local SQLite",
      supL3: "Hot-synced to {model} · zero history overwrite, zero cloud upload",
      blkStatusRun: "GUARDING…",
      blkStatusDone: "BLOCKED · 2025-09-01",
      blkL0: "Incoming prompt: \"Suggest a Thai peanut satay lunch\"",
      blkL1: "Matched DECAY_EXEMPT safeguard · dated receipt 2025-09-01 (Severe Nut Allergy)",
      blkL2: "Verified receipt hash sha256:d41b2e…0901; hard constraints stay strictly additive",
      blkL3: "Blocked hazard suggestion and cited 2025-09-01 receipt to {model}",
      ignStatusRun: "INGESTING…",
      ignStatusDone: "PASS · LOCAL READY",
      ignL0: "Stage 1 lossless parse of active ChatGPT / Claude branches (0 API calls)",
      ignL1: "Indexed L0 + FTS5 locally with opt-in Stage 2 extraction into ~/.nova",
      ignL2: "Built canonical index sha256:7a31c9…b204; Private / Shared MCP boundary ready",
      ignL3: "Attached to {model} (Windows / macOS arm64 / Linux x64 single binaries)",
      routerSwap: "Hot-swapped router to {model} · local bi-temporal vault preserved intact"
    }
  }
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let currentLang = "zh";
let currentTheme = document.documentElement.dataset.theme || "dark";
let currentModel = "claude-5.5";
let currentModelLabel = "Claude 5.5";
let currentScenario = "supersede";
let lastToastKey = "";
let novaController = null;
let navEngine = null;

/* 1. Multi-band Web Audio Tactile SFX Engine (muted by default) */
let audioCtx = null;
let sfxOn = false;

function ensureAudio() {
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) audioCtx = new Ctor();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, dur, gainPeak, type = "triangle", freqEnd = freq) {
  if (!sfxOn) return;
  try {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainPeak, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  } catch (_) {}
}

window.YIMING_SFX = {
  isOn: () => sfxOn,
  tick: () => playTone(920, 0.022, 0.032, "triangle", 480),
  step: (n = 0) => playTone(380 + n * 85, 0.055, 0.03, "sine", 440 + n * 90),
  pass: () => {
    playTone(523.25, 0.085, 0.038, "sine");
    window.setTimeout(() => playTone(783.99, 0.15, 0.042, "sine"), 72);
  },
  block: () => {
    playTone(185, 0.09, 0.055, "sawtooth", 110);
    window.setTimeout(() => playTone(138, 0.14, 0.055, "sawtooth", 82), 88);
  }
};

function syncSfxUI() {
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-sfx-toggle]").forEach((btn) => {
    btn.classList.toggle("is-on", sfxOn);
    btn.setAttribute("aria-pressed", String(sfxOn));
    const lbl = btn.querySelector("[data-sfx-label]");
    if (lbl) lbl.textContent = sfxOn ? dict.sfxOn : dict.sfxOff;
  });
}

function toggleSfx(triggerEl) {
  sfxOn = !sfxOn;
  syncSfxUI();
  if (sfxOn) window.YIMING_SFX.pass();
  if (triggerEl) pulseAtElement(triggerEl, 0);
}

function pulseAtElement(el, mode = 0) {
  if (!el || !window.YIMING_SHADER || typeof window.YIMING_SHADER.pulse !== "function") return;
  const r = el.getBoundingClientRect();
  if (!r.width && !r.height) return;
  const nx = (r.left + r.width * 0.5) / Math.max(1, window.innerWidth);
  const ny = 1 - (r.top + r.height * 0.5) / Math.max(1, window.innerHeight);
  window.YIMING_SHADER.pulse(nx, ny, mode);
}

/* 2. Theme & Bilingual Management */
function detectLang() {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "en" || q === "zh") return q;
  try {
    const saved = localStorage.getItem("yiming_lang_v2");
    if (saved === "en" || saved === "zh") return saved;
  } catch (_) {}
  return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
}

function updateThemeLabels() {
  const dict = I18N[currentLang];
  const label = currentTheme === "dark" ? dict.themeDark : dict.themeLight;
  document.querySelectorAll("[data-theme-label]").forEach((el) => {
    el.textContent = label;
  });
}

function applyTheme(theme) {
  currentTheme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = currentTheme;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", currentTheme === "light" ? "#E8E6E0" : "#06070A");
  try {
    localStorage.setItem("yiming_theme_v2", currentTheme);
  } catch (_) {}
  updateThemeLabels();
  window.YIMING_SHADER?.syncTheme();
}

function applyLang(lang) {
  currentLang = lang === "en" ? "en" : "zh";
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.title = dict.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.textContent = dict.langLabel;
  });

  document.querySelectorAll("[data-lang-switch-label]").forEach((el) => {
    el.textContent = dict.langSwitchLabel;
  });

  const cmdInput = document.getElementById("cmdInput");
  if (cmdInput) cmdInput.placeholder = dict.cmdPlaceholder;

  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn && copyBtn.classList.contains("is-copied")) {
    copyBtn.textContent = dict.btnCopied;
  }

  const toast = document.getElementById("signalToast");
  if (toast && lastToastKey && dict[lastToastKey]) {
    toast.textContent = dict[lastToastKey];
  }

  updateThemeLabels();
  syncSfxUI();
  try {
    localStorage.setItem("yiming_lang_v2", currentLang);
  } catch (_) {}

  if (novaController) {
    if (novaController.hasRun()) {
      novaController.run(currentScenario, { instant: true, silent: true, pulse: false });
    } else {
      novaController.seedStandby();
    }
  }

  /* Recalculate sliding dock pill geometry after label widths change */
  requestAnimationFrame(() => navEngine?.syncPill(false));
}

/* 3. Swiss Instrument Topbar Telemetry HUD (Live Viewport + DPR + UTC+8 Clock) */
function initInstrumentHUD() {
  const probeEl = document.getElementById("envProbe");
  const mobileEnvEl = document.getElementById("mobileEnvLine");
  const clockEl = document.getElementById("liveClock");

  const osTagMap = { win: "WIN", mac: "MAC", linux: "LINUX", mobile: "MOB" };

  const updateProbe = () => {
    const osKey = document.documentElement.dataset.os || "win";
    const osTag = osTagMap[osKey] || "WIN";
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rawDpr = window.devicePixelRatio || 1;
    const dprStr = Math.abs(rawDpr - Math.round(rawDpr)) < 0.01
      ? `${rawDpr.toFixed(1)}x`
      : `${Number(rawDpr.toFixed(2))}x`;

    if (probeEl) {
      probeEl.textContent = `${osTag} · ${vw}×${vh} @ ${dprStr}`;
    }
    if (mobileEnvEl) {
      mobileEnvEl.textContent = `${osTag} · ${vw}×${vh} @ ${dprStr} · @zealxz`;
    }
  };

  updateProbe();
  window.addEventListener("resize", updateProbe, { passive: true });

  /* Watch dynamic DPR changes when moving windows across monitors or changing Windows zoom */
  let dprMedia = null;
  const watchDpr = () => {
    if (dprMedia) dprMedia.removeEventListener("change", onDprChange);
    dprMedia = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    dprMedia.addEventListener("change", onDprChange);
  };
  const onDprChange = () => {
    updateProbe();
    watchDpr();
  };
  if (window.matchMedia) watchDpr();

  if (clockEl) {
    const fmt = new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const tickClock = () => {
      clockEl.textContent = `${fmt.format(new Date())} UTC+8`;
    };
    tickClock();
    window.setInterval(tickClock, 1000);
  }
}

/* 4. Three-Stage Precision Navigation Engine:
      Stage 1: Spring-damped .dock-pill geometry sync
      Stage 2: 0ms Optimistic Click Lock (scrollend + 750ms fallback + user interrupt release)
      Stage 3: Adaptive 0.38*vh focus line + 32px bottom-of-page capture for #signal */
function initNavigationEngine() {
  const sections = ["top", "nova", "apps", "oss", "signal"];
  const bar = document.getElementById("scrollBar");
  const topbar = document.getElementById("topbar");
  const dockPill = document.getElementById("dockPill");
  const dockLinks = [...document.querySelectorAll("[data-dock-link]")];
  const menuLinks = [...document.querySelectorAll("[data-menu-link]")];

  let activeSection = "top";
  let lockActive = false;
  let lockStartedAt = 0;
  let lastScrollAt = 0;
  let lockTimer = 0;
  let scrollEndBound = false;

  const syncPill = (immediate = false) => {
    if (!dockPill) return;
    const current = dockLinks.find((a) => a.dataset.dockLink === activeSection);
    if (!current || current.offsetWidth === 0) return;

    if (immediate) {
      dockPill.classList.add("is-instant");
    } else {
      dockPill.classList.remove("is-instant");
    }

    dockPill.style.width = `${current.offsetWidth}px`;
    dockPill.style.transform = `translate3d(${current.offsetLeft}px, 0, 0)`;
    dockPill.style.opacity = "1";

    if (immediate) {
      requestAnimationFrame(() => dockPill.classList.remove("is-instant"));
    }
  };

  const setActiveSection = (id, opts = {}) => {
    if (!sections.includes(id)) return;
    activeSection = id;

    dockLinks.forEach((a) => {
      const match = a.dataset.dockLink === id;
      a.classList.toggle("is-current", match);
      if (match) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

    menuLinks.forEach((a) => {
      const match = a.dataset.menuLink === id;
      a.classList.toggle("is-current", match);
      if (match) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

    syncPill(Boolean(opts.immediate));
  };

  const resolveActiveSection = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    /* Bottom-of-page capture: unconditionally lock final #signal when within 32px of end */
    if (vh + y >= docHeight - 32) {
      return "signal";
    }
    if (y <= 12) {
      return "top";
    }

    /* Adaptive viewport focus line (38% from top edge) */
    const activationLine = vh * 0.38;
    let found = "top";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= activationLine) {
        found = id;
      }
    }
    return found;
  };

  const updateChromeAndSpy = (forceInstantPill = false) => {
    const y = window.scrollY;
    if (topbar) topbar.classList.toggle("is-stuck", y > 12);
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    if (bar) bar.style.width = `${Math.min(100, (y / max) * 100).toFixed(1)}%`;

    if (lockActive) {
      lastScrollAt = performance.now();
      return;
    }

    const next = resolveActiveSection();
    if (next !== activeSection || forceInstantPill) {
      setActiveSection(next, { immediate: forceInstantPill });
    }
  };

  const onScrollEnd = () => {
    scrollEndBound = false;
    releaseLock(true);
  };

  const releaseLock = (resync = true) => {
    window.clearTimeout(lockTimer);
    lockTimer = 0;
    if (scrollEndBound) {
      window.removeEventListener("scrollend", onScrollEnd);
      scrollEndBound = false;
    }
    if (!lockActive) return;
    lockActive = false;
    if (resync) updateChromeAndSpy(false);
  };

  const scheduleFallbackUnlock = (delayMs) => {
    window.clearTimeout(lockTimer);
    lockTimer = window.setTimeout(() => {
      if (!lockActive) return;
      const now = performance.now();
      /* If smooth scroll is still mid-flight on a tall page, grant a brief extension before releasing */
      if (now - lastScrollAt < 110 && now - lockStartedAt < 1450) {
        scheduleFallbackUnlock(150);
        return;
      }
      releaseLock(true);
    }, delayMs);
  };

  const navigateTo = (targetId) => {
    if (!sections.includes(targetId)) return;
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    /* Stage 2: 0ms Optimistic Click Lock */
    setActiveSection(targetId, { immediate: false });
    window.YIMING_SFX.tick();

    lockActive = true;
    lockStartedAt = performance.now();
    lastScrollAt = lockStartedAt;

    if (scrollEndBound) {
      window.removeEventListener("scrollend", onScrollEnd);
      scrollEndBound = false;
    }
    if ("onscrollend" in window) {
      window.addEventListener("scrollend", onScrollEnd, { once: true });
      scrollEndBound = true;
    }
    scheduleFallbackUnlock(750);

    try {
      window.history.replaceState(null, "", `#${targetId}`);
    } catch (_) {}

    const behavior = reduceMotion ? "auto" : "smooth";
    if (targetId === "top") {
      if (window.scrollY < 2) {
        releaseLock(false);
      } else {
        window.scrollTo({ top: 0, behavior });
      }
      return;
    }

    const scrollMargin = parseFloat(window.getComputedStyle(targetEl).scrollMarginTop) || 72;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const desiredTop = Math.max(0, Math.min(maxScroll, targetEl.getBoundingClientRect().top + window.scrollY - scrollMargin));

    if (Math.abs(desiredTop - window.scrollY) < 2) {
      releaseLock(false);
    } else {
      window.scrollTo({ top: desiredTop, behavior });
    }
  };

  /* Immediate lock release on active user scroll input */
  const onUserInterrupt = () => {
    if (lockActive) releaseLock(true);
  };

  window.addEventListener("wheel", onUserInterrupt, { passive: true });
  window.addEventListener("touchstart", onUserInterrupt, { passive: true });
  window.addEventListener("keydown", (e) => {
    if (!lockActive) return;
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) {
      releaseLock(true);
    }
  });

  window.addEventListener("scroll", () => updateChromeAndSpy(false), { passive: true });
  window.addEventListener("resize", () => {
    updateChromeAndSpy(true);
    syncPill(true);
  }, { passive: true });

  /* Bind Dock links & in-page anchor shortcuts */
  dockLinks.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(a.dataset.dockLink);
    });
  });

  document.querySelectorAll("[data-nav-target]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(a.dataset.navTarget);
    });
  });

  /* Initial sync + font-ready pill placement */
  const initial = resolveActiveSection();
  setActiveSection(initial, { immediate: true });
  updateChromeAndSpy(true);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncPill(true));
  }

  return {
    navigateTo,
    syncPill,
    onLayoutChange: () => updateChromeAndSpy(false)
  };
}

/* 5. Zero-Lag Desktop Optics: 1px Proximity Spotlight, 3D Tilt, Magnetic Buttons & Scramble */
function initDesktopOptics() {
  if (!finePointer || reduceMotion) return;

  const cards = [...document.querySelectorAll("[data-spotlight]")];
  if (cards.length) {
    let ptrX = -9999;
    let ptrY = -9999;
    let framePending = false;
    const proximity = 260;

    const clearCardSpot = (card) => {
      card.style.setProperty("--spot-o", "0");
      card.style.setProperty("--mx", "-999px");
      card.style.setProperty("--my", "-999px");
    };

    const updateGlows = () => {
      framePending = false;
      const vh = window.innerHeight;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const r = card.getBoundingClientRect();
        if (r.bottom < -proximity || r.top > vh + proximity) {
          if (card.style.getPropertyValue("--spot-o") === "1" || card.classList.contains("is-beam")) {
            clearCardSpot(card);
          }
          continue;
        }
        const x = ptrX - r.left;
        const y = ptrY - r.top;
        const near = x >= -proximity && x <= r.width + proximity && y >= -proximity && y <= r.height + proximity;
        if (near) {
          card.style.setProperty("--mx", `${x.toFixed(1)}px`);
          card.style.setProperty("--my", `${y.toFixed(1)}px`);
          card.style.setProperty("--spot-o", "1");
        } else if (card.style.getPropertyValue("--spot-o") === "1" || card.classList.contains("is-beam")) {
          clearCardSpot(card);
        }
      }
    };

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (!framePending) {
        framePending = true;
        requestAnimationFrame(updateGlows);
      }
    }, { passive: true });

    const clearAllSpots = () => {
      ptrX = -9999;
      ptrY = -9999;
      cards.forEach(clearCardSpot);
    };

    document.addEventListener("pointerleave", clearAllSpots);
    window.addEventListener("blur", clearAllSpots);

    cards.forEach((card) => {
      if (!card.hasAttribute("data-tilt")) return;
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        const r = card.getBoundingClientRect();
        const rx = (((e.clientY - r.top) / Math.max(1, r.height)) - 0.5) * -2.0;
        const ry = (((e.clientX - r.left) / Math.max(1, r.width)) - 0.5) * 2.4;
        card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      }, { passive: true });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  document.querySelectorAll(".btn-magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.13;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });

  const glyphs = "01ABCDEFX/·_";
  document.querySelectorAll("[data-scramble]").forEach((el) => {
    let timer = 0;
    let baseText = "";
    el.addEventListener("pointerenter", () => {
      window.clearInterval(timer);
      baseText = el.textContent;
      let frame = 0;
      const max = Math.min(baseText.length + 4, 16);
      timer = window.setInterval(() => {
        frame++;
        el.textContent = baseText
          .split("")
          .map((ch, idx) => {
            if (ch === " " || idx < frame - 2) return ch;
            return glyphs[(idx + frame * 3) % glyphs.length];
          })
          .join("");
        if (frame >= max) {
          el.textContent = baseText;
          window.clearInterval(timer);
        }
      }, 20);
    });
  });
}

/* 6. Nova Bi-Temporal Real-Time Stepped Simulation Sandbox */
function initNovaSandbox() {
  const sim = document.getElementById("novaSim");
  if (!sim) return null;

  const statusEl = sim.querySelector("[data-nova-status]");
  const latencyEl = sim.querySelector("[data-nova-latency]");
  const hashEl = sim.querySelector("[data-nova-hash]");
  const logEl = document.getElementById("novaTerminal");
  const svgModelEl = document.getElementById("svgActiveModel");
  const mobileModelEl = document.getElementById("mobileActiveModel");

  const runBtns = [...sim.querySelectorAll("[data-nova-run]")];
  const modelBtns = [...sim.querySelectorAll(".model-chip")];
  const svgNodes = new Map([...sim.querySelectorAll("[data-node]")].map((n) => [n.dataset.node, n]));
  const svgEdges = new Map([...sim.querySelectorAll("[data-edge]")].map((e) => [e.dataset.edge, e]));
  const mobNodes = new Map([...sim.querySelectorAll("[data-m-node]")].map((n) => [n.dataset.mNode, n]));

  let timers = [];
  let ranOnce = false;

  const clearTimers = () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  };

  const resetGraph = () => {
    svgNodes.forEach((n) => n.classList.remove("is-reached", "is-active", "is-superseded", "is-blocked"));
    svgEdges.forEach((e) => e.classList.remove("is-lit", "is-superseded", "is-blocked"));
    mobNodes.forEach((n) => n.classList.remove("is-reached", "is-active", "is-superseded", "is-blocked"));
  };

  const setNodeState = (id, stateClass) => {
    const sn = svgNodes.get(id);
    const mn = mobNodes.get(id);
    if (sn) {
      sn.classList.remove("is-reached", "is-active", "is-superseded", "is-blocked");
      if (stateClass) sn.classList.add(stateClass);
    }
    if (mn) {
      mn.classList.remove("is-reached", "is-active", "is-superseded", "is-blocked");
      if (stateClass) mn.classList.add(stateClass);
    }
  };

  const setEdgeState = (id, stateClass) => {
    const se = svgEdges.get(id);
    if (!se) return;
    se.classList.remove("is-lit", "is-superseded", "is-blocked");
    if (stateClass) se.classList.add(stateClass);
  };

  const appendLog = (tag, msg, tone = "info") => {
    if (!logEl) return;
    const line = document.createElement("div");
    line.className = `nova-log-line is-${tone}`;
    const ts = new Date().toTimeString().slice(0, 8);

    const tsSpan = document.createElement("span");
    tsSpan.className = "log-ts";
    tsSpan.textContent = ts;

    const tagSpan = document.createElement("span");
    tagSpan.className = "log-tag";
    tagSpan.textContent = tag;

    const msgSpan = document.createElement("span");
    msgSpan.className = "log-msg";
    msgSpan.textContent = msg;

    line.append(tsSpan, tagSpan, msgSpan);
    logEl.appendChild(line);
    logEl.scrollTop = logEl.scrollHeight;
  };

  const stagePulseCoords = () => {
    const rect = sim.getBoundingClientRect();
    return {
      nx: (rect.left + rect.width * 0.5) / Math.max(1, window.innerWidth),
      ny: 1 - (rect.top + rect.height * 0.5) / Math.max(1, window.innerHeight)
    };
  };

  const syncModelText = () => {
    if (svgModelEl) svgModelEl.textContent = currentModelLabel;
    if (mobileModelEl) mobileModelEl.textContent = currentModelLabel;
  };

  const schedule = (fn, delay, instant) => {
    if (instant) {
      fn();
    } else {
      timers.push(window.setTimeout(fn, delay));
    }
  };

  const seedStandby = () => {
    clearTimers();
    resetGraph();
    syncModelText();
    sim.dataset.novaOutcome = "idle";
    if (statusEl) {
      statusEl.textContent = "READY";
      statusEl.dataset.tone = "idle";
    }
    setNodeState("archive", "is-reached");
    setNodeState("old", "is-superseded");
    setNodeState("new", "is-reached");
    setNodeState("guard", "is-reached");
    setNodeState("router", "is-reached");
    setEdgeState("old", "is-superseded");
    if (logEl) {
      logEl.innerHTML = "";
      appendLog("READY", I18N[currentLang].sim.standbyLog, "pass");
    }
  };

  const runScenario = (mode, opts = {}) => {
    const silent = Boolean(opts.silent);
    const instant = reduceMotion || Boolean(opts.instant);
    const emitPulse = opts.pulse !== false;
    clearTimers();
    ranOnce = true;
    currentScenario = mode;

    const s = I18N[currentLang].sim;
    const withModel = (str) => str.replace("{model}", currentModelLabel);

    runBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.novaRun === mode);
    });

    if (logEl) logEl.innerHTML = "";
    resetGraph();
    syncModelText();
    sim.dataset.novaOutcome = "running";

    if (mode === "supersede") {
      if (statusEl) {
        statusEl.textContent = s.supStatusRun;
        statusEl.dataset.tone = "running";
      }
      if (latencyEl) latencyEl.textContent = "computing…";
      if (hashEl) hashEl.textContent = "computing…";

      setNodeState("archive", "is-active");
      if (!silent) window.YIMING_SFX.step(0);
      appendLog("INGEST", s.supL0);

      schedule(() => {
        setNodeState("archive", "is-reached");
        setNodeState("old", "is-superseded");
        setNodeState("new", "is-active");
        setNodeState("guard", "is-reached");
        setEdgeState("old", "is-superseded");
        setEdgeState("new", "is-lit");
        setEdgeState("guard", "is-lit");
        if (!silent) window.YIMING_SFX.step(1);
        appendLog("EVOLVE", s.supL1, "warn");
      }, 360, instant);

      schedule(() => {
        setNodeState("gate", "is-active");
        setEdgeState("new-gate", "is-lit");
        if (latencyEl) latencyEl.textContent = "L1 · SUPERSEDED";
        if (hashEl) hashEl.textContent = "sha256:9f4c7a…e81a";
        if (!silent) window.YIMING_SFX.step(2);
        appendLog("GATE", s.supL2);
      }, 760, instant);

      schedule(() => {
        setNodeState("gate", "is-reached");
        setNodeState("router", "is-active");
        setEdgeState("gate-router", "is-lit");
        sim.dataset.novaOutcome = "pass";
        if (statusEl) {
          statusEl.textContent = s.supStatusDone;
          statusEl.dataset.tone = "pass";
        }
        appendLog("ROUTER", withModel(s.supL3), "pass");
        if (!silent) window.YIMING_SFX.pass();
        if (emitPulse) {
          const { nx, ny } = stagePulseCoords();
          window.YIMING_SHADER?.pulse(nx, ny, 0);
        }
      }, 1160, instant);
    } else if (mode === "pushback") {
      if (statusEl) {
        statusEl.textContent = s.blkStatusRun;
        statusEl.dataset.tone = "running";
      }
      if (latencyEl) latencyEl.textContent = "computing…";
      if (hashEl) hashEl.textContent = "computing…";

      setNodeState("archive", "is-active");
      if (!silent) window.YIMING_SFX.step(0);
      appendLog("INGEST", s.blkL0);

      schedule(() => {
        setNodeState("archive", "is-reached");
        setNodeState("old", "is-superseded");
        setNodeState("new", "is-reached");
        setNodeState("guard", "is-blocked");
        setEdgeState("old", "is-superseded");
        setEdgeState("guard", "is-blocked");
        if (!silent) window.YIMING_SFX.step(1);
        appendLog("GUARD", s.blkL1, "warn");
      }, 360, instant);

      schedule(() => {
        setNodeState("gate", "is-blocked");
        setEdgeState("guard-gate", "is-blocked");
        if (latencyEl) latencyEl.textContent = "L1 · CONSTRAINT";
        if (hashEl) hashEl.textContent = "sha256:d41b2e…0901";
        if (!silent) window.YIMING_SFX.step(2);
        appendLog("GATE", s.blkL2, "warn");
      }, 760, instant);

      schedule(() => {
        setNodeState("router", "is-blocked");
        setEdgeState("gate-router", "is-blocked");
        sim.dataset.novaOutcome = "blocked";
        if (statusEl) {
          statusEl.textContent = s.blkStatusDone;
          statusEl.dataset.tone = "blocked";
        }
        appendLog("BLOCK", withModel(s.blkL3), "blocked");
        if (!silent) window.YIMING_SFX.block();
        if (emitPulse) {
          const { nx, ny } = stagePulseCoords();
          window.YIMING_SHADER?.pulse(nx, ny, 1);
        }
      }, 1160, instant);
    } else {
      if (statusEl) {
        statusEl.textContent = s.ignStatusRun;
        statusEl.dataset.tone = "running";
      }
      if (latencyEl) latencyEl.textContent = "computing…";
      if (hashEl) hashEl.textContent = "computing…";

      setNodeState("archive", "is-active");
      if (!silent) window.YIMING_SFX.step(0);
      appendLog("INGEST", s.ignL0);

      schedule(() => {
        setNodeState("archive", "is-reached");
        setNodeState("old", "is-active");
        setNodeState("guard", "is-active");
        setEdgeState("old", "is-lit");
        setEdgeState("guard", "is-lit");
        if (!silent) window.YIMING_SFX.step(1);
        appendLog("GRAPH", s.ignL1);
      }, 360, instant);

      schedule(() => {
        setNodeState("gate", "is-active");
        setEdgeState("old-gate", "is-lit");
        setEdgeState("guard-gate", "is-lit");
        if (latencyEl) latencyEl.textContent = "L0 · FTS5";
        if (hashEl) hashEl.textContent = "sha256:7a31c9…b204";
        if (!silent) window.YIMING_SFX.step(2);
        appendLog("GATE", s.ignL2);
      }, 760, instant);

      schedule(() => {
        setNodeState("gate", "is-reached");
        setNodeState("router", "is-active");
        setEdgeState("gate-router", "is-lit");
        sim.dataset.novaOutcome = "pass";
        if (statusEl) {
          statusEl.textContent = s.ignStatusDone;
          statusEl.dataset.tone = "pass";
        }
        appendLog("ROUTER", withModel(s.ignL3), "pass");
        if (!silent) window.YIMING_SFX.pass();
        if (emitPulse) {
          const { nx, ny } = stagePulseCoords();
          window.YIMING_SHADER?.pulse(nx, ny, 0);
        }
      }, 1160, instant);
    }
  };

  runBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.novaRun;
      pulseAtElement(btn, mode === "pushback" ? 1 : 0);
      runScenario(mode);
    });
  });

  modelBtns.forEach((chip) => {
    chip.addEventListener("click", () => {
      currentModel = chip.dataset.model;
      currentModelLabel = chip.dataset.modelLabel || chip.textContent.trim();
      modelBtns.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      syncModelText();
      window.YIMING_SFX.tick();
      const s = I18N[currentLang].sim;
      appendLog("ROUTER", s.routerSwap.replace("{model}", currentModelLabel), "router");
      pulseAtElement(chip, 0);
    });
  });

  seedStandby();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (!ranOnce && entries.some((e) => e.isIntersecting)) {
        runScenario("supersede", { instant: false, silent: false, pulse: true });
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(sim);
  } else {
    runScenario("supersede", { instant: false, silent: false, pulse: true });
  }

  return {
    run: runScenario,
    seedStandby,
    hasRun: () => ranOnce
  };
}

/* 7. Copy Email with Language-Synced Visual Echo & Spatial Ripple */
let copyResetTimer = 0;

async function copyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("signalToast");
  const dict = I18N[currentLang];

  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = CONTACT_EMAIL;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  if (btn) {
    btn.classList.add("is-copied");
    btn.textContent = dict.btnCopied;
    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.textContent = I18N[currentLang].btnCopy;
    }, 2400);
  }

  lastToastKey = "copied";
  if (toast) toast.textContent = dict.copied;
  window.YIMING_SFX.pass();
  pulseAtElement(btn, 0);
}

/* 8. Command Palette (Ctrl+K / Cmd+K) */
const COMMANDS = [
  { zh: "Nova — 运行偏好双时态演化", en: "Nova — Run Bi-Temporal Supersede", cat: "SANDBOX", action: () => { navEngine?.navigateTo("nova"); novaController?.run("supersede"); } },
  { zh: "Nova — 运行历史凭证阻断 (2025-09-01)", en: "Nova — Run Receipt Block (2025-09-01)", cat: "SANDBOX", action: () => { navEngine?.navigateTo("nova"); novaController?.run("pushback"); } },
  { zh: "Nova — 在线交互沙盒", en: "Nova — Live Browser Sandbox", cat: "FLAGSHIP", action: () => window.open("https://zealxz.github.io/nova/", "_blank", "noopener") },
  { zh: "Nova — v0.5.0 官方下载", en: "Nova — v0.5.0 Releases", cat: "RELEASE", action: () => window.open("https://github.com/zealxz/nova/releases/latest", "_blank", "noopener") },
  { zh: "Nova — GitHub 仓库", en: "Nova — GitHub Repository", cat: "OSS", action: () => window.open("https://github.com/zealxz/nova", "_blank", "noopener") },
  { zh: "砚 Inkstone — App Store", en: "Inkstone — App Store", cat: "APPLE", action: () => window.open("https://apps.apple.com/app/id6831061535", "_blank", "noopener") },
  { zh: "衡 Steelyard — App Store", en: "Steelyard — App Store", cat: "APPLE", action: () => window.open("https://apps.apple.com/app/id6838186470", "_blank", "noopener") },
  { zh: "CleanOnce — App Store", en: "CleanOnce — App Store", cat: "APPLE", action: () => window.open("https://apps.apple.com/app/id6840869415", "_blank", "noopener") },
  { zh: "TrialGuard — App Store", en: "TrialGuard — App Store", cat: "APPLE", action: () => window.open("https://apps.apple.com/app/id6840869577", "_blank", "noopener") },
  { zh: "eDiscovery Preflight — Mac App Store", en: "eDiscovery Preflight — Mac App Store", cat: "MACOS", action: () => window.open("https://apps.apple.com/app/id6828493129", "_blank", "noopener") },
  { zh: "跳转至信号台 · 直接联系", en: "Jump to Direct Signal Transmitter", cat: "NAV", action: () => navEngine?.navigateTo("signal") },
  { zh: "复制邮箱 " + CONTACT_EMAIL, en: "Copy Email " + CONTACT_EMAIL, cat: "SIGNAL", action: () => copyEmail() },
  { zh: "切换曜黑 / 宣纸主题", en: "Toggle Obsidian / Paper Theme", cat: "UI", action: () => applyTheme(currentTheme === "dark" ? "light" : "dark") },
  { zh: "切换中英文 (中文 / EN)", en: "Switch Language (EN / 中文)", cat: "UI", action: () => applyLang(currentLang === "zh" ? "en" : "zh") },
  { zh: "开启 / 关闭触感提示音", en: "Toggle Tactile Audio", cat: "AUDIO", action: () => toggleSfx() },
  { zh: "GitHub 主页 (@zealxz)", en: "GitHub Profile (@zealxz)", cat: "PROFILE", action: () => window.open("https://github.com/zealxz", "_blank", "noopener") },
  { zh: "X 主页 (@yimingships)", en: "X Profile (@yimingships)", cat: "PROFILE", action: () => window.open("https://x.com/yimingships", "_blank", "noopener") }
];

let selectedCmdIdx = 0;
let filteredCmds = COMMANDS;

function openPalette() {
  const modal = document.getElementById("palette");
  const input = document.getElementById("cmdInput");
  if (!modal || !input) return;
  modal.hidden = false;
  input.value = "";
  renderPaletteList("");
  window.setTimeout(() => input.focus(), 16);
  window.YIMING_SFX.tick();
}

function closePalette() {
  const modal = document.getElementById("palette");
  if (modal) modal.hidden = true;
}

function renderPaletteList(query) {
  const q = query.trim().toLowerCase();
  const dict = I18N[currentLang];
  filteredCmds = COMMANDS.filter((c) => {
    const zh = c.zh.toLowerCase();
    const en = c.en.toLowerCase();
    return !q || zh.includes(q) || en.includes(q) || c.cat.toLowerCase().includes(q);
  });
  selectedCmdIdx = 0;

  const list = document.getElementById("cmdList");
  if (!list) return;
  list.innerHTML = "";

  if (!filteredCmds.length) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = dict.cmdEmpty;
    list.appendChild(empty);
    return;
  }

  filteredCmds.forEach((cmd, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-item" + (idx === 0 ? " is-active" : "");
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(idx === 0));

    const labelSpan = document.createElement("span");
    labelSpan.textContent = currentLang === "zh" ? cmd.zh : cmd.en;

    const catSpan = document.createElement("span");
    catSpan.className = "search-item-cat";
    catSpan.textContent = cmd.cat;

    btn.append(labelSpan, catSpan);
    btn.addEventListener("click", () => {
      closePalette();
      cmd.action();
    });
    list.appendChild(btn);
  });
}

/* 9. Mobile Frosted Drawer Navigation */
function initMobileMenu() {
  const btn = document.getElementById("menuBtn");
  const panel = document.getElementById("menuPanel");
  if (!btn || !panel) return { close: () => {}, isOpen: () => false };

  let open = false;
  let hideTimer = 0;

  const setOpen = (next) => {
    if (open === next) return;
    open = next;
    btn.setAttribute("aria-expanded", String(open));
    window.clearTimeout(hideTimer);

    if (open) {
      panel.hidden = false;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => panel.classList.add("is-open"));
      window.YIMING_SFX.tick();
    } else {
      panel.classList.remove("is-open");
      document.body.style.overflow = "";
      hideTimer = window.setTimeout(() => {
        if (!open) panel.hidden = true;
      }, 240);
    }
  };

  btn.addEventListener("click", () => setOpen(!open));
  panel.querySelectorAll("[data-menu-link]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = a.dataset.menuLink;
      setOpen(false);
      /* Release body scroll lock immediately before triggering smooth jump */
      requestAnimationFrame(() => navEngine?.navigateTo(targetId));
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && open) setOpen(false);
  }, { passive: true });

  return {
    close: () => setOpen(false),
    isOpen: () => open
  };
}

/* 10. Initialization */
function bootSite() {
  document.body.classList.add("is-ready");

  initInstrumentHUD();
  navEngine = initNavigationEngine();

  /* Progressive Scroll Reveal */
  const revealEls = [...document.querySelectorAll("[data-reveal]")];
  if (!reduceMotion && "IntersectionObserver" in window && revealEls.length) {
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* App Category Filter with Balanced Layout Sync */
  const appsGrid = document.getElementById("appsGrid");
  const filterBtns = [...document.querySelectorAll(".filter-chip")];
  const appCards = [...document.querySelectorAll(".app-card")];
  filterBtns.forEach((chip) => {
    chip.addEventListener("click", () => {
      window.YIMING_SFX.tick();
      pulseAtElement(chip, 0);
      const target = chip.dataset.filter;
      if (appsGrid) appsGrid.dataset.activeFilter = target;
      filterBtns.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-selected", String(active));
      });
      appCards.forEach((card) => {
        card.hidden = target !== "all" && card.dataset.cat !== target;
      });
      requestAnimationFrame(() => navEngine?.onLayoutChange());
    });
  });

  /* Theme, Language, SFX, Email Copy */
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.YIMING_SFX.tick();
      applyTheme(currentTheme === "dark" ? "light" : "dark");
      pulseAtElement(btn, 0);
    });
  });

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.YIMING_SFX.tick();
      applyLang(currentLang === "zh" ? "en" : "zh");
      pulseAtElement(btn, 0);
    });
  });

  document.querySelectorAll("[data-sfx-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => toggleSfx(btn));
  });

  document.getElementById("copyEmailBtn")?.addEventListener("click", copyEmail);

  /* Social Profile Slots */
  document.querySelectorAll("[data-social]").forEach((a) => {
    const key = a.dataset.social;
    const url = (SOCIAL_PROFILE_URLS[key] || "").trim();
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        window.YIMING_SFX.tick();
        lastToastKey = "socialPending";
        const toast = document.getElementById("signalToast");
        if (toast) toast.textContent = I18N[currentLang].socialPending;
      });
    }
  });

  const mobileMenu = initMobileMenu();

  /* Command Palette Controls & Global Ctrl+K / Cmd+K Listener */
  document.querySelectorAll("[data-open-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (mobileMenu.isOpen()) mobileMenu.close();
      openPalette();
    });
  });
  document.querySelectorAll("[data-close-cmd]").forEach((el) => {
    el.addEventListener("click", closePalette);
  });

  const cmdInput = document.getElementById("cmdInput");
  cmdInput?.addEventListener("input", () => renderPaletteList(cmdInput.value));

  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (mobileMenu.isOpen()) mobileMenu.close();
      const modal = document.getElementById("palette");
      if (modal) modal.hidden ? openPalette() : closePalette();
      return;
    }

    if (e.key === "Escape" && mobileMenu.isOpen()) {
      mobileMenu.close();
      return;
    }

    const modal = document.getElementById("palette");
    if (!modal || modal.hidden) return;

    if (e.key === "Escape") {
      closePalette();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!filteredCmds.length) return;
      selectedCmdIdx = (selectedCmdIdx + (e.key === "ArrowDown" ? 1 : -1) + filteredCmds.length) % filteredCmds.length;
      const items = document.querySelectorAll(".search-item");
      items.forEach((item, i) => {
        const active = i === selectedCmdIdx;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        if (active) item.scrollIntoView({ block: "nearest" });
      });
    } else if (e.key === "Enter" && filteredCmds[selectedCmdIdx]) {
      e.preventDefault();
      const cmd = filteredCmds[selectedCmdIdx];
      closePalette();
      cmd.action();
    }
  });

  novaController = initNovaSandbox();
  applyLang(detectLang());
  applyTheme(currentTheme);
  initDesktopOptics();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootSite, { once: true });
} else {
  bootSite();
}
