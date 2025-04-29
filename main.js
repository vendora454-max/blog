import * as THREE from 'three';
import { EffectComposer } from 'https://unpkg.com/three@0.160.1/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'https://unpkg.com/three@0.160.1/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'https://unpkg.com/three@0.160.1/examples/jsm/postprocessing/UnrealBloomPass.js';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#webgl'),
  antialias: true,
  alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Post-processing
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5, // Intensity
  0.4, // Radius
  0.85 // Threshold
);
composer.addPass(renderPass);
composer.addPass(bloomPass);

// Particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 8000;
const posArray = new Float32Array(particlesCount * 3);
const colorsArray = new Float32Array(particlesCount * 3);
const sizesArray = new Float32Array(particlesCount);

for(let i = 0; i < particlesCount * 3; i += 3) {
  // Position
  const radius = Math.random() * 10;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.random() * Math.PI;

  posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
  posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
  posArray[i + 2] = radius * Math.cos(phi);

  // Colors
  colorsArray[i] = Math.random();
  colorsArray[i + 1] = Math.random();
  colorsArray[i + 2] = Math.random();

  // Sizes
  sizesArray[i / 3] = Math.random() * 2;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));
particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizesArray, 1));

// Custom shader material
const particlesMaterial = new THREE.ShaderMaterial({
  vertexShader: `
    attribute float size;
    varying vec3 vColor;

    void main() {
      vColor = color;
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = size * (300.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    varying vec3 vColor;

    void main() {
      if (length(gl_PointCoord - vec2(0.5)) > 0.5) discard;
      gl_FragColor = vec4(vColor, 1.0);
    }
  `,
  vertexColors: true,
  transparent: true,
  blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Camera position and controls
camera.position.z = 5;

// Mouse movement
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;
let mouseRadius = 0.5;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

document.addEventListener('mousemove', (event) => {
  mouseX = (event.clientX - windowHalfX);
  mouseY = (event.clientY - windowHalfY);

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Scroll Animation
let scrollY = window.scrollY;

window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
});

// Animation
const clock = new THREE.Clock();

const updateParticles = (elapsedTime) => {
  const positions = particlesGeometry.attributes.position.array;
  const colors = particlesGeometry.attributes.color.array;

  for(let i = 0; i < positions.length; i += 3) {
    // Update positions based on mouse interaction
    const dx = positions[i] - mouse.x * 10;
    const dy = positions[i + 1] - mouse.y * 10;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < mouseRadius) {
      const angle = elapsedTime + i;
      positions[i] += Math.sin(angle) * 0.02;
      positions[i + 1] += Math.cos(angle) * 0.02;
    }

    // Color animation
    colors[i] = Math.sin(elapsedTime * 0.5 + i) * 0.5 + 0.5;
    colors[i + 1] = Math.sin(elapsedTime * 0.3 + i) * 0.5 + 0.5;
    colors[i + 2] = Math.sin(elapsedTime * 0.2 + i) * 0.5 + 0.5;
  }

  particlesGeometry.attributes.position.needsUpdate = true;
  particlesGeometry.attributes.color.needsUpdate = true;
};

const animate = () => {
  const elapsedTime = clock.getElapsedTime();

  // Update raycaster
  raycaster.setFromCamera(mouse, camera);

  // Smooth camera movement
  camera.position.x += (mouse.x * 2 - camera.position.x) * 0.02;
  camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.02;
  camera.lookAt(scene.position);

  // Update particles
  updateParticles(elapsedTime);

  // Scroll-based animation
  particlesMesh.position.y = -scrollY * 0.002;

  // Render with post-processing
  composer.render();
  requestAnimationFrame(animate);
};

animate();

// Handle window resize
window.addEventListener('resize', () => {
  // Update camera
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  // Update renderer and composer
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  composer.setSize(window.innerWidth, window.innerHeight);

  // Update bloom pass
  bloomPass.resolution.set(window.innerWidth, window.innerHeight);
});

// Handle device orientation for mobile devices
window.addEventListener('deviceorientation', (event) => {
  if (event.beta && event.gamma) {
    mouse.x = (event.gamma / 45) * 2;
    mouse.y = -(event.beta / 45) * 2;
  }
}, true);
