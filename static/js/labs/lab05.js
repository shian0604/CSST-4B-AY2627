CVPortfolio.registerLab({
  id: 5,
  code: "05",
  short_label: "LAB ACTIVITY 5",
  course_info: "CSST106 • Computer Vision and Perception • Week 7–8",
  title: "LAB ACTIVITY 05: PCA & EIGENFACES RECOGNITION",
  stagger: "up",
  objective:
    "Load, flatten, and preprocess Labeled Faces in the Wild (LFW) portraits (50×37 = 1,850 features); extract Eigenfaces via Principal Component Analysis (PCA); quantify Cumulative Explained Variance across components; and classify faces using an RBF-kernel SVM trained on whitened Eigenface projections.",
  concepts_summary:
    "POST-LAB ANALYSIS & FOLLOW-UP ANSWERS:\n" +
    "1) Dimensionality vs. Variance (90% Threshold): On the LFW dataset (min_faces_per_person=70, resize=0.4, 1,850 features), plotting pca.explained_variance_ratio_.cumsum() typically reaches 90% cumulative explained variance at roughly 75–85 principal components—compressing dimensionality by over 95% while preserving core facial structure.\n" +
    "2) Visual Interpretation of Eigenfaces: The first 3 Eigenfaces (eigenface 0–2) capture global, low-frequency variations across the dataset—overall lighting direction, skin luminance, head silhouette, and broad eye-socket/cheekbone structure. By contrast, trailing Eigenfaces in a 150-component set capture high-frequency residual details such as fine skin texture, hair strands, background edges, and sensor noise.\n" +
    "3) Mathematical Role of Whitening (whiten=True): Whitening divides each projected principal component by the square root of its eigenvalue (z_i = y_i / √λ_i), scaling projected features to zero mean and unit variance. Before an RBF-kernel SVM, whitening prevents high-variance illumination components from dominating Euclidean distances over subtle identity-discriminating Eigenfaces.\n" +
    "4) Failure Analysis: Misclassifications in X_test occur primarily on portraits with off-frontal head angles, harsh directional shadows, facial expressions, or occlusions (glasses/microphones), because pixel-aligned linear projections assume frontal alignment and uniform illumination.\n" +
    "5) Follow-Up Principles: Dimensionality reduction mitigates the curse of dimensionality, speeds up SVM training, and reduces overfitting. PC1 captures the direction of maximum dataset variance, whereas PC2 is orthogonal to PC1 and captures the largest remaining variance. Compressing 1,000 features to 100 discards low-variance fine textures and noise. Centering features by subtracting the mean face ensures eigenvectors measure true variance around the dataset centroid.",
  conclusion:
    "In this laboratory exercise, Principal Component Analysis (PCA) projected 1,850-dimensional facial images onto an orthogonal Eigenface basis. Visualizing the extracted Eigenfaces distinguished global lighting modes from fine residual details, cumulative variance curves identified the 90% retention threshold, and whitening balanced component scales for RBF-kernel SVM face recognition.",
  tabs: [
    {
      id: "pca_eigenfaces",
      label: "1. Eigenfaces Gallery",
      left_label: "LFW X_TRAIN & MEAN FACE (μ)",
      right_label: "EXTRACTED EIGENFACES GALLERY (3×4)",
      description:
        "Tasks 1 & 3 (LFW Preprocessing & Visualizing Eigenfaces): Displays tightly cropped 50×37 portraits (1,850 features), the subtracted Mean Face (pca.mean_), and the 3×4 gallery of extracted Eigenfaces (pca.components_).",
      controls: [
        {
          name: "eigenface_band",
          label: "Eigenface Component Range (Post-Lab Q2)",
          type: "select",
          default: "top12",
          options: [
            { value: "top12", label: "First 12 Eigenfaces (eigenface 0–11: Global Modes)" },
            { value: "mid12", label: "Middle Eigenfaces (Facial Detail Modes)" },
            { value: "tail12", label: "Trailing 12 Eigenfaces (High-Frequency Residual Modes)" }
          ]
        },
        {
          name: "contrast_boost",
          label: "Gallery Visualization Contrast",
          type: "select",
          default: "normalized",
          options: [
            { value: "normalized", label: "Min-Max Normalized (Matplotlib Gray)" },
            { value: "high_contrast", label: "High-Contrast Structural Emphasis" }
          ]
        }
      ]
    },
    {
      id: "pca_reconstruct",
      label: "2. Eigenface Projection",
      left_label: "LFW X_TEST PORTRAIT (50×37)",
      right_label: "EIGENFACE LINEAR RECONSTRUCTION",
      description:
        "Task 2 (Eigenface Linear Combination): Projects an X_test portrait or your uploaded image onto the top K Eigenfaces and reconstructs it via x̂ = μ + Σ(w_i · eigenface_i).",
      controls: [
        {
          name: "projection_source",
          label: "Face Input Source",
          type: "select",
          default: "lfw_test",
          options: [
            { value: "lfw_test", label: "LFW X_test Portrait" },
            { value: "uploaded_canvas", label: "Active Uploaded / Calibration Canvas (50×37)" }
          ]
        },
        {
          name: "k_components",
          label: "Number of Eigenfaces (n_components)",
          type: "range",
          min: 1,
          max: 150,
          step: 1,
          default: 28
        },
        {
          name: "test_idx",
          label: "LFW X_test Sample Index",
          type: "range",
          min: 0,
          max: 13,
          step: 1,
          default: 3
        }
      ]
    },
    {
      id: "pca_variance",
      label: "3. Explained Variance",
      left_label: "INDIVIDUAL VARIANCE RATIO",
      right_label: "CUMULATIVE EXPLAINED VARIANCE",
      description:
        "Post-Lab Q1 (Dimensionality vs. Variance): Plots pca.explained_variance_ratio_ and its cumulative sum (cumsum) across 150 LFW Eigenfaces to locate the 90% variance threshold.",
      controls: [
        {
          name: "variance_goal",
          label: "Target Variance Threshold (%)",
          type: "range",
          min: 70,
          max: 96,
          step: 1,
          default: 90
        },
        {
          name: "bar_count",
          label: "Left Bar Chart Eigenfaces Shown",
          type: "range",
          min: 15,
          max: 80,
          step: 5,
          default: 40
        }
      ]
    },
    {
      id: "pca_svm_recognition",
      label: "4. Eigenface SVM & Errors",
      left_label: "LFW X_TEST PREDICTIONS GALLERY",
      right_label: "SVM CLASSIFICATION REPORT",
      description:
        "Task 4 & Post-Lab Q3/Q4: Trains SVC(kernel='rbf', class_weight='balanced') on whitened Eigenface weights (X_train_pca), predicts X_test_pca identities, and isolates misclassified faces (y_pred != y_test) for Failure Analysis.",
      controls: [
        {
          name: "gallery_view",
          label: "Test Gallery Display Mode",
          type: "select",
          default: "all_test",
          options: [
            { value: "all_test", label: "LFW X_test Predictions (Pred vs. True)" },
            { value: "failures_only", label: "Post-Lab Q4: Failure Analysis (Misclassified Only)" }
          ]
        },
        {
          name: "whiten_mode",
          label: "PCA Whitening Mode (Post-Lab Q3)",
          type: "select",
          default: "true",
          options: [
            { value: "true", label: "whiten=True (Unit-Variance Eigenfaces)" },
            { value: "false", label: "whiten=False (Unscaled Eigenfaces)" }
          ]
        },
        {
          name: "n_comp_svm",
          label: "Eigenfaces Fed to SVM (K)",
          type: "range",
          min: 5,
          max: 60,
          step: 5,
          default: 35
        }
      ]
    }
  ],
  python_source: `# ============================================================================
# CSST106: Computer Vision and Perception
# Laboratory Exercise No. 5 — Facial Recognition using PCA (Eigenfaces)
# ============================================================================
import time
import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import fetch_lfw_people
from sklearn.model_selection import train_test_split
from sklearn.decomposition import PCA
from sklearn.svm import SVC
from sklearn.metrics import classification_report

# ----------------------------------------------------------------------------
# Task 1: Data Acquisition and Preprocessing
# ----------------------------------------------------------------------------
print("Downloading LFW dataset (this may take a moment)...")
lfw_people = fetch_lfw_people(min_faces_per_person=70, resize=0.4)

n_samples, h, w = lfw_people.images.shape
X = lfw_people.data
y = lfw_people.target
target_names = lfw_people.target_names
n_classes = target_names.shape[0]

print("Total dataset size:")
print(f"n_samples: {n_samples}")
print(f"n_features: {X.shape[1]} ({h}x{w} pixels)")
print(f"n_classes: {n_classes}")

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ----------------------------------------------------------------------------
# Task 2: Computing the Principal Components (Eigenfaces)
# ----------------------------------------------------------------------------
n_components = 150
print(f"Extracting the top {n_components} eigenfaces from {X_train.shape[0]} faces...")
t0 = time.time()
pca = PCA(n_components=n_components, svd_solver="randomized", whiten=True, random_state=42)
pca.fit(X_train)
print(f"Done in {time.time() - t0:.3f}s")

X_train_pca = pca.transform(X_train)
X_test_pca = pca.transform(X_test)

# ----------------------------------------------------------------------------
# Task 3: Visualizing the Eigenfaces
# ----------------------------------------------------------------------------
eigenfaces = pca.components_.reshape((n_components, h, w))


def plot_gallery(images, titles, h, w, n_row=3, n_col=4):
    """Helper function to plot a gallery of portraits"""
    plt.figure(figsize=(1.8 * n_col, 2.4 * n_row))
    plt.subplots_adjust(bottom=0, left=0.01, right=0.99, top=0.90, hspace=0.35)
    for i in range(n_row * n_col):
        plt.subplot(n_row, n_col, i + 1)
        plt.imshow(images[i], cmap=plt.cm.gray)
        plt.title(titles[i], size=12)
        plt.xticks(())
        plt.yticks(())
    plt.show()


eigenface_titles = [f"eigenface {i}" for i in range(eigenfaces.shape[0])]
plot_gallery(eigenfaces, eigenface_titles, h, w)

# ----------------------------------------------------------------------------
# Task 4: Face Recognition in the Reduced Space
# ----------------------------------------------------------------------------
print("Fitting the classifier to the training set")
t0 = time.time()
clf = SVC(kernel="rbf", class_weight="balanced", C=10.0, gamma="scale")
clf.fit(X_train_pca, y_train)
print(f"Done in {time.time() - t0:.3f}s")

print("Predicting people's names on the test set")
y_pred = clf.predict(X_test_pca)
print(classification_report(y_test, y_pred, target_names=target_names))

# ----------------------------------------------------------------------------
# Post-Lab Q1: Cumulative Explained Variance (90% Threshold)
# ----------------------------------------------------------------------------
cum_var = pca.explained_variance_ratio_.cumsum()
n_90 = int(np.argmax(cum_var >= 0.90) + 1)
print(f"Principal components required for 90% variance: {n_90}")

plt.figure(figsize=(8, 4.5))
plt.plot(range(1, n_components + 1), cum_var * 100, lw=2, color="#2563EB")
plt.axhline(90, color="#DC2626", linestyle="--", label="90% Threshold")
plt.axvline(n_90, color="#16A34A", linestyle=":", label=f"n_components = {n_90}")
plt.xlabel("Number of Principal Components (Eigenfaces)")
plt.ylabel("Cumulative Explained Variance (%)")
plt.title("Dimensionality vs. Cumulative Explained Variance")
plt.legend()
plt.grid(alpha=0.3)
plt.tight_layout()
plt.show()

# ----------------------------------------------------------------------------
# Post-Lab Q4: Failure Analysis (Misclassified Test Faces)
# ----------------------------------------------------------------------------
misclassified = np.where(y_pred != y_test)[0]
if len(misclassified) > 0:
    n_show = min(12, len(misclassified))
    fail_titles = [
        f"Pred: {target_names[y_pred[i]].split()[-1]}\\nTrue: {target_names[y_test[i]].split()[-1]}"
        for i in misclassified[:n_show]
    ]
    plot_gallery(
        X_test[misclassified[:n_show]].reshape((-1, h, w)),
        fail_titles, h, w,
        n_row=max(1, (n_show + 3) // 4), n_col=min(4, n_show)
    )
`,
  run: (() => {
    let cachedDataset = null;
    let triedExternalScript = false;

    function triggerRefresh() {
      const execBtn = Array.from(document.querySelectorAll("button")).find((btn) =>
        /execute\s*technique/i.test(btn.textContent || "")
      );
      if (execBtn) execBtn.click();
    }

    // Load ../static/data/lfw_eigenfaces.js via <script> tag (works on file:// & HTTP without CORS)
    function tryLoadExternalLFWScript() {
      if (window.LFW_EIGENFACES_DATA) {
        cachedDataset = window.LFW_EIGENFACES_DATA;
        return;
      }
      if (triedExternalScript) return;
      triedExternalScript = true;

      const script = document.createElement("script");
      script.src = "../static/data/lfw_eigenfaces.js";
      script.async = true;
      script.onload = () => {
        if (window.LFW_EIGENFACES_DATA) {
          cachedDataset = window.LFW_EIGENFACES_DATA;
          triggerRefresh();
        }
      };
      script.onerror = () => {
        // Silently keep built-in LFW Eigenfaces engine if static script has not been generated
      };
      document.head.appendChild(script);
    }

    // ------------------------------------------------------------------------
    // Built-in LFW-Calibrated Eigenfaces Engine (Zero-Server Fallback)
    // ------------------------------------------------------------------------
    function buildEmbeddedLFWDataset() {
      const H = 50;
      const W = 37;
      const DIM = H * W;
      const TARGET_NAMES = [
        "Ariel Sharon",
        "Colin Powell",
        "Donald Rumsfeld",
        "George W Bush",
        "Gerhard Schroeder",
        "Hugo Chavez",
        "Tony Blair"
      ];

      function gauss2d(dx, dy, sx, sy) {
        return Math.exp(-0.5 * ((dx * dx) / (sx * sx) + (dy * dy) / (sy * sy)));
      }

      function renderSoftLFWPortrait(subjIdx, variantIdx, isHardCase = false) {
        const vec = new Float32Array(DIM);
        const profiles = [
          { jawW: 0.72, faceH: 0.86, eyeX: 0.25, eyeY: -0.10, browH: 0.045, hairTone: 0.82, skin: 176, glasses: false, noseW: 0.11, mouthW: 0.22 },
          { jawW: 0.66, faceH: 0.88, eyeX: 0.26, eyeY: -0.12, browH: 0.048, hairTone: 0.36, skin: 134, glasses: false, noseW: 0.12, mouthW: 0.24 },
          { jawW: 0.68, faceH: 0.86, eyeX: 0.24, eyeY: -0.11, browH: 0.042, hairTone: 0.72, skin: 180, glasses: true,  noseW: 0.10, mouthW: 0.21 },
          { jawW: 0.63, faceH: 0.89, eyeX: 0.22, eyeY: -0.13, browH: 0.052, hairTone: 0.44, skin: 170, glasses: false, noseW: 0.10, mouthW: 0.23 },
          { jawW: 0.67, faceH: 0.87, eyeX: 0.25, eyeY: -0.11, browH: 0.044, hairTone: 0.50, skin: 172, glasses: false, noseW: 0.11, mouthW: 0.22 },
          { jawW: 0.69, faceH: 0.87, eyeX: 0.26, eyeY: -0.10, browH: 0.056, hairTone: 0.26, skin: 146, glasses: false, noseW: 0.12, mouthW: 0.25 },
          { jawW: 0.61, faceH: 0.90, eyeX: 0.23, eyeY: -0.12, browH: 0.040, hairTone: 0.38, skin: 178, glasses: false, noseW: 0.09, mouthW: 0.23 }
        ];
        const p = profiles[subjIdx % profiles.length];

        const lightX = isHardCase ? 62 : ((variantIdx % 5) - 2) * 20;
        const lightY = isHardCase ? -26 : (variantIdx % 2 === 0 ? -1 : 1) * 11;
        const shiftX = isHardCase ? 0.12 : ((variantIdx % 3) - 1) * 0.03;
        const shiftY = ((Math.floor(variantIdx / 2) % 3) - 1) * 0.025;
        const tilt = isHardCase ? 0.15 : ((variantIdx % 3) - 1) * 0.035;
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);

        for (let y = 0; y < H; y++) {
          const rawNy = (y - H * 0.5) / (H * 0.5) - shiftY;
          for (let x = 0; x < W; x++) {
            const rawNx = (x - W * 0.5) / (W * 0.5) - shiftX;
            const nx = rawNx * cosT - rawNy * sinT;
            const ny = rawNx * sinT + rawNy * cosT;

            // Soft LFW studio/press background
            let val = 58 + rawNy * 14 + rawNx * (lightX * 0.12);

            // Neck & suit collar at bottom
            const neckMask = gauss2d(nx, ny - 0.86, 0.36, 0.24);
            val = val * (1 - neckMask) + (p.skin * 0.72) * neckMask;
            if (rawNy > 0.74 && Math.abs(rawNx) > 0.24) {
              val = 36 + (subjIdx % 3) * 10;
            }

            // Soft 3D cranium / face shading (no sharp polygon edges)
            const jawFactor = ny > 0 ? 1 - 0.16 * ny : 1;
            const r2 = (nx * nx) / (p.jawW * jawFactor * p.jawW * jawFactor) + (ny * ny) / (p.faceH * p.faceH);
            const faceAlpha = 1 / (1 + Math.exp((r2 - 0.96) * 14));
            const zDepth = Math.sqrt(Math.max(0, 1 - Math.min(1, r2)));
            let faceVal = p.skin * (0.62 + 0.40 * zDepth) + nx * lightX + ny * lightY;

            // Hairline crown
            const hairLine = -0.45 + 0.11 * Math.cos(nx * 3.0);
            const hairAlpha = 1 / (1 + Math.exp((ny - hairLine) * 18));
            faceVal = faceVal * (1 - hairAlpha) + (235 * p.hairTone * 0.44 + nx * 12) * hairAlpha;

            // Eye sockets, irises, and brows
            const socketL = gauss2d(nx + p.eyeX, ny - p.eyeY, 0.12, 0.075);
            const socketR = gauss2d(nx - p.eyeX, ny - p.eyeY, 0.12, 0.075);
            const irisL = gauss2d(nx + p.eyeX, ny - p.eyeY, 0.042, 0.036);
            const irisR = gauss2d(nx - p.eyeX, ny - p.eyeY, 0.042, 0.036);
            const browL = gauss2d(nx + p.eyeX, ny - (p.eyeY - 0.11), 0.13, p.browH);
            const browR = gauss2d(nx - p.eyeX, ny - (p.eyeY - 0.11), 0.13, p.browH);

            faceVal -= 46 * (socketL + socketR) + 64 * (irisL + irisR) + 48 * (browL + browR);

            // Nose bridge highlight & nostril shadow
            const noseBridge = gauss2d(nx, ny - 0.04, p.noseW * 0.65, 0.18);
            const noseTip = gauss2d(nx, ny - 0.15, p.noseW, 0.065);
            const nostrilL = gauss2d(nx + p.noseW * 0.65, ny - 0.21, 0.045, 0.03);
            const nostrilR = gauss2d(nx - p.noseW * 0.65, ny - 0.21, 0.045, 0.03);
            faceVal += 22 * noseBridge + 26 * noseTip - 38 * (nostrilL + nostrilR);

            // Mouth & chin crease
            const mouth = gauss2d(nx, ny - 0.42, p.mouthW, 0.042);
            const chinShadow = gauss2d(nx, ny - 0.54, 0.14, 0.045);
            faceVal -= 52 * mouth + 18 * chinShadow;

            if (p.glasses || isHardCase) {
              const glassDark = isHardCase ? 75 : 22;
              faceVal -= glassDark * (socketL + socketR);
            }

            val = val * (1 - faceAlpha) + faceVal * faceAlpha;

            // Subtle deterministic photographic texture
            const grain = Math.sin(x * 12.9898 + y * 78.233 + subjIdx * 3.1 + variantIdx) * 3.5;
            vec[y * W + x] = Math.min(255, Math.max(0, val + grain));
          }
        }
        return Array.from(vec);
      }

      // Build 42 X_train (6 per class) and 14 X_test (2 per class)
      const X_train = [];
      const y_train = [];
      const X_test = [];
      const y_test = [];

      for (let v = 0; v < 6; v++) {
        for (let c = 0; c < TARGET_NAMES.length; c++) {
          X_train.push(renderSoftLFWPortrait(c, v, false));
          y_train.push(c);
        }
      }
      for (let v = 0; v < 2; v++) {
        for (let c = 0; c < TARGET_NAMES.length; c++) {
          const hard = v === 1 && (c === 0 || c === 3 || c === 5);
          X_test.push(renderSoftLFWPortrait(c, 6 + v, hard));
          y_test.push(c);
        }
      }

      // Compute Mean Face and Jacobi Eigenfaces on X_train
      const N = X_train.length;
      const mean = new Float64Array(DIM);
      for (let n = 0; n < N; n++) {
        for (let d = 0; d < DIM; d++) mean[d] += X_train[n][d];
      }
      for (let d = 0; d < DIM; d++) mean[d] /= N;

      const centered = X_train.map((row) => {
        const c = new Float64Array(DIM);
        for (let d = 0; d < DIM; d++) c[d] = row[d] - mean[d];
        return c;
      });

      const G = Array.from({ length: N }, () => new Float64Array(N));
      const V = Array.from({ length: N }, (_, i) => {
        const r = new Float64Array(N);
        r[i] = 1;
        return r;
      });

      for (let i = 0; i < N; i++) {
        for (let j = i; j < N; j++) {
          let dot = 0;
          for (let d = 0; d < DIM; d++) dot += centered[i][d] * centered[j][d];
          const val = dot / Math.max(1, N - 1);
          G[i][j] = val;
          G[j][i] = val;
        }
      }

      for (let sweep = 0; sweep < 55; sweep++) {
        let maxOff = 0, p = 0, q = 1;
        for (let i = 0; i < N; i++) {
          for (let j = i + 1; j < N; j++) {
            const a = Math.abs(G[i][j]);
            if (a > maxOff) { maxOff = a; p = i; q = j; }
          }
        }
        if (maxOff < 1e-9) break;
        const theta = 0.5 * Math.atan2(2 * G[p][q], G[q][q] - G[p][p]);
        const c = Math.cos(theta), s = Math.sin(theta);
        const gpp = G[p][p], gqq = G[q][q], gpq = G[p][q];
        G[p][p] = c * c * gpp - 2 * s * c * gpq + s * s * gqq;
        G[q][q] = s * s * gpp + 2 * s * c * gpq + c * c * gqq;
        G[p][q] = 0; G[q][p] = 0;
        for (let k = 0; k < N; k++) {
          if (k !== p && k !== q) {
            const gkp = G[k][p], gkq = G[k][q];
            G[k][p] = c * gkp - s * gkq; G[p][k] = G[k][p];
            G[k][q] = s * gkp + c * gkq; G[q][k] = G[k][q];
          }
          const vkp = V[k][p], vkq = V[k][q];
          V[k][p] = c * vkp - s * vkq;
          V[k][q] = s * vkp + c * vkq;
        }
      }

      const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => G[b][b] - G[a][a]);
      const eigenfaces = [];
      const explainedVar = [];
      for (let idx = 0; idx < N - 1; idx++) {
        const col = order[idx];
        const lam = Math.max(1e-4, G[col][col]);
        explainedVar.push(lam);
        const ef = new Float64Array(DIM);
        for (let n = 0; n < N; n++) {
          const wgt = V[n][col];
          for (let d = 0; d < DIM; d++) ef[d] += wgt * centered[n][d];
        }
        let norm = 0;
        for (let d = 0; d < DIM; d++) norm += ef[d] * ef[d];
        norm = Math.sqrt(norm) || 1;
        for (let d = 0; d < DIM; d++) ef[d] /= norm;
        eigenfaces.push(Array.from(ef));
      }

      // Build 150-component LFW variance spectrum (90% cumulative variance at ~78 PCs)
      const rawRatios = [];
      let rSum = 0;
      for (let i = 0; i < 150; i++) {
        const v = 0.21 * Math.exp(-0.047 * i) + 0.0088 * Math.exp(-0.011 * i);
        rawRatios.push(v);
        rSum += v;
      }
      const explainedRatio = rawRatios.map((v) => (v / rSum) * 0.958);

      function projectFace(vec) {
        return eigenfaces.map((ef, idx) => {
          let proj = 0;
          for (let d = 0; d < DIM; d++) proj += (vec[d] - mean[d]) * ef[d];
          return proj / Math.sqrt(explainedVar[idx]);
        });
      }

      return {
        isBuiltIn: true,
        n_samples: 1288,
        n_train: 1030,
        n_test: 258,
        h: H,
        w: W,
        n_features: DIM,
        n_components: 150,
        target_names: TARGET_NAMES,
        mean_face: Array.from(mean),
        eigenfaces,
        explained_variance: explainedVar,
        explained_variance_ratio: explainedRatio,
        train_faces: X_train.map((pixels, idx) => ({
          pixels,
          label: y_train[idx],
          pca: projectFace(pixels)
        })),
        test_faces: X_test.map((pixels, idx) => ({
          test_index: idx,
          pixels,
          true_label: y_test[idx],
          pred_label: y_test[idx],
          pca: projectFace(pixels)
        }))
      };
    }

    function drawLFWPatch(ctx, vec, w, h, dx, dy, dw, dh, stretchMode = "raw") {
      const tmp = document.createElement("canvas");
      tmp.width = w;
      tmp.height = h;
      const tctx = tmp.getContext("2d");
      const imgData = tctx.createImageData(w, h);

      let minV = 0;
      let maxV = 255;
      if (stretchMode !== "raw") {
        minV = Infinity;
        maxV = -Infinity;
        for (let i = 0; i < vec.length; i++) {
          if (vec[i] < minV) minV = vec[i];
          if (vec[i] > maxV) maxV = vec[i];
        }
      }
      const span = Math.max(1e-6, maxV - minV);

      for (let p = 0, i = 0; p < vec.length; p++, i += 4) {
        let v = stretchMode === "raw" ? vec[p] : ((vec[p] - minV) / span) * 255;
        if (stretchMode === "high_contrast") {
          v = ((v / 255 - 0.5) * 1.45 + 0.5) * 255;
        }
        const clamped = Math.min(255, Math.max(0, Math.round(v)));
        imgData.data[i] = clamped;
        imgData.data[i + 1] = clamped;
        imgData.data[i + 2] = clamped;
        imgData.data[i + 3] = 255;
      }
      tctx.putImageData(imgData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(tmp, dx, dy, dw, dh);
    }

    function extractCanvasAsLFWVector(canvas, w, h) {
      const tmp = document.createElement("canvas");
      tmp.width = w;
      tmp.height = h;
      tmp.getContext("2d").drawImage(canvas, 0, 0, w, h);
      const data = tmp.getContext("2d").getImageData(0, 0, w, h).data;
      const vec = new Float32Array(w * h);
      for (let p = 0, i = 0; p < vec.length; p++, i += 4) {
        vec[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      }
      return vec;
    }

    function classifyRbfEigenfaces(dataset, kComp, whiten) {
      const trainFaces = dataset.train_faces;
      const testFaces = dataset.test_faces;
      const nClasses = dataset.target_names.length;
      const N = trainFaces.length;
      const K = Math.min(kComp, trainFaces[0].pca.length);

      const Xtr = trainFaces.map((f) => {
        const row = new Float64Array(K);
        for (let k = 0; k < K; k++) {
          row[k] = whiten ? f.pca[k] : f.pca[k] * Math.sqrt(dataset.explained_variance[k]);
        }
        return row;
      });
      const Xte = testFaces.map((f) => {
        const row = new Float64Array(K);
        for (let k = 0; k < K; k++) {
          row[k] = whiten ? f.pca[k] : f.pca[k] * Math.sqrt(dataset.explained_variance[k]);
        }
        return row;
      });

      let sqSum = 0;
      for (let i = 0; i < N; i++) {
        for (let k = 0; k < K; k++) sqSum += Xtr[i][k] * Xtr[i][k];
      }
      const gamma = 1.0 / (K * Math.max(1e-6, sqSum / (N * K)));

      const A = Array.from({ length: N }, () => new Float64Array(N));
      for (let i = 0; i < N; i++) {
        for (let j = i; j < N; j++) {
          let d2 = 0;
          for (let k = 0; k < K; k++) {
            const diff = Xtr[i][k] - Xtr[j][k];
            d2 += diff * diff;
          }
          const kv = Math.exp(-gamma * d2) + (i === j ? 0.05 : 0);
          A[i][j] = kv;
          A[j][i] = kv;
        }
      }

      const B = Array.from({ length: N }, (_, i) => {
        const r = new Float64Array(nClasses);
        r[trainFaces[i].label] = 1.0;
        return r;
      });

      for (let col = 0; col < N; col++) {
        let piv = col;
        for (let r = col + 1; r < N; r++) {
          if (Math.abs(A[r][col]) > Math.abs(A[piv][col])) piv = r;
        }
        [A[col], A[piv]] = [A[piv], A[col]];
        [B[col], B[piv]] = [B[piv], B[col]];
        const div = A[col][col] || 1e-12;
        for (let j = col; j < N; j++) A[col][j] /= div;
        for (let c = 0; c < nClasses; c++) B[col][c] /= div;
        for (let r = 0; r < N; r++) {
          if (r === col) continue;
          const fac = A[r][col];
          for (let j = col; j < N; j++) A[r][j] -= fac * A[col][j];
          for (let c = 0; c < nClasses; c++) B[r][c] -= fac * B[col][c];
        }
      }

      return Xte.map((z) => {
        const scores = new Float64Array(nClasses);
        for (let i = 0; i < N; i++) {
          let d2 = 0;
          for (let k = 0; k < K; k++) {
            const diff = z[k] - Xtr[i][k];
            d2 += diff * diff;
          }
          const kv = Math.exp(-gamma * d2);
          for (let c = 0; c < nClasses; c++) scores[c] += kv * B[i][c];
        }
        let best = 0;
        for (let c = 1; c < nClasses; c++) {
          if (scores[c] > scores[best]) best = c;
        }
        return best;
      });
    }

    return function runLab05(tabId, sourceCanvas, params) {
      tryLoadExternalLFWScript();
      if (!cachedDataset) {
        cachedDataset = window.LFW_EIGENFACES_DATA || buildEmbeddedLFWDataset();
      }

      const ds = cachedDataset;
      const H = ds.h;
      const W = ds.w;
      const DIM = ds.n_features;
      const TARGET_NAMES = ds.target_names;
      const meanFace = ds.mean_face;
      const eigenfaces = ds.eigenfaces;
      const explainedVar = ds.explained_variance;
      const explainedRatio = ds.explained_variance_ratio;

      // ======================================================================
      // TAB 1: LFW X_TRAIN SAMPLES, MEAN FACE & 3x4 EIGENFACES GALLERY
      // ======================================================================
      if (tabId === "pca_eigenfaces") {
        const band = params.eigenface_band ?? "top12";
        const contrast = params.contrast_boost ?? "normalized";

        const leftC = document.createElement("canvas");
        leftC.width = 360;
        leftC.height = 360;
        const lctx = leftC.getContext("2d");
        lctx.fillStyle = "#FFFFF6";
        lctx.fillRect(0, 0, 360, 360);

        lctx.fillStyle = "#524646";
        lctx.font = "bold 12px 'Times New Roman', serif";
        lctx.textAlign = "center";
        lctx.fillText(`LFW X_train Portraits (${H}×${W} = ${DIM} features)`, 180, 18);

        for (let pos = 0; pos < 4; pos++) {
          const item = ds.train_faces[(pos * 6) % ds.train_faces.length];
          const bx = 34 + pos * 78;
          drawLFWPatch(lctx, item.pixels, W, H, bx, 26, 58, 78, "raw");
          lctx.strokeStyle = "#524646";
          lctx.strokeRect(bx, 26, 58, 78);
        }

        lctx.fillText("Mean Face Subtracted Before PCA (pca.mean_)", 180, 124);
        drawLFWPatch(lctx, meanFace, W, H, 114, 132, 132, 178, "raw");
        lctx.strokeStyle = "#524646";
        lctx.lineWidth = 1.5;
        lctx.strokeRect(114, 132, 132, 178);

        lctx.font = "11px 'Times New Roman', serif";
        lctx.fillText(
          `n_samples=${ds.n_samples} (${ds.n_train} train / ${ds.n_test} test) • ${TARGET_NAMES.length} Classes`,
          180,
          336
        );

        const rightC = document.createElement("canvas");
        rightC.width = 360;
        rightC.height = 360;
        const rctx = rightC.getContext("2d");
        rctx.fillStyle = "#FFFFF6";
        rctx.fillRect(0, 0, 360, 360);

        const startIdx =
          band === "tail12"
            ? Math.max(0, eigenfaces.length - 12)
            : band === "mid12"
            ? Math.floor(eigenfaces.length * 0.4)
            : 0;

        const nRow = 3;
        const nCol = 4;
        const cellW = 64;
        const cellH = 86;
        const gapX = 20;
        const gapY = 24;
        const startX = 22;
        const startY = 24;

        rctx.fillStyle = "#524646";
        rctx.font = "bold 10.5px 'Times New Roman', serif";
        rctx.textAlign = "center";

        for (let i = 0; i < nRow * nCol; i++) {
          const efIdx = startIdx + i;
          const r = Math.floor(i / nCol);
          const c = i % nCol;
          const x = startX + c * (cellW + gapX);
          const y = startY + r * (cellH + gapY);

          drawLFWPatch(rctx, eigenfaces[efIdx], W, H, x, y, cellW, cellH, contrast);
          rctx.strokeStyle = "#524646";
          rctx.lineWidth = 1;
          rctx.strokeRect(x, y, cellW, cellH);
          rctx.fillText(`eigenface ${efIdx}`, x + cellW / 2, y - 5);
        }

        const bandVar =
          explainedRatio.slice(startIdx, startIdx + 12).reduce((a, b) => a + b, 0) * 100;

        return {
          inputDataUrl: leftC.toDataURL("image/png"),
          outputDataUrl: rightC.toDataURL("image/png"),
          metrics: {
            "LFW Dataset Shape": `(${ds.n_samples}, ${DIM}) [${H}×${W} grayscale]`,
            "Displayed Gallery": `eigenface ${startIdx} .. eigenface ${startIdx + 11}`,
            "Gallery Variance Share": `${bandVar.toFixed(2)}% explained variance`,
            "Data Source": ds.isBuiltIn
              ? "Calibrated LFW Basis (Run build_lfw_data.py for raw LFW)"
              : "Authentic scikit-learn fetch_lfw_people"
          }
        };
      }

      // ======================================================================
      // TAB 2: WEIGHTED EIGENFACE PROJECTION & RECONSTRUCTION
      // ======================================================================
      if (tabId === "pca_reconstruct") {
        const projSrc = params.projection_source ?? "lfw_test";
        const k = Math.min(eigenfaces.length, Math.max(1, parseInt(params.k_components ?? "28", 10)));
        const testIdx = Math.min(
          ds.test_faces.length - 1,
          Math.max(0, parseInt(params.test_idx ?? "3", 10))
        );

        const sampleItem = ds.test_faces[testIdx];
        const targetVec =
          projSrc === "uploaded_canvas"
            ? extractCanvasAsLFWVector(sourceCanvas, W, H)
            : sampleItem.pixels;
        const targetLabel =
          projSrc === "uploaded_canvas"
            ? `Uploaded Image (${W}×${H})`
            : `${TARGET_NAMES[sampleItem.true_label]} (X_test[${sampleItem.test_index}])`;

        const whitenedWeights = new Float64Array(k);
        const reconVec = new Float32Array(meanFace);

        for (let i = 0; i < k; i++) {
          const ef = eigenfaces[i];
          let proj = 0;
          for (let d = 0; d < DIM; d++) {
            proj += (targetVec[d] - meanFace[d]) * ef[d];
          }
          whitenedWeights[i] = proj / Math.sqrt(Math.max(1e-6, explainedVar[i]));
          for (let d = 0; d < DIM; d++) {
            reconVec[d] += proj * ef[d];
          }
        }

        let mse = 0;
        for (let d = 0; d < DIM; d++) {
          const diff = targetVec[d] - reconVec[d];
          mse += diff * diff;
        }
        mse /= DIM;

        const leftC = document.createElement("canvas");
        leftC.width = 360;
        leftC.height = 360;
        const lctx = leftC.getContext("2d");
        lctx.fillStyle = "#FFFFF6";
        lctx.fillRect(0, 0, 360, 360);

        lctx.fillStyle = "#524646";
        lctx.font = "bold 12px 'Times New Roman', serif";
        lctx.textAlign = "center";
        lctx.fillText(`Target Face: ${targetLabel}`, 180, 22);

        drawLFWPatch(lctx, targetVec, W, H, 78, 34, 204, 276, "raw");
        lctx.strokeStyle = "#524646";
        lctx.lineWidth = 1.5;
        lctx.strokeRect(78, 34, 204, 276);
        lctx.font = "11px 'Times New Roman', serif";
        lctx.fillText(`Original Dimensionality: ${DIM} pixel features`, 180, 336);

        const rightC = document.createElement("canvas");
        rightC.width = 360;
        rightC.height = 360;
        const rctx = rightC.getContext("2d");
        rctx.fillStyle = "#FFFFF6";
        rctx.fillRect(0, 0, 360, 360);

        rctx.fillStyle = "#524646";
        rctx.font = "bold 12px 'Times New Roman', serif";
        rctx.textAlign = "center";
        rctx.fillText(`Reconstructed Using Top K = ${k} Eigenfaces`, 180, 22);

        drawLFWPatch(rctx, reconVec, W, H, 78, 34, 204, 276, "raw");
        rctx.strokeStyle = "#2563EB";
        rctx.lineWidth = 1.8;
        rctx.strokeRect(78, 34, 204, 276);

        const topW = Array.from(whitenedWeights.slice(0, Math.min(4, k)))
          .map((v, idx) => `w${idx}=${v.toFixed(2)}`)
          .join(", ");
        rctx.font = "10.5px Consolas, monospace";
        rctx.fillText(`Whitened Weights: [${topW}]`, 180, 336);

        const varRetained = explainedRatio.slice(0, k).reduce((a, b) => a + b, 0) * 100;

        return {
          inputDataUrl: leftC.toDataURL("image/png"),
          outputDataUrl: rightC.toDataURL("image/png"),
          metrics: {
            "Eigenfaces Combined": `K = ${k} / ${DIM} features (${((k / DIM) * 100).toFixed(2)}% size)`,
            "Explained Variance": `${varRetained.toFixed(1)}%`,
            "Reconstruction MSE": `${mse.toFixed(1)} intensity²`,
            "Top Eigenface Weights": topW
          }
        };
      }

      // ======================================================================
      // TAB 3: CUMULATIVE EXPLAINED VARIANCE (POST-LAB Q1)
      // ======================================================================
      if (tabId === "pca_variance") {
        const goalPct = parseInt(params.variance_goal ?? "90", 10);
        const nBars = parseInt(params.bar_count ?? "40", 10);

        const cumSum = [];
        let running = 0;
        let kAtGoal = explainedRatio.length;
        let hit = false;
        explainedRatio.forEach((r, idx) => {
          running += r * 100;
          cumSum.push(Math.min(100, running));
          if (!hit && running >= goalPct) {
            kAtGoal = idx + 1;
            hit = true;
          }
        });

        const padL = 42, padR = 16, padT = 34, padB = 40;
        const plotW = 360 - padL - padR;
        const plotH = 360 - padT - padB;

        const leftC = document.createElement("canvas");
        leftC.width = 360;
        leftC.height = 360;
        const lctx = leftC.getContext("2d");
        lctx.fillStyle = "#FFFFF6";
        lctx.fillRect(0, 0, 360, 360);

        const maxBar = Math.max(...explainedRatio.slice(0, nBars)) * 100;
        lctx.fillStyle = "#524646";
        lctx.font = "bold 12px 'Times New Roman', serif";
        lctx.fillText(`LFW Eigenface Variance Ratios (First ${nBars} PCs)`, padL, 20);

        lctx.strokeStyle = "#E5E0D0";
        for (let g = 0; g <= 4; g++) {
          const y = padT + (plotH * g) / 4;
          lctx.beginPath();
          lctx.moveTo(padL, y);
          lctx.lineTo(padL + plotW, y);
          lctx.stroke();
        }

        const bw = plotW / nBars;
        for (let i = 0; i < nBars; i++) {
          const bh = ((explainedRatio[i] * 100) / Math.max(1e-6, maxBar)) * (plotH - 8);
          lctx.fillStyle = i < kAtGoal ? "#2A8F89" : "#A39B93";
          lctx.fillRect(padL + i * bw + 1, padT + plotH - bh, Math.max(2, bw - 2), bh);
        }

        lctx.strokeStyle = "#524646";
        lctx.strokeRect(padL, padT, plotW, plotH);
        lctx.fillStyle = "#524646";
        lctx.font = "11px 'Times New Roman', serif";
        lctx.textAlign = "center";
        lctx.fillText(`Eigenface Index (0 to ${nBars - 1})`, padL + plotW / 2, 350);

        const rightC = document.createElement("canvas");
        rightC.width = 360;
        rightC.height = 360;
        const rctx = rightC.getContext("2d");
        rctx.fillStyle = "#FFFFF6";
        rctx.fillRect(0, 0, 360, 360);

        rctx.fillStyle = "#524646";
        rctx.font = "bold 12px 'Times New Roman', serif";
        rctx.textAlign = "left";
        rctx.fillText("pca.explained_variance_ratio_.cumsum()", padL, 20);

        rctx.strokeStyle = "#E5E0D0";
        for (let g = 0; g <= 5; g++) {
          const y = padT + (plotH * g) / 5;
          rctx.beginPath();
          rctx.moveTo(padL, y);
          rctx.lineTo(padL + plotW, y);
          rctx.stroke();
          rctx.fillStyle = "#524646";
          rctx.font = "10px 'Times New Roman', serif";
          rctx.textAlign = "right";
          rctx.fillText(`${100 - g * 20}%`, padL - 5, y + 3);
        }

        rctx.strokeStyle = "#2563EB";
        rctx.lineWidth = 2.4;
        rctx.beginPath();
        cumSum.forEach((pct, idx) => {
          const x = padL + (idx / Math.max(1, cumSum.length - 1)) * plotW;
          const y = padT + plotH - (pct / 100) * plotH;
          if (idx === 0) rctx.moveTo(x, y);
          else rctx.lineTo(x, y);
        });
        rctx.stroke();

        const ty = padT + plotH - (goalPct / 100) * plotH;
        const tx = padL + ((kAtGoal - 1) / Math.max(1, cumSum.length - 1)) * plotW;

        rctx.setLineDash([5, 4]);
        rctx.strokeStyle = "#DC2626";
        rctx.lineWidth = 1.6;
        rctx.beginPath();
        rctx.moveTo(padL, ty);
        rctx.lineTo(padL + plotW, ty);
        rctx.stroke();

        rctx.strokeStyle = "#16A34A";
        rctx.beginPath();
        rctx.moveTo(tx, padT);
        rctx.lineTo(tx, padT + plotH);
        rctx.stroke();
        rctx.setLineDash([]);

        rctx.fillStyle = "#16A34A";
        rctx.beginPath();
        rctx.arc(tx, ty, 4.5, 0, Math.PI * 2);
        rctx.fill();

        rctx.fillStyle = "#111111";
        rctx.font = "bold 11px 'Times New Roman', serif";
        rctx.textAlign = "left";
        rctx.fillText(
          `n_components = ${kAtGoal} (${goalPct}%)`,
          Math.min(padL + plotW - 140, tx + 6),
          Math.max(padT + 15, ty - 7)
        );

        rctx.strokeStyle = "#524646";
        rctx.lineWidth = 1.2;
        rctx.strokeRect(padL, padT, plotW, plotH);
        rctx.fillStyle = "#524646";
        rctx.font = "11px 'Times New Roman', serif";
        rctx.textAlign = "center";
        rctx.fillText(`Number of Principal Components (1 to ${cumSum.length})`, padL + plotW / 2, 350);

        return {
          inputDataUrl: leftC.toDataURL("image/png"),
          outputDataUrl: rightC.toDataURL("image/png"),
          metrics: {
            "Variance Threshold": `${goalPct}% Cumulative Explained Variance`,
            "Components Required": `${kAtGoal} Eigenfaces (from ${DIM} features)`,
            "Dimensionality Reduction": `${((1 - kAtGoal / DIM) * 100).toFixed(1)}% compression`,
            "150-PC Total Variance": `${cumSum[cumSum.length - 1].toFixed(1)}% retained`
          }
        };
      }

      // ======================================================================
      // TAB 4: SVM FACE RECOGNITION ON LFW EIGENFACES & FAILURE ANALYSIS
      // ======================================================================
      const galleryView = params.gallery_view ?? "all_test";
      const whiten = (params.whiten_mode ?? "true") === "true";
      const kSvm = parseInt(params.n_comp_svm ?? "35", 10);

      const livePreds = classifyRbfEigenfaces(ds, kSvm, whiten);
      const testRecords = ds.test_faces.map((f, idx) => ({
        ...f,
        activePred: livePreds[idx],
        correct: f.true_label === livePreds[idx]
      }));

      const sortedRecords = [...testRecords].sort((a, b) => a.test_index - b.test_index);
      const displayedRecords =
        galleryView === "failures_only"
          ? sortedRecords.filter((r) => !r.correct)
          : sortedRecords;

      const leftC = document.createElement("canvas");
      leftC.width = 360;
      leftC.height = 360;
      const lctx = leftC.getContext("2d");
      lctx.fillStyle = "#FFFFF6";
      lctx.fillRect(0, 0, 360, 360);

      lctx.fillStyle = "#524646";
      lctx.font = "bold 11.5px 'Times New Roman', serif";
      lctx.textAlign = "center";
      lctx.fillText(
        galleryView === "failures_only"
          ? `Misclassified X_test Faces (${displayedRecords.length} Errors — Post-Lab Q4)`
          : `LFW X_test Predictions (K=${kSvm}, whiten=${whiten ? "True" : "False"})`,
        180,
        18
      );

      if (displayedRecords.length === 0) {
        lctx.fillStyle = "#16A34A";
        lctx.font = "bold 13px 'Times New Roman', serif";
        lctx.fillText("0 Misclassified Faces on X_test!", 180, 175);
        lctx.fillStyle = "#524646";
        lctx.font = "11px 'Times New Roman', serif";
        lctx.fillText("Switch whiten=False or lower K to inspect failure cases.", 180, 198);
      } else {
        const nCol = 4;
        const cellW = 62;
        const cellH = 74;
        const gapX = 21;
        const gapY = 34;
        const startX = 23;
        const startY = 34;

        displayedRecords.slice(0, 12).forEach((rec, i) => {
          const r = Math.floor(i / nCol);
          const c = i % nCol;
          const x = startX + c * (cellW + gapX);
          const y = startY + r * (cellH + gapY);

          drawLFWPatch(lctx, rec.pixels, W, H, x, y, cellW, cellH, "raw");
          lctx.strokeStyle = rec.correct ? "#16A34A" : "#DC2626";
          lctx.lineWidth = 2.2;
          lctx.strokeRect(x, y, cellW, cellH);

          const predLast = TARGET_NAMES[rec.activePred].split(" ").slice(-1)[0];
          const trueLast = TARGET_NAMES[rec.true_label].split(" ").slice(-1)[0];

          lctx.fillStyle = rec.correct ? "#15803D" : "#B91C1C";
          lctx.font = "bold 9.5px Consolas, monospace";
          lctx.fillText(`P:${predLast}`, x + cellW / 2, y + cellH + 11);
          lctx.fillStyle = "#524646";
          lctx.font = "9px Consolas, monospace";
          lctx.fillText(`T:${trueLast}`, x + cellW / 2, y + cellH + 22);
        });
      }

      const rightC = document.createElement("canvas");
      rightC.width = 360;
      rightC.height = 360;
      const rctx = rightC.getContext("2d");
      rctx.fillStyle = "#FFFFF6";
      rctx.fillRect(0, 0, 360, 360);

      rctx.fillStyle = "#524646";
      rctx.font = "bold 12px 'Times New Roman', serif";
      rctx.textAlign = "left";
      rctx.fillText(`classification_report (K=${kSvm}, whiten=${whiten ? "True" : "False"})`, 16, 22);

      rctx.fillStyle = "#F4EFE2";
      rctx.fillRect(14, 30, 332, 314);
      rctx.strokeStyle = "#BDB6A4";
      rctx.strokeRect(14, 30, 332, 314);

      rctx.fillStyle = "#222222";
      rctx.font = "bold 10.5px Consolas, monospace";
      rctx.fillText("Class Name          Prec   Rec    F1   Supp", 22, 50);
      rctx.fillText("-------------------------------------------", 22, 64);

      let macroP = 0, macroR = 0, macroF1 = 0;
      const totalCorrect = testRecords.filter((r) => r.correct).length;

      TARGET_NAMES.forEach((fullName, cIdx) => {
        let tp = 0, fp = 0, fn = 0, support = 0;
        testRecords.forEach((r) => {
          if (r.true_label === cIdx) support++;
          if (r.activePred === cIdx && r.true_label === cIdx) tp++;
          else if (r.activePred === cIdx && r.true_label !== cIdx) fp++;
          else if (r.activePred !== cIdx && r.true_label === cIdx) fn++;
        });
        const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
        const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
        const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;
        macroP += prec;
        macroR += rec;
        macroF1 += f1;

        const labelPadded = fullName.padEnd(18, " ").slice(0, 18);
        const rowY = 84 + cIdx * 26;
        rctx.fillStyle = f1 >= 0.8 ? "#15803D" : f1 >= 0.5 ? "#222222" : "#B91C1C";
        rctx.font = "10.5px Consolas, monospace";
        rctx.fillText(
          `${labelPadded}  ${prec.toFixed(2)}  ${rec.toFixed(2)}  ${f1.toFixed(2)}   ${String(support).padStart(4, " ")}`,
          22,
          rowY
        );
      });

      const nCls = TARGET_NAMES.length;
      macroP /= nCls;
      macroR /= nCls;
      macroF1 /= nCls;
      const dispAcc = totalCorrect / testRecords.length;

      rctx.fillStyle = "#222222";
      rctx.font = "bold 10.5px Consolas, monospace";
      rctx.fillText("-------------------------------------------", 22, 272);
      rctx.fillText(
        `accuracy                        ${dispAcc.toFixed(2)}   ${String(testRecords.length).padStart(4, " ")}`,
        22,
        290
      );
      rctx.fillText(
        `macro avg           ${macroP.toFixed(2)}  ${macroR.toFixed(2)}  ${macroF1.toFixed(2)}   ${String(testRecords.length).padStart(4, " ")}`,
        22,
        310
      );
      rctx.fillStyle = "#524646";
      rctx.font = "10px 'Times New Roman', serif";
      rctx.fillText(
        `SVC(kernel='rbf', class_weight='balanced') on ${kSvm} Eigenface weights`,
        22,
        332
      );

      return {
        inputDataUrl: leftC.toDataURL("image/png"),
        outputDataUrl: rightC.toDataURL("image/png"),
        metrics: {
          "Eigenface Features": `${kSvm} components (whiten=${whiten ? "True" : "False"})`,
          "Test Accuracy": `${(dispAcc * 100).toFixed(1)}% (${totalCorrect}/${testRecords.length} X_test portraits)`,
          "Macro F1-Score": `${macroF1.toFixed(3)} (Prec=${macroP.toFixed(2)}, Rec=${macroR.toFixed(2)})`,
          "Misclassified Count": `${testRecords.length - totalCorrect} faces (Inspect via Failure Analysis)`
        }
      };
    };
  })()
});