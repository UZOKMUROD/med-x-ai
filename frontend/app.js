/* ═══════════════════════════════════════════════════════════════════════
   Med-x AI — terminal mantiqi
   Backend: FastAPI (main.py) — GET /health, GET /diseases, GET /data/...,
            POST /{id}  →  javob har doim JPEG rasm.
   ═══════════════════════════════════════════════════════════════════════ */
(() => {
"use strict";

/* ── 1. API manzili ──────────────────────────────────────────────────── */
const FALLBACK_API = "http://localhost:6767";
const qs = new URLSearchParams(location.search);
let API = (qs.get("api") || "").replace(/\/+$/, "");

/* ── 2. Tarjimalar ───────────────────────────────────────────────────── */
const I18N = {
  uz: {
    "html.lang": "uz",
    "doc.title": "Med-x AI — Tibbiy tasvir tahlili terminali",
    "brand.sub": "Tibbiy tasvir tahlili terminali",
    "top.engine": "Tahlil yadrosi",
    "top.models": "faol model",
    "conn.pending": "Ulanmoqda",
    "conn.online": "Ulangan",
    "conn.offline": "Aloqa yo'q",
    "conn.busy": "Band",
    "registry.title": "Registr",
    "registry.source": "Manba",
    "stage.empty": "Kasallik turini tanlang",
    "stage.emptyMeta": "Chap ustundan registr yozuvini belgilang",
    "stage.needImage": "Tahlil uchun tasvir yuklang",
    "vp.dropTitle": "Tasvirni shu yerga tashlang",
    "vp.dropSub": "yoki fayl tanlang · Ctrl + V bilan qo'ying",
    "vp.pick": "Fayl tanlash",
    "vp.lockedTitle": "Model ishlab chiqilmoqda",
    "vp.scanning": "Tahlil qilinmoqda",
    "tool.original": "Asl",
    "tool.result": "Natija",
    "tool.compare": "Solishtirish",
    "tool.fit": "Moslash",
    "tool.save": "Saqlash",
    "samples.title": "Namuna tasvirlar",
    "dossier.title": "Model hujjati",
    "dossier.classes": "Aniqlanadigan klasslar",
    "dossier.conf": "Ishonch chegarasi",
    "dossier.confHint": "Chegara pastroq — topilmalar ko'proq; yuqoriroq — faqat ishonchli topilmalar.",
    "dossier.confOff": "Klassifikatsiya modelida chegara qo'llanilmaydi — barcha klasslar foizi qaytariladi.",
    "dossier.log": "Seans jurnali",
    "dossier.logEmpty": "Hozircha tahlil o'tkazilmagan.",
    "spec.file": "Fayl",
    "spec.arch": "Arxitektura",
    "spec.task": "Vazifa",
    "spec.modality": "Modallik",
    "spec.endpoint": "So'rov",
    "run.idle": "Tahlilni boshlash",
    "run.busy": "Tahlil qilinmoqda",
    "run.disclaimer": "Natija — klinik qarorga yordamchi ma'lumot, yakuniy tashxis emas.",
    "kb.select": "registr",
    "kb.toggle": "asl / natija",
    "kb.compare": "solishtirish",
    "kb.run": "tahlil",
    "kb.clear": "tozalash",
    "sb.api": "API",
    "sb.latency": "Javob",
    "state.available": "Mavjud",
    "state.unavailable": "Jarayonda",
    "task.detect": "Aniqlash",
    "task.segment": "Segmentatsiya",
    "task.classify": "Klassifikatsiya",
    "locked.sub": "«{name}» uchun model hali tayyor emas — registrga qo'shilgach avtomatik faollashadi.",
    "msg.noImage": "Avval tasvir yuklang.",
    "msg.badFile": "Faqat tasvir fayllari qabul qilinadi.",
    "msg.offline": "Serverga ulanib bo'lmadi. Ishga tushiring: python -m uvicorn main:app --port 6767",
    "msg.fail": "Tahlil bajarilmadi",
    "msg.locked": "Bu kasallik uchun model hali mavjud emas.",
    "msg.compareOff": "Klassifikatsiya natijasi uchun solishtirish qo'llanilmaydi.",
    "msg.noSamples": "Bu model uchun namuna tasvirlar topilmadi.",
    "unit.count": "{n} ta",
    "unit.found": "{n} ta topildi",
  },
  ru: {
    "html.lang": "ru",
    "doc.title": "Med-x AI — Терминал анализа медицинских изображений",
    "brand.sub": "Анализ медицинских изображений",
    "top.engine": "Ядро анализа",
    "top.models": "активных моделей",
    "conn.pending": "Подключение",
    "conn.online": "На связи",
    "conn.offline": "Нет связи",
    "conn.busy": "Занято",
    "registry.title": "Реестр",
    "registry.source": "Источник",
    "stage.empty": "Выберите тип заболевания",
    "stage.emptyMeta": "Отметьте запись реестра слева",
    "stage.needImage": "Загрузите изображение для анализа",
    "vp.dropTitle": "Перетащите изображение сюда",
    "vp.dropSub": "или выберите файл · вставьте через Ctrl + V",
    "vp.pick": "Выбрать файл",
    "vp.lockedTitle": "Модель в разработке",
    "vp.scanning": "Идёт анализ",
    "tool.original": "Оригинал",
    "tool.result": "Результат",
    "tool.compare": "Сравнить",
    "tool.fit": "Вписать",
    "tool.save": "Сохранить",
    "samples.title": "Примеры изображений",
    "dossier.title": "Паспорт модели",
    "dossier.classes": "Распознаваемые классы",
    "dossier.conf": "Порог уверенности",
    "dossier.confHint": "Ниже порог — больше находок; выше — только уверенные находки.",
    "dossier.confOff": "Для классификации порог не применяется — возвращаются проценты всех классов.",
    "dossier.log": "Журнал сеанса",
    "dossier.logEmpty": "Анализ ещё не проводился.",
    "spec.file": "Файл",
    "spec.arch": "Архитектура",
    "spec.task": "Задача",
    "spec.modality": "Модальность",
    "spec.endpoint": "Запрос",
    "run.idle": "Запустить анализ",
    "run.busy": "Идёт анализ",
    "run.disclaimer": "Результат — вспомогательная информация, а не окончательный диагноз.",
    "kb.select": "реестр",
    "kb.toggle": "оригинал / результат",
    "kb.compare": "сравнить",
    "kb.run": "анализ",
    "kb.clear": "очистить",
    "sb.api": "API",
    "sb.latency": "Ответ",
    "state.available": "Доступно",
    "state.unavailable": "В разработке",
    "task.detect": "Детекция",
    "task.segment": "Сегментация",
    "task.classify": "Классификация",
    "locked.sub": "Модель для «{name}» ещё не готова — она включится автоматически после добавления в реестр.",
    "msg.noImage": "Сначала загрузите изображение.",
    "msg.badFile": "Принимаются только изображения.",
    "msg.offline": "Не удалось подключиться к серверу. Запустите: python -m uvicorn main:app --port 6767",
    "msg.fail": "Анализ не выполнен",
    "msg.locked": "Модель для этого заболевания пока недоступна.",
    "msg.compareOff": "Для результата классификации сравнение недоступно.",
    "msg.noSamples": "Примеры изображений для этой модели не найдены.",
    "unit.count": "{n} шт.",
    "unit.found": "найдено: {n}",
  },
  en: {
    "html.lang": "en",
    "doc.title": "Med-x AI — Medical Imaging Analysis Terminal",
    "brand.sub": "Medical imaging analysis terminal",
    "top.engine": "Inference core",
    "top.models": "active models",
    "conn.pending": "Connecting",
    "conn.online": "Online",
    "conn.offline": "Offline",
    "conn.busy": "Busy",
    "registry.title": "Registry",
    "registry.source": "Source",
    "stage.empty": "Select a condition",
    "stage.emptyMeta": "Pick a registry entry from the left column",
    "stage.needImage": "Load an image to analyse",
    "vp.dropTitle": "Drop an image here",
    "vp.dropSub": "or choose a file · paste with Ctrl + V",
    "vp.pick": "Choose file",
    "vp.lockedTitle": "Model in development",
    "vp.scanning": "Analysing",
    "tool.original": "Original",
    "tool.result": "Result",
    "tool.compare": "Compare",
    "tool.fit": "Fit",
    "tool.save": "Save",
    "samples.title": "Sample images",
    "dossier.title": "Model dossier",
    "dossier.classes": "Detected classes",
    "dossier.conf": "Confidence threshold",
    "dossier.confHint": "Lower threshold — more findings; higher — only confident findings.",
    "dossier.confOff": "Threshold does not apply to classification — every class score is returned.",
    "dossier.log": "Session log",
    "dossier.logEmpty": "No analysis has been run yet.",
    "spec.file": "File",
    "spec.arch": "Architecture",
    "spec.task": "Task",
    "spec.modality": "Modality",
    "spec.endpoint": "Request",
    "run.idle": "Run analysis",
    "run.busy": "Analysing",
    "run.disclaimer": "Output is clinical decision support, not a final diagnosis.",
    "kb.select": "registry",
    "kb.toggle": "original / result",
    "kb.compare": "compare",
    "kb.run": "run",
    "kb.clear": "clear",
    "sb.api": "API",
    "sb.latency": "Response",
    "state.available": "Available",
    "state.unavailable": "In progress",
    "task.detect": "Detection",
    "task.segment": "Segmentation",
    "task.classify": "Classification",
    "locked.sub": "The model for “{name}” is not ready yet — it activates automatically once registered.",
    "msg.noImage": "Load an image first.",
    "msg.badFile": "Only image files are accepted.",
    "msg.offline": "Could not reach the server. Start it with: python -m uvicorn main:app --port 6767",
    "msg.fail": "Analysis failed",
    "msg.locked": "No model is available for this condition yet.",
    "msg.compareOff": "Compare is not applicable to a classification result.",
    "msg.noSamples": "No sample images found for this model.",
    "unit.count": "{n}",
    "unit.found": "{n} found",
  },
};

/* Kasallik nomlari — royxat.txt dagi nomlar imlo jihatidan xom, shu sabab
   ko'rsatish uchun tozalangan variant (topilmasa API nomi ishlatiladi). */
const NAMES = {
  1:  { uz: "Buqoq (zob)",        ru: "Зоб",                  en: "Goiter" },
  2:  { uz: "Jigar",              ru: "Печень",               en: "Liver" },
  3:  { uz: "Buyrak",             ru: "Почки",                en: "Kidney" },
  4:  { uz: "O't pufagi",         ru: "Жёлчный пузырь",       en: "Gallbladder" },
  5:  { uz: "Oshqozon",           ru: "Желудок",              en: "Stomach" },
  6:  { uz: "Bachadon",           ru: "Матка",                en: "Uterus" },
  7:  { uz: "Miya o'smasi",       ru: "Опухоль мозга",        en: "Brain tumour" },
  8:  { uz: "O'pka",              ru: "Лёгкие",               en: "Lungs" },
  9:  { uz: "Teri kasalliklari",  ru: "Кожные заболевания",   en: "Skin lesions" },
  10: { uz: "Ko'krak saratoni",   ru: "Рак груди",            en: "Breast cancer" },
};

/* Model pasporti — model fayl nomi bo'yicha (qollanmalar/ va classifiers.py dan) */
const SPECS = {
  "buyrak.pt":           { arch: "YOLO · Ultralytics",     modality: "KT · CT",             classes: ["non stone", "stone"] },
  "tumor.pt":            { arch: "YOLO · Ultralytics",     modality: "MRT · MRI",           classes: ["Pituitary", "No_Tumor", "Meningioma", "Glioma"] },
  "teri.pt":             { arch: "YOLO-Seg · Ultralytics", modality: "Dermatoskopiya",      classes: ["MEL — melanoma", "NV — melanocytic nevi", "BCC — basal cell carcinoma", "AKIEC — Bowen's disease", "BKL — benign keratosis", "DF — dermatofibroma", "VASC — vascular lesions"] },
  "kokrak_saratoni.pt":  { arch: "YOLO-Seg · Ultralytics", modality: "UZI · US",            classes: ["benign", "malignant", "normal"] },
  "jigar.pt":            { arch: "YOLOv8-Seg · LiTS",      modality: "KT · CT (aksial)",    classes: ["liver — jigar to'qimasi", "tumor — o'sma / lezyon"] },
  "ut_qopi.pth":         { arch: "ResNet-50 · fine-tune",  modality: "UZI · US",            classes: ["Gallstones", "Abdomen and retroperitoneum", "Cholecystitis", "Membranous and gangrenous cholecystitis", "Perforation", "Polyps and cholesterol crystals", "Adenomyomatosis", "Carcinoma", "Gallbladder wall thickening"] },
  "pnimaniya.pth":       { arch: "CNN · binary",           modality: "Rentgen · X-ray",     classes: ["NORMAL", "PNEUMONIA"] },
};

/* ── 3. Holat ────────────────────────────────────────────────────────── */
const S = {
  lang: localStorage.getItem("medx.lang") || "uz",
  diseases: [],
  current: null,      // tanlangan kasallik
  file: null,         // yuklangan fayl (File/Blob)
  origUrl: null,
  resUrl: null,
  view: "result",     // original | result | compare
  split: 0.5,
  zoom: 1, tx: 0, ty: 0,
  busy: false,
  conf: 0.25,
  log: [],
  samples: [],
};

const t = (key, vars) => {
  let s = (I18N[S.lang] && I18N[S.lang][key]) || I18N.uz[key] || key;
  if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
  return s;
};

/* ── 4. DOM ──────────────────────────────────────────────────────────── */
const $ = (id) => document.getElementById(id);
const el = {
  registry: $("registry"), registryNote: $("registryNote"),
  statModels: $("statModels"), meterTrack: $("meterTrack"),
  conn: $("conn"), connText: $("connText"),
  stageNum: $("stageNum"), stageTitle: $("stageTitle"), stageMeta: $("stageMeta"), stageTags: $("stageTags"),
  viewport: $("viewport"), vpEmpty: $("vpEmpty"), vpLocked: $("vpLocked"), lockedSub: $("lockedSub"),
  vpCanvas: $("vpCanvas"), vpScan: $("vpScan"), scanTimer: $("scanTimer"),
  pan: $("pan"), compare: $("compare"), imgResult: $("imgResult"), imgOriginal: $("imgOriginal"),
  splitHandle: $("splitHandle"),
  viewModes: $("viewModes"), zoomVal: $("zoomVal"), dimRead: $("dimRead"),
  zoomIn: $("zoomIn"), zoomOut: $("zoomOut"), fitBtn: $("fitBtn"),
  downloadBtn: $("downloadBtn"), clearBtn: $("clearBtn"), pickBtn: $("pickBtn"), fileInput: $("fileInput"),
  samples: $("samples"), samplesStrip: $("samplesStrip"), samplesCount: $("samplesCount"),
  dossierState: $("dossierState"),
  spFile: $("spFile"), spArch: $("spArch"), spTask: $("spTask"), spModality: $("spModality"), spEndpoint: $("spEndpoint"),
  classBlock: $("classBlock"), classList: $("classList"),
  confBlock: $("confBlock"), confRange: $("confRange"), confVal: $("confVal"), confHint: $("confHint"),
  log: $("log"), logEmpty: $("logEmpty"),
  runBtn: $("runBtn"), themeBtn: $("themeBtn"),
  sbApi: $("sbApi"), sbLatency: $("sbLatency"),
  toast: $("toast"), toastText: $("toastText"),
};

/* ── 5. Yordamchilar ─────────────────────────────────────────────────── */
const nameOf = (d) => (NAMES[d.id] && NAMES[d.id][S.lang]) || d.name;
const baseName = (p) => (p ? p.split(/[\\/]/).pop() : "");
const specOf = (d) => SPECS[baseName(d.model_path)] || null;
const pad2 = (n) => String(n).padStart(2, "0");
const isImage = (f) => f && /^image\//.test(f.type || "");
// uzun fayl nomlari sarlavhani buzmasligi uchun o'rtasidan qisqartiriladi
const shortName = (n) => (!n ? "" : n.length <= 34 ? n : n.slice(0, 17) + "…" + n.slice(-13));

let toastTimer;
function toast(msg) {
  el.toastText.textContent = msg;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, 4200);
}

function setConn(state) {
  el.conn.dataset.state = state;
  el.connText.textContent = t("conn." + state);
}

/* Yuklangan modellar soni — har biriga bitta segment */
function renderMeter(count) {
  el.statModels.textContent = count;
  el.meterTrack.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const seg = document.createElement("span");
    seg.className = "meter-seg";
    seg.style.animationDelay = (i * 45) + "ms";
    el.meterTrack.append(seg);
  }
}

/* ── 6. Registr ──────────────────────────────────────────────────────── */
function renderRegistry() {
  el.registry.innerHTML = "";
  for (const d of S.diseases) {
    const on = d.status === "available";
    const li = document.createElement("li");
    li.className = "reg-item" + (on ? "" : " is-off") + (S.current && S.current.id === d.id ? " is-on" : "");

    const btn = document.createElement("button");
    btn.className = "reg-btn";
    btn.type = "button";

    const num = document.createElement("span");
    num.className = "reg-num";
    num.textContent = pad2(d.id);

    const main = document.createElement("span");
    main.className = "reg-main";
    const nm = document.createElement("span");
    nm.className = "reg-name";
    nm.textContent = nameOf(d);
    const sub = document.createElement("span");
    sub.className = "reg-sub";
    sub.textContent = on
      ? `${t("task." + d.type)} · ${baseName(d.model_path)}`
      : t("state.unavailable");
    main.append(nm, sub);

    const dot = document.createElement("span");
    dot.className = "reg-dot";

    btn.append(num, main, dot);
    btn.addEventListener("click", () => select(d));
    li.append(btn);
    el.registry.append(li);
  }
  el.registryNote.textContent = pad2(S.diseases.length);
}

/* ── 7. Tanlash ──────────────────────────────────────────────────────── */
function select(d) {
  if (S.busy) return;
  S.current = d;
  clearImages();
  renderRegistry();
  renderStage();
  renderDossier();
  loadSamples(d);
}

function renderStage() {
  const d = S.current;
  el.stageTags.innerHTML = "";

  if (!d) {
    el.stageNum.textContent = "—";
    el.stageTitle.textContent = t("stage.empty");
    el.stageMeta.textContent = t("stage.emptyMeta");
    return;
  }

  const on = d.status === "available";
  el.stageNum.textContent = pad2(d.id);
  el.stageTitle.textContent = nameOf(d);
  el.stageMeta.textContent = on
    ? (S.file ? shortName(S.file.name || "image") : t("stage.needImage"))
    : t("locked.sub", { name: nameOf(d) });

  const tags = [];
  if (on) {
    tags.push({ text: t("task." + d.type), solid: true });
    const sp = specOf(d);
    if (sp) tags.push({ text: sp.modality });
    tags.push({ text: baseName(d.model_path) });
  } else {
    tags.push({ text: t("state.unavailable"), off: true });
  }
  for (const tg of tags) {
    const s = document.createElement("span");
    s.className = "tag" + (tg.solid ? " tag-solid" : "") + (tg.off ? " tag-off" : "");
    s.textContent = tg.text;
    el.stageTags.append(s);
  }
}

function renderDossier() {
  const d = S.current;
  const on = d && d.status === "available";
  const sp = d ? specOf(d) : null;

  el.dossierState.textContent = d ? (on ? t("state.available") : t("state.unavailable")) : "—";

  const set = (node, val) => {
    node.textContent = val || "—";
    node.classList.toggle("is-empty", !val);
  };
  set(el.spFile, d && d.model_path ? baseName(d.model_path) : "");
  set(el.spArch, on && sp ? sp.arch : "");
  set(el.spTask, on ? t("task." + d.type) : "");
  set(el.spModality, on && sp ? sp.modality : "");
  updateEndpoint();

  const classes = on && sp ? sp.classes : null;
  el.classBlock.hidden = !classes;
  if (classes) {
    el.classList.innerHTML = "";
    classes.forEach((c, i) => {
      const li = document.createElement("li");
      const i1 = document.createElement("span");
      i1.className = "cls-i";
      i1.textContent = pad2(i);
      const n1 = document.createElement("span");
      n1.className = "cls-n";
      n1.textContent = c;
      li.append(i1, n1);
      el.classList.append(li);
    });
  }

  const usesConf = on && (d.type === "detect" || d.type === "segment");
  el.confRange.disabled = !usesConf;
  el.confHint.textContent = usesConf ? t("dossier.confHint") : t("dossier.confOff");

  updateRunBtn();
}

function updateEndpoint() {
  const d = S.current;
  if (!d) { el.spEndpoint.textContent = "—"; el.spEndpoint.classList.add("is-empty"); return; }
  const usesConf = d.status === "available" && (d.type === "detect" || d.type === "segment");
  el.spEndpoint.classList.remove("is-empty");
  el.spEndpoint.textContent = `POST /${d.id}` + (usesConf ? `?conf=${S.conf.toFixed(2)}` : "");
}

/* ── 8. Viewport holatlari ───────────────────────────────────────────── */
function syncViewport() {
  const d = S.current;
  const locked = d && d.status !== "available";
  const hasImg = !!S.origUrl;

  el.vpLocked.hidden = !locked;
  el.vpEmpty.hidden = locked || hasImg;
  el.vpCanvas.hidden = !hasImg || locked;

  if (locked) el.lockedSub.textContent = t("locked.sub", { name: nameOf(d) });

  const hasRes = !!S.resUrl;
  const classify = d && d.type === "classify";

  el.viewModes.querySelectorAll(".tool").forEach((b) => {
    const v = b.dataset.view;
    b.disabled = !hasImg || (v !== "original" && !hasRes) || (v === "compare" && classify);
    b.classList.toggle("is-on", S.view === v);
  });
  el.downloadBtn.disabled = !hasRes;
  el.zoomIn.disabled = el.zoomOut.disabled = el.fitBtn.disabled = !hasImg;

  applyView();
  updateRunBtn();
}

function applyView() {
  const view = S.resUrl ? S.view : "original";

  if (view === "original") {
    el.imgResult.hidden = true;
    el.imgOriginal.hidden = false;
    el.imgOriginal.style.clipPath = "none";
    el.splitHandle.hidden = true;
  } else if (view === "result") {
    el.imgResult.hidden = false;
    el.imgOriginal.hidden = true;
    el.imgOriginal.style.clipPath = "none";
    el.splitHandle.hidden = true;
  } else {
    el.imgResult.hidden = false;
    el.imgOriginal.hidden = false;
    el.splitHandle.hidden = false;
    applySplit();
  }
}

/* Rasm `object-fit: contain` bilan chizilgani uchun uning haqiqiy
   (letterbox'siz) chegarasi hisoblab chiqiladi — dastak aynan shu
   chegaralar ichida yuradi. */
function geom() {
  const bw = el.compare.offsetWidth || 1;
  const bh = el.compare.offsetHeight || 1;
  const img = el.imgResult.naturalWidth ? el.imgResult : el.imgOriginal;
  const iw = img.naturalWidth || bw;
  const ih = img.naturalHeight || bh;
  const s = Math.min(bw / iw, bh / ih);
  const cw = iw * s;
  return { bw, cw, x0: (bw - cw) / 2 };
}

function applySplit() {
  const g = geom();
  const cut = g.x0 + g.cw * S.split;
  el.imgOriginal.style.clipPath = `inset(0 ${(g.bw - cut).toFixed(2)}px 0 0)`;
  positionHandle(g, cut);
}

function positionHandle(g, cut) {
  g = g || geom();
  if (cut == null) cut = g.x0 + g.cw * S.split;
  const vr = el.viewport.getBoundingClientRect();
  const cr = el.compare.getBoundingClientRect();
  el.splitHandle.style.left = (cr.left - vr.left + (cut / g.bw) * cr.width) + "px";
}

function applyTransform() {
  el.pan.style.transform = `translate(${S.tx}px, ${S.ty}px) scale(${S.zoom})`;
  el.zoomVal.textContent = Math.round(S.zoom * 100) + "%";
  if (S.view === "compare") positionHandle();
}

function setZoom(z, cx = 0, cy = 0) {
  const next = Math.min(8, Math.max(0.2, z));
  const k = next / S.zoom;
  S.tx = cx - k * (cx - S.tx);
  S.ty = cy - k * (cy - S.ty);
  S.zoom = next;
  applyTransform();
}

function fitView() { S.zoom = 1; S.tx = 0; S.ty = 0; applyTransform(); }

/* ── 9. Fayl ─────────────────────────────────────────────────────────── */
/* Object URL faqat hech qayerda ishlatilmayotgan bo'lsa bo'shatiladi —
   seans jurnalidagi yozuvlar o'sha URL'larga tayanadi. */
function maybeRevoke(url) {
  if (!url) return;
  if (url === S.origUrl || url === S.resUrl) return;
  if (S.log.some((e) => e.orig === url || e.res === url)) return;
  URL.revokeObjectURL(url);
}

function clearImages() {
  const old = S.origUrl;
  S.origUrl = null;
  maybeRevoke(old);
  S.resUrl = null;         // jurnalda saqlangani uchun revoke qilinmaydi
  S.file = null;
  S.view = "result";
  el.imgOriginal.removeAttribute("src");
  el.imgResult.removeAttribute("src");
  el.dimRead.textContent = "—";
  el.samplesStrip.querySelectorAll(".sample").forEach((s) => s.classList.remove("is-on"));
  fitView();
  syncViewport();
  renderStage();
}

function setFile(file) {
  if (!S.current) { toast(t("msg.locked")); return; }
  if (S.current.status !== "available") { toast(t("msg.locked")); return; }
  if (!isImage(file)) { toast(t("msg.badFile")); return; }

  const old = S.origUrl;
  S.file = file;
  S.origUrl = URL.createObjectURL(file);
  maybeRevoke(old);
  S.resUrl = null;
  S.view = "original";
  el.imgOriginal.src = S.origUrl;
  el.imgResult.removeAttribute("src");
  fitView();
  syncViewport();
  renderStage();
}

/* ── 10. Tahlil ──────────────────────────────────────────────────────── */
async function run() {
  const d = S.current;
  if (!d || d.status !== "available") { toast(t("msg.locked")); return; }
  if (!S.file) { toast(t("msg.noImage")); el.fileInput.click(); return; }
  if (S.busy) return;

  S.busy = true;
  setConn("busy");
  el.runBtn.classList.add("is-busy");
  el.runBtn.querySelector(".run-label").textContent = t("run.busy");
  el.vpScan.hidden = false;

  const t0 = performance.now();
  const timer = setInterval(() => {
    el.scanTimer.textContent = ((performance.now() - t0) / 1000).toFixed(2) + "s";
  }, 60);

  const usesConf = d.type === "detect" || d.type === "segment";
  const url = `${API}/${d.id}` + (usesConf ? `?conf=${S.conf.toFixed(2)}` : "");

  try {
    const fd = new FormData();
    fd.append("file", S.file, S.file.name || "image.jpg");

    const res = await fetch(url, { method: "POST", body: fd });
    const ms = Math.round(performance.now() - t0);

    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try { const j = await res.json(); if (j && j.detail) detail = j.detail; } catch (_) {}
      throw new Error(detail);
    }

    const blob = await res.blob();
    if (S.resUrl) { /* eski natija jurnalda qoladi */ }
    S.resUrl = URL.createObjectURL(blob);
    el.imgResult.src = S.resUrl;
    S.view = "result";
    fitView();
    setConn("online");
    el.sbLatency.textContent = ms + " ms";
    pushLog({ id: d.id, name: nameOf(d), thumb: S.resUrl, ms, conf: usesConf ? S.conf : null, res: S.resUrl, orig: S.origUrl, file: S.file });
  } catch (err) {
    const offline = err instanceof TypeError;
    setConn(offline ? "offline" : "online");
    toast(offline ? t("msg.offline") : `${t("msg.fail")} — ${err.message}`);
  } finally {
    clearInterval(timer);
    S.busy = false;
    el.vpScan.hidden = true;
    el.runBtn.classList.remove("is-busy");
    el.runBtn.querySelector(".run-label").textContent = t("run.idle");
    syncViewport();
    renderStage();
  }
}

function updateRunBtn() {
  const d = S.current;
  el.runBtn.disabled = !d || d.status !== "available" || !S.file || S.busy;
}

/* ── 11. Jurnal ──────────────────────────────────────────────────────── */
function pushLog(entry) {
  entry.ts = new Date();
  S.log.unshift(entry);
  if (S.log.length > 14) {
    const dropped = S.log.pop();
    maybeRevoke(dropped.orig);
    maybeRevoke(dropped.res);
  }
  renderLog();
}

function renderLog() {
  el.logEmpty.hidden = S.log.length > 0;
  el.log.innerHTML = "";
  S.log.forEach((e, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "log-item";
    btn.type = "button";

    const img = document.createElement("img");
    img.className = "log-thumb";
    img.src = e.thumb;
    img.alt = "";

    const main = document.createElement("div");
    main.className = "log-main";
    const nm = document.createElement("div");
    nm.className = "log-name";
    nm.textContent = e.name;
    const sub = document.createElement("div");
    sub.className = "log-sub";
    const time = e.ts.toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    sub.textContent = e.conf != null ? `${time} · conf ${e.conf.toFixed(2)}` : time;
    main.append(nm, sub);

    const ms = document.createElement("span");
    ms.className = "log-ms";
    ms.textContent = e.ms + "ms";

    btn.append(img, main, ms);
    btn.addEventListener("click", () => restore(e));
    li.append(btn);
    el.log.append(li);
  });
}

function restore(e) {
  if (S.busy) return;
  const d = S.diseases.find((x) => x.id === e.id);
  if (d && (!S.current || S.current.id !== d.id)) { S.current = d; renderRegistry(); renderDossier(); loadSamples(d); }
  S.file = e.file;
  S.origUrl = e.orig;
  S.resUrl = e.res;
  el.imgOriginal.src = e.orig;
  el.imgResult.src = e.res;
  S.view = "result";
  fitView();
  syncViewport();
  renderStage();
}

/* ── 12. Namuna tasvirlar (/data) ────────────────────────────────────── */
const norm = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
let dataRoot = null;

async function fetchJSON(path) {
  const r = await fetch(API + encodeURI(path));
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}

async function loadSamples(d) {
  el.samples.hidden = true;
  el.samplesStrip.innerHTML = "";
  S.samples = [];
  if (!d || d.status !== "available") return;

  try {
    if (!dataRoot) dataRoot = await fetchJSON("/data");
    const stem = norm(baseName(d.model_path).replace(/\.[^.]+$/, ""));
    const alt = norm(d.name);
    const folder = dataRoot.entries.find((e) => {
      if (e.type !== "folder" || e.name.startsWith(".")) return false;
      const n = norm(e.name);
      return n === stem || n.startsWith(stem) || stem.startsWith(n) || n.startsWith(alt) || alt.startsWith(n);
    });
    if (!folder) return;

    const files = await collectFiles(folder.url, 1);
    if (!files.length) return;

    S.samples = files.slice(0, 18);
    for (const f of S.samples) {
      const b = document.createElement("button");
      b.className = "sample";
      b.type = "button";
      b.title = f.name;
      const img = document.createElement("img");
      img.loading = "lazy";
      img.src = API + encodeURI(f.url);
      img.alt = f.name;
      b.append(img);
      b.addEventListener("click", () => useSample(f, b));
      el.samplesStrip.append(b);
    }
    el.samplesCount.textContent = t("unit.count", { n: S.samples.length });
    el.samples.hidden = false;
  } catch (_) { /* namunalar bo'lmasa — jim o'tkazamiz */ }
}

async function collectFiles(url, depth) {
  const listing = await fetchJSON(url);
  const out = [];
  const folders = [];
  for (const e of listing.entries) {
    if (e.name.startsWith(".")) continue;
    if (e.type === "file") {
      if (/\.(jpe?g|png|bmp|webp|tiff?)$/i.test(e.name)) out.push(e);
    } else if (depth > 0) folders.push(e);
  }
  for (const f of folders) {
    if (out.length >= 18) break;
    out.push(...await collectFiles(f.url, depth - 1));
  }
  return out;
}

async function useSample(f, node) {
  try {
    const r = await fetch(API + encodeURI(f.url));
    const blob = await r.blob();
    const file = new File([blob], f.name, { type: blob.type || "image/jpeg" });
    setFile(file);
    el.samplesStrip.querySelectorAll(".sample").forEach((s) => s.classList.remove("is-on"));
    node.classList.add("is-on");
  } catch (_) { toast(t("msg.offline")); }
}

/* ── 13. Til / mavzu ─────────────────────────────────────────────────── */
function applyLang() {
  document.documentElement.lang = t("html.lang");
  document.title = t("doc.title");
  document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("is-on", b.dataset.lang === S.lang));
  setConn(el.conn.dataset.state || "pending");
  renderRegistry();
  renderStage();
  if (S.current) renderDossier();
  renderLog();
  if (S.samples.length) el.samplesCount.textContent = t("unit.count", { n: S.samples.length });
  syncViewport();
}

function applyTheme(mode) {
  document.documentElement.dataset.theme = mode;
  localStorage.setItem("medx.theme", mode);
}

/* ── 14. Ulanish ─────────────────────────────────────────────────────── */
async function probe(base) {
  const c = new AbortController();
  const to = setTimeout(() => c.abort(), 2500);
  try {
    const r = await fetch(base + "/health", { signal: c.signal });
    return r.ok ? await r.json() : null;
  } catch (_) { return null; }
  finally { clearTimeout(to); }
}

async function connect() {
  const candidates = [];
  if (API) candidates.push(API);
  if (location.protocol.startsWith("http")) candidates.push(location.origin);
  candidates.push(FALLBACK_API);

  for (const base of candidates) {
    const t0 = performance.now();
    const health = await probe(base);
    if (health) {
      API = base;
      el.sbApi.textContent = base.replace(/^https?:\/\//, "");
      el.sbLatency.textContent = Math.round(performance.now() - t0) + " ms";
      renderMeter(health.available_models);
      setConn("online");
      return true;
    }
  }
  setConn("offline");
  el.sbApi.textContent = FALLBACK_API.replace(/^https?:\/\//, "");
  toast(t("msg.offline"));
  return false;
}

async function boot() {
  // URL parametrlari (kiosk/namoyish uchun):
  //   ?theme=light|dark   ?lang=uz|ru|en   ?api=http://host:port   ?demo[=id]
  applyTheme(qs.get("theme") || localStorage.getItem("medx.theme")
    || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  if (I18N[qs.get("lang")]) S.lang = qs.get("lang");
  applyLang();

  if (!await connect()) return;

  try {
    // Registrda modeli hali yo'q ("jarayonda") yozuvlar interfeysda
    // ko'rsatilmaydi — model qo'shilgach o'zi paydo bo'ladi.
    S.diseases = (await fetchJSON("/diseases")).filter((d) => d.status === "available");
  } catch (_) {
    setConn("offline");
    return;
  }
  renderRegistry();

  const avail = S.diseases;
  const demo = qs.get("demo");
  // ?demo=7 — o'sha kasallik, ?demo — pasporti to'liq birinchi model
  let first = demo && S.diseases.find((d) => String(d.id) === demo && d.status === "available");
  if (!first) first = avail.find((d) => { const sp = specOf(d); return sp && sp.classes; }) || avail[0];
  if (!first) return;

  select(first);
  if (demo !== null) autoDemo();
}

/* Namoyish rejimi: birinchi namuna tasvirni yuklab, tahlilni o'zi boshlaydi. */
async function autoDemo() {
  for (let i = 0; i < 40 && !S.samples.length; i++) await new Promise((r) => setTimeout(r, 100));
  const node = el.samplesStrip.querySelector(".sample");
  if (!node || !S.samples[0]) return;
  await useSample(S.samples[0], node);
  await run();
  const view = qs.get("view");
  if (view && S.resUrl) { S.view = view; syncViewport(); }
}

/* ── 15. Hodisalar ───────────────────────────────────────────────────── */
el.pickBtn.addEventListener("click", () => el.fileInput.click());
el.fileInput.addEventListener("change", (e) => {
  if (e.target.files && e.target.files[0]) setFile(e.target.files[0]);
  e.target.value = "";
});

// drag & drop
["dragenter", "dragover"].forEach((ev) =>
  el.viewport.addEventListener(ev, (e) => { e.preventDefault(); el.viewport.classList.add("is-drag"); }));
["dragleave", "drop"].forEach((ev) =>
  el.viewport.addEventListener(ev, (e) => { e.preventDefault(); if (ev === "drop" || e.target === el.viewport) el.viewport.classList.remove("is-drag"); }));
el.viewport.addEventListener("drop", (e) => {
  const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (f) setFile(f);
});

// paste
window.addEventListener("paste", (e) => {
  const items = e.clipboardData && e.clipboardData.files;
  if (items && items[0]) setFile(items[0]);
});

// view modes
el.viewModes.addEventListener("click", (e) => {
  const b = e.target.closest(".tool");
  if (!b || b.disabled) return;
  S.view = b.dataset.view;
  syncViewport();
});

// zoom / pan
el.zoomIn.addEventListener("click", () => setZoom(S.zoom * 1.25));
el.zoomOut.addEventListener("click", () => setZoom(S.zoom / 1.25));
el.fitBtn.addEventListener("click", fitView);

el.viewport.addEventListener("wheel", (e) => {
  if (!S.origUrl) return;
  e.preventDefault();
  const r = el.viewport.getBoundingClientRect();
  setZoom(S.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12),
          e.clientX - r.left - r.width / 2,
          e.clientY - r.top - r.height / 2);
}, { passive: false });

let panning = null;
el.pan.addEventListener("pointerdown", (e) => {
  if (!S.origUrl || e.button !== 0) return;
  panning = { x: e.clientX - S.tx, y: e.clientY - S.ty };
  el.pan.setPointerCapture(e.pointerId);
  el.pan.classList.add("is-grabbing");
});
el.pan.addEventListener("pointermove", (e) => {
  if (!panning) return;
  S.tx = e.clientX - panning.x;
  S.ty = e.clientY - panning.y;
  applyTransform();
});
["pointerup", "pointercancel"].forEach((ev) => el.pan.addEventListener(ev, () => {
  panning = null;
  el.pan.classList.remove("is-grabbing");
}));

// solishtirish dastagi
let splitting = false;
el.splitHandle.addEventListener("pointerdown", (e) => {
  splitting = true;
  el.splitHandle.setPointerCapture(e.pointerId);
  e.preventDefault();
});
el.splitHandle.addEventListener("pointermove", (e) => {
  if (!splitting) return;
  const g = geom();
  const cr = el.compare.getBoundingClientRect();
  const localX = ((e.clientX - cr.left) / cr.width) * g.bw;
  S.split = Math.min(1, Math.max(0, (localX - g.x0) / g.cw));
  applySplit();
});
["pointerup", "pointercancel"].forEach((ev) =>
  el.splitHandle.addEventListener(ev, () => { splitting = false; }));

// conf
el.confRange.addEventListener("input", () => {
  S.conf = parseFloat(el.confRange.value);
  el.confVal.textContent = S.conf.toFixed(2);
  updateEndpoint();
});

// saqlash / tozalash / tahlil
el.downloadBtn.addEventListener("click", () => {
  if (!S.resUrl) return;
  const a = document.createElement("a");
  a.href = S.resUrl;
  a.download = `medx_${S.current ? S.current.id : "x"}_${Date.now()}.jpg`;
  a.click();
});
el.clearBtn.addEventListener("click", clearImages);
el.runBtn.addEventListener("click", run);

// til / mavzu
document.querySelectorAll(".seg-btn").forEach((b) =>
  b.addEventListener("click", () => {
    S.lang = b.dataset.lang;
    localStorage.setItem("medx.lang", S.lang);
    applyLang();
  }));
el.themeBtn.addEventListener("click", () =>
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

// rasm o'lchami
el.imgResult.addEventListener("load", () => {
  el.dimRead.textContent = `${el.imgResult.naturalWidth}×${el.imgResult.naturalHeight}`;
  if (S.view === "compare") applySplit();
});
el.imgOriginal.addEventListener("load", () => {
  if (!S.resUrl) el.dimRead.textContent = `${el.imgOriginal.naturalWidth}×${el.imgOriginal.naturalHeight}`;
});
addEventListener("resize", () => { if (S.view === "compare" && S.resUrl) applySplit(); });

// klaviatura
addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea")) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (/^[0-9]$/.test(e.key)) {
    const id = e.key === "0" ? 10 : parseInt(e.key, 10);
    const d = S.diseases.find((x) => x.id === id);
    if (d) { e.preventDefault(); select(d); }
    return;
  }
  const k = e.key.toLowerCase();
  if (k === "o") { if (S.resUrl) { S.view = S.view === "original" ? "result" : "original"; syncViewport(); } }
  else if (k === "c") { if (S.resUrl && S.current && S.current.type !== "classify") { S.view = "compare"; syncViewport(); } }
  else if (e.key === "Enter") { e.preventDefault(); run(); }
  else if (e.key === "Escape") { clearImages(); }
  else if (k === "f") { fitView(); }
});

boot();
})();
