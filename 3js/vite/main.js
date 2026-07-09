import * as THREE from 'three';
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// Get the canvas element
const canvas = document.getElementById('canvas');

// 1. Scene 
const scene = new THREE.Scene();
scene.background = new THREE.Color('#F0F0F0');

// 2. Camera 
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;
camera.position.y = 1; // Slightly raised to see the box better

// 3. Objects

// Dodecahedron
const geometry = new THREE.DodecahedronGeometry(1);
// Changed to MeshLambertMaterial so it reacts to your spotlight
const material = new THREE.MeshLambertMaterial({ color: '#468585', emissive: '#468585' });
const dodecahedron = new THREE.Mesh(geometry, material);
scene.add(dodecahedron);

// Box (Base)
const boxGeometry = new THREE.BoxGeometry(2, 0.1, 2);
const boxMaterial = new THREE.MeshStandardMaterial({ color: '#B4B4B3' , emissive: '#B4B4B3'});
const box = new THREE.Mesh(boxGeometry, boxMaterial);
box.position.y = -1.5;

scene.add(dodecahedron)
scene.add(box);

// 4. Light
const light = new THREE.SpotLight(0x006769, 100); // Changed to white light to see actual material colors
light.position.set(1,1,1);
scene.add(light); // Crucial: Light must be added to the scene

// Ambient Light (Optional: adds soft overall lighting so shadows aren't pitch black)
const ambientLight = new THREE.AmbientLight(0x333333);
scene.add(ambientLight);

// 5. Renderer
const renderer = new THREE.WebGLRenderer({ canvas: canvas});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);


// 6. Add Orbit Controls

const controls=new OrbitControls(camera, renderer.domElement);
controls.enableDamping=true;
controls.dampingFactor = 0.05;
controls.enableZoom = true;
controls.enablePan=true;

// 7. Animation / Render Loop
function animate() {
    requestAnimationFrame(animate);

    // Slowly rotate the dodecahedron for some life
    dodecahedron.rotation.x += 0.01;
    dodecahedron.rotation.y += 0.01;
    box.rotation.y+=0.005;
    

    controls.update();
    renderer.render(scene,camera);
}

animate();

// Handle window resizing dynamically
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});