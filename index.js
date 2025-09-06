import * as THREE from "https://unpkg.com/three@0.168.0/build/three.module.js";


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth/window.innerHeight,
  0.1,
  1000
  );
camera.position.z = 5

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement)

const geometry = new THREE.TorusGeometry(1,0.4,16,100)
// const material = new THREE.MeshBasicMaterial({color: 'white',wireframe:true});
const material = new THREE.MeshNormalMaterial();
const donut = new THREE.Mesh(geometry,material);
scene.add(donut)

function animate(){
  donut.rotation.x += 0.01
  donut.rotation.y += 0.01
  renderer.render(scene,camera)
}