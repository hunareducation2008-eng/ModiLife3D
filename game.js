// --- Simple Sound Generator ---
let audioCtx = null;
function playTone(freq, duration, type = 'sine', vol = 0.08) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = vol;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

// --- Three.js Scene Setup ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 30, 120);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Lighting
scene.add(new THREE.AmbientLight(0xffffff, 0.65));
const sun = new THREE.DirectionalLight(0xfff1d0, 1.0);
sun.position.set(25, 45, 20);
sun.castShadow = true;
scene.add(sun);

// Ground & Main Road
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(160, 220),
  new THREE.MeshLambertMaterial({ color: 0xc2b280 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.z = -35;
ground.receiveShadow = true;
scene.add(ground);

const road = new THREE.Mesh(
  new THREE.PlaneGeometry(9, 140),
  new THREE.MeshLambertMaterial({ color: 0x7d6b5d })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.02, -30);
road.receiveShadow = true;
scene.add(road);

function makeBox(w, h, d, color, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshLambertMaterial({ color })
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

// --- ZONE 1: बचपन का साधारण घर और सामने अमीर की बड़ी हवेली ---
makeBox(6.5, 3.2, 5.5, 0xd4a373, -9.5, 1.6, 6);
const smallRoof = new THREE.Mesh(
  new THREE.ConeGeometry(5.2, 2.0, 4),
  new THREE.MeshLambertMaterial({ color: 0x9c4a1a })
);
smallRoof.position.set(-9.5, 4.2, 6);
smallRoof.rotation.y = Math.PI / 4;
scene.add(smallRoof);
makeBox(1.3, 2.1, 0.2, 0x5c3a21, -6.2, 1.05, 6);

// सामने अमीर की हवेली
makeBox(10, 8, 9, 0xf8f9fa, 11, 4, 6);
makeBox(10.6, 0.6, 9.6, 0x2b2d42, 11, 8.2, 6);
makeBox(2.4, 2.8, 0.3, 0x111111, 5.9, 1.4, 6);
makeBox(0.2, 1.4, 1.4, 0x1d3557, 5.9, 5.5, 3.5);
makeBox(0.2, 1.4, 1.4, 0x1d3557, 5.9, 5.5, 8.5);

// --- ZONE 2: वडनगर रेलवे स्टेशन ---
const teaStallPos = new THREE.Vector3(-4.5, 0, -16);
makeBox(30, 0.6, 6.5, 0x999999, 0, 0.3, -18);
makeBox(14, 3.8, 3.2, 0xffd166, 0, 2.4, -20.5);
makeBox(2.8, 1.2, 1.5, 0x6f4e37, teaStallPos.x, 0.6, teaStallPos.z);
makeBox(0.6, 0.7, 0.6, 0xdadada, teaStallPos.x, 1.55, teaStallPos.z);

// चलती हुई ट्रेन
const trainGroup = new THREE.Group();
const coachColors = [0x2a4d69, 0x3a6b8c, 0x2a4d69];
for (let i = 0; i < 3; i++) {
  const c = new THREE.Mesh(
    new THREE.BoxGeometry(10, 3.2, 2.8),
    new THREE.MeshLambertMaterial({ color: coachColors[i] })
  );
  c.position.set(i * 11 - 11, 1.9, 0);
  c.castShadow = true;
  trainGroup.add(c);
}
trainGroup.position.set(-20, 0, -24.5);
scene.add(trainGroup);

// --- ZONE 3: जनसंपर्क / रैली का मंच ---
const rallyPos = new THREE.Vector3(0, 0, -44);
makeBox(12, 1.2, 6, 0x8d5524, 0, 0.6, -46);
makeBox(12.2, 3.2, 0.4, 0xff9933, 0, 2.8, -48.8);
makeBox(0.8, 1.4, 0.8, 0x333333, 0, 1.9, -43.8);

// --- ZONE 4: नई दिल्ली / संसद भवन & PM आवास ---
const pmPos = new THREE.Vector3(0, 0, -72);
const parliament = new THREE.Mesh(
  new THREE.CylinderGeometry(11, 11.5, 7, 24),
  new THREE.MeshLambertMaterial({ color: 0xf4e4c1 })
);
parliament.position.set(0, 3.5, -78);
parliament.castShadow = true;
scene.add(parliament);

const dome = new THREE.Mesh(
  new THREE.SphereGeometry(5, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
  new THREE.MeshLambertMaterial({ color: 0xb5651d })
);
dome.position.set(0, 7, -78);
scene.add(dome);

// तिरंगा ध्वज
makeBox(0.25, 12, 0.25, 0xcccccc, 0, 6, -68);
makeBox(3.6, 0.7, 0.1, 0xff9933, 1.8, 11.6, -68);
makeBox(3.6, 0.7, 0.1, 0xffffff, 1.8, 10.9, -68);
makeBox(3.6, 0.7, 0.1, 0x138808, 1.8, 10.2, -68);

// पेड़
function makeTree(x, z) {
  makeBox(0.6, 3, 0.6, 0x6b4226, x, 1.5, z);
  const l = new THREE.Mesh(
    new THREE.SphereGeometry(2.3, 8, 8),
    new THREE.MeshLambertMaterial({ color: 0x386641 })
  );
  l.position.set(x, 4.2, z);
  l.castShadow = true;
  scene.add(l);
}
[[-12, -4], [12, -6], [-14, -34], [14, -36], [-16, -62], [16, -62]].forEach(p => makeTree(p[0], p[1]));

// --- बहुत सारे लोग (NPCs / गाँव वाले / यात्री / रैली की भीड़) ---
const npcs = [];
const shirtColors = [0xe63946, 0x457b9d, 0x2a9d8f, 0xe9c46a, 0xf4a261, 0x6d597a, 0x8ac926, 0xffffff];
function createNPC(x, z, canWalk = false) {
  const g = new THREE.Group();
  const sColor = shirtColors[Math.floor(Math.random() * shirtColors.length)];
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 1.0, 0.42),
    new THREE.MeshLambertMaterial({ color: sColor })
  );
  body.position.y = 0.95;
  body.castShadow = true;
  g.add(body);
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.45, 0.45),
    new THREE.MeshLambertMaterial({ color: 0xc68642 })
  );
  head.position.y = 1.7;
  g.add(head);
  g.position.set(x, 0, z);
  scene.add(g);
  npcs.push({ group: g, canWalk, speed: 0.03 + Math.random() * 0.02, dir: Math.random() > 0.5 ? 1 : -1, minZ: z - 8, maxZ: z + 8 });
}

for (let i = 0; i < 8; i++) createNPC((Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 6), -8 + Math.random() * 18, true);
for (let i = 0; i < 10; i++) createNPC(-10 + Math.random() * 20, -16 - Math.random() * 4, false);
for (let row = 0; row < 4; row++) {
  for (let col = -5; col <= 5; col++) {
    createNPC(col * 1.6 + Math.random() * 0.4, -36 - row * 1.5, false);
  }
}

// --- मुख्य कैरेक्टर (बचपन -> युवा -> PM) ---
const player = new THREE.Group();
const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.1, 0.5), new THREE.MeshLambertMaterial({ color: 0xffffff }));
pBody.position.y = 1.05; pBody.castShadow = true; player.add(pBody);

const pHead = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), new THREE.MeshLambertMaterial({ color: 0xd29c72 }));
pHead.position.y = 1.9; pHead.castShadow = true; player.add(pHead);

const pHair = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.6), new THREE.MeshLambertMaterial({ color: 0x111111 }));
pHair.position.y = 2.15; player.add(pHair);

const pBeard = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.24, 0.2), new THREE.MeshLambertMaterial({ color: 0xffffff }));
pBeard.position.set(0, 1.72, 0.22); pBeard.visible = false; player.add(pBeard);

const pJacket = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.9, 0.54), new THREE.MeshLambertMaterial({ color: 0xff9933 }));
pJacket.position.y = 1.1; pJacket.visible = false; player.add(pJacket);

player.position.set(0, 0, 8);
scene.add(player);

// --- Game State ---
let coins = 0, xp = 0, supporters = 0, stageLevel = 1;
const toastEl = document.getElementById('toast');
const promptEl = document.getElementById('prompt');

function showToast(msg) {
  toastEl.innerText = msg;
  toastEl.style.display = 'block';
  setTimeout(() => { toastEl.style.display = 'none'; }, 2800);
}

// Joystick Controls
let moveX = 0, moveZ = 0, joyActive = false;
const joyZone = document.getElementById('joystick-zone');
const joyKnob = document.getElementById('joystick-knob');

function handleJoy(e) {
  const t = e.touches ? e.touches[0] : e;
  const r = joyZone.getBoundingClientRect();
  let dx = t.clientX - (r.left + r.width / 2);
  let dy = t.clientY - (r.top + r.height / 2);
  const dist = Math.min(40, Math.hypot(dx, dy));
  const ang = Math.atan2(dy, dx);
  joyKnob.style.transform = `translate(${Math.cos(ang)*dist}px, ${Math.sin(ang)*dist}px)`;
  moveX = (Math.cos(ang) * dist) / 40;
  moveZ = (Math.sin(ang) * dist) / 40;
}
joyZone.addEventListener('touchstart', e => { joyActive = true; handleJoy(e); });
joyZone.addEventListener('touchmove', e => { if (joyActive) handleJoy(e); });
joyZone.addEventListener('touchend', () => {
  joyActive = false; moveX = 0; moveZ = 0;
  joyKnob.style.transform = 'translate(0,0)';
});

// Action Button
document.getElementById('action-btn').addEventListener('click', () => {
  const dTea = player.position.distanceTo(teaStallPos);
  const dRally = player.position.distanceTo(rallyPos);
  const dPM = player.position.distanceTo(pmPos);

  if (dTea < 6) {
    coins += 15; xp += 25;
    playTone(660, 0.12);
    showToast("चाय बिकी! +₹15, +25 सम्मान");
  } else if (dRally < 8) {
    supporters += 25; xp += 35;
    playTone(520, 0.15, 'triangle');
    showToast("जनता को संबोधित किया! +25 समर्थक");
  } else if (dPM < 10) {
    if (xp >= 150) {
      supporters += 100;
      playTone(880, 0.35);
      showToast("जय हिंद! आप देश का नेतृत्व कर रहे हैं!");
    } else {
      showToast("PM बनने के लिए पहले स्टेशन और रैली से 150 सम्मान जुटाएँ!");
    }
  } else {
    showToast("स्टेशन, रैली मंच या संसद भवन के पास जाकर बटन दबाएँ!");
  }

  document.getElementById('coins').innerText = coins;
  document.getElementById('xp').innerText = xp;
  document.getElementById('crowd-count').innerText = supporters;

  if (xp >= 50 && stageLevel === 1) {
    stageLevel = 2;
    pJacket.visible = true;
    player.scale.set(1.15, 1.15, 1.15);
    document.getElementById('stage').innerText = "युवा / जनसेवक";
    document.getElementById('goal').innerText = "आगे रैली मंच पर जनता से मिलें";
    playTone(740, 0.3);
    showToast("बधाई! अब आप युवा जनसेवक बन गए — आगे रैली मंच पर जाएँ!");
  } else if (xp >= 150 && stageLevel === 2) {
    stageLevel = 3;
    pHair.material.color.setHex(0xffffff);
    pBeard.visible = true;
    pJacket.material.color.setHex(0xe65c00);
    player.scale.set(1.25, 1.25, 1.25);
    document.getElementById('stage').innerText = "प्रधानमंत्री (संसद भवन)";
    document.getElementById('goal').innerText = "संसद भवन में पहुँचकर शपथ लें";
    playTone(980, 0.45);
    showToast("ऐतिहासिक! अब आप सबसे आगे संसद भवन जा सकते हैं!");
  }
});

// Main Game Loop
function animate() {
  requestAnimationFrame(animate);

  const speed = 0.2;
  player.position.x += moveX * speed;
  player.position.z += moveZ * speed;
  if (Math.hypot(moveX, moveZ) > 0.1) player.rotation.y = Math.atan2(moveX, moveZ);

  trainGroup.position.x += 0.14;
  if (trainGroup.position.x > 45) trainGroup.position.x = -45;

  npcs.forEach(n => {
    if (n.canWalk) {
      n.group.position.z += n.speed * n.dir;
      if (n.group.position.z > n.maxZ || n.group.position.z < n.minZ) n.dir *= -1;
    }
  });

  const z = player.position.z;
  const zoneEl = document.getElementById('zone-name');
  if (z > -6) zoneEl.innerText = "वडनगर गाँव (घर & हवेली)";
  else if (z > -28) zoneEl.innerText = "वडनगर रेलवे स्टेशन";
  else if (z > -56) zoneEl.innerText = "जनसंपर्क रैली मैदान";
  else zoneEl.innerText = "नई दिल्ली — संसद भवन";

  const nearAction = player.position.distanceTo(teaStallPos) < 6 ||
                     player.position.distanceTo(rallyPos) < 8 ||
                     player.position.distanceTo(pmPos) < 10;
  promptEl.style.display = nearAction ? 'block' : 'none';

  camera.position.set(player.position.x, player.position.y + 7, player.position.z + 12);
  camera.lookAt(player.position.x, player.position.y + 1.5, player.position.z);

  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
