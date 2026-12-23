const appRoot = document.querySelector("#app");
const emptyMessage = "ยังไม่มีข้อมูล";
const iconPaths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cards: '<rect x="4" y="4" width="13" height="16" rx="2"/><path d="M8 2h10a2 2 0 0 1 2 2v12M7 9h7M7 13h7"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="m15 18-6-6 6-6M9 12h11"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.spark}</svg>`;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function routeFromHash() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts[0] === "card" && /^\d{2}$/.test(parts[1] || "")) return { page: "detail", cardId: parts[1] };
  if (["gallery", "scan"].includes(parts[0])) return { page: parts[0] };
  return { page: "home" };
}

function pageUrl(page, id) {
  return id ? `#/card/${id}` : `#/${page}`;
}

function navigate(page, id) {
  const next = pageUrl(page, id);
  if (location.hash === next) render();
  else location.hash = next;
}

function isActive(page, route) {
  const active = page === route.page || (page === "gallery" && route.page === "detail");
  return active ? ' aria-current="page"' : "";
}

function navLink(page, label, iconName, route, cls = "nav-link") {
  return `<a class="${cls}" href="${pageUrl(page)}"${isActive(page, route)}>${icon(iconName)}<span>${label}</span></a>`;
}

function imageBlock(card, kind, className = "card-art") {
  const isTag = kind === "tag";
  const src = isTag ? card.tagImage : card.contentImage;
  const label = isTag ? "ภาพ Tag Card" : "ภาพ In-card";
  const fallback = isTag ? "Tag Card" : "In-card";
  return `<div class="${className}" aria-label="${label} ${card.id}">
    <img src="${escapeHtml(src)}" alt="${label} หมายเลข ${card.id}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false" />
    <div class="card-placeholder" hidden aria-hidden="true"><span class="placeholder-frame"></span><span class="placeholder-copy"><b>${card.id}</b><small>ยังไม่ได้เพิ่มภาพ ${fallback}</small></span></div>
  </div>`;
}

function header(route) {
  return `<header class="site-header"><div class="header-inner">
    <button class="brand-button" data-action="home" aria-label="กลับหน้าแรก"><span class="brand-mark" aria-hidden="true">✦</span><span class="brand-name">โอมจงมู...สาธุ 99<small>AR CARD COLLECTION</small></span></button>
    <nav class="desktop-nav" aria-label="เมนูหลัก">${navLink("home", "หน้าแรก", "home", route)}${navLink("gallery", "คลังการ์ด", "cards", route)}${navLink("scan", "สแกน AR", "scan", route)}</nav>
  </div></header>`;
}

function footerNav(route) {
  return `<nav class="bottom-nav" aria-label="เมนูหลัก">${navLink("home", "หน้าแรก", "home", route, "")}${navLink("gallery", "คลังการ์ด", "cards", route, "")}${navLink("scan", "สแกน AR", "scan", route, "")}</nav>`;
}

function shell(content, route) {
  return `<div class="app-shell">${header(route)}<main class="main-content">${content}<footer class="site-footer">โอมจงมู...สาธุ 99 · AR Card Collection<br />แสดงเฉพาะรายละเอียดที่มีในข้อมูลการ์ด</footer></main>${footerNav(route)}</div>`;
}

function homePage(cards) {
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy"><p class="hero-kicker">✦ คลังการ์ด AR · ไพ่แห่งสายมู</p><h1 class="hero-title" id="hero-title">โอมจงมู<span>...สาธุ 99</span></h1>
      <p class="hero-description">เปิดคลังการ์ด แล้วใช้กล้องสแกน Tag Card เพื่อเผยภาพ In-card และรายละเอียดของการ์ดใบนั้น</p>
      <div class="hero-actions"><a class="button button-primary" href="${pageUrl("gallery")}">${icon("cards")}เข้าสู่คลังการ์ด</a><a class="button button-secondary" href="${pageUrl("scan")}">${icon("scan")}เริ่มสแกน AR</a></div>
      <div class="hero-stats"><div class="stat-chip"><span class="stat-number">${cards.length.toString().padStart(2, "0")}</span><span class="stat-label">การ์ดใน<br />คอลเลกชัน</span></div><div class="stat-chip"><span class="stat-number">AR</span><span class="stat-label">สแกนด้วย<br />กล้องมือถือ</span></div></div>
    </div>
    <div class="hero-art" aria-hidden="true"><div class="mystic-seal"><span class="seal-spark one">✧</span><span class="seal-spark two">✦</span><span class="seal-spark three">·</span><span class="seal-core">☼</span></div></div>
  </section>
  <section class="home-sections" aria-label="วิธีใช้งาน">
    <article class="feature-card"><span class="feature-icon">${icon("cards")}</span><div><h3>สำรวจคลังการ์ด</h3><p>เลือกดู Tag Card ทั้ง 10 ใบ และเปิดหน้ารายละเอียดเพื่อดูภาพ In-card</p></div></article>
    <article class="feature-card"><span class="feature-icon">${icon("scan")}</span><div><h3>สแกนการ์ดจริง</h3><p>เปิดกล้องหลัง แล้วยก Tag Card เข้าในกรอบเพื่อแสดงภาพด้านใน</p></div></article>
  </section>`;
}

function galleryPage(cards) {
  const collection = cards.map((card) => `<article class="collection-card">
    <a class="card-art-wrap" href="${pageUrl("detail", card.id)}" aria-label="ดูรายละเอียดการ์ดหมายเลข ${card.id}">
      ${imageBlock(card, "tag")}<span class="image-kind">TAG CARD · ${card.id}</span>
    </a>
    <div class="collection-meta"><div><strong>การ์ดหมายเลข ${card.id}</strong><div class="card-meta-sub">${card.title ? escapeHtml(card.title) : "ยังไม่มีชื่อการ์ด"}</div></div><a class="button button-quiet" href="${pageUrl("detail", card.id)}" aria-label="รายละเอียดการ์ด ${card.id}">${icon("arrow")}</a></div>
  </article>`).join("");
  return `<section aria-labelledby="gallery-title"><div class="section-head"><div><p class="section-kicker">COLLECTION</p><h1 class="section-title" id="gallery-title">คลังการ์ด</h1><p class="section-copy">เลือกการ์ดเพื่อดูภาพ In-card และรายละเอียดที่มี</p></div><a class="button button-secondary" href="${pageUrl("scan")}">${icon("scan")}สแกน AR</a></div>
    <div class="gallery-toolbar"><span class="count-label">การ์ดทั้งหมด <strong>${cards.length} ใบ</strong></span><span class="count-label">เรียงตามหมายเลข</span></div>
    <div class="card-grid">${collection}</div>
  </section>`;
}

function dataSection(title, value) {
  return `<section class="data-card"><h3>${title}</h3><p class="${value ? "" : "empty-copy"}">${value ? escapeHtml(value) : emptyMessage}</p></section>`;
}

function detailPage(card, cards) {
  if (!card) return `<section class="setup-notice"><h2>ไม่พบการ์ดนี้</h2><p>หมายเลขการ์ดที่เปิดไม่มีอยู่ในคลัง</p><a href="${pageUrl("gallery")}">กลับไปคลังการ์ด</a></section>`;
  return `<section aria-labelledby="detail-heading"><p class="section-kicker">CARD DETAIL</p><div class="detail-layout">
    <div class="detail-art">${imageBlock(card, "content")}<span class="image-kind">IN-CARD · ${card.id}</span></div>
    <div class="detail-info"><div class="detail-title-row"><h1 class="detail-title" id="detail-heading">${card.title ? escapeHtml(card.title) : "การ์ดหมายเลข " + card.id}</h1><span class="detail-id">NO. ${card.id}</span></div>
      ${dataSection("ประเภทการ์ด", card.category)}${dataSection(card.skillName || "สกิล", card.skillDescription)}${dataSection("วิธีใช้งาน", card.usage)}${card.additionalInfo ? dataSection("ข้อมูลเพิ่มเติม", card.additionalInfo) : ""}
      <div class="detail-tag">${imageBlock(card, "tag")}<div><div class="detail-tag-label">ภาพหน้าการ์ดสำหรับตรวจจับ</div><div class="detail-tag-name">Tag Card · ${card.id}</div></div></div>
      <div class="detail-actions"><a class="button button-secondary" href="${pageUrl("gallery")}">${icon("back")}กลับคลังการ์ด</a><a class="button button-primary" href="${pageUrl("scan")}">${icon("scan")}สแกน AR</a></div>
    </div>
  </div></section>`;
}

function scannerPage(cards) {
  return `<section class="scanner-intro"><p class="section-kicker">IMAGE TARGET SCANNER</p><h1 class="page-heading">สแกนการ์ด AR</h1><p class="page-intro">เลือกการ์ดที่ถืออยู่ แล้วจัดการ์ดจริงให้ตรงกับภาพจางๆ บนหน้าจอ เมื่อกล้องจับภาพได้ In-card จะปรากฏทับบนการ์ด</p></section>
    <div id="scanner-content"><div class="setup-notice"><h2>กำลังตรวจสอบระบบสแกน…</h2><p>กล้องจะยังไม่เปิดจนกว่าจะกดปุ่มเริ่มสแกน</p></div></div>`;
}

function scanMarkup(cards) {
  const selected = cards[0];
  const picker = cards.map((card) => `<button class="scan-card-choice${card.id === selected?.id ? " is-selected" : ""}" type="button" data-scan-card-id="${card.id}" aria-pressed="${card.id === selected?.id}" aria-label="เลือก Tag Card หมายเลข ${card.id}"><img src="${escapeHtml(card.tagImage)}" alt="" loading="lazy" /><span>${card.id}</span></button>`).join("");
  return `<div class="scan-card-picker" aria-label="เลือกการ์ดสำหรับจัดตำแหน่ง"><span class="scan-picker-label">เลือกการ์ดที่กำลังจะสแกน</span><div class="scan-card-choices">${picker}</div></div>
    <div class="scanner-layout"><div class="scanner-panel"><div class="scan-stage" id="scan-stage"><div id="ar-scene-mount" aria-hidden="true"></div><div class="scan-card-guide" id="scan-card-guide" aria-hidden="true"><img id="scan-tag-ghost" src="${escapeHtml(selected?.tagImage || "")}" alt="" /><div class="scan-frame"></div></div><div class="scan-guide" id="scan-guide">ภาพจางคือแนววาง Tag Card</div></div>
      <div class="scanner-controls"><div class="scan-status" id="scan-status" role="status" data-kind="info"><span class="status-dot" aria-hidden="true"></span><span id="scan-status-text">เตรียมระบบสแกน…</span></div>
        <div class="scan-buttons"><button class="button button-primary" id="scan-start" type="button" disabled>${icon("scan")}เปิดกล้อง</button><button class="button button-secondary" id="scan-stop" type="button" disabled>${icon("close")}ปิดกล้อง</button></div><div id="scan-result"></div>
      </div>
    </div><aside class="scanner-side"><p class="scanner-notes">ระบบติดตามครั้งละ 1 ใบ หากเปลี่ยนการ์ด ให้นำใบเดิมออกจากกรอบแล้วสแกนใบใหม่</p><p class="scanner-notes">กล้องต้องใช้ผ่าน HTTPS หรือ localhost และต้องอนุญาตกล้องในเบราว์เซอร์</p><p class="scanner-notes"><a href="${pageUrl("gallery")}">กลับไปคลังการ์ด</a></p></aside></div>`;
}

let cardData = { cards: [], ar: {} };
let scanSession = null;
let renderCounter = 0;

async function loadCardData() {
  try {
    const response = await fetch(new URL("../data/cards.json", import.meta.url), { cache: "no-store" });
    if (!response.ok) throw new Error(`cards.json returned ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Could not load card data", error);
    return { cards: [], ar: {} };
  }
}

async function render() {
  const renderId = ++renderCounter;
  const route = routeFromHash();
  if (scanSession && route.page !== "scan") await stopScanSession();
  if (renderId !== renderCounter) return;
  const cards = cardData.cards || [];
  let content = "";
  if (route.page === "gallery") content = galleryPage(cards);
  else if (route.page === "detail") content = detailPage(cards.find((item) => item.id === route.cardId), cards);
  else if (route.page === "scan") content = scannerPage(cards);
  else content = homePage(cards);
  appRoot.innerHTML = shell(content, route);
  if (route.page === "scan") prepareScanner(renderId);
}

function setScanStatus(message, kind = "info") {
  const status = document.querySelector("#scan-status");
  const text = document.querySelector("#scan-status-text");
  if (!status || !text) return;
  status.dataset.kind = kind;
  text.textContent = message;
}

function setScannerControls({ canStart = false, running = false, disabled = false } = {}) {
  const start = document.querySelector("#scan-start");
  const stop = document.querySelector("#scan-stop");
  if (start) start.disabled = disabled || !canStart || running;
  if (stop) stop.disabled = disabled || !running;
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = [...document.scripts].find((script) => script.src === src);
    if (existing?.dataset.loaded === "true") return resolve();
    const script = existing || document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => { script.dataset.loaded = "true"; resolve(); };
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    if (!existing) document.head.append(script);
  });
}

async function fileExists(url) {
  try {
    const response = await fetch(url, { method: "HEAD", cache: "no-store" });
    return response.ok;
  } catch { return false; }
}

async function getImageRatio(url, fallback = 3281 / 2344) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalHeight / img.naturalWidth || fallback);
    img.onerror = () => resolve(fallback);
    img.src = url;
  });
}

function showScanResult(card) {
  const result = document.querySelector("#scan-result");
  if (!result) return;
  result.innerHTML = `<div class="scan-result">${imageBlock(card, "content")}<div><h2 class="scan-result-title">${card.title ? escapeHtml(card.title) : `การ์ดหมายเลข ${card.id}`}</h2><p class="scan-result-copy">พบ Tag Card · ${card.id}</p></div><a class="button button-quiet" href="${pageUrl("detail", card.id)}" aria-label="ดูรายละเอียดการ์ด ${card.id}">${icon("arrow")}</a></div>`;
}

function updateScanGuide(cardId) {
  const card = cardData.cards.find((item) => item.id === cardId);
  if (!card) return;
  const ghost = document.querySelector("#scan-tag-ghost");
  if (ghost) ghost.src = card.tagImage;
  document.querySelectorAll("[data-scan-card-id]").forEach((button) => {
    const selected = button.dataset.scanCardId === cardId;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function mapCameraError(error) {
  const name = error?.name || error?.message || "";
  if (!window.isSecureContext) return "ต้องเปิดเว็บไซต์ผ่าน HTTPS หรือ localhost ก่อนจึงจะใช้กล้องได้";
  if (name.includes("NotAllowed") || name.includes("Permission")) return "ยังไม่ได้รับอนุญาตให้ใช้กล้อง เปิดการตั้งค่าเว็บไซต์ในเบราว์เซอร์แล้วอนุญาตกล้อง จากนั้นลองอีกครั้ง";
  if (name.includes("NotFound")) return "ไม่พบกล้องที่ใช้งานได้บนอุปกรณ์นี้";
  if (name.includes("NotReadable") || name.includes("TrackStart")) return "กล้องอาจกำลังถูกใช้งานโดยแอปอื่น ลองปิดแอปนั้นแล้วเปิดสแกนอีกครั้ง";
  return "เปิดกล้องไม่สำเร็จ ตรวจสอบสิทธิ์กล้องและลองใช้เบราว์เซอร์รุ่นล่าสุด";
}

async function prepareScanner(renderId) {
  const host = document.querySelector("#scanner-content");
  if (!host) return;
  const targetUrl = new URL(cardData.ar.targetFile || "./assets/targets.mind", document.baseURI);
  const targetAvailable = await fileExists(targetUrl.href);
  if (renderId !== renderCounter || !document.querySelector("#scanner-content")) return;
  if (!targetAvailable) {
    host.innerHTML = `<section class="setup-notice"><h2>ยังไม่มีฐานข้อมูล AR</h2><p>ต้องคอมไพล์ภาพ Tag Card ทั้ง 10 ใบเป็นไฟล์ <code>targets.mind</code> ก่อน ระบบยังไม่สามารถตรวจจับการ์ดได้</p><a href="./tools/compile-targets.html">เปิดเครื่องมือคอมไพล์ในเบราว์เซอร์</a></section>`;
    return;
  }
  if (!window.isSecureContext) {
    setScanStatus("กล้องต้องเปิดผ่าน HTTPS หรือ localhost", "error");
    host.innerHTML = scanMarkup(cardData.cards || []);
    setScanStatus("กล้องต้องเปิดผ่าน HTTPS หรือ localhost", "error");
    return;
  }
  host.innerHTML = scanMarkup(cardData.cards || []);
  setScanStatus("กำลังโหลดระบบสแกน…", "info");
  try {
    const aframeUrl = "https://aframe.io/releases/1.6.0/aframe.min.js";
    const mindarUrl = "https://cdn.jsdelivr.net/npm/mind-ar@1.2.5/dist/mindar-image-aframe.prod.js";
    await loadScript(aframeUrl);
    await loadScript(mindarUrl);
    if (renderId !== renderCounter || !document.querySelector("#ar-scene-mount")) return;
    await mountARScene(targetUrl.href);
  } catch (error) {
    console.error("Scanner libraries failed to load", error);
    setScanStatus("โหลดไลบรารี AR ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตแล้วเปิดหน้านี้อีกครั้ง", "error");
    setScannerControls({ disabled: true });
  }
}

async function mountARScene(targetUrl) {
  const mount = document.querySelector("#ar-scene-mount");
  const targetMap = cardData.ar.targetIndexToCardId || {};
  const cardsByIndex = Object.entries(targetMap).map(([index, id]) => ({ index: Number(index), card: cardData.cards.find((item) => item.id === id) })).filter((entry) => entry.card).sort((a, b) => a.index - b.index);
  const contentCards = await Promise.all(cardsByIndex.map(async ({ index, card }) => ({ index, card, contentUrl: new URL(card.contentImage, document.baseURI).href, ratio: await getImageRatio(new URL(card.contentImage, document.baseURI).href) })));
  const assets = contentCards.map(({ card, contentUrl }) => `<img id="in-card-${card.id}" src="${escapeHtml(contentUrl)}" crossorigin="anonymous" />`).join("");
  const targets = contentCards.map(({ index, card, ratio }) => `<a-entity id="target-${card.id}" mindar-image-target="targetIndex: ${index}"><a-plane src="#in-card-${card.id}" width="1" height="${ratio.toFixed(4)}" position="0 0 0.01" material="shader: flat; side: double"></a-plane></a-entity>`).join("");
  const scene = document.createElement("a-scene");
  scene.setAttribute("mindar-image", `imageTargetSrc: ${targetUrl}; autoStart: false; uiScanning: false; maxTrack: 1;`);
  scene.setAttribute("embedded", "");
  scene.setAttribute("color-space", "sRGB");
  scene.setAttribute("renderer", "alpha: true, colorManagement: true, physicallyCorrectLights");
  scene.style.background = "transparent";
  scene.setAttribute("vr-mode-ui", "enabled: false");
  scene.setAttribute("device-orientation-permission-ui", "enabled: false");
  scene.innerHTML = `<a-assets timeout="30000">${assets}</a-assets><a-camera position="0 0 0" look-controls="enabled: false"></a-camera>${targets}`;
  mount.replaceChildren(scene);
  const ready = scene.hasLoaded ? Promise.resolve() : new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("AR scene timed out")), 30000);
    scene.addEventListener("loaded", () => { clearTimeout(timer); resolve(); }, { once: true });
    scene.addEventListener("error", () => { clearTimeout(timer); reject(new Error("AR scene failed to load")); }, { once: true });
  });
  await ready;
  if (scene.systems?.["mindar-image-system"] == null) throw new Error("MindAR image system is unavailable");
  const session = { scene, system: scene.systems["mindar-image-system"], running: false, activeCardId: null, handlers: [] };
  scanSession = session;
  scene.addEventListener("arReady", () => {
    if (scanSession !== session) return;
    ensureCameraFeedVisible(scene);
    session.running = true;
    document.querySelector("#scan-stage")?.setAttribute("data-active", "true");
    setScanStatus("กล้องพร้อมแล้ว ยก Tag Card ให้อยู่ในกรอบ", "success");
    setScannerControls({ canStart: false, running: true });
  });
  scene.addEventListener("arError", (event) => {
    if (scanSession !== session) return;
    session.running = false;
    setScanStatus(mapCameraError(event.detail?.error || event.detail), "error");
    setScannerControls({ canStart: true, running: false });
  });
  contentCards.forEach(({ index, card }) => {
    const target = scene.querySelector(`#target-${card.id}`);
    if (!target) return;
    const found = () => {
      if (scanSession !== session || !session.running || session.activeCardId === card.id) return;
      session.activeCardId = card.id;
      updateScanGuide(card.id);
      document.querySelector("#scan-stage")?.setAttribute("data-target-found", "true");
      setScanStatus(`ตรวจพบ Tag Card หมายเลข ${card.id}`, "success");
      showScanResult(card);
    };
    const lost = () => {
      if (scanSession !== session || !session.running || session.activeCardId !== card.id) return;
      session.activeCardId = null;
      document.querySelector("#scan-stage")?.removeAttribute("data-target-found");
      const result = document.querySelector("#scan-result");
      if (result) result.innerHTML = "";
      setScanStatus("ไม่พบการ์ดในกรอบแล้ว ยก Tag Card กลับเข้ามาเพื่อสแกนต่อ", "info");
    };
    target.addEventListener("targetFound", found);
    target.addEventListener("targetLost", lost);
    session.handlers.push(() => { target.removeEventListener("targetFound", found); target.removeEventListener("targetLost", lost); });
  });
  setScanStatus("ระบบพร้อม กดเปิดกล้องเพื่อเริ่มสแกน", "info");
  setScannerControls({ canStart: true, running: false });
}

function ensureCameraFeedVisible(scene) {
  const video = scene.querySelector("video");
  if (!video) {
    console.warn("MindAR started without a camera video element");
    return;
  }
  video.classList.add("ar-camera-feed");
  video.autoplay = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
}

async function startScanner() {
  if (!scanSession || scanSession.running) return;
  if (!navigator.mediaDevices?.getUserMedia) {
    setScanStatus("เบราว์เซอร์นี้ไม่รองรับการเปิดกล้อง กรุณาใช้ Chrome หรือ Safari รุ่นล่าสุด", "error");
    return;
  }
  setScanStatus("กำลังขออนุญาตกล้อง…", "info");
  setScannerControls({ canStart: false, running: false, disabled: true });
  try {
    await scanSession.system.start();
    if (scanSession && !scanSession.running) {
      ensureCameraFeedVisible(scanSession.scene);
      scanSession.running = true;
      document.querySelector("#scan-stage")?.setAttribute("data-active", "true");
      setScanStatus("กล้องกำลังทำงาน ยก Tag Card ให้อยู่ในกรอบ", "success");
      setScannerControls({ canStart: false, running: true });
    }
  } catch (error) {
    console.error("Camera start failed", error);
    setScanStatus(mapCameraError(error), "error");
    setScannerControls({ canStart: true, running: false });
  }
}

async function stopScanSession() {
  const session = scanSession;
  if (!session) return;
  scanSession = null;
  session.handlers.forEach((remove) => remove());
  try { await session.system.stop(); } catch (error) { console.warn("AR stop reported an error", error); }
  session.scene.remove();
}

appRoot.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "home") navigate("home");
  const selectedCardId = event.target.closest("[data-scan-card-id]")?.dataset.scanCardId;
  if (selectedCardId) updateScanGuide(selectedCardId);
  if (event.target.closest("#scan-start")) startScanner();
  if (event.target.closest("#scan-stop")) {
    const session = scanSession;
    if (session) {
      session.running = false;
      session.activeCardId = null;
      document.querySelector("#scan-stage")?.removeAttribute("data-target-found");
      document.querySelector("#scan-result")?.replaceChildren();
      document.querySelector("#scan-stage")?.removeAttribute("data-active");
      session.system.stop().catch((error) => console.warn("Could not stop scanner", error));
      setScanStatus("กล้องปิดแล้ว กดเปิดกล้องเพื่อสแกนอีกครั้ง", "info");
      setScannerControls({ canStart: true, running: false });
    }
  }
});

window.addEventListener("hashchange", render);
cardData = await loadCardData();
await render();
