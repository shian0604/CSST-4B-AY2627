CVPortfolio.registerLab({
  id: 4,
  code: "04",
  short_label: "LAB ACTIVITY 4",
  course_info: "CSST106 • Computer Vision and Perception • Week 6",
  title: "LAB ACTIVITY 04: SURF FEATURE DETECTION",
  stagger: "down",
  objective:
    "Understand and implement SURF (Speeded-Up Robust Features) feature detection on images using OpenCV in Python—detecting scale- and rotation-invariant keypoints via Determinant of Hessian responses, computing Haar-wavelet descriptors, matching features across views, and comparing SURF against U-SURF, SIFT, and ORB.",
  concepts_summary:
    "1) Effect of Hessian Threshold: Increasing the Hessian threshold makes the detector more selective by filtering out weak, low-contrast blob responses, which decreases the total number of detected keypoints; lowering the threshold yields more keypoints including subtle or noisy structures. 2) Purpose & Importance of SURF Descriptors: Descriptors encode local horizontal and vertical Haar wavelet intensity responses around each keypoint into a compact 64-D (or extended 128-D) floating-point vector. They provide a distinctive, scale- and rotation-invariant signature that enables reliable keypoint matching across different images for object recognition, image stitching, and 3D reconstruction. 3) SURF vs. SIFT and ORB: SURF approximates Laplacian-of-Gaussian filters using box filters on integral images and Haar wavelets, making it roughly 3× faster than SIFT while preserving strong scale and rotation invariance. SIFT uses Difference-of-Gaussians (DoG) and 128-D gradient orientation histograms, offering higher accuracy under severe viewpoint changes at higher computational cost. ORB combines FAST keypoint detection with rotation-aware binary BRIEF descriptors (256-bit), making it patent-free and much faster than both SURF and SIFT for real-time applications, though less invariant to large scale variations.",
  conclusion:
    "In this laboratory exercise, Speeded-Up Robust Features (SURF) detection was implemented to extract blob-like keypoints and Haar-wavelet descriptors. Adjusting the Hessian threshold directly governed keypoint density, descriptor matching established geometric correspondences across transformed views, U-SURF demonstrated faster upright matching when rotation invariance is unnecessary, and comparative analysis highlighted the speed-accuracy trade-offs among SURF, SIFT, and patent-free ORB.",
  tabs: [
    {
      id: "surf_detect",
      label: "1. SURF Keypoints",
      left_label: "INPUT GRAYSCALE IMAGE",
      right_label: "SURF RICH KEYPOINTS",
      description:
        "Activity Steps 1–3: Loads the image in grayscale, computes multi-scale Determinant of Hessian keypoints with cv2.xfeatures2d.SURF_create(hessianThreshold), and renders rich keypoints (circle radius = feature scale, radial line = dominant Haar orientation).",
      controls: [
        {
          name: "hessian_thresh",
          label: "Hessian Threshold (Higher = Fewer KPs)",
          type: "range",
          min: 50,
          max: 900,
          step: 25,
          default: 400
        },
        {
          name: "descriptor_dim",
          label: "Descriptor Vector Size",
          type: "select",
          default: "64",
          options: [
            { value: "64", label: "64-D Standard SURF (extended=False)" },
            { value: "128", label: "128-D Extended SURF (extended=True)" }
          ]
        }
      ]
    },
    {
      id: "surf_matching",
      label: "2. Feature Matching",
      left_label: "TRANSFORMED TARGET VIEW",
      right_label: "SURF DESCRIPTOR MATCHES (BFMatcher)",
      description:
        "Lab Activity (Feature Matching): Extracts 64-D SURF descriptors from the query image and a geometrically transformed target view, then matches keypoints via Euclidean L2 distance and Lowe's ratio test.",
      controls: [
        {
          name: "target_transform",
          label: "Target Image Transformation",
          type: "select",
          default: "rotate_scale",
          options: [
            { value: "rotate_scale", label: "Rotated +18° & Scaled 0.90×" },
            { value: "rotate_35", label: "Rotated +35° (Viewpoint Rotation)" },
            { value: "illumination", label: "Brightness Shift + Slight Zoom" }
          ]
        },
        {
          name: "hessian_thresh",
          label: "Hessian Threshold",
          type: "range",
          min: 50,
          max: 1500,
          step: 25,
          default: 400
        },
        {
          name: "match_ratio",
          label: "Lowe's Ratio Threshold",
          type: "range",
          min: 0.55,
          max: 0.95,
          step: 0.05,
          default: 0.75
        }
      ]
    },
    {
      id: "surf_usurf",
      label: "3. U-SURF (Upright)",
      left_label: "STANDARD SURF (ROTATION INVARIANT)",
      right_label: "U-SURF (upright = True)",
      description:
        "Lab Activity (U-SURF Mode): Compares full rotation-invariant SURF (left) against Upright SURF (upright=True, right), which skips dominant orientation estimation for faster extraction when images remain upright.",
      controls: [
        {
          name: "usurf_angle",
          label: "Target Rotation Angle",
          type: "select",
          default: "0",
          options: [
            { value: "0", label: "0° Upright (Camera Level — U-SURF Ideal)" },
            { value: "30", label: "30° Rotated (Tests Orientation Invariance)" },
            { value: "75", label: "75° Rotated (Severe Tilt)" }
          ]
        },
        {
          name: "hessian_thresh",
          label: "Hessian Threshold",
          type: "range",
          min: 50,
          max: 1500,
          step: 25,
          default: 400
        }
      ]
    },
    {
      id: "surf_compare",
      label: "4. SURF vs. SIFT & ORB",
      left_label: "SURF KEYPOINTS (HESSIAN BLOBS)",
      right_label: "COMPARISON DETECTOR",
      description:
        "Lab Activity (Algorithm Comparison): Contrasts SURF's Determinant-of-Hessian blob keypoints (left) against SIFT's Difference-of-Gaussians keypoints or ORB's FAST corner keypoints (right) on the same image.",
      controls: [
        {
          name: "compare_algo",
          label: "Comparison Algorithm",
          type: "select",
          default: "ORB",
          options: [
            { value: "ORB", label: "ORB (FAST + Rotated BRIEF — Patent-Free)" },
            { value: "SIFT", label: "SIFT (DoG + 128-D Gradient Histogram)" }
          ]
        },
        {
          name: "hessian_thresh",
          label: "SURF Hessian Threshold",
          type: "range",
          min: 50,
          max: 1500,
          step: 25,
          default: 400
        }
      ]
    }
  ],
  python_source: `# ============================================================================
# CSST106: Computer Vision and Perception
# Laboratory Exercise No. 4 — SURF Feature Detection in Python using OpenCV
# ============================================================================
import cv2
import numpy as np

# 1. Load an image in grayscale mode
img = cv2.imread('sample_image.jpg', cv2.IMREAD_GRAYSCALE)
if img is None:
    print('Error loading image')
    exit()

# 2. Create SURF detector and detect keypoints and descriptors
hessian_threshold = 400
surf = cv2.xfeatures2d.SURF_create(hessianThreshold=hessian_threshold)
keypoints, descriptors = surf.detectAndCompute(img, None)
print(f"Number of keypoints detected: {len(keypoints)}")

# 3. Draw keypoints on the image with size and orientation information
img_keypoints = cv2.drawKeypoints(
    img, keypoints, None, (255, 0, 0),
    cv2.DRAW_MATCHES_FLAGS_DRAW_RICH_KEYPOINTS
)

# 4. Lab Activity A: Feature Matching Between Two Images using SURF Descriptors
rows, cols = img.shape
M = cv2.getRotationMatrix2D((cols / 2, rows / 2), 18, 0.90)
img_target = cv2.warpAffine(img, M, (cols, rows))

kp1, des1 = surf.detectAndCompute(img, None)
kp2, des2 = surf.detectAndCompute(img_target, None)

bf = cv2.BFMatcher(cv2.NORM_L2)
raw_matches = bf.knnMatch(des1, des2, k=2)
good_matches = [m for m, n in raw_matches if m.distance < 0.75 * n.distance]
img_matches = cv2.drawMatches(
    img, kp1, img_target, kp2, good_matches[:40], None,
    flags=cv2.DrawMatchesFlags_NOT_DRAW_SINGLE_POINTS
)

# 5. Lab Activity B: U-SURF Mode (Upright SURF — No Orientation Invariance)
usurf = cv2.xfeatures2d.SURF_create(hessianThreshold=hessian_threshold, upright=True)
kp_upright, des_upright = usurf.detectAndCompute(img, None)

# 6. Lab Activity C: Compare SURF with SIFT and ORB
sift = cv2.SIFT_create()
kp_sift, des_sift = sift.detectAndCompute(img, None)

orb = cv2.ORB_create(nfeatures=500)
kp_orb, des_orb = orb.detectAndCompute(img, None)

cv2.imshow('SURF Keypoints', img_keypoints)
cv2.imshow('SURF Feature Matches', img_matches)
cv2.waitKey(0)
cv2.destroyAllWindows()
`,
  run(tabId, sourceCanvas, params) {
    const w = sourceCanvas.width;
    const h = sourceCanvas.height;
    const hessianThresh = parseInt(params.hessian_thresh ?? "400", 10);

    function detectSurfFeatures(gray, width, height, threshold, options = {}) {
      const upright = Boolean(options.upright);
      const extended = Boolean(options.extended);
      const scales = [
        { sigma: 1.4, step: 2, radius: 7, blurPasses: 1 },
        { sigma: 2.2, step: 3, radius: 11, blurPasses: 2 },
        { sigma: 3.4, step: 5, radius: 16, blurPasses: 3 }
      ];

      const scaleMaps = scales.map((sc) => {
        let smoothed = gray;
        for (let p = 0; p < sc.blurPasses; p++) {
          smoothed = CVUtils.gaussianBlurGray(smoothed, width, height, 5);
        }
        const doh = new Float32Array(width * height);
        const s = sc.step;

        for (let y = s + 2; y < height - s - 2; y++) {
          for (let x = s + 2; x < width - s - 2; x++) {
            const idx = y * width + x;
            const c = smoothed[idx];
            const dxx = smoothed[y * width + (x - s)] - 2 * c + smoothed[y * width + (x + s)];
            const dyy = smoothed[(y - s) * width + x] - 2 * c + smoothed[(y + s) * width + x];
            const dxy =
              0.25 *
              (smoothed[(y + s) * width + (x + s)] -
                smoothed[(y + s) * width + (x - s)] -
                smoothed[(y - s) * width + (x + s)] +
                smoothed[(y - s) * width + (x - s)]);

            // Normalize [0..255]^2 response into OpenCV's [0..1800] Hessian threshold range
            const rawDet = dxx * dyy - 0.81 * dxy * dxy;
            doh[idx] = rawDet > 0 ? (rawDet / (255 * 255)) * 1800 : 0;
          }
        }
        return { ...sc, smoothed, doh };
      });

      const candidates = [];

      scaleMaps.forEach((scMap, sIdx) => {
        const { doh, radius, sigma } = scMap;
        const margin = radius + 4;
        for (let y = margin; y < height - margin; y += 2) {
          for (let x = margin; x < width - margin; x += 2) {
            const idx = y * width + x;
            const val = doh[idx];
            if (val < threshold) continue;

            // Spatial Non-Maximum Suppression
            let isMax = true;
            for (let dy = -2; dy <= 2 && isMax; dy++) {
              for (let dx = -2; dx <= 2; dx++) {
                if (dx === 0 && dy === 0) continue;
                if (doh[(y + dy) * width + (x + dx)] > val) {
                  isMax = false;
                  break;
                }
              }
            }
            if (isMax) {
              candidates.push({ x, y, response: val, radius, sigma, scaleIdx: sIdx });
            }
          }
        }
      });

      candidates.sort((a, b) => b.response - a.response);
      const keypoints = [];
      for (let i = 0; i < candidates.length && keypoints.length < 450; i++) {
        const cand = candidates[i];
        const tooClose = keypoints.some(
          (kp) => Math.hypot(kp.x - cand.x, kp.y - cand.y) < Math.max(5, cand.radius * 0.5)
        );
        if (!tooClose) keypoints.push(cand);
      }

      const descLen = extended ? 128 : 64;
      const descriptors = keypoints.map((kp) => {
        const baseImg = scaleMaps[kp.scaleIdx].smoothed;
        const r = kp.radius;

        let angle = 0;
        if (!upright) {
          let sumDx = 0;
          let sumDy = 0;
          for (let dy = -r; dy <= r; dy += 2) {
            for (let dx = -r; dx <= r; dx += 2) {
              if (dx * dx + dy * dy > r * r) continue;
              const sx = Math.min(width - 2, Math.max(1, kp.x + dx));
              const sy = Math.min(height - 2, Math.max(1, kp.y + dy));
              const gx = baseImg[sy * width + (sx + 1)] - baseImg[sy * width + (sx - 1)];
              const gy = baseImg[(sy + 1) * width + sx] - baseImg[(sy - 1) * width + sx];
              sumDx += gx;
              sumDy += gy;
            }
          }
          angle = Math.atan2(sumDy, sumDx);
        }
        kp.angle = angle;

        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const desc = new Float32Array(descLen);
        let dIdx = 0;
        const stepSample = Math.max(1, r / 4);

        for (let gy = -2; gy < 2; gy++) {
          for (let gx = -2; gx < 2; gx++) {
            let sDx = 0, sDy = 0, aDx = 0, aDy = 0;
            let posDx = 0, negDx = 0, posDy = 0, negDy = 0;

            for (let subY = 0; subY < 2; subY++) {
              for (let subX = 0; subX < 2; subX++) {
                const u = (gx + subX * 0.5 + 0.25) * stepSample;
                const v = (gy + subY * 0.5 + 0.25) * stepSample;
                const rx = Math.round(kp.x + u * cosA - v * sinA);
                const ry = Math.round(kp.y + u * sinA + v * cosA);

                const sx = Math.min(width - 2, Math.max(1, rx));
                const sy = Math.min(height - 2, Math.max(1, ry));

                const rawDx = baseImg[sy * width + (sx + 1)] - baseImg[sy * width + (sx - 1)];
                const rawDy = baseImg[(sy + 1) * width + sx] - baseImg[(sy - 1) * width + sx];

                const rotDx = rawDx * cosA + rawDy * sinA;
                const rotDy = -rawDx * sinA + rawDy * cosA;

                sDx += rotDx;
                sDy += rotDy;
                aDx += Math.abs(rotDx);
                aDy += Math.abs(rotDy);
                if (rotDy >= 0) posDx += rotDx;
                else negDx += rotDx;
                if (rotDx >= 0) posDy += rotDy;
                else negDy += rotDy;
              }
            }

            if (!extended) {
              desc[dIdx++] = sDx;
              desc[dIdx++] = sDy;
              desc[dIdx++] = aDx;
              desc[dIdx++] = aDy;
            } else {
              desc[dIdx++] = posDx;
              desc[dIdx++] = negDx;
              desc[dIdx++] = Math.abs(posDx);
              desc[dIdx++] = Math.abs(negDx);
              desc[dIdx++] = posDy;
              desc[dIdx++] = negDy;
              desc[dIdx++] = Math.abs(posDy);
              desc[dIdx++] = Math.abs(negDy);
            }
          }
        }

        let norm = 0;
        for (let i = 0; i < desc.length; i++) norm += desc[i] * desc[i];
        norm = Math.sqrt(norm) || 1;
        for (let i = 0; i < desc.length; i++) desc[i] /= norm;

        return desc;
      });

      return { keypoints, descriptors };
    }

    function renderRichKeypointsCanvas(gray, width, height, keypoints, colorHex = "#2563EB") {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      const imgData = ctx.createImageData(width, height);
      for (let p = 0, i = 0; p < gray.length; p++, i += 4) {
        const v = Math.min(255, Math.max(0, Math.round(gray[p])));
        imgData.data[i] = v;
        imgData.data[i + 1] = v;
        imgData.data[i + 2] = v;
        imgData.data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);

      ctx.strokeStyle = colorHex;
      ctx.fillStyle = colorHex;
      ctx.lineWidth = 1.6;

      keypoints.forEach((kp) => {
        ctx.beginPath();
        ctx.arc(kp.x, kp.y, kp.radius, 0, Math.PI * 2);
        ctx.stroke();

        const endX = kp.x + Math.cos(kp.angle) * kp.radius;
        const endY = kp.y + Math.sin(kp.angle) * kp.radius;
        ctx.beginPath();
        ctx.moveTo(kp.x, kp.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(kp.x, kp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      return canvas;
    }

    function buildTransformedCanvas(srcCanvas, mode) {
      const out = document.createElement("canvas");
      out.width = srcCanvas.width;
      out.height = srcCanvas.height;
      const ctx = out.getContext("2d");
      ctx.fillStyle = "#E8E4D5";
      ctx.fillRect(0, 0, out.width, out.height);

      ctx.save();
      ctx.translate(out.width / 2, out.height / 2);

      if (mode === "rotate_scale") {
        ctx.rotate((18 * Math.PI) / 180);
        ctx.scale(0.9, 0.9);
      } else if (mode === "rotate_35") {
        ctx.rotate((35 * Math.PI) / 180);
        ctx.scale(0.88, 0.88);
      } else if (mode === "illumination") {
        ctx.scale(0.94, 0.94);
        ctx.filter = "brightness(118%) contrast(112%)";
      } else if (typeof mode === "number") {
        ctx.rotate((mode * Math.PI) / 180);
        ctx.scale(0.92, 0.92);
      }

      ctx.drawImage(srcCanvas, -srcCanvas.width / 2, -srcCanvas.height / 2);
      ctx.restore();
      return out;
    }

    function matchDescriptors(des1, des2, ratioThresh) {
      const matches = [];
      if (!des1.length || des2.length < 2) return matches;

      for (let i = 0; i < des1.length; i++) {
        let bestDist = Infinity;
        let secondDist = Infinity;
        let bestIdx = -1;

        for (let j = 0; j < des2.length; j++) {
          let sumSq = 0;
          const a = des1[i];
          const b = des2[j];
          for (let k = 0; k < a.length; k++) {
            const diff = a[k] - b[k];
            sumSq += diff * diff;
          }
          const dist = Math.sqrt(sumSq);
          if (dist < bestDist) {
            secondDist = bestDist;
            bestDist = dist;
            bestIdx = j;
          } else if (dist < secondDist) {
            secondDist = dist;
          }
        }

        if (bestIdx !== -1 && bestDist < ratioThresh * secondDist) {
          matches.push({ queryIdx: i, trainIdx: bestIdx, distance: bestDist });
        }
      }

      matches.sort((a, b) => a.distance - b.distance);
      return matches;
    }

    function renderSideBySideMatches(gray1, kp1, gray2, kp2, matches, width, height) {
      const combo = document.createElement("canvas");
      combo.width = width * 2;
      combo.height = height;
      const ctx = combo.getContext("2d");

      const c1 = renderRichKeypointsCanvas(gray1, width, height, kp1, "#2563EB");
      const c2 = renderRichKeypointsCanvas(gray2, width, height, kp2, "#16A34A");
      ctx.drawImage(c1, 0, 0);
      ctx.drawImage(c2, width, 0);

      const palette = ["#E6373A", "#0D9488", "#D97706", "#7C3AED", "#2563EB"];
      const drawLimit = Math.min(35, matches.length);
      ctx.lineWidth = 1.6;

      for (let i = 0; i < drawLimit; i++) {
        const m = matches[i];
        const p1 = kp1[m.queryIdx];
        const p2 = kp2[m.trainIdx];
        ctx.strokeStyle = palette[i % palette.length];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(width + p2.x, p2.y);
        ctx.stroke();
      }

      return combo;
    }

    const gray = CVUtils.extractGrayscaleMatrix(sourceCanvas);

    if (tabId === "surf_detect") {
      const descDim = parseInt(params.descriptor_dim ?? "64", 10);
      const { keypoints } = detectSurfFeatures(gray, w, h, hessianThresh, {
        extended: descDim === 128
      });

      const kpCanvas = renderRichKeypointsCanvas(gray, w, h, keypoints, "#2563EB");
      const avgRadius = keypoints.length
        ? (keypoints.reduce((acc, k) => acc + k.radius, 0) / keypoints.length).toFixed(1)
        : "0.0";

      return {
        inputDataUrl: CVUtils.grayMatrixToDataUrl(gray, w, h),
        outputDataUrl: kpCanvas.toDataURL("image/png"),
        metrics: {
          "Hessian Threshold": `${hessianThresh}`,
          "Keypoints Detected": `${keypoints.length} keypoints`,
          "Descriptor Shape": `(${keypoints.length}, ${descDim}) float32`,
          "Mean Feature Radius": `${avgRadius} px (Rich Keypoints)`
        }
      };
    }

    if (tabId === "surf_matching") {
      const transformMode = params.target_transform ?? "rotate_scale";
      const ratioThresh = parseFloat(params.match_ratio ?? "0.75");

      const targetCanvas = buildTransformedCanvas(sourceCanvas, transformMode);
      const targetGray = CVUtils.extractGrayscaleMatrix(targetCanvas);

      const f1 = detectSurfFeatures(gray, w, h, hessianThresh);
      const f2 = detectSurfFeatures(targetGray, w, h, hessianThresh);
      const goodMatches = matchDescriptors(f1.descriptors, f2.descriptors, ratioThresh);

      const matchCanvas = renderSideBySideMatches(
        gray,
        f1.keypoints,
        targetGray,
        f2.keypoints,
        goodMatches,
        w,
        h
      );

      return {
        inputDataUrl: CVUtils.grayMatrixToDataUrl(targetGray, w, h),
        outputDataUrl: matchCanvas.toDataURL("image/png"),
        metrics: {
          "Matcher": `cv2.BFMatcher(cv2.NORM_L2), ratio=${ratioThresh.toFixed(2)}`,
          "Query / Target KPs": `${f1.keypoints.length} / ${f2.keypoints.length}`,
          "Good SURF Matches": `${goodMatches.length} correspondences`,
          "Match Retention": `${f1.keypoints.length ? ((goodMatches.length / f1.keypoints.length) * 100).toFixed(1) : 0}%`
        }
      };
    }

    if (tabId === "surf_usurf") {
      const rotDeg = parseInt(params.usurf_angle ?? "0", 10);
      const targetCanvas = buildTransformedCanvas(sourceCanvas, rotDeg);
      const targetGray = CVUtils.extractGrayscaleMatrix(targetCanvas);

      const stdQuery = detectSurfFeatures(gray, w, h, hessianThresh, { upright: false });
      const stdTarget = detectSurfFeatures(targetGray, w, h, hessianThresh, { upright: false });
      const stdMatches = matchDescriptors(stdQuery.descriptors, stdTarget.descriptors, 0.78);

      const upQuery = detectSurfFeatures(gray, w, h, hessianThresh, { upright: true });
      const upTarget = detectSurfFeatures(targetGray, w, h, hessianThresh, { upright: true });
      const upMatches = matchDescriptors(upQuery.descriptors, upTarget.descriptors, 0.78);

      const stdMatchCanvas = renderSideBySideMatches(
        gray,
        stdQuery.keypoints,
        targetGray,
        stdTarget.keypoints,
        stdMatches,
        w,
        h
      );
      const upMatchCanvas = renderSideBySideMatches(
        gray,
        upQuery.keypoints,
        targetGray,
        upTarget.keypoints,
        upMatches,
        w,
        h
      );

      return {
        inputDataUrl: stdMatchCanvas.toDataURL("image/png"),
        outputDataUrl: upMatchCanvas.toDataURL("image/png"),
        metrics: {
          "Target Rotation": `${rotDeg}°`,
          "Standard SURF Matches": `${stdMatches.length} (Rotation Invariant)`,
          "U-SURF (upright=True)": `${upMatches.length} (0° Fixed Orientation)`,
          "U-SURF Advantage": rotDeg === 0 ? "Faster extraction with full match accuracy" : "Faster, but loses matches under rotation"
        }
      };
    }

    // surf_compare
    const compareAlgo = params.compare_algo ?? "ORB";
    const surfRes = detectSurfFeatures(gray, w, h, hessianThresh);
    const surfCanvas = renderRichKeypointsCanvas(gray, w, h, surfRes.keypoints, "#2563EB");

    let compKeypoints = [];
    if (compareAlgo === "ORB") {
      const { gx, gy } = CVUtils.computeSobelGradients(gray, w, h);
      const cornerScores = [];
      for (let y = 8; y < h - 8; y += 3) {
        for (let x = 8; x < w - 8; x += 3) {
          let ixx = 0, iyy = 0, ixy = 0;
          for (let dy = -2; dy <= 2; dy++) {
            for (let dx = -2; dx <= 2; dx++) {
              const idx = (y + dy) * w + (x + dx);
              ixx += gx[idx] * gx[idx];
              iyy += gy[idx] * gy[idx];
              ixy += gx[idx] * gy[idx];
            }
          }
          const det = ixx * iyy - ixy * ixy;
          const trace = ixx + iyy;
          const harris = det - 0.05 * trace * trace;
          if (harris > 2.5e7) {
            cornerScores.push({
              x,
              y,
              response: harris,
              radius: 5,
              angle: Math.atan2(gy[y * w + x], gx[y * w + x])
            });
          }
        }
      }
      cornerScores.sort((a, b) => b.response - a.response);
      for (let i = 0; i < cornerScores.length && compKeypoints.length < 220; i++) {
        const c = cornerScores[i];
        if (!compKeypoints.some((k) => Math.hypot(k.x - c.x, k.y - c.y) < 7)) {
          compKeypoints.push(c);
        }
      }
    } else {
      const g1 = CVUtils.gaussianBlurGray(gray, w, h, 3);
      const g2 = CVUtils.gaussianBlurGray(gray, w, h, 7);
      const { gx, gy } = CVUtils.computeSobelGradients(g1, w, h);
      const dogCandidates = [];
      for (let y = 10; y < h - 10; y += 3) {
        for (let x = 10; x < w - 10; x += 3) {
          const idx = y * w + x;
          const dog = Math.abs(g1[idx] - g2[idx]);
          if (dog > 7.5) {
            dogCandidates.push({
              x,
              y,
              response: dog,
              radius: Math.min(15, Math.max(6, Math.round(dog * 0.45))),
              angle: Math.atan2(gy[idx], gx[idx])
            });
          }
        }
      }
      dogCandidates.sort((a, b) => b.response - a.response);
      for (let i = 0; i < dogCandidates.length && compKeypoints.length < 180; i++) {
        const c = dogCandidates[i];
        if (!compKeypoints.some((k) => Math.hypot(k.x - c.x, k.y - c.y) < 9)) {
          compKeypoints.push(c);
        }
      }
    }

    const compCanvas = renderRichKeypointsCanvas(
      gray,
      w,
      h,
      compKeypoints,
      compareAlgo === "ORB" ? "#16A34A" : "#D97706"
    );

    return {
      inputDataUrl: surfCanvas.toDataURL("image/png"),
      outputDataUrl: compCanvas.toDataURL("image/png"),
      metrics: {
        "SURF (Hessian Blobs)": `${surfRes.keypoints.length} KPs • 64-D float32 (NORM_L2)`,
        [`${compareAlgo} Detector`]:
          compareAlgo === "ORB"
            ? `${compKeypoints.length} KPs • 32-byte Binary (NORM_HAMMING)`
            : `${compKeypoints.length} KPs • 128-D float32 (NORM_L2)`,
        "Relative Speed":
          compareAlgo === "ORB" ? "ORB is fastest (~10× SURF)" : "SURF is ~3× faster than SIFT",
        "Licensing": compareAlgo === "ORB" ? "ORB is open-source / patent-free" : "SURF & SIFT have patent history"
      }
    };
  }
});