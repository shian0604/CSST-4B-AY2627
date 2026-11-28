CVPortfolio.registerLab({
  id: 3,
  code: "03",
  short_label: "LAB ACTIVITY 3",
  course_info: "CSST106 • Perception and Computer Vision • Week 4–5",
  title: "LAB ACTIVITY 03: HISTOGRAM EQUALIZATION & CONTRAST",
  stagger: "up",
  objective:
    "Understand and implement histogram equalization to enhance image contrast, perform both global and adaptive (CLAHE) histogram equalization on grayscale and color luminance channels, apply linear contrast stretching, and visualize before-and-after intensity histograms.",
  concepts_summary:
    "1) What is Histogram Equalization? A non-linear intensity transformation that flattens and stretches an image's pixel intensity histogram across the full [0, 255] dynamic range using its Cumulative Distribution Function (CDF). 2) Why is it needed? Images captured under poor lighting, fog, or narrow exposure cluster pixel intensities in a tight band, hiding structural details. 3) How does it work? It computes the normalized CDF of pixel intensities and maps each gray level v to round(((CDF(v) - CDF_min) / (N - CDF_min)) × 255). 4) How does CLAHE work? Contrast Limited Adaptive Histogram Equalization divides the image into contextual tiles (e.g., 8×8), clips histogram peaks at a clipLimit threshold to prevent noise over-amplification, redistributes clipped counts, and bilinearly interpolates tile mappings. 5) Real-World Applications: Medical radiography (X-ray/CT bone & tissue enhancement), autonomous driving in fog/low-light, satellite remote sensing, and surveillance.",
  conclusion:
    "In this laboratory exercise, global histogram equalization (cv2.equalizeHist) effectively expanded compressed intensity distributions across the full [0, 255] range, improving overall contrast in underexposed and washed-out images. Comparing global equalization with CLAHE (cv2.createCLAHE) demonstrated that while global equalization can over-brighten uniform regions and amplify background noise, CLAHE preserves local details and suppresses noise artifacts through tile-level contrast limiting.",
  tabs: [
    {
      id: "hist_global_gray",
      label: "1A. Grayscale HE",
      left_label: "INPUT GRAYSCALE",
      right_label: "EQUALIZED (equalizeHist)",
      description:
        "Part 1 (Grayscale Histogram Equalization): Converts the image to grayscale and redistributes pixel intensities across [0, 255] using cv2.equalizeHist().",
      controls: [
        {
          name: "contrast_sim",
          label: "Input Contrast Condition",
          type: "select",
          default: "low_contrast",
          options: [
            { value: "low_contrast", label: "Simulated Low-Contrast Fog (Range 85–165)" },
            { value: "underexposed", label: "Simulated Underexposed Dark (Range 5–85)" },
            { value: "none", label: "Raw Input Image (No Degradation)" }
          ]
        }
      ]
    },
    {
      id: "hist_color_lum",
      label: "1B. Color HE (YUV/HSV)",
      left_label: "INPUT COLOR IMAGE",
      right_label: "LUMINANCE EQUALIZED",
      description:
        "Part 1 (Color Histogram Equalization): Converts BGR to YUV (or HSV), equalizes only the luminance channel (Y or V) with cv2.equalizeHist(), and converts back to BGR—enhancing contrast without distorting color hue.",
      controls: [
        {
          name: "color_space",
          label: "Luminance Color Space",
          type: "select",
          default: "YUV",
          options: [
            { value: "YUV", label: "YUV Color Space (Equalize Y Luminance)" },
            { value: "HSV", label: "HSV Color Space (Equalize V Value)" }
          ]
        },
        {
          name: "contrast_sim",
          label: "Input Contrast Condition",
          type: "select",
          default: "low_contrast",
          options: [
            { value: "low_contrast", label: "Simulated Low-Contrast Fog (Range 85–165)" },
            { value: "underexposed", label: "Simulated Underexposed Dark (Range 5–85)" },
            { value: "none", label: "Raw Input Image (No Degradation)" }
          ]
        }
      ]
    },
    {
      id: "hist_plots",
      label: "1C. Histogram Plots",
      left_label: "BEFORE HISTOGRAM & CDF",
      right_label: "AFTER EQUALIZATION HISTOGRAM",
      description:
        "Part 1 (Histogram Visualization): Plots the 256-bin pixel intensity distribution (bars) and Cumulative Distribution Function (crimson curve) before and after histogram equalization.",
      controls: [
        {
          name: "contrast_sim",
          label: "Input Contrast Condition",
          type: "select",
          default: "low_contrast",
          options: [
            { value: "low_contrast", label: "Simulated Low-Contrast Fog (Range 85–165)" },
            { value: "underexposed", label: "Simulated Underexposed Dark (Range 5–85)" },
            { value: "none", label: "Raw Input Image (No Degradation)" }
          ]
        }
      ]
    },
    {
      id: "hist_stretch",
      label: "2A. Contrast Stretch",
      left_label: "INPUT IMAGE",
      right_label: "LINEAR CONTRAST STRETCHED",
      description:
        "Part 2 (Linear Contrast Adjustment): Performs min-max linear contrast stretching via I_out = ((I_in - I_min) / (I_max - I_min)) × 255, linearly expanding narrow intensity bands without altering relative brightness ratios.",
      controls: [
        {
          name: "contrast_sim",
          label: "Input Contrast Condition",
          type: "select",
          default: "low_contrast",
          options: [
            { value: "low_contrast", label: "Simulated Low-Contrast Fog (Range 85–165)" },
            { value: "underexposed", label: "Simulated Underexposed Dark (Range 5–85)" },
            { value: "none", label: "Raw Input Image (No Degradation)" }
          ]
        },
        { name: "clip_low", label: "Lower Percentile Clip (%)", type: "range", min: 0, max: 15, step: 1, default: 1 },
        { name: "clip_high", label: "Upper Percentile Clip (%)", type: "range", min: 85, max: 100, step: 1, default: 99 }
      ]
    },
    {
      id: "hist_clahe",
      label: "2B. CLAHE vs. Global HE",
      left_label: "GLOBAL EQUALIZATION",
      right_label: "CLAHE (ADAPTIVE)",
      description:
        "Part 2 (Adaptive Histogram Equalization): Compares standard global cv2.equalizeHist() (left) against tile-based cv2.createCLAHE(clipLimit, tileGridSize) (right) to observe local contrast enhancement and noise control.",
      controls: [
        {
          name: "contrast_sim",
          label: "Input Contrast Condition",
          type: "select",
          default: "low_contrast",
          options: [
            { value: "low_contrast", label: "Simulated Low-Contrast Fog (Range 85–165)" },
            { value: "underexposed", label: "Simulated Underexposed Dark (Range 5–85)" },
            { value: "none", label: "Raw Input Image (No Degradation)" }
          ]
        },
        { name: "clip_limit", label: "CLAHE Clip Limit", type: "range", min: 1, max: 12, step: 1, default: 2 },
        {
          name: "tile_grid",
          label: "Tile Grid Size",
          type: "select",
          default: "8",
          options: [
            { value: "4", label: "4×4 Tiles (Coarse Local Regions)" },
            { value: "8", label: "8×8 Tiles (Default — cv2.createCLAHE)" },
            { value: "16", label: "16×16 Tiles (Fine Local Regions)" }
          ]
        }
      ]
    }
  ],
  python_source: `# ============================================================================
# CSST106: Perception and Computer Vision
# Laboratory Exercise No. 3 — Histogram Equalization and Contrast Adjustment
# ============================================================================
import cv2
import numpy as np
import matplotlib.pyplot as plt


def histogram_equalization_lab(image_path):
    img_bgr = cv2.imread(image_path)
    if img_bgr is None:
        print("Error: Image not found.")
        return
    img_gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)

    # 1. Global Histogram Equalization on Grayscale
    equalized_gray = cv2.equalizeHist(img_gray)

    # 2. Histogram Equalization on Color Image (YUV Luminance Channel)
    img_yuv = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2YUV)
    img_yuv[:, :, 0] = cv2.equalizeHist(img_yuv[:, :, 0])
    equalized_color = cv2.cvtColor(img_yuv, cv2.COLOR_YUV2BGR)

    # 3. Linear Contrast Stretching (Min-Max Scaling)
    min_val, max_val = np.min(img_gray), np.max(img_gray)
    stretched = ((img_gray - min_val) / max(1, (max_val - min_val)) * 255).astype(np.uint8)

    # 4. Adaptive Histogram Equalization (CLAHE)
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
    clahe_gray = clahe.apply(img_gray)

    fig, axes = plt.subplots(2, 3, figsize=(14, 8))
    titles = ['Original Grayscale', 'Global Equalized', 'CLAHE (clipLimit=2.0)']
    images = [img_gray, equalized_gray, clahe_gray]

    for idx, (title, im) in enumerate(zip(titles, images)):
        axes[0, idx].imshow(im, cmap='gray')
        axes[0, idx].set_title(title)
        axes[0, idx].axis('off')

        axes[1, idx].hist(im.ravel(), bins=256, range=(0, 256), color='#524646')
        axes[1, idx].set_title(f'{title} Histogram')
        axes[1, idx].set_xlim([0, 256])

    plt.tight_layout()
    plt.show()


if __name__ == "__main__":
    histogram_equalization_lab("sample_image.jpg")
`,
  run(tabId, sourceCanvas, params) {
    const h = sourceCanvas.height;
    const w = sourceCanvas.width;
    const simMode = params.contrast_sim ?? "low_contrast";
    const workingColorCanvas = CVUtils.applyContrastConditionCanvas(sourceCanvas, simMode);
    const workingGray = CVUtils.extractGrayscaleMatrix(workingColorCanvas);
    const equalizedGray = CVUtils.equalizeGrayscaleArray(workingGray);

    const beforeStats = CVUtils.computeHistogramStats(workingGray);
    const afterStats = CVUtils.computeHistogramStats(equalizedGray);

    if (tabId === "hist_global_gray") {
      return {
        inputDataUrl: CVUtils.grayMatrixToDataUrl(workingGray, w, h),
        outputDataUrl: CVUtils.grayMatrixToDataUrl(equalizedGray, w, h),
        metrics: {
          "Function": "cv2.equalizeHist(img_gray)",
          "Before Range / Std": `[${beforeStats.minVal}..${beforeStats.maxVal}] (σ=${beforeStats.stdDev.toFixed(1)})`,
          "After Range / Std": `[${afterStats.minVal}..${afterStats.maxVal}] (σ=${afterStats.stdDev.toFixed(1)})`,
          "Contrast Gain": `${(afterStats.stdDev / Math.max(0.1, beforeStats.stdDev)).toFixed(2)}× spread`
        }
      };
    }

    if (tabId === "hist_color_lum") {
      const space = params.color_space ?? "YUV";
      const eqColorCanvas = CVUtils.equalizeColorLuminance(workingColorCanvas, space);
      const eqColorGray = CVUtils.extractGrayscaleMatrix(eqColorCanvas);
      const colorStats = CVUtils.computeHistogramStats(eqColorGray);

      return {
        inputDataUrl: workingColorCanvas.toDataURL("image/png"),
        outputDataUrl: eqColorCanvas.toDataURL("image/png"),
        metrics: {
          "Color Space": space === "HSV" ? "BGR → HSV (Equalize V)" : "BGR → YUV (Equalize Y)",
          "Before Luminance": `Mean=${beforeStats.mean.toFixed(1)}, σ=${beforeStats.stdDev.toFixed(1)}`,
          "After Luminance": `Mean=${colorStats.mean.toFixed(1)}, σ=${colorStats.stdDev.toFixed(1)}`,
          "Hue Preservation": "Chrominance channels preserved"
        }
      };
    }

    if (tabId === "hist_plots") {
      return {
        inputDataUrl: CVUtils.renderHistogramPlotDataUrl(workingGray, "Before Equalization", "#6E655F"),
        outputDataUrl: CVUtils.renderHistogramPlotDataUrl(equalizedGray, "After equalizeHist()", "#2A8F89"),
        metrics: {
          "Bins Plotted": "256 Intensity Levels (0–255)",
          "Before Spread": `[${beforeStats.minVal}..${beforeStats.maxVal}], σ=${beforeStats.stdDev.toFixed(1)}`,
          "After Spread": `[${afterStats.minVal}..${afterStats.maxVal}], σ=${afterStats.stdDev.toFixed(1)}`,
          "CDF Behavior": "Linearized across full [0..255] range"
        }
      };
    }

    if (tabId === "hist_stretch") {
      const lowPct = parseInt(params.clip_low ?? "1", 10);
      const highPct = parseInt(params.clip_high ?? "99", 10);
      const { stretched, minIn, maxIn } = CVUtils.linearContrastStretch(workingGray, lowPct, highPct);
      const stretchStats = CVUtils.computeHistogramStats(stretched);

      return {
        inputDataUrl: CVUtils.grayMatrixToDataUrl(workingGray, w, h),
        outputDataUrl: CVUtils.grayMatrixToDataUrl(stretched, w, h),
        metrics: {
          "Input Clip Bounds": `I_min=${minIn} (${lowPct}%), I_max=${maxIn} (${highPct}%)`,
          "Mapping Formula": "((I - I_min) / (I_max - I_min)) × 255",
          "Before Std Dev": `σ = ${beforeStats.stdDev.toFixed(1)}`,
          "Stretched Std Dev": `σ = ${stretchStats.stdDev.toFixed(1)}`
        }
      };
    }

    // hist_clahe
    const clipLimit = parseFloat(params.clip_limit ?? "2");
    const gridSize = parseInt(params.tile_grid ?? "8", 10);
    const claheOut = CVUtils.computeCLAHE(workingGray, w, h, clipLimit, gridSize);
    const claheStats = CVUtils.computeHistogramStats(claheOut);

    return {
      inputDataUrl: CVUtils.grayMatrixToDataUrl(equalizedGray, w, h),
      outputDataUrl: CVUtils.grayMatrixToDataUrl(claheOut, w, h),
      metrics: {
        "CLAHE Call": `cv2.createCLAHE(${clipLimit.toFixed(1)}, (${gridSize}, ${gridSize}))`,
        "Global HE Std Dev": `σ = ${afterStats.stdDev.toFixed(1)} (Global CDF)`,
        "CLAHE Std Dev": `σ = ${claheStats.stdDev.toFixed(1)} (Tile-Adaptive)`,
        "Noise Control": `Histogram clipped at ${clipLimit.toFixed(1)}× tile avg`
      }
    };
  }
});