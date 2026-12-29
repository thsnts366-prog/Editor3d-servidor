<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">
<title>Editor 3D Roblox v4</title>
<style>
  *{box-sizing:border-box}
  html,body{margin:0;height:100%;overflow:hidden;background:#1e1e24;font-family:sans-serif;touch-action:none;color:#fff}
  #topo{position:fixed;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:#2b2b33;z-index:6;font-size:13px}
  #ia{padding:4px 8px;border-radius:6px;background:#444}
  #painel{position:fixed;left:0;right:0;bottom:0;background:#2b2b33;z-index:5;max-height:42vh;overflow-y:auto}
  #abas{display:flex;position:sticky;top:0;background:#1f1f26;overflow-x:auto}
  #abas button{flex:1 0 auto;padding:11px 10px;border:0;background:transparent;color:#aaa;font-size:13px}
  #abas button.on{color:#fff;border-bottom:3px solid #4a6cf7}
  .grade{display:flex;flex-wrap:wrap;gap:6px;padding:8px}
  .grade button,.grade input,.grade select{flex:1 1 90px;padding:11px 6px;font-size:13px;border:0;border-radius:8px;background:#4a6cf7;color:#fff}
  .grade input[type=color]{padding:0;height:42px}
  .grade .perigo{background:#d64545}
  .grade .sec{background:#555}
  .grade .ativo{background:#2e7d32}
  .grade label{flex:1 1 100%;font-size:12px;color:#ccc}
  .grade input[type=range]{padding:0;background:transparent}
  #info{position:fixed;top:36px;left:8px;font-size:12px;z-index:4;color:#ddd}
  .esc{display:none}
  .esc.on{display:flex}
  #saida{position:fixed;left:8px;right:8px;top:60px;bottom:44vh;z-index:7;background:#111;color:#9f9;font-size:11px;padding:8px;border-radius:8px;display:none;overflow:auto;white-space:pre-wrap;word-break:break-all}
  #saidaBt{position:fixed;right:12px;top:64px;z-index:8;display:none;padding:8px 12px;border:0;border-radius:8px;background:#d64545;color:#fff}
</style>
</head>
<body>
<div id="topo"><span>Editor 3D Roblox v4</span><span id="ia" onclick="conectar()">IA: desligada</span></div>
<div id="info">Toque numa peca para selecionar</div>
<div id="saida"></div>
<button id="saidaBt" onclick="fecharSaida()">Fechar</button>
<div id="painel">
  <div id="abas">
    <button class="on" onclick="aba(0)">Formas</button>
    <button onclick="aba(1)">Modelar</button>
    <button onclick="aba(2)">Material</button>
    <button onclick="aba(3)">Esqueleto</button>
    <button onclick="aba(4)">Exportar</button>
    <button onclick="aba(5)">IA</button>
    <button onclick="aba(6)">Cena</button>
  </div>
  <div class="grade esc on" id="a0">
    <button onclick="addShape('cubo')">Cubo</button>
    <button onclick="addShape('esfera')">Esfera</button>
    <button onclick="addShape('cilindro')">Cilindro</button>
    <button onclick="addShape('cone')">Cone</button>
    <button onclick="addShape('piramide')">Piramide</button>
    <button onclick="addShape('capsula')">Capsula</button>
    <button onclick="addShape('torus')">Torus</button>
    <button onclick="addShape('plano')">Plano</button>
    <button onclick="addShape('prisma')">Prisma</button>
    <button onclick="addShape('cunha')">Cunha</button>
    <button onclick="addShape('escada')">Escada</button>
    <button onclick="addShape('arco')">Arco</button>
    <button onclick="addShape('meio_cilindro')">Meio cilindro</button>
    <button onclick="addShape('anel')">Anel</button>
    <button onclick="addShape('estrela')">Estrela</button>
    <button class="sec" onclick="scaleSel(1.2)">Maior</button>
    <button class="sec" onclick="scaleSel(0.8)">Menor</button>
    <button class="sec" onclick="rotSel()">Girar</button>
  </div>
  <div class="grade esc" id="a1">
    <button id="btEdit" onclick="toggleEdit()">Modo pontos: desligado</button>
    <button id="btFace" onclick="toggleFaces()">Modo faces: desligado</button>
    <button class="sec" onclick="desfazer()">Desfazer</button>
    <button class="sec" onclick="refazer()">Refazer</button>
    <label>Pontos: toque em varios para selecionar, depois use os botoes.</label>
    <button class="sec" onclick="selecionarTudo()">Sel. tudo</button>
    <button class="sec" onclick="limparSelecao()">Limpar sel.</button>
    <button onclick="moverSelecao(0,0.3,0)">Subir</button>
    <button onclick="moverSelecao(0,-0.3,0)">Descer</button>
    <button onclick="moverSelecao(0.3,0,0)">Dir.</button>
    <button onclick="moverSelecao(-0.3,0,0)">Esq.</button>
    <button onclick="moverSelecao(0,0,0.3)">Frente</button>
    <button onclick="moverSelecao(0,0,-0.3)">Tras</button>
    <button onclick="escalarSelecao(1.2)">Aumentar sel.</button>
    <button onclick="escalarSelecao(0.8)">Diminuir sel.</button>
    <button onclick="girarSelecao('y',0.3)">Girar Y</button>
    <button onclick="girarSelecao('x',0.3)">Girar X</button>
    <button onclick="girarSelecao('z',0.3)">Girar Z</button>
    <label>Faces: toque nas faces para marcar, depois use os botoes.</label>
    <button onclick="extrudarFaces(0.8)">Extrudar</button>
    <button onclick="extrudarFaces(-0.5)">Afundar</button>
    <button class="perigo" onclick="apagarFaces()">Apagar faces</button>
    <button class="sec" onclick="selecionarTodasFaces()">Todas faces</button>
    <button class="sec" onclick="limparFaces()">Limpar faces</button>
    <label>Malha inteira:</label>
    <button onclick="subdividir()">Subdividir</button>
    <button onclick="suavizar()">Suavizar</button>
    <button class="sec" onclick="achatar('x')">Achatar X</button>
    <button class="sec" onclick="achatar('y')">Achatar Y</button>
    <button class="sec" onclick="achatar('z')">Achatar Z</button>
  </div>
  <div class="grade esc" id="a2">
    <input type="color" id="cor" value="#ff7b00" oninput="colorSel(this.value)">
    <select id="tex" onchange="texSel(this.value)">
      <option value="nenhuma">Sem textura</option>
      <option value="xadrez">Xadrez</option>
      <option value="tijolo">Tijolo</option>
      <option value="madeira">Madeira</option>
      <option value="listras">Listras</option>
      <option value="studs">Studs Roblox</option>
    </select>
    <label>Brilho</label>
    <input type="range" min="0" max="100" value="50" oninput="brilhoSel(this.value)">
    <label>Metal</label>
    <input type="range" min="0" max="100" value="0" oninput="metalSel(this.value)">
    <button class="sec" onclick="matSel('plastico')">Plastico</button>
    <button class="sec" onclick="matSel('metal')">Metal</button>
    <button class="sec" onclick="matSel('neon')">Neon</button>
    <button class="sec" onclick="matSel('vidro')">Vidro</button>
  </div>
  <div class="grade esc" id="a3">
    <label>Esqueleto: crie ossos, ligue as pecas e anime. Toque numa peca para ligar ao osso.</label>
    <button onclick="criarOsso()">Novo osso</button>
    <button onclick="osso_proximo()">Osso seguinte</button>
    <button onclick="ligarPecaOsso()">Ligar peca ao osso</button>
    <button class="sec" onclick="osso_mover(0,0.3,0)">Osso sobe</button>
    <button class="sec" onclick="osso_mover(0,-0.3,0)">Osso desce</button>
    <button class="sec" onclick="osso_mover(0.3,0,0)">Osso dir.</button>
    <button class="sec" onclick="osso_mover(-0.3,0,0)">Osso esq.</button>
    <button class="sec" onclick="osso_girar('x',0.3)">Gira X</button>
    <button class="sec" onclick="osso_girar('y',0.3)">Gira Y</button>
    <button class="sec" onclick="osso_girar('z',0.3)">Gira Z</button>
    <button class="perigo" onclick="osso_apagar()">Apagar osso</button>
    <label>Animacao: pose atual vira um quadro. Depois toque em tocar.</label>
    <button onclick="quadroNovo()">Guardar quadro</button>
    <button onclick="animTocar()">Tocar</button>
    <button class="sec" onclick="animParar()">Parar</button>
    <button class="perigo" onclick="animLimpar()">Limpar quadros</button>
  </div>
  <div class="grade esc" id="a4">
    <label>Exportar o modelo inteiro (todas as pecas da cena). O resultado aparece na tela para copiar, ou baixa como arquivo.</label>
    <button onclick="exportar('glb')">GLB (Unity, Godot, Unreal)</button>
    <button onclick="exportar('gltf')">GLTF</button>
    <button onclick="exportar('obj')">OBJ + material</button>
    <button onclick="exportar('stl')">STL</button>
    <button onclick="exportar('ply')">PLY</button>
    <button onclick="exportar('json')">JSON do projeto</button>
    <label>Roblox:</label>
    <button onclick="exportar('luau')">Script Luau (monta as pecas)</button>
    <button onclick="exportar('objroblox')">OBJ para Importador 3D</button>
  </div>
  <div class="grade esc" id="a5">
    <button onclick="conectar()">Conectar a IA</button>
    <label id="iaStatus">Status: desligada. Toque em Conectar e confirme o endereco wss do servidor.</label>
    <label>Depois de conectado, peca para a IA construir no chat. Ela cria, move, gira, pinta e apaga pecas ao vivo.</label>
  </div>
  <div class="grade esc" id="a6">
    <button onclick="salvarProjeto()">Salvar</button>
    <button onclick="carregarProjeto()">Carregar</button>
    <button class="sec" onclick="baixarProjeto()">Baixar arquivo</button>
    <button onclick="duplicar()">Duplicar</button>
    <button onclick="espelhar()">Espelhar em Z</button>
    <button class="perigo" onclick="delSel()">Apagar</button>
    <button class="perigo" onclick="limparTudo()">Limpar tudo</button>
    <button class="sec" onclick="mostrarGrade()">Grade on/off</button>
  </div>
</div><script type="importmap">{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/addons/":"https://unpkg.com/three@0.160.0/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { OBJExporter } from 'three/addons/exporters/OBJExporter.js';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';
import { PLYExporter } from 'three/addons/exporters/PLYExporter.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e1e24);
const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, 0.1, 500);
let camAngle = 0.8, camPitch = 0.6, camDist = 14;
function updateCam(){
  camera.position.set(
    Math.sin(camAngle)*Math.cos(camPitch)*camDist,
    Math.sin(camPitch)*camDist,
    Math.cos(camAngle)*Math.cos(camPitch)*camDist);
  camera.lookAt(0,0,0);
}
updateCam();

const renderer = new THREE.WebGLRenderer({antialias:true, preserveDrawingBuffer:true});
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x444455, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.2);
sun.position.set(5,10,7);
scene.add(sun);

const grid = new THREE.GridHelper(40, 40, 0x666677, 0x333340);
scene.add(grid);
window.mostrarGrade = () => { grid.visible = !grid.visible; };
const ground = new THREE.Mesh(new THREE.PlaneGeometry(40,40), new THREE.MeshBasicMaterial({visible:false}));
ground.rotation.x = -Math.PI/2;
scene.add(ground);

const parts = [];
let selected = null;
let nextId = 1;
let editando = false;
let modoFace = false;

window.aba = function(n){
  document.querySelectorAll('.esc').forEach((e,i)=>e.classList.toggle('on', i===n));
  document.querySelectorAll('#abas button').forEach((b,i)=>b.classList.toggle('on', i===n));
};

function fazerTextura(nome){
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  if(nome==='xadrez'){
    for(let y=0;y<8;y++) for(let x=0;x<8;x++){
      g.fillStyle = (x+y)%2 ? '#ffffff' : '#333333';
      g.fillRect(x*16,y*16,16,16);
    }
  } else if(nome==='tijolo'){
    g.fillStyle='#8d3b2a'; g.fillRect(0,0,128,128);
    g.strokeStyle='#d9c7b8'; g.lineWidth=3;
    for(let y=0;y<8;y++){
      g.beginPath(); g.moveTo(0,y*16); g.lineTo(128,y*16); g.stroke();
      const off = y%2 ? 0 : 16;
      for(let x=off;x<128;x+=32){ g.beginPath(); g.moveTo(x,y*16); g.lineTo(x,y*16+16); g.stroke(); }
    }
  } else if(nome==='madeira'){
    g.fillStyle='#a1692f'; g.fillRect(0,0,128,128);
    g.strokeStyle='#6d4420'; g.lineWidth=2;
    for(let i=0;i<14;i++){
      g.beginPath(); g.moveTo(0,i*9+Math.random()*4);
      g.bezierCurveTo(40,i*9+6,80,i*9-6,128,i*9+Math.random()*4); g.stroke();
    }
  } else if(nome==='listras'){
    for(let x=0;x<8;x++){ g.fillStyle = x%2 ? '#ffffff' : '#222222'; g.fillRect(x*16,0,16,128); }
  } else if(nome==='studs'){
    g.fillStyle='#bbbbbb'; g.fillRect(0,0,128,128);
    for(let y=0;y<2;y++) for(let x=0;x<2;x++){
      g.fillStyle='#d6d6d6'; g.beginPath(); g.arc(32+x*64,32+y*64,22,0,Math.PI*2); g.fill();
      g.fillStyle='#999999'; g.beginPath(); g.arc(32+x*64,36+y*64,22,0,Math.PI); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

window.texSel = function(nome){
  if(!selected) return;
  if(nome==='nenhuma'){ selected.material.map = null; }
  else { selected.material.map = fazerTextura(nome); }
  selected.material.needsUpdate = true;
  selected.userData.textura = nome;
};

function juntarGeos(lista){
  const pos = [], uv = [];
  lista.forEach(g=>{
    const gg = g.index ? g.toNonIndexed() : g;
    pos.push(...gg.attributes.position.array);
    if(gg.attributes.uv) uv.push(...gg.attributes.uv.array);
    else for(let i=0;i<gg.attributes.position.count;i++) uv.push(0,0);
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos,3));
  out.setAttribute('uv', new THREE.Float32BufferAttribute(uv,2));
  out.computeVertexNormals();
  return out;
}

function formaCunha(){
  const s = new THREE.Shape();
  s.moveTo(-1,-1); s.lineTo(1,-1); s.lineTo(-1,1); s.lineTo(-1,-1);
  const g = new THREE.ExtrudeGeometry(s, {depth:2, bevelEnabled:false});
  g.translate(0,0,-1);
  return g;
}
function formaEscada(){
  const lista = [];
  for(let i=0;i<5;i++){
    const b = new THREE.BoxGeometry(2, 0.4, 2-i*0.4);
    b.translate(0, -0.8+i*0.4, i*0.2);
    lista.push(b);
  }
  return juntarGeos(lista);
}
function formaArco(){
  const s = new THREE.Shape();
  s.moveTo(-1.2,-1); s.lineTo(1.2,-1); s.lineTo(1.2,0.2);
  s.absarc(0,0.2,1.2,0,Math.PI,false);
  s.lineTo(-1.2,-1);
  const furo = new THREE.Path();
  furo.moveTo(-0.7,-1); furo.lineTo(0.7,-1); furo.lineTo(0.7,0.2);
  furo.absarc(0,0.2,0.7,0,Math.PI,false);
  furo.lineTo(-0.7,-1);
  s.holes.push(furo);
  const g = new THREE.ExtrudeGeometry(s, {depth:1, bevelEnabled:false, curveSegments:16});
  g.translate(0,0,-0.5);
  return g;
}
function formaEstrela(){
  const s = new THREE.Shape();
  for(let i=0;i<10;i++){
    const r = i%2===0 ? 1.3 : 0.55;
    const a = Math.PI/2 + i*Math.PI/5;
    const x = Math.cos(a)*r, y = Math.sin(a)*r;
    if(i===0) s.moveTo(x,y); else s.lineTo(x,y);
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {depth:0.5, bevelEnabled:false});
  g.translate(0,0,-0.25);
  return g;
}

function geometria(tipo){
  switch(tipo){
    case 'cubo': return new THREE.BoxGeometry(2,2,2,2,2,2);
    case 'esfera': return new THREE.SphereGeometry(1.2,24,16);
    case 'cilindro': return new THREE.CylinderGeometry(1,1,2,24,2);
    case 'cone': return new THREE.ConeGeometry(1,2,24,2);
    case 'piramide': return new THREE.ConeGeometry(1.4,2,4,2);
    case 'capsula': return new THREE.CapsuleGeometry(0.8,1.4,6,16);
    case 'torus': return new THREE.TorusGeometry(1.1,0.4,12,32);
    case 'plano': return new THREE.PlaneGeometry(3,3,4,4);
    case 'prisma': return new THREE.CylinderGeometry(1.2,1.2,2,3,2);
    case 'cunha': return formaCunha();
    case 'escada': return formaEscada();
    case 'arco': return formaArco();
    case 'meio_cilindro': return new THREE.CylinderGeometry(1,1,2,24,2,false,0,Math.PI);
    case 'anel': return new THREE.RingGeometry(0.6,1.2,32,2);
    case 'estrela': return formaEstrela();
    default: return new THREE.BoxGeometry(2,2,2,2,2,2);
  }
}

function criar(tipo, opts){
  opts = opts || {};
  const geo = geometria(tipo);
  const cor = opts.cor || document.getElementById('cor').value;
  const mat = new THREE.MeshStandardMaterial({color:cor, roughness:0.5, metalness:0, side:THREE.DoubleSide});
  const m = new THREE.Mesh(geo, mat);
  const p = opts.posicao || [0,1,0];
  m.position.set(p[0],p[1],p[2]);
  if(opts.tamanho) m.scale.set(opts.tamanho[0],opts.tamanho[1],opts.tamanho[2]);
  if(opts.rotacao) m.rotation.set(opts.rotacao[0],opts.rotacao[1],opts.rotacao[2]);
  m.userData.tipo = tipo;
  m.userData.nome = opts.nome || '';
  m.userData.id = nextId++;
  scene.add(m);
  parts.push(m);
  return m;
}

window.addShape = function(tipo){ select(criar(tipo)); };

function select(m){
  if(editando) sairEdicao();
  if(modoFace) sairFaces();
  if(selected) selected.material.emissive.setHex(selected.userData.emissivo || 0x000000);
  selected = m;
  if(m){
    m.material.emissive.setHex(0x333333);
    document.getElementById('info').textContent = 'Selecionado: '+m.userData.tipo+' #'+m.userData.id;
  } else {
    document.getElementById('info').textContent = 'Toque numa peca para selecionar';
  }
}

window.scaleSel = f => { if(selected) selected.scale.multiplyScalar(f); };
window.rotSel = () => { if(selected) selected.rotation.y += Math.PI/8; };
window.colorSel = c => { if(selected) selected.material.color.set(c); };
window.brilhoSel = v => { if(selected) selected.material.roughness = 1 - v/100; };
window.metalSel = v => { if(selected) selected.material.metalness = v/100; };
window.matSel = function(nome){
  if(!selected) return;
  const m = selected.material;
  m.transparent = false; m.opacity = 1; selected.userData.emissivo = 0;
  if(nome==='plastico'){ m.roughness=0.5; m.metalness=0; }
  if(nome==='metal'){ m.roughness=0.25; m.metalness=1; }
  if(nome==='neon'){ m.roughness=0.4; m.metalness=0; selected.userData.emissivo = m.color.getHex(); }
  if(nome==='vidro'){ m.roughness=0.1; m.metalness=0; m.transparent=true; m.opacity=0.35; }
  m.needsUpdate = true;
};
window.delSel = () => {
  if(!selected) return;
  const m = selected;
  select(null);
  scene.remove(m); parts.splice(parts.indexOf(m),1);
};
window.limparTudo = () => {
  select(null);
  parts.forEach(p=>scene.remove(p)); parts.length = 0;
};
function clonarPeca(m){
  const c = new THREE.Mesh(m.geometry.clone(), m.material.clone());
  c.position.copy(m.position); c.scale.copy(m.scale); c.rotation.copy(m.rotation);
  c.userData = {...m.userData, id: nextId++};
  scene.add(c); parts.push(c);
  return c;
}
window.duplicar = () => {
  if(!selected) return;
  const c = clonarPeca(selected);
  c.position.x += 2.5;
  select(c);
};
window.espelhar = () => {
  if(!selected) return;
  const c = clonarPeca(selected);
  c.position.z = -selected.position.z;
  select(c);
};// ---------- HISTORICO ----------
const pilhaDesfazer = [];
const pilhaRefazer = [];

function tirarFoto(m){
  return {
    obj: m,
    pos: Float32Array.from(m.geometry.attributes.position.array),
    uv: m.geometry.attributes.uv ? Float32Array.from(m.geometry.attributes.uv.array) : null,
    transf: {p: m.position.toArray(), s: m.scale.toArray(), r: [m.rotation.x, m.rotation.y, m.rotation.z]}
  };
}
function aplicarFoto(f){
  const m = f.obj;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(Float32Array.from(f.pos), 3));
  if(f.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(Float32Array.from(f.uv), 2));
  g.computeVertexNormals();
  m.geometry.dispose();
  m.geometry = g;
  m.position.fromArray(f.transf.p);
  m.scale.fromArray(f.transf.s);
  m.rotation.set(f.transf.r[0], f.transf.r[1], f.transf.r[2]);
}
window.salvarEstado = function(){
  if(!selected) return;
  pilhaDesfazer.push(tirarFoto(selected));
  if(pilhaDesfazer.length > 40) pilhaDesfazer.shift();
  pilhaRefazer.length = 0;
};
function trocarFoto(de, para){
  const f = de.pop();
  if(!f) return;
  para.push(tirarFoto(f.obj));
  const estavaEditando = editando && selected === f.obj;
  const estavaFace = modoFace && selected === f.obj;
  if(estavaEditando) limparPontos();
  if(estavaFace) limparFacasVisual();
  aplicarFoto(f);
  if(estavaEditando) montarPontos();
}
window.desfazer = function(){ trocarFoto(pilhaDesfazer, pilhaRefazer); };
window.refazer = function(){ trocarFoto(pilhaRefazer, pilhaDesfazer); };

// ---------- MODO PONTOS ----------
let pontos = [];
let grupos = [];
const selecao = new Set();

function agruparVertices(geo){
  const pos = geo.attributes.position;
  const mapa = new Map();
  for(let i=0;i<pos.count;i++){
    const k = pos.getX(i).toFixed(3)+','+pos.getY(i).toFixed(3)+','+pos.getZ(i).toFixed(3);
    if(!mapa.has(k)) mapa.set(k, []);
    mapa.get(k).push(i);
  }
  return [...mapa.values()];
}

window.toggleEdit = function(){
  if(editando){ sairEdicao(); return; }
  if(!selected){ alert('Selecione uma peca primeiro'); return; }
  if(modoFace) sairFaces();
  editando = true;
  document.getElementById('btEdit').textContent = 'Modo pontos: LIGADO';
  document.getElementById('btEdit').classList.add('ativo');
  montarPontos();
};

function montarPontos(){
  limparPontos();
  grupos = agruparVertices(selected.geometry);
  const pos = selected.geometry.attributes.position;
  const bola = new THREE.SphereGeometry(0.07, 8, 8);
  grupos.forEach((g,gi)=>{
    const i = g[0];
    const p = new THREE.Mesh(bola, new THREE.MeshBasicMaterial({color:0xffeb3b, depthTest:false}));
    p.renderOrder = 10;
    p.position.set(pos.getX(i), pos.getY(i), pos.getZ(i));
    p.userData.gi = gi;
    selected.add(p);
    pontos.push(p);
  });
  pintarSelecao();
}
function limparPontos(){
  pontos.forEach(p=>{ if(p.parent) p.parent.remove(p); });
  pontos = [];
  selecao.clear();
}
function pintarSelecao(){
  pontos.forEach(p=>p.material.color.setHex(selecao.has(p.userData.gi) ? 0xff1744 : 0xffeb3b));
  if(editando) document.getElementById('info').textContent = 'Pontos selecionados: '+selecao.size;
}
function sairEdicao(){
  editando = false;
  limparPontos();
  const b = document.getElementById('btEdit');
  b.textContent = 'Modo pontos: desligado';
  b.classList.remove('ativo');
}
function escreverGrupo(gi, x, y, z){
  const pos = selected.geometry.attributes.position;
  grupos[gi].forEach(i=>pos.setXYZ(i,x,y,z));
}
function atualizarMalha(){
  const g = selected.geometry;
  g.attributes.position.needsUpdate = true;
  g.computeVertexNormals();
  g.computeBoundingSphere();
  g.computeBoundingBox();
  pontos.forEach(p=>{
    const i = grupos[p.userData.gi][0];
    p.position.set(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i));
  });
}
function centroSelecao(){
  const pos = selected.geometry.attributes.position;
  const c = new THREE.Vector3();
  selecao.forEach(gi=>{ const i = grupos[gi][0]; c.x += pos.getX(i); c.y += pos.getY(i); c.z += pos.getZ(i); });
  return c.multiplyScalar(1/Math.max(1, selecao.size));
}
window.selecionarTudo = function(){
  if(!editando) return;
  grupos.forEach((g,gi)=>selecao.add(gi));
  pintarSelecao();
};
window.limparSelecao = function(){ selecao.clear(); pintarSelecao(); };
window.moverSelecao = function(dx, dy, dz){
  if(!editando || selecao.size===0) return;
  salvarEstado();
  const pos = selected.geometry.attributes.position;
  selecao.forEach(gi=>{
    const i = grupos[gi][0];
    escreverGrupo(gi, pos.getX(i)+dx, pos.getY(i)+dy, pos.getZ(i)+dz);
  });
  atualizarMalha();
};
window.escalarSelecao = function(f){
  if(!editando || selecao.size===0) return;
  salvarEstado();
  const c = centroSelecao();
  const pos = selected.geometry.attributes.position;
  selecao.forEach(gi=>{
    const i = grupos[gi][0];
    escreverGrupo(gi, c.x+(pos.getX(i)-c.x)*f, c.y+(pos.getY(i)-c.y)*f, c.z+(pos.getZ(i)-c.z)*f);
  });
  atualizarMalha();
};
window.girarSelecao = function(eixo, ang){
  if(!editando || selecao.size===0) return;
  salvarEstado();
  const c = centroSelecao();
  const pos = selected.geometry.attributes.position;
  const q = new THREE.Quaternion().setFromAxisAngle(
    new THREE.Vector3(eixo==='x'?1:0, eixo==='y'?1:0, eixo==='z'?1:0), ang);
  selecao.forEach(gi=>{
    const i = grupos[gi][0];
    const v = new THREE.Vector3(pos.getX(i)-c.x, pos.getY(i)-c.y, pos.getZ(i)-c.z).applyQuaternion(q);
    escreverGrupo(gi, c.x+v.x, c.y+v.y, c.z+v.z);
  });
  atualizarMalha();
};

// ---------- MALHA INTEIRA ----------
function refazerPontosSeEditando(){ if(editando) montarPontos(); }

window.subdividir = function(){
  if(!selected) return;
  salvarEstado();
  const g = selected.geometry.index ? selected.geometry.toNonIndexed() : selected.geometry;
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  const novo = [], novoUv = [];
  const v = i => new THREE.Vector3(pos.getX(i),pos.getY(i),pos.getZ(i));
  const u = i => uv ? new THREE.Vector2(uv.getX(i),uv.getY(i)) : new THREE.Vector2();
  const push = (a,b,c,ua,ub,uc) => {
    [a,b,c].forEach(p=>novo.push(p.x,p.y,p.z));
    [ua,ub,uc].forEach(p=>novoUv.push(p.x,p.y));
  };
  for(let i=0;i<pos.count;i+=3){
    const a=v(i), b=v(i+1), c=v(i+2);
    const ua=u(i), ub=u(i+1), uc=u(i+2);
    const ab=a.clone().add(b).multiplyScalar(0.5);
    const bc=b.clone().add(c).multiplyScalar(0.5);
    const ca=c.clone().add(a).multiplyScalar(0.5);
    const uab=ua.clone().add(ub).multiplyScalar(0.5);
    const ubc=ub.clone().add(uc).multiplyScalar(0.5);
    const uca=uc.clone().add(ua).multiplyScalar(0.5);
    push(a,ab,ca,ua,uab,uca);
    push(ab,b,bc,uab,ub,ubc);
    push(ca,bc,c,uca,ubc,uc);
    push(ab,bc,ca,uab,ubc,uca);
  }
  const ng = new THREE.BufferGeometry();
  ng.setAttribute('position', new THREE.Float32BufferAttribute(novo,3));
  ng.setAttribute('uv', new THREE.Float32BufferAttribute(novoUv,2));
  ng.computeVertexNormals();
  selected.geometry.dispose();
  selected.geometry = ng;
  refazerPontosSeEditando();
};

window.suavizar = function(){
  if(!selected) return;
  salvarEstado();
  const geo = selected.geometry;
  const pos = geo.attributes.position;
  const gs = agruparVertices(geo);
  const idx = new Map();
  gs.forEach((g,gi)=>g.forEach(i=>idx.set(i,gi)));
  const viz = gs.map(()=>new Set());
  const total = geo.index ? geo.index.count : pos.count;
  const ler = k => geo.index ? geo.index.getX(k) : k;
  for(let k=0;k<total;k+=3){
    const t=[idx.get(ler(k)),idx.get(ler(k+1)),idx.get(ler(k+2))];
    viz[t[0]].add(t[1]).add(t[2]);
    viz[t[1]].add(t[0]).add(t[2]);
    viz[t[2]].add(t[0]).add(t[1]);
  }
  const centros = gs.map((g,gi)=>{
    const i = g[0];
    const p = new THREE.Vector3(pos.getX(i),pos.getY(i),pos.getZ(i));
    if(viz[gi].size===0) return p;
    const m = new THREE.Vector3();
    viz[gi].forEach(n=>{ const j=gs[n][0]; m.add(new THREE.Vector3(pos.getX(j),pos.getY(j),pos.getZ(j))); });
    m.multiplyScalar(1/viz[gi].size);
    return p.lerp(m, 0.5);
  });
  gs.forEach((g,gi)=>g.forEach(i=>pos.setXYZ(i,centros[gi].x,centros[gi].y,centros[gi].z)));
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  refazerPontosSeEditando();
};

window.achatar = function(eixo){
  if(!selected) return;
  salvarEstado();
  const pos = selected.geometry.attributes.position;
  let soma = 0;
  for(let i=0;i<pos.count;i++) soma += eixo==='x'?pos.getX(i):eixo==='y'?pos.getY(i):pos.getZ(i);
  const media = soma/pos.count;
  for(let i=0;i<pos.count;i++){
    if(eixo==='x') pos.setX(i, media+(pos.getX(i)-media)*0.6);
    if(eixo==='y') pos.setY(i, media+(pos.getY(i)-media)*0.6);
    if(eixo==='z') pos.setZ(i, media+(pos.getZ(i)-media)*0.6);
  }
  pos.needsUpdate = true;
  selected.geometry.computeVertexNormals();
  refazerPontosSeEditando();
};// ---------- MODO FACES ----------
const facasSel = new Set();
let malhaFaces = null;

window.toggleFaces = function(){
  if(!selected){ alert('Selecione uma peca primeiro'); return; }
  if(modoFace){ sairFaces(); return; }
  if(editando) sairEdicao();
  modoFace = true;
  facasSel.clear();
  geoSemIndice(selected);
  document.getElementById('btFace').textContent = 'Modo faces: LIGADO';
  document.getElementById('btFace').classList.add('ativo');
  desenharFaces();
};
function limparFacasVisual(){
  facasSel.clear();
  if(malhaFaces && malhaFaces.parent) malhaFaces.parent.remove(malhaFaces);
  malhaFaces = null;
}
function sairFaces(){
  modoFace = false;
  limparFacasVisual();
  const b = document.getElementById('btFace');
  b.textContent = 'Modo faces: desligado';
  b.classList.remove('ativo');
}
function geoSemIndice(m){
  if(m.geometry.index){
    const ng = m.geometry.toNonIndexed();
    m.geometry.dispose();
    m.geometry = ng;
  }
}
function desenharFaces(){
  if(malhaFaces && malhaFaces.parent) malhaFaces.parent.remove(malhaFaces);
  malhaFaces = null;
  if(facasSel.size === 0) return;
  const pos = selected.geometry.attributes.position;
  const arr = [];
  facasSel.forEach(f=>{
    for(let k=0;k<3;k++){
      const i = f*3+k;
      arr.push(pos.getX(i), pos.getY(i), pos.getZ(i));
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(arr,3));
  malhaFaces = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color:0xff1744, side:THREE.DoubleSide, depthTest:false, transparent:true, opacity:0.7}));
  malhaFaces.renderOrder = 11;
  malhaFaces.raycast = ()=>{};
  selected.add(malhaFaces);
}
function normalDaFace(f){
  const pos = selected.geometry.attributes.position;
  const a = new THREE.Vector3(pos.getX(f*3),pos.getY(f*3),pos.getZ(f*3));
  const b = new THREE.Vector3(pos.getX(f*3+1),pos.getY(f*3+1),pos.getZ(f*3+1));
  const c = new THREE.Vector3(pos.getX(f*3+2),pos.getY(f*3+2),pos.getZ(f*3+2));
  return b.sub(a).cross(c.sub(a)).normalize();
}
function tocarFace(e){
  setPtr(e);
  const hit = ray.intersectObject(selected, false)[0];
  if(!hit || hit.faceIndex === undefined || hit.faceIndex === null) return;
  const f = hit.faceIndex;
  if(facasSel.has(f)) facasSel.delete(f); else facasSel.add(f);
  desenharFaces();
  document.getElementById('info').textContent = 'Faces selecionadas: '+facasSel.size;
}
window.extrudarFaces = function(dist){
  if(!modoFace || facasSel.size===0) return;
  salvarEstado();
  const g = selected.geometry;
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  const novo = [], novoUv = [];
  const chave = (x,y,z)=>x.toFixed(3)+','+y.toFixed(3)+','+z.toFixed(3);
  const aresta = new Map();
  const sel = [...facasSel];
  sel.forEach(f=>{
    for(let k=0;k<3;k++){
      const i = f*3+k, j = f*3+(k+1)%3;
      const ka = chave(pos.getX(i),pos.getY(i),pos.getZ(i));
      const kb = chave(pos.getX(j),pos.getY(j),pos.getZ(j));
      const kk = ka<kb ? ka+'|'+kb : kb+'|'+ka;
      aresta.set(kk, (aresta.get(kk)||0)+1);
    }
  });
  const vs = i => new THREE.Vector3(pos.getX(i),pos.getY(i),pos.getZ(i));
  const us = i => uv ? [uv.getX(i),uv.getY(i)] : [0,0];
  for(let f=0; f<pos.count/3; f++){
    if(!facasSel.has(f)){
      for(let k=0;k<3;k++){
        const i=f*3+k; novo.push(pos.getX(i),pos.getY(i),pos.getZ(i)); novoUv.push(...us(i));
      }
    }
  }
  sel.forEach(f=>{
    const n = normalDaFace(f).multiplyScalar(dist);
    const vv = [0,1,2].map(k=>vs(f*3+k));
    const uu = [0,1,2].map(k=>us(f*3+k));
    const topo = vv.map(v=>v.clone().add(n));
    topo.forEach(p=>novo.push(p.x,p.y,p.z));
    uu.forEach(u=>novoUv.push(...u));
    for(let k=0;k<3;k++){
      const a = vv[k], b = vv[(k+1)%3];
      const ka = chave(a.x,a.y,a.z), kb = chave(b.x,b.y,b.z);
      const kk = ka<kb ? ka+'|'+kb : kb+'|'+ka;
      if(aresta.get(kk)===1){
        const at = topo[k], bt = topo[(k+1)%3];
        [a,b,bt, a,bt,at].forEach(p=>novo.push(p.x,p.y,p.z));
        for(let q=0;q<6;q++) novoUv.push(0,0);
      }
    }
  });
  const ng = new THREE.BufferGeometry();
  ng.setAttribute('position', new THREE.Float32BufferAttribute(novo,3));
  ng.setAttribute('uv', new THREE.Float32BufferAttribute(novoUv,2));
  ng.computeVertexNormals();
  selected.geometry.dispose();
  selected.geometry = ng;
  limparFacasVisual();
};
window.apagarFaces = function(){
  if(!modoFace || facasSel.size===0) return;
  salvarEstado();
  const pos = selected.geometry.attributes.position;
  const uv = selected.geometry.attributes.uv;
  const novo = [], novoUv = [];
  for(let f=0; f<pos.count/3; f++){
    if(facasSel.has(f)) continue;
    for(let k=0;k<3;k++){
      const i=f*3+k;
      novo.push(pos.getX(i),pos.getY(i),pos.getZ(i));
      novoUv.push(uv?uv.getX(i):0, uv?uv.getY(i):0);
    }
  }
  const ng = new THREE.BufferGeometry();
  ng.setAttribute('position', new THREE.Float32BufferAttribute(novo,3));
  ng.setAttribute('uv', new THREE.Float32BufferAttribute(novoUv,2));
  ng.computeVertexNormals();
  selected.geometry.dispose();
  selected.geometry = ng;
  limparFacasVisual();
};
window.selecionarTodasFaces = function(){
  if(!modoFace) return;
  const n = selected.geometry.attributes.position.count/3;
  for(let f=0;f<n;f++) facasSel.add(f);
  desenharFaces();
};
window.limparFaces = function(){ limparFacasVisual(); };

// ---------- ESQUELETO E ANIMACAO ----------
const ossos = [];
let ossoAtual = -1;
let nextOsso = 1;
const quadros = [];
let animando = false;
let animT = 0;
let animIdx = 0;

function criarOsso(){
  const pai = ossoAtual >= 0 ? ossos[ossoAtual] : null;
  const g = new THREE.Group();
  g.userData.osso = nextOsso++;
  g.userData.pecas = [];
  const visual = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 10, 10),
    new THREE.MeshBasicMaterial({color:0x00e5ff, depthTest:false}));
  visual.renderOrder = 12;
  visual.raycast = ()=>{};
  g.add(visual);
  g.userData.visual = visual;
  g.position.set(0, pai ? 1 : 1, 0);
  if(pai){ pai.add(g); g.position.set(0,1,0); }
  else scene.add(g);
  g.userData.pai = pai;
  ossos.push(g);
  ossoAtual = ossos.length-1;
  pintarOssos();
  document.getElementById('info').textContent = 'Osso '+g.userData.osso+' criado ('+ossos.length+' no total)';
}
window.criarOsso = criarOsso;

function pintarOssos(){
  ossos.forEach((o,i)=>o.userData.visual.material.color.setHex(i===ossoAtual ? 0xff1744 : 0x00e5ff));
}
window.osso_proximo = function(){
  if(ossos.length===0) return;
  ossoAtual = (ossoAtual+1) % ossos.length;
  pintarOssos();
  document.getElementById('info').textContent = 'Osso atual: '+ossos[ossoAtual].userData.osso;
};
window.osso_mover = function(dx,dy,dz){
  if(ossoAtual<0) return;
  ossos[ossoAtual].position.add(new THREE.Vector3(dx,dy,dz));
};
window.osso_girar = function(eixo, ang){
  if(ossoAtual<0) return;
  ossos[ossoAtual].rotation[eixo] += ang;
};
window.osso_apagar = function(){
  if(ossoAtual<0) return;
  const o = ossos[ossoAtual];
  (o.userData.pecas||[]).forEach(p=>{ scene.attach(p); });
  const filhos = ossos.filter(x=>x.userData.pai===o);
  filhos.forEach(f=>{ f.userData.pai = o.userData.pai; (o.userData.pai||scene).attach(f); });
  if(o.parent) o.parent.remove(o);
  ossos.splice(ossoAtual,1);
  ossoAtual = ossos.length-1;
  pintarOssos();
};
window.ligarPecaOsso = function(){
  if(!selected){ alert('Selecione uma peca primeiro'); return; }
  if(ossoAtual<0){ alert('Crie um osso primeiro'); return; }
  const o = ossos[ossoAtual];
  o.attach(selected);
  if(!o.userData.pecas.includes(selected)) o.userData.pecas.push(selected);
  document.getElementById('info').textContent = 'Peca '+selected.userData.id+' ligada ao osso '+o.userData.osso;
};

function poseAtual(){
  return ossos.map(o=>({p:o.position.toArray(), q:o.quaternion.toArray()}));
}
window.quadroNovo = function(){
  if(ossos.length===0){ alert('Crie ossos primeiro'); return; }
  quadros.push(poseAtual());
  document.getElementById('info').textContent = 'Quadro '+quadros.length+' guardado';
};
window.animTocar = function(){
  if(quadros.length<2){ alert('Guarde pelo menos 2 quadros'); return; }
  animando = true; animT = 0; animIdx = 0;
};
window.animParar = function(){ animando = false; };
window.animLimpar = function(){ quadros.length = 0; animando = false; };

const qA = new THREE.Quaternion(), qB = new THREE.Quaternion();
function animarPasso(dt){
  if(!animando || quadros.length<2) return;
  animT += dt*1.2;
  if(animT >= 1){ animT = 0; animIdx = (animIdx+1) % quadros.length; }
  const a = quadros[animIdx], b = quadros[(animIdx+1) % quadros.length];
  ossos.forEach((o,i)=>{
    if(!a[i] || !b[i]) return;
    o.position.set(
      a[i].p[0]+(b[i].p[0]-a[i].p[0])*animT,
      a[i].p[1]+(b[i].p[1]-a[i].p[1])*animT,
      a[i].p[2]+(b[i].p[2]-a[i].p[2])*animT);
    qA.fromArray(a[i].q); qB.fromArray(b[i].q);
    o.quaternion.copy(qA.slerp(qB, animT));
  });
  }// ---------- EXPORTACAO ----------
function raizExport(){
  const raiz = new THREE.Group();
  parts.forEach(p=>{
    p.updateMatrixWorld(true);
    const c = new THREE.Mesh(p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone(), p.material.clone());
    c.applyMatrix4(p.matrixWorld);
    c.name = (p.userData.nome || p.userData.tipo || 'peca')+'_'+p.userData.id;
    raiz.add(c);
  });
  return raiz;
}

function mostrarSaida(texto){
  const s = document.getElementById('saida');
  s.textContent = texto;
  s.style.display = 'block';
  document.getElementById('saidaBt').style.display = 'block';
}
window.fecharSaida = function(){
  document.getElementById('saida').style.display = 'none';
  document.getElementById('saidaBt').style.display = 'none';
};

function baixarArquivo(conteudo, nome, tipo){
  const blob = conteudo instanceof Blob ? conteudo : new Blob([conteudo], {type:tipo});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  setTimeout(()=>{ document.body.removeChild(a); URL.revokeObjectURL(a.href); }, 1000);
}

function luauDoModelo(){
  const linhas = [];
  linhas.push('-- Gerado pelo Editor 3D. Cole no Rustudio (script no ServerScriptService) e execute.');
  linhas.push('local modelo = Instance.new("Model")');
  linhas.push('modelo.Name = "ModeloDoEditor"');
  linhas.push('local function peca(forma, nome, pos, tam, rot, cor, material, transp)');
  linhas.push('\tlocal p = Instance.new("Part")');
  linhas.push('\tp.Name = nome; p.Anchored = true; p.Shape = forma');
  linhas.push('\tp.Size = tam; p.Color = cor; p.Material = material; p.Transparency = transp');
  linhas.push('\tp.CFrame = CFrame.new(pos) * CFrame.Angles(rot.X, rot.Y, rot.Z)');
  linhas.push('\tp.Parent = modelo');
  linhas.push('\treturn p');
  linhas.push('end');
  parts.forEach(p=>{
    p.updateMatrixWorld(true);
    const pos = new THREE.Vector3(), q = new THREE.Quaternion(), esc = new THREE.Vector3();
    p.matrixWorld.decompose(pos, q, esc);
    const eul = new THREE.Euler().setFromQuaternion(q, 'XYZ');
    p.geometry.computeBoundingBox();
    const bb = p.geometry.boundingBox;
    const tam = new THREE.Vector3(
      Math.max(0.05,(bb.max.x-bb.min.x)*Math.abs(esc.x)),
      Math.max(0.05,(bb.max.y-bb.min.y)*Math.abs(esc.y)),
      Math.max(0.05,(bb.max.z-bb.min.z)*Math.abs(esc.z)));
    const c = p.material.color;
    const cor = 'Color3.fromRGB('+Math.round(c.r*255)+','+Math.round(c.g*255)+','+Math.round(c.b*255)+')';
    let forma = 'Enum.PartType.Block';
    if(p.userData.tipo==='esfera') forma = 'Enum.PartType.Ball';
    if(p.userData.tipo==='cilindro') forma = 'Enum.PartType.Cylinder';
    let mat = 'Enum.Material.Plastic';
    if(p.material.metalness>0.6) mat = 'Enum.Material.Metal';
    if(p.userData.emissivo) mat = 'Enum.Material.Neon';
    if(p.material.transparent && p.material.opacity<0.6) mat = 'Enum.Material.Glass';
    const transp = p.material.transparent ? (1-p.material.opacity).toFixed(2) : '0';
    const nome = (p.userData.nome || p.userData.tipo || 'Peca')+'_'+p.userData.id;
    linhas.push('peca('+forma+', "'+nome+'", Vector3.new('+pos.x.toFixed(3)+','+pos.y.toFixed(3)+','+pos.z.toFixed(3)+'), Vector3.new('+tam.x.toFixed(3)+','+tam.y.toFixed(3)+','+tam.z.toFixed(3)+'), Vector3.new('+eul.x.toFixed(4)+','+eul.y.toFixed(4)+','+eul.z.toFixed(4)+'), '+cor+', '+mat+', '+transp+')');
  });
  linhas.push('modelo.Parent = workspace');
  return linhas.join('\n');
}

window.exportar = function(formato){
  if(parts.length===0){ alert('A cena esta vazia'); return; }
  const raiz = raizExport();
  try {
    if(formato==='glb' || formato==='gltf'){
      new GLTFExporter().parse(raiz, res=>{
        if(formato==='glb') baixarArquivo(new Blob([res],{type:'model/gltf-binary'}), 'modelo.glb');
        else baixarArquivo(JSON.stringify(res), 'modelo.gltf', 'model/gltf+json');
        document.getElementById('info').textContent = 'Exportado '+formato.toUpperCase();
      }, err=>alert('Erro ao exportar: '+err), {binary: formato==='glb'});
    } else if(formato==='obj' || formato==='objroblox'){
      const obj = new OBJExporter().parse(raiz);
      baixarArquivo(obj, 'modelo.obj', 'text/plain');
      const mtl = [];
      parts.forEach(p=>{
        const c = p.material.color;
        mtl.push('newmtl '+((p.userData.nome||p.userData.tipo||'peca')+'_'+p.userData.id));
        mtl.push('Kd '+c.r.toFixed(4)+' '+c.g.toFixed(4)+' '+c.b.toFixed(4));
        mtl.push('d '+(p.material.transparent ? p.material.opacity : 1));
        mtl.push('');
      });
      baixarArquivo(mtl.join('\n'), 'modelo.mtl', 'text/plain');
      document.getElementById('info').textContent = 'OBJ e MTL baixados';
    } else if(formato==='stl'){
      baixarArquivo(new STLExporter().parse(raiz), 'modelo.stl', 'text/plain');
      document.getElementById('info').textContent = 'STL baixado';
    } else if(formato==='ply'){
      new PLYExporter().parse(raiz, res=>{
        baixarArquivo(res, 'modelo.ply', 'text/plain');
        document.getElementById('info').textContent = 'PLY baixado';
      }, {binary:false});
    } else if(formato==='json'){
      baixarProjeto();
    } else if(formato==='luau'){
      const t = luauDoModelo();
      mostrarSaida(t);
      baixarArquivo(t, 'modelo.lua', 'text/plain');
      document.getElementById('info').textContent = 'Script Luau gerado ('+parts.length+' pecas)';
    }
  } catch(e){
    alert('Erro ao exportar: '+e.message);
  }
};

// ---------- SALVAR E CARREGAR ----------
function serializarPeca(m){
  m.updateMatrixWorld(true);
  const g = m.geometry;
  const copia = g.index ? g.toNonIndexed() : g;
  const pos = copia.attributes.position;
  const uv = copia.attributes.uv;
  const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  m.matrixWorld.decompose(p, q, s);
  const e = new THREE.Euler().setFromQuaternion(q, 'XYZ');
  return {
    id: m.userData.id,
    tipo: m.userData.tipo,
    nome: m.userData.nome || '',
    textura: m.userData.textura || 'nenhuma',
    emissivo: m.userData.emissivo || 0,
    pos: Array.from(pos.array, v=>Math.round(v*10000)/10000),
    uv: uv ? Array.from(uv.array, v=>Math.round(v*10000)/10000) : null,
    p: p.toArray(), s: s.toArray(), r: [e.x, e.y, e.z],
    cor: '#'+m.material.color.getHexString(),
    rug: m.material.roughness,
    met: m.material.metalness,
    transp: m.material.transparent,
    op: m.material.opacity
  };
}
window.salvarProjeto = function(){
  try {
    const dados = {versao:4, proximoId:nextId, pecas: parts.map(serializarPeca)};
    localStorage.setItem('projeto3d', JSON.stringify(dados));
    document.getElementById('info').textContent = 'Projeto salvo ('+parts.length+' pecas)';
  } catch(e){
    alert('Nao consegui salvar: '+e.message);
  }
};
window.carregarProjeto = function(){
  const txt = localStorage.getItem('projeto3d');
  if(!txt){ alert('Nao tem projeto salvo'); return; }
  const dados = JSON.parse(txt);
  limparTudo();
  dados.pecas.forEach(d=>{
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(d.pos,3));
    if(d.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(d.uv,2));
    g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({color:d.cor, roughness:d.rug, metalness:d.met, side:THREE.DoubleSide, transparent:d.transp, opacity:d.op});
    const m = new THREE.Mesh(g, mat);
    m.position.fromArray(d.p);
    m.scale.fromArray(d.s);
    m.rotation.set(d.r[0],d.r[1],d.r[2]);
    m.userData.id = d.id;
    m.userData.tipo = d.tipo;
    m.userData.nome = d.nome || '';
    m.userData.textura = d.textura;
    m.userData.emissivo = d.emissivo;
    if(d.textura && d.textura !== 'nenhuma'){ mat.map = fazerTextura(d.textura); }
    scene.add(m);
    parts.push(m);
  });
  nextId = dados.proximoId || (parts.length+1);
  document.getElementById('info').textContent = 'Projeto carregado ('+parts.length+' pecas)';
};
window.baixarProjeto = function(){
  const dados = {versao:4, proximoId:nextId, pecas: parts.map(serializarPeca)};
  baixarArquivo(JSON.stringify(dados), 'meu-modelo.json', 'application/json');
};
setInterval(()=>{ if(parts.length){ try { salvarProjeto(); } catch(e){} } }, 30000);// ---------- COMANDOS DA IA ----------
function achar(id){ return parts.find(p=>p.userData.id===id); }
function comoSelecionado(m, fn){
  const antes = selected;
  selected = m;
  try { fn(); } finally { selected = antes; }
}
function geoMundo(m){
  m.updateMatrixWorld(true);
  const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
  g.applyMatrix4(m.matrixWorld);
  return g;
}
function unirPecas(lista){
  const junta = juntarGeos(lista.map(geoMundo));
  const base = lista[0];
  const m = new THREE.Mesh(junta, base.material.clone());
  m.userData = {tipo:'uniao', id: nextId++, nome: base.userData.nome || ''};
  scene.add(m); parts.push(m);
  lista.forEach(p=>{ scene.remove(p); parts.splice(parts.indexOf(p),1); });
  return m;
}
function furar(alvo, furador){
  const ga = geoMundo(alvo);
  furador.updateMatrixWorld(true);
  const caixa = new THREE.Box3().setFromObject(furador);
  const pos = ga.attributes.position;
  const uv = ga.attributes.uv;
  const novo = [], novoUv = [];
  const centro = new THREE.Vector3();
  for(let i=0;i<pos.count;i+=3){
    centro.set(
      (pos.getX(i)+pos.getX(i+1)+pos.getX(i+2))/3,
      (pos.getY(i)+pos.getY(i+1)+pos.getY(i+2))/3,
      (pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/3);
    if(caixa.containsPoint(centro)) continue;
    for(let k=0;k<3;k++){
      novo.push(pos.getX(i+k),pos.getY(i+k),pos.getZ(i+k));
      novoUv.push(uv?uv.getX(i+k):0, uv?uv.getY(i+k):0);
    }
  }
  const ng = new THREE.BufferGeometry();
  ng.setAttribute('position', new THREE.Float32BufferAttribute(novo,3));
  ng.setAttribute('uv', new THREE.Float32BufferAttribute(novoUv,2));
  ng.computeVertexNormals();
  alvo.geometry.dispose();
  alvo.geometry = ng;
  alvo.position.set(0,0,0); alvo.scale.set(1,1,1); alvo.rotation.set(0,0,0);
  scene.remove(furador); parts.splice(parts.indexOf(furador),1);
}

function executar(cmd){
  const a = cmd.args || {};
  switch(cmd.acao){
    case 'criar_peca': {
      const m = criar(a.tipo || 'cubo', a);
      return {ok:true, id:m.userData.id};
    }
    case 'mover': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      m.position.set(a.posicao[0],a.posicao[1],a.posicao[2]);
      return {ok:true};
    }
    case 'escalar': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      m.scale.set(a.tamanho[0],a.tamanho[1],a.tamanho[2]);
      return {ok:true};
    }
    case 'girar': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      m.rotation.set(a.rotacao[0],a.rotacao[1],a.rotacao[2]);
      return {ok:true};
    }
    case 'pintar': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      m.material.color.set(a.cor);
      return {ok:true};
    }
    case 'material': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      comoSelecionado(m, ()=>{
        if(a.material) matSel(a.material);
        if(a.brilho !== undefined) brilhoSel(a.brilho);
        if(a.metal !== undefined) metalSel(a.metal);
      });
      return {ok:true};
    }
    case 'textura': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      comoSelecionado(m, ()=>texSel(a.textura));
      return {ok:true};
    }
    case 'apagar': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      if(selected===m) select(null);
      scene.remove(m); parts.splice(parts.indexOf(m),1);
      return {ok:true};
    }
    case 'duplicar': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      const c = clonarPeca(m);
      if(a.posicao) c.position.set(a.posicao[0],a.posicao[1],a.posicao[2]);
      return {ok:true, id:c.userData.id};
    }
    case 'espelhar': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      const c = clonarPeca(m);
      c.position[a.eixo] = -m.position[a.eixo];
      return {ok:true, id:c.userData.id};
    }
    case 'extrudar_topo': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      const pos = m.geometry.attributes.position;
      let maxY = -Infinity;
      for(let i=0;i<pos.count;i++) maxY = Math.max(maxY, pos.getY(i));
      for(let i=0;i<pos.count;i++){ if(pos.getY(i) > maxY-0.001) pos.setY(i, pos.getY(i)+a.distancia); }
      pos.needsUpdate = true;
      m.geometry.computeVertexNormals();
      return {ok:true};
    }
    case 'subdividir': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      comoSelecionado(m, ()=>subdividir());
      return {ok:true};
    }
    case 'suavizar': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      comoSelecionado(m, ()=>{ for(let i=0;i<(a.vezes||1);i++) suavizar(); });
      return {ok:true};
    }
    case 'mover_vertices': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      const pos = m.geometry.attributes.position;
      let n = 0;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
        if(x>=a.caixa_min[0]&&x<=a.caixa_max[0]&&y>=a.caixa_min[1]&&y<=a.caixa_max[1]&&z>=a.caixa_min[2]&&z<=a.caixa_max[2]){
          pos.setXYZ(i, x+a.deslocamento[0], y+a.deslocamento[1], z+a.deslocamento[2]); n++;
        }
      }
      pos.needsUpdate = true;
      m.geometry.computeVertexNormals();
      return {ok:true, movidos:n};
    }
    case 'uniao': {
      const lista = a.ids.map(achar);
      if(lista.some(x=>!x)) return {ok:false, erro:'algum id nao existe'};
      if(selected && lista.includes(selected)) select(null);
      const m = unirPecas(lista);
      return {ok:true, id:m.userData.id};
    }
    case 'furo': {
      const t = achar(a.alvo), f = achar(a.furador);
      if(!t || !f) return {ok:false, erro:'id nao existe'};
      if(selected===f || selected===t) select(null);
      furar(t, f);
      return {ok:true};
    }
    case 'nome': {
      const m = achar(a.id); if(!m) return {ok:false, erro:'id nao existe'};
      m.userData.nome = a.nome;
      return {ok:true};
    }
    case 'camera': {
      camAngle = a.angulo; camPitch = Math.min(1.4, Math.max(0.05, a.altura)); camDist = Math.min(60, Math.max(3, a.distancia));
      updateCam();
      return {ok:true};
    }
    case 'capturar_tela': {
      renderer.render(scene, camera);
      return {ok:true, imagem: renderer.domElement.toDataURL('image/jpeg', 0.7)};
    }
    case 'listar': {
      return {ok:true, pecas: parts.map(p=>({
        id:p.userData.id, nome:p.userData.nome||'', tipo:p.userData.tipo,
        posicao:p.position.toArray(),
        tamanho:p.scale.toArray(),
        rotacao:[p.rotation.x,p.rotation.y,p.rotation.z],
        cor:'#'+p.material.color.getHexString()
      }))};
    }
    case 'limpar': {
      limparTudo();
      return {ok:true};
    }
    default: return {ok:false, erro:'acao desconhecida'};
  }
}

let ws = null;
window.conectar = function(){
  const url = prompt('Endereco do servidor', localStorage.getItem('srv') || 'wss://editor3d-servidor.onrender.com/editor');
  if(!url) return;
  localStorage.setItem('srv', url);
  const tag = document.getElementById('ia');
  const st = document.getElementById('iaStatus');
  try { ws = new WebSocket(url); } catch(e){ tag.textContent='IA: erro'; return; }
  ws.onopen = ()=>{ tag.textContent='IA: conectada'; tag.style.background='#2e7d32'; st.textContent='Status: conectada'; };
  ws.onclose = ()=>{ tag.textContent='IA: desligada'; tag.style.background='#444'; st.textContent='Status: desligada'; };
  ws.onerror = ()=>{ tag.textContent='IA: erro'; tag.style.background='#b71c1c'; st.textContent='Status: erro de conexao'; };
  ws.onmessage = ev=>{
    let cmd; try{ cmd = JSON.parse(ev.data); }catch(e){ return; }
    let res;
    try{ res = executar(cmd); }catch(e){ res = {ok:false, erro:String(e)}; }
    ws.send(JSON.stringify({reqId:cmd.reqId, resultado:res}));
  };
};

// ---------- TOQUE ----------
const ray = new THREE.Raycaster();
const ptr = new THREE.Vector2();
function setPtr(e){
  ptr.x = (e.clientX/innerWidth)*2-1;
  ptr.y = -(e.clientY/innerHeight)*2+1;
  ray.setFromCamera(ptr, camera);
}
let mode = null, lastX=0, lastY=0, moveu = false, inicioX=0, inicioY=0;
const touches = new Map();
let pinchStart = 0;
let pontoArrastado = null;
const planoArrasto = new THREE.Plane();

const el = renderer.domElement;
el.addEventListener('pointerdown', e=>{
  touches.set(e.pointerId, {x:e.clientX,y:e.clientY});
  if(touches.size===2){
    const [a,b] = [...touches.values()];
    pinchStart = Math.hypot(a.x-b.x, a.y-b.y);
    mode = 'pinch';
    return;
  }
  moveu = false; inicioX = lastX = e.clientX; inicioY = lastY = e.clientY;
  setPtr(e);
  if(editando){
    let melhor = null, melhorD = 1e9;
    pontos.forEach(p=>{
      const w = new THREE.Vector3(); p.getWorldPosition(w);
      const d = ray.ray.distanceToPoint(w);
      const limite = w.distanceTo(camera.position)*0.04;
      if(d < limite && d < melhorD){ melhor = p; melhorD = d; }
    });
    if(melhor){
      const gi = melhor.userData.gi;
      if(selecao.has(gi)) selecao.delete(gi); else selecao.add(gi);
      pintarSelecao();
      pontoArrastado = melhor;
      mode = 'ponto';
      const w = new THREE.Vector3(); melhor.getWorldPosition(w);
      const n = new THREE.Vector3(); camera.getWorldDirection(n);
      planoArrasto.setFromNormalAndCoplanarPoint(n, w);
      salvarEstado();
    } else { mode = 'orbit'; }
    return;
  }
  if(modoFace){ mode = 'face'; return; }
  const hit = ray.intersectObjects(parts)[0];
  if(hit){ select(hit.object); mode='drag'; }
  else { select(null); mode='orbit'; }
});
el.addEventListener('pointermove', e=>{
  if(!touches.has(e.pointerId)) return;
  touches.set(e.pointerId, {x:e.clientX,y:e.clientY});
  if(Math.hypot(e.clientX-inicioX, e.clientY-inicioY) > 8) moveu = true;
  if(mode==='pinch' && touches.size>=2){
    const [a,b] = [...touches.values()];
    const d = Math.hypot(a.x-b.x, a.y-b.y);
    camDist = Math.min(60, Math.max(3, camDist*(pinchStart/d)));
    pinchStart = d;
    updateCam();
  } else if(mode==='ponto' && pontoArrastado && moveu){
    setPtr(e);
    const alvo = new THREE.Vector3();
    if(ray.ray.intersectPlane(planoArrasto, alvo)){
      const local = selected.worldToLocal(alvo.clone());
      escreverGrupo(pontoArrastado.userData.gi, local.x, local.y, local.z);
      atualizarMalha();
    }
  } else if(mode==='drag' && selected){
    setPtr(e);
    const hit = ray.intersectObject(ground)[0];
    if(hit){
      selected.position.x = hit.point.x;
      selected.position.z = hit.point.z;
    }
  } else if(mode==='orbit' || (mode==='face' && moveu)){
    camAngle -= (e.clientX-lastX)*0.01;
    camPitch = Math.min(1.4, Math.max(0.1, camPitch + (e.clientY-lastY)*0.01));
    lastX=e.clientX; lastY=e.clientY;
    updateCam();
  }
});
function up(e){
  if(mode==='face' && !moveu && touches.size===1) tocarFace(e);
  touches.delete(e.pointerId);
  if(touches.size<2 && mode==='pinch') mode=null;
  if(touches.size===0){ mode=null; pontoArrastado=null; }
}
el.addEventListener('pointerup', up);
el.addEventListener('pointercancel', up);

addEventListener('resize', ()=>{
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

const relogio = new THREE.Clock();
renderer.setAnimationLoop(()=>{
  animarPasso(relogio.getDelta());
  renderer.render(scene,camera);
});
</script>
</body>
</html>
