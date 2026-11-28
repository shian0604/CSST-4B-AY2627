CVPortfolio.registerLab({
  id: 2,
  code: "02",
  short_label: "LAB ACTIVITY 2",
  course_info: "CSST106 • Perception and Computer Vision • Week 3–4",
  title: "LAB ACTIVITY 02: EDGE DETECTION TECHNIQUE",
  stagger: "down",
  objective:
    "Understand and implement fundamental edge detection algorithms using Python and OpenCV—specifically the Sobel and Canny edge detectors—by preprocessing images with Gaussian smoothing, extracting gradient and thresholded edge maps, and comparing their structural differences.",
  concepts_summary:
    "Sobel vs. Canny Edge Maps: Sobel computes first-order spatial derivatives (Gx and Gy) via 3×3 convolution kernels and combines them via √(Gx² + Gy²), producing thick, continuous grayscale edge responses proportional to gradient intensity. Canny adds Non-Maximum Suppression (NMS), double thresholding, and hysteresis edge tracking on top of Gaussian smoothing and gradient estimation, producing clean, single-pixel-wide binary contours (0 or 255) that suppress noise and false edge fragments.",
  conclusion:
    "In this activity, grayscale conversion and Gaussian blurring effectively suppressed high-frequency sensor noise prior to derivative calculation. Comparing the two detectors confirmed that Sobel highlights directional gradient strength with thicker, intensity-graded boundaries, whereas Canny yields thin, well-localized binary edge contours suitable for downstream object detection, segmentation, and feature extraction.",
  tabs: [
    {
      id: "edge_preprocess",
      label: "1. Grayscale & Blur",
      left_label: "ORIGINAL COLOR IMAGE",
      right_label: "GRAYSCALE + GAUSSIAN BLUR",
      description:
        "Preprocessing Stage: Converts the input to single-channel grayscale (cv2.IMREAD_GRAYSCALE) and applies a Gaussian low-pass filter (cv2.GaussianBlur) to suppress high-frequency noise before computing spatial derivatives.",
      controls: [
        {
          name: "blur_ksize",
          label: "Gaussian Kernel Size",
          type: "select",
          default: "3",
          options: [
            { value: "1", label: "1×1 (No Smoothing)" },
            { value: "3", label: "3×3 (Default — cv2.GaussianBlur(img, (3, 3), 0))" },
            { value: "5", label: "5×5 (Moderate Noise Reduction)" },
            { value: "7", label: "7×7 (Strong Smoothing)" }
          ]
        }
      ]
    },
    {
      id: "edge_sobel",
      label: "2. Sobel Detector",
      left_label: "PREPROCESSED GRAYSCALE",
      right_label: "SOBEL EDGE MAGNITUDE",
      description:
        "Sobel Edge Detection: Convolves the smoothed image with 3×3 Sobel derivative kernels along the horizontal (dx=1, dy=0) and vertical (dx=0, dy=1) axes, combining them via cv2.magnitude(sobelx, sobely).",
      controls: [
        {
          name: "blur_ksize",
          label: "Gaussian Kernel Size",
          type: "select",
          default: "3",
          options: [
            { value: "1", label: "1×1 (No Blur)" },
            { value: "3", label: "3×3 (Default)" },
            { value: "5", label: "5×5 (Medium)" },
            { value: "7", label: "7×7 (Strong)" }
          ]
        },
        {
          name: "sobel_axis",
          label: "Gradient Component",
          type: "select",
          default: "magnitude",
          options: [
            { value: "magnitude", label: "Combined Magnitude √(Gx² + Gy²)" },
            { value: "gx", label: "Sobel X — Vertical Edges (dx=1, dy=0)" },
            { value: "gy", label: "Sobel Y — Horizontal Edges (dx=0, dy=1)" }
          ]
        }
      ]
    },
    {
      id: "edge_canny",
      label: "3. Canny Detector",
      left_label: "PREPROCESSED GRAYSCALE",
      right_label: "CANNY BINARY EDGES",
      description:
        "Canny Edge Detection: Executes multi-stage edge extraction—Gaussian smoothing, gradient magnitude & orientation, Non-Maximum Suppression (1-pixel thinning), double thresholding, and hysteresis edge tracking (default thresholds: 100 and 200).",
      controls: [
        {
          name: "blur_ksize",
          label: "Gaussian Kernel Size",
          type: "select",
          default: "3",
          options: [
            { value: "1", label: "1×1 (No Blur)" },
            { value: "3", label: "3×3 (Default)" },
            { value: "5", label: "5×5 (Medium)" },
            { value: "7", label: "7×7 (Strong)" }
          ]
        },
        { name: "canny_low", label: "Lower Threshold (threshold1)", type: "range", min: 0, max: 250, step: 5, default: 100 },
        { name: "canny_high", label: "Upper Threshold (threshold2)", type: "range", min: 10, max: 300, step: 5, default: 200 }
      ]
    },
    {
      id: "edge_compare",
      label: "4. Sobel vs. Canny",
      left_label: "SOBEL EDGE DETECTION",
      right_label: "CANNY EDGE DETECTION",
      description:
        "Side-by-Side Comparison: Contrasts Sobel's thick, intensity-graded gradient magnitude map (left) against Canny's thin, noise-suppressed binary contour map (right).",
      controls: [
        {
          name: "blur_ksize",
          label: "Gaussian Kernel Size",
          type: "select",
          default: "3",
          options: [
            { value: "3", label: "3×3 (Default)" },
            { value: "5", label: "5×5 (Medium)" },
            { value: "7", label: "7×7 (Strong)" }
          ]
        },
        { name: "canny_low", label: "Canny Lower Threshold", type: "range", min: 0, max: 250, step: 5, default: 100 },
        { name: "canny_high", label: "Canny Upper Threshold", type: "range", min: 10, max: 300, step: 5, default: 200 }
      ]
    }
  ],
  python_source: `# ============================================================================
# CSST106: Perception and Computer Vision
# Laboratory Exercise — Edge Detection Technique (Sobel & Canny)
# ============================================================================
import cv2
import matplotlib.pyplot as plt


def edge_detection(image_path):
    img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
    if img is None:
        print("Error: Image not found or path is incorrect.")
        return

    img_blur = cv2.GaussianBlur(img, (3, 3), 0)

    sobelx = cv2.Sobel(img_blur, cv2.CV_64F, 1, 0, ksize=3)
    sobely = cv2.Sobel(img_blur, cv2.CV_64F, 0, 1, ksize=3)
    sobel_combined = cv2.magnitude(sobelx, sobely)

    edges_canny = cv2.Canny(img_blur, 100, 200)

    plt.figure(figsize=(12, 6))
    plt.subplot(1, 3, 1); plt.imshow(img, cmap='gray'); plt.title('Original Image'); plt.axis('off')
    plt.subplot(1, 3, 2); plt.imshow(sobel_combined, cmap='gray'); plt.title('Sobel Edge Detection'); plt.axis('off')
    plt.subplot(1, 3, 3); plt.imshow(edges_canny, cmap='gray'); plt.title('Canny Edge Detection'); plt.axis('off')
    plt.tight_layout()
    plt.show()


if __name__ == "__main__":
    edge_detection('input.jpg')
`,
  run(tabId, sourceCanvas, params) {
    const h = sourceCanvas.height;
    const w = sourceCanvas.width;
    const ksize = parseInt(params.blur_ksize ?? "3", 10);
    const gray = CVUtils.extractGrayscaleMatrix(sourceCanvas);
    const blurred = CVUtils.gaussianBlurGray(gray, w, h, ksize);
    const blurUrl = CVUtils.grayMatrixToDataUrl(blurred, w, h);

    if (tabId === "edge_preprocess") {
      let sumDiff = 0;
      for (let i = 0; i < gray.length; i++) sumDiff += Math.abs(gray[i] - blurred[i]);
      return {
        inputDataUrl: sourceCanvas.toDataURL("image/png"),
        outputDataUrl: blurUrl,
        metrics: {
          "Input Shape": `(${h}, ${w}, 3) [Color]`,
          "Output Shape": `(${h}, ${w}) [Grayscale]`,
          "Gaussian Kernel": `(${ksize}, ${ksize}), σ = 0`,
          "Mean Smoothing Δ": `${(sumDiff / gray.length).toFixed(2)} intensity units`
        }
      };
    }

    if (tabId === "edge_sobel") {
      const axis = params.sobel_axis ?? "magnitude";
      const { gx, gy, mag, maxMag } = CVUtils.computeSobelGradients(blurred, w, h);

      const displayArr = new Float32Array(w * h);
      let activeEdges = 0;

      if (axis === "gx" || axis === "gy") {
        const srcAxis = axis === "gx" ? gx : gy;
        let maxAbs = 1;
        for (let i = 0; i < srcAxis.length; i++) maxAbs = Math.max(maxAbs, Math.abs(srcAxis[i]));
        for (let i = 0; i < srcAxis.length; i++) {
          const v = (Math.abs(srcAxis[i]) / maxAbs) * 255;
          displayArr[i] = v;
          if (v > 40) activeEdges++;
        }
      } else {
        const norm = maxMag > 0 ? 255 / maxMag : 1;
        for (let i = 0; i < mag.length; i++) {
          const v = mag[i] * norm;
          displayArr[i] = v;
          if (v > 40) activeEdges++;
        }
      }

      const modeLabel =
        axis === "gx"
          ? "Sobel X (dx=1, dy=0)"
          : axis === "gy"
          ? "Sobel Y (dx=0, dy=1)"
          : "cv2.magnitude(sobelx, sobely)";

      return {
        inputDataUrl: blurUrl,
        outputDataUrl: CVUtils.grayMatrixToDataUrl(displayArr, w, h),
        metrics: {
          "Sobel Operator": modeLabel,
          "Kernel Size": "ksize = 3 (CV_64F)",
          "Peak Gradient": `${maxMag.toFixed(1)}`,
          "Strong Gradient Px": `${((activeEdges / (w * h)) * 100).toFixed(2)}%`
        }
      };
    }

    if (tabId === "edge_canny") {
      const lowT = parseInt(params.canny_low ?? "100", 10);
      const highT = parseInt(params.canny_high ?? "200", 10);
      const { edges, edgePixelCount } = CVUtils.computeCannyEdges(blurred, w, h, lowT, highT);

      return {
        inputDataUrl: blurUrl,
        outputDataUrl: CVUtils.grayMatrixToDataUrl(edges, w, h),
        metrics: {
          "Canny Call": `cv2.Canny(img_blur, ${Math.min(lowT, highT)}, ${Math.max(lowT, highT)})`,
          "Edge Localization": "1-Pixel NMS + Hysteresis",
          "Detected Edge Px": `${edgePixelCount.toLocaleString()} px`,
          "Edge Density": `${((edgePixelCount / (w * h)) * 100).toFixed(2)}%`
        }
      };
    }

    // edge_compare
    const lowT = parseInt(params.canny_low ?? "100", 10);
    const highT = parseInt(params.canny_high ?? "200", 10);
    const { mag, maxMag } = CVUtils.computeSobelGradients(blurred, w, h);
    const { edges, edgePixelCount } = CVUtils.computeCannyEdges(blurred, w, h, lowT, highT);

    const sobelNorm = new Float32Array(w * h);
    const scale = maxMag > 0 ? 255 / maxMag : 1;
    let sobelEdgePx = 0;
    for (let i = 0; i < mag.length; i++) {
      sobelNorm[i] = mag[i] * scale;
      if (sobelNorm[i] > 40) sobelEdgePx++;
    }

    return {
      inputDataUrl: CVUtils.grayMatrixToDataUrl(sobelNorm, w, h),
      outputDataUrl: CVUtils.grayMatrixToDataUrl(edges, w, h),
      metrics: {
        "Sobel Map Type": `Continuous Gradient (${((sobelEdgePx / (w * h)) * 100).toFixed(1)}% active)`,
        "Canny Map Type": `Binary 1-px Contour (${((edgePixelCount / (w * h)) * 100).toFixed(1)}% active)`,
        "Canny Thresholds": `low=${Math.min(lowT, highT)}, high=${Math.max(lowT, highT)}`,
        "Key Difference": "Sobel shows edge strength; Canny isolates thin contours"
      }
    };
  }
});