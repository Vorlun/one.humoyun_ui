import * as THREE from "three";

// High-speed procedural texture generator for photorealistic 3D planets

export const PLANET_CDN_URLS = {
  sun: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/sunmap.jpg",
  mercury: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/mercurymap.jpg",
  mercuryBump: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/mercurybump.jpg",
  venus: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/venusmap.jpg",
  venusBump: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/venusbump.jpg",
  earth: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg",
  earthNormal: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg",
  earthSpec: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg",
  earthClouds: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png",
  earthLights: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_lights_2048.png",
  moon: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/moon_1024.jpg",
  mars: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/marsmap1k.jpg",
  marsBump: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/marsbump1k.jpg",
  jupiter: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/jupitermap.jpg",
  saturn: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/saturnmap.jpg",
  saturnRing: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/saturnringcolor.jpg",
  uranus: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/uranusmap.jpg",
  neptune: "https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/neptunemap.jpg",
};

const textureLoader = typeof window !== "undefined" ? new THREE.TextureLoader() : null;
if (textureLoader) {
  textureLoader.setCrossOrigin("anonymous");
}

/**
 * Loads a texture from public CDN with instant procedural fallback
 */
export function loadPBRTexture(
  cdnUrl: string,
  fallbackTexture: THREE.CanvasTexture,
  onLoaded?: (tex: THREE.Texture) => void
): THREE.Texture {
  if (!textureLoader) return fallbackTexture;

  textureLoader.load(
    cdnUrl,
    (loadedTex) => {
      loadedTex.wrapS = THREE.RepeatWrapping;
      loadedTex.wrapT = THREE.ClampToEdgeWrapping;
      loadedTex.colorSpace = THREE.SRGBColorSpace;
      if (onLoaded) onLoaded(loadedTex);
    },
    undefined,
    () => {
      // Gracefully silent fallback to procedural texture
    }
  );

  return fallbackTexture;
}

// 1. Sun Surface Texture (NASA SDO 304Å Convective Granulation & Magnetic Flare Loops)
export function createSunTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // 1. Rich fiery solar magma background
  const bgGrad = ctx.createRadialGradient(512, 256, 40, 512, 256, 520);
  bgGrad.addColorStop(0.0, "#ff9500"); // Incandescent golden core
  bgGrad.addColorStop(0.35, "#ff5500"); // Blazing cadmium orange
  bgGrad.addColorStop(0.70, "#e63300"); // Fiery red plasma
  bgGrad.addColorStop(1.0, "#991100"); // Deep chromospheric crimson
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. High-density convective granulation (cellular solar granules)
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;

  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const idx = (y * canvas.width + x) * 4;
      // Multi-frequency Perlin-style granulation noise
      const n1 = Math.sin(x * 0.12) * Math.cos(y * 0.12);
      const n2 = Math.sin(x * 0.25 + y * 0.18) * 0.5;
      const n3 = Math.sin(x * 0.5 - y * 0.35) * 0.25;
      const n4 = Math.sin(x * 0.9 + y * 0.8) * 0.12;
      const granule = (n1 + n2 + n3 + n4 + 1.87) / 3.74;

      // Intergranular lanes (darker) vs granule cell centers (golden-yellow)
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      data[idx] = Math.min(255, Math.floor(r * (0.65 + granule * 0.55)));
      data[idx + 1] = Math.min(255, Math.floor(g * (0.50 + granule * 0.70)));
      data[idx + 2] = Math.min(255, Math.floor(b * 0.2 + granule * 45));
    }
  }
  ctx.putImageData(imgData, 0, 0);

  // 3. Helper to draw swirling magnetic solar flare vortexes (Active Regions)
  const drawMagneticVortex = (cx: number, cy: number, radius: number, angleOffset: number) => {
    // Dark sunspot core pores
    ctx.fillStyle = "rgba(35, 4, 0, 0.85)";
    for (let p = 0; p < 7; p++) {
      const px = cx + (Math.random() - 0.5) * radius * 0.45;
      const py = cy + (Math.random() - 0.5) * radius * 0.45;
      const pr = radius * (0.06 + Math.random() * 0.10);
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Swirling incandescent magnetic filament loops
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 28; i++) {
      const a = angleOffset + (i / 28) * Math.PI * 4;
      const r1 = radius * (0.15 + (i / 28) * 0.75);
      const r2 = r1 + radius * 0.25;
      const x1 = cx + Math.cos(a) * r1;
      const y1 = cy + Math.sin(a) * (r1 * 0.7);
      const x2 = cx + Math.cos(a + 0.9) * r2;
      const y2 = cy + Math.sin(a + 0.9) * (r2 * 0.7);

      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0.0, "rgba(255, 255, 200, 0.95)"); // White-hot apex
      grad.addColorStop(0.4, "rgba(255, 195, 30, 0.85)"); // Radiant golden amber
      grad.addColorStop(0.8, "rgba(255, 90, 0, 0.60)");  // Cadmium orange
      grad.addColorStop(1.0, "rgba(180, 20, 0, 0.0)");

      ctx.strokeStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(
        x1 + (Math.random() - 0.5) * 30,
        y1 - 25,
        x2 + (Math.random() - 0.5) * 30,
        y2 + 25,
        x2,
        y2
      );
      ctx.stroke();
    }

    // Incandescent central hotspot glow
    const spotGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.8);
    spotGlow.addColorStop(0.0, "rgba(255, 245, 180, 0.75)");
    spotGlow.addColorStop(0.3, "rgba(255, 160, 20, 0.45)");
    spotGlow.addColorStop(0.7, "rgba(255, 70, 0, 0.15)");
    spotGlow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = spotGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.8, 0, Math.PI * 2);
    ctx.fill();
  };

  // Draw the distinct active flare centers exactly matching the user's reference image:
  // Center-upper magnetic loop vortex
  drawMagneticVortex(490, 215, 85, 0.4);
  // Lower-center magnetic loop vortex
  drawMagneticVortex(535, 315, 75, 1.2);
  // Right active flare center
  drawMagneticVortex(670, 260, 55, 2.1);
  // Left active prominence footpoint
  drawMagneticVortex(350, 240, 60, 0.8);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 1.1 Soft Photorealistic Radial Sun Corona Glow (Smooth organic radial aura with radiant core)
export function createSunRadialGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const cx = 256;
  const cy = 256;
  const radius = 256;

  // Smooth, radiant, fiery red-orange solar corona glow (matching Image 2 & sun_reference)
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  grad.addColorStop(0.0, "rgba(235, 45, 5, 0.40)");   // Fiery cadmium red core
  grad.addColorStop(0.35, "rgba(180, 20, 2, 0.22)");  // Deep scarlet red
  grad.addColorStop(0.68, "rgba(95, 6, 1, 0.08)");   // Cosmic ruby red
  grad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// 2. Earth Surface Texture (Continents, deep blue oceans, green/brown land)
export function createEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGrad.addColorStop(0, "#082f49");
  oceanGrad.addColorStop(0.5, "#0284c7");
  oceanGrad.addColorStop(1, "#082f49");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const drawContinent = (
    cx: number,
    cy: number,
    rw: number,
    rh: number,
    fill: string
  ) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    const steps = 36;
    for (let i = 0; i < steps; i++) {
      const angle = (i / steps) * Math.PI * 2;
      const rMod = 0.75 + Math.sin(angle * 5) * 0.2 + Math.cos(angle * 3) * 0.15;
      const x = cx + Math.cos(angle) * rw * rMod;
      const y = cy + Math.sin(angle) * rh * rMod;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  };

  drawContinent(520, 180, 190, 110, "#15803d");
  drawContinent(660, 220, 130, 90, "#854d0e");
  drawContinent(510, 290, 95, 120, "#a16207");
  drawContinent(510, 340, 80, 80, "#166534");

  drawContinent(230, 170, 120, 90, "#166534");
  drawContinent(270, 330, 85, 130, "#15803d");

  drawContinent(820, 360, 65, 45, "#b45309");
  drawContinent(760, 260, 40, 30, "#15803d");

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, canvas.width, 32);
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 3. Earth Clouds Texture
export function createEarthCloudsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";

  for (let i = 0; i < 90; i++) {
    const cx = Math.random() * canvas.width;
    const cy = 40 + Math.random() * (canvas.height - 80);
    const w = 40 + Math.random() * 120;
    const h = 12 + Math.random() * 32;

    ctx.beginPath();
    ctx.ellipse(cx, cy, w, h, (Math.random() - 0.5) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 3.1 Earth Night Lights Texture (Gold city clusters for realistic dark side emission)
export function createEarthNightLightsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#fde047";
  for (let i = 0; i < 350; i++) {
    const x = Math.random() * canvas.width;
    const y = 80 + Math.random() * (canvas.height - 160);
    const r = 0.8 + Math.random() * 2.0;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 4. Jupiter Bands & Great Red Spot Texture
export function createJupiterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const bands = [
    "#451a03", "#78350f", "#b45309", "#d97706", "#fef3c7",
    "#d97706", "#92400e", "#78350f", "#451a03", "#b45309",
    "#fde68a", "#d97706", "#92400e", "#451a03", "#78350f"
  ];

  const bandH = canvas.height / bands.length;
  bands.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, i * bandH, canvas.width, bandH + 2);
  });

  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let y = 0; y < canvas.height; y++) {
    const shift = Math.floor(Math.sin(y * 0.08) * 14 + Math.cos(y * 0.03) * 8);
    for (let x = 0; x < canvas.width; x++) {
      const srcX = (x + shift + canvas.width) % canvas.width;
      const targetIdx = (y * canvas.width + x) * 4;
      const srcIdx = (y * canvas.width + srcX) * 4;
      data[targetIdx] = data[srcIdx];
      data[targetIdx + 1] = data[srcIdx + 1];
      data[targetIdx + 2] = data[srcIdx + 2];
    }
  }
  ctx.putImageData(imgData, 0, 0);

  ctx.save();
  ctx.translate(680, 310);
  ctx.rotate(-0.1);
  ctx.fillStyle = "#b91c1c";
  ctx.beginPath();
  ctx.ellipse(0, 0, 65, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.ellipse(0, 0, 48, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fecaca";
  ctx.beginPath();
  ctx.ellipse(4, 2, 22, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 5. Mars Surface Texture (Matching Reference Image 5: Rich terracotta rust desert & dark volcanic provinces)
export function createMarsTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // 1. Base ferric oxide terracotta rust gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGrad.addColorStop(0.0, "#d9531e");
  bgGrad.addColorStop(0.2, "#ea580c");
  bgGrad.addColorStop(0.5, "#c2410c");
  bgGrad.addColorStop(0.8, "#b93807");
  bgGrad.addColorStop(1.0, "#9a2e05");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Fine surface dust grain and micro-dune shading
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 18;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise * 0.6));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise * 0.3));
  }
  ctx.putImageData(imgData, 0, 0);

  // 3. Authentic Martian Dark Albedo Features (Syrtis Major, Sinus Meridiani, Acidalia)
  // Matching Image 5: prominent dark basaltic patch across equator & southern tropics
  ctx.save();
  ctx.fillStyle = "rgba(66, 26, 12, 0.78)";
  
  // Syrtis Major triangle / wedge
  ctx.beginPath();
  ctx.moveTo(620, 240);
  ctx.bezierCurveTo(680, 210, 760, 250, 790, 310);
  ctx.bezierCurveTo(740, 360, 670, 370, 610, 320);
  ctx.closePath();
  ctx.fill();

  // Acidalia Planitia & Sinus Sabaeus dusky provinces
  ctx.fillStyle = "rgba(78, 30, 14, 0.65)";
  for (let i = 0; i < 48; i++) {
    const cx = (i * 22 + (i % 3) * 45) % canvas.width;
    const cy = 180 + Math.sin(i * 0.5) * 80 + (i % 4) * 25;
    const rx = 40 + Math.random() * 80;
    const ry = 18 + Math.random() * 38;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, (Math.random() - 0.5) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Subtle ancient Martian impact craters & volcanic calderas (Olympus Mons region)
  ctx.fillStyle = "rgba(45, 16, 6, 0.85)";
  ctx.strokeStyle = "rgba(254, 215, 170, 0.35)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 65; i++) {
    const x = Math.random() * canvas.width;
    const y = 90 + Math.random() * (canvas.height - 180);
    const r = 3 + Math.random() * 18;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 5. Northern Polar Ice Cap (Bright white/blue frost cap with spiral chasma)
  const northCap = ctx.createRadialGradient(512, 18, 0, 512, 18, 48);
  northCap.addColorStop(0.0, "rgba(255, 255, 255, 0.95)");
  northCap.addColorStop(0.6, "rgba(241, 245, 249, 0.75)");
  northCap.addColorStop(1.0, "rgba(241, 245, 249, 0.0)");
  ctx.fillStyle = northCap;
  ctx.beginPath();
  ctx.arc(512, 18, 55, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 6. Saturn Surface & Rings Texture
export function createSaturnTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#78350f");
  grad.addColorStop(0.2, "#b45309");
  grad.addColorStop(0.35, "#fde68a");
  grad.addColorStop(0.5, "#d97706");
  grad.addColorStop(0.65, "#fef3c7");
  grad.addColorStop(0.85, "#b45309");
  grad.addColorStop(1, "#78350f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createSaturnRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 1. C Ring (Crepe Ring: faint, delicate, translucent golden dust)
  const cGrad = ctx.createLinearGradient(0, 0, canvas.width * 0.22, 0);
  cGrad.addColorStop(0.0, "rgba(217, 119, 6, 0.0)");
  cGrad.addColorStop(0.3, "rgba(245, 158, 11, 0.15)");
  cGrad.addColorStop(1.0, "rgba(253, 230, 138, 0.35)");
  ctx.fillStyle = cGrad;
  ctx.fillRect(0, 0, canvas.width * 0.22, canvas.height);

  // 2. Main B Ring (The brightest, most massive, dense golden-cream ice ring)
  const bGrad = ctx.createLinearGradient(canvas.width * 0.22, 0, canvas.width * 0.62, 0);
  bGrad.addColorStop(0.0, "rgba(253, 230, 138, 0.85)");
  bGrad.addColorStop(0.25, "rgba(254, 243, 199, 0.95)");
  bGrad.addColorStop(0.55, "rgba(253, 230, 138, 0.92)");
  bGrad.addColorStop(0.85, "rgba(245, 158, 11, 0.90)");
  bGrad.addColorStop(1.0, "rgba(217, 119, 6, 0.88)");
  ctx.fillStyle = bGrad;
  ctx.fillRect(canvas.width * 0.22, 0, canvas.width * (0.62 - 0.22), canvas.height);

  // Fine ringlet striations in B Ring
  for (let i = 0; i < 20; i++) {
    const x = canvas.width * 0.22 + (i * canvas.width * 0.40) / 20;
    const isBright = i % 2 === 0;
    ctx.strokeStyle = isBright ? "rgba(255, 255, 255, 0.35)" : "rgba(180, 83, 9, 0.25)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // 3. THE CASSINI DIVISION (4,800 km wide pure transparent gap between B and A rings)
  // Transparent gap left clear by ctx.clearRect! (canvas.width * 0.62 to canvas.width * 0.70)

  // 4. Main A Ring (Refined golden ice ring with Encke Division)
  const aGrad = ctx.createLinearGradient(canvas.width * 0.70, 0, canvas.width * 0.94, 0);
  aGrad.addColorStop(0.0, "rgba(245, 158, 11, 0.82)");
  aGrad.addColorStop(0.35, "rgba(254, 243, 199, 0.90)");
  aGrad.addColorStop(0.60, "rgba(253, 230, 138, 0.85)");
  aGrad.addColorStop(0.85, "rgba(217, 119, 6, 0.75)");
  aGrad.addColorStop(1.0, "rgba(180, 83, 9, 0.45)");
  ctx.fillStyle = aGrad;
  ctx.fillRect(canvas.width * 0.70, 0, canvas.width * (0.94 - 0.70), canvas.height);

  // Encke Division in A Ring (subtle transparent gap at u = 0.86)
  ctx.clearRect(canvas.width * 0.855, 0, canvas.width * 0.012, canvas.height);

  // Fine ringlet striations in A Ring
  for (let i = 0; i < 12; i++) {
    const x = canvas.width * 0.70 + (i * canvas.width * 0.24) / 12;
    const isBright = i % 2 === 0;
    ctx.strokeStyle = isBright ? "rgba(255, 255, 255, 0.30)" : "rgba(180, 83, 9, 0.20)";
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // 5. F Ring (Delicate, bright outer ribbon with soft halo)
  const fX = canvas.width * 0.965;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(fX, 0);
  ctx.lineTo(fX, canvas.height);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 7. Mercury & Moon Procedural Generators
// 7.1 Mercury (Matching Reference Image 3: NASA MESSENGER monochrome cratered mosaic & bright ray systems)
export function createMercuryTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // 1. Silvery graphite / lunar basalt photographic monochrome base
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGrad.addColorStop(0.0, "#64748b");
  bgGrad.addColorStop(0.25, "#526075");
  bgGrad.addColorStop(0.5, "#475569");
  bgGrad.addColorStop(0.75, "#3b4759");
  bgGrad.addColorStop(1.0, "#334155");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Fine surface regolith noise
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 22;
    const v = Math.min(255, Math.max(0, data[i] + noise));
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
  }
  ctx.putImageData(imgData, 0, 0);

  // 3. Vast ancient volcanic maria & smooth impact basins (Caloris Planitia & Rembrandt)
  ctx.save();
  ctx.fillStyle = "rgba(30, 41, 59, 0.65)";
  for (let i = 0; i < 28; i++) {
    const cx = (i * 38 + 120) % canvas.width;
    const cy = 100 + Math.sin(i * 0.7) * 120 + 80;
    const rx = 45 + Math.random() * 85;
    const ry = 25 + Math.random() * 55;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, (Math.random() - 0.5) * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Over 240 Crisp Impact Craters with illuminated rims, shadowed bowls & central peaks
  for (let i = 0; i < 240; i++) {
    const cx = Math.random() * canvas.width;
    const cy = 20 + Math.random() * (canvas.height - 40);
    const r = 2.5 + Math.pow(Math.random(), 2.8) * 42;

    // Shadowed crater bowl
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Illuminated silvery-white rim crest (sunlit from upper-left)
    ctx.strokeStyle = "rgba(241, 245, 249, 0.75)";
    ctx.lineWidth = Math.max(1.0, r * 0.16);
    ctx.beginPath();
    ctx.arc(cx - r * 0.12, cy - r * 0.12, r, Math.PI * 0.75, Math.PI * 1.85);
    ctx.stroke();

    // Dark shadow rim on opposite side
    ctx.strokeStyle = "rgba(2, 6, 23, 0.75)";
    ctx.beginPath();
    ctx.arc(cx + r * 0.12, cy + r * 0.12, r, -Math.PI * 0.25, Math.PI * 0.85);
    ctx.stroke();

    // Central peak uplift on larger craters (r > 12)
    if (r > 12) {
      ctx.fillStyle = "rgba(226, 232, 240, 0.85)";
      ctx.beginPath();
      ctx.arc(cx - 1, cy - 1, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 5. Bright Impact Crater Ray Systems (Matching Image 3 Kuiper/Hokusai ray patterns)
  const rayCenters = [
    { x: 340, y: 190, count: 28, maxLen: 220 },
    { x: 740, y: 320, count: 24, maxLen: 180 },
    { x: 180, y: 380, count: 18, maxLen: 140 },
  ];

  ctx.strokeStyle = "rgba(248, 250, 252, 0.35)";
  rayCenters.forEach(({ x, y, count, maxLen }) => {
    // Bright ejecta halo around crater
    const halo = ctx.createRadialGradient(x, y, 0, x, y, 28);
    halo.addColorStop(0.0, "rgba(255, 255, 255, 0.75)");
    halo.addColorStop(0.5, "rgba(241, 245, 249, 0.35)");
    halo.addColorStop(1.0, "rgba(241, 245, 249, 0.0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 32, 0, Math.PI * 2);
    ctx.fill();

    // Radiating filament rays
    for (let j = 0; j < count; j++) {
      const angle = (j * Math.PI * 2) / count + (Math.random() - 0.5) * 0.15;
      const len = maxLen * (0.45 + Math.random() * 0.55);
      ctx.lineWidth = 0.8 + Math.random() * 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
      ctx.stroke();
    }
  });

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 7.2 General Rocky Texture (Luna Moon)
export function createRockyTexture(baseColor: string, darkSpot: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = darkSpot;
  for (let i = 0; i < 85; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const r = 2.5 + Math.random() * 20;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 8. Venus Atmospheric Texture (Exact Match to Reference Diagram: Swirling Golden-Butterscotch Cloud Deck)
export function createVenusTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // 1. Rich golden butterscotch / warm ochre atmosphere gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGrad.addColorStop(0.0, "#92400e"); // Polar warm amber
  bgGrad.addColorStop(0.18, "#b45309");
  bgGrad.addColorStop(0.32, "#d97706");
  bgGrad.addColorStop(0.48, "#f59e0b"); // Equatorial golden cloud deck
  bgGrad.addColorStop(0.55, "#fbbf24"); // Radiant creamy gold
  bgGrad.addColorStop(0.68, "#f59e0b");
  bgGrad.addColorStop(0.82, "#b45309");
  bgGrad.addColorStop(1.0, "#92400e");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. High-speed planetary super-rotating cloud streaks and turbulent waves
  ctx.save();
  for (let i = 0; i < 42; i++) {
    const y = 25 + (i * (canvas.height - 50)) / 42;
    const isLight = i % 2 === 0;
    ctx.fillStyle = isLight ? "rgba(254, 240, 138, 0.28)" : "rgba(146, 64, 14, 0.22)";
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= canvas.width; x += 40) {
      const wave = Math.sin(x * 0.012 + i * 0.45) * 14 + Math.cos(x * 0.025) * 6;
      ctx.lineTo(x, y + wave);
    }
    ctx.lineTo(canvas.width, y + 16);
    ctx.lineTo(0, y + 16);
    ctx.closePath();
    ctx.fill();
  }

  // 3. Venusian Iconic Curvilinear Cloud Swirls & Chevron Waves
  ctx.lineWidth = 12;
  for (let c = 0; c < 28; c++) {
    const startX = (c * 75) % canvas.width;
    const startY = 80 + Math.sin(c * 0.8) * 140 + 120;
    const isBright = c % 3 !== 0;

    const grad = ctx.createLinearGradient(startX, startY, startX + 160, startY + 40);
    grad.addColorStop(0.0, isBright ? "rgba(254, 243, 199, 0.45)" : "rgba(180, 83, 9, 0.35)");
    grad.addColorStop(0.5, isBright ? "rgba(253, 224, 71, 0.55)" : "rgba(146, 64, 14, 0.40)");
    grad.addColorStop(1.0, "rgba(245, 158, 11, 0.0)");

    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(
      startX + 60, startY - 35,
      startX + 120, startY + 25,
      startX + 200, startY - 10
    );
    ctx.stroke();
  }

  // 4. Soft atmospheric planetary haze / equatorial brightness
  const eqGlow = ctx.createLinearGradient(0, 0, 0, canvas.height);
  eqGlow.addColorStop(0.0, "rgba(146, 64, 14, 0.25)");
  eqGlow.addColorStop(0.35, "rgba(251, 191, 36, 0.15)");
  eqGlow.addColorStop(0.50, "rgba(254, 243, 199, 0.35)");
  eqGlow.addColorStop(0.65, "rgba(251, 191, 36, 0.15)");
  eqGlow.addColorStop(1.0, "rgba(146, 64, 14, 0.25)");
  ctx.fillStyle = eqGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 9. Uranus & Neptune
// 9. Uranus Surface Texture (Exact Match to Reference Diagram: Velvety Cyan-Aquamarine)
export function createUranusTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Smooth, pristine, velvety cyan-aquamarine planetary gradient (matching Reference Diagram)
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0.0, "#0369a1"); // Deep North polar cyan
  grad.addColorStop(0.18, "#0284c7"); // Upper temperate cyan
  grad.addColorStop(0.35, "#0ea5e9"); // Temperate turquoise
  grad.addColorStop(0.50, "#38bdf8"); // Luminous equatorial aquamarine (rich cyan, NOT washed out white!)
  grad.addColorStop(0.65, "#0ea5e9");
  grad.addColorStop(0.82, "#0284c7");
  grad.addColorStop(1.0, "#0369a1"); // Deep South polar cyan
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft, velvety atmospheric luminance band in serene cyan-teal (matching Reference)
  const softGlow = ctx.createLinearGradient(0, 0, 0, canvas.height);
  softGlow.addColorStop(0.0, "rgba(2, 132, 199, 0.0)");
  softGlow.addColorStop(0.35, "rgba(56, 189, 248, 0.15)");
  softGlow.addColorStop(0.50, "rgba(125, 211, 252, 0.28)");
  softGlow.addColorStop(0.65, "rgba(56, 189, 248, 0.15)");
  softGlow.addColorStop(1.0, "rgba(2, 132, 199, 0.0)");
  ctx.fillStyle = softGlow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle, delicate horizontal atmospheric cloud bands
  const bands = [
    { y: 0.28, h: 12, alpha: 0.08, color: "#e0f2fe" },
    { y: 0.42, h: 16, alpha: 0.12, color: "#bae6fd" },
    { y: 0.58, h: 14, alpha: 0.10, color: "#bae6fd" },
    { y: 0.72, h: 10, alpha: 0.07, color: "#e0f2fe" },
  ];
  bands.forEach((b) => {
    ctx.fillStyle = b.color;
    ctx.globalAlpha = b.alpha;
    ctx.fillRect(0, b.y * canvas.height, canvas.width, b.h);
  });
  ctx.globalAlpha = 1.0;

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 10. Uranus Concentric Ring Texture (Delicate, Luminous Silver/Cyan Icy Ringlets in Crystal-Clear Space)
export function createUranusRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Crystal-clear transparent space (95% transparent vacuum, zero murky dark disc)
  const dustHaze = ctx.createLinearGradient(0, 0, canvas.width, 0);
  dustHaze.addColorStop(0.0, "rgba(56, 189, 248, 0.0)");
  dustHaze.addColorStop(0.25, "rgba(56, 189, 248, 0.03)");
  dustHaze.addColorStop(0.70, "rgba(125, 211, 252, 0.05)");
  dustHaze.addColorStop(0.92, "rgba(186, 230, 253, 0.08)");
  dustHaze.addColorStop(1.0, "rgba(56, 189, 248, 0.0)");
  ctx.fillStyle = dustHaze;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Authentic, razor-thin, luminous icy concentric rings (Alpha, Beta, Eta, Gamma, Delta, and prominent Epsilon)
  const pinstripes = [
    { u: 0.15, w: 1.0, color: "rgba(125, 211, 252, 0.40)" }, // 6 Ring
    { u: 0.22, w: 1.0, color: "rgba(186, 230, 253, 0.45)" }, // 5 Ring
    { u: 0.32, w: 1.2, color: "rgba(125, 211, 252, 0.50)" }, // 4 Ring
    { u: 0.45, w: 1.5, color: "rgba(224, 242, 254, 0.65)" }, // Alpha ring
    { u: 0.56, w: 1.5, color: "rgba(224, 242, 254, 0.65)" }, // Beta ring
    { u: 0.68, w: 1.8, color: "rgba(186, 230, 253, 0.70)" }, // Eta ring
    { u: 0.78, w: 2.0, color: "rgba(224, 242, 254, 0.75)" }, // Gamma ring
    { u: 0.86, w: 2.2, color: "rgba(186, 230, 253, 0.80)" }, // Delta ring
    { u: 0.95, w: 3.5, color: "rgba(255, 255, 255, 0.95)" }, // Brilliant Epsilon outer ring
  ];

  pinstripes.forEach((p) => {
    const x = p.u * canvas.width;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// 11. Neptune Surface Texture (Exact Match to NASA Voyager 2 in Reference Image 2: Electric Azure with Bright Methane Clouds)
export function createNeptuneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // 1. Deep Royal Cobalt Azure Gradient matching Reference Diagram
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0.0, "#0f172a"); // Deep polar cobalt
  grad.addColorStop(0.18, "#1e3a8a");
  grad.addColorStop(0.35, "#1d4ed8"); // Equatorial supersonic jet stream
  grad.addColorStop(0.48, "#2563eb"); // Radiant royal azure
  grad.addColorStop(0.62, "#1d4ed8"); // Great Dark Spot latitude
  grad.addColorStop(0.75, "#1e40af"); // Sub-polar ocean blue
  grad.addColorStop(0.88, "#2563eb"); // South polar bright collar
  grad.addColorStop(1.0, "#1e3a8a"); // South polar core
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Fine horizontal atmospheric supersonic zonal bands
  ctx.save();
  for (let i = 0; i < 24; i++) {
    const cy = 25 + (i * (canvas.height - 50)) / 24;
    const isBright = i % 2 === 0;
    ctx.fillStyle = isBright ? "rgba(56, 189, 248, 0.18)" : "rgba(1, 42, 94, 0.15)";
    ctx.fillRect(0, cy, canvas.width, 4 + Math.random() * 8);
  }

  // 3. Iconic Great Dark Spot (Voyager 2 anticyclone at 22°S matching Image 2)
  const gdsX = 260;
  const gdsY = 240;
  const gdsGrad = ctx.createRadialGradient(gdsX, gdsY, 6, gdsX, gdsY, 48);
  gdsGrad.addColorStop(0.0, "#001233"); // Darkest abyss center
  gdsGrad.addColorStop(0.65, "#001845");
  gdsGrad.addColorStop(1.0, "rgba(0, 24, 69, 0.0)");
  ctx.fillStyle = gdsGrad;
  ctx.beginPath();
  ctx.ellipse(gdsX, gdsY, 52, 28, -0.10, 0, Math.PI * 2);
  ctx.fill();

  // Brilliant companion cirrus methane clouds fringing Great Dark Spot (Exact bright white crescents in Image 2)
  ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.ellipse(gdsX - 8, gdsY + 22, 46, 5.5, -0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(gdsX + 22, gdsY - 14, 28, 4, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // 4. Scooter & Equatorial white methane cirrus cloud streaks
  ctx.fillStyle = "rgba(255, 255, 255, 0.90)";
  ctx.shadowBlur = 6;
  const clouds = [
    { x: 380, y: 220, w: 90, h: 4.5 },
    { x: 520, y: 235, w: 120, h: 5 },
    { x: 120, y: 215, w: 75, h: 4 },
    { x: 740, y: 228, w: 110, h: 4.5 },
    { x: 420, y: 310, w: 60, h: 4 }, // Scooter cloud
    { x: 640, y: 325, w: 85, h: 4.5 },
    { x: 280, y: 160, w: 95, h: 3.5 },
    { x: 860, y: 175, w: 80, h: 3.5 },
  ];

  clouds.forEach((c) => {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, c.w / 2, c.h / 2, -0.04, 0, Math.PI * 2);
    ctx.fill();
  });

  // 5. Dark Spot 2 (Wizard's eye at 54°S with bright core)
  const d2X = 660;
  const d2Y = 370;
  ctx.fillStyle = "rgba(0, 18, 51, 0.75)";
  ctx.beginPath();
  ctx.ellipse(d2X, d2Y, 22, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.beginPath();
  ctx.arc(d2X, d2Y, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Backward-compatible alias
export const createIceGiantTexture = (isNeptune: boolean) =>
  isNeptune ? createNeptuneTexture() : createUranusTexture();
