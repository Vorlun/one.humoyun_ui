"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sound } from "@/ui/lib/sound";
import {
  createSunRadialGlowTexture,
  createUranusTexture,
  createUranusRingTexture,
} from "./planetTextures";
import { createAtmosphereMaterial } from "./atmosphereShader";
import {
  createRealisticSunMaterial,
  createSunAtmosphereMaterial,
  createSunOuterCoronaMaterial,
} from "./sunShader";
import { SOLAR_PLANETS, type PlanetData } from "./solarPlanets";

export { SOLAR_PLANETS, type PlanetData };

// Physically accurate celestial planetary ring shader with day/night illumination and globe shadow
function createPlanetaryRingMaterial(
  ringTex: THREE.Texture,
  baseColor: number,
  planetRadius: number,
  opacity: number = 0.98,
  blending: THREE.Blending = THREE.NormalBlending
) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: ringTex },
      uColor: { value: new THREE.Color(baseColor) },
      uPlanetCenter: { value: new THREE.Vector3() },
      uPlanetRadius: { value: planetRadius },
      uOpacity: { value: opacity },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uColor;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec4 texColor = texture2D(uMap, vUv);
        if (texColor.a < 0.005) discard;

        // Vector from planet center to this point on the ring
        vec3 r = vWorldPos - uPlanetCenter;
        float rLen = length(r);
        if (rLen < 0.001) discard;

        // Direction from planet towards the central Sun at (0, 0, 0)
        vec3 sunDir = normalize(-uPlanetCenter);

        // Angle relative to Sun direction (1.0 = facing Sun, -1.0 = away from Sun)
        // Angle relative to Sun direction (1.0 = facing Sun, -1.0 = away from Sun)
        float sunDot = dot(r / rLen, sunDir);

        // Cylindrical shadow cast by the planet globe onto the rings behind itself (along -sunDir)
        float distAlongShadow = dot(r, -sunDir);
        vec3 perpVec = r - (-sunDir * distAlongShadow);
        float perpDist = length(perpVec);
        float inShadowCone = (distAlongShadow > 0.0)
          ? smoothstep(uPlanetRadius * 0.94, uPlanetRadius * 1.08, perpDist)
          : 1.0;

        // Realistic planetary globe shadow penumbra (drops deeply to 0.12 in shadow)
        float shadow = mix(0.12, 1.0, inShadowCone);

        // Authentic astronomical day-to-night lighting across the ring:
        // Sunlit side is 1.0 (bright, radiant ice), night side is 0.22 (dark, elegant night-side ice)
        float dayFactor = smoothstep(-0.45, 0.45, sunDot);
        float ringDayLight = mix(0.22, 1.0, dayFactor);
        float illumination = ringDayLight * shadow;

        vec3 finalColor = texColor.rgb * uColor * illumination;
        gl_FragColor = vec4(finalColor, texColor.a * uOpacity);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending,
  });
}

// Camera Stabilization Constants (Damping ~0.05 @60Hz, Clamped Polar & Zoom, Pan Disabled)
const MIN_ZOOM = 0.65;
const MAX_ZOOM = 1.75;
const MIN_POLAR_ANGLE = THREE.MathUtils.degToRad(25);
const MAX_POLAR_ANGLE = THREE.MathUtils.degToRad(78);
const NEPTUNE_MAX_POLAR_ANGLE = THREE.MathUtils.degToRad(82);
const MAX_ORBIT_YAW = 1.35;
const MAX_ORBIT_PITCH_OFFSET = 0.65;
const ROTATE_SENSITIVITY_YAW = 0.0024;
const ROTATE_SENSITIVITY_PITCH = 0.0020;
const DAMPING_RATE = 3.5; // 1 - exp(-3.5 * 0.0166) ≈ 0.056 dampingFactor at 60Hz

function easeOutCubic(t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  return 1 - Math.pow(1 - clamped, 3);
}

interface SolarSystemCanvasProps {
  scrollProgress: number;
  activeStage: number; // 0: Overview, 1: Sun, 2..9: Planets, 10: Final Panorama
  onSelectStage?: (stageIdx: number) => void;
  isPaused?: boolean;
  speedMultiplier?: number;
}

function SolarSystemCanvas({
  scrollProgress,
  activeStage,
  onSelectStage,
  isPaused: externalPaused,
  speedMultiplier: externalSpeed,
}: SolarSystemCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const effectivePaused = Boolean(externalPaused);
  const effectiveSpeed = externalSpeed !== undefined ? externalSpeed : 1.0;

  const speedRef = useRef(1.0);
  const pausedRef = useRef(false);
  const scrollProgressRef = useRef(0);
  const prevStageRef = useRef(activeStage);
  const onSelectStageRef = useRef(onSelectStage);

  useEffect(() => {
    onSelectStageRef.current = onSelectStage;
  }, [onSelectStage]);

  // Interactive Orbit & Zoom Controls (Minimalist, Clamped & Smoothly Damped; Pan disabled)
  const targetZoomRef = useRef(1.0);
  const targetOrbitYawRef = useRef(0);
  const targetOrbitPitchRef = useRef(0);
  const [, setShowHint] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const handleZoomIn = () => {
    sound.playClick();
    targetZoomRef.current = Math.max(targetZoomRef.current * 0.85, MIN_ZOOM);
    setShowHint(false);
  };

  const handleZoomOut = () => {
    sound.playClick();
    targetZoomRef.current = Math.min(targetZoomRef.current * 1.18, MAX_ZOOM);
    setShowHint(false);
  };

  const handleResetView = () => {
    sound.playClick();
    targetZoomRef.current = 1.0;
    targetOrbitYawRef.current = 0;
    targetOrbitPitchRef.current = 0;
  };

  useEffect(() => {
    if (prevStageRef.current === activeStage) return;
    prevStageRef.current = activeStage;

    // Smoothly return to ideal framing when Overview or another stage is selected
    if (activeStage === 0 || activeStage === 10) {
      targetZoomRef.current = 1.0;
      targetOrbitYawRef.current = 0;
      targetOrbitPitchRef.current = 0;
    } else {
      targetZoomRef.current = 1.0;
      targetOrbitYawRef.current *= 0.25;
      targetOrbitPitchRef.current *= 0.25;
    }
  }, [activeStage]);

  useEffect(() => {
    speedRef.current = effectiveSpeed;
  }, [effectiveSpeed]);

  useEffect(() => {
    pausedRef.current = effectivePaused;
  }, [effectivePaused]);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let isDisposed = false;
    let isVisible = true;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.008);
    const textureLoader = new THREE.TextureLoader();

    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(width, 1) / Math.max(height, 1),
      0.1,
      1000
    );

    // Initial Overview Position (offset so Sun sits gracefully on the right at ~75%, giving room to hero text)
    const defaultCamPos = new THREE.Vector3(-20, 24, 52);
    const defaultLookAt = new THREE.Vector3(-17, 0, 0);

    camera.position.copy(defaultCamPos);
    camera.lookAt(defaultLookAt);

    const targetCamPos = new THREE.Vector3().copy(defaultCamPos);
    const targetLookAt = new THREE.Vector3().copy(defaultLookAt);
    const currentLookAt = new THREE.Vector3().copy(defaultLookAt);

    // Renderer (guarded against disabled/unsupported WebGL contexts)
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        precision: "highp",
        stencil: false,
        depth: true,
      });
    } catch {
      queueMicrotask(() => {
        if (!isDisposed) setWebglFailed(true);
      });
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setClearColor(0x05070d, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const canvasElement = renderer.domElement;
    canvasElement.className = "w-full h-full block";
    container.appendChild(canvasElement);

    const createdGeometries: THREE.BufferGeometry[] = [];
    const createdMaterials: THREE.Material[] = [];
    const createdTextures: THREE.Texture[] = [];
    const clickableObjects: THREE.Object3D[] = [];

    // Context Lost / Restored
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(animationFrameId);
    };

    const handleContextRestored = () => {
      if (!isDisposed && isVisible) {
        cancelAnimationFrame(animationFrameId);
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    canvasElement.addEventListener("webglcontextlost", handleContextLost, false);
    canvasElement.addEventListener("webglcontextrestored", handleContextRestored, false);

    // Lighting: Clean cosmic dark slate ambient fill so shadows maintain realistic planetary night-side terminator
    const ambientLight = new THREE.AmbientLight(0x1a2236, 0.55);
    scene.add(ambientLight);

    // 2. Solar System Group with 28° Orbital Pitch & Slight Yaw
    const planetarySystemGroup = new THREE.Group();
    planetarySystemGroup.rotation.x = THREE.MathUtils.degToRad(28);
    planetarySystemGroup.rotation.y = THREE.MathUtils.degToRad(-10);
    planetarySystemGroup.rotation.z = THREE.MathUtils.degToRad(3);
    scene.add(planetarySystemGroup);

    // Physically aligned central Solar point lights inside planetary local frame producing realistic terminator shadows
    // 1. Broad-spectrum warm natural sunlight illuminating full color spectrum of all planets
    const sunLight = new THREE.PointLight(0xfffaea, 55.0, 1200, 0.45);
    sunLight.position.set(0, 0, 0);
    planetarySystemGroup.add(sunLight);

    // 2. Warm chromospheric flare light from inner corona
    const sunWarmLight = new THREE.PointLight(0xff6611, 26.0, 700, 0.50);
    sunWarmLight.position.set(0, 0, 0);
    planetarySystemGroup.add(sunWarmLight);

    // =========================================================================
    // SPACETIME GRAVITATIONAL GRID (CURVILINEAR FABRIC WITH DEEP SUN DIP)
    // - Smooth gravitational depression directly underneath the Sun
    // =========================================================================
    // SPACETIME GRAVITATIONAL GRID (CLEAN CURVED FABRIC WITH HOLE UNDER SUN)
    // - Smooth gravitational depression directly underneath the Sun
    // - Vertices under Sun radius (r < 4.2) dip deep into the abyss so NO
    //   wireframe lines ever cut across or intersect the Sun sphere
    // =========================================================================
    // =========================================================================
    // SPACETIME GRAVITATIONAL GRID (FULL-WIDTH COSMIC FABRIC WITH DEEP SUN DIP)
    // - Encloses full viewport (380x380) accommodating expanded planetary orbits
    // - Dark, subtle, elegant wireframe
    // =========================================================================
    const GRID_SIZE = 380;
    const GRID_SEGS = 48;
    const gridGeo = new THREE.PlaneGeometry(GRID_SIZE, GRID_SIZE, GRID_SEGS, GRID_SEGS);
    gridGeo.rotateX(-Math.PI / 2);

    const posAttr = gridGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const r = Math.sqrt(x * x + z * z);
      // Smooth continuous gravitational well without abrupt cliff drop
      const dip = (-8.2 / (1.0 + Math.pow(r / 7.8, 1.9))) * Math.exp(-r / 75.0) - 0.25;
      posAttr.setY(i, dip);
    }
    gridGeo.computeVertexNormals();

    const gridMat = new THREE.MeshBasicMaterial({
      wireframe: true,
      color: 0x162c46, // Dark, sophisticated cosmic slate navy
      transparent: true,
      opacity: 0.28,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });
    const spacetimeGrid = new THREE.Mesh(gridGeo, gridMat);
    spacetimeGrid.position.set(-6, -3.2, 0);
    planetarySystemGroup.add(spacetimeGrid);
    createdGeometries.push(gridGeo);
    createdMaterials.push(gridMat);

    // =========================================================================
    // PHOTOREALISTIC BLAZING FIERY RED SUN (MATCHING REFERENCE IMAGE 2)
    // 1. Smooth Photosphere Core: high-density smooth sphere (Radius 6.8, 64x64)
    // 2. Volumetric Atmosphere / Rim Glow: Camera-facing billboard quad (32x32)
    // 3. Volumetric Outer Corona: Expansive soft cosmic solar wind halo (44x44)
    // 4. Vibrant Radiant Solar Aura Sprites
    // =========================================================================
    const sunGroup = new THREE.Group();
    planetarySystemGroup.add(sunGroup);

    // Authentic NASA SDO 304 Extreme Ultraviolet Solar Map
    const sunTex = textureLoader.load("/textures/sun.jpg");
    sunTex.colorSpace = THREE.SRGBColorSpace;
    sunTex.wrapS = THREE.RepeatWrapping;
    sunTex.wrapT = THREE.ClampToEdgeWrapping;
    createdTextures.push(sunTex);

    // 1. Photosphere Sphere (Radius 6.8, 64x64 smooth segments)
    const sunCoreGeo = new THREE.SphereGeometry(6.8, 64, 64);
    const sunShaderMat = createRealisticSunMaterial({ sunMap: sunTex });
    createdGeometries.push(sunCoreGeo);
    createdMaterials.push(sunShaderMat);

    const sunCoreMesh = new THREE.Mesh(sunCoreGeo, sunShaderMat);
    sunCoreMesh.userData = { stageIdx: 1, name: "Sun" };
    sunGroup.add(sunCoreMesh);
    clickableObjects.push(sunCoreMesh);

    // 2. Crown of Fire & Erupting Prominence Billboard Quad (32x32)
    const sunAtmosphereGeo = new THREE.PlaneGeometry(32, 32);
    const sunAtmosphereMat = createSunAtmosphereMaterial();
    createdGeometries.push(sunAtmosphereGeo);
    createdMaterials.push(sunAtmosphereMat);

    const sunAtmosphereMesh = new THREE.Mesh(sunAtmosphereGeo, sunAtmosphereMat);
    sunAtmosphereMesh.renderOrder = 15;
    sunGroup.add(sunAtmosphereMesh);

    // 3. Volumetric Outer Corona Halo Quad (44x44)
    const sunOuterCoronaGeo = new THREE.PlaneGeometry(44, 44);
    const sunOuterCoronaMat = createSunOuterCoronaMaterial();
    createdGeometries.push(sunOuterCoronaGeo);
    createdMaterials.push(sunOuterCoronaMat);

    const sunOuterCoronaMesh = new THREE.Mesh(sunOuterCoronaGeo, sunOuterCoronaMat);
    sunOuterCoronaMesh.renderOrder = 11;
    sunGroup.add(sunOuterCoronaMesh);

    // 4. Radiant Solar Aura & Coronal Streamer Sprites (Warm radiant star illumination)
    const sunRadialTex = createSunRadialGlowTexture();
    createdTextures.push(sunRadialTex);

    const sunRadialMat = new THREE.SpriteMaterial({
      map: sunRadialTex,
      color: 0xff4400,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.22,
    });
    createdMaterials.push(sunRadialMat);

    const sunRadialSprite = new THREE.Sprite(sunRadialMat);
    sunRadialSprite.scale.set(30.0, 30.0, 1);
    sunGroup.add(sunRadialSprite);

    const sunOuterSpriteMat = new THREE.SpriteMaterial({
      map: sunRadialTex,
      color: 0xcc2200,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.14,
    });
    createdMaterials.push(sunOuterSpriteMat);

    const sunOuterSprite = new THREE.Sprite(sunOuterSpriteMat);
    sunOuterSprite.scale.set(44.0, 44.0, 1);
    sunGroup.add(sunOuterSprite);

    // 3. Dense Cosmic Starfield & Ethereal Deep-Space Nebula Clouds
    // Procedural glowing round star particle texture
    const starCanvas = document.createElement("canvas");
    starCanvas.width = 32;
    starCanvas.height = 32;
    const starCtx = starCanvas.getContext("2d")!;
    const starGrad = starCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    starGrad.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
    starGrad.addColorStop(0.2, "rgba(235, 248, 255, 0.9)");
    starGrad.addColorStop(0.5, "rgba(125, 211, 252, 0.35)");
    starGrad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    starCtx.fillStyle = starGrad;
    starCtx.fillRect(0, 0, 32, 32);
    const starTex = new THREE.CanvasTexture(starCanvas);
    starTex.colorSpace = THREE.SRGBColorSpace;
    createdTextures.push(starTex);

    // Deep Space Cosmic Nebula Dust Clouds Texture
    const nebulaCanvas = document.createElement("canvas");
    nebulaCanvas.width = 128;
    nebulaCanvas.height = 128;
    const nebCtx = nebulaCanvas.getContext("2d")!;
    const nebGrad = nebCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    nebGrad.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
    nebGrad.addColorStop(0.25, "rgba(255, 255, 255, 0.5)");
    nebGrad.addColorStop(0.65, "rgba(255, 255, 255, 0.12)");
    nebGrad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    nebCtx.fillStyle = nebGrad;
    nebCtx.fillRect(0, 0, 128, 128);
    const nebulaTex = new THREE.CanvasTexture(nebulaCanvas);
    nebulaTex.colorSpace = THREE.SRGBColorSpace;
    createdTextures.push(nebulaTex);

    // 55 Expansive Cosmic Nebula Dust Clouds (Milky Way Stardust filaments)
    const nebulaColors = [
      new THREE.Color(0x38bdf8), // Cyan stardust
      new THREE.Color(0x6366f1), // Deep indigo
      new THREE.Color(0x8b5cf6), // Royal violet
      new THREE.Color(0xd946ef), // Cosmic magenta
      new THREE.Color(0x0ea5e9), // Deep sky blue
    ];
    const nebulaCount = 55;
    const nebulaGroup = new THREE.Group();
    scene.add(nebulaGroup);

    for (let i = 0; i < nebulaCount; i++) {
      const col = nebulaColors[i % nebulaColors.length];
      const nebMat = new THREE.SpriteMaterial({
        map: nebulaTex,
        color: col,
        transparent: true,
        opacity: 0.14 + Math.random() * 0.12,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      });
      createdMaterials.push(nebMat);

      const sprite = new THREE.Sprite(nebMat);
      const dist = 280 + Math.random() * 180;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      sprite.position.set(
        dist * Math.sin(phi) * Math.cos(theta),
        dist * Math.sin(phi) * Math.sin(theta) * 0.6,
        dist * Math.cos(phi)
      );
      const scale = 80 + Math.random() * 90;
      sprite.scale.set(scale, scale, 1);
      nebulaGroup.add(sprite);
    }

    // Dense High-Fidelity Cosmic Starfield (3,200 stars)
    const starCount = 3200;
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const colorPalette = [
      new THREE.Color(0xffffff), // Diamond white
      new THREE.Color(0xbae6fd), // Pale sky cyan
      new THREE.Color(0x7dd3fc), // Radiant cyan
      new THREE.Color(0xd8b4fe), // Lavender violet
      new THREE.Color(0xfef08a), // Golden dwarf
      new THREE.Color(0xfecdd3), // Rose stardust
    ];

    for (let i = 0; i < starCount; i++) {
      const radius = 220 + Math.random() * 260;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      starPos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = radius * Math.cos(phi);

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      const lum = 0.55 + Math.random() * 0.45;
      starColors[i * 3] = c.r * lum;
      starColors[i * 3 + 1] = c.g * lum;
      starColors[i * 3 + 2] = c.b * lum;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 2.2,
      map: starTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false, // Stars shine across the infinite universe, never obscured by local fog
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);
    createdGeometries.push(starGeo);
    createdMaterials.push(starMat);

    // Prominent Luminous Navigation Stars (350 larger, sparkling stellar beacons)
    const beaconCount = 350;
    const beaconPos = new Float32Array(beaconCount * 3);
    const beaconColors = new Float32Array(beaconCount * 3);

    for (let i = 0; i < beaconCount; i++) {
      const radius = 200 + Math.random() * 240;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      beaconPos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      beaconPos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      beaconPos[i * 3 + 2] = radius * Math.cos(phi);

      const c = colorPalette[i % colorPalette.length];
      beaconColors[i * 3] = c.r;
      beaconColors[i * 3 + 1] = c.g;
      beaconColors[i * 3 + 2] = c.b;
    }

    const beaconGeo = new THREE.BufferGeometry();
    beaconGeo.setAttribute("position", new THREE.BufferAttribute(beaconPos, 3));
    beaconGeo.setAttribute("color", new THREE.BufferAttribute(beaconColors, 3));
    const beaconMat = new THREE.PointsMaterial({
      size: 4.8,
      map: starTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const beaconPoints = new THREE.Points(beaconGeo, beaconMat);
    scene.add(beaconPoints);
    createdGeometries.push(beaconGeo);
    createdMaterials.push(beaconMat);

    // Asteroid Belt scattered between Mars (45 AU) and Jupiter (78 AU)
    const asteroidCount = 450;
    const asteroidPos = new Float32Array(asteroidCount * 3);
    for (let i = 0; i < asteroidCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const d = 66.0 + Math.random() * 10.0;
      const h = (Math.random() - 0.5) * 1.8;
      asteroidPos[i * 3] = Math.cos(angle) * d;
      asteroidPos[i * 3 + 1] = h;
      asteroidPos[i * 3 + 2] = Math.sin(angle) * d;
    }
    const asteroidGeo = new THREE.BufferGeometry();
    asteroidGeo.setAttribute("position", new THREE.BufferAttribute(asteroidPos, 3));
    const asteroidMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.32,
      transparent: true,
      opacity: 0.65,
    });
    const asteroidBelt = new THREE.Points(asteroidGeo, asteroidMat);
    planetarySystemGroup.add(asteroidBelt);
    createdGeometries.push(asteroidGeo);
    createdMaterials.push(asteroidMat);

    // =========================================================================
    // REQUIREMENT 3: DELICATE FRESNEL SCATTERING & SLEEK GRADIENT TRAILS
    // - NO thick solid bright cyan ring on Earth
    // - Refined aerodynamic motion wake
    // =========================================================================
    const TRAIL_SEGMENTS = 36;
    const TRAIL_ARC = THREE.MathUtils.degToRad(38);

    interface PlanetRuntime {
      data: PlanetData;
      pivot: THREE.Group;
      bodyMesh: THREE.Mesh;
      axialGroup: THREE.Group;
      atmosphereGlow?: THREE.Mesh;
      cloudsMesh?: THREE.Mesh;
      ringMesh?: THREE.Mesh;
      moonPivot?: THREE.Group;
      moonMesh?: THREE.Mesh;
      trailMesh: THREE.Mesh;
      angle: number;
    }

    const planetRuntimes: PlanetRuntime[] = [];

    const trailVertexShader = `
      attribute float aProgress;
      varying float vProgress;
      void main() {
        vProgress = aProgress;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const trailFragmentShader = `
      uniform vec3 uColor;
      varying float vProgress;
      void main() {
        float alpha = pow(vProgress, 1.6) * 0.55;
        vec3 vibrantColor = mix(uColor, vec3(1.0, 1.0, 1.0), pow(vProgress, 3.5) * 0.6);
        gl_FragColor = vec4(vibrantColor, alpha);
      }
    `;

    const orbitMaterials: THREE.LineBasicMaterial[] = [];

    SOLAR_PLANETS.forEach((planet, index) => {
      // Crisp Concentric Orbit Rings (opacity ~0.35)
      const orbitCurve = new THREE.EllipseCurve(
        0, 0,
        planet.dist, planet.dist,
        0, 2 * Math.PI,
        false, 0
      );
      const points = orbitCurve.getPoints(128);
      const points3D = points.map((p) => new THREE.Vector3(p.x, 0, p.y));
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(points3D);
      const orbitMat = new THREE.LineBasicMaterial({
        color: 0xdbeafe,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
      });
      const orbitLine = new THREE.LineLoop(orbitGeo, orbitMat);
      planetarySystemGroup.add(orbitLine);
      createdGeometries.push(orbitGeo);
      createdMaterials.push(orbitMat);
      orbitMaterials.push(orbitMat);

      // Sleek dynamic gradient wake trail (Pre-calculated static arc in local space)
      const trailGeo = new THREE.BufferGeometry();
      const vertexCount = (TRAIL_SEGMENTS + 1) * 2;
      const positions = new Float32Array(vertexCount * 3);
      const progressAttr = new Float32Array(vertexCount);
      const indices: number[] = [];

      const R = planet.dist;
      const maxW = planet.radius * 0.30;

      for (let i = 0; i <= TRAIL_SEGMENTS; i++) {
        const t = i / TRAIL_SEGMENTS;
        progressAttr[i * 2] = t;
        progressAttr[i * 2 + 1] = t;

        const segAngle = -(1.0 - t) * TRAIL_ARC;
        const w = 0.012 + Math.pow(t, 2.0) * maxW;
        const cosA = Math.cos(segAngle);
        const sinA = Math.sin(segAngle);

        const idxInner = i * 6;
        const idxOuter = i * 6 + 3;

        positions[idxInner] = (R - w) * cosA;
        positions[idxInner + 1] = 0;
        positions[idxInner + 2] = (R - w) * sinA;

        positions[idxOuter] = (R + w) * cosA;
        positions[idxOuter + 1] = 0;
        positions[idxOuter + 2] = (R + w) * sinA;

        if (i < TRAIL_SEGMENTS) {
          const base = i * 2;
          indices.push(base, base + 1, base + 2);
          indices.push(base + 1, base + 3, base + 2);
        }
      }

      trailGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      trailGeo.setAttribute("aProgress", new THREE.BufferAttribute(progressAttr, 1));
      trailGeo.setIndex(indices);

      const trailMat = new THREE.ShaderMaterial({
        vertexShader: trailVertexShader,
        fragmentShader: trailFragmentShader,
        uniforms: {
          uColor: { value: new THREE.Color(planet.color) },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });

      const trailMesh = new THREE.Mesh(trailGeo, trailMat);
      planetarySystemGroup.add(trailMesh);
      createdGeometries.push(trailGeo);
      createdMaterials.push(trailMat);

      // Orbit Pivot & Axial Tilt
      const pivot = new THREE.Group();
      planetarySystemGroup.add(pivot);

      const axialGroup = new THREE.Group();
      axialGroup.position.set(planet.dist, 0, 0);
      axialGroup.rotation.z = planet.axialTilt;
      pivot.add(axialGroup);

      // Texture Assignment matching User Reference Diagram
      let planetTex: THREE.Texture;

      if (planet.name === "Mercury") {
        planetTex = textureLoader.load("/textures/mercury.jpg");
      } else if (planet.name === "Venus") {
        planetTex = textureLoader.load("/textures/venus.jpg");
      } else if (planet.name.includes("Earth")) {
        planetTex = textureLoader.load("/textures/earth.jpg");
      } else if (planet.name === "Mars") {
        planetTex = textureLoader.load("/textures/mars.jpg");
      } else if (planet.name === "Jupiter") {
        planetTex = textureLoader.load("/textures/jupiter.jpg");
      } else if (planet.name === "Saturn") {
        planetTex = textureLoader.load("/textures/saturn.jpg");
      } else if (planet.name === "Uranus") {
        planetTex = createUranusTexture();
      } else {
        planetTex = textureLoader.load("/textures/neptune.jpg");
      }
      planetTex.colorSpace = THREE.SRGBColorSpace;
      planetTex.wrapS = THREE.RepeatWrapping;
      planetTex.wrapT = THREE.ClampToEdgeWrapping;
      createdTextures.push(planetTex);

      const isNeptune = planet.name === "Neptune";
      const isUranus = planet.name === "Uranus";
      const isEarth = planet.name.includes("Earth");
      const isSaturn = planet.name === "Saturn";
      const isMercury = planet.name === "Mercury";
      const isVenus = planet.name === "Venus";
      const isMars = planet.name === "Mars";
      const isJupiter = planet.name === "Jupiter";

      const bodyMat = new THREE.MeshStandardMaterial({
        map: planetTex,
        roughness: isMercury
          ? 0.92
          : isVenus
          ? 0.88
          : isEarth
          ? 0.38
          : isMars
          ? 0.88
          : isJupiter
          ? 0.78
          : isSaturn
          ? 0.75
          : isUranus
          ? 0.82
          : isNeptune
          ? 0.88
          : 0.75,
        metalness: 0.0,
      });
      createdMaterials.push(bodyMat);

      // Unified Night-Side Standard: Visibly dark ("ko'rinadigan qoraroq") across all 8 planets
      // Calibrated to uniform ~12-14% night-side luminance with zero pitch-black voids and zero glowing hotspots
      if (isEarth) {
        const earthLightsTex = textureLoader.load("/textures/earth_lights.png");
        earthLightsTex.colorSpace = THREE.SRGBColorSpace;
        createdTextures.push(earthLightsTex);

        bodyMat.emissiveMap = earthLightsTex;
        bodyMat.emissive = new THREE.Color(0xffe290);
        bodyMat.emissiveIntensity = 0.58; // Warm golden city clusters visible on dark hemisphere
      } else if (isSaturn) {
        bodyMat.emissive = new THREE.Color(0x34220e);
        bodyMat.emissiveIntensity = 0.38;
      } else if (isJupiter) {
        bodyMat.emissive = new THREE.Color(0x322216);
        bodyMat.emissiveIntensity = 0.42;
      } else if (isUranus) {
        // Deep starlit icy cyan (calibrated: stops Uranus from being neon-bright)
        bodyMat.emissive = new THREE.Color(0x051a24);
        bodyMat.emissiveIntensity = 0.32;
      } else if (isNeptune) {
        // Deep starlit navy cobalt (visibly dark, authentic Voyager 2 profile)
        bodyMat.emissive = new THREE.Color(0x08162c);
        bodyMat.emissiveIntensity = 0.35;
      } else if (isMars) {
        bodyMat.emissive = new THREE.Color(0x35160c);
        bodyMat.emissiveIntensity = 0.38;
      } else if (isVenus) {
        bodyMat.emissive = new THREE.Color(0x302518);
        bodyMat.emissiveIntensity = 0.36;
      } else if (isMercury) {
        bodyMat.emissive = new THREE.Color(0x242428);
        bodyMat.emissiveIntensity = 0.36;
      }

      const bodyGeo = new THREE.SphereGeometry(planet.radius, 44, 44);
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bodyMesh.userData = { stageIdx: index + 2, name: planet.name };
      clickableObjects.push(bodyMesh);
      if (isNeptune) {
        bodyMesh.rotation.y = 1.85; // Initial rotation displays the Great Dark Spot & companion cirrus clouds directly
      }
      axialGroup.add(bodyMesh);
      createdGeometries.push(bodyGeo);

      // Subtle Atmospheric Fresnel Horizon Rim (Restrained intensity so night side stays dark)
      let atmosphereGlow: THREE.Mesh | undefined;
      if (isEarth) {
        const atmosMat = createAtmosphereMaterial(0x38bdf8, 0.30);
        createdMaterials.push(atmosMat);

        const atmosGeo = new THREE.SphereGeometry(planet.radius * 1.012, 36, 36);
        atmosphereGlow = new THREE.Mesh(atmosGeo, atmosMat);
        axialGroup.add(atmosphereGlow);
        createdGeometries.push(atmosGeo);
      } else if (isMars) {
        const atmosMat = createAtmosphereMaterial(0xf97316, 0.16);
        createdMaterials.push(atmosMat);

        const atmosGeo = new THREE.SphereGeometry(planet.radius * 1.010, 36, 36);
        atmosphereGlow = new THREE.Mesh(atmosGeo, atmosMat);
        axialGroup.add(atmosphereGlow);
        createdGeometries.push(atmosGeo);
      } else if (isUranus) {
        // Delicate pale cyan halo (calibrated down from 0.45 to prevent night-side glow)
        const atmosMat = createAtmosphereMaterial(0x7dd3fc, 0.18);
        createdMaterials.push(atmosMat);

        const atmosGeo = new THREE.SphereGeometry(planet.radius * 1.012, 36, 36);
        atmosphereGlow = new THREE.Mesh(atmosGeo, atmosMat);
        axialGroup.add(atmosphereGlow);
        createdGeometries.push(atmosGeo);
      } else if (isNeptune) {
        // Delicate deep azure horizon rim (calibrated down from 0.40)
        const atmosMat = createAtmosphereMaterial(0x2563eb, 0.20);
        createdMaterials.push(atmosMat);

        const atmosGeo = new THREE.SphereGeometry(planet.radius * 1.010, 36, 36);
        atmosphereGlow = new THREE.Mesh(atmosGeo, atmosMat);
        axialGroup.add(atmosphereGlow);
        createdGeometries.push(atmosGeo);
      }

      // Earth Dynamic Clouds Layer (Authentic NASA Cloud Cover)
      let cloudsMesh: THREE.Mesh | undefined;
      if (planet.name.includes("Earth")) {
        const earthCloudsTex = textureLoader.load("/textures/earth_clouds.png");
        earthCloudsTex.colorSpace = THREE.SRGBColorSpace;
        createdTextures.push(earthCloudsTex);

        const cloudsMat = new THREE.MeshStandardMaterial({
          map: earthCloudsTex,
          transparent: true,
          opacity: 0.88,
          blending: THREE.AdditiveBlending,
        });
        createdMaterials.push(cloudsMat);

        const cloudsGeo = new THREE.SphereGeometry(planet.radius * 1.025, 40, 40);
        cloudsMesh = new THREE.Mesh(cloudsGeo, cloudsMat);
        axialGroup.add(cloudsMesh);
        createdGeometries.push(cloudsGeo);
      }

      // Planetary Rings: Saturn (Golden Ice Dust) & Uranus (Concentric Silver/Cyan Ice Bands)
      let ringMesh: THREE.Mesh | undefined;
      if (planet.hasRing) {
        let ringTex: THREE.Texture;
        let innerR: number;
        let outerR: number;

        if (planet.name === "Saturn") {
          ringTex = textureLoader.load("/textures/saturn_ring.png");
          ringTex.minFilter = THREE.LinearMipmapLinearFilter;
          ringTex.magFilter = THREE.LinearFilter;
          ringTex.generateMipmaps = true;
          innerR = planet.radius * 1.25;
          outerR = planet.radius * 2.36;
        } else {
          // Uranus Ring matching Reference Diagram & AGENTS.md: delicate luminous icy ringlets
          ringTex = createUranusRingTexture();
          innerR = planet.radius * 1.35;
          outerR = planet.radius * 2.05;
        }
        ringTex.colorSpace = THREE.SRGBColorSpace;
        createdTextures.push(ringTex);

        const isUranusRing = planet.name === "Uranus";
        const ringMat = createPlanetaryRingMaterial(
          ringTex,
          isUranusRing ? 0x7dd3fc : 0xfff3cf,
          planet.radius,
          isUranusRing ? 0.85 : 0.98,
          isUranusRing ? THREE.AdditiveBlending : THREE.NormalBlending
        );
        createdMaterials.push(ringMat);

        const ringGeo = new THREE.RingGeometry(innerR, outerR, 256);
        const ringPosAttr = ringGeo.attributes.position;
        const ringUvAttr = ringGeo.attributes.uv;
        for (let i = 0; i < ringPosAttr.count; i++) {
          const x = ringPosAttr.getX(i);
          const y = ringPosAttr.getY(i);
          const d = Math.sqrt(x * x + y * y);
          const u = (d - innerR) / (outerR - innerR);
          ringUvAttr.setXY(i, u, 0.5);
        }
        ringUvAttr.needsUpdate = true;

        ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.renderOrder = 2;
        axialGroup.add(ringMesh);
        createdGeometries.push(ringGeo);

        const initRingPos = new THREE.Vector3();
        bodyMesh.getWorldPosition(initRingPos);
        ringMat.uniforms.uPlanetCenter.value.copy(initRingPos);
      }

      // Luna Moon (NASA Lunar Mosaic)
      let moonPivot: THREE.Group | undefined;
      let moonMesh: THREE.Mesh | undefined;
      if (planet.hasMoon) {
        moonPivot = new THREE.Group();
        axialGroup.add(moonPivot);

        const moonTex = textureLoader.load("/textures/moon.jpg");
        moonTex.colorSpace = THREE.SRGBColorSpace;
        createdTextures.push(moonTex);

        const moonMat = new THREE.MeshStandardMaterial({
          map: moonTex,
          roughness: 0.85,
        });
        createdMaterials.push(moonMat);

        const moonGeo = new THREE.SphereGeometry(0.16, 24, 24);
        moonMesh = new THREE.Mesh(moonGeo, moonMat);
        moonMesh.position.set(1.4, 0, 0);
        moonPivot.add(moonMesh);
        createdGeometries.push(moonGeo);
      }

      // Harmonious natural orbital distribution around 360 deg to prevent stacking/crowding
      const PLANET_ANGLES = [0.8, 2.1, 3.8, 5.2, 1.2, 2.7, 4.3, 5.9];
      const initialAngle = PLANET_ANGLES[index % PLANET_ANGLES.length];

      planetRuntimes.push({
        data: planet,
        pivot,
        bodyMesh,
        axialGroup,
        atmosphereGlow,
        cloudsMesh,
        ringMesh,
        moonPivot,
        moonMesh,
        trailMesh,
        angle: initialAngle,
      });
    });

    // 5. Mouse Parallax & Interactive Orbit/Zoom Controls (Pan disabled)
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.targetX = normX * 0.85;
      mouse.targetY = normY * 0.55;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Interactive Drag-to-Orbit, 3D Raycast Click, & Wheel/Pinch-to-Zoom (enablePan = false)
    canvasElement.style.cursor = "grab";
    canvasElement.style.touchAction = "none";

    const raycaster = new THREE.Raycaster();
    const pointerCoords = new THREE.Vector2();

    let isPointerDown = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let pointerStartTime = 0;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let initialPinchDist = -1;
    let initialPinchZoom = 1.0;

    const onPointerDown = (e: PointerEvent) => {
      // Disable right/middle-click pan: only primary left button or touch orbit
      if (e.pointerType === "mouse" && e.button !== 0) return;
      isPointerDown = true;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      pointerStartTime = performance.now();
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
      canvasElement.style.cursor = "grabbing";
      setShowHint(false);
    };

    let lastHoverRaycastTime = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown) {
        const now = performance.now();
        if (now - lastHoverRaycastTime < 65) return;
        lastHoverRaycastTime = now;

        // Hover raycasting to set pointer cursor (throttled ~15Hz)
        const rect = canvasElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointerCoords.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerCoords.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerCoords, camera);
        const hits = raycaster.intersectObjects(clickableObjects, false);
        canvasElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
        return;
      }
      const dx = e.clientX - prevPointerX;
      const dy = e.clientY - prevPointerY;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;

      targetOrbitYawRef.current = THREE.MathUtils.clamp(
        targetOrbitYawRef.current + dx * ROTATE_SENSITIVITY_YAW,
        -MAX_ORBIT_YAW,
        MAX_ORBIT_YAW
      );
      targetOrbitPitchRef.current = THREE.MathUtils.clamp(
        targetOrbitPitchRef.current - dy * ROTATE_SENSITIVITY_PITCH,
        -MAX_ORBIT_PITCH_OFFSET,
        MAX_ORBIT_PITCH_OFFSET
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      canvasElement.style.cursor = "grab";

      const dist = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
      const time = performance.now() - pointerStartTime;
      if (dist < 8 && time < 450) {
        // Direct click without dragging: Raycast to select planet / Sun
        const rect = canvasElement.getBoundingClientRect();
        pointerCoords.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerCoords.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerCoords, camera);
        const intersects = raycaster.intersectObjects(clickableObjects, false);
        if (intersects.length > 0) {
          const stageIdx = intersects[0].object.userData?.stageIdx;
          if (typeof stageIdx === "number") {
            sound.playClick();
            onSelectStageRef.current?.(stageIdx);
          }
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.045 : 0.955;
      targetZoomRef.current = THREE.MathUtils.clamp(
        targetZoomRef.current * factor,
        MIN_ZOOM,
        MAX_ZOOM
      );
      setShowHint(false);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        isPointerDown = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        initialPinchDist = Math.sqrt(dx * dx + dy * dy);
        initialPinchZoom = targetZoomRef.current;
        setShowHint(false);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && initialPinchDist > 0) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const scale = initialPinchDist / Math.max(dist, 1);
        targetZoomRef.current = THREE.MathUtils.clamp(
          initialPinchZoom * scale,
          MIN_ZOOM,
          MAX_ZOOM
        );
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) {
        initialPinchDist = -1;
      }
    };

    canvasElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    canvasElement.addEventListener("wheel", onWheel, { passive: false });
    canvasElement.addEventListener("touchstart", onTouchStart, { passive: true });
    canvasElement.addEventListener("touchmove", onTouchMove, { passive: true });
    canvasElement.addEventListener("touchend", onTouchEnd, { passive: true });

    // 6. Resize & Direct Scroll Listener (100% Zero layout thrashing in animate)
    let cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    let directScrollProgress = 0;

    const handleScrollDirect = () => {
      directScrollProgress = cachedMaxScroll > 0 ? Math.min(Math.max(window.scrollY / cachedMaxScroll, 0), 1) : 0;
    };
    window.addEventListener("scroll", handleScrollDirect, { passive: true });
    handleScrollDirect();

    const handleResize = () => {
      if (!container || isDisposed) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      handleScrollDirect();
      camera.aspect = Math.max(width, 1) / Math.max(height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      cancelAnimationFrame(animationFrameId);
      if (isVisible && !isDisposed) {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // 7. Animation Loop
    let lastTime = performance.now();
    let solarTime = 0;
    let smoothDelta = 0.016;
    let lastOrbitAlpha = -1;
    let smoothProgress = 0;

    let smoothZoom = 1.0;
    let smoothOrbitYaw = 0;
    let smoothOrbitPitch = 0;
    let lastPIndex = -1;

    // Pre-allocated scratch vectors outside animate() to guarantee 0 heap allocations & 0 GC pauses
    const _scratchBodyPos = new THREE.Vector3();
    const _scratchSunDir = new THREE.Vector3();
    const _scratchTangent = new THREE.Vector3();
    const _scratchZero = new THREE.Vector3(0, 0, 0);
    const _scratchCamDir = new THREE.Vector3();
    const _scratchCamRight = new THREE.Vector3();
    const _scratchUp = new THREE.Vector3(0, 1, 0);
    const _scratchCamPos1 = new THREE.Vector3();
    const _scratchLookAt1 = new THREE.Vector3();
    const _scratchCamPos2 = new THREE.Vector3();
    const _scratchLookAt2 = new THREE.Vector3();

    const computePlanetCamera = (
      idx: number,
      outCam: THREE.Vector3,
      outLook: THREE.Vector3,
      orbitOffset: number = 0
    ) => {
      const pr = planetRuntimes[idx];
      if (!pr) return;
      pr.bodyMesh.getWorldPosition(_scratchBodyPos);

      const r = pr.data.radius;
      const planetName = pr.data.name;

      let camDist = r * 3.8 + 2.4;
      if (planetName === "Mercury") camDist = 3.8;
      else if (planetName === "Venus") camDist = 5.0;
      else if (planetName.includes("Earth")) camDist = 5.6;
      else if (planetName === "Mars") camDist = 4.2;
      else if (planetName === "Jupiter") camDist = 11.0;
      else if (planetName === "Saturn") camDist = 11.2;
      else if (planetName === "Uranus") camDist = 7.5;
      else if (planetName === "Neptune") camDist = 7.2;

      let camElev = camDist * 0.44;
      if (planetName === "Neptune") camElev = camDist * 0.14; // Equatorial view matching Voyager 2 Reference Image 2
      else if (planetName === "Uranus") camElev = camDist * 0.22;
      else if (planetName === "Saturn") camElev = camDist * 0.32;

      _scratchSunDir.subVectors(_scratchZero, _scratchBodyPos).normalize();
      _scratchTangent.set(-_scratchSunDir.z, 0, _scratchSunDir.x);

      const totalYaw = orbitOffset + smoothOrbitYaw;
      const cosY = Math.cos(totalYaw);
      const sinY = Math.sin(totalYaw);
      const dirX = _scratchSunDir.x * cosY + _scratchTangent.x * sinY;
      const dirZ = _scratchSunDir.z * cosY + _scratchTangent.z * sinY;
      const tanX = -dirZ;
      const tanZ = dirX;

      const baseTotalDist = Math.hypot(camDist, camElev);
      const basePolar = Math.atan2(camDist, camElev);
      const maxPolar = planetName === "Neptune" ? NEPTUNE_MAX_POLAR_ANGLE : MAX_POLAR_ANGLE;
      const clampedPolar = THREE.MathUtils.clamp(
        basePolar - smoothOrbitPitch,
        MIN_POLAR_ANGLE,
        maxPolar
      );

      const effectiveTotalDist = baseTotalDist * smoothZoom;
      const horizDist = Math.sin(clampedPolar) * effectiveTotalDist;
      const effectiveElev = Math.cos(clampedPolar) * effectiveTotalDist;

      const baseCamX = _scratchBodyPos.x + (dirX * 0.72 + tanX * 0.38) * horizDist;
      const baseCamY = _scratchBodyPos.y + effectiveElev;
      const baseCamZ = _scratchBodyPos.z + (dirZ * 0.72 + tanZ * 0.38) * horizDist;

      _scratchCamDir.set(_scratchBodyPos.x - baseCamX, _scratchBodyPos.y - baseCamY, _scratchBodyPos.z - baseCamZ).normalize();
      _scratchCamRight.crossVectors(_scratchCamDir, _scratchUp).normalize();

      // Keep planet framed gracefully on the right-center, clear of the left-side card
      const rightOffset = horizDist * 0.30;

      outLook.copy(_scratchBodyPos).addScaledVector(_scratchCamRight, -rightOffset);
      outCam.set(
        baseCamX - _scratchCamRight.x * rightOffset + _scratchCamRight.x * (mouse.x * 0.15),
        baseCamY + mouse.y * 0.12,
        baseCamZ - _scratchCamRight.z * rightOffset + _scratchCamRight.z * (mouse.x * 0.15)
      );
    };

    const animate = (now: number) => {
      if (!isVisible || isDisposed) return;
      animationFrameId = requestAnimationFrame(animate);

      // Smooth delta filter to eliminate browser timer vsync cadence jitter (buttery uniform progression)
      const rawDelta = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      smoothDelta += (rawDelta - smoothDelta) * 0.20;
      const delta = smoothDelta;

      // Smooth interactive Orbit and Zoom dampening (dampingFactor ~ 0.055 @ 60Hz)
      const orbitDamp = 1.0 - Math.exp(-DAMPING_RATE * delta);
      smoothZoom += (targetZoomRef.current - smoothZoom) * orbitDamp;
      smoothOrbitYaw += (targetOrbitYawRef.current - smoothOrbitYaw) * orbitDamp;
      smoothOrbitPitch += (targetOrbitPitchRef.current - smoothOrbitPitch) * orbitDamp;

      const effectiveSpeed = pausedRef.current ? 0 : speedRef.current;
      const activeSpeedFactor = effectiveSpeed > 0 ? effectiveSpeed : 0.35;

      // NASA SDO Sun shaders & smooth continuous corona animation (delta-accumulated, zero jumps)
      solarTime += delta * (activeSpeedFactor > 0 ? activeSpeedFactor : 1.0);
      sunShaderMat.uniforms.uTime.value = solarTime;
      sunAtmosphereMat.uniforms.uTime.value = solarTime;
      sunOuterCoronaMat.uniforms.uTime.value = solarTime;

      const rawProgress = scrollProgressRef.current || directScrollProgress;
      smoothProgress += (rawProgress - smoothProgress) * (1.0 - Math.exp(-7.0 * delta));
      const progress = smoothProgress;

      const isFlythroughPlanet = progress >= 0.16 && progress < 0.90;

      // Sun and its fiery licking flame animations always remain visible from all planets
      sunCoreMesh.visible = true;
      sunAtmosphereMesh.visible = true;
      sunOuterCoronaMesh.visible = true;
      sunRadialSprite.visible = true;
      sunOuterSprite.visible = true;

      // Camera-facing alignment for solar fire prominences and corona billboard quads
      sunAtmosphereMesh.lookAt(camera.position);
      sunOuterCoronaMesh.lookAt(camera.position);

      sunCoreMesh.rotation.y += 0.05 * delta * activeSpeedFactor;

      // Soft organic breathing of the velvety crimson chromosphere halo
      sunRadialSprite.material.rotation += 0.04 * delta * activeSpeedFactor;
      const coronaPulse = 24.0 + Math.sin(solarTime * 1.4) * 0.8;
      sunRadialSprite.scale.set(coronaPulse, coronaPulse, 1);

      // Secondary subtle crimson outer aura
      sunOuterSprite.material.rotation -= 0.02 * delta * activeSpeedFactor;
      const outerPulse = 36.0 + Math.cos(solarTime * 0.9) * 1.2;
      sunOuterSprite.scale.set(outerPulse, outerPulse, 1);

      // Asteroid drift
      asteroidBelt.rotation.y += 0.0012 * effectiveSpeed;
      // Deep-space celestial starfield & cosmic nebula drift
      starPoints.rotation.y += 0.00012 * delta;
      beaconPoints.rotation.y += 0.00015 * delta;
      nebulaGroup.rotation.y += 0.00008 * delta;

      // Calculate active flythrough stage
      const planetSpan = (0.90 - 0.16) / SOLAR_PLANETS.length;
      const rawIndex = (progress - 0.16) / planetSpan;
      const pIndex = Math.min(Math.max(Math.floor(rawIndex), 0), SOLAR_PLANETS.length - 1);
      const nextPIndex = Math.min(pIndex + 1, SOLAR_PLANETS.length - 1);
      const stageFrac = Math.min(Math.max(rawIndex - pIndex, 0), 1.0);

      // Re-center target orbit gently when navigating between planets
      if (pIndex !== lastPIndex && stageFrac < 0.20) {
        lastPIndex = pIndex;
        targetOrbitYawRef.current *= 0.5;
        targetOrbitPitchRef.current *= 0.5;
        targetZoomRef.current = 1.0 + (targetZoomRef.current - 1.0) * 0.5;
      }

      // Update Planet Orbits, Rotations & Fading Wake Trails (GPU hardware-rotated with 0 CPU overhead!)
      planetRuntimes.forEach((p, idx) => {
        // In close-up flythrough mode, slow down the focused planet's orbit around the Sun so the camera tracks smoothly with zero jitter
        const isFocused = isFlythroughPlanet && (idx === pIndex || (stageFrac >= 0.65 && idx === nextPIndex));
        const orbitFactor = isFocused ? 0.02 : 1.0;
        p.angle += p.data.speed * 0.12 * delta * effectiveSpeed * orbitFactor;

        const posX = Math.cos(p.angle) * p.data.dist;
        const posZ = Math.sin(p.angle) * p.data.dist;

        p.axialGroup.position.set(posX, 0, posZ);

        if (p.ringMesh && p.ringMesh.material instanceof THREE.ShaderMaterial) {
          p.bodyMesh.getWorldPosition(_scratchBodyPos);
          p.ringMesh.material.uniforms.uPlanetCenter.value.copy(_scratchBodyPos);
        }

        // Smooth, non-strobing axial rotation (0.45 rad/s, 0.12 for Neptune)
        p.bodyMesh.rotation.y += (idx === 7 ? 0.12 : 0.45) * delta * effectiveSpeed;

        if (p.cloudsMesh) {
          p.cloudsMesh.rotation.y += 0.60 * delta * effectiveSpeed;
        }

        if (p.moonPivot && p.moonMesh) {
          p.moonPivot.rotation.y += 1.4 * delta * effectiveSpeed;
        }

        // Hardware-accelerated matrix rotation along orbit circle (100% free on GPU, zero CPU buffer uploads)
        p.trailMesh.rotation.y = -p.angle;
      });

      // Keep both current and upcoming planets visible during transitions for seamless flythrough
      planetRuntimes.forEach((p, idx) => {
        const isTarget =
          idx === pIndex ||
          (stageFrac >= 0.65 && idx === nextPIndex) ||
          (!isFlythroughPlanet && progress >= 0.13 && idx === 0);
        const shouldBeVisible = !isFlythroughPlanet || isTarget;
        p.bodyMesh.visible = shouldBeVisible;
        p.trailMesh.visible = !isFlythroughPlanet;
        if (p.cloudsMesh) p.cloudsMesh.visible = shouldBeVisible;
        if (p.atmosphereGlow) p.atmosphereGlow.visible = shouldBeVisible;
        if (p.ringMesh) p.ringMesh.visible = shouldBeVisible;
        if (p.moonMesh) p.moonMesh.visible = shouldBeVisible;
      });

      // Hide spacetime gravitational grid and orbit guide lines completely during close-up planet flythrough
      spacetimeGrid.visible = !isFlythroughPlanet;

      const targetOrbitAlpha = isFlythroughPlanet ? 0.0 : 0.35;
      if (Math.abs(lastOrbitAlpha - targetOrbitAlpha) > 0.005) {
        lastOrbitAlpha = targetOrbitAlpha;
        for (let i = 0; i < orbitMaterials.length; i++) {
          orbitMaterials[i].opacity = targetOrbitAlpha;
          orbitMaterials[i].visible = !isFlythroughPlanet;
        }
      }

      // =========================================================================
      // SCROLL CAMERA FLOW WITH SEAMLESS CONTINUOUS INTERPOLATION & POLAR CLAMP
      // =========================================================================
      if (progress < 0.06) {
        // Stage 0: Panoramic Overview (Sun framed gracefully on the right)
        const basePolar = Math.atan2(52.08, 24);
        const clampedPolar = THREE.MathUtils.clamp(basePolar - smoothOrbitPitch, MIN_POLAR_ANGLE, MAX_POLAR_ANGLE);
        const totalR = 57.34 * smoothZoom;
        const horizDist = Math.sin(clampedPolar) * totalR;
        const camY = Math.cos(clampedPolar) * totalR;
        const yawAngle = smoothOrbitYaw - 0.0576;

        targetLookAt.set(-17, 0, 0);
        targetCamPos.set(
          -17 + Math.sin(yawAngle) * horizDist + mouse.x * 0.6,
          camY + mouse.y * 0.4,
          Math.cos(yawAngle) * horizDist
        );
      } else if (progress < 0.16) {
        // Stage 1: STEP 01 FOCUSES ON THE SUN (ELEGANT CINEMATIC FRAMING ON THE RIGHT)
        const tSun = (progress - 0.06) / 0.10;
        const basePolar = Math.atan2(29.0, 10.5);
        const clampedPolar = THREE.MathUtils.clamp(basePolar - smoothOrbitPitch, MIN_POLAR_ANGLE, MAX_POLAR_ANGLE);
        const totalR = 30.84 * smoothZoom;
        const horizDist = Math.sin(clampedPolar) * totalR;
        const sunY = Math.cos(clampedPolar) * totalR + mouse.y * 0.25;
        const sunX = -11.5 + Math.sin(smoothOrbitYaw) * horizDist + mouse.x * 0.35;
        const sunZ = Math.cos(smoothOrbitYaw) * horizDist;

        if (tSun > 0.75) {
          // Smooth cubic ease-out blend toward Mercury
          const blendM = (tSun - 0.75) / 0.25;
          const easeM = easeOutCubic(blendM);
          computePlanetCamera(0, _scratchCamPos1, _scratchLookAt1, 0);
          _scratchCamPos2.set(sunX, sunY, sunZ);
          _scratchLookAt2.set(-11.5, 0, 0);
          targetCamPos.lerpVectors(_scratchCamPos2, _scratchCamPos1, easeM);
          targetLookAt.lerpVectors(_scratchLookAt2, _scratchLookAt1, easeM);
        } else {
          targetLookAt.set(-11.5, 0, 0);
          targetCamPos.set(sunX, sunY, sunZ);
        }
      } else if (progress >= 0.90) {
        // Stage 10: Return to Full Panorama
        const basePolar = Math.atan2(56.08, 26);
        const clampedPolar = THREE.MathUtils.clamp(basePolar - smoothOrbitPitch, MIN_POLAR_ANGLE, MAX_POLAR_ANGLE);
        const totalR = 61.81 * smoothZoom;
        const horizDist = Math.sin(clampedPolar) * totalR;
        const camY = Math.cos(clampedPolar) * totalR;
        const yawAngle = smoothOrbitYaw - 0.0535;

        targetLookAt.set(-17, 0, 0);
        targetCamPos.set(
          -17 + Math.sin(yawAngle) * horizDist + mouse.x * 0.6,
          camY + mouse.y * 0.4,
          Math.cos(yawAngle) * horizDist
        );
      } else {
        // Stages 2 to 9: Sequential Flythrough across Mercury to Neptune
        const orbitArc = (stageFrac - 0.30) * 0.30;
        computePlanetCamera(pIndex, _scratchCamPos1, _scratchLookAt1, orbitArc);

        if (stageFrac >= 0.65 && pIndex < SOLAR_PLANETS.length - 1) {
          const transT = (stageFrac - 0.65) / 0.35;
          const easeT = easeOutCubic(transT);
          computePlanetCamera(nextPIndex, _scratchCamPos2, _scratchLookAt2, 0);
          targetCamPos.lerpVectors(_scratchCamPos1, _scratchCamPos2, easeT);
          targetLookAt.lerpVectors(_scratchLookAt1, _scratchLookAt2, easeT);
        } else if (pIndex === SOLAR_PLANETS.length - 1 && stageFrac >= 0.85) {
          // Smooth departure from Neptune into Final Panorama
          const transT = (stageFrac - 0.85) / 0.15;
          const easeT = easeOutCubic(transT);
          _scratchCamPos2.set(-20 + mouse.x * 0.6, 26 + mouse.y * 0.4, 56);
          _scratchLookAt2.set(-17, 0, 0);
          targetCamPos.lerpVectors(_scratchCamPos1, _scratchCamPos2, easeT);
          targetLookAt.lerpVectors(_scratchLookAt1, _scratchLookAt2, easeT);
        } else {
          targetCamPos.copy(_scratchCamPos1);
          targetLookAt.copy(_scratchLookAt1);
        }
      }

      // Frame-rate independent exponential camera dampening (smooth cubic-feel glide)
      const camRate = isFlythroughPlanet ? 7.5 : 5.0;
      const camFactor = 1.0 - Math.exp(-camRate * delta);
      mouse.x += (mouse.targetX - mouse.x) * (1.0 - Math.exp(-5.0 * delta));
      mouse.y += (mouse.targetY - mouse.y) * (1.0 - Math.exp(-5.0 * delta));

      camera.position.lerp(targetCamPos, camFactor);
      currentLookAt.lerp(targetLookAt, camFactor);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", handleScrollDirect);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvasElement.removeEventListener("webglcontextlost", handleContextLost);
      canvasElement.removeEventListener("webglcontextrestored", handleContextRestored);

      canvasElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      canvasElement.removeEventListener("wheel", onWheel);
      canvasElement.removeEventListener("touchstart", onTouchStart);
      canvasElement.removeEventListener("touchmove", onTouchMove);
      canvasElement.removeEventListener("touchend", onTouchEnd);

      createdGeometries.forEach((g) => g.dispose());
      createdMaterials.forEach((m) => m.dispose());
      createdTextures.forEach((t) => t.dispose());
      renderer.dispose();

      if (container.contains(canvasElement)) {
        container.removeChild(canvasElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative w-full h-full min-h-screen overflow-hidden select-none bg-[#05070d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(245,158,11,0.18),rgba(6,182,212,0.08)_45%,transparent_75%)] pointer-events-none" />
        <div className="absolute bottom-6 right-6 z-20 px-3.5 py-2 rounded-xl bg-slate-950/80 border border-white/10 text-[11px] font-mono text-slate-400">
          3D WebGL rejimi ushbu brauzerda faol emas (2D fallback)
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden select-none">
      {/* 3D Canvas Mount Point */}
      <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-auto" />

      {/* Minimalist 3D Zoom & Orbit Inspection Dock (Bottom Right) */}
      <div className="absolute right-4 sm:right-6 bottom-20 z-20 flex flex-col items-center gap-1.5 bg-slate-950/70 backdrop-blur-md border border-white/10 rounded-2xl p-1.5 shadow-2xl pointer-events-auto">
        <button
          onClick={handleZoomIn}
          className="w-8 h-8 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-white hover:text-cyan-300 border border-transparent hover:border-cyan-400/30 flex items-center justify-center transition-all cursor-pointer text-base font-semibold active:scale-95"
          title="Zoom In"
          aria-label="Zoom In"
        >
          +
        </button>
        <button
          onClick={handleZoomOut}
          className="w-8 h-8 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-white hover:text-cyan-300 border border-transparent hover:border-cyan-400/30 flex items-center justify-center transition-all cursor-pointer text-base font-semibold active:scale-95"
          title="Zoom Out"
          aria-label="Zoom Out"
        >
          −
        </button>
        <button
          onClick={handleResetView}
          className="w-8 h-8 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-white hover:text-cyan-300 border border-transparent hover:border-cyan-400/30 flex items-center justify-center transition-all cursor-pointer text-xs font-mono active:scale-95"
          title="Reset Camera"
          aria-label="Reset Camera"
        >
          ↺
        </button>
      </div>
    </div>
  );
}

export default React.memo(SolarSystemCanvas);
