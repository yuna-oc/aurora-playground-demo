const canvas = document.getElementById("auroraCanvas");
const ctx = canvas.getContext("2d");
const startColorInput = document.getElementById("startColor");
const endColorInput = document.getElementById("endColor");
const intensityInput = document.getElementById("intensity");
const randomizeBtn = document.getElementById("randomize");
const saveBtn = document.getElementById("save");
const poeticLine = document.getElementById("poeticLine");

const lines = [
  "Skies wait for your touch.",
  "Velvet photons hum softly.",
  "North winds braid liquid light.",
  "Galaxies rehearse quiet songs.",
  "Horizon blushes in ultraviolet.",
  "Fjord mirrors cradle electric swirls.",
  "Ion rivers lap at lunar shores.",
  "Nebulae gossip in shimmering loops.",
  "Night paints its pulse on silk.",
  "Auroras learn new vowels tonight."
];

let dpr = window.devicePixelRatio || 1;

function fitCanvas() {
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawAurora({ startColor, endColor, intensity }) {
  fitCanvas();
  const { width, height } = canvas;

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, startColor);
  gradient.addColorStop(1, endColor);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const ribbonCount = Math.max(3, Math.floor(intensity));
  for (let i = 0; i < ribbonCount; i++) {
    drawRibbon(i, ribbonCount, startColor, endColor);
  }

  sprinkleParticles();
}

function drawRibbon(index, total, startColor, endColor) {
  const { width, height } = canvas;
  const hueShift = (index / total) * 60;
  ctx.beginPath();
  const startX = Math.random() * width * 0.3;
  const endX = width - Math.random() * width * 0.3;
  const startY = height * Math.random();
  const endY = height * Math.random();
  const cp1X = width * (0.3 + Math.random() * 0.4);
  const cp2X = width * (0.6 + Math.random() * 0.3);
  const cp1Y = height * (0.1 + Math.random() * 0.8);
  const cp2Y = height * (0.1 + Math.random() * 0.8);

  ctx.moveTo(startX, startY);
  ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);

  const widthBase = 18 + Math.random() * 40;
  ctx.lineWidth = widthBase;
  ctx.lineCap = "round";

  const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
  gradient.addColorStop(0, shiftHue(startColor, hueShift));
  gradient.addColorStop(1, shiftHue(endColor, -hueShift));
  ctx.strokeStyle = gradient;
  ctx.shadowColor = gradientColorToRGBA(gradient, 0.55);
  ctx.shadowBlur = 45;
  ctx.stroke();
}

function gradientColorToRGBA(gradient, alpha = 0.4) {
  // canvas gradients can't be inspected directly; fallback accent
  return `rgba(97, 248, 255, ${alpha})`;
}

function shiftHue(hex, deg) {
  const { h, s, l } = hexToHSL(hex);
  const shifted = (h + deg + 360) % 360;
  return hslToHex(shifted, s, l);
}

function hexToHSL(H) {
  let r = 0, g = 0, b = 0;
  if (H.length === 4) {
    r = "0x" + H[1] + H[1];
    g = "0x" + H[2] + H[2];
    b = "0x" + H[3] + H[3];
  } else {
    r = "0x" + H[1] + H[2];
    g = "0x" + H[3] + H[4];
    b = "0x" + H[5] + H[6];
  }
  r /= 255;
  g /= 255;
  b /= 255;
  const cmin = Math.min(r, g, b);
  const cmax = Math.max(r, g, b);
  const delta = cmax - cmin;
  let h = 0;
  if (delta === 0) h = 0;
  else if (cmax === r) h = ((g - b) / delta) % 6;
  else if (cmax === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;
  h = Math.round(h * 60);
  if (h < 0) h += 360;

  const l = (cmax + cmin) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return { h, s: +(s * 100).toFixed(1), l: +(l * 100).toFixed(1) };
}

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = x => Math.round(x * 255).toString(16).padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function sprinkleParticles() {
  const { width, height } = canvas;
  const sparkleCount = 50;
  for (let i = 0; i < sparkleCount; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = Math.random() * 3 + 1;
    const opacity = Math.random() * 0.4 + 0.1;
    ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function randomColor() {
  return `#${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0")}`;
}

function randomizeScene() {
  const start = randomColor();
  const end = randomColor();
  const intensity = Math.floor(Math.random() * 10) + 1;
  startColorInput.value = start;
  endColorInput.value = end;
  intensityInput.value = intensity;
  updateScene();
  setPoetry();
}

function setPoetry() {
  const line = lines[Math.floor(Math.random() * lines.length)];
  poeticLine.textContent = line;
}

function updateScene() {
  drawAurora({
    startColor: startColorInput.value,
    endColor: endColorInput.value,
    intensity: intensityInput.value
  });
}

function saveSnapshot() {
  const dataURL = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataURL;
  link.download = `aurora-playground-${Date.now()}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

[startColorInput, endColorInput, intensityInput].forEach(el =>
  el.addEventListener("input", () => {
    updateScene();
  })
);

randomizeBtn.addEventListener("click", randomizeScene);
saveBtn.addEventListener("click", saveSnapshot);

window.addEventListener("resize", () => {
  updateScene();
});

// Kick things off
updateScene();
setPoetry();
