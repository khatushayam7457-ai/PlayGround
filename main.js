import * as THREE from 'three';

const host=document.getElementById('game');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xc19b68); scene.fog=new THREE.FogExp2(0xc19b68,.012);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,1000);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setSize(innerWidth,innerHeight); renderer.setPixelatio?.(); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=.85;
host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xffe7b5,0x59422c,2.2));
const sun=new THREE.DirectionalLight(0xffe0a0,3.4); sun.position.set(-35,55,-20); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-60;sun.shadow.camera.right=60;sun.shadow.camera.top=60;sun.shadow.camera.bottom=-60;scene.add(sun);

const mats={sand:new THREE.MeshStandardMaterial({color:0xb28b56,roughness:1}),wood:new THREE.MeshStandardMaterial({color:0x55341f,roughness:.95}),dark:new THREE.MeshStandardMaterial({color:0x241c17,roughness:.85}),cloth:new THREE.MeshStandardMaterial({color:0x6c4a2d,roughness:.9}),red:new THREE.MeshStandardMaterial({color:0x74251d,roughness:.8}),skin:new THREE.MeshStandardMaterial({color:0x9a7352,roughness:.8}),metal:new THREE.MeshStandardMaterial({color:0x282827,metalness:.7,roughness:.45}),horse:new THREE.MeshStandardMaterial({color:0x3d2518,roughness:.9}),white:new THREE.MeshStandardMaterial({color:0xddd2b4,roughness:.8})};
const ground=new THREE.Mesh(new THREE.PlaneGeometry(260,260,40,40),mats.sand); ground.rotation.x=-Math.PI/2; ground.receiveShadow=true;
const pos=ground.geometry.attributes.position; for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i);pos.setZ(i,Math.sin(x*.12)*.18+Math.sin(y*.16)*.12)} ground.geometry.computeVertexNormals();scene.add(ground);
function box(w,h,d,mat,x,y,z,rx=0,ry=0,rz=0){let m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=m.receiveShadow=true;scene.add(m);return m}
function cylinder(rt,rb,h,mat,x,y,z){let m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,10),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m);return m}
// distant mesas
for(let i=0;i<9;i++){let x=(i-4)*32+((i%3)*7),z=-105-Math.abs(i%3)*8,h=12+(i%4)*5;let mesa=new THREE.Mesh(new THREE.CylinderGeometry(h*.8,h*1.2,h,7),new THREE.MeshStandardMaterial({color:0x9a5d3a,roughness:1}));mesa.position.set(x,h/2,z);mesa.receiveShadow=true;scene.add(mesa)}
// town structures
function cabin(x,z,side=1){box(12,7,.5,mats.wood,x,z-5,4);box(12,7,.5,mats.wood,x,z+5,4);box(.5,7,10,mats.wood,x-6*side,z,4);box(.5,7,10,mats.wood,x+6*side,z,4);box(14,1.2,13,mats.dark,x,z,7.5);box(14,.35,13,mats.wood,x,z,8.3);box(3.2,4,.35,mats.dark,x+2,z-5.28,2.5);box(1.8,3.2,.2,mats.metal,x+2,z-5.5,2.5)}
cabin(-20,-20,1);cabin(22,-12,-1);box(18,.5,10,mats.wood,-1,-32,2);for(let i=-8;i<=8;i+=4)box(.25,4,3,mats.wood,i,-32,2);
// fence and rocks
for(let x=-50;x<51;x+=5){if(Math.abs(x)<12)continue;box(.25,2,.25,mats.wood,x,-40,1);box(.25,2,.25,mats.wood,x,-43,1)}
for(let i=0;i<50;i++){let r=.25+Math.random()*.55;cylinder(r,r*.8,r*.7,new THREE.MeshStandardMaterial({color:0x79654e,roughness:1}),-55+Math.random()*110,-45+Math.random()*100,r*.35)}
// campfire
box(1.2,.12,1.2,mats.wood,0,-25,.4);let fire=new THREE.PointLight(0xff7417,3,18);fire.position.set(0,1,-25);scene.add(fire);for(let i=0;i<12;i++)cylinder(.35,.5,.15,mats.dark,-3+Math.cos(i)*Math.random()*2,-25+Math.sin(i)*Math.random()*2,.15);

function makePerson(x,z,enemy=true){let g=new THREE.Group();let shirt=enemy?mats.red:mats.cloth;
function part(geo,ma,px,py,pz){let m=new THREE.Mesh(geo,ma);m.position.set(px,py,pz);m.castShadow=true;g.add(m);return m}
let pelvis=part(new THREE.BoxGeometry(.9,.55,.55),mats.dark,0,2.55,0);
let torso=part(new THREE.BoxGeometry(1.05,1.55,.65),shirt,0,3.65,0);
let head=part(new THREE.BoxGeometry(.72,.82,.68),mats.skin,0,4.85,0);
let hat=part(new THREE.CylinderGeometry(.48,.55,.28,12),mats.dark,0,5.38,0);let brim=part(new THREE.CylinderGeometry(.85,.85,.08,16),mats.dark,0,5.22,0);
let armL=part(new THREE.BoxGeometry(.32,1.45,.32),shirt,-.75,3.55,0);let armR=part(new THREE.BoxGeometry(.32,1.45,.32),shirt,.75,3.55,0);
let legL=part(new THREE.BoxGeometry(.38,1.7,.42),mats.dark,-.27,1.45,0);let legR=part(new THREE.BoxGeometry(.38,1.7,.42),mats.dark,.27,1.45,0);
let gun=part(new THREE.BoxGeometry(.12,.12,1.7),mats.metal,.82,3.35,-.35);gun.rotation.x=-.1;
armL.rotation.z=.08;armR.rotation.z=-.12;g.position.set(x,0,z);g.userData={ragdoll:false,alive:true,velocity:new THREE.Vector3(),torso,head,legL,legR,armL,armR,hit:0};scene.add(g);return g}
const enemies=[];for(const p of [[-16,-19],[10,-28],[26,-19],[35,-39],[-28,-38],[4,-42]]) enemies.push(makePerson(p[0],p[1],true));

function makeHorse(){let g=new THREE.Group();let ma=mats.horse;
let body=new THREE.Mesh(new THREE.BoxGeometry(2,1.35,4.8),ma);body.position.y=2.8;body.castShadow=true;g.add(body);
let neck=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.4,1.1),ma);neck.position.set(0,3.7,-2.1);neck.rotation.x=-.45;neck.castShadow=true;g.add(neck);
let head=new THREE.Mesh(new THREE.BoxGeometry(1.15,.9,1.8),ma);head.position.set(0,4.55,-3);head.rotation.x=.15;head.castShadow=true;g.add(head);
for(let x of [-.75,.75])for(let z of [-1.7,1.7]){let leg=new THREE.Mesh(new THREE.BoxGeometry(.45,2.2,.45),ma);leg.position.set(x,1.3,z);leg.castShadow=true;g.add(leg)}
for(let z of [-.25,.25]){let ear=new THREE.Mesh(new THREE.ConeGeometry(.16,.5,5),ma);ear.position.set(z,5.25,-3.35);ear.rotation.z=z*-.8;g.add(ear)}
g.position.set(9,-.1,-8);scene.add(g);g.userData.legs=[];return g}
const horse=makeHorse();

const player=new THREE.Group();const playerBody=new THREE.Mesh(new THREE.BoxGeometry(.8,1.6,.5),mats.cloth);playerBody.position.y=1.8;playerBody.castShadow=true;player.add(playerBody);const playerHead=new THREE.Mesh(new THREE.BoxGeometry(.7,.75,.65),mats.skin);playerHead.position.y=3.05;playerHead.castShadow=true;player.add(playerHead);const hat=new THREE.Mesh(new THREE.CylinderGeometry(.55,.48,.25,12),mats.dark);hat.position.y=3.5;player.add(hat);scene.add(player);player.position.set(0,0,-8);
let yaw=0,pitch=-.12,onHorse=false,keys={},health=100,ammo=6,reserve=24,reloading=false,shots=0;
const clock=new THREE.Clock();
function cameraFor(){if(onHorse){let target=horse.position.clone().add(new THREE.Vector3(0,3.8,0));camera.position.lerp(target.clone().add(new THREE.Vector3(Math.sin(yaw)*10,5,Math.cos(yaw)*10)),.12);camera.lookAt(target)}else{let target=player.position.clone().add(new THREE.Vector3(0,2.8,0));camera.position.lerp(target.clone().add(new THREE.Vector3(Math.sin(yaw)*8,4.5,Math.cos(yaw)*8)),.12);camera.lookAt(target)}}
function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.05);
let fwd=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));let right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));let move=new THREE.Vector3();if(keys.KeyW)move.add(fwd);if(keys.KeyS)move.sub(fwd);if(keys.KeyD)move.add(right);if(keys.KeyA)move.sub(right);if(move.lengthSq()){move.normalize();let speed=keys.ShiftLeft?9:5;let obj=onHorse?horse:player;obj.position.addScaledVector(move,speed*dt);obj.rotation.y=Math.atan2(move.x,move.z)}
if(onHorse){horse.position.x=THREE.MathUtils.clamp(horse.position.x,-60,60);horse.position.z=THREE.MathUtils.clamp(horse.position.z,-55,45)}else{player.position.x=THREE.MathUtils.clamp(player.position.x,-60,60);player.position.z=THREE.MathUtils.clamp(player.position.z,-55,45)}
for(const e of enemies){if(!e.userData.alive)continue;e.lookAt(onHorse?horse.position:player.position);let d=e.position.distanceTo(onHorse?horse.position:player.position);if(d<18&&d>7){let dir=(onHorse?horse.position:player.position).clone().sub(e.position).normalize();e.position.addScaledVector(dir,dt*1.05);if(Math.random()<.003&&d<12)takeDamage(5)}}
for(const e of enemies){if(e.userData.ragdoll){e.position.addScaledVector(e.userData.velocity,dt);e.userData.velocity.y-=dt*12;e.rotation.x+=dt*2.5;e.position.y=Math.max(0,e.position.y);if(e.position.y===0)e.userData.velocity.multiplyScalar(.94)}}
fire.intensity=2.5+Math.random()*2.5;cameraFor();renderer.render(scene,camera)}
function takeDamage(n){health=Math.max(0,health-n);document.getElementById('hp').style.width=health+'%';document.getElementById('hit').classList.remove('flash');void document.getElementById('hit').offsetWidth;document.getElementById('hit').classList.add('flash');if(health<=0){health=100;document.getElementById('hp').style.width='100%';document.querySelector('.message').textContent='Wasted';showMessage()}}
function showMessage(){let m=document.querySelector('.message');m.classList.add('show');setTimeout(()=>m.classList.remove('show'),1800)}
function reload(){if(reloading||ammo>=6||reserve<=0)return;reloading=true;setTimeout(()=>{let n=Math.min(6-ammo,reserve);ammo+=n;reserve-=n;reloading=false;document.getElementById('ammo').textContent=ammo},900)}
function shoot(){if(reloading)return;if(ammo<=0){reload();return}ammo--;document.getElementById('ammo').textContent=ammo;renderer.domElement.style.filter='brightness(1.25)';setTimeout(()=>renderer.domElement.style.filter='',60);
const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(0,0),camera);let alive=enemies.filter(e=>e.userData.alive);let hits=ray.intersectObjects(alive,true);if(hits.length){let obj=hits[0].object;let e=alive.find(a=>a===obj||a.children.includes(obj)||a.getObjectById(obj.id));if(e)ragdoll(e)}
}
function ragdoll(e){e.userData.alive=false;e.userData.ragdoll=true;let dir=camera.position.clone().sub(e.position).normalize();e.userData.velocity.copy(dir.multiplyScalar(7));e.userData.velocity.y=5;showMessage();shots++;if(shots===enemies.length){setTimeout(()=>{document.querySelector('.message').textContent='CAMP CLEARED';showMessage()},500)}}
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyR')reload();if(e.code==='KeyQ'){onHorse=!onHorse;if(onHorse){horse.position.copy(player.position);horse.position.z+=2}else{player.position.copy(horse.position)}}});addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.002;pitch=Math.max(-.6,Math.min(.35,pitch-e.movementY*.001));}});addEventListener('mousedown',e=>{if(e.button===0&&document.pointerLockElement===renderer.domElement)shoot()});
document.getElementById('start').onclick=()=>{document.getElementById('overlay').style.display='none';renderer.domElement.requestPointerLock()};renderer.domElement.onclick=()=>{if(!document.getElementById('overlay').style.display)renderer.domElement.requestPointerLock()};
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});animate();
