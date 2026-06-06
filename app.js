const i18n = {
  zh: {
    brand: "影迹共享",
    tagline: "4K 图片与实况图片分享社区",
    navUpload: "上传",
    navGallery: "图库",
    navVideo: "视频入口",
    eyebrow: "中文优先 · 手机可用 · 最高 4K",
    heroTitle: "分享你亲自拍下的城市、山海与日常瞬间",
    heroText: "支持图片和实况图片登记，上传时记录 IP 定位备注，自动分类并预留违规内容审核接口。",
    startUpload: "开始上传",
    browse: "浏览分类",
    statResolution: "最大分辨率限制",
    statIp: "上传定位备注",
    statAudit: "违规图片审核预留",
    uploadEyebrow: "上传中心",
    uploadTitle: "发布图片或实况图片",
    privacyPill: "上传前会提示 IP 定位用途",
    dropTitle: "选择或拖入图片",
    dropHint: "支持 JPG、PNG、WebP、HEIC；实况图片可同时选择照片与短视频文件",
    titleLabel: "标题",
    titlePlaceholder: "例如：雨后的街角",
    categoryLabel: "分类",
    catCity: "城市街景",
    catNature: "自然风光",
    catPeople: "人物纪实",
    catFood: "美食生活",
    catTravel: "旅行目的地",
    catLive: "实况图片",
    noteLabel: "备注",
    notePlaceholder: "记录拍摄地点、设备或故事",
    consentText: "我同意上传时读取 IP 定位，用于给图片添加地区备注。",
    safeText: "我确认内容不包含违法、暴力、色情、仇恨或侵权素材。",
    publish: "发布到图库",
    previewTitle: "上传预览",
    previewEmpty: "还没有选择文件。",
    auditTitle: "审核状态",
    auditText: "当前版本执行格式、尺寸和基础风险词检查；正式上线时接入服务端图片安全审核。",
    galleryEyebrow: "分类图库",
    galleryTitle: "按类型查找和下载",
    videoEyebrow: "下一阶段",
    videoTitle: "视频上传入口已预留",
    videoText: "后续可扩展 4K 视频上传、转码、封面截取、内容审核和下载权限。",
    comingSoon: "暂未开放",
    footer: "影迹共享 · 用户原创影像平台原型",
    all: "全部",
    download: "下载",
    liveBadge: "实况",
    imageBadge: "图片",
    chooseFile: "请先选择图片或实况图片文件。",
    needConsent: "请先同意 IP 定位备注用途。",
    needSafe: "请确认内容安全承诺。",
    blockedWords: "备注或标题包含高风险词，请修改后再上传。",
    unsupported: "文件格式不支持。",
    tooLarge: "图片将自动压缩到 4K 以内后发布。",
    selected: "已选择文件，可以继续填写信息并发布。",
    fileReady: "可发布",
    fileWillResize: "发布时压缩到 4K",
    locating: "正在获取 IP 定位备注...",
    published: "已发布到图库，本地原型不会上传到服务器。",
    locationUnknown: "IP 地区未知",
    sampleLocation: "示例地区",
    resolutionUnknown: "分辨率待服务端读取"
  },
  en: {
    brand: "FrameShare",
    tagline: "4K photo and live photo community",
    navUpload: "Upload",
    navGallery: "Gallery",
    navVideo: "Video",
    eyebrow: "Chinese first · Mobile ready · Up to 4K",
    heroTitle: "Share city, nature, travel and everyday moments you captured",
    heroText: "Register photos and live photos, add IP-based location notes, classify uploads, and reserve content safety review hooks.",
    startUpload: "Upload",
    browse: "Browse",
    statResolution: "Maximum resolution",
    statIp: "IP location note",
    statAudit: "Safety review hook",
    uploadEyebrow: "Upload",
    uploadTitle: "Publish photos or live photos",
    privacyPill: "IP use is confirmed before upload",
    dropTitle: "Choose or drop files",
    dropHint: "Supports JPG, PNG, WebP, HEIC; choose both photo and short motion file for live photos",
    titleLabel: "Title",
    titlePlaceholder: "Example: Street after rain",
    categoryLabel: "Category",
    catCity: "City",
    catNature: "Nature",
    catPeople: "People",
    catFood: "Food",
    catTravel: "Travel",
    catLive: "Live Photo",
    noteLabel: "Note",
    notePlaceholder: "Location, device, or story",
    consentText: "I agree to use IP location to annotate uploaded photos.",
    safeText: "I confirm the content is legal and does not include violent, sexual, hateful, or infringing material.",
    publish: "Publish",
    previewTitle: "Preview",
    previewEmpty: "No files selected.",
    auditTitle: "Review status",
    auditText: "This prototype checks format, resolution and risky words; production should use server-side image safety review.",
    galleryEyebrow: "Gallery",
    galleryTitle: "Find and download by category",
    videoEyebrow: "Next",
    videoTitle: "Video upload entry reserved",
    videoText: "Future versions can add 4K video upload, transcoding, cover capture, safety review, and download permissions.",
    comingSoon: "Coming soon",
    footer: "FrameShare · User-generated visual platform prototype",
    all: "All",
    download: "Download",
    liveBadge: "Live",
    imageBadge: "Photo",
    chooseFile: "Choose photo or live photo files first.",
    needConsent: "Please agree to the IP location note usage.",
    needSafe: "Please confirm the content safety statement.",
    blockedWords: "Title or note contains risky words. Please edit before upload.",
    unsupported: "Unsupported file type.",
    tooLarge: "Image will be compressed within 4K before publishing.",
    selected: "Files selected. Fill in details and publish.",
    fileReady: "Ready",
    fileWillResize: "Compress to 4K",
    locating: "Getting IP location note...",
    published: "Published to gallery. This local prototype does not upload to a server.",
    locationUnknown: "IP location unknown",
    sampleLocation: "Sample location",
    resolutionUnknown: "Resolution pending server read"
  }
};

const categoryKeys = ["all", "city", "nature", "people", "food", "travel", "live"];
const categoryLabelMap = {
  city: "catCity",
  nature: "catNature",
  people: "catPeople",
  food: "catFood",
  travel: "catTravel",
  live: "catLive"
};

const galleryItems = [
  {
    title: { zh: "晨光中的老街", en: "Old Street at Dawn" },
    category: "city",
    type: "image",
    location: { zh: "示例地区 · 城市街景", en: "Sample location · City" },
    note: { zh: "适合下载做城市氛围图，最高 4K。", en: "Good for city mood references, up to 4K." },
    url: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: { zh: "山谷云影", en: "Clouds Over Valley" },
    category: "nature",
    type: "image",
    location: { zh: "示例地区 · 自然风光", en: "Sample location · Nature" },
    note: { zh: "自然风景分类，适合壁纸和素材检索。", en: "Nature category for wallpaper and references." },
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: { zh: "旅途窗口", en: "Travel Window" },
    category: "travel",
    type: "live",
    location: { zh: "示例地区 · 旅行目的地", en: "Sample location · Travel" },
    note: { zh: "实况图片示例，正式版可绑定照片和短视频。", en: "Live photo sample; production can pair still and motion files." },
    url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80"
  }
];

const state = {
  lang: "zh",
  selectedFiles: [],
  activeCategory: "all"
};

const fileInput = document.querySelector("#fileInput");
const dropzone = document.querySelector(".dropzone");
const previewList = document.querySelector("#previewList");
const uploadForm = document.querySelector("#uploadForm");
const formMessage = document.querySelector("#formMessage");
const galleryGrid = document.querySelector("#galleryGrid");
const filters = document.querySelector("#filters");
const langToggle = document.querySelector("#langToggle");

function t(key) {
  return i18n[state.lang][key] || key;
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  langToggle.textContent = state.lang === "zh" ? "EN" : "中文";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  });
  renderFilters();
  renderGallery();
  renderPreview();
}

function setMessage(text, ok = false) {
  formMessage.textContent = text;
  formMessage.classList.toggle("ok", ok);
}

function renderFilters() {
  filters.innerHTML = "";
  categoryKeys.forEach((key) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter${state.activeCategory === key ? " active" : ""}`;
    button.textContent = key === "all" ? t("all") : t(categoryLabelMap[key]);
    button.addEventListener("click", () => {
      state.activeCategory = key;
      renderFilters();
      renderGallery();
    });
    filters.append(button);
  });
}

function renderGallery() {
  galleryGrid.innerHTML = "";
  const items = galleryItems.filter((item) => state.activeCategory === "all" || item.category === state.activeCategory);
  items.forEach((item) => {
    const template = document.querySelector("#cardTemplate").content.cloneNode(true);
    const card = template.querySelector(".image-card");
    template.querySelector(".card-media").style.backgroundImage = `url("${item.url}")`;
    template.querySelector("h3").textContent = item.title[state.lang];
    template.querySelector(".type-badge").textContent = item.type === "live" ? t("liveBadge") : t("imageBadge");
    template.querySelector(".meta").textContent = `${t(categoryLabelMap[item.category])} · ${item.location[state.lang]}`;
    template.querySelector(".note").textContent = item.note[state.lang];
    const download = template.querySelector(".download");
    download.textContent = t("download");
    download.addEventListener("click", () => window.open(item.url, "_blank", "noopener"));
    card.dataset.category = item.category;
    galleryGrid.append(template);
  });
}

function isSupported(file) {
  const name = file.name.toLowerCase();
  return file.type.startsWith("image/") || [".heic", ".heif", ".mov", ".mp4"].some((ext) => name.endsWith(ext));
}

function get4KFit(width, height) {
  const longEdge = Math.max(width, height);
  const shortEdge = Math.min(width, height);
  const scale = Math.min(1, 3840 / longEdge, 2160 / shortEdge);
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
    needsResize: scale < 1
  };
}

function readImageSize(file) {
  if (!file.type.startsWith("image/")) {
    return Promise.resolve({ ok: true, label: t("resolutionUnknown"), needsResize: false });
  }

  return new Promise((resolve) => {
    const image = new Image();
    const url = URL.createObjectURL(file);
    image.onload = () => {
      const width = image.naturalWidth;
      const height = image.naturalHeight;
      const fit = get4KFit(width, height);
      URL.revokeObjectURL(url);
      resolve({
        ok: true,
        label: fit.needsResize ? `${width}×${height} → ${fit.width}×${fit.height}` : `${width}×${height}`,
        needsResize: fit.needsResize
      });
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ ok: true, label: t("resolutionUnknown"), needsResize: false });
    };
    image.src = url;
  });
}

async function validateFiles(files) {
  for (const file of files) {
    if (!isSupported(file)) {
      return { ok: false, message: `${file.name}: ${t("unsupported")}` };
    }
    const size = await readImageSize(file);
    file.resolutionLabel = size.label;
    file.needsResize = size.needsResize;
  }
  return { ok: true };
}

function makeDisplayUrl(file) {
  if (!file.type.startsWith("image/") || !file.needsResize) {
    return Promise.resolve(URL.createObjectURL(file));
  }

  return new Promise((resolve) => {
    const image = new Image();
    const sourceUrl = URL.createObjectURL(file);
    image.onload = () => {
      const fit = get4KFit(image.naturalWidth, image.naturalHeight);
      const canvas = document.createElement("canvas");
      canvas.width = fit.width;
      canvas.height = fit.height;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, fit.width, fit.height);
      URL.revokeObjectURL(sourceUrl);
      resolve(canvas.toDataURL("image/jpeg", 0.9));
    };
    image.onerror = () => {
      URL.revokeObjectURL(sourceUrl);
      resolve(URL.createObjectURL(file));
    };
    image.src = sourceUrl;
  });
}

function renderPreview() {
  previewList.innerHTML = "";
  if (!state.selectedFiles.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = t("previewEmpty");
    previewList.append(empty);
    return;
  }

  state.selectedFiles.forEach((file) => {
    const item = document.createElement("div");
    item.className = "preview-item";

    const thumb = document.createElement(file.type.startsWith("image/") ? "img" : "div");
    thumb.className = "preview-thumb";
    if (file.type.startsWith("image/")) {
      thumb.src = URL.createObjectURL(file);
      thumb.onload = () => URL.revokeObjectURL(thumb.src);
      thumb.alt = file.name;
    } else {
      thumb.textContent = "MOV";
      thumb.style.display = "grid";
      thumb.style.placeItems = "center";
      thumb.style.color = "#627061";
      thumb.style.fontWeight = "800";
    }

    const info = document.createElement("div");
    const name = document.createElement("strong");
    const meta = document.createElement("small");
    const status = document.createElement("small");
    name.textContent = file.name;
    meta.textContent = `${Math.max(file.size / 1024 / 1024, 0.01).toFixed(2)} MB · ${file.resolutionLabel || t("resolutionUnknown")}`;
    status.className = file.needsResize ? "preview-status warn" : "preview-status ok";
    status.textContent = file.needsResize ? t("fileWillResize") : t("fileReady");
    info.append(name, meta, status);
    item.append(thumb, info);
    previewList.append(item);
  });
}

async function handleFiles(files) {
  const list = Array.from(files);
  const result = await validateFiles(list);
  if (!result.ok) {
    setMessage(result.message);
    return;
  }
  state.selectedFiles = list;
  renderPreview();
  const hasResize = list.some((file) => file.needsResize);
  setMessage(hasResize ? t("tooLarge") : t("selected"), true);
}

async function getIpLocation() {
  try {
    const response = await fetch("https://ipapi.co/json/", { cache: "no-store" });
    if (!response.ok) throw new Error("location request failed");
    const data = await response.json();
    const parts = [data.city, data.region, data.country_name].filter(Boolean);
    return parts.length ? parts.join(" · ") : t("locationUnknown");
  } catch {
    return t("locationUnknown");
  }
}

function hasRiskyText(text) {
  const risky = ["色情", "暴力", "恐怖", "仇恨", "违法", "侵权", "porn", "terror", "hate", "illegal"];
  return risky.some((word) => text.toLowerCase().includes(word.toLowerCase()));
}

uploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const titleInput = document.querySelector("#titleInput");
  const noteInput = document.querySelector("#noteInput");
  const consentInput = document.querySelector("#consentInput");
  const safeInput = document.querySelector("#safeInput");
  const categoryInput = document.querySelector("#categoryInput");

  if (!state.selectedFiles.length) return setMessage(t("chooseFile"));
  if (!consentInput.checked) return setMessage(t("needConsent"));
  if (!safeInput.checked) return setMessage(t("needSafe"));
  if (hasRiskyText(`${titleInput.value} ${noteInput.value}`)) return setMessage(t("blockedWords"));

  setMessage(t("locating"));
  const location = await getIpLocation();
  const isLive = state.selectedFiles.some((file) => /\.(mov|mp4)$/i.test(file.name)) || categoryInput.value === "live";
  const firstImage = state.selectedFiles.find((file) => file.type.startsWith("image/"));
  const url = firstImage ? await makeDisplayUrl(firstImage) : "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80";
  const category = isLive ? "live" : categoryInput.value;

  galleryItems.unshift({
    title: {
      zh: titleInput.value.trim() || state.selectedFiles[0].name,
      en: titleInput.value.trim() || state.selectedFiles[0].name
    },
    category,
    type: isLive ? "live" : "image",
    location: {
      zh: `IP: ${location}`,
      en: `IP: ${location}`
    },
    note: {
      zh: noteInput.value.trim() || "用户上传作品，已添加 IP 定位备注。",
      en: noteInput.value.trim() || "User upload with IP location note."
    },
    url
  });

  state.activeCategory = "all";
  renderFilters();
  renderGallery();
  uploadForm.reset();
  state.selectedFiles = [];
  renderPreview();
  setMessage(t("published"), true);
  document.querySelector("#gallery").scrollIntoView({ behavior: "smooth", block: "start" });
});

fileInput.addEventListener("change", (event) => handleFiles(event.target.files));

["dragenter", "dragover"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropzone.classList.remove("dragover");
  });
});

dropzone.addEventListener("drop", (event) => {
  handleFiles(event.dataTransfer.files);
});

langToggle.addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  applyLanguage();
});

applyLanguage();
