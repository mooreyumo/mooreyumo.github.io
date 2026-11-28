const byId = new Map(artworks.map(work => [work.id, work]));
const series = [
  { id: "the-party", en: "The Party", zh: "派对", cover: "d4d69a4d", detail: "67beb687", tone: "rose",
    text: ["Balloons, paper hats and a crown, held in the light of a celebration.", "气球、纸帽与一顶王冠，停在庆祝的光里。"] },
  { id: "untitled-series", en: "Memories", zh: "回忆", cover: "c4ac6fa6", detail: "51c62d30", tone: "warm",
    text: ["A carousel, a ride-on car and familiar objects, returning in a soft pink light.", "旋转木马、摇摇车与旧物，在柔和的粉色光里回到某个下午。"] },
  { id: "after-the-light", en: "After the Light", zh: "光过之后", cover: "4bc5b941", detail: "86803451", tone: "green",
    text: ["After the light falls: flowers, folded paper and the warmth left behind.", "光落下之后，花束、折纸与静物留下的余温。"] },
  { id: "still-life", en: "Still Life", zh: "静物", cover: "de3d385d", detail: "b51cd50f", tone: "ivory",
    text: ["Flowers, glassware and everyday objects, resting quietly in place.", "桌上的花、玻璃杯与日常物件，安静地待在自己的位置。"] },
];
function artSrc(work, view = "art") {
  if (view === "detail") return work.previewDetail || `art/${work.id}-detail.webp`;
  if (view === "detail-2") return work.previewDetailTwo || `art/${work.id}-detail-2.webp`;
  return work.previewSrc || `art/${work.id}.webp`;
}
const translations = {
  skip: ["Skip to content", "跳至内容"], collections: ["Collections", "作品系列"],
  gallery: ["Gallery", "作品画廊"], contact: ["Contact", "联系"],
  welcome: ["Welcome to", "欢迎来到"], heroTitle: ["MOORE YUMO", "Moore 予墨"],
  gallerySub: ["Gallery", "的画廊"],
  explore: ["Explore collections", "浏览系列"], visitGallery: ["Visit the gallery", "进入画廊"],
  installationCredit: ["Digital installation view", "数字场景 · AI 背景"],
  featuredCollection: ["Featured collection", "精选系列"], partyTitle: ["The Party", "派对"],
  partyText: ["Balloons, paper hats and a crown, held in the light of a celebration.", "气球、纸帽与一顶王冠，停在庆祝的光里。"],
  viewCollection: ["View the collection", "查看系列"], allCollections: ["All collections", "所有系列"],
  collectionsIntro: ["Explore Moore’s paintings by series.", "按系列浏览 Moore 的原作。"],
  galleryIntro: ["Available works and the archive of sold paintings.", "未售出的原作与已售作品的档案。"],
  closerLook: ["A closer look", "细看作品"], browseWorks: ["Browse available works", "浏览未售作品"],
  gallerySceneCredit: ["AI-generated scene", "AI 场景示意"],
  galleryDetails: ["Gallery Details", "画廊详情"],
  galleryDetailsIntro: ["Available works and the archive of sold paintings.", "未售出的原作与已售作品的档案。"],
  artistBio: ["Online purchase is not available yet. For acquisitions, commissions or any questions, please message Moore on Instagram, TikTok, Xiaohongshu or Douyin.", "网站暂未开放直接购买。购藏、定制或任何问题，欢迎通过 Instagram、TikTok、小红书或抖音私信作者。"],
  findMoore: ["Find Moore", "联系 Moore"], xiaohongshu: ["Xiaohongshu", "小红书"],
  douyin: ["Douyin", "抖音"], profilePending: ["Profile pending", "账号待补"],
  allStatuses: ["All works", "全部作品"],
  available: ["Available", "未售出"], sold: ["Sold", "已售出"], unknown: ["Status pending", "状态待确认"],
  inquiryTitle: ["Collect a work", "购藏咨询"], inquiryIntro: ["Choose a painting to prepare a message. Online checkout is not available yet.", "选择一幅作品生成留言。网站暂未开放直接购买。"],
  chooseWork: ["Painting", "作品"], copy: ["Copy inquiry", "复制询价留言"],
  close: ["Close", "关闭"], previous: ["Previous", "上一幅"], next: ["Next", "下一幅"],
  full: ["Full artwork", "整幅"], detail: ["Detail", "局部细节"], detailTwo: ["Detail II", "局部细节二"],
  zoom: ["Zoom in", "放大细看"], reset: ["Fit image", "恢复全图"],
  size: ["Size", "尺寸"], medium: ["Medium", "材质"], acrylic: ["Acrylic on wood", "木板丙烯"], pending: ["To be confirmed", "待确认"],
  seriesLabel: ["Series", "所属系列"], colorNote: ["Colors may vary slightly by screen.", "颜色可能因屏幕显示略有差异。"],
  workNo: ["Work", "作品"], zoomHint: ["Double-click to zoom", "双击放大"],
  inquireWork: ["Inquire about this work", "咨询这幅作品"],
  choosePlatform: ["Choose a platform", "选择平台"],
  platformFeedback: ["Message copied — paste it into the chat.", "留言已复制，粘贴到私信里即可。"],
  empty: ["No works match these filters.", "没有符合条件的作品。"],
  copied: ["Inquiry copied", "留言已复制"], manual: ["Copy the selected message", "请手动复制已选中的留言"],
};

const announcer = document.querySelector("#filter-announcement");
const card = document.querySelector("#work-card");
const dialog = document.querySelector("#art-dialog");
const dialogImage = document.querySelector("#dialog-image");
const dialogInquiry = document.querySelector("#dialog-inquiry");
const platformPanel = document.querySelector("#platform-panel");
const platformFeedback = document.querySelector("#platform-feedback");
const viewerImage = document.querySelector("#viewer-image");
const viewerZoom = document.querySelector("#viewer-zoom");
const viewButtons = [...document.querySelectorAll("[data-view]")];
const previousWork = document.querySelector("#viewer-prev");
const nextWork = document.querySelector("#viewer-next");
const inquiryWork = document.querySelector("#inquiry-work");
const copyFeedback = document.querySelector("#copy-feedback");
const inquiryFallback = document.querySelector("#inquiry-fallback");
const indexViews = [...document.querySelectorAll("[data-page]")];
const main = document.querySelector("main");
const collectionsGrid = document.querySelector("#collections-grid");
const collectionHero = document.querySelector("#collection-hero");
const collectionWorks = document.querySelector("#collection-works");
const desktopMenu = document.querySelector("#nav-drawer");
const homeRail = document.querySelector("#home-rail");
const galleryRail = document.querySelector("#gallery-rail");
const worksAvailable = document.querySelector("#works-available");
const worksSold = document.querySelector("#works-sold");
const countAvailable = document.querySelector("#count-available");
const countSold = document.querySelector("#count-sold");
const petalCanvas = document.querySelector(".hero-petals");
const featureStage = document.querySelector("#feature-stage");
const featureProgress = document.querySelector("#feature-progress");
const selectedDetails = ["4bc5b941", "67beb687", "c4ac6fa6", "de3d385d", "d4d69a4d"];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let language = "en";
let currentCollection = null;
let viewerWorks = [];
let viewerIndex = 0;
let featureWorks = [];
let featureIndex = 0;
let featureTimer = null;

const t = key => translations[key][language === "en" ? 0 : 1];
const workTitle = work => language === "en" ? work.titleEN : work.title;
const seriesTitle = id => series.find(group => group.id === id)[language];
const groupWorks = id => artworks.filter(work => work.series === id);
const availableWorks = () => artworks.filter(work => work.status === "available");
const soldWorks = () => artworks.filter(work => work.status !== "available");

function showStatus(element, status) {
  element.dataset.status = status;
  element.textContent = t(status);
}

function sizeWithInches(work) {
  const numbers = (work.size.match(/[\d.]+/g) || []).map(Number);
  if (numbers.length < 2) return work.size;
  const [height, width] = numbers;
  const inches = `${(height / 2.54).toFixed(1)} × ${(width / 2.54).toFixed(1)}`;
  return language === "en" ? `${work.size}\n${inches} in` : `${work.size}\n${inches} 英寸`;
}

function makeCard(work, inCollection = false) {
  const element = card.content.cloneNode(true);
  const button = element.querySelector("button");
  button.dataset.work = work.id;
  if (inCollection) button.classList.add("collection-work");
  const art = element.querySelector("img");
  art.src = artSrc(work);
  art.width = work.width;
  art.height = work.height;
  art.loading = "lazy";
  art.decoding = "async";
  element.querySelector(".work-title").textContent = workTitle(work);
  element.querySelector(".work-material").textContent = inCollection ? work.size : seriesTitle(work.series);
  showStatus(element.querySelector(".status"), work.status);
  return element;
}

function showGallery() {
  const available = availableWorks();
  const sold = soldWorks();
  worksAvailable.replaceChildren(...available.map(work => makeCard(work)));
  worksSold.replaceChildren(...sold.map(work => makeCard(work)));
  countAvailable.textContent = language === "en" ? `${available.length} works` : `${available.length} 幅`;
  countSold.textContent = language === "en" ? `${sold.length} works` : `${sold.length} 幅`;
  announcer.textContent = language === "en"
    ? `${artworks.length} works, ${available.length} available`
    : `共 ${artworks.length} 幅作品，${available.length} 幅未售出`;
}

function artworkImage(work, view) {
  const img = document.createElement("img");
  img.src = artSrc(work, view);
  img.alt = view === "detail" ? "" : workTitle(work);
  img.loading = "lazy";
  return img;
}

function collectionVisual(group) {
  const visual = document.createElement("div");
  visual.className = "collection-visual";
  visual.dataset.tone = group.tone;
  const cover = artworkImage(byId.get(group.cover));
  const detail = artworkImage(byId.get(group.detail), "detail");
  cover.className = "collection-cover-image";
  detail.className = "collection-detail-image";
  visual.append(cover, detail);
  return visual;
}

function collectionCard(group) {
  const link = document.createElement("a");
  link.href = `#collection/${group.id}`;
  link.className = "collection-card";
  const heading = document.createElement("h2");
  heading.textContent = group[language];
  const count = document.createElement("span");
  count.className = "collection-count";
  const length = groupWorks(group.id).length;
  count.textContent = language === "en" ? `${length} works` : `${length} 幅作品`;
  const caption = document.createElement("div");
  caption.className = "collection-caption";
  caption.append(heading, count);
  link.append(collectionVisual(group), caption);
  return link;
}

function showCollections() {
  collectionsGrid.replaceChildren(...series.map(collectionCard));
  homeRail.replaceChildren(...series.map(collectionCard));
  galleryRail.replaceChildren(...selectedDetails.map(id => {
    const work = byId.get(id);
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.work = id;
    button.dataset.initialView = "detail";
    button.className = "rail-art";
    const caption = document.createElement("span");
    caption.textContent = workTitle(work);
    button.append(artworkImage(work, "detail"), caption);
    return button;
  }));
}

/* ---- Hero falling paper strips --------------------------------------- */
if (petalCanvas) {
  const ctx = petalCanvas.getContext("2d");
  const stripColors = ["#d98fa0", "#e7b3bd", "#c9748a", "#f0cfd4", "#b96579", "#dfa5b0"];
  const rand = (min, max) => min + Math.random() * (max - min);
  let strips = [];
  let stageWidth = 0;
  let stageHeight = 0;
  let frame = null;
  let lastTime = 0;

  function newStrip(spread = false) {
    return {
      x: rand(0, stageWidth),
      y: spread ? rand(-stageHeight, stageHeight) : rand(-48, -10),
      w: rand(3.5, 8),
      h: rand(11, 24),
      angle: rand(0, Math.PI * 2),
      spin: rand(-1, 1),
      vy: rand(16, 44),
      sway: rand(6, 26),
      swaySpeed: rand(.35, 1.05),
      phase: rand(0, Math.PI * 2),
      alpha: rand(.26, .8),
      color: stripColors[Math.floor(Math.random() * stripColors.length)],
    };
  }

  function sizePetals() {
    const rect = petalCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    stageWidth = rect.width;
    stageHeight = rect.height;
    petalCanvas.width = Math.round(stageWidth * dpr);
    petalCanvas.height = Math.round(stageHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(86, Math.max(30, stageWidth / 17)));
    strips = Array.from({ length: count }, () => newStrip(true));
  }

  function drawPetals(time) {
    const dt = lastTime ? Math.min(.05, (time - lastTime) / 1000) : .016;
    lastTime = time;
    ctx.clearRect(0, 0, stageWidth, stageHeight);
    for (const strip of strips) {
      strip.y += strip.vy * dt;
      strip.angle += strip.spin * dt;
      strip.phase += strip.swaySpeed * dt;
      if (strip.y > stageHeight + 34) Object.assign(strip, newStrip());
      const x = strip.x + Math.sin(strip.phase) * strip.sway;
      ctx.save();
      ctx.translate(x, strip.y);
      ctx.rotate(strip.angle);
      ctx.globalAlpha = strip.alpha;
      ctx.fillStyle = strip.color;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(-strip.w / 2, -strip.h / 2, strip.w, strip.h, 1.4);
        ctx.fill();
      } else {
        ctx.fillRect(-strip.w / 2, -strip.h / 2, strip.w, strip.h);
      }
      ctx.restore();
    }
    frame = requestAnimationFrame(drawPetals);
  }

  function startPetals() {
    if (reduceMotion.matches || frame) return;
    lastTime = 0;
    frame = requestAnimationFrame(drawPetals);
  }
  function stopPetals() {
    if (frame) { cancelAnimationFrame(frame); frame = null; }
  }

  sizePetals();
  startPetals();
  new ResizeObserver(sizePetals).observe(petalCanvas);
  const homeView = document.querySelector('[data-page="home"]');
  if (homeView) {
    new MutationObserver(() => {
      if (homeView.hidden) stopPetals();
      else startPetals();
    }).observe(homeView, { attributes: true, attributeFilter: ["hidden"] });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopPetals();
    else startPetals();
  });
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) {
      stopPetals();
      ctx.clearRect(0, 0, stageWidth, stageHeight);
    } else {
      startPetals();
    }
  });
}

/* ---- Featured collection carousel ------------------------------------ */
function buildFeature() {
  featureWorks = groupWorks("the-party");
  featureIndex = Math.min(featureIndex, featureWorks.length - 1);
  featureStage.replaceChildren(...featureWorks.map((work, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `feature-slide${i === featureIndex ? " is-active" : ""}`;
    button.dataset.work = work.id;
    button.setAttribute("aria-label", workTitle(work));
    const img = document.createElement("img");
    img.src = artSrc(work);
    img.alt = workTitle(work);
    img.loading = "lazy";
    button.append(img);
    return button;
  }));
  featureProgress.replaceChildren(...featureWorks.map((work, i) => {
    const bar = document.createElement("button");
    bar.type = "button";
    bar.className = `feature-bar${i === featureIndex ? " is-active" : ""}`;
    bar.setAttribute("aria-label", workTitle(work));
    bar.addEventListener("click", () => { showFeature(i); startFeature(); });
    return bar;
  }));
}
function showFeature(index) {
  if (!featureWorks.length) return;
  featureIndex = (index + featureWorks.length) % featureWorks.length;
  [...featureStage.children].forEach((slide, i) => slide.classList.toggle("is-active", i === featureIndex));
  [...featureProgress.children].forEach((bar, i) => bar.classList.toggle("is-active", i === featureIndex));
}
function stopFeature() {
  if (featureTimer) { clearInterval(featureTimer); featureTimer = null; }
}
function startFeature() {
  stopFeature();
  if (reduceMotion.matches) return;
  featureTimer = setInterval(() => showFeature(featureIndex + 1), 4600);
}
const featureCarousel = document.querySelector(".feature-carousel");
if (featureCarousel) {
  featureCarousel.addEventListener("pointerenter", stopFeature);
  featureCarousel.addEventListener("pointerleave", startFeature);
}

function menuItem(label, href, image, count) {
  const link = document.createElement("a");
  link.href = href;
  link.className = "drawer-item";
  if (image) link.append(artworkImage(byId.get(image), "detail"));
  else link.classList.add("drawer-all");
  const name = document.createElement("span");
  name.textContent = label;
  const total = document.createElement("small");
  total.textContent = language === "en" ? `${count} works` : `${count} 幅`;
  link.append(name, total);
  return link;
}

function showMenu(menu) {
  document.querySelector("#drawer-title").textContent = t(menu);
  const items = menu === "collections" ? [
    menuItem(t("allCollections"), "#collections", null, artworks.length),
    ...series.map(group => menuItem(group[language], `#collection/${group.id}`, group.detail, groupWorks(group.id).length)),
  ] : [
    menuItem(t("allStatuses"), "#gallery", null, artworks.length),
    menuItem(t("available"), "#gallery/available", "d4d69a4d", availableWorks().length),
    menuItem(t("sold"), "#gallery/sold", "de3d385d", soldWorks().length),
  ];
  document.querySelector("#drawer-items").replaceChildren(...items);
  desktopMenu.showModal();
}

for (const link of document.querySelectorAll("[data-menu]")) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showMenu(link.dataset.menu);
  });
}
desktopMenu.addEventListener("click", event => {
  const link = event.target.closest(".drawer-item");
  if (link) {
    desktopMenu.close();
    if (location.hash === link.hash) openPage(true);
  } else if (event.target === desktopMenu &&
    event.clientX < desktopMenu.getBoundingClientRect().left) desktopMenu.close();
});

for (const rail of [homeRail, galleryRail]) {
  const buttons = [...document.querySelectorAll(`[aria-controls="${rail.id}"]`)];
  let dragOrigin = null;
  let dragged = false;
  const checkEnds = () => {
    buttons[0].disabled = rail.scrollLeft <= 2;
    buttons[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  };
  rail.addEventListener("scroll", checkEnds, { passive: true });
  new ResizeObserver(checkEnds).observe(rail);
  new MutationObserver(checkEnds).observe(rail, { childList: true });
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const item = rail.querySelector(":scope > *");
      const gap = parseFloat(getComputedStyle(rail).columnGap);
      const distance = (item.getBoundingClientRect().width + gap) * Number(button.dataset.slide);
      rail.scrollBy({ left: distance, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }
  rail.addEventListener("dragstart", event => event.preventDefault());
  rail.addEventListener("pointerdown", event => {
    dragged = false;
    if (event.pointerType === "mouse" && event.button === 0) {
      dragOrigin = { x: event.clientX, scroll: rail.scrollLeft };
    }
  });
  rail.addEventListener("pointermove", event => {
    if (!dragOrigin) return;
    const distance = event.clientX - dragOrigin.x;
    if (!dragged && Math.abs(distance) < 8) return;
    if (!dragged) rail.setPointerCapture(event.pointerId);
    dragged = true;
    rail.classList.add("is-dragging");
    rail.scrollLeft = dragOrigin.scroll - distance;
  });
  const stopDrag = () => {
    dragOrigin = null;
    rail.classList.remove("is-dragging");
  };
  rail.addEventListener("pointerup", stopDrag);
  rail.addEventListener("pointercancel", stopDrag);
  rail.addEventListener("pointerleave", () => { if (!dragged) stopDrag(); });
  rail.addEventListener("click", event => {
    if (!dragged) return;
    event.preventDefault();
    event.stopPropagation();
    dragged = false;
  }, true);
}

function showSeries(group) {
  const copy = document.createElement("div");
  copy.className = "collection-hero-copy";
  const heading = document.createElement("h1");
  heading.id = "collection-title";
  heading.textContent = group[language];
  const description = document.createElement("p");
  description.textContent = group.text[language === "en" ? 0 : 1];
  copy.append(heading, description);
  collectionHero.replaceChildren(copy, collectionVisual(group));
  collectionWorks.replaceChildren(...groupWorks(group.id).map(work => makeCard(work, true)));
}

function setZoom(zoomed) {
  viewerImage.classList.toggle("is-zoomed", zoomed);
  viewerZoom.setAttribute("aria-pressed", String(zoomed));
  viewerZoom.textContent = t(zoomed ? "reset" : "zoom");
  viewerImage.scrollLeft = (viewerImage.scrollWidth - viewerImage.clientWidth) / 2;
  viewerImage.scrollTop = (viewerImage.scrollHeight - viewerImage.clientHeight) / 2;
}

function setImage(view) {
  const work = viewerWorks[viewerIndex];
  const detail = view !== "art";
  dialogImage.width = detail ? work.detailSize : work.width;
  dialogImage.height = detail ? work.detailSize : work.height;
  dialogImage.src = artSrc(work, view);
  dialogImage.alt = detail ? `${workTitle(work)} · ${t(view === "detail-2" ? "detailTwo" : "detail")}` : workTitle(work);
  for (const button of viewButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.view === view));
  }
  setZoom(false);
}

function resetPlatformPanel() {
  platformPanel.hidden = true;
  dialogInquiry.setAttribute("aria-expanded", "false");
  platformFeedback.textContent = "";
}

function showWork(index) {
  if (index < 0 || index >= viewerWorks.length) return;
  viewerIndex = index;
  const work = viewerWorks[index];
  for (const button of viewButtons) {
    const view = button.dataset.view;
    button.hidden = view === "detail-2" && !work.secondDetail;
    if (!button.hidden) button.querySelector("img").src = artSrc(work, view);
  }
  setImage("art");
  resetPlatformPanel();
  const number = String(index + 1).padStart(2, "0");
  document.querySelector("#viewer-counter").textContent = `${number} / ${String(viewerWorks.length).padStart(2, "0")}`;
  document.querySelector("#dialog-index").textContent = `${t("workNo")} ${number}`;
  dialog.querySelector(".stage-art").title = t("zoomHint");
  document.querySelector("#dialog-series").textContent = seriesTitle(work.series);
  document.querySelector("#dialog-series-detail").textContent = seriesTitle(work.series);
  document.querySelector("#dialog-title").textContent = workTitle(work);
  const original = document.querySelector("#dialog-original");
  original.textContent = language === "en" ? work.title : work.titleEN;
  original.lang = language === "en" ? "zh-CN" : "en";
  document.querySelector("#dialog-size").textContent = sizeWithInches(work);
  document.querySelector("#dialog-medium").textContent = work.medium ? t("acrylic") : t("pending");
  showStatus(document.querySelector("#dialog-status"), work.status);
  dialogInquiry.hidden = work.status !== "available";
  previousWork.disabled = index === 0;
  nextWork.disabled = index === viewerWorks.length - 1;
  dialog.querySelector(".dialog-layout").scrollTop = 0;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-work]");
  if (!button) return;
  const selectedWork = byId.get(button.dataset.work);
  if (button.classList.contains("hero-slide") || worksAvailable.contains(button)) viewerWorks = availableWorks();
  else if (worksSold.contains(button)) viewerWorks = soldWorks();
  else if (galleryRail.contains(button)) viewerWorks = selectedDetails.map(id => byId.get(id));
  else viewerWorks = groupWorks(selectedWork.series);
  showWork(viewerWorks.findIndex(work => work.id === button.dataset.work));
  dialog.showModal();
  if (button.dataset.initialView) setImage(button.dataset.initialView);
});
previousWork.addEventListener("click", () => showWork(viewerIndex - 1));
nextWork.addEventListener("click", () => showWork(viewerIndex + 1));
viewButtons.forEach(button => button.addEventListener("click", () => setImage(button.dataset.view)));
viewerZoom.addEventListener("click", () => setZoom(!viewerImage.classList.contains("is-zoomed")));
dialog.querySelector(".stage-art").addEventListener("dblclick", () => setZoom(!viewerImage.classList.contains("is-zoomed")));
dialog.addEventListener("keydown", event => {
  if (viewerImage.classList.contains("is-zoomed")) return;
  if (event.key === "ArrowLeft") showWork(viewerIndex - 1);
  if (event.key === "ArrowRight") showWork(viewerIndex + 1);
});

function clearInquiryFeedback() {
  copyFeedback.textContent = "";
  inquiryFallback.hidden = true;
}

dialogInquiry.addEventListener("click", () => {
  const opening = platformPanel.hidden;
  platformPanel.hidden = !opening;
  dialogInquiry.setAttribute("aria-expanded", String(opening));
  if (opening) platformPanel.querySelector(".platform-link").focus({ preventScroll: true });
});

for (const link of platformPanel.querySelectorAll(".platform-link")) {
  link.addEventListener("click", async () => {
    const work = viewerWorks[viewerIndex];
    const title = workTitle(work);
    const message = language === "en"
      ? `Hello Moore, I’m interested in “${title}” (${work.size}). Could you share its current availability, price, and delivery options? Thank you!`
      : `你好 Moore，我想了解《${title}》（${work.size}）目前是否可以购藏，以及价格和配送方式。谢谢！`;
    try {
      await navigator.clipboard.writeText(message);
      platformFeedback.textContent = t("platformFeedback");
    } catch {
      platformFeedback.textContent = "";
    }
  });
}

inquiryWork.addEventListener("change", clearInquiryFeedback);
document.querySelector("#copy-inquiry").addEventListener("click", async () => {
  const work = byId.get(inquiryWork.value);
  const title = workTitle(work);
  const message = language === "en"
    ? `Hello Moore, I’m interested in “${title}” (${work.size}). Could you share its current availability, price, and delivery options? Thank you!`
    : `你好 Moore，我想了解《${title}》（${work.size}）目前是否可以购藏，以及价格和配送方式。谢谢！`;
  try {
    await navigator.clipboard.writeText(message);
    copyFeedback.textContent = t("copied");
  } catch {
    inquiryFallback.value = message;
    inquiryFallback.hidden = false;
    inquiryFallback.select();
    copyFeedback.textContent = t("manual");
  }
});

const languageButton = document.querySelector("#language");
function renderLanguage() {
  const english = language === "en";
  document.documentElement.lang = english ? "en" : "zh-CN";
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = t(element.dataset.i18n);
  }
  document.querySelector(".hero-name").textContent = english ? "MOORE YUMO" : "Moore 予墨";
  document.querySelector(".hero-sub").textContent = english ? "Gallery" : "的画廊";
  languageButton.textContent = english ? "中文" : "EN";
  languageButton.lang = english ? "zh-CN" : "en";
  buildFeature();
  showFeature(featureIndex);
  updateAriaLabels();
  showGallery();
  showCollections();
  if (currentCollection) showSeries(currentCollection);
  const selected = inquiryWork.value;
  inquiryWork.replaceChildren(...availableWorks().map(work => new Option(workTitle(work), work.id)));
  if (selected) inquiryWork.value = selected;
  clearInquiryFeedback();
  resetPlatformPanel();
}

function updateAriaLabels() {
  const english = language === "en";
  document.querySelector("nav").setAttribute("aria-label", english ? "Main navigation" : "主导航");
  document.querySelector(".viewer-nav").setAttribute("aria-label", english ? "Browse artwork" : "切换作品");
  document.querySelector(".viewer-thumbs").setAttribute("aria-label", english ? "Artwork views" : "画作视图");
}

languageButton.addEventListener("click", () => {
  language = language === "en" ? "zh" : "en";
  renderLanguage();
});

function openPage(shouldFocus = false) {
  const [hash, id] = location.hash.slice(1).split("/");
  const requested = { works: "gallery", collect: "contact" }[hash] || hash;
  currentCollection = requested === "collection" ? series.find(group => group.id === id) : null;
  const page = currentCollection ? "collection" :
    ["collections", "gallery", "contact"].includes(requested) ? requested : "home";
  for (const view of indexViews) view.hidden = view.dataset.page !== page;
  for (const link of document.querySelectorAll("[data-nav]")) {
    if (link.dataset.nav === (page === "collection" ? "collections" : page)) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (currentCollection) showSeries(currentCollection);
  if (shouldFocus) {
    if (page === "gallery" && (id === "available" || id === "sold")) {
      document.querySelector(id === "sold" ? "#group-sold" : "#group-available").scrollIntoView();
    } else {
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
}
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", () => openPage(true));
renderLanguage();
openPage();
startFeature();
