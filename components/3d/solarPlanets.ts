import { solarSystemData, type PlanetNode } from "@/ui/data/solarSystemData";

export interface PlanetData {
  id: string;
  name: string;
  code: string;
  dist: number;
  radius: number;
  speed: number;
  color: number;
  colorHex: string;
  axialTilt: number;
  hasRing?: boolean;
  hasMoon?: boolean;
  node: PlanetNode;
}

export const SOLAR_PLANETS: PlanetData[] = [
  {
    id: "mercury",
    name: "Mercury",
    code: "MC-01",
    dist: 17.5,
    radius: 0.65,
    speed: 2.4,
    color: 0x94a3b8,
    colorHex: "#94A3B8",
    axialTilt: 0.001,
    node: solarSystemData[1],
  },
  {
    id: "venus",
    name: "Venus",
    code: "VN-02",
    dist: 26.5,
    radius: 0.95,
    speed: 1.85,
    color: 0xe2ba78,
    colorHex: "#E2BA78",
    axialTilt: 0.05,
    node: solarSystemData[2],
  },
  {
    id: "earth",
    name: "Earth",
    code: "TE-03",
    dist: 38.0,
    radius: 1.05,
    speed: 1.45,
    color: 0x0284c7,
    colorHex: "#0284C7",
    axialTilt: 0.41,
    hasMoon: true,
    node: solarSystemData[3],
  },
  {
    id: "mars",
    name: "Mars",
    code: "MR-04",
    dist: 52.0,
    radius: 0.80,
    speed: 1.15,
    color: 0xc2410c,
    colorHex: "#C2410C",
    axialTilt: 0.44,
    node: solarSystemData[4],
  },
  {
    id: "jupiter",
    name: "Jupiter",
    code: "JP-05",
    dist: 86.0,
    radius: 2.45,
    speed: 0.65,
    color: 0xd97706,
    colorHex: "#D97706",
    axialTilt: 0.05,
    node: solarSystemData[5],
  },
  {
    id: "saturn",
    name: "Saturn",
    code: "ST-06",
    dist: 112.0,
    radius: 2.10,
    speed: 0.48,
    color: 0xfde047,
    colorHex: "#FDE047",
    axialTilt: 0.47,
    hasRing: true,
    node: solarSystemData[6],
  },
  {
    id: "uranus",
    name: "Uranus",
    code: "UR-07",
    dist: 140.0,
    radius: 1.55,
    speed: 0.35,
    color: 0x7dd3fc,
    colorHex: "#7DD3FC",
    axialTilt: 0.65,
    hasRing: true,
    node: solarSystemData[7],
  },
  {
    id: "neptune",
    name: "Neptune",
    code: "NP-08",
    dist: 168.0,
    radius: 1.50,
    speed: 0.26,
    color: 0x1d4ed8,
    colorHex: "#1D4ED8",
    axialTilt: 0.12,
    node: solarSystemData[8],
  },
];
