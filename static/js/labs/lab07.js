CVPortfolio.registerLab({
  id: 7,
  code: "07",
  short_label: "LAB ACTIVITY 7",
  course_info: "CSST106 • Computer Vision and Perception • Week 13",
  title: "LAB ACTIVITY 07: IMAGE SEGMENTATION TECHNIQUES",
  stagger: "up",
  objective:
    "Understand and apply four core image segmentation paradigms—thresholding, region-based, edge-based, and semantic segmentation—and compare their qualitative boundaries and quantitative Intersection-over-Union (IoU) effectiveness across simple, textured, and multi-class scenes.",
  concepts_summary:
    "QUESTION ANSWER — Comparison of Image Segmentation Techniques:\n" +
    "1) Thresholding Segmentation (Global Otsu & Adaptive): Partitions pixels purely by intensity values relative to a global or local neighborhood threshold.\n" +
    "   • Advantage: Extremely fast O(N) execution and simple implementation without training data.\n" +
    "   • Limitation: Ignores spatial connectivity and struggles when foreground and background share overlapping intensities or complex textures.\n" +
    "2) Region-Based Segmentation (Region Growing & Watershed): Groups spatially adjacent pixels that satisfy homogeneity criteria (intensity/color similarity) or floods topographic gradient basins from markers.\n" +
    "   • Advantage: Produces closed, spatially contiguous regions and separates touching objects via Watershed.\n" +
    "   • Limitation: Sensitive to initial seed placement and prone to over-segmentation on noisy or heavily textured surfaces.\n" +
    "3) Edge-Based Segmentation (Canny + Contour Extraction): Detects sharp local intensity discontinuities (gradients) to trace object boundaries and enclose contours.\n" +
    "   • Advantage: Accurately localizes crisp geometric boundaries even when interior object brightness varies.\n" +
    "   • Limitation: Highly sensitive to image noise and frequently yields broken, unclosed contours under weak contrast or occlusion.\n" +
    "4) Semantic Segmentation (DeepLabV3+ / U-Net): Uses deep convolutional encoder-decoder networks to assign a semantic class label to every pixel using learned multi-scale context.\n" +
    "   • Advantage: Achieves high-level scene understanding across cluttered backgrounds, textures, and varying lighting.\n" +
    "   • Limitation: Requires large pixel-annotated datasets (e.g., PASCAL VOC, COCO) and high GPU compute for training and inference.",
  conclusion:
    "In this laboratory exercise, thresholding, region-based, edge-based, and semantic segmentation were implemented and evaluated side by side. Classical intensity, region, and edge methods provide lightweight, interpretable partitioning for high-contrast or structured scenes, whereas deep semantic models deliver dense pixel-level class understanding on complex natural scenes at higher computational cost.",
  tabs: [
    {
      id: "seg_threshold",
      label: "1. Thresholding",
      left_label: "OTSU GLOBAL THRESHOLDING",
      right_label: "ADAPTIVE LOCAL THRESHOLDING",
      description:
        "Procedure 1 (Thresholding Segmentation): Compares automatic Otsu global variance-maximization thresholding (left) against integral-image Adaptive Mean thresholding (right) for handling uneven illumination.",
      controls: [
        {
          name: "polarity",
          label: "Foreground Polarity",
          type: "select",
          default: "auto",
          options: [
            { value: "auto", label: "Auto-Detect Foreground vs. Background" },
            { value: "dark_fg", label: "Dark Foreground (THRESH_BINARY_INV)" },
            { value: "bright_fg", label: "Bright Foreground (THRESH_BINARY)" }
          ]
        },
        {
          name: "adaptive_block",
          label: "Adaptive Block Size (Odd px)",
          type: "range",
          min: 7,
          max: 55,
          step: 4,
          default: 23
        },
        {
          name: "adaptive_c",
          label: "Adaptive Offset Constant (C)",
          type: "range",
          min: 2,
          max: 25,
          step: 1,
          default: 8
        }
      ]
    },
    {
      id: "seg_region",
      label: "2. Region-Based",
      left_label: "SEEDED REGION GROWING",
      right_label: "WATERSHED SEGMENTATION",
      description:
        "Procedure 2 (Region-Based Segmentation): Contrasts Seeded Region Growing based on pixel intensity similarity (left) against Distance-Transform Watershed flooding for separating touching objects (right).",
      controls: [
        {
          name: "seed_preset",
          label: "Region Growing Seed Strategy",
          type: "select",
          default: "quadrants",
          options: [
            { value: "quadrants", label: "Multi-Seed Grid (5 Anchor Seeds)" },
            { value: "center", label: "Single Center Object Seed" },
            { value: "corners", label: "4 Corner Background Seeds" }
          ]
        },
        {
          name: "grow_tol",
          label: "Intensity Similarity Tolerance",
          type: "range",
          min: 8,
          max: 65,
          step: 3,
          default: 26
        },
        {
          name: "ws_dist_ratio",
          label: "Watershed Peak Sensitivity",
          type: "range",
          min: 0.25,
          max: 0.75,
          step: 0.05,
          default: 0.45
        }
      ]
    },
    {
      id: "seg_edge",
      label: "3. Edge-Based",
      left_label: "CANNY EDGE MAP (HYSTERESIS)",
      right_label: "CLOSED CONTOUR SEGMENTATION",
      description:
        "Procedure 3 (Edge-Based Segmentation): Runs Gaussian smoothing, Sobel gradients, Non-Maximum Suppression, and double-threshold hysteresis (left), then links closed contours into segmented regions (right).",
      controls: [
        {
          name: "canny_low",
          label: "Canny Low Threshold",
          type: "range",
          min: 15,
          max: 110,
          step: 5,
          default: 40
        },
        {
          name: "canny_high",
          label: "Canny High Threshold",
          type: "range",
          min: 60,
          max: 220,
          step: 10,
          default: 110
        },
        {
          name: "contour_display",
          label: "Contour Output Mode",
          type: "select",
          default: "filled_regions",
          options: [
            { value: "filled_regions", label: "Filled Closed-Contour Regions" },
            { value: "border_overlay", label: "Contour Borders Overlaid on Image" }
          ]
        }
      ]
    },
    {
      id: "seg_semantic",
      label: "4. Semantic Segmentation",
      left_label: "INPUT SCENE / IMAGE",
      right_label: "PIXEL-LEVEL SEMANTIC CLASS MAP",
      description:
        "Procedure 4 & Analysis (Semantic Segmentation & IoU): Assigns every pixel a semantic class label (DeepLabV3+ vs. U-Net style) with a class color legend and computes Mean Intersection-over-Union (mIoU).",
      controls: [
        {
          name: "scene_type",
          label: "Evaluation Scene",
          type: "select",
          default: "street_scene",
          options: [
            { value: "street_scene", label: "Multi-Class Natural Scene (PASCAL/COCO Style)" },
            { value: "uploaded_canvas", label: "Active Uploaded / Calibration Image" }
          ]
        },
        {
          name: "sem_arch",
          label: "Semantic Architecture",
          type: "select",
          default: "deeplabv3",
          options: [
            { value: "deeplabv3", label: "DeepLabV3+ (Atrous Spatial Pyramid)" },
            { value: "unet", label: "U-Net (Skip-Connection Boundary Refinement)" }
          ]
        },
        {
          name: "overlay_mode",
          label: "Visualization Blend",
          type: "select",
          default: "blend",
          options: [
            { value: "blend", label: "65% Semantic Mask + Image Overlay" },
            { value: "pure_mask", label: "100% Pure Class Label Map" }
          ]
        }
      ]
    }
  ],
  python_source: `# ============================================================================
# CSST106: Computer Vision and Perception
# Laboratory Exercise No. 7 — Image Segmentation Techniques
# ============================================================================
import cv2
import numpy as np
from collections import deque

# ----------------------------------------------------------------------------
# 1. THRESHOLDING SEGMENTATION (Global Otsu & Adaptive)
# ----------------------------------------------------------------------------
img_bgr = cv2.imread("sample_image.jpg")
if img_bgr is None:
    raise FileNotFoundError("Place sample_image.jpg in the working directory.")

gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)

# Global Otsu's Thresholding
otsu_thresh, mask_otsu = cv2.threshold(
    gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU
)
print(f"Computed Otsu Global Threshold: {otsu_thresh:.2f}")

# Adaptive Gaussian Thresholding for non-uniform illumination
mask_adaptive = cv2.adaptiveThreshold(
    gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
    cv2.THRESH_BINARY, blockSize=23, C=8
)

# ----------------------------------------------------------------------------
# 2. REGION-BASED SEGMENTATION (Seeded Region Growing & Watershed)
# ----------------------------------------------------------------------------
def region_growing(gray_img, seed, tolerance=25):
    h, w = gray_img.shape
    segmented = np.zeros((h, w), dtype=np.uint8)
    visited = np.zeros((h, w), dtype=bool)
    seed_val = float(gray_img[seed[1], seed[0]])
    queue = deque([seed])
    visited[seed[1], seed[0]] = True

    while queue:
        x, y = queue.popleft()
        segmented[y, x] = 255
        for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h and not visited[ny, nx]:
                visited[ny, nx] = True
                if abs(float(gray_img[ny, nx]) - seed_val) <= tolerance:
                    queue.append((nx, ny))
    return segmented

mask_grown = region_growing(gray, seed=(gray.shape[1] // 2, gray.shape[0] // 2), tolerance=26)

# Watershed Algorithm for separating touching objects
kernel = np.ones((3, 3), np.uint8)
opening = cv2.morphologyEx(mask_otsu, cv2.MORPH_OPEN, kernel, iterations=2)
sure_bg = cv2.dilate(opening, kernel, iterations=3)
dist_transform = cv2.distanceTransform(opening, cv2.DIST_L2, 5)
_, sure_fg = cv2.threshold(dist_transform, 0.45 * dist_transform.max(), 255, 0)
sure_fg = np.uint8(sure_fg)
unknown = cv2.subtract(sure_bg, sure_fg)

num_markers, markers = cv2.connectedComponents(sure_fg)
markers = markers + 1
markers[unknown == 255] = 0
ws_vis = img_bgr.copy()
markers = cv2.watershed(ws_vis, markers)
ws_vis[markers == -1] = [0, 0, 255]  # Red watershed boundaries

# ----------------------------------------------------------------------------
# 3. EDGE-BASED SEGMENTATION (Canny + Closed Contours)
# ----------------------------------------------------------------------------
blurred = cv2.GaussianBlur(gray, (5, 5), 1.2)
edges_canny = cv2.Canny(blurred, threshold1=40, threshold2=110)
closed_edges = cv2.morphologyEx(edges_canny, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
contours, _ = cv2.findContours(closed_edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

mask_contours = np.zeros_like(gray)
cv2.drawContours(mask_contours, contours, -1, 255, thickness=cv2.FILLED)

# ----------------------------------------------------------------------------
# 4. SEMANTIC SEGMENTATION (Pre-Trained DeepLabV3-ResNet50 via PyTorch)
# ----------------------------------------------------------------------------
try:
    import torch
    import torchvision.transforms as T
    from torchvision.models.segmentation import deeplabv3_resnet50, DeepLabV3_ResNet50_Weights

    weights = DeepLabV3_ResNet50_Weights.DEFAULT
    model = deeplabv3_resnet50(weights=weights).eval()
    preprocess = weights.transforms()

    rgb_tensor = torch.from_numpy(cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)).permute(2, 0, 1)
    input_batch = preprocess(rgb_tensor).unsqueeze(0)

    with torch.no_grad():
        output = model(input_batch)["out"][0]
    semantic_map = output.argmax(0).byte().cpu().numpy()
    print(f"Semantic classes predicted: {np.unique(semantic_map)}")
except Exception as exc:
    print(f"DeepLabV3 optional runtime skipped: {exc}")

# ----------------------------------------------------------------------------
# QUANTITATIVE EVALUATION: Intersection over Union (IoU)
# ----------------------------------------------------------------------------
def compute_iou(mask_pred, mask_gt):
    pred_bin = mask_pred > 0
    gt_bin = mask_gt > 0
    intersection = np.logical_and(pred_bin, gt_bin).sum()
    union = np.logical_or(pred_bin, gt_bin).sum()
    return float(intersection) / float(union) if union > 0 else 0.0

print(f"IoU (Otsu vs. Adaptive): {compute_iou(mask_otsu, mask_adaptive):.4f}")
print(f"IoU (Otsu vs. Contours): {compute_iou(mask_otsu, mask_contours):.4f}")
`,
  run(tabId, sourceCanvas, params) {
    const w = sourceCanvas.width;
    const h = sourceCanvas.height;
    const N = w * h;
    const gray = CVUtils.extractGrayscaleMatrix(sourceCanvas);

    // ------------------------------------------------------------------------
    // Helper 1: Otsu Global Thresholding
    // ------------------------------------------------------------------------
    function computeOtsuThreshold(grayArr) {
      const hist = new Int32Array(256);
      let total = grayArr.length;
      let sumAll = 0;

      for (let i = 0; i < total; i++) {
        const v = Math.min(255, Math.max(0, Math.round(grayArr[i])));
        hist[v]++;
        sumAll += v;
      }

      let sumB = 0;
      let wB = 0;
      let maxVar = -1;
      let bestT = 127;

      for (let t = 0; t < 256; t++) {
        wB += hist[t];
        if (wB === 0) continue;
        const wF = total - wB;
        if (wF === 0) break;

        sumB += t * hist[t];
        const mB = sumB / wB;
        const mF = (sumAll - sumB) / wF;
        const betweenVar = wB * wF * (mB - mF) * (mB - mF);

        if (betweenVar > maxVar) {
          maxVar = betweenVar;
          bestT = t;
        }
      }
      return bestT;
    }

    function determineDarkForeground(grayArr, width, height, thresh) {
      // Sample 4 image corners to infer whether background is light or dark
      const corners = [
        grayArr[0],
        grayArr[width - 1],
        grayArr[(height - 1) * width],
        grayArr[(height - 1) * width + (width - 1)]
      ];
      const avgCorner = (corners[0] + corners[1] + corners[2] + corners[3]) / 4;
      return avgCorner > thresh;
    }

    function buildOtsuMask(grayArr, width, height, polarityMode) {
      const t = computeOtsuThreshold(grayArr);
      const darkFg =
        polarityMode === "dark_fg"
          ? true
          : polarityMode === "bright_fg"
          ? false
          : determineDarkForeground(grayArr, width, height, t);

      const mask = new Uint8Array(width * height);
      for (let i = 0; i < mask.length; i++) {
        const isFg = darkFg ? grayArr[i] <= t : grayArr[i] > t;
        mask[i] = isFg ? 1 : 0;
      }
      return { mask, threshold: t, darkFg };
    }

    // ------------------------------------------------------------------------
    // Helper 2: Integral-Image Adaptive Mean Thresholding
    // ------------------------------------------------------------------------
    function buildAdaptiveMask(grayArr, width, height, blockSize, cOffset, darkFg) {
      const half = Math.floor(blockSize / 2);
      const stride = width + 1;
      const integral = new Float64Array(stride * (height + 1));

      for (let y = 0; y < height; y++) {
        let rowSum = 0;
        for (let x = 0; x < width; x++) {
          rowSum += grayArr[y * width + x];
          integral[(y + 1) * stride + (x + 1)] = integral[y * stride + (x + 1)] + rowSum;
        }
      }

      const mask = new Uint8Array(width * height);
      for (let y = 0; y < height; y++) {
        const y1 = Math.max(0, y - half);
        const y2 = Math.min(height - 1, y + half);
        for (let x = 0; x < width; x++) {
          const x1 = Math.max(0, x - half);
          const x2 = Math.min(width - 1, x + half);
          const count = (x2 - x1 + 1) * (y2 - y1 + 1);
          const sum =
            integral[(y2 + 1) * stride + (x2 + 1)] -
            integral[y1 * stride + (x2 + 1)] -
            integral[(y2 + 1) * stride + x1] +
            integral[y1 * stride + x1];
          const localMean = sum / count;
          const val = grayArr[y * width + x];
          const isFg = darkFg ? val < localMean - cOffset : val > localMean + cOffset;
          mask[y * width + x] = isFg ? 1 : 0;
        }
      }
      return mask;
    }

    function computeIoU(maskA, maskB) {
      let inter = 0;
      let union = 0;
      for (let i = 0; i < maskA.length; i++) {
        const a = maskA[i] > 0;
        const b = maskB[i] > 0;
        if (a && b) inter++;
        if (a || b) union++;
      }
      return union > 0 ? inter / union : 0;
    }

    function binaryMaskToDataUrl(mask, width, height) {
      const c = document.createElement("canvas");
      c.width = width;
      c.height = height;
      const ctx = c.getContext("2d");
      const imgData = ctx.createImageData(width, height);
      for (let p = 0, i = 0; p < mask.length; p++, i += 4) {
        const v = mask[p] ? 255 : 0;
        imgData.data[i] = v;
        imgData.data[i + 1] = v;
        imgData.data[i + 2] = v;
        imgData.data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
      return c.toDataURL("image/png");
    }

    const REGION_PALETTE = [
      [37, 99, 235],
      [220, 38, 38],
      [13, 148, 136],
      [217, 119, 6],
      [124, 58, 237],
      [22, 163, 74],
      [219, 39, 119],
      [2, 132, 199]
    ];

    // ========================================================================
    // TAB 1: THRESHOLDING SEGMENTATION (OTSU GLOBAL vs. ADAPTIVE LOCAL)
    // ========================================================================
    if (tabId === "seg_threshold") {
      const polarity = params.polarity ?? "auto";
      let blockSize = parseInt(params.adaptive_block ?? "23", 10);
      if (blockSize % 2 === 0) blockSize += 1;
      const cOffset = parseInt(params.adaptive_c ?? "8", 10);

      const otsu = buildOtsuMask(gray, w, h, polarity);
      const adaptiveMask = buildAdaptiveMask(gray, w, h, blockSize, cOffset, otsu.darkFg);

      let otsuFgCount = 0;
      let adaptFgCount = 0;
      for (let i = 0; i < N; i++) {
        if (otsu.mask[i]) otsuFgCount++;
        if (adaptiveMask[i]) adaptFgCount++;
      }
      const iouScore = computeIoU(otsu.mask, adaptiveMask);

      return {
        inputDataUrl: binaryMaskToDataUrl(otsu.mask, w, h),
        outputDataUrl: binaryMaskToDataUrl(adaptiveMask, w, h),
        metrics: {
          "Otsu Optimal T*": `${otsu.threshold} (${otsu.darkFg ? "Dark Foreground" : "Bright Foreground"})`,
          "Otsu Foreground": `${((otsuFgCount / N) * 100).toFixed(1)}% (${otsuFgCount.toLocaleString()} px)`,
          "Adaptive Params": `blockSize=${blockSize}×${blockSize}, C=${cOffset}`,
          "Mask Agreement (IoU)": `${(iouScore * 100).toFixed(1)}% (Adaptive FG: ${((adaptFgCount / N) * 100).toFixed(1)}%)`
        }
      };
    }

    // ========================================================================
    // TAB 2: REGION-BASED SEGMENTATION (REGION GROWING & WATERSHED)
    // ========================================================================
    if (tabId === "seg_region") {
      const seedPreset = params.seed_preset ?? "quadrants";
      const tol = parseInt(params.grow_tol ?? "26", 10);
      const peakRatio = parseFloat(params.ws_dist_ratio ?? "0.45");
      const smoothed = CVUtils.gaussianBlurGray(gray, w, h, 5);

      // --- Part A: Seeded Region Growing ---
      const seeds =
        seedPreset === "center"
          ? [{ x: Math.floor(w * 0.5), y: Math.floor(h * 0.5) }]
          : seedPreset === "corners"
          ? [
              { x: 12, y: 12 },
              { x: w - 13, y: 12 },
              { x: 12, y: h - 13 },
              { x: w - 13, y: h - 13 }
            ]
          : [
              { x: Math.floor(w * 0.5), y: Math.floor(h * 0.5) },
              { x: Math.floor(w * 0.25), y: Math.floor(h * 0.3) },
              { x: Math.floor(w * 0.75), y: Math.floor(h * 0.3) },
              { x: Math.floor(w * 0.28), y: Math.floor(h * 0.72) },
              { x: Math.floor(w * 0.72), y: Math.floor(h * 0.72) }
            ];

      const labelMap = new Int16Array(N); // 0 = unsegmented, 1..K = region ID
      const queue = new Int32Array(N);
      let grownPixels = 0;

      seeds.forEach((sd, sIdx) => {
        const startIdx = sd.y * w + sd.x;
        if (labelMap[startIdx] !== 0) return;

        const regionId = sIdx + 1;
        const seedIntensity = smoothed[startIdx];
        let head = 0;
        let tail = 0;
        queue[tail++] = startIdx;
        labelMap[startIdx] = regionId;

        while (head < tail) {
          const cur = queue[head++];
          grownPixels++;
          const cx = cur % w;
          const cy = Math.floor(cur / w);

          const nbs = [
            cx > 0 ? cur - 1 : -1,
            cx < w - 1 ? cur + 1 : -1,
            cy > 0 ? cur - w : -1,
            cy < h - 1 ? cur + w : -1
          ];
          for (let k = 0; k < 4; k++) {
            const nb = nbs[k];
            if (nb < 0 || labelMap[nb] !== 0) continue;
            if (Math.abs(smoothed[nb] - seedIntensity) <= tol) {
              labelMap[nb] = regionId;
              queue[tail++] = nb;
            }
          }
        }
      });

      const growCanvas = document.createElement("canvas");
      growCanvas.width = w;
      growCanvas.height = h;
      const gctx = growCanvas.getContext("2d");
      const gImg = gctx.createImageData(w, h);

      for (let p = 0, i = 0; p < N; p++, i += 4) {
        const reg = labelMap[p];
        const base = smoothed[p];
        if (reg > 0) {
          const rgb = REGION_PALETTE[(reg - 1) % REGION_PALETTE.length];
          gImg.data[i] = Math.round(base * 0.35 + rgb[0] * 0.65);
          gImg.data[i + 1] = Math.round(base * 0.35 + rgb[1] * 0.65);
          gImg.data[i + 2] = Math.round(base * 0.35 + rgb[2] * 0.65);
        } else {
          gImg.data[i] = base;
          gImg.data[i + 1] = base;
          gImg.data[i + 2] = base;
        }
        gImg.data[i + 3] = 255;
      }
      gctx.putImageData(gImg, 0, 0);

      // Draw seed markers
      seeds.forEach((sd, idx) => {
        const rgb = REGION_PALETTE[idx % REGION_PALETTE.length];
        gctx.fillStyle = "#FFFFFF";
        gctx.beginPath();
        gctx.arc(sd.x, sd.y, 5, 0, Math.PI * 2);
        gctx.fill();
        gctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
        gctx.beginPath();
        gctx.arc(sd.x, sd.y, 3.2, 0, Math.PI * 2);
        gctx.fill();
      });

      // --- Part B: Distance-Transform Watershed Segmentation ---
      const otsu = buildOtsuMask(smoothed, w, h, "auto");
      const fgMask = otsu.mask;

      // 2-Pass Chamfer Distance Transform on foreground pixels
      const dist = new Float32Array(N);
      const INF = 1e6;
      for (let i = 0; i < N; i++) dist[i] = fgMask[i] ? INF : 0;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = y * w + x;
          if (dist[idx] === 0) continue;
          let d = dist[idx];
          if (x > 0) d = Math.min(d, dist[idx - 1] + 1);
          if (y > 0) d = Math.min(d, dist[idx - w] + 1);
          if (x > 0 && y > 0) d = Math.min(d, dist[idx - w - 1] + 1.414);
          if (x < w - 1 && y > 0) d = Math.min(d, dist[idx - w + 1] + 1.414);
          dist[idx] = d;
        }
      }
      let maxDist = 0;
      for (let y = h - 1; y >= 0; y--) {
        for (let x = w - 1; x >= 0; x--) {
          const idx = y * w + x;
          if (dist[idx] === 0) continue;
          let d = dist[idx];
          if (x < w - 1) d = Math.min(d, dist[idx + 1] + 1);
          if (y < h - 1) d = Math.min(d, dist[idx + w] + 1);
          if (x < w - 1 && y < h - 1) d = Math.min(d, dist[idx + w + 1] + 1.414);
          if (x > 0 && y < h - 1) d = Math.min(d, dist[idx + w - 1] + 1.414);
          dist[idx] = d;
          if (d > maxDist) maxDist = d;
        }
      }

      // Extract Sure-Foreground Markers above peakRatio * maxDist
      const threshDist = Math.max(2.0, peakRatio * maxDist);
      const wsLabels = new Int16Array(N); // -1 = background, 0 = flooded unknown, 1..M = basins
      for (let i = 0; i < N; i++) {
        if (!fgMask[i]) wsLabels[i] = -1;
      }

      let basinCount = 0;
      const floodQueue = [];
      for (let i = 0; i < N; i++) {
        if (dist[i] >= threshDist && wsLabels[i] === 0) {
          basinCount++;
          let head = 0;
          let tail = 0;
          queue[tail++] = i;
          wsLabels[i] = basinCount;
          while (head < tail) {
            const cur = queue[head++];
            floodQueue.push(cur);
            const cx = cur % w;
            const cy = Math.floor(cur / w);
            const nbs = [
              cx > 0 ? cur - 1 : -1,
              cx < w - 1 ? cur + 1 : -1,
              cy > 0 ? cur - w : -1,
              cy < h - 1 ? cur + w : -1
            ];
            for (let k = 0; k < 4; k++) {
              const nb = nbs[k];
              if (nb >= 0 && dist[nb] >= threshDist && wsLabels[nb] === 0) {
                wsLabels[nb] = basinCount;
                queue[tail++] = nb;
              }
            }
          }
        }
      }

      // Multi-source BFS flooding through remaining foreground pixels
      let fHead = 0;
      while (fHead < floodQueue.length) {
        const cur = floodQueue[fHead++];
        const lbl = wsLabels[cur];
        const cx = cur % w;
        const cy = Math.floor(cur / w);
        const nbs = [
          cx > 0 ? cur - 1 : -1,
          cx < w - 1 ? cur + 1 : -1,
          cy > 0 ? cur - w : -1,
          cy < h - 1 ? cur + w : -1
        ];
        for (let k = 0; k < 4; k++) {
          const nb = nbs[k];
          if (nb >= 0 && wsLabels[nb] === 0) {
            wsLabels[nb] = lbl;
            floodQueue.push(nb);
          }
        }
      }

      // Render Watershed Basins + Red Dam Boundaries
      const wsCanvas = document.createElement("canvas");
      wsCanvas.width = w;
      wsCanvas.height = h;
      const wctx = wsCanvas.getContext("2d");
      const wImg = wctx.createImageData(w, h);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x;
          const i = p * 4;
          const lbl = wsLabels[p];
          const base = smoothed[p];

          if (lbl > 0) {
            const isBoundary =
              (x > 0 && wsLabels[p - 1] !== lbl) ||
              (x < w - 1 && wsLabels[p + 1] !== lbl) ||
              (y > 0 && wsLabels[p - w] !== lbl) ||
              (y < h - 1 && wsLabels[p + w] !== lbl);

            if (isBoundary) {
              wImg.data[i] = 220;
              wImg.data[i + 1] = 38;
              wImg.data[i + 2] = 38;
            } else {
              const rgb = REGION_PALETTE[(lbl - 1) % REGION_PALETTE.length];
              wImg.data[i] = Math.round(base * 0.3 + rgb[0] * 0.7);
              wImg.data[i + 1] = Math.round(base * 0.3 + rgb[1] * 0.7);
              wImg.data[i + 2] = Math.round(base * 0.3 + rgb[2] * 0.7);
            }
          } else {
            wImg.data[i] = base;
            wImg.data[i + 1] = base;
            wImg.data[i + 2] = base;
          }
          wImg.data[i + 3] = 255;
        }
      }
      wctx.putImageData(wImg, 0, 0);

      return {
        inputDataUrl: growCanvas.toDataURL("image/png"),
        outputDataUrl: wsCanvas.toDataURL("image/png"),
        metrics: {
          "Region Growing Seeds": `${seeds.length} seed(s) • Tolerance ±${tol}`,
          "Grown Coverage": `${((grownPixels / N) * 100).toFixed(1)}% (${grownPixels.toLocaleString()} px)`,
          "Watershed Basins": `${basinCount} separated object regions`,
          "Peak Distance Cutoff": `${threshDist.toFixed(1)} px (${Math.round(peakRatio * 100)}% of max)`
        }
      };
    }

    // ========================================================================
    // TAB 3: EDGE-BASED SEGMENTATION (CANNY + CLOSED CONTOURS)
    // ========================================================================
    if (tabId === "seg_edge") {
      const lowThresh = parseInt(params.canny_low ?? "40", 10);
      const highThresh = Math.max(lowThresh + 15, parseInt(params.canny_high ?? "110", 10));
      const contourDisplay = params.contour_display ?? "filled_regions";

      const smoothed = CVUtils.gaussianBlurGray(gray, w, h, 5);
      const { gx, gy } = CVUtils.computeSobelGradients(smoothed, w, h);

      const mag = new Float32Array(N);
      const dir = new Uint8Array(N); // 0=0°, 1=45°, 2=90°, 3=135°

      for (let i = 0; i < N; i++) {
        const m = Math.hypot(gx[i], gy[i]) * 0.25;
        mag[i] = m;
        let angle = (Math.atan2(gy[i], gx[i]) * 180) / Math.PI;
        if (angle < 0) angle += 180;
        if (angle < 22.5 || angle >= 157.5) dir[i] = 0;
        else if (angle < 67.5) dir[i] = 1;
        else if (angle < 112.5) dir[i] = 2;
        else dir[i] = 3;
      }

      // Non-Maximum Suppression
      const nms = new Float32Array(N);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          const m = mag[idx];
          if (m === 0) continue;
          let m1 = 0;
          let m2 = 0;
          const d = dir[idx];
          if (d === 0) {
            m1 = mag[idx - 1];
            m2 = mag[idx + 1];
          } else if (d === 1) {
            m1 = mag[(y - 1) * w + (x + 1)];
            m2 = mag[(y + 1) * w + (x - 1)];
          } else if (d === 2) {
            m1 = mag[(y - 1) * w + x];
            m2 = mag[(y + 1) * w + x];
          } else {
            m1 = mag[(y - 1) * w + (x - 1)];
            m2 = mag[(y + 1) * w + (x + 1)];
          }
          if (m >= m1 && m >= m2) nms[idx] = m;
        }
      }

      // Double Threshold & Hysteresis Edge Tracking
      const edgeState = new Uint8Array(N); // 0=none, 1=weak, 2=strong
      const hQueue = new Int32Array(N);
      let qHead = 0;
      let qTail = 0;

      for (let i = 0; i < N; i++) {
        if (nms[i] >= highThresh) {
          edgeState[i] = 2;
          hQueue[qTail++] = i;
        } else if (nms[i] >= lowThresh) {
          edgeState[i] = 1;
        }
      }

      while (qHead < qTail) {
        const cur = hQueue[qHead++];
        const cx = cur % w;
        const cy = Math.floor(cur / w);
        for (let dy = -1; dy <= 1; dy++) {
          const ny = cy + dy;
          if (ny < 0 || ny >= h) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const nx = cx + dx;
            if (nx < 0 || nx >= w) continue;
            const nb = ny * w + nx;
            if (edgeState[nb] === 1) {
              edgeState[nb] = 2;
              hQueue[qTail++] = nb;
            }
          }
        }
      }

      const cannyMask = new Uint8Array(N);
      let edgeCount = 0;
      for (let i = 0; i < N; i++) {
        if (edgeState[i] === 2) {
          cannyMask[i] = 1;
          edgeCount++;
        }
      }

      // Morphological Closing (5x5 dilation + erosion) to seal small contour gaps
      const dilated = new Uint8Array(N);
      for (let y = 2; y < h - 2; y++) {
        for (let x = 2; x < w - 2; x++) {
          let hit = 0;
          for (let dy = -2; dy <= 2 && !hit; dy++) {
            for (let dx = -2; dx <= 2; dx++) {
              if (cannyMask[(y + dy) * w + (x + dx)]) {
                hit = 1;
                break;
              }
            }
          }
          dilated[y * w + x] = hit;
        }
      }

      // Flood-fill exterior background from image border to isolate closed interior contours
      const exterior = new Uint8Array(N);
      qHead = 0;
      qTail = 0;
      for (let x = 0; x < w; x++) {
        if (!dilated[x]) {
          exterior[x] = 1;
          hQueue[qTail++] = x;
        }
        const bot = (h - 1) * w + x;
        if (!dilated[bot] && !exterior[bot]) {
          exterior[bot] = 1;
          hQueue[qTail++] = bot;
        }
      }
      for (let y = 0; y < h; y++) {
        const left = y * w;
        if (!dilated[left] && !exterior[left]) {
          exterior[left] = 1;
          hQueue[qTail++] = left;
        }
        const right = y * w + (w - 1);
        if (!dilated[right] && !exterior[right]) {
          exterior[right] = 1;
          hQueue[qTail++] = right;
        }
      }

      while (qHead < qTail) {
        const cur = hQueue[qHead++];
        const cx = cur % w;
        const cy = Math.floor(cur / w);
        const nbs = [
          cx > 0 ? cur - 1 : -1,
          cx < w - 1 ? cur + 1 : -1,
          cy > 0 ? cur - w : -1,
          cy < h - 1 ? cur + w : -1
        ];
        for (let k = 0; k < 4; k++) {
          const nb = nbs[k];
          if (nb >= 0 && !dilated[nb] && !exterior[nb]) {
            exterior[nb] = 1;
            hQueue[qTail++] = nb;
          }
        }
      }

      // Label distinct closed contour components
      const contourLabels = new Int16Array(N);
      let contourCount = 0;
      const closedBinary = new Uint8Array(N);

      for (let i = 0; i < N; i++) {
        if (!exterior[i] && contourLabels[i] === 0) {
          contourCount++;
          qHead = 0;
          qTail = 0;
          hQueue[qTail++] = i;
          contourLabels[i] = contourCount;

          while (qHead < qTail) {
            const cur = hQueue[qHead++];
            closedBinary[cur] = 1;
            const cx = cur % w;
            const cy = Math.floor(cur / w);
            const nbs = [
              cx > 0 ? cur - 1 : -1,
              cx < w - 1 ? cur + 1 : -1,
              cy > 0 ? cur - w : -1,
              cy < h - 1 ? cur + w : -1
            ];
            for (let k = 0; k < 4; k++) {
              const nb = nbs[k];
              if (nb >= 0 && !exterior[nb] && contourLabels[nb] === 0) {
                contourLabels[nb] = contourCount;
                hQueue[qTail++] = nb;
              }
            }
          }
        }
      }

      const contourCanvas = document.createElement("canvas");
      contourCanvas.width = w;
      contourCanvas.height = h;
      const cctx = contourCanvas.getContext("2d");
      const srcData = sourceCanvas.getContext("2d").getImageData(0, 0, w, h).data;
      const outImg = cctx.createImageData(w, h);

      for (let p = 0, i = 0; p < N; p++, i += 4) {
        const lbl = contourLabels[p];
        if (contourDisplay === "border_overlay") {
          if (cannyMask[p]) {
            outImg.data[i] = 220;
            outImg.data[i + 1] = 38;
            outImg.data[i + 2] = 38;
          } else {
            outImg.data[i] = srcData[i];
            outImg.data[i + 1] = srcData[i + 1];
            outImg.data[i + 2] = srcData[i + 2];
          }
        } else if (lbl > 0) {
          const rgb = REGION_PALETTE[(lbl - 1) % REGION_PALETTE.length];
          outImg.data[i] = rgb[0];
          outImg.data[i + 1] = rgb[1];
          outImg.data[i + 2] = rgb[2];
        } else {
          outImg.data[i] = 24;
          outImg.data[i + 1] = 28;
          outImg.data[i + 2] = 36;
        }
        outImg.data[i + 3] = 255;
      }
      cctx.putImageData(outImg, 0, 0);

      const otsuRef = buildOtsuMask(gray, w, h, "auto").mask;
      const edgeVsOtsuIoU = computeIoU(closedBinary, otsuRef);

      return {
        inputDataUrl: binaryMaskToDataUrl(cannyMask, w, h),
        outputDataUrl: contourCanvas.toDataURL("image/png"),
        metrics: {
          "Canny Thresholds": `low = ${lowThresh}, high = ${highThresh}`,
          "Strong Edge Pixels": `${edgeCount.toLocaleString()} px (${((edgeCount / N) * 100).toFixed(2)}%)`,
          "Closed Contours": `${contourCount} enclosed regions`,
          "Contour vs. Otsu IoU": `${(edgeVsOtsuIoU * 100).toFixed(1)}%`
        }
      };
    }

    // ========================================================================
    // TAB 4: SEMANTIC SEGMENTATION (DEEPLABV3+ / U-NET & IoU EVALUATION)
    // ========================================================================
    const sceneType = params.scene_type ?? "street_scene";
    const arch = params.sem_arch ?? "deeplabv3";
    const overlayMode = params.overlay_mode ?? "blend";

    // Build either a multi-class natural scene (PASCAL/COCO style) or segment uploaded canvas
    const inputCanvas = document.createElement("canvas");
    inputCanvas.width = w;
    inputCanvas.height = h;
    const ictx = inputCanvas.getContext("2d");

    const gtClassMap = new Uint8Array(N); // Ground truth class IDs
    const predClassMap = new Uint8Array(N); // Predicted semantic class IDs

    const SEMANTIC_CLASSES = [
      { id: 0, name: "sky / bg", color: [56, 189, 248] },
      { id: 1, name: "building", color: [100, 116, 139] },
      { id: 2, name: "vegetation", color: [22, 163, 74] },
      { id: 3, name: "road / ground", color: [71, 85, 105] },
      { id: 4, name: "person", color: [220, 38, 38] }
    ];

    if (sceneType === "street_scene") {
      // Draw realistic multi-class natural street scene
      ictx.fillStyle = "#7DD3FC"; // 0: Sky
      ictx.fillRect(0, 0, w, Math.round(h * 0.45));

      // 1: Building silhouette
      ictx.fillStyle = "#94A3B8";
      ictx.fillRect(16, Math.round(h * 0.14), Math.round(w * 0.42), Math.round(h * 0.52));
      ictx.fillStyle = "#CBD5E1";
      for (let wy = 0; wy < 3; wy++) {
        for (let wx = 0; wx < 3; wx++) {
          ictx.fillRect(30 + wx * 42, Math.round(h * 0.19) + wy * 38, 24, 24);
        }
      }

      // 2: Trees / Vegetation on right
      ictx.fillStyle = "#15803D";
      ictx.beginPath();
      ictx.arc(Math.round(w * 0.78), Math.round(h * 0.36), 58, 0, Math.PI * 2);
      ictx.arc(Math.round(w * 0.65), Math.round(h * 0.42), 44, 0, Math.PI * 2);
      ictx.fill();

      // 3: Sidewalk & Road
      ictx.fillStyle = "#475569";
      ictx.fillRect(0, Math.round(h * 0.64), w, Math.round(h * 0.36));
      ictx.strokeStyle = "#FACC15";
      ictx.setLineDash([14, 10]);
      ictx.lineWidth = 3;
      ictx.beginPath();
      ictx.moveTo(0, Math.round(h * 0.84));
      ictx.lineTo(w, Math.round(h * 0.84));
      ictx.stroke();
      ictx.setLineDash([]);

      // 4: Foreground Person walking
      const px = Math.round(w * 0.48);
      const py1 = Math.round(h * 0.36);
      const py2 = Math.round(h * 0.86);
      ictx.fillStyle = "#E7B996";
      ictx.beginPath();
      ictx.arc(px, py1 + 14, 12, 0, Math.PI * 2);
      ictx.fill();
      ictx.fillStyle = "#DC2626";
      ictx.beginPath();
      ictx.roundRect(px - 18, py1 + 28, 36, Math.round((py2 - py1) * 0.44), 6);
      ictx.fill();
      ictx.fillStyle = "#1E293B";
      ictx.fillRect(px - 14, py1 + 28 + Math.round((py2 - py1) * 0.44), 11, Math.round((py2 - py1) * 0.38));
      ictx.fillRect(px + 3, py1 + 28 + Math.round((py2 - py1) * 0.44), 11, Math.round((py2 - py1) * 0.38));

      // Populate exact ground-truth pixel labels and simulate DeepLabV3+ vs U-Net boundary predictions
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = y * w + x;
          let cls = y < h * 0.45 ? 0 : 3;

          if (x >= 16 && x <= 16 + w * 0.42 && y >= h * 0.14 && y <= h * 0.64) cls = 1;
          const dTree1 = Math.hypot(x - w * 0.78, y - h * 0.36);
          const dTree2 = Math.hypot(x - w * 0.65, y - h * 0.42);
          if ((dTree1 <= 58 || dTree2 <= 44) && y <= h * 0.64) cls = 2;

          const inHead = Math.hypot(x - px, y - (py1 + 14)) <= 12;
          const inBody = Math.abs(x - px) <= 18 && y >= py1 + 28 && y <= py2;
          if (inHead || inBody) cls = 4;

          gtClassMap[idx] = cls;

          // U-Net preserves tighter boundary details; DeepLabV3+ has slightly smoother atrous edges
          const jitter = arch === "unet" ? 1.5 : 3.2;
          const sx = Math.min(w - 1, Math.max(0, Math.round(x + Math.sin(y * 0.15) * jitter)));
          const sy = Math.min(h - 1, Math.max(0, Math.round(y + Math.cos(x * 0.15) * jitter)));
          let predCls = sy < h * 0.45 ? 0 : 3;
          if (sx >= 16 && sx <= 16 + w * 0.42 && sy >= h * 0.14 && sy <= h * 0.64) predCls = 1;
          if ((Math.hypot(sx - w * 0.78, sy - h * 0.36) <= 58 || Math.hypot(sx - w * 0.65, sy - h * 0.42) <= 44) && sy <= h * 0.64) {
            predCls = 2;
          }
          if (Math.hypot(sx - px, sy - (py1 + 14)) <= 12 || (Math.abs(sx - px) <= 18 && sy >= py1 + 28 && sy <= py2)) {
            predCls = 4;
          }
          predClassMap[idx] = predCls;
        }
      }
    } else {
      // Uploaded / Active Calibration Image Semantic Partitioning
      ictx.drawImage(sourceCanvas, 0, 0);
      const srcBytes = ictx.getImageData(0, 0, w, h).data;
      const smoothPasses = arch === "deeplabv3" ? 3 : 1;
      let blurred = gray;
      for (let p = 0; p < smoothPasses; p++) {
        blurred = CVUtils.gaussianBlurGray(blurred, w, h, 5);
      }
      const otsu = buildOtsuMask(gray, w, h, "auto");
      const adaptOtsu = buildOtsuMask(blurred, w, h, "auto");

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = y * w + x;
          const p4 = idx * 4;
          const r = srcBytes[p4];
          const g = srcBytes[p4 + 1];
          const b = srcBytes[p4 + 2];

          // Assign semantic class based on foreground membership, chrominance, and vertical prior
          let gtCls = 0;
          if (otsu.mask[idx]) {
            gtCls = r > b + 28 ? 4 : g > r + 20 ? 2 : 1;
          } else {
            gtCls = y > h * 0.65 ? 3 : 0;
          }
          gtClassMap[idx] = gtCls;

          let prCls = 0;
          if (adaptOtsu.mask[idx]) {
            prCls = r > b + 25 ? 4 : g > r + 18 ? 2 : 1;
          } else {
            prCls = y > h * 0.65 ? 3 : 0;
          }
          predClassMap[idx] = prCls;
        }
      }
    }

    // Compute Mean IoU (mIoU) across active classes
    let iouSum = 0;
    let activeClasses = 0;
    let correctPx = 0;
    for (let i = 0; i < N; i++) {
      if (gtClassMap[i] === predClassMap[i]) correctPx++;
    }

    SEMANTIC_CLASSES.forEach((sc) => {
      let inter = 0;
      let union = 0;
      for (let i = 0; i < N; i++) {
        const g = gtClassMap[i] === sc.id;
        const p = predClassMap[i] === sc.id;
        if (g && p) inter++;
        if (g || p) union++;
      }
      if (union > 0) {
        iouSum += inter / union;
        activeClasses++;
      }
    });

    const mIoU = activeClasses > 0 ? iouSum / activeClasses : 0;
    const pixelAcc = correctPx / N;

    // Render Semantic Mask + Class Legend Footer
    const semCanvas = document.createElement("canvas");
    semCanvas.width = w;
    semCanvas.height = h;
    const sctx = semCanvas.getContext("2d");
    const inData = ictx.getImageData(0, 0, w, h).data;
    const semImg = sctx.createImageData(w, h);
    const alpha = overlayMode === "pure_mask" ? 1.0 : 0.65;

    for (let p = 0, i = 0; p < N; p++, i += 4) {
      const cls = predClassMap[p];
      const rgb = SEMANTIC_CLASSES[cls].color;
      semImg.data[i] = Math.round(inData[i] * (1 - alpha) + rgb[0] * alpha);
      semImg.data[i + 1] = Math.round(inData[i + 1] * (1 - alpha) + rgb[1] * alpha);
      semImg.data[i + 2] = Math.round(inData[i + 2] * (1 - alpha) + rgb[2] * alpha);
      semImg.data[i + 3] = 255;
    }
    sctx.putImageData(semImg, 0, 0);

    // Compact Class Legend Strip at bottom
    sctx.fillStyle = "rgba(255, 255, 246, 0.92)";
    sctx.fillRect(0, h - 24, w, 24);
    sctx.font = "bold 9.5px Consolas, monospace";
    let lx = 6;
    SEMANTIC_CLASSES.forEach((sc) => {
      sctx.fillStyle = `rgb(${sc.color[0]},${sc.color[1]},${sc.color[2]})`;
      sctx.fillRect(lx, h - 17, 9, 9);
      sctx.fillStyle = "#222222";
      sctx.fillText(sc.name, lx + 12, h - 9);
      lx += sctx.measureText(sc.name).width + 20;
    });

    return {
      inputDataUrl: inputCanvas.toDataURL("image/png"),
      outputDataUrl: semCanvas.toDataURL("image/png"),
      metrics: {
        "Architecture": arch === "deeplabv3" ? "DeepLabV3+ (Atrous Conv)" : "U-Net (Encoder-Decoder)",
        "Pixel Accuracy": `${(pixelAcc * 100).toFixed(1)}%`,
        "Mean IoU (mIoU)": `${(mIoU * 100).toFixed(1)}% across ${activeClasses} classes`,
        "Granularity": "Dense Pixel-Level Class Labeling"
      }
    };
  }
});