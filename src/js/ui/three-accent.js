/**
 * Subtle Three.js Decorative Accent for Hero Section
 * Creates a restrained translucent geometric sculpture & light ambient particle dust
 * that never competes with Vinod Rukshan's portrait photograph or typography.
 */

import * as THREE from 'three';

export function mountHeroThreeAccent(containerId = 'hero-three-canvas') {
  const container = document.getElementById(containerId);
  if (!container) return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 100);
  camera.position.set(0, 0, 8.5);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const rootGroup = new THREE.Group();
  const updateResponsiveLayout = () => {
    const isStacked = window.innerWidth < 960;
    rootGroup.position.x = isStacked ? 0 : 2.3;
    camera.position.z = window.innerWidth < 520 ? 10.2 : 8.5;
  };
  updateResponsiveLayout();
  rootGroup.position.y = 0.2;
  scene.add(rootGroup);

  // Subtle architectural wireframe torus knot
  const knotGeo = new THREE.TorusKnotGeometry(1.55, 0.38, 120, 20, 2, 3);
  const knotMat = new THREE.MeshBasicMaterial({
    color: 0x00d9ff,
    wireframe: true,
    transparent: true,
    opacity: 0.08,
  });
  const knotMesh = new THREE.Mesh(knotGeo, knotMat);
  rootGroup.add(knotMesh);

  // Inner subtle orbital ring
  const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 12, 96);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x3478f6,
    transparent: true,
    opacity: 0.24,
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.rotation.x = Math.PI * 0.35;
  rootGroup.add(ringMesh);

  // Minimal ambient star dust
  const particleCount = 70;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xa0aab9,
    size: 0.032,
    transparent: true,
    opacity: 0.38,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  let pointerX = 0;
  let pointerY = 0;
  const onPointerMove = (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    if (!container.clientWidth || !container.clientHeight) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    updateResponsiveLayout();
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  };
  window.addEventListener('resize', onResize);

  let rafId = 0;
  let paused = false;
  const clock = new THREE.Clock();

  const onVisibility = () => {
    paused = document.hidden;
  };
  document.addEventListener('visibilitychange', onVisibility);

  const animate = () => {
    rafId = requestAnimationFrame(animate);
    if (paused) return;
    const t = clock.getElapsedTime();
    knotMesh.rotation.y = t * 0.14 + pointerX * 0.25;
    knotMesh.rotation.x = t * 0.08 - pointerY * 0.18;
    ringMesh.rotation.z = t * 0.1;
    rootGroup.position.y = Math.sin(t * 0.8) * 0.16;
    dustPoints.rotation.y = t * 0.015;
    renderer.render(scene, camera);
  };
  animate();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    knotGeo.dispose();
    knotMat.dispose();
    ringGeo.dispose();
    ringMat.dispose();
    dustGeo.dispose();
    dustMat.dispose();
    renderer.dispose();
  };
}
