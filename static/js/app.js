document.addEventListener("DOMContentLoaded", () => {
  initMainInterface();
  initLabActivityWorkspace();
});

/* ============================================================================
   1. MAIN INTERFACE: DYNAMIC HANGING CARDS & CAROUSEL
   ============================================================================ */
function initMainInterface() {
  const track = document.getElementById("hangingGalleryTrack");
  const viewport = document.getElementById("hangingGalleryViewport");
  const prevBtn = document.getElementById("carouselPrevBtn");
  const nextBtn = document.getElementById("carouselNextBtn");

  if (!track || !viewport || !window.CVPortfolio) return;

  const activities = CVPortfolio.getLabs();

  track.innerHTML = activities
    .map(
      (lab) => `
      <article class="hanging-unit hanging-unit--${lab.stagger}">
        <div class="red-string" aria-hidden="true"></div>
        <a href="activity.html?lab=${lab.id}"
           class="lab-card text-decoration-none"
           title="Open ${lab.title}">
          <div class="lab-card-inner">
            <div class="lab-card-gradient">
              <div class="lab-card-display-text">
                <span>LAB</span>
                <span>ACTIVITY</span>
                <span>${lab.code}</span>
              </div>
            </div>
          </div>
          <div class="ornate-plaque lab-card-plaque">
            <span class="ornate-plaque-text">${lab.short_label}</span>
          </div>
        </a>
      </article>
    `
    )
    .join("");

  if (!prevBtn || !nextBtn) return;

  const updateNavVisibility = () => {
    const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;
    if (maxScrollLeft <= 4) {
      prevBtn.classList.add("is-hidden");
      nextBtn.classList.add("is-hidden");
      return;
    }
    prevBtn.classList.toggle("is-hidden", viewport.scrollLeft <= 8);
    nextBtn.classList.toggle("is-hidden", viewport.scrollLeft >= maxScrollLeft - 8);
  };

  const scrollStep = () => Math.max(280, Math.round(viewport.clientWidth * 0.45));

  nextBtn.addEventListener("click", () => {
    viewport.scrollBy({ left: scrollStep(), behavior: "smooth" });
  });

  prevBtn.addEventListener("click", () => {
    viewport.scrollBy({ left: -scrollStep(), behavior: "smooth" });
  });

  viewport.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        viewport.scrollLeft += event.deltaY;
      }
    },
    { passive: false }
  );

  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  viewport.addEventListener("mousedown", (e) => {
    isDown = true;
    moved = false;
    startX = e.pageX - viewport.offsetLeft;
    startScrollLeft = viewport.scrollLeft;
  });

  viewport.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const x = e.pageX - viewport.offsetLeft;
    const walk = x - startX;
    if (Math.abs(walk) > 6) moved = true;
    viewport.scrollLeft = startScrollLeft - walk;
  });

  window.addEventListener("mouseup", () => {
    isDown = false;
  });

  viewport.querySelectorAll(".lab-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (moved) e.preventDefault();
    });
  });

  let scrollEndTimeout;
  viewport.addEventListener("scroll", () => {
    updateNavVisibility();
    viewport.classList.add("is-scrolling");
    window.clearTimeout(scrollEndTimeout);
    scrollEndTimeout = window.setTimeout(() => {
      viewport.classList.remove("is-scrolling");
    }, 180);
  });
  window.addEventListener("resize", updateNavVisibility);
  updateNavVisibility();
}

/* ============================================================================
   2. LAB ACTIVITY INTERFACE: GENERIC WORKSPACE & REPORT EXPORTER
   ============================================================================ */
function initLabActivityWorkspace() {
  const body = document.querySelector(".activity-interface-body");
  if (!body || !window.CVPortfolio || !window.CVUtils) return;

  const urlParams = new URLSearchParams(window.location.search);
  let labId = parseInt(urlParams.get("lab"), 10);
  if (isNaN(labId)) {
    const pathMatch = window.location.pathname.match(/(\d+)/);
    labId = pathMatch ? parseInt(pathMatch[1], 10) : 1;
  }

  const activities = CVPortfolio.getLabs();
  const activity = CVPortfolio.getLabById(labId);

  const titleEl = document.getElementById("activityMainTitle");
  const subtitleEl = document.getElementById("activityCourseSubtitle");
  const objectiveEl = document.getElementById("activityObjectiveText");
  const quickSwitcher = document.getElementById("labQuickSwitcher");

  document.title = `${activity.title} — Computer Vision`;
  if (titleEl) titleEl.textContent = activity.title;
  if (subtitleEl) subtitleEl.textContent = activity.course_info || "";
  if (objectiveEl) objectiveEl.textContent = activity.objective;

  if (quickSwitcher) {
    quickSwitcher.innerHTML = activities
      .map(
        (item) =>
          `<option value="activity.html?lab=${item.id}" ${item.id === activity.id ? "selected" : ""}>${item.short_label}</option>`
      )
      .join("");

    quickSwitcher.addEventListener("change", (e) => {
      window.location.href = e.target.value;
    });
  }

  let baseCanvas = CVUtils.createCalibrationSampleCanvas(360, 360);
  let activeTab = activity.tabs[0];
  let latestInputDataUrl = "";
  let latestOutputDataUrl = "";
  let latestMetrics = {};

  const tabsContainer = document.getElementById("activityTabsContainer");
  const activeTabInput = document.getElementById("activeTabInput");
  const leftFrameLabel = document.getElementById("leftFrameLabel");
  const rightFrameLabel = document.getElementById("rightFrameLabel");
  const activeTabDesc = document.getElementById("activeTabDescription");
  const dynamicControlsContainer = document.getElementById("dynamicControlsContainer");

  const inputImg = document.getElementById("inputPreviewImg");
  const inputHint = document.getElementById("inputPlaceholderText");
  const outputImg = document.getElementById("outputPreviewImg");
  const outputHint = document.getElementById("outputPlaceholderText");
  const metricsList = document.getElementById("metricsList");

  if (tabsContainer) {
    tabsContainer.innerHTML = activity.tabs
      .map(
        (tab, idx) => `
        <button type="button"
                class="pill-tab-btn ${idx === 0 ? "active" : ""}"
                data-tab-id="${tab.id}">
          ${tab.label}
        </button>
      `
      )
      .join("");

    tabsContainer.querySelectorAll(".pill-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = activity.tabs.find((t) => t.id === btn.dataset.tabId);
        if (!chosen) return;
        tabsContainer.querySelectorAll(".pill-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectTab(chosen);
      });
    });
  }

  function renderDynamicControls(tab) {
    if (!dynamicControlsContainer) return;
    const controls = tab.controls || [];
    if (controls.length === 0) {
      dynamicControlsContainer.innerHTML = "";
      return;
    }

    dynamicControlsContainer.innerHTML = controls
      .map((ctrl) => {
        let maxVal = ctrl.max;
        let defVal = ctrl.default;
        if (ctrl.name === "pixel_x") {
          maxVal = Math.max(1, baseCanvas.width - 1);
          defVal = Math.min(defVal, maxVal);
        } else if (ctrl.name === "pixel_y") {
          maxVal = Math.max(1, baseCanvas.height - 1);
          defVal = Math.min(defVal, maxVal);
        }

        if (ctrl.type === "range") {
          return `
            <div class="mb-2">
              <div class="d-flex justify-content-between">
                <label for="ctrl_${ctrl.name}" class="details-label">${ctrl.label}</label>
                <span class="details-param-val" id="val_${ctrl.name}">${defVal}</span>
              </div>
              <input type="range"
                     class="form-range custom-range"
                     id="ctrl_${ctrl.name}"
                     name="${ctrl.name}"
                     min="${ctrl.min}"
                     max="${maxVal}"
                     step="${ctrl.step}"
                     value="${defVal}">
            </div>
          `;
        }

        if (ctrl.type === "select") {
          const opts = (ctrl.options || [])
            .map(
              (o) =>
                `<option value="${o.value}" ${String(o.value) === String(ctrl.default) ? "selected" : ""}>${o.label}</option>`
            )
            .join("");
          return `
            <div class="mb-2">
              <label for="ctrl_${ctrl.name}" class="details-label">${ctrl.label}</label>
              <select class="form-select form-select-sm custom-select"
                      id="ctrl_${ctrl.name}"
                      name="${ctrl.name}">
                ${opts}
              </select>
            </div>
          `;
        }
        return "";
      })
      .join("");

    dynamicControlsContainer.querySelectorAll(".custom-range").forEach((slider) => {
      const badge = document.getElementById(`val_${slider.name}`);
      slider.addEventListener("input", () => {
        if (badge) badge.textContent = slider.value;
        executePipeline();
      });
    });

    dynamicControlsContainer.querySelectorAll(".custom-select").forEach((sel) => {
      sel.addEventListener("change", () => executePipeline());
    });
  }

  function selectTab(tab) {
    activeTab = tab;
    if (activeTabInput) activeTabInput.value = tab.id;
    if (leftFrameLabel) leftFrameLabel.textContent = tab.left_label || "INPUT";
    if (rightFrameLabel) rightFrameLabel.textContent = tab.right_label || "OUTPUT";
    if (activeTabDesc) activeTabDesc.textContent = tab.description || "";

    const hintEl = document.getElementById("interactionHintText");
    if (hintEl) {
      hintEl.textContent =
        tab.interactionHint ||
        "Built-in calibration sample active. Upload any JPG/PNG to test with your own image.";
    }

    renderDynamicControls(tab);
    executePipeline();
  }

  function gatherCurrentParams() {
    const params = {};
    if (!dynamicControlsContainer) return params;
    dynamicControlsContainer.querySelectorAll("input, select").forEach((el) => {
      if (el.name) params[el.name] = el.value;
    });
    return params;
  }

  function executePipeline() {
    const params = gatherCurrentParams();
    let result;

    if (typeof activity.run === "function") {
      result = activity.run(activeTab.id, baseCanvas, params);
    } else {
      const fallbackUrl = baseCanvas.toDataURL("image/png");
      result = {
        inputDataUrl: fallbackUrl,
        outputDataUrl: fallbackUrl,
        metrics: {
          "img.shape": `(${baseCanvas.height}, ${baseCanvas.width}, 3)`,
          Status: "Awaiting activity instructions"
        }
      };
    }

    latestInputDataUrl = result.inputDataUrl;
    latestOutputDataUrl = result.outputDataUrl;
    latestMetrics = result.metrics || {};

    if (inputImg) {
      inputImg.src = latestInputDataUrl;
      inputImg.classList.remove("is-hidden");
    }
    if (inputHint) inputHint.classList.add("is-hidden");

    if (outputImg) {
      outputImg.src = latestOutputDataUrl;
      outputImg.classList.remove("is-hidden");
    }
    if (outputHint) outputHint.classList.add("is-hidden");

    if (metricsList) {
      metricsList.innerHTML = Object.entries(latestMetrics)
        .map(([k, v]) => `<li><span>${k}:</span> <strong>${v}</strong></li>`)
        .join("");
    }
  }

  // Generic Click-to-Pick Coordinate Support for any tab with enablePixelPicker: true
  if (inputImg) {
    inputImg.addEventListener("click", (e) => {
      if (!activeTab.enablePixelPicker) return;
      const rect = inputImg.getBoundingClientRect();
      const naturalW = baseCanvas.width;
      const naturalH = baseCanvas.height;

      const scale = Math.min(rect.width / naturalW, rect.height / naturalH);
      const renderedW = naturalW * scale;
      const renderedH = naturalH * scale;
      const offsetX = (rect.width - renderedW) / 2;
      const offsetY = (rect.height - renderedH) / 2;

      const clickX = e.clientX - rect.left - offsetX;
      const clickY = e.clientY - rect.top - offsetY;

      if (clickX < 0 || clickY < 0 || clickX > renderedW || clickY > renderedH) return;

      const px = Math.min(naturalW - 1, Math.max(0, Math.round(clickX / scale)));
      const py = Math.min(naturalH - 1, Math.max(0, Math.round(clickY / scale)));

      const xSlider = document.getElementById("ctrl_pixel_x");
      const ySlider = document.getElementById("ctrl_pixel_y");
      const xBadge = document.getElementById("val_pixel_x");
      const yBadge = document.getElementById("val_pixel_y");

      if (xSlider) xSlider.value = px;
      if (ySlider) ySlider.value = py;
      if (xBadge) xBadge.textContent = px;
      if (yBadge) yBadge.textContent = py;

      executePipeline();
    });
  }

  // Handle Custom Image Upload
  const imageInput = document.getElementById("cvImageInput");
  if (imageInput) {
    imageInput.addEventListener("change", () => {
      const file = imageInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 560;
          let targetW = img.width;
          let targetH = img.height;
          if (Math.max(targetW, targetH) > maxDim) {
            const ratio = maxDim / Math.max(targetW, targetH);
            targetW = Math.round(targetW * ratio);
            targetH = Math.round(targetH * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          canvas.getContext("2d").drawImage(img, 0, 0, targetW, targetH);
          baseCanvas = canvas;

          renderDynamicControls(activeTab);
          const simSelect = document.getElementById("ctrl_contrast_sim");
          if (simSelect) simSelect.value = "none";

          executePipeline();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  const form = document.getElementById("cvExecutionForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      executePipeline();
    });
  }

  const resetBtn = document.getElementById("resetCanvasBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (imageInput) imageInput.value = "";
      baseCanvas = CVUtils.createCalibrationSampleCanvas(360, 360);
      renderDynamicControls(activeTab);
      executePipeline();
    });
  }

  const viewSourceBtn = document.getElementById("viewSourceBtn");
  const sourceContent = document.getElementById("sourceCodeContent");
  const sourceTitle = document.getElementById("sourceCodeModalLabel");
  const sourceBadge = document.getElementById("sourceFilenameBadge");
  const copySourceBtn = document.getElementById("copySourceBtn");

  if (viewSourceBtn && sourceContent) {
    viewSourceBtn.addEventListener("click", () => {
      if (sourceTitle) sourceTitle.textContent = `${activity.title} — Python OpenCV Source`;
      if (sourceBadge) sourceBadge.textContent = `lab_activity_${activity.code}.py`;
      sourceContent.textContent = activity.python_source || "# No source code available.";
    });
  }

  if (copySourceBtn && sourceContent) {
    copySourceBtn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(sourceContent.textContent);
      const orig = copySourceBtn.textContent;
      copySourceBtn.textContent = "Copied!";
      setTimeout(() => {
        copySourceBtn.textContent = orig;
      }, 1500);
    });
  }

  const downloadReportBtn = document.getElementById("downloadReportBtn");
  if (downloadReportBtn) {
    downloadReportBtn.addEventListener("click", () => {
      exportWordLabReport(activity, activeTab, latestInputDataUrl, latestOutputDataUrl, latestMetrics);
    });
  }

  selectTab(activeTab);
}

/* ============================================================================
   3. HARD-COPY LABORATORY REPORT GENERATOR (.DOCX EXPORT)
   ============================================================================ */
(() => {
  const VALID_CODES = new Set(["01", "02", "03", "04", "05", "06", "07"]);

  function toLabCode(raw) {
    if (raw === null || raw === undefined) return null;
    const match = String(raw).match(/0?([1-7])\b/);
    if (!match) return null;
    const padded = match[1].padStart(2, "0");
    return VALID_CODES.has(padded) ? padded : null;
  }

  function getActiveLabCode() {
    // 1. Check URL query parameters (?lab=6, ?id=06, etc.)
    const params = new URLSearchParams(window.location.search);
    for (const key of ["lab", "id", "activity", "code"]) {
      const code = toLabCode(params.get(key));
      if (code) return code;
    }

    // 2. Check the active lab heading or dropdown pill (e.g., "LAB ACTIVITY 06")
    const labLabelEl = Array.from(
      document.querySelectorAll("h1, h2, button, a, span, [id*='title'], [class*='title']")
    ).find((el) => /LAB\s+ACTIVITY\s+0?[1-7]\b/i.test(el.textContent || ""));

    if (labLabelEl) {
      const code = toLabCode(labLabelEl.textContent);
      if (code) return code;
    }

    return "01";
  }

  function findExistingReportButton() {
    return Array.from(document.querySelectorAll("button, a")).find((el) =>
      /report\s*\(\.docx\)/i.test(el.textContent || "")
    );
  }

  function syncReportButton() {
    const btn = findExistingReportButton();
    if (!btn) return;

    const code = getActiveLabCode();
    const filename = `lab${code}_report.docx`;
    const filePath = `../static/reports/${filename}`;

    btn.title = `Download ${filename}`;
    btn.dataset.reportFile = filePath;
    btn.dataset.reportName = filename;

    if (btn.tagName === "A") {
      btn.setAttribute("href", filePath);
      btn.setAttribute("download", filename);
    }
  }

  // Capture-phase click handler so existing button triggers the .docx download directly
  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("button, a");
      if (!btn || !/report\s*\(\.docx\)/i.test(btn.textContent || "")) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      const code = getActiveLabCode();
      const filename = `lab${code}_report.docx`;
      const filePath = `../static/reports/${filename}`;

      const tempLink = document.createElement("a");
      tempLink.href = filePath;
      tempLink.setAttribute("download", filename);
      tempLink.style.display = "none";
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    },
    true
  );

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncReportButton);
  } else {
    syncReportButton();
  }

  const observer = new MutationObserver(syncReportButton);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
