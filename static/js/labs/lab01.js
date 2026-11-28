CVPortfolio.registerLab({
  id: 1,
  code: "01",
  short_label: "LAB ACTIVITY 1",
  course_info: "CSST106 • Perception and Computer Vision • Week 1–2",
  title: "LAB ACTIVITY 01: IMAGE MANIPULATION",
  stagger: "up",
  objective:
    "Familiarize with the concept of computer vision, understand how digital images are represented as 2D/3D NumPy pixel arrays (Height, Width, BGR Channels), inspect and modify pixel intensities, and perform basic geometric operations (cropping ROI, resizing, and 90° rotation) using OpenCV.",
  concepts_summary:
    "Digital color images are stored in OpenCV as 3D NumPy arrays with shape (Height, Width, 3) in Blue-Green-Red (BGR) channel order, whereas grayscale images are 2D arrays of shape (Height, Width) with intensity values ranging from 0 (black) to 255 (white).",
  conclusion:
    "Through this laboratory exercise, digital images were examined as structured multi-dimensional pixel matrices. Converting from 3-channel BGR to single-channel grayscale reduces dimensionality while preserving luminance structure, and array slicing/transformations enable direct ROI cropping, spatial resizing, and 90° matrix rotation.",
  tabs: [
    {
      id: "part1_grayscale",
      label: "1A. Grayscale & Shape",
      left_label: "ORIGINAL IMAGE (BGR)",
      right_label: "GRAYSCALE (1-CHANNEL)",
      description:
        "Part 1 (Load & Explore): Loads a color image, inspects its (Height, Width, Channels) shape and BGR ordering, and converts it to single-channel grayscale using ITU-R BT.601 luminance weights (0.114·B + 0.587·G + 0.299·R).",
      controls: []
    },
    {
      id: "part1_pixel",
      label: "1B. Pixel Properties",
      left_label: "INSPECTED COORDINATE (X, Y)",
      right_label: "MODIFIED PIXEL OUTPUT",
      enablePixelPicker: true,
      interactionHint: "Tip: Click directly on the left image to pick (X, Y) coordinates, or drag the sliders below.",
      description:
        "Part 1 (Explore Image Properties): Examines exact BGR pixel intensities at coordinate (X, Y) and mutates the pixel color to a new BGR value. Click anywhere on the left image or adjust X/Y sliders to inspect.",
      controls: [
        { name: "pixel_x", label: "X Coordinate (Column)", type: "range", min: 0, max: 359, step: 1, default: 120 },
        { name: "pixel_y", label: "Y Coordinate (Row)", type: "range", min: 0, max: 359, step: 1, default: 120 },
        { name: "new_b", label: "New Blue Channel (B)", type: "range", min: 0, max: 255, step: 1, default: 58 },
        { name: "new_g", label: "New Green Channel (G)", type: "range", min: 0, max: 255, step: 1, default: 55 },
        { name: "new_r", label: "New Red Channel (R)", type: "range", min: 0, max: 255, step: 1, default: 230 },
        {
          name: "patch_size",
          label: "Marker Visibility Radius",
          type: "select",
          default: "11",
          options: [
            { value: "1", label: "1×1 px (Exact Single Pixel)" },
            { value: "7", label: "7×7 px (Small Patch)" },
            { value: "11", label: "11×11 px (Visible Marker)" },
            { value: "21", label: "21×21 px (Large Patch)" }
          ]
        }
      ]
    },
    {
      id: "part2_crop",
      label: "2A. Crop ROI",
      left_label: "ROI SELECTION BOX",
      right_label: "CROPPED ROI MATRIX",
      description:
        "Part 2 (Basic Image Operations — Cropping): Extracts a Region of Interest (ROI) sub-matrix using NumPy array slicing: roi = img[y1:y2, x1:x2].",
      controls: [
        { name: "roi_x", label: "ROI Start X (%)", type: "range", min: 0, max: 80, step: 1, default: 15 },
        { name: "roi_y", label: "ROI Start Y (%)", type: "range", min: 0, max: 80, step: 1, default: 15 },
        { name: "roi_w", label: "ROI Width (%)", type: "range", min: 15, max: 100, step: 1, default: 55 },
        { name: "roi_h", label: "ROI Height (%)", type: "range", min: 15, max: 100, step: 1, default: 55 }
      ]
    },
    {
      id: "part2_resize",
      label: "2B. Resize",
      left_label: "ORIGINAL RESOLUTION",
      right_label: "RESIZED OUTPUT",
      description:
        "Part 2 (Basic Image Operations — Resizing): Scales image spatial dimensions to a smaller or larger resolution using cv2.resize() interpolation.",
      controls: [
        {
          name: "scale_factor",
          label: "Scale Multiplier",
          type: "select",
          default: "0.5",
          options: [
            { value: "0.25", label: "0.25× (25% — Downsample)" },
            { value: "0.5", label: "0.50× (50% — Half Size)" },
            { value: "0.75", label: "0.75× (75% — Reduced)" },
            { value: "1.5", label: "1.50× (150% — Upsample)" },
            { value: "2.0", label: "2.00× (200% — Double Size)" }
          ]
        },
        {
          name: "interpolation",
          label: "Interpolation Method",
          type: "select",
          default: "bilinear",
          options: [
            { value: "bilinear", label: "cv2.INTER_LINEAR (Bilinear)" },
            { value: "nearest", label: "cv2.INTER_NEAREST (Nearest Neighbor)" }
          ]
        }
      ]
    },
    {
      id: "part2_rotate",
      label: "2C. Rotate 90°",
      left_label: "ORIGINAL ORIENTATION",
      right_label: "ROTATED MATRIX",
      description:
        "Part 2 (Basic Image Operations — Rotation): Reorients the image array by 90° increments using cv2.rotate(), transposing height and width dimensions.",
      controls: [
        {
          name: "rotation_angle",
          label: "Rotation Angle",
          type: "select",
          default: "90",
          options: [
            { value: "90", label: "90° Clockwise (cv2.ROTATE_90_CLOCKWISE)" },
            { value: "180", label: "180° (cv2.ROTATE_180)" },
            { value: "270", label: "90° Counter-Clockwise (cv2.ROTATE_90_COUNTERCLOCKWISE)" }
          ]
        }
      ]
    }
  ],
  python_source: `# ============================================================================
# CSST106: Perception and Computer Vision
# Laboratory Exercise No. 1 — Introduction to Computer Vision & Image Manipulation
# ============================================================================
import cv2
import numpy as np

# PART 1A: Load and Explore an Image (Shape, BGR Ordering, Grayscale)
img = cv2.imread("sample_image.jpg")
height, width, channels = img.shape
print(f"Image Shape: {img.shape} -> Height={height}, Width={width}, Channels={channels}")

gray_img = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
print(f"Grayscale Shape: {gray_img.shape}, Dtype: {gray_img.dtype}")

# PART 1B: Explore & Modify Image Pixel Properties at Coordinate (x, y)
x, y = 120, 120
original_bgr = img[y, x].copy()
modified_img = img.copy()
modified_img[y, x] = [58, 55, 230]

# PART 2A: Crop a Region of Interest (ROI)
y1, y2 = int(height * 0.15), int(height * 0.70)
x1, x2 = int(width * 0.15), int(width * 0.70)
cropped_roi = img[y1:y2, x1:x2]

# PART 2B: Resize Image to Smaller or Larger Dimensions
scale = 0.50
new_dim = (int(width * scale), int(height * scale))
resized_img = cv2.resize(img, new_dim, interpolation=cv2.INTER_LINEAR)

# PART 2C: Rotate Image by 90 Degrees
rotated_90 = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)
`,
  run(tabId, sourceCanvas, params) {
    const h = sourceCanvas.height;
    const w = sourceCanvas.width;

    if (tabId === "part1_grayscale") {
      const outCanvas = CVUtils.cloneCanvas(sourceCanvas);
      const ctx = outCanvas.getContext("2d");
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      let sumGray = 0;
      for (let i = 0; i < data.length; i += 4) {
        const gray = Math.round(0.114 * data[i + 2] + 0.587 * data[i + 1] + 0.299 * data[i]);
        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;
        sumGray += gray;
      }
      ctx.putImageData(imgData, 0, 0);

      return {
        inputDataUrl: sourceCanvas.toDataURL("image/png"),
        outputDataUrl: outCanvas.toDataURL("image/png"),
        metrics: {
          "Original img.shape": `(${h}, ${w}, 3) [BGR]`,
          "Grayscale shape": `(${h}, ${w}) [1-Channel]`,
          "Total Pixels": `${(w * h).toLocaleString()} px`,
          "Mean Intensity": `${(sumGray / (w * h)).toFixed(2)} / 255`,
          "Data Type": "uint8 (0–255)"
        }
      };
    }

    if (tabId === "part1_pixel") {
      const px = Math.min(w - 1, Math.max(0, parseInt(params.pixel_x ?? 120, 10)));
      const py = Math.min(h - 1, Math.max(0, parseInt(params.pixel_y ?? 120, 10)));
      const newB = Math.min(255, Math.max(0, parseInt(params.new_b ?? 58, 10)));
      const newG = Math.min(255, Math.max(0, parseInt(params.new_g ?? 55, 10)));
      const newR = Math.min(255, Math.max(0, parseInt(params.new_r ?? 230, 10)));
      const patchSize = parseInt(params.patch_size ?? 11, 10);

      const pixelData = sourceCanvas.getContext("2d").getImageData(px, py, 1, 1).data;
      const [origR, origG, origB] = [pixelData[0], pixelData[1], pixelData[2]];
      const grayVal = Math.round(0.114 * origB + 0.587 * origG + 0.299 * origR);

      const annotatedInput = CVUtils.cloneCanvas(sourceCanvas);
      const inCtx = annotatedInput.getContext("2d");
      inCtx.strokeStyle = "#111111";
      inCtx.lineWidth = 2;
      inCtx.beginPath();
      inCtx.arc(px, py, 10, 0, Math.PI * 2);
      inCtx.stroke();

      inCtx.strokeStyle = "#FFFFFF";
      inCtx.lineWidth = 1.2;
      inCtx.beginPath();
      inCtx.moveTo(px - 15, py);
      inCtx.lineTo(px + 15, py);
      inCtx.moveTo(px, py - 15);
      inCtx.lineTo(px, py + 15);
      inCtx.stroke();

      const outCanvas = CVUtils.cloneCanvas(sourceCanvas);
      const outCtx = outCanvas.getContext("2d");
      const half = Math.floor(patchSize / 2);
      const startX = Math.max(0, px - half);
      const startY = Math.max(0, py - half);
      const endX = Math.min(w, px + half + 1);
      const endY = Math.min(h, py + half + 1);

      outCtx.fillStyle = `rgb(${newR}, ${newG}, ${newB})`;
      outCtx.fillRect(startX, startY, endX - startX, endY - startY);

      return {
        inputDataUrl: annotatedInput.toDataURL("image/png"),
        outputDataUrl: outCanvas.toDataURL("image/png"),
        metrics: {
          "Coordinate (X, Y)": `(${px}, ${py}) -> img[${py}, ${px}]`,
          "Original BGR": `[${origB}, ${origG}, ${origR}]`,
          "Grayscale Intensity": `${grayVal}`,
          "Modified BGR": `[${newB}, ${newG}, ${newR}]`,
          "Modified Region": `${endX - startX}×${endY - startY} px`
        }
      };
    }

    if (tabId === "part2_crop") {
      const rxPct = parseInt(params.roi_x ?? 15, 10) / 100;
      const ryPct = parseInt(params.roi_y ?? 15, 10) / 100;
      const rwPct = parseInt(params.roi_w ?? 55, 10) / 100;
      const rhPct = parseInt(params.roi_h ?? 55, 10) / 100;

      const x1 = Math.min(w - 10, Math.max(0, Math.round(w * rxPct)));
      const y1 = Math.min(h - 10, Math.max(0, Math.round(h * ryPct)));
      const x2 = Math.min(w, Math.max(x1 + 10, Math.round(x1 + w * rwPct)));
      const y2 = Math.min(h, Math.max(y1 + 10, Math.round(y1 + h * rhPct)));
      const roiW = x2 - x1;
      const roiH = y2 - y1;

      const overlayCanvas = CVUtils.cloneCanvas(sourceCanvas);
      const oCtx = overlayCanvas.getContext("2d");
      oCtx.fillStyle = "rgba(82, 70, 70, 0.25)";
      oCtx.fillRect(0, 0, w, h);
      oCtx.drawImage(sourceCanvas, x1, y1, roiW, roiH, x1, y1, roiW, roiH);
      oCtx.strokeStyle = "#E6373A";
      oCtx.lineWidth = 2.5;
      oCtx.setLineDash([6, 4]);
      oCtx.strokeRect(x1, y1, roiW, roiH);

      const croppedCanvas = document.createElement("canvas");
      croppedCanvas.width = roiW;
      croppedCanvas.height = roiH;
      croppedCanvas.getContext("2d").drawImage(sourceCanvas, x1, y1, roiW, roiH, 0, 0, roiW, roiH);

      return {
        inputDataUrl: overlayCanvas.toDataURL("image/png"),
        outputDataUrl: croppedCanvas.toDataURL("image/png"),
        metrics: {
          "Original Shape": `(${h}, ${w}, 3)`,
          "NumPy Slice": `img[${y1}:${y2}, ${x1}:${x2}]`,
          "Cropped ROI Shape": `(${roiH}, ${roiW}, 3)`,
          "Retained Area": `${(((roiW * roiH) / (w * h)) * 100).toFixed(1)}%`
        }
      };
    }

    if (tabId === "part2_resize") {
      const scale = parseFloat(params.scale_factor ?? "0.5");
      const interp = params.interpolation ?? "bilinear";
      const newW = Math.max(1, Math.round(w * scale));
      const newH = Math.max(1, Math.round(h * scale));

      const resizedCanvas = document.createElement("canvas");
      resizedCanvas.width = newW;
      resizedCanvas.height = newH;
      const rCtx = resizedCanvas.getContext("2d");
      rCtx.imageSmoothingEnabled = interp !== "nearest";
      rCtx.imageSmoothingQuality = "high";
      rCtx.drawImage(sourceCanvas, 0, 0, newW, newH);

      return {
        inputDataUrl: sourceCanvas.toDataURL("image/png"),
        outputDataUrl: resizedCanvas.toDataURL("image/png"),
        metrics: {
          "Original Shape": `(${h}, ${w}, 3)`,
          "Resized Shape": `(${newH}, ${newW}, 3)`,
          "Scale Factor": `${scale.toFixed(2)}×`,
          "Interpolation": interp === "nearest" ? "INTER_NEAREST" : "INTER_LINEAR"
        }
      };
    }

    // part2_rotate
    const angle = parseInt(params.rotation_angle ?? "90", 10);
    const swapDims = angle === 90 || angle === 270;
    const rotW = swapDims ? h : w;
    const rotH = swapDims ? w : h;

    const rotCanvas = document.createElement("canvas");
    rotCanvas.width = rotW;
    rotCanvas.height = rotH;
    const rotCtx = rotCanvas.getContext("2d");
    rotCtx.translate(rotW / 2, rotH / 2);
    rotCtx.rotate((angle * Math.PI) / 180);
    rotCtx.drawImage(sourceCanvas, -w / 2, -h / 2);

    const cvConstant =
      angle === 90
        ? "ROTATE_90_CLOCKWISE"
        : angle === 180
        ? "ROTATE_180"
        : "ROTATE_90_COUNTERCLOCKWISE";

    return {
      inputDataUrl: sourceCanvas.toDataURL("image/png"),
      outputDataUrl: rotCanvas.toDataURL("image/png"),
      metrics: {
        "Original Shape": `(${h}, ${w}, 3)`,
        "Rotated Shape": `(${rotH}, ${rotW}, 3)`,
        "Rotation Angle": `${angle}°`,
        "OpenCV Flag": `cv2.${cvConstant}`
      }
    };
  }
});