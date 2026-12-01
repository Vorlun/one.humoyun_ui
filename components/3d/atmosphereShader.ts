import * as THREE from "three";

/**
 * Photorealistic Atmosphere Fresnel Glow Shader
 * Produces realistic, soft scattering rim lighting on Earth's horizon.
 */
export function createAtmosphereMaterial(glowColor = 0x38bdf8, intensity = 1.0): THREE.ShaderMaterial {
  const vertexShader = `
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec3 vNormal;
    varying vec3 vPosition;
    uniform vec3 glowColor;
    uniform float intensity;

    void main() {
      vec3 viewDirection = normalize(-vPosition);
      float fresnel = 1.0 - max(dot(viewDirection, vNormal), 0.0);
      float alpha = pow(fresnel, 4.0) * 0.42 * intensity;
      gl_FragColor = vec4(glowColor, alpha);
    }
  `;

  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      glowColor: { value: new THREE.Color(glowColor) },
      intensity: { value: intensity },
    },
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    transparent: true,
    depthWrite: false,
  });
}

/**
 * Sun Corona Pulsing Plasma Glow Shader
 */
export function createSunCoronaMaterial(): THREE.ShaderMaterial {
  const vertexShader = `
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec3 vNormal;
    varying vec3 vPosition;
    uniform float time;

    void main() {
      float pulse = sin(time * 2.0 + vPosition.x * 2.0) * 0.15 + 0.85;
      float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.2);
      vec3 color = mix(vec3(1.0, 0.55, 0.0), vec3(1.0, 0.2, 0.0), fresnel);
      gl_FragColor = vec4(color, fresnel * 0.45 * pulse);
    }
  `;

  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      time: { value: 0 },
    },
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });
}
