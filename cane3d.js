// Folk Walk 3D configurator view. Parts come from FolkWalk.3dm (exported to models/folkwalk-parts.glb,
// every part already placed relative to its anchor: handles/accessories at the shaft top, tips at the shaft bottom).
// If anything fails, the SVG drawing (#cane) stays visible.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';

const box = document.getElementById('cane3d');
const svg = document.getElementById('cane');
const stage = box && box.closest('.stage');

const SHAFT_R = 9.5;                                   // Ø19 aluminium tube in the model
const TIP_DEPTH = {rubber:50, quad:60, disc:52, speed:74.1};   // how far each tip reaches below the tube
const GRIP_TOP = {p:94, forearm:75};                   // grip height above the tube top (cane length is measured to the grip)
const SHAFT_FINISH = {
  natural:{color:'#C9CED3', metalness:.9, roughness:.32},
  black:  {color:'#2A2C2E', metalness:.55, roughness:.38},
  champ:  {color:'#D8C4A2', metalness:.9, roughness:.3},
};
const NODE = {
  handle:{p:['handle_p','handle_p_cap'], forearm:['handle_forearm','handle_forearm_cap']},
  acc:{none:[], clip:['acc_clip','acc_clip_hw'], holder:['acc_holder','acc_holder_hw']},
  tip:{rubber:['tip_rubber'], quad:['tip_tripod'], disc:['tip_round'], speed:['tip_speed']},
};

async function start(){
  if(!box || !svg) return;
  const test = document.createElement('canvas');
  if(!(test.getContext('webgl2') || test.getContext('webgl'))) return;

  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), .04).texture;

  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(400, 1400, 700);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {left:-300, right:300, top:300, bottom:-300, near:100, far:3000});
  sun.shadow.radius = 6;
  scene.add(sun);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), new THREE.ShadowMaterial({opacity:.18}));
  ground.rotation.x = -Math.PI/2;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(26, 1, 10, 20000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableZoom = false;              // keep the mouse wheel for page scrolling
  controls.enableDamping = true;
  controls.minPolarAngle = Math.PI*.22;
  controls.maxPolarAngle = Math.PI*.58;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotate = !still;
  controls.autoRotateSpeed = .8;
  controls.addEventListener('start', ()=>{ controls.autoRotate = false; });

  const gltf = await new GLTFLoader().loadAsync('models/folkwalk-parts.glb');
  const parts = {};
  const silicone = () => new THREE.MeshPhysicalMaterial({color:0xffffff, roughness:.55, clearcoat:.15, clearcoatRoughness:.6});
  const hwMat = new THREE.MeshStandardMaterial({color:'#B9BDC1', metalness:.95, roughness:.3});
  gltf.scene.traverse(o=>{
    if(!o.isMesh) return;
    const g = toCreasedNormals(o.geometry, THREE.MathUtils.degToRad(35));
    const name = o.name || o.parent.name;
    const mesh = new THREE.Mesh(g, /_hw$/.test(name) ? hwMat : silicone());
    mesh.castShadow = true;
    mesh.name = name;
    parts[name] = mesh;
  });

  const root = new THREE.Group();
  const shaftMat = new THREE.MeshStandardMaterial();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(SHAFT_R, SHAFT_R, 1, 48), shaftMat);
  shaft.castShadow = true;
  root.add(shaft);
  const topG = new THREE.Group(), tipG = new THREE.Group();
  root.add(topG, tipG);
  scene.add(root);

  let last = null, framedFor = '';
  function apply(s){
    if(!s) return;
    last = s;
    const tipDepth = TIP_DEPTH[s.tip] ?? 50;
    const len = Math.max(600, (s.len || 86) * 10);
    const shaftLen = Math.max(300, len - tipDepth - (GRIP_TOP[s.handle] ?? 90));
    shaft.scale.y = shaftLen;
    shaft.position.y = tipDepth + shaftLen/2;
    Object.assign(shaftMat, {metalness:SHAFT_FINISH[s.shaft]?.metalness ?? .9, roughness:SHAFT_FINISH[s.shaft]?.roughness ?? .3});
    shaftMat.color.set(SHAFT_FINISH[s.shaft]?.color || '#C9CED3');
    tipG.position.y = tipDepth;
    topG.position.y = tipDepth + shaftLen;
    topG.clear(); tipG.clear();
    const put = (group, names, hex, capHex) => names.forEach(n=>{
      const m = parts[n]; if(!m) return;
      if(!/_hw$/.test(n)) m.material.color.set(/_cap$/.test(n) ? capHex : hex);
      group.add(m);
    });
    put(topG, NODE.handle[s.handle] || NODE.handle.p, s.hc, s.capc || s.hc);
    put(topG, NODE.acc[s.acc] || [], s.ac, s.ac);
    put(tipG, NODE.tip[s.tip] || NODE.tip.rubber, s.tc, s.tc);
    const key = s.handle + '|' + Math.round(len/50);
    if(key !== framedFor){ frame(); framedFor = key; }
    render();
  }

  function frame(){
    const b = new THREE.Box3().setFromObject(root);
    const size = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const distH = (size.y/2) / Math.tan(vfov/2);
    const distW = (Math.max(size.x, size.z)/2) / (Math.tan(vfov/2) * camera.aspect);
    const d = Math.max(distH, distW) * 1.12;
    const dir = camera.position.clone().sub(controls.target);
    if(dir.lengthSq() < 1) dir.set(.55, .28, 1);
    dir.normalize();
    controls.target.copy(c);
    camera.position.copy(c).addScaledVector(dir, d);
    camera.near = d/20; camera.far = d*20; camera.updateProjectionMatrix();
    controls.update();
  }

  function size(){
    const w = box.clientWidth, h = box.clientHeight;
    if(!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w/h; camera.updateProjectionMatrix();
    framedFor = ''; if(last) apply(last);
  }

  let visible = true;
  function render(){ renderer.render(scene, camera); }
  renderer.setAnimationLoop(()=>{ if(!visible) return; if(controls.update() || controls.autoRotate) render(); });

  box.append(renderer.domElement);
  renderer.domElement.style.touchAction = 'pan-y';   // vertical swipes still scroll the page on phones
  box.hidden = false;
  svg.style.display = 'none';
  stage && stage.classList.add('is3d');
  const ro = new ResizeObserver(size); ro.observe(box);
  const io = new IntersectionObserver(es=>{ visible = es[0].isIntersecting; }); io.observe(box);
  document.addEventListener('fw:cfg', e=>apply(e.detail));
  size();
  apply(window.fwState);
}

start().catch(err=>{ console.warn('3D view unavailable, using drawing', err); if(box) box.hidden = true; if(svg) svg.style.display = ''; });
