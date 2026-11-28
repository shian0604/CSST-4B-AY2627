/**
 * Shared Computer Vision Matrix & Canvas Utilities (window.CVUtils)
 */
window.CVUtils = (() => {
  function createCalibrationSampleCanvas(width = 360, height = 360) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#F6F2E7";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#D9D5BC";
    ctx.lineWidth = 1;
    for (let i = 0; i <= width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let j = 0; j <= height; j += 40) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(width, j);
      ctx.stroke();
    }

    const grad = ctx.createLinearGradient(35, 35, 165, 165);
    grad.addColorStop(0, "#1D4ED8");
    grad.addColorStop(1, "#37E6DE");
    ctx.fillStyle = grad;
    ctx.fillRect(35, 35, 130, 130);

    ctx.fillStyle = "#16A34A";
    ctx.beginPath();
    ctx.arc(265, 100, 62, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#E6373A";
    ctx.beginPath();
    ctx.moveTo(100, 200);
    ctx.lineTo(35, 325);
    ctx.lineTo(165, 325);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#F59E0B";
    ctx.fillRect(205, 205, 120, 52);
    ctx.fillStyle = "#524646";
    ctx.fillRect(205, 272, 120, 52);

    return canvas;
  }

  function cloneCanvas(sourceCanvas) {
    const copy = document.createElement("canvas");
    copy.width = sourceCanvas.width;
    copy.height = sourceCanvas.height;
    copy.getContext("2d").drawImage(sourceCanvas, 0, 0);
    return copy;
  }

  function extractGrayscaleMatrix(canvas) {
    const w = canvas.width;
    const h = canvas.height;
    const data = canvas.getContext("2d").getImageData(0, 0, w, h).data;
    const gray = new Float32Array(w * h);
    for (let i = 0, p = 0; i < data.length; i += 4, p++) {
      gray[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    }
    return gray;
  }

  function grayMatrixToDataUrl(matrix, w, h) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    const imgData = ctx.createImageData(w, h);
    const out = imgData.data;

    for (let p = 0, i = 0; p < matrix.length; p++, i += 4) {
      const v = Math.min(255, Math.max(0, Math.round(matrix[p])));
      out[i] = v;
      out[i + 1] = v;
      out[i + 2] = v;
      out[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
    return canvas.toDataURL("image/png");
  }

  function gaussianBlurGray(gray, w, h, ksize) {
    if (ksize <= 1) return new Float32Array(gray);

    const kernels = {
      3: [1, 2, 1],
      5: [1, 4, 6, 4, 1],
      7: [1, 6, 15, 20, 15, 6, 1]
    };
    const k = kernels[ksize] || [1, 2, 1];
    const half = Math.floor(k.length / 2);
    const kSum = k.reduce((a, b) => a + b, 0);

    const temp = new Float32Array(w * h);
    const blurred = new Float32Array(w * h);

    for (let y = 0; y < h; y++) {
      const rowOffset = y * w;
      for (let x = 0; x < w; x++) {
        let acc = 0;
        for (let i = -half; i <= half; i++) {
          const sx = Math.min(w - 1, Math.max(0, x + i));
          acc += gray[rowOffset + sx] * k[i + half];
        }
        temp[rowOffset + x] = acc / kSum;
      }
    }

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let acc = 0;
        for (let j = -half; j <= half; j++) {
          const sy = Math.min(h - 1, Math.max(0, y + j));
          acc += temp[sy * w + x] * k[j + half];
        }
        blurred[y * w + x] = acc / kSum;
      }
    }

    return blurred;
  }

  function computeSobelGradients(gray, w, h) {
    const gx = new Float32Array(w * h);
    const gy = new Float32Array(w * h);
    const mag = new Float32Array(w * h);
    let maxMag = 0;

    for (let y = 0; y < h; y++) {
      const ym1 = Math.max(0, y - 1);
      const yp1 = Math.min(h - 1, y + 1);
      for (let x = 0; x < w; x++) {
        const xm1 = Math.max(0, x - 1);
        const xp1 = Math.min(w - 1, x + 1);

        const p00 = gray[ym1 * w + xm1];
        const p01 = gray[ym1 * w + x];
        const p02 = gray[ym1 * w + xp1];
        const p10 = gray[y * w + xm1];
        const p12 = gray[y * w + xp1];
        const p20 = gray[yp1 * w + xm1];
        const p21 = gray[yp1 * w + x];
        const p22 = gray[yp1 * w + xp1];

        const dx = -p00 + p02 - 2 * p10 + 2 * p12 - p20 + p22;
        const dy = -p00 - 2 * p01 - p02 + p20 + 2 * p21 + p22;
        const m = Math.hypot(dx, dy);

        const idx = y * w + x;
        gx[idx] = dx;
        gy[idx] = dy;
        mag[idx] = m;
        if (m > maxMag) maxMag = m;
      }
    }

    return { gx, gy, mag, maxMag };
  }

  function computeCannyEdges(gray, w, h, lowThresh, highThresh) {
    const low = Math.min(lowThresh, highThresh);
    const high = Math.max(lowThresh, highThresh);
    const { gx, gy, mag } = computeSobelGradients(gray, w, h);

    const nms = new Float32Array(w * h);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        const m = mag[idx];
        if (m === 0) continue;

        let angle = (Math.atan2(gy[idx], gx[idx]) * 180) / Math.PI;
        if (angle < 0) angle += 180;

        let n1 = 0;
        let n2 = 0;

        if ((angle >= 0 && angle < 22.5) || (angle >= 157.5 && angle <= 180)) {
          n1 = mag[y * w + (x - 1)];
          n2 = mag[y * w + (x + 1)];
        } else if (angle >= 22.5 && angle < 67.5) {
          n1 = mag[(y - 1) * w + (x + 1)];
          n2 = mag[(y + 1) * w + (x - 1)];
        } else if (angle >= 67.5 && angle < 112.5) {
          n1 = mag[(y - 1) * w + x];
          n2 = mag[(y + 1) * w + x];
        } else {
          n1 = mag[(y - 1) * w + (x - 1)];
          n2 = mag[(y + 1) * w + (x + 1)];
        }

        if (m >= n1 && m >= n2) nms[idx] = m;
      }
    }

    const edges = new Uint8Array(w * h);
    const queue = [];
    for (let i = 0; i < nms.length; i++) {
      if (nms[i] >= high) {
        edges[i] = 255;
        queue.push(i);
      } else if (nms[i] >= low) {
        edges[i] = 128;
      }
    }

    let head = 0;
    while (head < queue.length) {
      const idx = queue[head++];
      const cx = idx % w;
      const cy = Math.floor(idx / w);

      for (let dy = -1; dy <= 1; dy++) {
        const ny = cy + dy;
        if (ny < 0 || ny >= h) continue;
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = cx + dx;
          if (nx < 0 || nx >= w) continue;
          const nIdx = ny * w + nx;
          if (edges[nIdx] === 128) {
            edges[nIdx] = 255;
            queue.push(nIdx);
          }
        }
      }
    }

    let edgePixelCount = 0;
    for (let i = 0; i < edges.length; i++) {
      if (edges[i] === 255) edgePixelCount++;
      else edges[i] = 0;
    }

    return { edges, edgePixelCount };
  }

  function applyContrastConditionCanvas(sourceCanvas, mode) {
    if (!mode || mode === "none") return cloneCanvas(sourceCanvas);

    const w = sourceCanvas.width;
    const h = sourceCanvas.height;
    const out = cloneCanvas(sourceCanvas);
    const ctx = out.getContext("2d");
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    const minTarget = mode === "underexposed" ? 5 : 85;
    const maxTarget = mode === "underexposed" ? 85 : 165;
    const scale = (maxTarget - minTarget) / 255;

    for (let i = 0; i < d.length; i += 4) {
      d[i] = Math.round(minTarget + d[i] * scale);
      d[i + 1] = Math.round(minTarget + d[i + 1] * scale);
      d[i + 2] = Math.round(minTarget + d[i + 2] * scale);
    }
    ctx.putImageData(imgData, 0, 0);
    return out;
  }

  function computeHistogramStats(grayArr) {
    const hist = new Uint32Array(256);
    let minVal = 255;
    let maxVal = 0;
    let sum = 0;

    for (let i = 0; i < grayArr.length; i++) {
      const v = Math.min(255, Math.max(0, Math.round(grayArr[i])));
      hist[v]++;
      if (v < minVal) minVal = v;
      if (v > maxVal) maxVal = v;
      sum += v;
    }

    const n = grayArr.length;
    const mean = sum / n;
    let varianceSum = 0;
    for (let i = 0; i < n; i++) {
      const diff = grayArr[i] - mean;
      varianceSum += diff * diff;
    }
    const stdDev = Math.sqrt(varianceSum / n);

    const cdf = new Uint32Array(256);
    let running = 0;
    for (let i = 0; i < 256; i++) {
      running += hist[i];
      cdf[i] = running;
    }

    return { hist, cdf, minVal, maxVal, mean, stdDev };
  }

  function equalizeGrayscaleArray(grayArr) {
    const n = grayArr.length;
    const { cdf } = computeHistogramStats(grayArr);

    let cdfMin = 0;
    for (let i = 0; i < 256; i++) {
      if (cdf[i] > 0) {
        cdfMin = cdf[i];
        break;
      }
    }

    const lut = new Uint8Array(256);
    const denom = Math.max(1, n - cdfMin);
    for (let i = 0; i < 256; i++) {
      lut[i] = Math.min(255, Math.max(0, Math.round(((cdf[i] - cdfMin) / denom) * 255)));
    }

    const out = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const v = Math.min(255, Math.max(0, Math.round(grayArr[i])));
      out[i] = lut[v];
    }
    return out;
  }

  function equalizeColorLuminance(canvas, space) {
    const w = canvas.width;
    const h = canvas.height;
    const out = cloneCanvas(canvas);
    const ctx = out.getContext("2d");
    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const n = w * h;

    if (space === "HSV") {
      const hArr = new Float32Array(n);
      const sArr = new Float32Array(n);
      const vArr = new Uint8Array(n);

      for (let p = 0, i = 0; p < n; p++, i += 4) {
        const r = d[i] / 255;
        const g = d[i + 1] / 255;
        const b = d[i + 2] / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;

        let hue = 0;
        if (delta !== 0) {
          if (max === r) hue = 60 * (((g - b) / delta) % 6);
          else if (max === g) hue = 60 * ((b - r) / delta + 2);
          else hue = 60 * ((r - g) / delta + 4);
        }
        if (hue < 0) hue += 360;

        hArr[p] = hue;
        sArr[p] = max === 0 ? 0 : delta / max;
        vArr[p] = Math.round(max * 255);
      }

      const vEq = equalizeGrayscaleArray(vArr);

      for (let p = 0, i = 0; p < n; p++, i += 4) {
        const hue = hArr[p];
        const sat = sArr[p];
        const val = vEq[p] / 255;

        const c = val * sat;
        const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
        const m = val - c;
        let r1 = 0, g1 = 0, b1 = 0;

        if (hue < 60) { r1 = c; g1 = x; b1 = 0; }
        else if (hue < 120) { r1 = x; g1 = c; b1 = 0; }
        else if (hue < 180) { r1 = 0; g1 = c; b1 = x; }
        else if (hue < 240) { r1 = 0; g1 = x; b1 = c; }
        else if (hue < 300) { r1 = x; g1 = 0; b1 = c; }
        else { r1 = c; g1 = 0; b1 = x; }

        d[i] = Math.round((r1 + m) * 255);
        d[i + 1] = Math.round((g1 + m) * 255);
        d[i + 2] = Math.round((b1 + m) * 255);
      }
    } else {
      const yArr = new Uint8Array(n);
      const crArr = new Float32Array(n);
      const cbArr = new Float32Array(n);

      for (let p = 0, i = 0; p < n; p++, i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const y = 0.299 * r + 0.587 * g + 0.114 * b;
        yArr[p] = Math.min(255, Math.max(0, Math.round(y)));
        crArr[p] = (r - y) * 0.713 + 128;
        cbArr[p] = (b - y) * 0.564 + 128;
      }

      const yEq = equalizeGrayscaleArray(yArr);

      for (let p = 0, i = 0; p < n; p++, i += 4) {
        const y = yEq[p];
        const cr = crArr[p] - 128;
        const cb = cbArr[p] - 128;

        d[i] = Math.min(255, Math.max(0, Math.round(y + 1.403 * cr)));
        d[i + 1] = Math.min(255, Math.max(0, Math.round(y - 0.714 * cr - 0.344 * cb)));
        d[i + 2] = Math.min(255, Math.max(0, Math.round(y + 1.773 * cb)));
      }
    }

    ctx.putImageData(imgData, 0, 0);
    return out;
  }

  function linearContrastStretch(grayArr, lowPct, highPct) {
    const n = grayArr.length;
    const { cdf } = computeHistogramStats(grayArr);
    const lowCount = Math.floor((lowPct / 100) * n);
    const highCount = Math.ceil((highPct / 100) * n);

    let minIn = 0;
    let maxIn = 255;
    for (let i = 0; i < 256; i++) {
      if (cdf[i] >= lowCount) {
        minIn = i;
        break;
      }
    }
    for (let i = 255; i >= 0; i--) {
      if (cdf[i] <= highCount) {
        maxIn = i;
        break;
      }
    }

    const denom = Math.max(1, maxIn - minIn);
    const out = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      out[i] = Math.min(255, Math.max(0, Math.round(((grayArr[i] - minIn) / denom) * 255)));
    }
    return { stretched: out, minIn, maxIn };
  }

  function computeCLAHE(grayArr, w, h, clipLimit, gridSize) {
    const tilesX = gridSize;
    const tilesY = gridSize;
    const tileW = w / tilesX;
    const tileH = h / tilesY;

    const luts = Array.from({ length: tilesY }, () => new Array(tilesX));

    for (let ty = 0; ty < tilesY; ty++) {
      const y0 = Math.floor(ty * tileH);
      const y1 = ty === tilesY - 1 ? h : Math.floor((ty + 1) * tileH);

      for (let tx = 0; tx < tilesX; tx++) {
        const x0 = Math.floor(tx * tileW);
        const x1 = tx === tilesX - 1 ? w : Math.floor((tx + 1) * tileW);

        const hist = new Uint32Array(256);
        let tilePixels = 0;

        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) {
            const v = Math.min(255, Math.max(0, Math.round(grayArr[y * w + x])));
            hist[v]++;
            tilePixels++;
          }
        }

        const clipThreshold = Math.max(1, Math.round((clipLimit * tilePixels) / 256));
        let excess = 0;
        for (let i = 0; i < 256; i++) {
          if (hist[i] > clipThreshold) {
            excess += hist[i] - clipThreshold;
            hist[i] = clipThreshold;
          }
        }

        const avgInc = Math.floor(excess / 256);
        const rem = excess % 256;
        for (let i = 0; i < 256; i++) {
          hist[i] += avgInc + (i < rem ? 1 : 0);
        }

        const lut = new Uint8Array(256);
        let cdf = 0;
        let cdfMin = -1;
        for (let i = 0; i < 256; i++) {
          cdf += hist[i];
          if (cdf > 0 && cdfMin === -1) cdfMin = cdf;
          const denom = Math.max(1, tilePixels - Math.max(0, cdfMin));
          lut[i] = Math.min(255, Math.max(0, Math.round(((cdf - Math.max(0, cdfMin)) / denom) * 255)));
        }
        luts[ty][tx] = lut;
      }
    }

    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      const gy = (y + 0.5) / tileH - 0.5;
      const ty0 = Math.max(0, Math.min(tilesY - 1, Math.floor(gy)));
      const ty1 = Math.max(0, Math.min(tilesY - 1, ty0 + 1));
      const wy = Math.max(0, Math.min(1, gy - ty0));

      for (let x = 0; x < w; x++) {
        const gx = (x + 0.5) / tileW - 0.5;
        const tx0 = Math.max(0, Math.min(tilesX - 1, Math.floor(gx)));
        const tx1 = Math.max(0, Math.min(tilesX - 1, tx0 + 1));
        const wx = Math.max(0, Math.min(1, gx - tx0));

        const v = Math.min(255, Math.max(0, Math.round(grayArr[y * w + x])));
        const v00 = luts[ty0][tx0][v];
        const v10 = luts[ty0][tx1][v];
        const v01 = luts[ty1][tx0][v];
        const v11 = luts[ty1][tx1][v];

        const top = v00 * (1 - wx) + v10 * wx;
        const bot = v01 * (1 - wx) + v11 * wx;
        out[y * w + x] = Math.round(top * (1 - wy) + bot * wy);
      }
    }

    return out;
  }

  function renderHistogramPlotDataUrl(grayArr, plotTitle, barColor) {
    const width = 360;
    const height = 360;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#FFFFF6";
    ctx.fillRect(0, 0, width, height);

    const padLeft = 36;
    const padRight = 18;
    const padTop = 34;
    const padBottom = 38;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    const { hist, cdf, minVal, maxVal, stdDev } = computeHistogramStats(grayArr);
    let maxBin = 1;
    for (let i = 0; i < 256; i++) {
      if (hist[i] > maxBin) maxBin = hist[i];
    }

    ctx.fillStyle = "#524646";
    ctx.font = "bold 12px 'Times New Roman', serif";
    ctx.textAlign = "left";
    ctx.fillText(plotTitle, padLeft, 20);

    ctx.font = "11px 'Times New Roman', serif";
    ctx.textAlign = "right";
    ctx.fillText(`Range: [${minVal}..${maxVal}] | σ=${stdDev.toFixed(1)}`, width - padRight, 20);

    ctx.strokeStyle = "#E5E0D0";
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const gy = padTop + (plotH * g) / 4;
      ctx.beginPath();
      ctx.moveTo(padLeft, gy);
      ctx.lineTo(padLeft + plotW, gy);
      ctx.stroke();
    }

    ctx.fillStyle = barColor || "#524646";
    const binW = plotW / 256;
    for (let i = 0; i < 256; i++) {
      if (hist[i] === 0) continue;
      const barH = (hist[i] / maxBin) * (plotH - 6);
      const bx = padLeft + i * binW;
      const by = padTop + plotH - barH;
      ctx.fillRect(bx, by, Math.max(1.2, binW), barH);
    }

    const totalPx = grayArr.length;
    ctx.strokeStyle = "#E6373A";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 256; i++) {
      const cx = padLeft + (i / 255) * plotW;
      const cy = padTop + plotH - (cdf[i] / totalPx) * (plotH - 6);
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    ctx.strokeStyle = "#524646";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(padLeft, padTop, plotW, plotH);

    ctx.fillStyle = "#524646";
    ctx.font = "11px 'Times New Roman', serif";
    ctx.textAlign = "center";
    [0, 64, 128, 192, 255].forEach((tick) => {
      const tx = padLeft + (tick / 255) * plotW;
      ctx.fillText(String(tick), tx, padTop + plotH + 15);
    });
    ctx.fillText("Pixel Intensity (0–255)  |  Red Line = CDF", padLeft + plotW / 2, height - 7);

    return canvas.toDataURL("image/png");
  }

  return {
    createCalibrationSampleCanvas,
    cloneCanvas,
    extractGrayscaleMatrix,
    grayMatrixToDataUrl,
    gaussianBlurGray,
    computeSobelGradients,
    computeCannyEdges,
    applyContrastConditionCanvas,
    computeHistogramStats,
    equalizeGrayscaleArray,
    equalizeColorLuminance,
    linearContrastStretch,
    computeCLAHE,
    renderHistogramPlotDataUrl
  };
})();