
/* ================= 3D hangar (three.js, loaded after first paint) ================= */
(function(){
function boot(){
if(!window.THREE)return;
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const CYAN=0x0891c9,NAVY=0x151c36,YELLOW=0xffd02e;

function canvasTex(w,h,draw){
  const c=document.createElement("canvas");c.width=w;c.height=h;
  draw(c.getContext("2d"),w,h);
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;
  if(THREE.SRGBColorSpace)t.colorSpace=THREE.SRGBColorSpace;return t;
}
/* fuselage livery: u wraps around body, v runs tail(bottom)->nose(top) */
const liveryTex=canvasTex(2048,1024,(g,w,h)=>{
  g.fillStyle="#fbfcfe";g.fillRect(0,0,w,h);
  const belly=g.createLinearGradient(0,0,w,0);
  belly.addColorStop(0,"rgba(160,175,210,.0)");belly.addColorStop(.25,"rgba(160,175,210,.45)");
  belly.addColorStop(.5,"rgba(160,175,210,0)");belly.addColorStop(1,"rgba(160,175,210,0)");
  g.fillStyle=belly;g.fillRect(0,0,w,h);
  /* cyan cheatline swoosh + yellow pinstripe, both sides */
  [.5,0,1].forEach(u=>{
    const x=u*w;
    g.fillStyle="#0891c9";g.beginPath();
    g.moveTo(x-52,h*.98);g.quadraticCurveTo(x+34,h*.55,x-6,h*.08);
    g.lineTo(x+40,h*.08);g.quadraticCurveTo(x+80,h*.55,x+4,h*.98);g.closePath();g.fill();
    g.fillStyle="#ffd02e";g.beginPath();
    g.moveTo(x+8,h*.98);g.quadraticCurveTo(x+84,h*.55,x+44,h*.08);
    g.lineTo(x+58,h*.08);g.quadraticCurveTo(x+98,h*.55,x+22,h*.98);g.closePath();g.fill();
  });
  /* passenger windows */
  [.462,.038,.962].forEach(u=>{
    const x=u*w;
    for(let i=0;i<30;i++){
      const y=h*.15+i*(h*.69/30);
      if(i===3||i===24)continue;
      g.fillStyle="#151c36";g.beginPath();g.roundRect(x-13,y,26,18,8);g.fill();
      g.fillStyle="rgba(160,210,255,.65)";g.beginPath();g.roundRect(x-9,y+2,10,6,3);g.fill();
    }
    g.strokeStyle="rgba(90,105,150,.7)";g.lineWidth=3;
    [h*.20,h*.80].forEach(y=>{g.beginPath();g.roundRect(x-30,y,60,88,14);g.stroke()});
  });
  /* wordmark near nose */
  [[.435,-Math.PI/2],[.09,Math.PI/2]].forEach(([u,rot])=>{
    g.save();g.translate(u*w,h*.30);g.rotate(rot);
    g.font="900 54px Archivo,Arial,sans-serif";g.textAlign="left";
    const pw=g.measureText("paper").width,fw=g.measureText("fly").width;
    g.fillStyle="#151c36";g.fillText("paper",-(pw+fw)/2,0);
    g.fillStyle="#0891c9";g.fillText("fly",-(pw+fw)/2+pw,0);g.restore();
  });
  g.save();g.translate(w*.44,h*.90);g.rotate(-Math.PI/2);
  g.font="700 30px 'IBM Plex Mono',monospace";g.fillStyle="#5b6482";
  g.textAlign="center";g.fillText("PF-0625",0,0);g.restore();
});
const tailTex=canvasTex(512,512,(g,w,h)=>{
  const lg=g.createLinearGradient(0,h,w,0);
  lg.addColorStop(0,"#0e7490");lg.addColorStop(.6,"#0891c9");lg.addColorStop(1,"#22d3ee");
  g.fillStyle=lg;g.fillRect(0,0,w,h);
  g.fillStyle="#ffd02e";g.beginPath();
  g.moveTo(0,h*.86);g.quadraticCurveTo(w*.55,h*.62,w,h*.70);g.lineTo(w,h);g.lineTo(0,h);g.closePath();g.fill();
  g.strokeStyle="#ffffff";g.lineCap="round";
  g.lineWidth=30;g.beginPath();g.moveTo(64,392);g.quadraticCurveTo(220,238,446,112);g.stroke();
  g.lineWidth=19;g.beginPath();g.moveTo(88,448);g.quadraticCurveTo(252,322,432,218);g.stroke();
  g.lineWidth=12;g.beginPath();g.moveTo(118,490);g.quadraticCurveTo(272,398,414,316);g.stroke();
});
/* detailed wing skin: panel lines, rivets, access panels, walkway, NO STEP */
const wingTex=canvasTex(1024,1024,(g,w,h)=>{
  const lg=g.createLinearGradient(0,0,w,0);
  lg.addColorStop(0,"#ccd6ec");lg.addColorStop(.6,"#eef2fa");lg.addColorStop(1,"#b9c6e2");
  g.fillStyle=lg;g.fillRect(0,0,w,h);
  g.strokeStyle="rgba(52,68,120,.75)";g.lineWidth=2.6;
  for(let i=1;i<12;i++){g.beginPath();g.moveTo(w*i/12,0);g.lineTo(w*i/12,h);g.stroke()}
  [.16,.34,.52,.70,.86].forEach(v=>{g.beginPath();g.moveTo(0,h*v);g.lineTo(w,h*v);g.stroke()});
  /* rivet rows */
  g.fillStyle="rgba(52,68,120,.8)";
  for(let i=1;i<12;i++)for(let y=14;y<h;y+=26){g.beginPath();g.arc(w*i/12+7,y,2.2,0,7);g.fill()}
  for(let x=14;x<w;x+=26)[.16,.52,.86].forEach(v=>{g.beginPath();g.arc(x,h*v+8,2.2,0,7);g.fill()});
  /* access panels */
  g.strokeStyle="rgba(95,112,160,.65)";g.lineWidth=2.5;
  [[.18,.38,.16,.13],[.44,.60,.15,.12],[.68,.30,.14,.11],[.30,.74,.17,.12]].forEach(p=>{
    g.beginPath();g.roundRect(w*p[0],h*p[1],w*p[2],h*p[3],10);g.stroke();
    g.fillStyle="rgba(95,112,160,.7)";
    [[0,0],[1,0],[0,1],[1,1]].forEach(c=>{g.beginPath();
      g.arc(w*p[0]+12+c[0]*(w*p[2]-24),h*p[1]+12+c[1]*(h*p[3]-24),3,0,7);g.fill()});
  });
  /* walkway + NO STEP near root */
  g.fillStyle="rgba(21,28,54,.82)";g.fillRect(0,h*.40,w*.30,h*.20);
  g.fillStyle="#ffd02e";
  for(let x=0;x<w*.30;x+=34){g.save();g.translate(x,h*.40);g.rotate(.6);g.fillRect(0,-6,15,26);g.restore()}
  g.font="900 44px Archivo,Arial,sans-serif";g.fillStyle="#ffffff";
  g.fillText("NO STEP",26,h*.535);
  /* registration + cyan tip band */
  g.font="700 40px 'IBM Plex Mono',monospace";g.fillStyle="#5b6482";
  g.fillText("PF-0625",w*.55,h*.24);
  const tg=g.createLinearGradient(w*.86,0,w,0);
  tg.addColorStop(0,"rgba(34,211,238,0)");tg.addColorStop(1,"rgba(34,211,238,.9)");
  g.fillStyle=tg;g.fillRect(w*.86,0,w*.14,h);
});
const nacelleTex=canvasTex(1024,512,(g,w,h)=>{
  g.fillStyle="#fbfcfe";g.fillRect(0,0,w,h);
  g.fillStyle="#0891c9";g.fillRect(0,h*.62,w,h*.20);
  g.fillStyle="#ffd02e";g.fillRect(0,h*.82,w,h*.05);
  g.font="900 58px Archivo,Arial,sans-serif";g.textAlign="left";
  const npw=g.measureText("paper").width,nfw=g.measureText("fly").width;
  g.fillStyle="#151c36";g.fillText("paper",w/2-(npw+nfw)/2,h*.42);
  g.fillStyle="#0891c9";g.fillText("fly",w/2-(npw+nfw)/2+npw,h*.42);
});
const spinnerTex=canvasTex(256,256,(g,w,h)=>{
  g.fillStyle="#f4f6fb";g.fillRect(0,0,w,h);
  g.strokeStyle="#151c36";g.lineWidth=17;g.lineCap="round";
  g.beginPath();g.arc(w/2,h/2,58,.4,4.4);g.stroke();
});

const MAT={
  body:new THREE.MeshPhysicalMaterial({map:liveryTex,roughness:.3,metalness:.06,clearcoat:.65,clearcoatRoughness:.28}),
  pearl:new THREE.MeshPhysicalMaterial({color:0xf6f8fc,roughness:.34,metalness:.12,clearcoat:.55,side:THREE.DoubleSide}),
  wing:new THREE.MeshPhysicalMaterial({map:wingTex,roughness:.4,metalness:.2,clearcoat:.4,side:THREE.DoubleSide}),
  cyan:new THREE.MeshPhysicalMaterial({color:CYAN,roughness:.3,metalness:.18,clearcoat:.7,side:THREE.DoubleSide}),
  yellow:new THREE.MeshPhysicalMaterial({color:YELLOW,roughness:.35,metalness:.15,clearcoat:.6,side:THREE.DoubleSide}),
  navy:new THREE.MeshPhysicalMaterial({color:NAVY,roughness:.38,metalness:.3,clearcoat:.5,side:THREE.DoubleSide}),
  glass:new THREE.MeshPhysicalMaterial({color:0x101a38,roughness:.07,metalness:.45,clearcoat:1}),
  dark:new THREE.MeshStandardMaterial({color:0x141a2c,roughness:.65,metalness:.45}),
  metal:new THREE.MeshStandardMaterial({color:0xaab8d4,roughness:.26,metalness:.92}),
  tail:new THREE.MeshPhysicalMaterial({map:tailTex,roughness:.32,metalness:.12,clearcoat:.65,side:THREE.DoubleSide}),
  nacelle:new THREE.MeshPhysicalMaterial({map:nacelleTex,roughness:.3,metalness:.1,clearcoat:.65,side:THREE.DoubleSide}),
  spinner:new THREE.MeshPhysicalMaterial({map:spinnerTex,roughness:.3,metalness:.2,clearcoat:.7}),
  slat:new THREE.MeshPhysicalMaterial({color:0xb9c8e4,roughness:.28,metalness:.65,clearcoat:.5,side:THREE.DoubleSide}),
  flap:new THREE.MeshPhysicalMaterial({color:0xdde5f4,roughness:.38,metalness:.3,clearcoat:.4,side:THREE.DoubleSide})
};
function shadowed(m){m.castShadow=true;m.receiveShadow=true;return m}
function extrude(shape,depth,mat,bevel=.03){
  const geo=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,
    bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,steps:1});
  return shadowed(new THREE.Mesh(geo,mat));
}
/* lofted airfoil surface between span fractions s0..s1, chord fractions c0..c1 */
function airfoilY(t,thick){
  return 5*thick*(.2969*Math.sqrt(Math.max(t,0))-.126*t-.3516*t*t+.2843*t*t*t-.1015*t*t*t*t);
}
function loft(o){
  const spanSegs=o.spanSegs||18,chordSegs=o.chordSegs||20;
  const loop=[];
  for(let i=0;i<=chordSegs;i++){const t=o.c0+(o.c1-o.c0)*i/chordSegs;loop.push([t,airfoilY(t,o.thick)])}
  for(let i=chordSegs-1;i>=1;i--){const t=o.c0+(o.c1-o.c0)*i/chordSegs;loop.push([t,-airfoilY(t,o.thick)*.82])}
  const positions=[],uvs=[],indices=[];
  for(let s=0;s<=spanSegs;s++){
    const f=o.s0+(o.s1-o.s0)*s/spanSegs;
    const chord=o.rootChord+(o.tipChord-o.rootChord)*f;
    const le=o.leRoot-o.sweep*f+(o.xOff||0);
    const y=(o.yBase||0)+o.dihedral*Math.pow(f,1.6)+(o.yOff||0);
    const z=f*o.span;
    loop.forEach(([t,yt])=>{
      positions.push(le-t*chord,y+yt*chord,z);
      uvs.push(f,t);
    });
  }
  const L=loop.length;
  for(let s=0;s<spanSegs;s++)for(let i=0;i<L;i++){
    const a=s*L+i,b=s*L+(i+1)%L,c=(s+1)*L+i,d=(s+1)*L+(i+1)%L;
    indices.push(a,c,b,b,c,d);
  }
  /* end caps */
  [0,spanSegs].forEach(s=>{
    const base=s*L;let cx=0,cy=0,cz=0;
    for(let i=0;i<L;i++){cx+=positions[(base+i)*3];cy+=positions[(base+i)*3+1];cz+=positions[(base+i)*3+2]}
    const ci=positions.length/3;
    positions.push(cx/L,cy/L,cz/L);uvs.push(s?1:0,.5);
    for(let i=0;i<L;i++)indices.push(ci,base+i,base+(i+1)%L);
  });
  const geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  return shadowed(new THREE.Mesh(geo,o.mat||MAT.wing));
}
function wingletMesh(h,mat){
  const s=new THREE.Shape();
  s.moveTo(.62,0);
  s.quadraticCurveTo(.34,h*.55,-.34,h*.96);
  s.quadraticCurveTo(-.58,h*1.02,-.62,h*.88);
  s.quadraticCurveTo(-.55,h*.45,-.58,0);
  s.closePath();
  const m=extrude(s,.08,mat||MAT.cyan,.025);
  m.geometry.translate(0,0,-.04);
  return m;
}
function engineMesh(){
  const g=new THREE.Group();
  const prof=[[.30,-1.05],[.40,-.85],[.47,-.45],[.50,0],[.50,.45],[.47,.78],[.42,.95],[.36,1.02]]
    .map(p=>new THREE.Vector2(p[0],p[1]));
  const nac=shadowed(new THREE.Mesh(new THREE.LatheGeometry(prof,48),MAT.nacelle));
  nac.geometry.rotateZ(-Math.PI/2);g.add(nac);
  const lip=shadowed(new THREE.Mesh(new THREE.TorusGeometry(.40,.062,16,48),MAT.cyan));
  lip.geometry.rotateY(Math.PI/2);lip.position.x=1.0;g.add(lip);
  const intake=new THREE.Mesh(new THREE.CircleGeometry(.40,48),MAT.dark);
  intake.geometry.rotateY(Math.PI/2);intake.position.x=.88;g.add(intake);
  for(let i=0;i<22;i++){
    const pivot=new THREE.Group();pivot.rotation.x=i/22*Math.PI*2;
    const blade=shadowed(new THREE.Mesh(new THREE.BoxGeometry(.025,.30,.15),MAT.metal));
    blade.position.set(.92,.21,0);blade.rotation.y=.72;blade.rotation.x=.25;
    pivot.add(blade);g.add(pivot);
  }
  const spinner=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.14,.42,32),MAT.spinner));
  spinner.geometry.rotateZ(-Math.PI/2);spinner.position.x=1.02;g.add(spinner);
  const plug=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.17,.55,28),MAT.dark));
  plug.geometry.rotateZ(Math.PI/2);plug.position.x=-1.12;g.add(plug);
  for(let i=0;i<14;i++){
    const pivot=new THREE.Group();pivot.rotation.x=i/14*Math.PI*2;
    const tb=new THREE.Mesh(new THREE.BoxGeometry(.02,.16,.09),MAT.metal);
    tb.position.set(-.98,.15,0);tb.rotation.y=-.6;pivot.add(tb);g.add(pivot);
  }
  const pylon=extrude((()=>{const s=new THREE.Shape();
    s.moveTo(.72,0);s.quadraticCurveTo(.35,.55,-.15,.78);s.lineTo(-1.0,.78);
    s.quadraticCurveTo(-.85,.35,-.7,0);s.closePath();return s})(),.10,MAT.pearl,.02);
  pylon.geometry.translate(0,0,-.05);pylon.position.y=.34;g.add(pylon);
  return g;
}


/* ---- feathered wing (hero + footer) ---- */
/* Soft plumage texture: white centre, pale-cyan shaded edges and base,
   fine barb lines — overlapping feathers read as layered plumage with
   shadow depth, never as hard white spikes. */
const featherTex=canvasTex(256,512,(g,w,h)=>{
  const lg=g.createLinearGradient(0,h,0,0);
  lg.addColorStop(0,"#c9e2ee");lg.addColorStop(.35,"#eef7fb");
  lg.addColorStop(.72,"#ffffff");lg.addColorStop(1,"#f4fcff");
  g.fillStyle=lg;g.fillRect(0,0,w,h);
  /* shaded feather edges so each layer separates softly */
  const eg=g.createLinearGradient(0,0,w,0);
  eg.addColorStop(0,"rgba(43,110,145,.34)");eg.addColorStop(.26,"rgba(43,110,145,0)");
  eg.addColorStop(.74,"rgba(43,110,145,0)");eg.addColorStop(1,"rgba(43,110,145,.26)");
  g.fillStyle=eg;g.fillRect(0,0,w,h);
  /* fine barbs sweeping down-and-out from the shaft */
  g.lineCap="round";
  for(let i=0;i<44;i++){
    const y=h-14-i*(h-36)/44;
    g.strokeStyle="rgba(96,140,170,"+(.10+.10*((i*7)%3)/2)+")";g.lineWidth=2.4;
    g.beginPath();g.moveTo(w/2,y);
    g.quadraticCurveTo(w*.20,y-20,6,y-64);g.stroke();
    g.beginPath();g.moveTo(w/2,y);
    g.quadraticCurveTo(w*.80,y-20,w-6,y-64);g.stroke();
  }
  /* soft highlight down the middle, pale cyan shaft */
  const hg=g.createLinearGradient(0,0,w,0);
  hg.addColorStop(.34,"rgba(255,255,255,0)");hg.addColorStop(.5,"rgba(255,255,255,.5)");
  hg.addColorStop(.66,"rgba(255,255,255,0)");
  g.fillStyle=hg;g.fillRect(0,0,w,h);
  const shaft=g.createLinearGradient(0,h,0,0);
  shaft.addColorStop(0,"rgba(110,160,190,.85)");shaft.addColorStop(1,"rgba(190,220,235,.55)");
  g.strokeStyle=shaft;g.lineWidth=4;
  g.beginPath();g.moveTo(w/2,h-4);g.lineTo(w/2,26);g.stroke();
});
function featherMesh(len,wid,mat){
  /* Broad feather with a rounded, fringed-looking tip — the sides stay
     wide most of the length and curve in gently, so no spike/porcupine
     silhouette. Slight asymmetry like a real flight feather. */
  const s=new THREE.Shape();
  s.moveTo(0,0);
  s.bezierCurveTo(wid*.54,len*.08,wid*.52,len*.38,wid*.34,len*.72);
  s.bezierCurveTo(wid*.24,len*.88,wid*.13,len*.96,0,len);
  s.bezierCurveTo(-wid*.15,len*.95,-wid*.26,len*.86,-wid*.34,len*.68);
  s.bezierCurveTo(-wid*.48,len*.38,-wid*.40,len*.09,0,0);
  const geo=new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,
    bevelThickness:.02,bevelSize:.02,bevelSegments:2,steps:1,
    curveSegments:14});
  const pos=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<uv.count;i++)
    uv.setXY(i,pos.getX(i)/wid+.5,pos.getY(i)/len);
  const m=new THREE.Mesh(geo,mat);
  /* receive soft shading from neighbours, but cast no hard spike
     shadows across the plumage */
  m.castShadow=false;m.receiveShadow=true;
  return m;
}
function buildFeatherWing(){
  /* The paperfly wing, built to the logo's silhouette: shoulder low at
     the left, broad soft layered plumage sweeping up to a fringed tip
     at the top right, long flight feathers pointing right and down.
     Feathers only — NO backing plate/sheet behind them; the renderer
     is transparent so the wing floats on the page's dark background
     exactly like the header icon. A deep under-layer of very broad
     pale-cyan feathers fills the silhouette and gives shadow depth. */
  const g=new THREE.Group();
  const tints=[0xffffff,0xf6fcff,0xeaf6fc,0xdef1fa,0xeef7fb,0xfbfdff];
  const mats=tints.map(c=>new THREE.MeshPhysicalMaterial({map:featherTex,color:c,
    roughness:.78,metalness:0,clearcoat:.08,side:THREE.DoubleSide,
    emissive:0xcfe2ee,emissiveMap:featherTex,emissiveIntensity:.16}));
  const deepMat=new THREE.MeshPhysicalMaterial({map:featherTex,color:0xcfe6f2,
    roughness:.85,metalness:0,clearcoat:.04,side:THREE.DoubleSide,
    emissive:0x9fc6da,emissiveMap:featherTex,emissiveIntensity:.12});
  const plain=new THREE.MeshPhysicalMaterial({color:0xeef6fa,roughness:.75,
    metalness:0,clearcoat:.08,side:THREE.DoubleSide});
  const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  let seed=0;
  /* arm curve the feathers grow from: shoulder -> leading edge -> tip */
  const armPt=t=>{
    const a={x:-2.45,y:-1.05},b={x:-1.55,y:.55},c={x:.75,y:1.72},u=1-t;
    return {x:u*u*a.x+2*u*t*b.x+t*t*c.x, y:u*u*a.y+2*u*t*b.y+t*t*c.y};
  };
  const addFeather=(x,y,z,angle,len,wid,mat)=>{
    const f=featherMesh(len,wid,mat||mats[seed%mats.length]);
    f.position.set(x,y,z);
    f.rotation.z=angle-Math.PI/2;
    f.rotation.y=-.05+rnd(seed+9)*.10;
    f.rotation.x=(rnd(seed+20)-.5)*.08;
    seed++;g.add(f);return f;
  };
  /* deep under-plumage: extra-broad feathers behind everything, pale
     cyan in shadow, so the silhouette is full and soft-edged */
  for(let i=0;i<18;i++){
    const t=i/17,base=armPt(t*.94);
    const angle=-.50+.68*Math.pow(t,1.1)+(rnd(i+200)-.5)*.06;
    const len=1.55+1.45*Math.pow(Math.sin(Math.PI*(.08+.8*t)),1.1);
    addFeather(base.x-.06,base.y-.05,-.20-t*.06,angle,len,.92,deepMat);
  }
  /* primary flight feathers: longest through the middle/upper wing,
     broad and heavily overlapped, tips forming the trailing edge */
  for(let i=0;i<30;i++){
    const t=i/29,base=armPt(t*.94);
    const angle=-.52+.68*Math.pow(t,1.1)+(rnd(i)-.5)*.07;
    const len=1.5+1.5*Math.pow(Math.sin(Math.PI*(.08+.8*t)),1.1)+(rnd(i+40)-.5)*.22;
    addFeather(base.x,base.y,.02-t*.14,angle,len,.60-t*.08);
  }
  /* secondaries layered over the primaries, toward the leading edge */
  for(let i=0;i<26;i++){
    const t=i/25,base=armPt(t*.9);
    const angle=-.47+.74*Math.pow(t,1.1)+(rnd(i+80)-.5)*.06;
    const len=(1.4+1.45*Math.pow(Math.sin(Math.PI*(.1+.78*t)),1.1))*.86;
    addFeather(base.x-.13,base.y+.20,.18-t*.10,angle,len,.54);
  }
  /* covert rows: dense scalloped plumage along the leading edge */
  for(let row=0;row<4;row++){
    for(let i=0;i<17-row;i++){
      const t=i/(16-row),base=armPt(t*.96);
      const angle=-.32+.66*t+(rnd(i+row*31+120)-.5)*.07;
      addFeather(base.x-.28-row*.17,base.y+.40+row*.16,.30+row*.08,
        angle,1.05-row*.15,.50,mats[(i+row*2)%mats.length]);
    }
  }
  /* fringed tip feathers reaching up-right, soft and overlapping */
  for(let i=0;i<9;i++){
    const t=.8+i*.025,base=armPt(Math.min(t,1));
    addFeather(base.x-.08,base.y+.06,-.04-i*.015,.24+i*.06,2.0-i*.11,.42);
  }
  /* left shoulder plume: feathers standing up the near-vertical edge */
  for(let i=0;i<12;i++){
    const t=i/11;
    addFeather(-2.56+t*.32,-1.26+t*2.0,.22-t*.08,1.12-t*.48,.98+t*.36,.44);
  }
  /* downy base fanning down-left, like the icon's lower corner */
  for(let i=0;i<10;i++){
    const t=i/9;
    addFeather(-2.40+t*.52,-1.06-t*.12,.28,-1.78+t*.9,.88+t*.3,.44);
  }
  /* leading-edge arm + soft shoulder the plumage grows from */
  const armCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.5,-1.18,.18),new THREE.Vector3(-2.05,-.1,.26),
    new THREE.Vector3(-1.35,.85,.24),new THREE.Vector3(-.25,1.5,.18),
    new THREE.Vector3(.85,1.86,.08),new THREE.Vector3(1.5,2.0,0)
  ]);
  g.add(shadowed(new THREE.Mesh(new THREE.TubeGeometry(armCurve,44,.085,12),plain)));
  const shoulder=shadowed(new THREE.Mesh(new THREE.SphereGeometry(.32,24,18),plain));
  shoulder.scale.set(.82,1.3,.55);shoulder.rotation.z=.35;
  shoulder.position.set(-2.42,-.95,.18);g.add(shoulder);
  /* match the icon's proportions (taller, less stretched than a plane
     wing); centred in its canvas above the Past Papers card */
  g.scale.set(.86,1.05,1);
  g.position.x=-.12;
  return g;
}


/* ---- the detailed wing (hero) ---- */
function buildDetailedWing(){
  const g=new THREE.Group();
  const base={span:6.6,rootChord:3.6,tipChord:1.5,sweep:1.9,leRoot:1.8,dihedral:.95,thick:.115};
  g.add(loft({...base,s0:0,s1:1,c0:.10,c1:.73,spanSegs:26,chordSegs:24}));
  /* leading-edge slats, three segments, drooped */
  [[.06,.36],[.38,.66],[.68,.94]].forEach(([s0,s1])=>{
    g.add(loft({...base,s0,s1,c0:-.015,c1:.115,xOff:.07,yOff:-.075,thick:.10,chordSegs:12,mat:MAT.slat}));
  });
  /* flap (inboard) + aileron (outboard), dropped slightly */
  g.add(loft({...base,s0:.05,s1:.44,c0:.745,c1:1.0,yOff:-.085,thick:.09,chordSegs:14,mat:MAT.flap}));
  g.add(loft({...base,s0:.47,s1:.66,c0:.745,c1:1.0,yOff:-.06,thick:.09,chordSegs:14,mat:MAT.flap}));
  g.add(loft({...base,s0:.69,s1:.97,c0:.755,c1:1.0,yOff:-.03,thick:.085,chordSegs:14,mat:MAT.flap}));
  /* spoilers on the upper surface */
  [.22,.38,.54,.70].forEach(f=>{
    const chord=base.rootChord+(base.tipChord-base.rootChord)*f;
    const sp=shadowed(new THREE.Mesh(new THREE.BoxGeometry(chord*.20,.018,.78),MAT.slat));
    sp.position.set(base.leRoot-base.sweep*f-chord*.60,
      base.dihedral*Math.pow(f,1.6)+airfoilY(.60,base.thick)*chord+.035,f*base.span);
    sp.rotation.y=Math.atan2(base.sweep,base.span)*.9;
    sp.rotation.z=.10;g.add(sp);
  });
  /* flap-track fairing canoes */
  [.18,.36,.54,.72].forEach(f=>{
    const chord=base.rootChord+(base.tipChord-base.rootChord)*f;
    const canoe=shadowed(new THREE.Mesh(new THREE.SphereGeometry(1,20,14),MAT.pearl));
    canoe.scale.set(.72,.14,.17);
    canoe.position.set(base.leRoot-base.sweep*f-chord*.82,
      base.dihedral*Math.pow(f,1.6)-.20,f*base.span);
    g.add(canoe);
  });
  /* blended winglet + nav light */
  const wl=wingletMesh(1.75,MAT.cyan);
  wl.position.set(-.62,.88,6.55);wl.rotation.x=.10;wl.rotation.z=-.06;g.add(wl);
  const wlStripe=wingletMesh(1.75,MAT.yellow);
  wlStripe.scale.set(.99,.16,1.02);wlStripe.position.set(-.60,.90,6.55);wlStripe.rotation.x=.10;g.add(wlStripe);
  const nav=new THREE.Mesh(new THREE.SphereGeometry(.085,14,10),
    new THREE.MeshBasicMaterial({color:0x22dd77}));
  nav.position.set(-.35,1.0,6.72);g.add(nav);g.userData.beacon=nav;
  /* engine under the wing */
  const eng=engineMesh();eng.scale.setScalar(1.28);eng.position.set(1.15,-1.02,2.05);g.add(eng);
  /* root fairing, pitot, antennas, fuel vent */
  const fair=shadowed(new THREE.Mesh(new THREE.SphereGeometry(1,28,18),MAT.pearl));
  fair.scale.set(2.0,.52,.9);fair.position.set(-.1,-.30,-.28);g.add(fair);
  const pitot=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.022,.03,.55,10),MAT.metal));
  pitot.geometry.rotateZ(Math.PI/2.25);pitot.position.set(.55,-.42,4.4);g.add(pitot);
  [.30,.55].forEach(f=>{
    const chord=base.rootChord+(base.tipChord-base.rootChord)*f;
    const ant=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.05,.24,10),MAT.navy));
    ant.position.set(base.leRoot-base.sweep*f-chord*.3,
      base.dihedral*Math.pow(f,1.6)+airfoilY(.3,base.thick)*chord+.1,f*base.span);
    ant.rotation.z=.4;g.add(ant);
  });
  g.position.set(.3,.15,-3.25);
  return g;
}

/* ---- full aircraft ---- */
function buildPlane(){
  const plane=new THREE.Group();
  const prof=[[.02,-5.3],[.22,-5.15],[.42,-4.8],[.62,-4.2],[.78,-3.4],[.88,-2.4],[.92,-1.2],
    [.93,0],[.93,1.4],[.92,2.6],[.88,3.5],[.78,4.2],[.60,4.75],[.38,5.12],[.16,5.34],[.02,5.45]]
    .map(p=>new THREE.Vector2(p[0],p[1]));
  const fus=shadowed(new THREE.Mesh(new THREE.LatheGeometry(prof,64,Math.PI,Math.PI*2),MAT.body));
  fus.geometry.rotateZ(-Math.PI/2);plane.add(fus);
  const belly=shadowed(new THREE.Mesh(new THREE.SphereGeometry(1,32,20),MAT.pearl));
  belly.scale.set(2.1,.42,.78);belly.position.set(-.2,-.78,0);plane.add(belly);
  const cock=shadowed(new THREE.Mesh(
    new THREE.SphereGeometry(.62,32,20,0,Math.PI*2,0,Math.PI*.55),MAT.glass));
  cock.scale.set(.92,.48,.74);cock.position.set(4.72,.40,0);cock.rotation.z=-.62;plane.add(cock);
  const radome=shadowed(new THREE.Mesh(new THREE.SphereGeometry(.30,24,16),MAT.cyan));
  radome.scale.set(1.15,.85,.85);radome.position.set(5.22,-.06,0);plane.add(radome);
  [1,-1].forEach(side=>{
    const w=loft({span:4.7,rootChord:2.9,tipChord:1.05,sweep:1.55,leRoot:1.15,
      dihedral:.42,thick:.11,s0:0,s1:1,c0:0,c1:1,yBase:-.30,spanSegs:20});
    w.scale.z=side;plane.add(w);
    const wl=wingletMesh(1.05,MAT.cyan);
    wl.position.set(-1.55,.10,side*4.66);wl.rotation.x=side*.12;plane.add(wl);
    const eng=engineMesh();eng.position.set(.72,-1.02,side*1.95);plane.add(eng);
    [.35,.6].forEach(f=>{
      const canoe=shadowed(new THREE.Mesh(new THREE.SphereGeometry(1,16,12),MAT.pearl));
      canoe.scale.set(.55,.11,.14);
      canoe.position.set(1.15-1.55*f-(2.9-1.85*f)*.85,-.30+.42*Math.pow(f,1.6)-.17,side*f*4.7);
      plane.add(canoe);
    });
    const light=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),
      new THREE.MeshBasicMaterial({color:side>0?0x22dd77:0xff2020}));
    light.position.set(-1.35,.16,side*4.78);plane.add(light);
    const st=loft({span:1.85,rootChord:1.25,tipChord:.55,sweep:.75,leRoot:-4.25,
      dihedral:.14,thick:.09,s0:0,s1:1,c0:0,c1:1,yBase:.30,spanSegs:12});
    st.scale.z=side;plane.add(st);
  });
  const finShape=new THREE.Shape();
  finShape.moveTo(-3.55,.55);finShape.quadraticCurveTo(-4.35,1.95,-4.95,2.28);
  finShape.quadraticCurveTo(-5.25,2.32,-5.30,2.0);finShape.lineTo(-5.35,.45);
  finShape.quadraticCurveTo(-4.5,.30,-3.55,.55);
  const fin=extrude(finShape,.13,MAT.tail,.03);
  fin.geometry.translate(0,0,-.065);
  const uv=fin.geometry.attributes.uv,pos=fin.geometry.attributes.position;
  for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+5.4)/1.9,(pos.getY(i)-.3)/2.05);
  plane.add(fin);
  [[1.6,.95],[.2,.98],[-1.6,.95]].forEach(p=>{
    const a=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.05,.2,10),MAT.navy));
    a.position.set(p[0],p[1],0);a.rotation.z=.35;plane.add(a);
  });
  const beacon=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),
    new THREE.MeshBasicMaterial({color:0xff2020}));
  beacon.position.set(0,1.0,0);plane.add(beacon);plane.userData.beacon=beacon;
  const apu=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.10,.05,.35,14),MAT.dark));
  apu.geometry.rotateZ(Math.PI/2);apu.position.set(-5.35,.05,0);plane.add(apu);
  /* ---- detailed wing surfaces: slats, flaps, ailerons, spoilers ---- */
  [1,-1].forEach(side=>{
    const wb={span:4.7,rootChord:2.9,tipChord:1.05,sweep:1.55,leRoot:1.15,
      dihedral:.42,thick:.11,yBase:-.30};
    const slat=loft({...wb,s0:.08,s1:.94,c0:-.015,c1:.115,xOff:.055,yOff:-.055,
      thick:.095,chordSegs:12,mat:MAT.slat});
    slat.scale.z=side;plane.add(slat);
    const flap=loft({...wb,s0:.06,s1:.48,c0:.76,c1:1.0,yOff:-.065,thick:.085,
      chordSegs:12,mat:MAT.flap});
    flap.scale.z=side;plane.add(flap);
    const ail=loft({...wb,s0:.54,s1:.96,c0:.765,c1:1.0,yOff:-.03,thick:.08,
      chordSegs:12,mat:MAT.flap});
    ail.scale.z=side;plane.add(ail);
    [.28,.46,.64].forEach(f=>{
      const chord=2.9-1.85*f;
      const sp=shadowed(new THREE.Mesh(new THREE.BoxGeometry(chord*.18,.016,.7),MAT.slat));
      sp.position.set(1.15-1.55*f-chord*.6,-.30+.42*Math.pow(f,1.6)+
        airfoilY(.6,.11)*chord+.03,side*f*4.7);
      sp.rotation.y=side*Math.atan2(1.55,4.7)*.9;sp.rotation.z=.08;
      plane.add(sp);
    });
    /* cockpit side windows */
    for(let i=0;i<3;i++){
      const win=shadowed(new THREE.Mesh(new THREE.BoxGeometry(.34,.20,.03),MAT.glass));
      win.position.set(4.86-i*.30,.52-i*.045,side*(.52+i*.10));
      win.rotation.y=side*(.5-i*.22);win.rotation.z=-.18;
      plane.add(win);
    }
  });
  const wifi=shadowed(new THREE.Mesh(new THREE.SphereGeometry(.34,20,14),MAT.pearl));
  wifi.scale.set(1.5,.45,.8);wifi.position.set(.7,.94,0);plane.add(wifi);

  /* ---- landing gear ---- */
  function gearLeg(x,z,wheelR,wheels){
    const leg=new THREE.Group();
    const strut=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,1.25,14),MAT.metal));
    strut.position.set(x,-1.55,z);leg.add(strut);
    const brace=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1.05,10),MAT.metal));
    brace.position.set(x-.28,-1.5,z);brace.rotation.z=.55;leg.add(brace);
    const door=shadowed(new THREE.Mesh(new THREE.BoxGeometry(.62,.85,.04),MAT.pearl));
    door.position.set(x+.1,-1.45,z+(z>=0?.17:-.17));leg.add(door);
    for(let i=0;i<wheels;i++){
      const wz=z+(wheels===2?(i? .20:-.20):0);
      const tyre=shadowed(new THREE.Mesh(new THREE.TorusGeometry(wheelR,wheelR*.42,14,28),MAT.dark));
      tyre.position.set(x,-2.35+wheelR*1.42,wz);leg.add(tyre);
      const hub=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(wheelR*.55,wheelR*.55,.14,20),MAT.metal));
      hub.geometry.rotateX(Math.PI/2);
      hub.position.set(x,-2.35+wheelR*1.42,wz);leg.add(hub);
    }
    return leg;
  }
  plane.add(gearLeg(3.85,0,.24,2));
  plane.add(gearLeg(-.25,1.18,.34,2));
  plane.add(gearLeg(-.25,-1.18,.34,2));

  /* ---- study props: papers, books, pencil, calculator, graduation cap ---- */
  const paperTex=canvasTex(512,640,(g,w,h)=>{
    g.fillStyle="#ffffff";g.fillRect(0,0,w,h);
    g.fillStyle="#151c36";g.font="900 34px Archivo,Arial";g.fillText("PHYSICS 0625",36,58);
    g.fillStyle="#0891c9";g.font="700 25px 'IBM Plex Mono',monospace";
    g.fillText("Paper 41 · May/June 2024",36,98);
    g.strokeStyle="#151c36";g.lineWidth=4;g.beginPath();g.moveTo(36,122);g.lineTo(w-36,122);g.stroke();
    g.fillStyle="#8a92b0";
    for(let i=0;i<13;i++)g.fillRect(36,160+i*34,(i%4===3?w*.55:w-92),9);
    g.strokeStyle="#ffd02e";g.lineWidth=15;g.beginPath();g.moveTo(36,318);g.lineTo(w*.72,318);g.stroke();
    g.fillStyle="#0891c9";g.font="900 44px Archivo,Arial";g.fillText("A*",w-118,h-44);
  });
  const paperMat=new THREE.MeshPhysicalMaterial({map:paperTex,roughness:.65,clearcoat:.15,side:THREE.DoubleSide});
  function paperSheet(x,y,z,ry,rz){
    const sheet=shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.15,.025,1.5),
      [MAT.pearl,MAT.pearl,paperMat,MAT.pearl,MAT.pearl,MAT.pearl]));
    sheet.position.set(x,y,z);sheet.rotation.y=ry;sheet.rotation.z=rz||0;
    return sheet;
  }
  plane.add(paperSheet(-2.9,-2.30,2.75,.5));
  plane.add(paperSheet(-2.78,-2.26,2.68,.28));
  plane.add(paperSheet(-2.86,-2.22,2.80,.72));
  const paperflygPaper=paperSheet(-4.6,.9,2.5,.9,.35);plane.add(paperflygPaper);
  function book(x,z,ry,color,h){
    const grp=new THREE.Group();
    const cover=shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.25,h,1.65),
      new THREE.MeshPhysicalMaterial({color,roughness:.45,clearcoat:.4})));
    grp.add(cover);
    const pages=shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.16,h*.78,1.56),MAT.pearl));
    pages.position.x=.045;grp.add(pages);
    const band=shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.27,h+.012,.22),MAT.yellow));
    band.position.z=-.5;grp.add(band);
    grp.position.set(x,-2.35+h/2,z);grp.rotation.y=ry;
    return grp;
  }
  const book1=book(3.15,2.85,.4,CYAN,.30);plane.add(book1);
  const book2=book(3.22,2.80,.18,NAVY,.26);book2.position.y=-2.35+.30+.13;plane.add(book2);
  const book3=book(3.08,2.92,.62,0x2563eb,.22);book3.position.y=-2.35+.56+.11;plane.add(book3);
  /* pencil leaning on the books */
  const pencil=new THREE.Group();
  const pBody=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,1.7,6),MAT.yellow));
  pencil.add(pBody);
  const pTip=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.075,.30,16),
    new THREE.MeshPhysicalMaterial({color:0xf3d9b0,roughness:.6})));
  pTip.position.y=.99;pencil.add(pTip);
  const pLead=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.028,.13,10),MAT.dark));
  pLead.position.y=1.16;pencil.add(pLead);
  const pRubber=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.078,.078,.18,16),MAT.cyan));
  pRubber.position.y=-.93;pencil.add(pRubber);
  pencil.position.set(4.05,-1.72,2.35);pencil.rotation.z=.72;pencil.rotation.x=.25;
  plane.add(pencil);
  /* calculator */
  const calcTex=canvasTex(256,340,(g,w,h)=>{
    g.fillStyle="#151c36";g.fillRect(0,0,w,h);
    g.fillStyle="#d9f5e3";g.beginPath();g.roundRect(22,22,w-44,64,10);g.fill();
    g.fillStyle="#151c36";g.font="700 34px 'IBM Plex Mono',monospace";g.textAlign="right";
    g.fillText("0625",w-36,66);
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){
      g.fillStyle=(r===3&&c===3)?"#0891c9":(c===3?"#ffd02e":"#f4f6fb");
      g.beginPath();g.roundRect(24+c*54,108+r*54,42,42,9);g.fill();
    }
  });
  const calc=shadowed(new THREE.Mesh(new THREE.BoxGeometry(.95,.09,1.28),
    [MAT.navy,MAT.navy,new THREE.MeshPhysicalMaterial({map:calcTex,roughness:.4,clearcoat:.5}),
     MAT.navy,MAT.navy,MAT.navy]));
  calc.position.set(3.7,-2.29,-2.55);calc.rotation.y=-.5;plane.add(calc);
  /* graduation cap perched on the nose */
  const cap=new THREE.Group();
  const board=shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.18,.07,1.18),MAT.navy));
  cap.add(board);
  const skull=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.34,.40,.30,24),MAT.navy));
  skull.position.y=-.16;cap.add(skull);
  const button=shadowed(new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),MAT.yellow));
  button.position.y=.06;cap.add(button);
  const tassel=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.62,8),MAT.yellow));
  tassel.position.set(.58,-.28,.58);cap.add(tassel);
  const tasselEnd=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.09,.26,12),MAT.yellow));
  tasselEnd.position.set(.58,-.68,.58);tasselEnd.rotation.x=Math.PI;cap.add(tasselEnd);
  cap.position.set(3.55,1.08,0);cap.rotation.z=-.16;cap.rotation.y=.4;
  plane.add(cap);
  /* paper plane + dotted flight trail */
  const pp=new THREE.Group();
  const ppBody=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.16,.85,4),MAT.pearl));
  ppBody.geometry.rotateZ(-Math.PI/2);pp.add(ppBody);
  [1,-1].forEach(side=>{
    const wgeo=new THREE.BufferGeometry();
    wgeo.setAttribute("position",new THREE.Float32BufferAttribute(
      [.42,0,0,-.42,.02,side*.55,-.42,.16,0],3));
    wgeo.setIndex([0,1,2]);wgeo.computeVertexNormals();
    pp.add(shadowed(new THREE.Mesh(wgeo,MAT.pearl)));
  });
  pp.position.set(-5.9,1.65,2.2);pp.rotation.y=-.7;pp.rotation.z=.25;
  plane.add(pp);
  const trailCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-7.4,.7,3.4),new THREE.Vector3(-6.9,1.25,2.8),
    new THREE.Vector3(-6.25,1.55,2.35),new THREE.Vector3(-5.75,1.68,2.15)]);
  for(let i=0;i<9;i++){
    const pt=trailCurve.getPoint(i/9);
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),MAT.cyan);
    dot.position.copy(pt);plane.add(dot);
  }
  return plane;
}

/* ---- standalone models ---- */
function buildEngineModel(){
  const g=new THREE.Group();
  const eng=engineMesh();eng.scale.setScalar(1.9);g.add(eng);
  return g;
}
function buildTail(){
  const g=new THREE.Group();
  const rearProf=[[.02,-2.6],[.30,-2.45],[.55,-2.0],[.78,-1.2],[.90,-.2],[.93,.8],[.93,1.8]]
    .map(p=>new THREE.Vector2(p[0],p[1]));
  const rear=shadowed(new THREE.Mesh(new THREE.LatheGeometry(rearProf,48,Math.PI,Math.PI*2),MAT.body));
  rear.geometry.rotateZ(-Math.PI/2);g.add(rear);
  const finShape=new THREE.Shape();
  finShape.moveTo(-.85,.55);finShape.quadraticCurveTo(-1.65,2.2,-2.25,2.62);
  finShape.quadraticCurveTo(-2.58,2.66,-2.62,2.3);finShape.lineTo(-2.66,.45);
  finShape.quadraticCurveTo(-1.8,.28,-.85,.55);
  const fin=extrude(finShape,.15,MAT.tail,.03);
  fin.geometry.translate(0,0,-.075);
  const uv=fin.geometry.attributes.uv,pos=fin.geometry.attributes.position;
  for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+2.75)/1.95,(pos.getY(i)-.25)/2.45);
  g.add(fin);
  const rudder=extrude((()=>{const s=new THREE.Shape();
    s.moveTo(-2.30,.55);s.lineTo(-2.34,2.28);s.quadraticCurveTo(-2.58,2.3,-2.62,2.05);
    s.lineTo(-2.66,.5);s.closePath();return s})(),.10,MAT.cyan,.02);
  rudder.geometry.translate(0,0,-.05);g.add(rudder);
  [1,-1].forEach(side=>{
    const st=loft({span:2.1,rootChord:1.35,tipChord:.58,sweep:.85,leRoot:-1.55,
      dihedral:.16,thick:.09,s0:0,s1:1,c0:0,c1:1,yBase:.32,spanSegs:14});
    st.scale.z=side;g.add(st);
    const tip=wingletMesh(.5,MAT.yellow);
    tip.position.set(-2.35,.48,side*2.08);tip.rotation.x=side*.15;g.add(tip);
  });
  const apu=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.11,.05,.4,14),MAT.dark));
  apu.geometry.rotateZ(Math.PI/2);apu.position.set(-2.62,.08,0);g.add(apu);
  const beacon=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),
    new THREE.MeshBasicMaterial({color:0xff2020}));
  beacon.position.set(-2.45,2.68,0);g.add(beacon);g.userData.beacon=beacon;
  g.position.set(.7,-.7,0);
  return g;
}
function buildWingletModel(){
  const g=new THREE.Group();
  const base={span:6.6,rootChord:3.6,tipChord:1.5,sweep:1.9,leRoot:1.8,dihedral:.95,thick:.115};
  g.add(loft({...base,s0:.52,s1:1,c0:.08,c1:.74,spanSegs:18,chordSegs:20}));
  g.add(loft({...base,s0:.55,s1:.95,c0:-.015,c1:.115,xOff:.07,yOff:-.075,thick:.10,chordSegs:12,mat:MAT.slat}));
  g.add(loft({...base,s0:.55,s1:.97,c0:.755,c1:1.0,yOff:-.03,thick:.085,chordSegs:14,mat:MAT.flap}));
  const wl=wingletMesh(2.1,MAT.cyan);
  wl.position.set(-.62,.88,6.55);wl.rotation.x=.10;g.add(wl);
  const nav=new THREE.Mesh(new THREE.SphereGeometry(.09,14,10),
    new THREE.MeshBasicMaterial({color:0x22dd77}));
  nav.position.set(-.35,1.02,6.74);g.add(nav);g.userData.beacon=nav;
  g.position.set(.15,-.75,-5.05);
  return g;
}
function buildProp(){
  const g=new THREE.Group();
  const cowl=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.78,.88,1.5,40,1,true),MAT.navy));
  cowl.geometry.rotateZ(Math.PI/2);cowl.position.x=-.75;g.add(cowl);
  const ring=shadowed(new THREE.Mesh(new THREE.TorusGeometry(.78,.07,14,44),MAT.yellow));
  ring.geometry.rotateY(Math.PI/2);ring.position.x=0;g.add(ring);
  const hub=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.20,.24,.5,24),MAT.metal));
  hub.geometry.rotateZ(Math.PI/2);hub.position.x=.18;g.add(hub);
  const spinner=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.24,.85,28),MAT.cyan));
  spinner.geometry.rotateZ(-Math.PI/2);spinner.position.x=.72;g.add(spinner);
  for(let i=0;i<3;i++){
    const pivot=new THREE.Group();pivot.rotation.x=i/3*Math.PI*2+.5;
    const bladeShape=new THREE.Shape();
    bladeShape.moveTo(-.13,.18);bladeShape.quadraticCurveTo(-.20,1.15,-.07,1.95);
    bladeShape.quadraticCurveTo(0,2.08,.09,1.95);
    bladeShape.quadraticCurveTo(.17,1.1,.13,.18);bladeShape.closePath();
    const blade=extrude(bladeShape,.055,MAT.navy,.02);
    blade.geometry.translate(0,0,-.028);
    blade.rotation.y=.5;blade.position.x=.22;
    pivot.add(blade);
    const tipShape=new THREE.Shape();
    tipShape.moveTo(-.085,1.68);tipShape.quadraticCurveTo(-.07,1.95,0,2.06);
    tipShape.quadraticCurveTo(.09,1.95,.10,1.68);tipShape.closePath();
    const tip=extrude(tipShape,.06,MAT.yellow,.015);
    tip.geometry.translate(0,0,-.03);tip.rotation.y=.5;tip.position.x=.22;
    pivot.add(tip);
    g.add(pivot);
  }
  g.userData.spin=true;
  return g;
}
function buildNose(){
  const g=new THREE.Group();
  const prof=[[.93,-2.2],[.93,-.6],[.92,.6],[.88,1.5],[.78,2.2],[.60,2.75],[.38,3.12],[.16,3.34],[.02,3.45]]
    .map(p=>new THREE.Vector2(p[0],p[1]));
  const nose=shadowed(new THREE.Mesh(new THREE.LatheGeometry(prof,56,Math.PI,Math.PI*2),MAT.body));
  nose.geometry.rotateZ(-Math.PI/2);g.add(nose);
  const cock=shadowed(new THREE.Mesh(
    new THREE.SphereGeometry(.62,32,20,0,Math.PI*2,0,Math.PI*.55),MAT.glass));
  cock.scale.set(.92,.48,.74);cock.position.set(2.72,.40,0);cock.rotation.z=-.62;g.add(cock);
  const radome=shadowed(new THREE.Mesh(new THREE.SphereGeometry(.30,24,16),MAT.cyan));
  radome.scale.set(1.15,.85,.85);radome.position.set(3.22,-.06,0);g.add(radome);
  const door=shadowed(new THREE.Mesh(new THREE.BoxGeometry(.85,.06,.42),MAT.pearl));
  door.position.set(1.9,-.88,0);g.add(door);
  [[.4,.95],[-1.2,.95]].forEach(p=>{
    const a=shadowed(new THREE.Mesh(new THREE.ConeGeometry(.05,.2,10),MAT.navy));
    a.position.set(p[0],p[1],0);a.rotation.z=.35;g.add(a);
  });
  const pitot=shadowed(new THREE.Mesh(new THREE.CylinderGeometry(.02,.028,.5,10),MAT.metal));
  pitot.geometry.rotateZ(Math.PI/2.2);pitot.position.set(2.5,-.45,.62);g.add(pitot);
  g.position.set(-.62,-.05,0);
  return g;
}


/* ---- subject models: one small 3D model per subject card ----
   A single shared renderer snapshots each model into its card canvas;
   dragging a card's model re-renders it rotated. No extra WebGL contexts. */
const SUBJ_PALETTE=[0x06b6d4,0x2563eb,0x22d3ee,0x0ea5a4,0x38bdf8,0x6366f1,0x0891b2,0x2dd4bf];
const subjMatCache={};
function subjMat(color,rough){
  const k=color+"|"+(rough||.35);
  if(!subjMatCache[k])subjMatCache[k]=new THREE.MeshPhysicalMaterial(
    {color,roughness:rough||.35,metalness:.15,clearcoat:.55,side:THREE.DoubleSide});
  return subjMatCache[k];
}
function SM(geo,mat,x,y,z,rx,ry,rz){
  const m=new THREE.Mesh(geo,mat);
  m.position.set(x||0,y||0,z||0);m.rotation.set(rx||0,ry||0,rz||0);return m;
}
function buildSubjectModel(name,seed){
  let hash=0;for(const c of seed)hash=(hash*31+c.charCodeAt(0))>>>0;
  const P=subjMat(SUBJ_PALETTE[hash%SUBJ_PALETTE.length]);
  const A=subjMat(YELLOW),N=subjMat(NAVY),W=subjMat(0xf6f8fc,.3),
        C=subjMat(0x38bdf8,.25),G=subjMat(0x22c55e,.4),D=subjMat(0x141a2c,.55);
  const g=new THREE.Group(),n=name.toLowerCase();
  const sph=(r,mat,x,y,z,sx,sy,sz)=>{const m=SM(new THREE.SphereGeometry(r,28,20),mat,x,y,z);
    if(sx)m.scale.set(sx,sy,sz);g.add(m);return m};
  const box=(w,h,d,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.BoxGeometry(w,h,d),mat,x,y,z,rx,ry,rz);g.add(m);return m};
  const cyl=(r1,r2,h,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.CylinderGeometry(r1,r2,h,24),mat,x,y,z,rx,ry,rz);g.add(m);return m};
  const cone=(r,h,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.ConeGeometry(r,h,26),mat,x,y,z,rx,ry,rz);g.add(m);return m};
  const tor=(r,t,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.TorusGeometry(r,t,14,44),mat,x,y,z,rx,ry,rz);g.add(m);return m};

  const glass=new THREE.MeshPhysicalMaterial({color:0xbfe3ff,roughness:.08,metalness:.1,
    transparent:true,opacity:.38,clearcoat:1,side:THREE.DoubleSide});
  const metalS=new THREE.MeshStandardMaterial({color:0xaab8d4,roughness:.25,metalness:.9});
  const label=(text,x,y,z,bg)=>{
    const c=document.createElement("canvas");c.width=320;c.height=104;
    const ctx=c.getContext("2d");
    ctx.fillStyle=bg||"#151c36";ctx.beginPath();ctx.roundRect(6,14,308,76,38);ctx.fill();
    ctx.strokeStyle="#ffffff";ctx.lineWidth=5;ctx.stroke();
    ctx.fillStyle="#ffffff";ctx.font="900 44px Archivo,Arial";ctx.textAlign="center";
    ctx.textBaseline="middle";ctx.fillText(text,160,54);
    const tex=new THREE.CanvasTexture(c);
    if(THREE.SRGBColorSpace)tex.colorSpace=THREE.SRGBColorSpace;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false}));
    sp.scale.set(1.22,.40,1);sp.position.set(x,y,z);g.add(sp);return sp;
  };
  const tube=(points,r,mat)=>{
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    const m=SM(new THREE.TubeGeometry(curve,64,r,10),mat);g.add(m);return m;
  };
  const stand=(x,z)=>{
    cyl(.62,.78,.14,N,x,-1.52,z);cyl(.05,.05,.5,metalS,x,-1.22,z);
  };


  /* ---- related variants: the random pick for each subject ---- */
  const done=()=>{g.rotation.y=-.45;return g};
  if(/cell/.test(n)){ /* animal cell: membrane, nucleus, mitochondria */
    const mem=sph(1.35,new THREE.MeshPhysicalMaterial({color:0x34d399,roughness:.15,
      transparent:true,opacity:.32,clearcoat:1,side:THREE.DoubleSide}),0,0,0,1,.88,1);
    sph(.52,subjMat(0x7c3aed,.3),-.18,.08,.1);
    sph(.24,subjMat(0xc4b5fd,.3),-.18,.08,.48);
    tor(.52,.045,A,-.18,.08,.1,.5,.4,0);
    [[.72,.5,.35,.7],[-.75,-.55,.3,-.5],[.55,-.72,-.2,1.1],[-.6,.68,-.25,.2]].forEach(q=>{
      const m=sph(.3,subjMat(0xf59e0b,.35),q[0],q[1],q[2],1.7,.62,.62);m.rotation.z=q[3];
      const inner=sph(.3,subjMat(0xfde68a,.4),q[0],q[1],q[2]+.1,1.25,.34,.34);inner.rotation.z=q[3];});
    sph(.42,glass,.68,-.28,.42,1,.8,.8);
    for(let i=0;i<16;i++){const a=i*2.4,r=.85+(i%4)*.14;
      sph(.055,i%2?C:W,Math.cos(a)*r,Math.sin(a*1.3)*.8,Math.sin(a)*r*.7);}
    tube([[.95,.75,-.3],[.4,1.05,.2],[-.3,.9,.45],[-.95,.55,.1]],.05,subjMat(0x22d3ee,.35));
    tube([[-.9,-.7,.25],[-.2,-1.0,-.15],[.6,-.85,.3],[1.0,-.45,-.1]],.05,subjMat(0x38bdf8,.35));
    for(let i=0;i<4;i++){ /* Golgi stack */
      const layer=sph(.34,subjMat(0xf472b6,.4),.78,.72-i*.13,-.28,1.25,.22,.7);
      layer.rotation.z=-.35;}
    sph(.16,subjMat(0xa3e635,.4),-.85,.25,.5); /* lysosome */
    return done();
  }
  if(/leaf/.test(n)){ /* leaf with veins, stem and droplets */
    const blade=sph(1.15,subjMat(0x16a34a,.42),0,.18,0,1.35,.16,.78);blade.rotation.z=.5;
    const blade2=sph(1.0,subjMat(0x22c55e,.42),-.1,.3,-.06,1.3,.13,.72);blade2.rotation.z=.5;
    tube([[-1.55,-.85,0],[-.8,-.25,.05],[0,.35,.08],[.85,.85,.05],[1.5,1.25,0]],.045,subjMat(0x15803d,.4));
    for(let i=0;i<6;i++){const t=-.95+i*.38;
      tube([[t,t*.62,.12],[t+.28,t*.62+.34,.2],[t+.55,t*.62+.5,.12]],.022,subjMat(0x86efac,.4));
      tube([[t,t*.62,.12],[t+.3,t*.62-.3,.2],[t+.58,t*.62-.42,.12]],.022,subjMat(0x86efac,.4));}
    cyl(.05,.075,1.1,subjMat(0x15803d,.45),-1.62,-1.05,0,0,0,.75);
    [[.35,.75,.32,.13],[-.45,.1,.36,.1],[.8,1.05,.26,.09]].forEach(q=>{
      sph(q[3],new THREE.MeshPhysicalMaterial({color:0xbae6fd,roughness:.05,transparent:true,
        opacity:.75,clearcoat:1}),q[0],q[1],q[2],1,1.25,1);});
    sph(.3,A,1.45,-.95,-.3);sph(.2,C,-1.5,.95,-.35);
    return done();
  }
  if(/heart/.test(n)){ /* heart with aorta and vessels */
    const red=subjMat(0xe11d48,.32),dark=subjMat(0x9f1239,.38);
    sph(.78,red,-.42,.42,0,1,1.05,.92);sph(.78,red,.42,.42,0,1,1.05,.92);
    const tip=cone(.92,1.65,red,0,-.55,0,Math.PI,0,.16);tip.scale.z=.88;
    tube([[0,.75,.72],[.05,.1,.82],[.18,-.6,.62],[.3,-1.15,.3]],.035,dark);
    sph(.34,subjMat(0xfb7185,.35),-.62,.95,.35,1,.7,.7);  /* left atrium */
    sph(.3,subjMat(0x60a5fa,.35),.66,.9,.32,1,.7,.7);     /* right atrium */
    sph(.5,dark,-.55,.78,.28,1,.8,.7);sph(.44,dark,.58,.72,.3,1,.8,.7);
    tube([[.1,.95,0],[.15,1.5,-.05],[.55,1.78,-.1],[1.0,1.62,-.05]],.17,subjMat(0xf43f5e,.35));
    tube([[-.35,.95,.1],[-.55,1.45,.05],[-.95,1.62,0]],.13,subjMat(0x38bdf8,.35));
    cyl(.11,.11,.75,subjMat(0xfb7185,.35),.62,1.25,.15,0,0,-.35);
    cyl(.1,.1,.65,subjMat(0x60a5fa,.35),-.72,1.18,.18,0,0,.4);
    tube([[-.7,.35,.72],[-.25,-.15,.82],[.3,-.55,.7]],.045,subjMat(0xfda4af,.4));
    tube([[.72,.3,.68],[.3,-.2,.8],[-.15,-.7,.62]],.04,subjMat(0xfda4af,.4));
    return done();
  }
  if(/molecule/.test(n)){ /* methane CH4: tetrahedral, CPK colours */
    const bond=(a,b)=>{const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b);
      const mid=va.clone().add(vb).multiplyScalar(.5),len=va.distanceTo(vb);
      const m=SM(new THREE.CylinderGeometry(.085,.085,len,16),metalS,mid.x,mid.y,mid.z);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),
        vb.clone().sub(va).normalize());g.add(m)};
    const centre=[0,0,0];
    /* regular tetrahedron vertices, scaled to a 1.35 bond length */
    const hs=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]]
      .map(v=>v.map(x=>x*.78));
    hs.forEach(pos=>bond(centre,pos));
    sph(.58,subjMat(0x2b3446,.3),...centre);          /* carbon */
    hs.forEach(pos=>sph(.34,W,...pos));               /* hydrogen */
    label("CH\u2084",0,-1.55,.3,"#083344");
    return done();
  }
  if(/flask/.test(n)){ /* Erlenmeyer flask, liquid and bubbles */
    const prof=[[.02,-1.25],[.86,-1.22],[.92,-1.05],[.4,.35],[.36,1.05],[.43,1.14],[.43,1.3],[.02,1.3]]
      .map(q=>new THREE.Vector2(q[0],q[1]));
    g.add(SM(new THREE.LatheGeometry(prof,44),glass,0,0,0));
    const liq=[[.02,-1.18],[.8,-1.16],[.84,-1.0],[.58,-.28],[.02,-.28]]
      .map(q=>new THREE.Vector2(q[0],q[1]));
    g.add(SM(new THREE.LatheGeometry(liq,40),
      new THREE.MeshPhysicalMaterial({color:0x06b6d4,roughness:.15,transparent:true,opacity:.88,clearcoat:.8}),0,0,0));
    tor(.43,.05,C,0,1.3,0,Math.PI/2,0,0);
    [[-.35,-.75,.45,.14],[.3,-.5,.5,.11],[.05,-.95,.55,.09],[-.15,-.35,.42,.08],
     [.5,1.55,.1,.13],[-.4,1.75,-.1,.1],[.05,2.0,.05,.08]].forEach(q=>sph(q[3],W,q[0],q[1],q[2]));
    box(.5,.07,.03,W,-.62,-.55,.62,0,.5,.5);
    for(let i=0;i<4;i++)box(i%2?.16:.26,.03,.02,N,.52,-.95+i*.28,.55,0,.6,0);
    tor(.58,.02,W,0,-.28,0,Math.PI/2,0,0); /* meniscus ring */
    cyl(.95,1.05,.12,N,0,-1.38,0);
    return done();
  }
  if(/element/.test(n)){ /* periodic-table element tile */
    box(1.85,2.25,.34,subjMat(0x0e7490,.3),0,0,0,0,-.28,0);
    box(1.62,2.02,.06,subjMat(0xecfeff,.25),0,0,.17,0,-.28,0);
    label("C",0,.28,.55,"#083344");
    label("6",-.62,.92,.5,"#0e7490");
    [[-1.35,1.15,.2],[1.4,.95,-.2],[1.25,-1.2,.25],[-1.3,-1.05,-.15]].forEach((q,i)=>
      sph(.17,i%2?A:C,...q));
    tor(1.62,.025,C,0,0,-.25,.9,.3,.4);
    label("12.011",0,-.55,-.42,"#083344"); /* atomic mass, back */
    return done();
  }
  if(/circuit/.test(n)){ /* battery, bulb and wires on a board */
    box(2.9,1.9,.16,N,0,-.15,-.45);
    box(2.66,1.66,.05,subjMat(0x123332,.5),0,-.15,-.35);
    cyl(.3,.3,.95,A,-.95,.25,0,0,0,0);cyl(.3,.3,.22,D,-.95,.82,0);
    cyl(.12,.12,.14,metalS,-.95,1.0,0);
    label("+",-.95,.25,.36,"#92400e");
    const bulb=sph(.52,new THREE.MeshPhysicalMaterial({color:0xfde68a,roughness:.1,
      transparent:true,opacity:.92,clearcoat:1,emissive:0xf59e0b,emissiveIntensity:.55}),.85,.42,.05);
    cyl(.2,.24,.34,metalS,.85,-.22,.05);
    tube([[.85,-.35,.1],[.85,-.85,.15],[0,-1.0,.15],[-.95,-.85,.15],[-.95,-.3,.1]],.05,subjMat(0xef4444,.4));
    tube([[-.95,1.05,.1],[-.3,1.25,.15],[.55,1.05,.12],[.85,.9,.08]],.05,subjMat(0x38bdf8,.4));
    box(.62,.24,.24,subjMat(0xd97706,.4),0,-.92,.18);
    [-.18,0,.18].forEach(x=>tor(.13,.028,D,x,-.92,.18,0,Math.PI/2,0));
    sph(.1,A,.85,.42,.55);
    cyl(.24,.24,.1,W,0,-.98,.3,Math.PI/2,0,0); /* ammeter */
    label("A",0,-.98,.48,"#083344");
    box(.5,.07,.07,metalS,-.35,1.18,.15,0,0,.5); /* open switch blade */
    sph(.07,N,-.58,1.08,.15);sph(.07,N,-.12,1.3,.15);
    return done();
  }
  if(/pendulum/.test(n)){ /* pendulum on a stand, swing arc */
    cyl(1.0,1.15,.14,N,0,-1.55,0);
    cyl(.06,.06,3.0,metalS,-1.15,0,0);cyl(.06,.06,3.0,metalS,1.15,0,0);
    box(2.55,.13,.13,N,0,1.52,0);
    sph(.13,A,0,1.52,.12);
    const swing=new THREE.Group();swing.position.set(0,1.48,0);swing.rotation.z=.52;g.add(swing);
    const rod=SM(new THREE.CylinderGeometry(.03,.03,2.25,10),metalS,0,-1.12,0);swing.add(rod);
    const bob=SM(new THREE.SphereGeometry(.44,32,24),subjMat(0x06b6d4,.22),0,-2.3,0);swing.add(bob);
    const bobCap=SM(new THREE.CylinderGeometry(.16,.2,.22,18),A,0,-1.92,0);swing.add(bobCap);
    const arc=SM(new THREE.TorusGeometry(2.3,.025,8,48,1.05),C,0,1.48,-.18,0,0,Math.PI/2-1.05+.0);
    arc.rotation.z=-Math.PI/2-.52;g.add(arc);
    sph(.12,A,-1.12,-.62,-.18);sph(.09,C,.2,-.82,-.18);
    return done();
  }
  if(/protractor/.test(n)){ /* protractor, ruler and compass */
    const shape=new THREE.Shape();
    shape.absarc(0,0,1.32,0,Math.PI,false);
    shape.lineTo(-.78,0);
    shape.absarc(0,0,.78,Math.PI,0,true);
    shape.closePath();
    const disc=SM(new THREE.ExtrudeGeometry(shape,
      {depth:.07,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:1,curveSegments:48}),
      new THREE.MeshPhysicalMaterial({color:0xbae6fd,roughness:.12,transparent:true,
        opacity:.55,clearcoat:1,side:THREE.DoubleSide}),0,-.42,-.04);
    g.add(disc);
    for(let d=0;d<=180;d+=10){
      const a=d*Math.PI/180,long=d%30===0;
      const r1=long?1.02:1.12;
      box(.032,long?.26:.15,.03,N,Math.cos(a)*(r1+.1),-.42+Math.sin(a)*(r1+.1),.06,
        0,0,a-Math.PI/2);
    }
    label("90\u00b0",0,.62,.22,"#083344");
    box(2.85,.34,.1,A,0,-.78,.08,0,0,-.06);
    for(let i=0;i<11;i++)box(.035,i%5===0?.24:.14,.03,N,-1.25+i*.25,-.72,.15,0,0,-.06);
    sph(.13,P,0,-.42,.1);
    cyl(.05,.02,1.7,metalS,-.55,.75,.3,0,0,.42);
    cyl(.05,.02,1.7,metalS,.55,.75,.3,0,0,-.42);
    sph(.17,P,0,1.55,.3);cyl(.07,.07,.4,N,0,1.78,.3);
    cone(.09,.34,D,-1.18,-.02,.3,Math.PI,0,.42);
    return done();
  }
  if(/graph$/.test(n)){ /* axes, parabola and plotted points
       (anchored: "Geography" contains "graph" and must reach the
       globe branch below, not this one) */
    box(2.9,.08,.08,N,0,-1.15,.2);box(.08,2.7,.08,N,-1.35,.15,.2);
    cone(.16,.42,N,1.62,-1.15,.2,0,0,-Math.PI/2);cone(.16,.42,N,-1.35,1.68,.2);
    for(let i=0;i<5;i++){box(.035,2.3,.02,subjMat(0x334155,.6),-.75+i*.55,0,-.05);
      box(2.5,.035,.02,subjMat(0x334155,.6),0,-.7+i*.55,-.05);}
    const pts=[];for(let i=0;i<=20;i++){const x=-1.15+i*.125;pts.push([x,x*x*.62-1.0,.25])}
    tube(pts,.055,C);
    [[-1.0,-.38],[ -.5,-.85],[0,-1.0],[.5,-.85],[1.0,-.38]].forEach((q,i)=>
      sph(.11,i===2?A:W,q[0],q[1],.32));
    tube([[-1.15,.9,.1],[-.4,1.25,.1],[.5,1.05,.1],[1.3,1.45,.1]],.04,A);
    return done();
  }
  if(/solid/.test(n)){ /* geometry solid: glass icosahedron, edges, vertices */
    const geo=new THREE.IcosahedronGeometry(1.3,0);
    g.add(SM(geo,new THREE.MeshPhysicalMaterial({color:0x22d3ee,roughness:.1,transparent:true,
      opacity:.3,clearcoat:1,side:THREE.DoubleSide}),0,.05,0,.4,.6,.2));
    const edges=new THREE.LineSegments(new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({color:0xa5f3fc}));
    edges.position.y=.05;edges.rotation.set(.4,.6,.2);g.add(edges);
    const pos=geo.attributes.position,seen=new Set();
    for(let i=0;i<pos.count;i++){
      const v=new THREE.Vector3().fromBufferAttribute(pos,i)
        .applyEuler(new THREE.Euler(.4,.6,.2));
      const k=v.toArray().map(x=>x.toFixed(2)).join(",");
      if(!seen.has(k)){seen.add(k);sph(.09,A,v.x,v.y+.05,v.z)}}
    tor(1.75,.025,P,0,.05,-.2,Math.PI/2.4,0,.4);
    return done();
  }
  if(/mountain/.test(n)){ /* mountain terrain with snow caps */
    cyl(1.9,2.05,.22,subjMat(0x14532d,.55),0,-1.35,0);
    const peak=(x,z,r,h,c)=>{cone(r,h,c,x,-1.25+h/2,z);
      cone(r*.42,h*.4,W,x,-1.25+h*.82,z);};
    peak(-.55,-.25,1.25,2.5,subjMat(0x475569,.55));
    peak(.85,.25,.95,1.85,subjMat(0x64748b,.55));
    peak(.1,.75,.7,1.3,subjMat(0x334155,.55));
    [[-1.45,.55],[1.5,-.5],[-.2,1.25],[1.25,.95]].forEach(q=>{
      cone(.24,.62,subjMat(0x16a34a,.45),q[0],-0.95,q[1]);
      cyl(.05,.06,.3,N,q[0],-1.32,q[1]);});
    sph(.34,A,1.55,1.35,-.7);
    tube([[-.4,.1,.95],[.1,-.6,1.05],[.45,-1.2,1.0]],.07,C);
    return done();
  }
  if(/delta/.test(n)){ /* river delta meeting the sea */
    cyl(2.0,2.1,.2,subjMat(0x0e7490,.4),0,-1.3,0);
    const land=cone(1.75,1.15,subjMat(0x65a30d,.5),-.25,-.72,-.15);land.scale.z=.85;
    cone(.8,.75,subjMat(0x84cc16,.5),-.95,-.5,.45);
    tube([[-1.35,.25,.15],[-.6,-.25,.3],[.25,-.75,.45],[1.25,-1.05,.55]],.11,C);
    tube([[-.6,-.25,.3],[.15,-.7,-.25],[1.1,-1.05,-.5]],.09,C);
    tube([[-.6,-.25,.3],[.3,-.8,.05],[1.45,-1.08,.05]],.09,subjMat(0x38bdf8,.35));
    [[.75,-.95,.85],[-1.2,-.35,-.75],[.2,-.55,.95]].forEach(q=>{
      cone(.2,.55,subjMat(0x15803d,.45),q[0],q[1],q[2]);});
    sph(.3,A,-1.6,1.25,-.6);
    tor(.55,.035,W,1.35,-1.12,.75,Math.PI/2,0,0);
    return done();
  }
  if(/chip/.test(n)){ /* processor chip with pins and traces */
    box(1.7,1.7,.24,N,0,0,0,0,-.3,0);
    box(1.15,1.15,.1,subjMat(0x1e293b,.35),0,0,.14,0,-.3,0);
    label("CPU",0,0,.42,"#083344");
    for(let i=0;i<6;i++){const t=-.72+i*.29;
      box(.09,.34,.06,metalS,t,1.0,-.05);box(.09,.34,.06,metalS,t,-1.0,-.05);
      box(.34,.09,.06,metalS,1.0,t,-.05);box(.34,.09,.06,metalS,-1.0,t,-.05);}
    tube([[-1.5,-1.35,.1],[-.7,-1.35,.1],[-.7,-1.0,.1]],.035,C);
    tube([[1.5,1.35,.1],[.7,1.35,.1],[.7,1.0,.1]],.035,A);
    sph(.09,C,-1.5,-1.35,.1);sph(.09,A,1.5,1.35,.1);
    return done();
  }
  if(/atom/.test(n)){ /* carbon atom: 6p + 6n, electron shells 2 + 4 */
    const nuc=[[0,0,0],[.3,.15,.1],[-.28,.18,-.08],[.12,-.3,.16],[-.16,-.26,-.14],
      [.32,-.12,-.18],[-.34,-.06,.2],[.04,.36,-.16],[-.05,.3,.26],[.22,.26,-.26],
      [-.3,-.34,.05],[.1,.05,.38]];
    nuc.forEach((q,i)=>sph(.21,i%2?subjMat(0x94a3b8,.35):subjMat(0x0891c9,.28),
      q[0],q[1]+.05,q[2]));
    [[1.02,.5,.2,2],[1.58,1.15,-.5,4]].forEach(([r,rx,rz,count],si)=>{
      tor(r,.022,si?A:C,0,.05,0,rx,0,rz);
      for(let i=0;i<count;i++){const a=i/count*Math.PI*2+si*.7;
        const v=new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r,0)
          .applyEuler(new THREE.Euler(rx,0,rz));
        sph(.105,A,v.x,v.y+.05,v.z);}});
    label("C \u00b7 6",0,-1.72,.3,"#083344");
    return done();
  }

  if(/chemistry/.test(n)){ /* detailed particle / atom model */
    const cx=0,cy=.18;
    /* nucleus: clustered protons (cyan, +) and neutrons (blue) */
    const nuc=[[0,0,0],[.34,.16,.12],[-.32,.20,-.08],[.14,-.34,.18],[-.18,-.30,-.16],
      [.38,-.14,-.20],[-.40,-.08,.22],[.05,.40,-.18],[-.06,.34,.30],[.26,.30,-.30],
      [-.30,-.36,.06],[.12,.06,.40],[-.14,.02,-.40],[.30,-.36,-.02]];
    nuc.slice(0,12).forEach((p,i)=>{
      const proton=i%2===0; /* carbon: 6 protons (cyan) + 6 neutrons (grey) */
      sph(.235,proton?subjMat(0x0891c9,.28):subjMat(0x94a3b8,.35),cx+p[0],cy+p[1],p[2]);
    });
    /* electron shells with electrons */
    [[1.02,.5,.2,2],[1.58,1.15,-.5,4]] /* shells 2 + 4 */.forEach(([r,rx,rz,count],si)=>{
      const shell=tor(r,.022,si===1?A:C,cx,cy,0,rx,0,rz);
      shell.material=new THREE.MeshPhysicalMaterial({color:si===1?YELLOW:0x38bdf8,
        roughness:.3,metalness:.4,clearcoat:.7,transparent:true,opacity:.92});
      for(let i=0;i<count;i++){
        const a=i/count*Math.PI*2+si*.7;
        const local=new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r,0);
        local.applyEuler(new THREE.Euler(rx,0,rz));
        sph(.115,A,cx+local.x,cy+local.y,local.z);
        sph(.17,glass,cx+local.x,cy+local.y,local.z);
      }
    });
    stand(cx,0);
  }else if(/math|mechanics/.test(n)){ /* one geometry construction: glass solid, edges, vertices */
    const solidGeo=new THREE.IcosahedronGeometry(1.25,0);
    const solid=SM(solidGeo,glass,0,.1,0,.4,.6,.15);g.add(solid);
    const edges=new THREE.LineSegments(new THREE.EdgesGeometry(solidGeo),
      new THREE.LineBasicMaterial({color:0x22d3ee}));
    edges.position.copy(solid.position);edges.rotation.copy(solid.rotation);g.add(edges);
    const posAttr=solidGeo.attributes.position,seen=new Set();
    for(let i=0;i<posAttr.count;i++){
      const v=new THREE.Vector3().fromBufferAttribute(posAttr,i)
        .applyEuler(solid.rotation).add(solid.position);
      const key=v.toArray().map(x=>x.toFixed(2)).join(",");
      if(seen.has(key))continue;seen.add(key);
      sph(.09,A,v.x,v.y,v.z);
    }
    sph(.20,P,0,.1,0);
    tor(1.62,.025,C,0,.1,0,Math.PI/2.3,0,.5);
    stand(0,0);
  }else if(/biology/.test(n)){ /* detailed DNA double helix */
    const turns=2.6,steps=42;
    const backboneA=[],backboneB=[];
    for(let i=0;i<=steps;i++){
      const t=i/steps,a=t*Math.PI*2*turns,y=-1.45+t*2.9;
      backboneA.push([Math.cos(a)*.62,y,Math.sin(a)*.62]);
      backboneB.push([-Math.cos(a)*.62,y,-Math.sin(a)*.62]);
    }
    tube(backboneA,.075,P);tube(backboneB,.075,C);
    /* base pairs: A (yellow) pairs T (red), G (green) pairs C (violet);
       each rung is two halves meeting in the middle */
    const pairMats=[[A,subjMat(0xef4444,.35)],[subjMat(0x22c55e,.35),subjMat(0x7c3aed,.35)]];
    for(let i=2;i<steps;i+=3){
      const a=backboneA[i],b=backboneB[i];
      const mid=[(a[0]+b[0])/2,a[1],(a[2]+b[2])/2];
      const len=Math.hypot(b[0]-a[0],b[2]-a[2]);
      const mats=pairMats[(i/3|0)%2];
      [[a,mats[0]],[b,mats[1]]].forEach(([from,mat])=>{
        const half=[(from[0]+mid[0])/2,from[1],(from[2]+mid[2])/2];
        const rung=cyl(.055,.055,len/2,mat,half[0],half[1],half[2],Math.PI/2,0,0);
        rung.rotation.set(0,Math.atan2(b[0]-a[0],b[2]-a[2]),Math.PI/2);
      });
      sph(.13,P,a[0],a[1],a[2]);sph(.13,C,b[0],b[1],b[2]);
    }
    stand(0,0);
  }else if(/geography|global/.test(n)){ /* detailed globe, real continents */
    const gc=document.createElement("canvas");gc.width=2048;gc.height=1024;
    const gx=gc.getContext("2d");
    const ocean=gx.createLinearGradient(0,0,0,1024);
    ocean.addColorStop(0,"#155e9e");ocean.addColorStop(.5,"#1d8fd1");
    ocean.addColorStop(1,"#155e9e");
    gx.fillStyle=ocean;gx.fillRect(0,0,2048,1024);
    /* simplified continent outlines in [lon,lat], equirectangular */
    const LAND=[
      /* North America */
      [[-168,66],[-140,70],[-125,71],[-110,68],[-95,69],[-85,66],[-80,62],[-78,58],
       [-65,50],[-60,46],[-70,42],[-74,39],[-76,35],[-80,32],[-81,26],[-84,30],
       [-89,30],[-94,29],[-97,26],[-97,22],[-94,18],[-90,21],[-87,21],[-88,16],
       [-83,9],[-79,9],[-83,15],[-92,15],[-97,16],[-102,18],[-105,20],[-110,24],
       [-114,29],[-117,33],[-122,37],[-124,46],[-130,54],[-145,60],[-158,58],[-165,60]],
      /* Greenland */
      [[-58,64],[-52,60],[-44,60],[-40,63],[-32,68],[-22,70],[-20,76],[-30,82],
       [-45,80],[-55,76],[-58,70]],
      /* South America */
      [[-79,9],[-72,12],[-64,10],[-52,5],[-44,-3],[-35,-8],[-39,-15],[-40,-22],
       [-48,-26],[-52,-33],[-58,-39],[-65,-41],[-65,-45],[-67,-50],[-68,-55],
       [-71,-54],[-74,-50],[-73,-44],[-73,-37],[-71,-30],[-70,-20],[-70,-18],
       [-75,-15],[-79,-8],[-80,-4],[-77,4]],
      /* Africa */
      [[-6,35],[10,37],[11,34],[20,32],[30,31],[32,31],[35,28],[38,22],[40,15],
       [43,12],[48,11],[51,12],[48,5],[42,-2],[40,-10],[38,-18],[35,-24],
       [33,-27],[28,-33],[20,-35],[17,-32],[15,-27],[13,-18],[12,-10],[9,-1],
       [9,4],[4,6],[-2,5],[-8,5],[-13,8],[-17,15],[-17,21],[-15,25],[-10,31]],
      /* Madagascar */
      [[44,-16],[49,-14],[50,-18],[47,-24],[45,-25],[44,-22],[43,-18]],
      /* Eurasia */
      [[-9,37],[-9,43],[-2,44],[-1,46],[-5,48],[0,49],[2,51],[5,53],[8,55],
       [8,57],[12,56],[18,56],[21,55],[24,58],[28,59],[30,60],[28,66],[32,70],
       [45,68],[60,69],[75,72],[90,75],[105,77],[120,73],[135,72],[150,70],
       [162,69],[175,66],[178,65],[170,60],[162,58],[158,52],[156,51],[142,50],
       [141,45],[135,44],[130,42],[127,40],[122,38],[120,34],[122,31],[118,25],
       [110,20],[108,15],[107,9],[104,8],[100,6],[98,10],[95,16],[92,16],
       [91,22],[88,22],[85,19],[80,15],[77,8],[75,13],[72,19],[68,23],[66,25],
       [61,25],[57,27],[52,26],[50,29],[48,30],[44,29],[42,32],[36,36],[30,36],
       [27,37],[23,36],[22,37],[19,40],[15,38],[16,40],[12,44],[8,44],[3,43],
       [0,40],[-2,37]],
      /* SE Asia islands + Indonesia (stylised) */
      [[95,5],[103,0],[110,-2],[119,-1],[128,-2],[136,-3],[141,-3],[146,-6],
       [142,-8],[136,-7],[128,-8],[119,-9],[110,-7],[102,-4],[96,2]],
      /* Japan */
      [[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,42],[139,38],
       [136,34],[132,33],[130,32]],
      /* Britain */
      [[-5,50],[-3,53],[-5,55],[-3,58],[-1,57],[0,53],[1,51]],
      /* Australia */
      [[114,-22],[113,-26],[115,-34],[118,-35],[124,-33],[130,-32],[134,-33],
       [136,-35],[140,-38],[145,-38],[150,-37],[153,-30],[153,-25],[151,-24],
       [149,-20],[146,-19],[143,-15],[142,-11],[142,-14],[141,-17],[140,-18],
       [136,-15],[136,-12],[132,-11],[130,-12],[126,-14],[122,-17],[118,-20]],
      /* New Zealand */
      [[173,-35],[176,-38],[178,-38],[176,-40],[174,-41],[173,-42],[172,-44],
       [169,-46],[167,-45],[169,-43],[171,-42],[173,-39]]
    ];
    const px=lon=>(lon+180)/360*2048, py=lat=>(90-lat)/180*1024;
    gx.lineJoin="round";
    LAND.forEach((poly,i)=>{
      gx.beginPath();
      poly.forEach(([lon,lat],j)=>j?gx.lineTo(px(lon),py(lat)):gx.moveTo(px(lon),py(lat)));
      gx.closePath();
      gx.fillStyle=i===1?"#e8f4f8":"#3d9970";gx.fill();
      gx.strokeStyle="rgba(20,80,60,.55)";gx.lineWidth=3;gx.stroke();
    });
    /* polar caps + graticule */
    gx.fillStyle="rgba(255,255,255,.95)";
    gx.fillRect(0,0,2048,26);gx.fillRect(0,1024-64,2048,64);
    gx.strokeStyle="rgba(255,255,255,.28)";gx.lineWidth=2;
    for(let i=0;i<12;i++){gx.beginPath();gx.moveTo(i*2048/12,0);gx.lineTo(i*2048/12,1024);gx.stroke()}
    for(let i=1;i<6;i++){gx.beginPath();gx.moveTo(0,i*1024/6);gx.lineTo(2048,i*1024/6);gx.stroke()}
    gx.strokeStyle="rgba(255,208,46,.75)";gx.lineWidth=4;
    gx.beginPath();gx.moveTo(0,512);gx.lineTo(2048,512);gx.stroke(); /* equator */
    const globeTex=new THREE.CanvasTexture(gc);
    if(THREE.SRGBColorSpace)globeTex.colorSpace=THREE.SRGBColorSpace;
    globeTex.anisotropy=8;
    const globeGroup=new THREE.Group();globeGroup.rotation.z=.41; /* 23.5 deg tilt */
    globeGroup.position.y=.28;g.add(globeGroup);
    const globe=SM(new THREE.SphereGeometry(1.28,64,44),
      new THREE.MeshPhysicalMaterial({map:globeTex,roughness:.42,clearcoat:.5}),0,0,0);
    globe.rotation.y=-.6;globeGroup.add(globe);
    const atmo=SM(new THREE.SphereGeometry(1.37,48,32),
      new THREE.MeshPhysicalMaterial({color:0x7dd3fc,transparent:true,opacity:.15,
        roughness:.1,clearcoat:1,side:THREE.BackSide}),0,0,0);
    globeGroup.add(atmo);
    const axis=SM(new THREE.CylinderGeometry(.032,.032,3.15,12),metalS,0,0,0);
    globeGroup.add(axis);
    /* meridian half-ring in the tilt plane, joined to the stand */
    const meridian=SM(new THREE.TorusGeometry(1.42,.03,12,64,Math.PI),A,0,0,0);
    meridian.rotation.z=Math.PI/2;globeGroup.add(meridian);
    cyl(.58,.78,.16,N,0,-1.52,0);
    cyl(.05,.05,.62,metalS,.58,-1.24,0,0,0,-.41);
  }else if(/computer|ict|information/.test(n)){ /* detailed laptop */
    const sc=document.createElement("canvas");sc.width=640;sc.height=420;
    const sx=sc.getContext("2d");
    sx.fillStyle="#0b1026";sx.fillRect(0,0,640,420);
    sx.fillStyle="#151c36";sx.fillRect(0,0,640,44);
    ["#ef4444","#ffd02e","#22c55e"].forEach((c,i)=>{
      sx.fillStyle=c;sx.beginPath();sx.arc(28+i*34,22,10,0,7);sx.fill()});
    const codeCols=["#22d3ee","#38bdf8","#ffd02e","#a7f3d0","#c4b5fd","#f4f6fb"];
    for(let r=0;r<11;r++){
      let x=36+((r*53)%3)*34;
      for(let seg=0;seg<4;seg++){
        const wlen=52+((r*71+seg*97)%130);
        sx.fillStyle=codeCols[(r+seg)%codeCols.length];
        sx.beginPath();sx.roundRect(x,74+r*30,Math.min(wlen,600-x),13,6);sx.fill();
        x+=wlen+18;if(x>560)break;
      }
    }
    const screenTex=new THREE.CanvasTexture(sc);
    if(THREE.SRGBColorSpace)screenTex.colorSpace=THREE.SRGBColorSpace;
    const lid=box(2.55,1.72,.10,N,0,.52,-.62,-.14,0,0);
    const screen=box(2.34,1.52,.04,new THREE.MeshPhysicalMaterial({map:screenTex,
      roughness:.25,clearcoat:.7,emissive:0x223366,emissiveIntensity:.35}),0,.53,-.56,-.14,0,0);
    sph(.045,D,0,1.32,-.60);
    box(2.7,.13,1.85,subjMat(0x2a3358,.35),0,-.42,.12,.03,0,0);
    for(let r=0;r<4;r++)for(let cix=0;cix<10;cix++)
      box(.20,.045,.20,(r===0&&cix===9)?P:W,-1.08+cix*.24,-.345,-.42+r*.26,.03,0,0);
    box(1.15,.045,.24,W,-.25,-.345,.68,.03,0,0);
    box(.72,.03,.48,glass,.82,-.35,.62,.03,0,0);
    const lidLogo=sph(.3,C,0,.55,-.70,1,1,.18);lidLogo.rotation.x=-.14;
    stand(0,-.2);
  }else if(/english|literature/.test(n)){ /* detailed open book */
    const pageTexture=(title,pageNo,highlight)=>{
      const pc=document.createElement("canvas");pc.width=512;pc.height=640;
      const px=pc.getContext("2d");
      px.fillStyle="#fffaf0";px.fillRect(0,0,512,640);
      px.fillStyle="#151c36";px.font="900 38px Georgia,serif";px.textAlign="center";
      px.fillText(title,256,74);
      px.fillStyle="#0891c9";px.fillRect(196,96,120,6);
      for(let i=0;i<16;i++){
        px.fillStyle="#8a92b0";
        px.fillRect(52,140+i*29,i%5===4?250:408,8);
      }
      if(highlight){px.fillStyle="rgba(255,208,46,.75)";
        px.fillRect(52,140+6*29-4,300,17);}
      px.fillStyle="#5b6482";px.font="700 24px Georgia,serif";
      px.fillText(pageNo,256,612);
      const tex=new THREE.CanvasTexture(pc);
      if(THREE.SRGBColorSpace)tex.colorSpace=THREE.SRGBColorSpace;
      return new THREE.MeshPhysicalMaterial({map:tex,roughness:.7,side:THREE.DoubleSide});
    };
    const pageMats={1:pageTexture("Chapter One","1",true),
      "-1":pageTexture("The Wing","2",false)};
    [1,-1].forEach(side=>{
      const cover=box(1.55,.09,2.15,P,side*.78,-.72,0,0,0,side*-.10);
      const pageGeo=new THREE.PlaneGeometry(1.45,2.0,18,1);
      const pp=pageGeo.attributes.position;
      for(let i=0;i<pp.count;i++){
        const x=pp.getX(i);
        pp.setZ(i,Math.sin((x/1.45+.5)*Math.PI)*.16);
      }
      pageGeo.computeVertexNormals();
      const page=SM(pageGeo,pageMats[side],side*.74,-.60,0,-Math.PI/2,0,side*.10);
      page.rotation.set(-Math.PI/2,0,0);
      page.rotation.y=side*-.10;
      g.add(page);
      const page2=SM(pageGeo.clone(),W,side*.74,-.66,.02,-Math.PI/2,0,0);
      page2.rotation.y=side*-.10;g.add(page2);
    });
    cyl(.07,.07,2.15,N,0,-.72,0,Math.PI/2,0,0);
    box(.16,.03,1.15,A,.25,-.48,.72,.25,0,.12);
  }else if(/physics|physical science/.test(n)){ /* space physics: planet, orbit, satellite */
    const pc=document.createElement("canvas");pc.width=1024;pc.height=512;
    const px=pc.getContext("2d");
    const bands=["#0b3b6e","#1273b8","#38bdf8","#7dd3fc","#1d6fd1","#0e4d92","#38bdf8","#0b3b6e"];
    bands.forEach((c,i)=>{px.fillStyle=c;px.fillRect(0,i*64,1024,64)});
    px.fillStyle="rgba(255,255,255,.55)";
    for(let i=0;i<46;i++){const y=(i*97)%512;
      px.beginPath();px.ellipse((i*173)%1024,y,70+(i%5)*26,10+(i%3)*5,0,0,7);px.fill()}
    px.fillStyle="rgba(255,208,46,.9)";
    px.beginPath();px.ellipse(700,300,86,40,0,0,7);px.fill();
    px.fillStyle="rgba(255,255,255,.85)";px.fillRect(0,0,1024,26);px.fillRect(0,486,1024,26);
    const planetTex=new THREE.CanvasTexture(pc);
    if(THREE.SRGBColorSpace)planetTex.colorSpace=THREE.SRGBColorSpace;
    const planet=SM(new THREE.SphereGeometry(1.12,56,40),
      new THREE.MeshPhysicalMaterial({map:planetTex,roughness:.38,clearcoat:.65}),0,.05,0);
    planet.rotation.z=.18;g.add(planet);
    const atmo=SM(new THREE.SphereGeometry(1.24,48,32),
      new THREE.MeshPhysicalMaterial({color:0x38bdf8,transparent:true,opacity:.18,
        roughness:.1,clearcoat:1,side:THREE.BackSide}),0,.05,0);
    g.add(atmo);
    /* orbit ring with a satellite on it */
    tor(1.78,.022,C,0,.05,0,Math.PI/2.55,0,.45);
    const sat=new THREE.Group();
    const bus=SM(new THREE.BoxGeometry(.34,.34,.5),
      new THREE.MeshStandardMaterial({color:0xd7e3f5,roughness:.3,metalness:.85}));
    sat.add(bus);
    const panelMat=new THREE.MeshPhysicalMaterial({color:0x1d4ed8,roughness:.25,
      metalness:.4,clearcoat:.8,side:THREE.DoubleSide});
    [-1,1].forEach(side=>{
      const panel=SM(new THREE.BoxGeometry(.95,.03,.42),panelMat,side*.68,0,0);
      sat.add(panel);
      for(let i=0;i<3;i++){
        const cell=SM(new THREE.BoxGeometry(.26,.045,.36),C,side*(.42+i*.3),0,0);
        sat.add(cell);
      }
    });
    const dish=SM(new THREE.ConeGeometry(.22,.18,24,1,true),W,0,-.3,.1,Math.PI,0,0);
    sat.add(dish);
    sat.position.set(1.52,.78,.55);sat.rotation.set(.4,-.6,.3);g.add(sat);
    /* small moon + stars */
    sph(.30,subjMat(0xcbd5e1,.6),-1.62,1.02,-.5);
    sph(.07,subjMat(0x94a3b8,.7),-1.72,1.12,-.24);
    sph(.05,subjMat(0x94a3b8,.7),-1.5,.92,-.26);
    [[-1.9,-.7,.4],[1.9,-1.0,-.3],[-1.2,1.6,-.6],[1.4,1.55,.2],[.4,-1.65,.5],
     [-2.0,.35,-.5],[2.0,.2,.5],[0,1.85,-.4]].forEach(q=>sph(.045,A,q[0],q[1],q[2]));
  }else
if(/physics|physical science/.test(n)){ /* atom */
    sph(.42,P,0,0,0);sph(.2,A,.22,.18,.3);
    tor(1.25,.055,N,0,0,0,Math.PI/2.4,0,.5);
    tor(1.25,.055,P,0,0,0,Math.PI/2.4,0,-.9);
    tor(1.25,.055,C,0,0,0,.35,Math.PI/2.2,0);
    sph(.15,A,1.18,.45,.35);sph(.15,C,-1.05,-.6,.4);sph(.15,P,.2,1.15,-.35);
  }else if(/chemistry/.test(n)){ /* flask */
    const prof=[[.02,-1.15],[.72,-1.12],[.78,-.95],[.34,.28],[.30,.95],[.36,1.05],[.36,1.18],[.02,1.18]]
      .map(q=>new THREE.Vector2(q[0],q[1]));
    g.add(SM(new THREE.LatheGeometry(prof,36),subjMat(0xdbeafe,.12),0,0,0));
    cone(.62,.85,P,0,-.68,0,Math.PI,0,0);
    cyl(.31,.31,.16,A,0,1.12,0);
    sph(.13,C,-.25,-.35,.45);sph(.1,A,.3,-.15,.4);sph(.09,W,.05,.45,.28);
    sph(.12,C,.45,1.35,.1);sph(.09,P,-.35,1.5,-.1);
  }else if(/biology/.test(n)){ /* DNA */
    for(let i=0;i<9;i++){const t=i/8,y=-1.15+t*2.3,a=t*Math.PI*2.6;
      sph(.17,P,Math.cos(a)*.55,y,Math.sin(a)*.55);
      sph(.17,C,-Math.cos(a)*.55,y,-Math.sin(a)*.55);
      if(i%2===0)cyl(.045,.045,1.1,A,0,y,0,0,-a,Math.PI/2);}
  }else if(/marine/.test(n)){ /* fish + bubbles */
    sph(.85,C,-.15,0,0,1.35,.72,.5);
    cone(.55,.85,P,-1.35,0,0,0,0,Math.PI/2).scale.z=.28;
    cone(.34,.6,A,-.25,.62,0,0,0,-.5).scale.z=.25;
    sph(.11,D,.62,.18,.36);sph(.16,W,.95,.75,.1);sph(.11,W,1.2,1.1,-.1);sph(.08,W,.7,1.25,.15);
  }else if(/agriculture|environmental/.test(n)){ /* sprout in soil */
    cyl(.05,.07,1.5,G,0,-.1,0,0,0,.08);
    sph(.55,G,.48,.72,0,1.25,.42,.7).rotation.z=.65;
    sph(.48,subjMat(0x16a34a,.4),-.45,.95,0,1.2,.4,.68).rotation.z=-.7;
    sph(.34,A,.05,1.35,0,1,.45,.7);
    cyl(.85,.62,.55,P,0,-1.0,0);cyl(.9,.9,.16,N,0,-.7,0);
  }else if(/food/.test(n)){ /* apple */
    sph(.88,P,0,-.18,0,1,1.02,1);sph(.5,P,-.42,.42,0);sph(.5,P,.42,.42,0);
    cyl(.05,.07,.55,N,.05,.95,0,0,0,-.25);
    sph(.42,G,.55,1.02,0,1.3,.38,.65).rotation.z=.55;
    sph(.16,W,-.35,.25,.78,1,1.6,.4);
  }else if(/statistics/.test(n)){ /* bar chart */
    box(2.5,.09,.09,N,0,-1.05,.2);box(.09,2.3,.09,N,-1.2,0,.2);
    [[-.75,.8,C],[-.25,1.35,P],[.25,1.05,A],[.78,1.85,G]].forEach(b=>
      box(.38,b[1],.38,b[2],b[0],-1.0+b[1]/2,0));
    cone(.17,.45,P,1.05,1.15,.1,0,0,-.9);
  }else if(/math/.test(n)){ /* torus knot + solids */
    g.add(SM(new THREE.TorusKnotGeometry(.72,.26,110,16),P,0,.05,0,.5,.4,0));
    sph(.24,A,1.25,.85,.2);box(.42,.42,.42,C,-1.3,-.8,.1,.4,.5,.2);
    cone(.3,.62,N,1.3,-.85,0);
  }else if(/computer|ict|information/.test(n)){ /* laptop */
    box(2.1,1.45,.1,N,0,.42,-.32,-.16,0,0);
    box(1.88,1.24,.05,C,0,.43,-.26,-.16,0,0);
    box(.7,.16,.04,A,-.45,.72,-.21,-.16,0,0);box(1.1,.1,.04,W,-.25,.38,-.2,-.16,0,0);
    box(1.3,.1,.04,W,-.15,.12,-.19,-.16,0,0);
    box(2.3,.12,1.5,P,0,-.42,.28,.06,0,0);
    for(let r=0;r<3;r++)for(let cix=0;cix<6;cix++)
      box(.24,.05,.2,W,-.85+cix*.34,-.34,-.02+r*.34,.06,0,0);
  }else if(/accounting/.test(n)){ /* ledger, calculator, coins, chart */
    /* open ledger behind, with debit / credit columns */
    const lc=document.createElement("canvas");lc.width=512;lc.height=640;
    const lx=lc.getContext("2d");
    lx.fillStyle="#fffaf0";lx.fillRect(0,0,512,640);
    lx.fillStyle="#151c36";lx.font="900 34px Archivo,Arial";lx.textAlign="center";
    lx.fillText("LEDGER",256,52);
    lx.font="700 21px 'IBM Plex Mono',monospace";lx.fillStyle="#0891c9";
    lx.fillText("Debit            Credit",256,92);
    lx.strokeStyle="#cbd5e1";lx.lineWidth=2;
    [150,256,362].forEach(x=>{lx.beginPath();lx.moveTo(x,108);lx.lineTo(x,600);lx.stroke()});
    lx.font="500 20px 'IBM Plex Mono',monospace";lx.fillStyle="#475569";
    const rows=[["Sales","1,250",""],["Rent","","400"],["Stock","620",""],
      ["Wages","","300"],["Cash","980",""],["Bank","","150"]];
    rows.forEach((r,i)=>{const y=150+i*68;
      lx.textAlign="left";lx.fillText(r[0],36,y);
      lx.textAlign="right";lx.fillText(r[1],340,y);lx.fillText(r[2],478,y);
      lx.strokeStyle="#e2e8f0";lx.beginPath();lx.moveTo(28,y+22);lx.lineTo(484,y+22);lx.stroke();});
    lx.strokeStyle="#151c36";lx.lineWidth=4;
    lx.beginPath();lx.moveTo(150,572);lx.lineTo(484,572);lx.stroke();
    lx.beginPath();lx.moveTo(150,586);lx.lineTo(484,586);lx.stroke();
    const ledgerTex=new THREE.CanvasTexture(lc);
    if(THREE.SRGBColorSpace)ledgerTex.colorSpace=THREE.SRGBColorSpace;
    const ledger=box(1.85,2.3,.09,subjMat(0x0e7490,.4),-.72,-.05,-.42,0,.30,0);
    const ledgerPage=SM(new THREE.PlaneGeometry(1.68,2.12),
      new THREE.MeshPhysicalMaterial({map:ledgerTex,roughness:.7}),-.66,-.05,-.36,0,.30,0);
    g.add(ledgerPage);
    /* detailed calculator in front: display, solar strip, labelled keys */
    const cc=document.createElement("canvas");cc.width=512;cc.height=768;
    const cx2=cc.getContext("2d");
    cx2.fillStyle="#151c36";cx2.fillRect(0,0,512,768);
    cx2.fillStyle="#d9f5e3";cx2.beginPath();cx2.roundRect(36,34,440,104,16);cx2.fill();
    cx2.fillStyle="#151c36";cx2.font="700 58px 'IBM Plex Mono',monospace";
    cx2.textAlign="right";cx2.fillText("1,250.00",452,104);
    cx2.font="700 24px 'IBM Plex Mono',monospace";cx2.fillStyle="#5b6482";
    cx2.fillText("DR",452,62);
    cx2.fillStyle="#334155";cx2.beginPath();cx2.roundRect(36,156,180,34,8);cx2.fill();
    cx2.strokeStyle="#475569";cx2.lineWidth=3;
    for(let i=1;i<4;i++){cx2.beginPath();cx2.moveTo(36+i*45,156);cx2.lineTo(36+i*45,190);cx2.stroke()}
    cx2.fillStyle="#ffffff";cx2.font="900 30px Archivo,Arial";cx2.textAlign="left";
    cx2.fillText("paperfly",300,184);
    const keys=[["C","%","\u00f7","\u00d7"],["7","8","9","\u2212"],
      ["4","5","6","+"],["1","2","3","="],["0",".","\u00b1","="]];
    keys.forEach((row,r)=>row.forEach((key,cix)=>{
      const x=36+cix*114,y=220+r*104;
      cx2.fillStyle=(cix===3)?"#ffd02e":(r===0?"#e2e8f0":"#f4f6fb");
      cx2.beginPath();cx2.roundRect(x,y,96,86,16);cx2.fill();
      cx2.fillStyle="#151c36";cx2.font="900 40px Archivo,Arial";
      cx2.textAlign="center";cx2.textBaseline="middle";
      cx2.fillText(key,x+48,y+46);
    }));
    const calcTex2=new THREE.CanvasTexture(cc);
    if(THREE.SRGBColorSpace)calcTex2.colorSpace=THREE.SRGBColorSpace;
    calcTex2.anisotropy=8;
    const calcBody=SM(new THREE.BoxGeometry(1.28,1.92,.16),
      [N,N,N,N,new THREE.MeshPhysicalMaterial({map:calcTex2,roughness:.38,clearcoat:.55}),N],
      .62,-.12,.18,0,-.22,0);
    g.add(calcBody);
    /* battery cover + screws on the back */
    box(.8,1.1,.03,subjMat(0x2a3358,.45),.66,-.2,.075,0,-.22,0);
    /* coin stacks + rising bar chart at the base */
    const gold=new THREE.MeshStandardMaterial({color:0xf5c542,roughness:.28,metalness:.9});
    [[-1.25,-1.28,.55,4],[-.88,-1.28,.62,3],[1.35,-1.28,.5,5]].forEach(([x,y,z,count])=>{
      for(let i=0;i<count;i++)
        cyl(.21,.21,.055,gold,x,y+i*.06,z);
      tor(.21,.012,subjMat(0xb45309,.4),x,y+(count-1)*.06+.03,z,Math.PI/2,0,0);
    });
    [[-1.55,.5],[-1.28,.78],[-1.01,1.05]].forEach(([x,h],i)=>
      box(.2,h,.2,i===2?G:C,x,-1.45+h/2,-.55));
    tube([[-1.62,-.88,-.42],[-1.3,-.62,-.42],[-.95,-.34,-.42]],.028,A);
  }else if(/enterprise/.test(n)){ /* lightbulb */
    sph(.78,A,0,.35,0);cyl(.3,.36,.5,N,0,-.62,0);
    cyl(.34,.34,.1,P,0,-.42,0);cyl(.34,.34,.1,P,0,-.72,0);
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;
      cyl(.035,.035,.42,P,Math.cos(a)*1.12,.35+Math.sin(a)*1.12,0,0,0,a+Math.PI/2);}
  }else if(/commerce/.test(n)){ /* shop */
    box(1.9,1.25,1.1,W,0,-.45,0);box(1.2,.85,.06,C,-.2,-.55,.58);
    box(.5,.95,.06,P,.68,-.6,.58);
    for(let i=0;i<5;i++)box(.44,.1,.85,i%2?W:P,-.88+i*.44,.42,.42,.5,0,0);
    box(1.7,.34,.08,A,0,.92,.3);
  }else if(/economics|business/.test(n)){ /* rising chart + coin */
    box(2.5,.09,.09,N,0,-1.05,.25);
    [[-.85,.65,C],[-.3,1.0,P],[.28,1.45,A],[.85,2.0,G]].forEach(b=>
      box(.4,b[1],.4,b[2],b[0],-1.0+b[1]/2,0));
    cyl(.42,.42,.12,A,.95,1.15,.35,Math.PI/2.4,.4,0);
    tor(.3,.05,N,.95,1.16,.42,.45,.4,0);
  }else if(/geography|global|pakistan/.test(n)){ /* globe */
    sph(.95,C,0,.18,0);
    sph(.4,G,-.35,.55,.78,1.25,.75,.35);sph(.34,G,.5,-.05,.8,1,.8,.35);
    sph(.28,A,.05,-.62,.76,1.3,.6,.35);
    tor(1.08,.045,P,0,.18,0,0,.5,.42);
    cyl(.05,.05,.7,N,.42,-1.05,0,0,0,.42);cyl(.55,.68,.14,N,.6,-1.38,0);
  }else if(/travel/.test(n)){ /* little plane */
    sph(.55,W,0,0,0,2.6,.72,.72);cone(.4,.9,P,1.75,0,0,0,0,-Math.PI/2);
    box(1.15,.09,2.3,P,-.1,-.12,0,0,.28,0);
    box(.75,.75,.09,A,-1.45,.42,0,0,0,.5);
    cyl(.2,.2,.62,N,.25,-.52,.72,Math.PI/2,0,0);cyl(.2,.2,.62,N,.25,-.52,-.72,Math.PI/2,0,0);
    for(let i=0;i<4;i++)sph(.09,N,.75-i*.42,.18,.4);
  }else if(/history|latin|sanskrit/.test(n)){ /* columns */
    box(2.3,.24,1.1,N,0,-1.12,0);box(2.3,.22,1.1,P,0,1.02,0);
    cone(1.15,.62,A,0,1.42,0,0,Math.PI/4,0).scale.set(1.45,1,.68);
    [-.82,0,.82].forEach(x=>{cyl(.21,.24,1.95,W,x,-.05,0);
      box(.56,.16,.56,A,x,.92,0);box(.56,.16,.56,A,x,-1.0,0);});
  }else if(/religious|islamiyat/.test(n)){ /* dome */
    box(1.9,1.0,1.15,W,0,-.72,0);
    sph(.88,P,0,-.05,0,1.05,.95,1.05);
    cone(.16,.72,A,0,1.05,0);sph(.13,A,0,1.48,0);
    box(.5,.78,.06,N,0,-.82,.6);
    [-.68,.68].forEach(x=>{box(.3,.5,.06,C,x,-.62,.6);cyl(.09,.11,1.5,W,x*1.55,-.45,0);
      cone(.17,.42,P,x*1.55,.5,0);});
  }else if(/art/.test(n)){ /* palette + brush */
    sph(1.0,subjMat(0xf3d9b0,.5),-.15,0,0,1.15,.95,.22);
    [[-.75,.45,P],[-.2,.68,A],[.42,.5,C],[.62,-.05,G],[.15,-.55,subjMat(0x7c3aed,.35)]]
      .forEach(b=>sph(.21,b[2],b[0],b[1],.2,1,1,.55));
    cyl(.055,.055,1.9,N,.95,.15,.35,0,0,-.72);
    cone(.13,.5,P,1.58,-.52,.35,0,0,2.42);
  }else if(/music/.test(n)){ /* notes */
    sph(.42,P,-.62,-.85,.1,1.25,.82,.6).rotation.z=-.35;
    cyl(.06,.06,1.85,N,-.18,.05,.1);
    box(.72,.34,.1,A,.12,.92,.1,0,0,-.42);
    sph(.34,C,.72,-.45,-.15,1.25,.82,.6).rotation.z=-.35;
    cyl(.05,.05,1.45,N,1.05,.28,-.15);
    tor(.62,.05,A,-.1,-.2,-.45,.4,.3,0);
  }else if(/drama/.test(n)){ /* masks */
    sph(.72,A,-.48,.12,.12,1,1.22,.42);sph(.72,P,.55,-.08,-.08,1,1.22,.42);
    sph(.11,D,-.72,.38,.42);sph(.11,D,-.24,.38,.42);
    tor(.3,.05,N,-.48,-.28,.42,0,0,Math.PI);
    sph(.11,W,.32,.18,.28);sph(.11,W,.78,.18,.28);
    tor(.3,.05,W,.55,-.52,.28,0,0,0);
  }else if(/physical education/.test(n)){ /* dumbbell + ball */
    cyl(.09,.09,2.2,N,0,.25,0,0,0,Math.PI/2);
    [-1.02,-.78,.78,1.02].forEach((x,i)=>cyl(i%2?.52:.66,i%2?.52:.66,.22,i%2?A:P,x,.25,0,0,0,Math.PI/2));
    sph(.48,W,.72,-.85,.35);tor(.48,.045,P,.72,-.85,.35,.5,.6,0);
  }else if(/design|technology/.test(n)){ /* gear */
    tor(.78,.3,P,0,0,0);
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;
      box(.34,.42,.42,N,Math.cos(a)*1.08,Math.sin(a)*1.08,0,0,0,a);}
    cyl(.34,.34,.5,A,0,0,0,Math.PI/2,0,0);
    cyl(.13,.13,.62,D,0,0,0,Math.PI/2,0,0);
  }else if(/psychology/.test(n)){ /* head + knot brain */
    sph(.92,subjMat(0xf3d9b0,.45),0,0,0,.92,1.08,.95);
    g.add(SM(new THREE.TorusKnotGeometry(.4,.15,80,12),P,0,.42,.55,.4,.3,0));
    sph(.1,D,-.3,-.12,.82);sph(.1,D,.3,-.12,.82);
    tor(.26,.045,N,0,-.48,.8,0,0,Math.PI);
  }else if(/sociology/.test(n)){ /* people */
    [[-.85,C,.92],[0,P,1.12],[.85,A,.92]].forEach(q=>{
      sph(.34,subjMat(0xf3d9b0,.45),q[0],.62*q[2],0);
      cyl(.3,.42,1.05*q[2],q[1],q[0],-.28*q[2],0);});
  }else if(/language|afrikaans|arabic|bahasa|chinese|french|german|hindi|isizulu|italian|japanese|malay|portuguese|setswana|spanish|swahili|thai|turkish|urdu|vietnamese|english/.test(n)){
    /* speech bubble */
    sph(.95,P,0,.22,0,1.3,.92,.55);
    cone(.34,.75,P,-.72,-.72,0,0,0,2.55).scale.z=.5;
    [-.55,0,.55].forEach(x=>sph(.16,W,x,.22,.48));
    sph(.3,A,1.05,1.0,-.2);sph(.2,C,-1.15,1.05,-.15);
  }else if(/combined science|co-ordinated|science/.test(n)){ /* atom + flask */
    sph(.5,P,-.55,.35,0);
    tor(.95,.04,C,-.55,.35,0,.6,.2,.4);tor(.95,.04,A,-.55,.35,0,1.2,-.4,-.6);
    sph(.12,A,.32,.95,.2);sph(.12,W,-1.35,-.15,.25);
    const prof=[[.02,-1.2],[.62,-1.18],[.68,-1.02],[.3,.1],[.27,.72],[.02,.72]]
      .map(q=>new THREE.Vector2(q[0],q[1]));
    g.add(SM(new THREE.LatheGeometry(prof,36),glass,.95,-.25,0));
    cone(.45,.6,C,.95,-.92,0,Math.PI,0,0);
    sph(.1,W,.8,-.55,.35);sph(.08,C,1.1,-.3,.3);
  }else if(/law/.test(n)){ /* scales of justice */
    cyl(.55,.7,.14,N,0,-1.5,0);cyl(.06,.06,2.7,metalS,0,-.15,0);
    sph(.14,A,0,1.32,0);box(2.5,.09,.09,N,0,1.15,0);
    [-1.15,1.15].forEach(x=>{
      cyl(.02,.02,.75,metalS,x-.28,.78,0,0,0,-.35);
      cyl(.02,.02,.75,metalS,x+.28,.78,0,0,0,.35);
      const pan=cone(.42,.22,A,x,.32,0,Math.PI,0,0);pan.scale.z=.8;
    });
  }else if(/media|digital/.test(n)){ /* camera */
    box(2.1,1.3,.75,N,0,-.1,0);
    box(2.1,.28,.78,P,0,.62,0);
    cyl(.52,.58,.55,D,0,-.05,.55,Math.PI/2,0,0);
    cyl(.38,.38,.06,subjMat(0x38bdf8,.12),0,-.05,.85,Math.PI/2,0,0);
    sph(.12,W,-.75,.35,.42);box(.4,.18,.1,A,.72,.42,.4);
    cyl(.13,.13,.16,metalS,.78,.85,0);
  }else{ /* book (literature + everything else) */
    box(1.12,1.55,.14,P,-.56,0,0,0,.32,.03);box(1.12,1.55,.14,P,.56,0,0,0,-.32,-.03);
    box(1.0,1.42,.1,W,-.5,.02,.1,0,.32,.03);box(1.0,1.42,.1,W,.5,.02,.1,0,-.32,-.03);
    [-.28,.02,.32].forEach(y=>{box(.68,.06,.03,N,-.52,y,.18,0,.32,0);
      box(.68,.06,.03,N,.52,y,.18,0,-.32,0);});
    box(.16,.72,.04,A,.18,-.95,.22,0,0,.12);
    sph(.2,A,1.05,1.0,.1);
  }
  g.rotation.y=-.45;
  return g;
}
/* ---- hero: a random study model above the Past Papers card ----
   A different one each load from the pool below (atom, rocket, DNA,
   ringed planet, globe, book, flask, telescope, microscope, ...).
   It auto-rotates, swaps itself every few seconds, and a tap swaps
   it straight away. The paperfly wing stays in the logo + footer. */
function buildHeroExtra(kind){
  const g=new THREE.Group();
  const W=subjMat(0xf6f8fc,.28),C=subjMat(0x22d3ee,.25),B=subjMat(0x2563eb,.3),
        A=subjMat(YELLOW,.3),N=subjMat(NAVY,.45),D=subjMat(0x141a2c,.5);
  const metal=new THREE.MeshStandardMaterial({color:0xaab8d4,roughness:.25,metalness:.9});
  const glass=new THREE.MeshPhysicalMaterial({color:0xbfe3ff,roughness:.08,metalness:.1,
    transparent:true,opacity:.4,clearcoat:1,side:THREE.DoubleSide});
  const sph=(r,mat,x,y,z,sx,sy,sz)=>{const m=SM(new THREE.SphereGeometry(r,28,20),mat,x,y,z);
    if(sx)m.scale.set(sx,sy,sz);g.add(m);return m};
  const box=(w,h,d,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.BoxGeometry(w,h,d),mat,x,y,z,rx,ry,rz);g.add(m);return m};
  const cyl=(r1,r2,h,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.CylinderGeometry(r1,r2,h,26),mat,x,y,z,rx,ry,rz);g.add(m);return m};
  const cone=(r,h,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.ConeGeometry(r,h,26),mat,x,y,z,rx,ry,rz);g.add(m);return m};
  const tor=(r,t,mat,x,y,z,rx,ry,rz)=>{const m=SM(new THREE.TorusGeometry(r,t,14,48),mat,x,y,z,rx,ry,rz);g.add(m);return m};
  const stars=(n,r)=>{for(let i=0;i<n;i++){const a=i*2.39996,y=((i*53)%100)/100*2-1;
    const rr=r+((i*37)%40)/100;
    sph(.035+(i%3)*.014,i%3?A:W,Math.cos(a)*rr,y*1.55,Math.sin(a)*rr*.72)}};
  if(kind==="rocket"){
    const ship=new THREE.Group();ship.rotation.z=-.30;g.add(ship);
    const add=m=>{ship.add(m);return m};
    add(SM(new THREE.CylinderGeometry(.56,.60,1.95,36),W,0,.05,0));
    add(SM(new THREE.SphereGeometry(.56,36,20),W,0,1.02,0)).scale.y=.55;
    add(SM(new THREE.ConeGeometry(.50,.95,36),C,0,1.62,0));
    add(SM(new THREE.SphereGeometry(.11,18,14),A,0,2.12,0));
    [.78,-.62].forEach((y,i)=>add(SM(new THREE.TorusGeometry(.585,.05,12,44),
      i?A:C,0,y,0,Math.PI/2,0,0)));
    [.42,-.02,-.42].forEach((y,i)=>{
      add(SM(new THREE.TorusGeometry(.165,.045,12,32),N,0,y,.55));
      const win=add(SM(new THREE.CircleGeometry(.15,28),
        new THREE.MeshPhysicalMaterial({color:0x38bdf8,roughness:.1,clearcoat:1,
          emissive:0x0e7490,emissiveIntensity:.7}),0,y,.56));
    });
    for(let i=0;i<3;i++){
      const fin=new THREE.Group();fin.rotation.y=i/3*Math.PI*2+.5;ship.add(fin);
      const s=new THREE.Shape();
      s.moveTo(.42,-.35);s.quadraticCurveTo(1.02,-.85,1.06,-1.42);
      s.lineTo(.48,-1.42);s.quadraticCurveTo(.44,-.9,.42,-.35);
      const fm=extrude(s,.09,i===1?A:C,.02);fm.position.z=-.045;fin.add(fm);
    }
    [-1,1].forEach(side=>{
      add(SM(new THREE.CylinderGeometry(.21,.23,1.15,24),W,side*.80,-.55,0));
      add(SM(new THREE.ConeGeometry(.21,.42,24),side<0?A:C,side*.80,.24,0));
      add(SM(new THREE.CylinderGeometry(.10,.19,.30,20),metal,side*.80,-1.26,0));
      add(SM(new THREE.TorusGeometry(.215,.032,10,28),N,side*.80,-.18,0,Math.PI/2,0,0));
    });
    add(SM(new THREE.CylinderGeometry(.20,.38,.42,26),metal,0,-1.12,0));
    const flameMat=new THREE.MeshPhysicalMaterial({color:0xf97316,roughness:.3,
      transparent:true,opacity:.88,emissive:0xea580c,emissiveIntensity:1.15});
    const flameInMat=new THREE.MeshPhysicalMaterial({color:0xfde047,roughness:.3,
      transparent:true,opacity:.95,emissive:0xfacc15,emissiveIntensity:1.3});
    const flames=[];
    [[0,-1.78,.30,1.05,flameMat],[0,-1.68,.17,.78,flameInMat],
     [-.80,-1.62,.13,.5,flameMat],[.80,-1.62,.13,.5,flameMat]].forEach(q=>{
      const f=add(SM(new THREE.ConeGeometry(q[2],q[3],24),q[4],q[0],q[1],0,Math.PI,0,0));
      f.userData.baseY=q[1];f.userData.baseH=q[3];flames.push(f)});
    tor(1.92,.02,C,0,-.1,-.25,Math.PI/2.5,0,.45);
    stars(15,1.75);
    g.userData.animate=t=>{
      flames.forEach((f,i)=>{
        const k=1+Math.sin(t*17+i*2.1)*.14+Math.sin(t*29+i)*.07;
        f.scale.set(2-k*.92,k,2-k*.92);
        f.position.y=f.userData.baseY-(k-1)*f.userData.baseH*.5;
      });
      ship.position.y=Math.sin(t*1.6)*.05;
    };
    return g;
  }
  if(kind==="telescope"){
    cyl(.62,.78,.14,N,0,-1.55,0);
    [[-.62,.42],[.62,.42],[0,-.72]].forEach(q=>{
      const leg=cyl(.045,.045,1.75,metal,q[0]*.62,-.78,q[1]*.62,0,0,0);
      leg.rotation.set(q[1]*.62,0,-q[0]*.62);
      sph(.09,N,q[0],-1.52,q[1]);
    });
    sph(.24,N,0,-.08,0);
    box(.5,.3,.5,B,0,-.22,0,0,.4,0);
    const tubeG=new THREE.Group();tubeG.position.set(-.12,.42,0);
    tubeG.rotation.z=-.72;g.add(tubeG);
    const add=m=>{tubeG.add(m);return m};
    add(SM(new THREE.CylinderGeometry(.30,.34,2.35,34),W,0,0,0));
    add(SM(new THREE.CylinderGeometry(.345,.345,.5,34),C,0,.92,0));
    add(SM(new THREE.TorusGeometry(.33,.05,12,40),A,0,1.18,0,Math.PI/2,0,0));
    add(SM(new THREE.CircleGeometry(.29,34),
      new THREE.MeshPhysicalMaterial({color:0x7dd3fc,roughness:.05,clearcoat:1,
        emissive:0x0369a1,emissiveIntensity:.85,side:THREE.DoubleSide}),0,1.19,0,-Math.PI/2,0,0));
    [-.55,.35].forEach(y=>add(SM(new THREE.TorusGeometry(.335,.04,12,40),N,0,y,0,Math.PI/2,0,0)));
    add(SM(new THREE.CylinderGeometry(.09,.13,.55,20),N,0,-1.38,0));
    add(SM(new THREE.CylinderGeometry(.15,.15,.18,20),A,0,-1.7,0));
    add(SM(new THREE.CylinderGeometry(.075,.085,.95,18),B,.42,.55,0));
    add(SM(new THREE.CylinderGeometry(.1,.1,.16,18),N,.42,1.06,0));
    box(.3,.08,.08,metal,.2,.1,0).rotation.z=0;
    const planet=sph(.30,A,-1.55,1.5,-.45);
    tor(.52,.035,C,-1.55,1.5,-.45,Math.PI/2.4,0,.4);
    sph(.16,W,1.62,1.28,-.5);
    stars(13,1.8);
    g.userData.animate=t=>{planet.position.y=1.5+Math.sin(t*1.3)*.07};
    return g;
  }
  if(kind==="microscope"){
    box(1.75,.2,1.18,N,.05,-1.5,0);
    box(1.5,.12,.95,B,.05,-1.36,0);
    [[-.65,.42],[.75,.42],[-.65,-.42],[.75,-.42]].forEach(q=>sph(.09,D,q[0],-1.62,q[1]));
    const pillar=box(.30,2.0,.34,C,-.68,-.42,0,0,0,.10);
    box(.24,1.5,.26,N,-.52,-.25,-.0,0,0,.10);
    box(1.6,.12,1.12,D,.12,-.58,0);
    box(1.42,.05,.94,metal,.12,-.50,0);
    box(.9,.045,.42,glass,.22,-.455,0,0,.18,0);
    sph(.13,A,.22,-.42,0,1,.32,1);
    cyl(.30,.36,.2,N,.12,-.82,0);
    const lampMat=new THREE.MeshPhysicalMaterial({color:0xfde68a,roughness:.2,
      emissive:0xf59e0b,emissiveIntensity:1.1});
    cyl(.2,.2,.06,lampMat,.12,-.70,0);
    cyl(.36,.36,.22,N,.14,-.08,0);
    tor(.36,.045,A,.14,-.08,0,Math.PI/2,0,0);
    [[.14,-.34,0,0],[-.08,-.30,.16,.5],[.36,-.30,-.16,-.5]].forEach(q=>{
      cone(.085,.34,metal,q[0],q[1],q[2],Math.PI,0,q[3]);
      cyl(.055,.07,.14,C,q[0],q[1]-.2,q[2],0,0,q[3]);
    });
    const tubeG=new THREE.Group();tubeG.position.set(-.18,.72,0);
    tubeG.rotation.z=.52;g.add(tubeG);
    const add=m=>{tubeG.add(m);return m};
    add(SM(new THREE.CylinderGeometry(.20,.23,1.55,30),W,0,0,0));
    add(SM(new THREE.TorusGeometry(.215,.04,12,36),C,0,.45,0,Math.PI/2,0,0));
    add(SM(new THREE.TorusGeometry(.23,.04,12,36),A,0,-.55,0,Math.PI/2,0,0));
    add(SM(new THREE.CylinderGeometry(.24,.20,.34,26),N,0,.94,0));
    add(SM(new THREE.CircleGeometry(.16,26),
      new THREE.MeshPhysicalMaterial({color:0x7dd3fc,roughness:.05,clearcoat:1,
        emissive:0x0369a1,emissiveIntensity:.8,side:THREE.DoubleSide}),0,1.12,0,-Math.PI/2,0,0));
    [-1,1].forEach(side=>{
      cyl(.21,.21,.12,A,-.66,-.95,side*.30,Math.PI/2,0,0);
      cyl(.07,.07,.3,metal,-.66,-.95,side*.16,Math.PI/2,0,0);
    });
    sph(.12,C,1.15,.55,-.4);sph(.09,A,1.32,-.05,.3);sph(.08,W,-1.25,1.15,-.3);
    g.userData.animate=t=>{lampMat.emissiveIntensity=1.0+Math.sin(t*2.4)*.35};
    return g;
  }
  /* ringed planet */
  const pc=document.createElement("canvas");pc.width=1024;pc.height=512;
  const px=pc.getContext("2d");
  ["#0b3b6e","#1273b8","#7dd3fc","#e0f2fe","#38bdf8","#1d6fd1","#a5f3fc","#0e4d92"]
    .forEach((c,i)=>{px.fillStyle=c;px.fillRect(0,i*64,1024,64)});
  px.fillStyle="rgba(255,255,255,.5)";
  for(let i=0;i<42;i++){px.beginPath();
    px.ellipse((i*197)%1024,(i*89)%512,64+(i%5)*24,9+(i%3)*5,0,0,7);px.fill()}
  px.fillStyle="rgba(255,208,46,.92)";
  px.beginPath();px.ellipse(690,306,92,42,0,0,7);px.fill();
  const planetTex=new THREE.CanvasTexture(pc);
  if(THREE.SRGBColorSpace)planetTex.colorSpace=THREE.SRGBColorSpace;
  const planet=sph(1.02,new THREE.MeshPhysicalMaterial({map:planetTex,roughness:.38,clearcoat:.65}),0,.08,0);
  planet.rotation.z=.16;
  sph(1.13,new THREE.MeshPhysicalMaterial({color:0x38bdf8,transparent:true,opacity:.16,
    roughness:.1,clearcoat:1,side:THREE.BackSide}),0,.08,0);
  const rc=document.createElement("canvas");rc.width=rc.height=512;
  const rx2=rc.getContext("2d");
  const grad=rx2.createRadialGradient(256,256,120,256,256,256);
  grad.addColorStop(0,"rgba(255,208,46,0)");
  grad.addColorStop(.18,"rgba(255,208,46,.95)");
  grad.addColorStop(.42,"rgba(255,255,255,.9)");
  grad.addColorStop(.62,"rgba(34,211,238,.75)");
  grad.addColorStop(.82,"rgba(255,255,255,.55)");
  grad.addColorStop(1,"rgba(34,211,238,0)");
  rx2.fillStyle=grad;rx2.fillRect(0,0,512,512);
  const ringTex=new THREE.CanvasTexture(rc);
  if(THREE.SRGBColorSpace)ringTex.colorSpace=THREE.SRGBColorSpace;
  const ring=SM(new THREE.RingGeometry(1.28,2.02,72),
    new THREE.MeshPhysicalMaterial({map:ringTex,transparent:true,roughness:.4,
      clearcoat:.6,side:THREE.DoubleSide}),0,.08,0,Math.PI/2.35,0,.28);
  g.add(ring);
  const moons=new THREE.Group();moons.position.y=.08;g.add(moons);
  const moon1=SM(new THREE.SphereGeometry(.20,24,18),W,1.85,.55,.35);moons.add(moon1);
  const moon2=SM(new THREE.SphereGeometry(.13,20,14),A,-1.7,-.45,-.3);moons.add(moon2);
  stars(15,1.85);
  g.userData.animate=t=>{moons.rotation.y=t*.35;planet.rotation.y=t*.12};
  return g;
}

const HERO_STUDY=[
  ["Atom",()=>buildSubjectModel("Chemistry","hero-atom"),1.08],
  ["Rocket",()=>buildHeroExtra("rocket"),1.02],
  ["DNA",()=>buildSubjectModel("Biology","hero-dna"),1.30],
  ["Ringed planet",()=>buildHeroExtra("planet"),1.30],
  ["Planet & satellite",()=>buildSubjectModel("Physics","hero-space"),1.30],
  ["Globe",()=>buildSubjectModel("Geography","hero-globe"),1.30],
  ["Open book",()=>{const m=buildSubjectModel("English Literature","hero-book");m.rotation.x=.58;return m},1.35],
  ["Flask",()=>buildSubjectModel("Flask","hero-flask"),1.30],
  ["Molecule",()=>buildSubjectModel("Molecule","hero-molecule"),1.28],
  ["Telescope",()=>buildHeroExtra("telescope"),1.30],
  ["Microscope",()=>buildHeroExtra("microscope"),1.35],
  ["Ledger & calculator",()=>buildSubjectModel("Accounting","hero-calc"),1.18],
  ["Geometric solid",()=>buildSubjectModel("Solid","hero-solid"),1.32],
  ["Cell",()=>buildSubjectModel("Cell","hero-cell"),1.32],
  ["Heart",()=>buildSubjectModel("Heart","hero-heart"),1.30],
  ["Circuit",()=>buildSubjectModel("Circuit","hero-circuit"),1.28],
  ["Pendulum",()=>buildSubjectModel("Pendulum","hero-pendulum"),1.28],
  ["Laptop",()=>buildSubjectModel("Computer Science","hero-laptop"),1.30],
  ["Element tile",()=>buildSubjectModel("Element","hero-element"),1.32],
  ["Protractor",()=>buildSubjectModel("Protractor","hero-protractor"),1.30]
];
function buildHeroStudy(){
  const outer=new THREE.Group();
  let idx=Math.floor(Math.random()*HERO_STUDY.length);
  let inner=null,innerAnimate=null,baseScale=1.3,pop=1;
  const set=i=>{
    while(outer.children.length){
      const old=outer.children[0];outer.remove(old);
      old.traverse(o=>{if(o.geometry)o.geometry.dispose()});
    }
    const [name,build,scale]=HERO_STUDY[i];
    inner=build();baseScale=scale||1.3;pop=0;
    innerAnimate=inner.userData.animate||null;
    inner.scale.setScalar(baseScale*.8);
    inner.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
    outer.add(inner);
    const tag=document.getElementById("heroModelTag");
    if(tag)tag.textContent=name;
    const canvas=document.getElementById("wingCanvas");
    if(canvas)canvas.setAttribute("aria-label",
      "Interactive 3D "+name.toLowerCase()+". It rotates on its own. Tap it for another random study model.");
  };
  outer.userData.swap=()=>{
    let n=idx;
    while(n===idx)n=Math.floor(Math.random()*HERO_STUDY.length);
    idx=n;set(idx);
  };
  outer.userData.animate=(t,dt)=>{
    if(pop<1){
      pop=Math.min(1,pop+dt*2.4);
      const e=1-Math.pow(1-pop,3);
      const back=e+Math.sin(pop*Math.PI)*.06;
      if(inner)inner.scale.setScalar(baseScale*(.8+.2*back));
    }
    if(innerAnimate)innerAnimate(t,dt);
  };
  const tag=document.getElementById("heroModelTag");
  if(tag&&!tag.dataset.bound){
    tag.dataset.bound="1";
    tag.addEventListener("click",()=>{outer.userData.swap();wake()});
  }
  set(idx);pop=1;
  if(inner)inner.scale.setScalar(baseScale);
  return outer;
}

/* =====================================================================
   Rendering: smooth + high quality, no lag.
   - Hero study model: its own renderer, 60fps, capped pixel ratio, AA, shadows.
   - Every other model (hangar, footer wing, subject cards) shares ONE
     WebGL renderer and is snapshotted into its 2D canvas round-robin,
     a few per frame — never 8 contexts fighting, never all at once.
   - Offscreen / hidden tab / desk mode: nothing renders. The loop
     stops completely when nothing is visible (like the glass demo).
   ===================================================================== */
const DPR=Math.min(window.devicePixelRatio||1,2);
let sharedRenderer=null,sharedEnv=null;
function getShared(){
  if(sharedRenderer)return sharedRenderer;
  sharedRenderer=new THREE.WebGLRenderer({antialias:true,alpha:true,
    preserveDrawingBuffer:true,powerPreference:"high-performance"});
  sharedRenderer.setPixelRatio(1);
  sharedRenderer.shadowMap.enabled=true;
  sharedRenderer.shadowMap.type=THREE.PCFSoftShadowMap;
  sharedRenderer.toneMapping=THREE.ACESFilmicToneMapping;
  sharedRenderer.toneMappingExposure=1.06;
  if(THREE.SRGBColorSpace)sharedRenderer.outputColorSpace=THREE.SRGBColorSpace;
  try{
    if(THREE.RoomEnvironment){
      const pmrem=new THREE.PMREMGenerator(sharedRenderer);
      sharedEnv=pmrem.fromScene(new THREE.RoomEnvironment(),.04).texture;
    }
  }catch(e){/* lights alone are fine */}
  return sharedRenderer;
}
function lightScene(scene,shadowSize){
  if(sharedEnv)scene.environment=sharedEnv;
  scene.add(new THREE.HemisphereLight(0xffffff,0x9fb0d8,.55));
  const key=new THREE.DirectionalLight(0xffffff,2.9);
  key.position.set(6,10,7);key.castShadow=true;
  key.shadow.mapSize.set(shadowSize,shadowSize);
  key.shadow.camera.left=-9;key.shadow.camera.right=9;
  key.shadow.camera.top=9;key.shadow.camera.bottom=-9;
  key.shadow.camera.far=40;key.shadow.radius=4;key.shadow.bias=-0.0004;
  scene.add(key);
  const rim=new THREE.DirectionalLight(CYAN,1.15);rim.position.set(-9,3,-7);scene.add(rim);
  const fill=new THREE.DirectionalLight(YELLOW,.55);fill.position.set(8,-3,8);scene.add(fill);
  return key;
}
/* one scheduler for everything */
const sharedJobs=[];           /* stages + subject canvases, round-robin */
let rafId=0,loopRunning=false,lastTick=0,rrIndex=0;
function wake(){
  if(loopRunning||document.hidden)return;
  loopRunning=true;lastTick=performance.now();
  rafId=requestAnimationFrame(tick);
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)wake()});
function tick(now){
  rafId=0;
  if(document.hidden){loopRunning=false;return}
  const dt=Math.min(.05,Math.max(.001,(now-lastTick)/1000));lastTick=now;
  let active=false;
  if(wingStage&&wingStage.visible&&!document.body.classList.contains("desk-mode")){
    wingStage.frame(dt,now);active=true;
  }
  /* shared budget: at most 3 model renders per frame */
  let budget=3,checked=0;
  const n=sharedJobs.length;
  while(budget>0&&checked<n){
    const job=sharedJobs[rrIndex%n];rrIndex=(rrIndex+1)%Math.max(n,1);checked++;
    if(job.due(now)){job.render(dt,now);budget--;active=true}
    else if(job.visible)active=true;
  }
  if(subjQueue.length){renderQueuedSubject();active=true}
  const dragging=(wingStage&&wingStage.dragging())||
    sharedJobs.some(j=>j.dragging&&j.dragging());
  if(active&&(!reduced||dragging||subjQueue.length))rafId=requestAnimationFrame(tick);
  else loopRunning=false;
}

/* ---- subject card models (one concept each, shared renderer) ---- */
let subjScene=null,subjCamera=null,subjHolder=null;
const subjModels=new WeakMap(),subjQueue=[];
function initSubject3D(){
  if(subjScene)return true;
  try{
    getShared();
    subjScene=new THREE.Scene();
    lightScene(subjScene,512);
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(14,14),
      new THREE.ShadowMaterial({opacity:.30}));
    ground.rotation.x=-Math.PI/2;ground.position.y=-1.64;ground.receiveShadow=true;
    subjScene.add(ground);
    subjHolder=new THREE.Group();subjScene.add(subjHolder);
    subjCamera=new THREE.PerspectiveCamera(36,480/300,.1,60);
    subjCamera.position.set(2.55,1.55,5.35);subjCamera.lookAt(0,-.05,0);
    return true;
  }catch(e){return false}
}
function renderSubjectCanvas(canvas){
  if(!initSubject3D())return;
  let model=subjModels.get(canvas);
  if(!model){model=buildSubjectModel(canvas.dataset.model||"",canvas.dataset.seed||"");
    model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
    subjModels.set(canvas,model)}
  model.rotation.y=-.45+(+canvas.dataset.rot||0);
  model.rotation.x=.06;
  while(subjHolder.children.length)subjHolder.remove(subjHolder.children[0]);
  subjHolder.add(model);
  const r=getShared();
  if(r.domElement.width!==440||r.domElement.height!==275)r.setSize(440,275,false);
  r.render(subjScene,subjCamera);
  const ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(r.domElement,0,0,canvas.width,canvas.height);
  canvas.dataset.rendered="1";
}
function renderQueuedSubject(){
  const c=subjQueue.shift();
  if(c&&c.isConnected&&!c.dataset.rendered)renderSubjectCanvas(c);
}
function queueSubject(canvas){
  if(canvas.dataset.rendered||subjQueue.includes(canvas))return;
  subjQueue.push(canvas);wake();
}
const subjObserver=("IntersectionObserver" in window)?new IntersectionObserver(es=>{
  es.forEach(en=>{if(en.isIntersecting){queueSubject(en.target);subjObserver.unobserve(en.target)}});
},{rootMargin:"420px"}):null;
function bindSubjectDrag(canvas){
  if(canvas.dataset.bound)return;canvas.dataset.bound="1";
  let drag=null,queued=false;
  canvas.addEventListener("pointerdown",e=>{
    drag={x:e.clientX,moved:0,rot:+canvas.dataset.rot||0};
    try{canvas.setPointerCapture(e.pointerId)}catch(err){}
  });
  canvas.addEventListener("pointermove",e=>{
    if(!drag)return;
    const dx=e.clientX-drag.x;drag.moved=Math.max(drag.moved,Math.abs(dx));
    if(drag.moved>4){
      canvas.dataset.rot=drag.rot+dx*.022;
      const card=canvas.closest("[data-subject-card]");
      if(card)card.dataset.dragged=Date.now();
      if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;renderSubjectCanvas(canvas)})}
    }
  });
  const end=()=>{drag=null};
  canvas.addEventListener("pointerup",end);
  canvas.addEventListener("pointercancel",end);
}
/* subject models auto-rotate through the shared scheduler */
const subjJobs=new Map();
const subjVisObserver=("IntersectionObserver" in window)?new IntersectionObserver(es=>{
  es.forEach(en=>{
    let job=subjJobs.get(en.target);
    if(!job){
      job={canvas:en.target,visible:false,last:0,
        due(now){
          if(!this.visible||reduced)return false;
          const count=Math.max(1,subjJobsVisible());
          const interval=Math.min(120,Math.max(42,count*9));
          return now-this.last>=interval;
        },
        render(dt,now){
          const step=Math.min(.12,(now-this.last)/1000);this.last=now;
          this.canvas.dataset.rot=(+this.canvas.dataset.rot||0)+step*.42;
          renderSubjectCanvas(this.canvas);
        }};
      subjJobs.set(en.target,job);sharedJobs.push(job);
    }
    job.visible=en.isIntersecting;
    if(en.isIntersecting)wake();
  });
},{rootMargin:"0px"}):null;
function subjJobsVisible(){let c=0;subjJobs.forEach(j=>{if(j.visible)c++});return c}
window.paperflySubject3D={observeAll(){
  document.querySelectorAll("canvas.subj-3d").forEach(c=>{
    bindSubjectDrag(c);
    if(subjObserver)subjObserver.observe(c);else queueSubject(c);
    if(subjVisObserver)subjVisObserver.observe(c);
  });
}};

/* ---- stages: hangar / footer wing / hero study model ---- */
let wingStage=null;
function makeStage(canvas,build,opts){
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(37,1,.1,120);
  const direct=!!opts.direct;
  let renderer=null;
  if(direct){
    renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,
      powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(DPR,1.75));
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
    if(THREE.SRGBColorSpace)renderer.outputColorSpace=THREE.SRGBColorSpace;
    getShared(); /* builds the shared env texture once */
  }
  lightScene(scene,opts.shadowSize||512);
  const model=build();
  if(opts.scale)model.scale.setScalar(opts.scale);
  scene.add(model);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(34,34),
    new THREE.ShadowMaterial({opacity:.24}));
  ground.rotation.x=-Math.PI/2;ground.position.y=opts.groundY;
  ground.receiveShadow=true;scene.add(ground);
  const state={rx:opts.rx,ry:opts.ry,trx:opts.rx,try_:opts.ry,
    dist:opts.dist,tdist:opts.dist,dragging:false,vy:0,pointers:new Map(),pinch:0,
    downAt:0,downX:0,downY:0,swapAt:0};
  const job={visible:false,last:0,renderedOnce:false,
    dragging(){return state.dragging},
    due(now){
      if(!this.visible)return false;
      if(reduced)return !this.renderedOnce||state.dragging;
      return state.dragging||now-this.last>=(1000/(opts.fps||30));
    },
    render(dt,now){frame(dt,now)}};
  canvas.addEventListener("pointerdown",e=>{
    state.downAt=performance.now();state.downX=e.clientX;state.downY=e.clientY;
    state.pointers.set(e.pointerId,[e.clientX,e.clientY]);
    state.dragging=true;state.vy=0;wake();
    try{canvas.setPointerCapture(e.pointerId)}catch(err){}
  });
  canvas.addEventListener("pointermove",e=>{
    if(!state.pointers.has(e.pointerId))return;
    const prev=state.pointers.get(e.pointerId);
    state.pointers.set(e.pointerId,[e.clientX,e.clientY]);
    if(state.pointers.size===2){
      const pts=[...state.pointers.values()];
      const d=Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]);
      if(state.pinch)state.tdist=THREE.MathUtils.clamp(
        state.tdist*state.pinch/Math.max(d,1),opts.minDist,opts.maxDist);
      state.pinch=d;return;
    }
    const dx=e.clientX-prev[0],dy=e.clientY-prev[1];
    state.try_+=dx*.009;state.vy=dx*.009;
    if(e.pointerType!=="touch")
      state.trx=THREE.MathUtils.clamp(state.trx+dy*.006,-.85,1.0);
  });
  const release=e=>{
    const wasTap=opts.tapSwap&&model.userData.swap&&state.pointers.size===1&&
      performance.now()-state.downAt<380&&
      Math.hypot(e.clientX-state.downX,e.clientY-state.downY)<7;
    state.pointers.delete(e.pointerId);state.pinch=0;
    if(!state.pointers.size)state.dragging=false;
    if(wasTap){model.userData.swap();state.swapAt=0;wake()}
  };
  canvas.addEventListener("pointerup",release);
  canvas.addEventListener("pointercancel",release);
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    camera.aspect=w/h;
    camera.userData.fit=camera.aspect<1?
      THREE.MathUtils.clamp(1.25/camera.aspect*.8,1,1.8):1;
    camera.updateProjectionMatrix();
    if(direct)renderer.setSize(w,h,false);
    job.renderedOnce=false;wake();
  }
  new ResizeObserver(resize).observe(canvas);resize();
  new IntersectionObserver(es=>{
    job.visible=es[0].isIntersecting;
    if(job.visible)wake();
  },{rootMargin:"60px"}).observe(canvas);
  let t=Math.random()*10;
  function frame(dt,now){
    job.last=now||performance.now();
    t+=dt;
    if(!state.dragging){
      state.try_+=state.vy;state.vy*=.94;
      if(opts.sway&&!reduced){
        state.try_=opts.ry+Math.sin(t*.5)*opts.sway;
        state.trx=opts.rx+Math.sin(t*.37+1)*.05;
      }else if(opts.auto&&!reduced)state.try_+=dt*(opts.spinSpeed||.16);
    }
    const ease=reduced?1:1-Math.pow(.0018,dt);
    state.rx+=(state.trx-state.rx)*ease;
    state.ry+=(state.try_-state.ry)*ease;
    state.dist+=(state.tdist-state.dist)*ease;
    if(opts.cycleEvery&&model.userData.swap&&!reduced){
      if(!state.swapAt)state.swapAt=t+opts.cycleEvery;
      else if(t>=state.swapAt){model.userData.swap();state.swapAt=t+opts.cycleEvery}
    }
    if(model.userData.animate)model.userData.animate(t,dt);
    model.rotation.set(state.rx,state.ry,Math.sin(t*.7)*.012);
    model.position.y=(opts.baseY||0)+Math.sin(t*1.05)*(reduced?0:.08);
    if(model.userData.beacon)model.userData.beacon.visible=(t%1.6)<1.25;
    if(model.userData.spin&&!reduced)model.rotation.x+=dt*2.2;
    const d=state.dist*(camera.userData.fit||1);
    camera.position.set(opts.camX||0,opts.camY||1.4,d);
    camera.lookAt(0,opts.lookY||0,0);
    if(direct){
      renderer.render(scene,camera);
    }else{
      const r=getShared();
      const cw=canvas.clientWidth,ch=canvas.clientHeight;
      if(!cw||!ch)return;
      const scale=Math.min(DPR,opts.pr||1.4);
      const w=Math.min(1150,Math.round(cw*scale)),h=Math.round(w*ch/cw);
      if(r.domElement.width!==w||r.domElement.height!==h)r.setSize(w,h,false);
      r.render(scene,camera);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      const ctx=canvas.getContext("2d");
      ctx.clearRect(0,0,w,h);
      ctx.drawImage(r.domElement,0,0,w,h);
    }
    job.renderedOnce=true;
  }
  job.frame=frame;
  return job;
}
const STAGES=[
 ["wingCanvas",buildHeroStudy,{direct:true,shadowSize:1024,rx:.06,ry:-.35,dist:8.6,minDist:6,maxDist:14,auto:true,spinSpeed:.42,cycleEvery:14,tapSwap:true,groundY:-2.55,camX:0,camY:.45,lookY:0,baseY:.12}],
 ["footerWing",buildFeatherWing,{fps:30,pr:1.5,rx:.05,ry:-.10,sway:.20,dist:8.8,minDist:6,maxDist:14,auto:true,groundY:-2.95,camX:0,camY:.5,lookY:0,baseY:-.05}],
 ["modelPlane",buildPlane,{fps:45,pr:1.5,shadowSize:1024,rx:.08,ry:-.62,dist:13.6,minDist:9,maxDist:24,auto:true,groundY:-2.22,camX:.6,camY:1.5,lookY:-.15,scale:.92}],
 ["modelEngine",buildEngineModel,{fps:30,pr:1.4,rx:.12,ry:-.7,dist:8.6,minDist:5,maxDist:14,auto:true,groundY:-2.3,camY:1.1}],
 ["modelTail",buildTail,{fps:30,pr:1.4,rx:.14,ry:-.75,dist:8.6,minDist:5.5,maxDist:17,auto:true,groundY:-2.2,camY:1.6,lookY:.4}],
 ["modelWinglet",buildWingletModel,{fps:30,pr:1.4,rx:.3,ry:-.85,dist:9.4,scale:.94,minDist:6,maxDist:19,auto:true,groundY:-2.6,camX:-2.1,camY:2.2,lookY:.35}],
 ["modelProp",buildProp,{fps:30,pr:1.4,rx:.1,ry:-.55,dist:7.2,minDist:4.5,maxDist:14,auto:true,groundY:-2.5,camY:.8}],
 ["modelNose",buildNose,{fps:30,pr:1.4,rx:.1,ry:-.8,dist:9.6,scale:.92,minDist:6,maxDist:19,auto:true,groundY:-2.2,camY:1.25,lookY:-.05}]
];
if(window.paperflySubject3D)window.paperflySubject3D.observeAll();
STAGES.forEach(([id,build,opts],stageIndex)=>{
  const canvas=document.getElementById(id);
  if(!canvas)return;
  let started=false;
  const start=()=>{
    if(started)return;started=true;
    try{
      const job=makeStage(canvas,build,opts);
      if(opts.direct)wingStage=job;else sharedJobs.push(job);
      /* paint the detailed model once straight away (never leave the
         flat fallback showing), then rotate only while visible */
      if(!opts.direct&&canvas.clientWidth)try{job.frame(.016,performance.now())}catch(e){}
      const fb=canvas.parentElement.querySelector(".stage-fallback");
      if(fb)setTimeout(()=>fb.remove(),450);
      wake();
    }catch(e){/* fallback artwork stays visible */}
  };
  if(id==="wingCanvas"){
    if("requestIdleCallback" in window)requestIdleCallback(start,{timeout:600});
    else setTimeout(start,40);
  }else{
    new IntersectionObserver((es,o)=>{
      if(es[0].isIntersecting){start();o.disconnect()}
    },{rootMargin:"520px"}).observe(canvas);
    /* build the rest at idle, staggered, so scrolling never hitches
       and every card already shows its real 3D model */
    const idleStart=()=>setTimeout(start,900+stageIndex*420);
    if("requestIdleCallback" in window)requestIdleCallback(idleStart,{timeout:4000});
    else setTimeout(idleStart,1200);
  }
});
wake();
}
if(window.THREE)boot();
else{
  /* Local bundle first; split-file/static deploys that miss the
     assets folder fall through to the same three.js release on CDN
     (classic build, sets window.THREE) instead of leaving every
     model dead. Each source gets one retry before moving on. */
  const sources=[
    "assets/three.min.js",
    "three.min.js",
    "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js"];
  const start=()=>{
    let i=0,tried=0;
    const next=()=>{
      if(window.THREE){try{boot()}catch(e){}return}
      if(i>=sources.length)return;
      const sc=document.createElement("script");
      sc.src=sources[i];
      sc.onload=()=>{
        if(window.THREE){try{boot()}catch(e){}}
        else{i++;tried=0;next()}};
      sc.onerror=()=>{
        sc.remove();
        if(tried<1){tried++;setTimeout(next,350)}
        else{i++;tried=0;next()}};
      document.body.appendChild(sc);
    };
    next();
  };
  const idle=()=>{if("requestIdleCallback" in window)requestIdleCallback(start,{timeout:900});else setTimeout(start,60)};
  if(document.readyState==="loading")addEventListener("DOMContentLoaded",idle);
  else idle();
}
})();
