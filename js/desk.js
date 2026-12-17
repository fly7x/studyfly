
/* ================= the desk: real papers ================= */
function defaultDoc(){return{shelf:0,board:"Cambridge",qual:"Cambridge IGCSE",qualShort:"IGCSE",
  subject:"Physics",code:"0625",year:"2024",sess:"May/June",paper:4,variant:"1",type:"qp"}}
let currentDoc=defaultDoc();
function paperLabel(d){return "Paper "+d.paper+(d.variant||"")}
function isPhysics(d){return["0625","9702","4PH1","WPH11","0653","0654"].includes(d.code)}
function isMaths(d){return["0580","0606","9709","9231","4MA1","WMA11","WME01"].includes(d.code)}

function coverPage(d,kind){
  const kindName={qp:"Question Paper",ms:"Mark Scheme"}[kind];
  return `<article class="doc-page">
    <div class="cover-top">
      <div class="barcode">* 0000800000001 *<i></i></div>
      <div class="board-mark">${d.board==="Cambridge"?"CAMBRIDGE":"Pearson Edexcel"}
        <small>${d.board==="Cambridge"?"International Education":"International Exams"}</small></div>
    </div>
    <div class="qual-big">${d.qual}${d.qualShort==="IGCSE"?"™":""}</div>
    <div class="cand"><span>CANDIDATE<br>NAME</span><span class="box"></span></div>
    <div class="cand"><span>CENTRE<br>NUMBER</span><span class="boxes"><i></i><i></i><i></i><i></i><i></i></span></div>
    <div class="paper-line">
      <div><div class="subj">${d.subject.toUpperCase()}</div>
        <div style="margin-top:8px">${paperLabel(d)} ${kindName}</div></div>
      <div class="code">${d.code}/${d.paper}${d.variant||""}<br>${d.sess} ${d.year}<br>1 hour 15 minutes</div>
    </div>
    <p style="margin-top:34px">You must answer on the question paper.</p>
    <p>No additional materials are needed.</p>
    <h4>INSTRUCTIONS</h4>
    <ul style="line-height:1.9;padding-left:22px">
      <li>Answer <b>all</b> questions.</li>
      <li>Use a black or dark blue pen. You may use an HB pencil for any diagrams or graphs.</li>
      <li>Write your answer to each question in the space provided.</li>
      <li>Do <b>not</b> use an erasable pen or correction fluid.</li>
      <li>You may use a calculator — there's one in the top bar.</li>
      <li>Show all your working and use appropriate units.</li>
    </ul>
    <h4>INFORMATION</h4>
    <ul style="line-height:1.9;padding-left:22px">
      <li>The total mark for this paper is 80.</li>
      <li>The number of marks for each question is shown in brackets [ ].</li>
      <li>Real papers open as the board's actual PDF on this desk.</li>
    </ul>
    <div class="turn">[Turn over</div>
    <div class="page-foot"><span>paperfly desk · ${d.code}/${d.paper}${d.variant||""}</span><span>Page 1</span></div>
  </article>`;
}
function physicsPages(d){
  return coverPage(d,"qp")+`
  <article class="doc-page">
    <p class="q"><b class="qn">1</b> (a) Fig. 1.1 shows the speed–time graph for a car journey.</p>
    <div class="fig"><svg viewBox="0 0 560 260" role="img" aria-label="Speed time graph">
      <path d="M70 225 H530 M70 225 V25" stroke="#141a2e" stroke-width="2" fill="none"/>
      <path d="M70 225 L215 95 Q255 55 300 55 L395 55 Q470 55 505 225" stroke="#0891c9" stroke-width="3" fill="none"/>
      <g font-family="Archivo,sans-serif" font-size="15" fill="#141a2e">
        <text x="18" y="105">speed</text><text x="24" y="126">m / s</text>
        <text x="500" y="248">time / s</text><text x="52" y="243">0</text>
        <text x="150" y="185">A</text><text x="212" y="88">B</text>
        <text x="296" y="44">C</text><text x="392" y="44">D</text><text x="508" y="215">E</text>
        <text x="38" y="100">14</text></g>
      <path d="M70 95 H215 M215 95 V225" stroke="#8a93ab" stroke-dasharray="5 5"/>
    </svg></div>
    <p class="q">Describe the motion of the car between B and C, and between C and D. <span class="marks">[2]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <p class="q">(b) Calculate the acceleration of the car between A and B. <span class="marks">[3]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">2</b> A student investigates the density of a metal block. The block has mass 540 g and volume 200 cm<sup>3</sup>.</p>
    <p class="q">(a) Calculate the density of the metal. Give the unit. <span class="marks">[2]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <p class="q">(b) State one way the student could measure the volume of an irregularly shaped stone. <span class="marks">[1]</span></p>
    <div class="answer-line"></div>
    <div class="turn">[Turn over</div>
    <div class="page-foot"><span>${d.code}/${d.paper}${d.variant||""} · ${d.sess} ${d.year}</span><span>Page 2</span></div>
  </article>
  <article class="doc-page">
    <p class="q"><b class="qn">3</b> Fig. 3.1 shows a circuit with a 12 V battery, a 4 Ω resistor and a 8 Ω resistor in series.</p>
    <p class="q">(a) Calculate the current in the circuit. <span class="marks">[2]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <p class="q">(b) Calculate the potential difference across the 8 Ω resistor. <span class="marks">[2]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">4</b> A wave has frequency 50 Hz and wavelength 6.8 m in air.</p>
    <p class="formula"><i>v</i> = <i>f</i> × <i>λ</i></p>
    <p class="q">Calculate the speed of the wave. <span class="marks">[2]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">5</b> Explain, in terms of particles, why a gas exerts pressure on the walls of its container. <span class="marks">[3]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <div class="page-foot"><span>${d.code}/${d.paper}${d.variant||""} · ${d.sess} ${d.year}</span><span>Page 3</span></div>
  </article>
  <article class="doc-page">
    <p class="q"><b class="qn">6</b> A car of mass 1200 kg travels at 20 m/s. The driver brakes and the car stops in 40 m.</p>
    <p class="q">(a) Calculate the kinetic energy of the car before braking. <span class="marks">[2]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <p class="q">(b) Calculate the average braking force. <span class="marks">[3]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">7</b> State the energy transfers that take place in a hydroelectric power station, from the water in the reservoir to the electricity generated. <span class="marks">[3]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p style="text-align:center;margin-top:60px"><b>END OF PAPER</b></p>
    <div class="page-foot"><span>${d.code}/${d.paper}${d.variant||""} · ${d.sess} ${d.year}</span><span>Page 4</span></div>
  </article>`;
}
function mathsPages(d){
  return coverPage(d,"qp")+`
  <article class="doc-page">
    <p class="q"><b class="qn">1</b> The curve has equation <i>y</i> = 3<i>x</i><sup>2</sup> − 12<i>x</i> + 7. Find the coordinates of the minimum point of the curve. <span class="marks">[4]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">2</b> (a) Expand (2 + <i>x</i>)<sup>6</sup> in ascending powers of <i>x</i>, giving the first three terms. <span class="marks">[3]</span></p>
    <p class="q">(b) Hence find the coefficient of <i>x</i><sup>2</sup> in the expansion of (1 − 3<i>x</i>)(2 + <i>x</i>)<sup>6</sup>. <span class="marks">[2]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">3</b> Solve the equation 2 sin<sup>2</sup><i>θ</i> + 3 cos <i>θ</i> = 0 for 0° ≤ <i>θ</i> ≤ 360°. <span class="marks">[4]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <div class="turn">[Turn over</div>
    <div class="page-foot"><span>${d.code}/${d.paper}${d.variant||""} · ${d.sess} ${d.year}</span><span>Page 2</span></div>
  </article>
  <article class="doc-page">
    <p class="q"><b class="qn">4</b> A particle moves in a straight line so that its velocity <i>v</i> m s<sup>−1</sup> at time <i>t</i> seconds is given by</p>
    <p class="formula"><i>v</i> = 6<i>t</i><sup>2</sup> − 18<i>t</i> + 12.</p>
    <p class="q">Find the values of <i>t</i> for which the particle is instantaneously at rest, and the distance travelled in the first 3 seconds. <span class="marks">[5]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">5</b> The function f is defined by f(<i>x</i>) = 2<i>x</i> − 5 for <i>x</i> ∈ ℝ. Find f<sup>−1</sup>(<i>x</i>) and solve f(<i>x</i>) = f<sup>−1</sup>(<i>x</i>). <span class="marks">[4]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div>
    <p style="text-align:center;margin-top:60px"><b>END OF PAPER</b></p>
    <div class="page-foot"><span>${d.code}/${d.paper}${d.variant||""} · ${d.sess} ${d.year}</span><span>Page 3</span></div>
  </article>`;
}
function genericPages(d){
  return coverPage(d,"qp")+`
  <article class="doc-page">
    <p class="q"><b class="qn">1</b> Answer all parts of this question. Show your working clearly and give units where appropriate. <span class="marks">[6]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">2</b> Explain your reasoning in full sentences, referring to evidence from the source material. <span class="marks">[8]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p class="q"><b class="qn">3</b> Evaluate the statement, giving advantages and disadvantages. <span class="marks">[10]</span></p>
    <div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>
    <p style="text-align:center;margin-top:60px"><b>END OF PAPER</b></p>
    <div class="page-foot"><span>${d.code}/${d.paper}${d.variant||""} · ${d.sess} ${d.year}</span><span>Page 2</span></div>
  </article>`;
}
function msPages(d){
  const rows=isPhysics(d)?`
    <tr><td>1(a)</td><td>Constant acceleration B→C; constant speed C→D</td><td>B1 B1</td></tr>
    <tr><td>1(b)</td><td>a = Δv/Δt = 14/10 = 1.4 m/s<sup>2</sup></td><td>M1 A1 A1</td></tr>
    <tr><td>2(a)</td><td>ρ = 540/200 = 2.7 g/cm<sup>3</sup></td><td>M1 A1</td></tr>
    <tr><td>3(a)</td><td>I = V/R = 12/12 = 1.0 A</td><td>M1 A1</td></tr>
    <tr><td>3(b)</td><td>V = IR = 1.0 × 8 = 8 V</td><td>M1 A1</td></tr>
    <tr><td>4</td><td>v = 50 × 6.8 = 340 m/s</td><td>M1 A1</td></tr>
    <tr><td>6(a)</td><td>KE = ½mv<sup>2</sup> = 240 000 J</td><td>M1 A1</td></tr>
    <tr><td>6(b)</td><td>F = 240 000/40 = 6000 N</td><td>M1 A1 A1</td></tr>`
  :isMaths(d)?`
    <tr><td>1</td><td>d<i>y</i>/d<i>x</i> = 6<i>x</i> − 12 = 0 → <i>x</i> = 2; minimum (2, −5)</td><td>M1 A1 A1 B1</td></tr>
    <tr><td>2(a)</td><td>64 + 192<i>x</i> + 240<i>x</i><sup>2</sup> + …</td><td>B1 B1 B1</td></tr>
    <tr><td>2(b)</td><td>240 − 3(192) = −336</td><td>M1 A1</td></tr>
    <tr><td>3</td><td><i>θ</i> = 120°, 240°</td><td>M1 A1 A1 B1</td></tr>
    <tr><td>4</td><td><i>t</i> = 1, 2; distance = 9 m</td><td>M1 A1 M1 A1 A1</td></tr>
    <tr><td>5</td><td>f<sup>−1</sup>(<i>x</i>) = (<i>x</i> + 5)/2; <i>x</i> = 5</td><td>B1 M1 A1 A1</td></tr>`
  :`<tr><td>1</td><td>Credit clear working and correct units</td><td>M1 A1</td></tr>
    <tr><td>2</td><td>Level 3: developed explanation with evidence</td><td>7–8</td></tr>
    <tr><td>3</td><td>Balanced evaluation with a justified conclusion</td><td>9–10</td></tr>`;
  return coverPage(d,"ms")+`
  <article class="doc-page">
    <p>This mark scheme is published as an aid to teachers and candidates, to indicate the requirements of the examination. <b>M</b> = method mark, <b>A</b> = accuracy mark, <b>B</b> = independent mark.</p>
    <table><tr><th>Question</th><th>Answer</th><th>Marks</th></tr>${rows}</table>
    <h4>GENERIC MARKING PRINCIPLES</h4>
    <p>Marks are awarded positively: credit is given for what candidates know and can do. Method marks are not lost for numerical slips, provided the method is sound and clearly shown. Follow-through marks reward correct working from an earlier error.</p>
    <p>Where a candidate obtains the correct answer with no supporting working, full marks are awarded unless the question specifies otherwise.</p>
    <div class="page-foot"><span>Mark scheme · ${d.code}/${d.paper}${d.variant||""}</span><span>Page 2</span></div>
  </article>`;
}
function fileRef(d){
  const sessCode={"May/June":"s","Oct/Nov":"w","Feb/March":"m","October":"o","January":"j"}[d.sess]||"s";
  return `${d.code}_${sessCode}${String(d.year).slice(2)}_${d.type==="ms"?"ms":"qp"}_${d.paper}${d.variant||""}`;
}
function finderHTML(d,kind){
  const official=OFFICIAL_PAGES[d.code];
  const unreleased=isUnreleased(d.year,d.sess);
  const docName=kind==="ms"?"mark scheme":kind==="gt"?"grade thresholds":
    kind==="er"?"examiner report":"question paper";
  return `<div class="finder-card">
    <span class="avail-badge">${unreleased?"Not yet released":"Unavailable in paperfly"}</span>
    <h3>${esc(d.subject)} ${esc(d.code)} Paper ${d.paper}${d.variant||""}</h3>
    <p>${esc(d.qual)} · ${esc(d.sess)} ${esc(d.year)} — ${unreleased
      ?`this sitting has not been released, so the ${docName} is not available yet.`
      :`no copy of this ${docName} is available in paperfly. This can happen for locked recent series and subjects with no public archive copy.`}</p>
    <span class="ref">${esc(fileRef(d))}.pdf</span>
    <p>${unreleased?"Choose an earlier sitting below, or upload a PDF to annotate it here."
      :"Open the board's official subject page, choose another sitting, or upload this PDF to annotate it here."}</p>
    <div class="row">
      ${official?`<a class="btn btn-cyan" href="${official}" target="_blank" rel="noopener">Official ${esc(d.code)} past papers</a>`:""}
      <button class="btn" data-finder-upload="1">Upload this PDF</button>
      ${unreleased?"":`<button class="btn btn-yellow" data-finder-real="1">Open an available ${esc(d.code)} paper</button>`}
    </div></div>`;
}
/* ================= PDF rendering (PDF.js to canvas) =================
   Iframe-embedded PDFs render blank in the iOS webview, so pages are
   drawn to canvas instead. The archive and Cambridge send no CORS
   headers, so their files are fetched through a CORS route; Pearson
   sends Access-Control-Allow-Origin:* and is fetched directly (its
   X-Frame-Options: sameorigin is why it could never be iframed).
   Fallbacks, in order: another route, then the Google viewer, then a
   clear error card with Retry and Open original. */
const pdfState={
  paper:{url:null,pages:0,page:1,token:0,observer:null,doc:null},
  ms:{url:null,pages:0,page:1,token:0,observer:null,doc:null}};
const pdfBytesCache=new Map();
let pdfJsPromise=null;
function loadPdfJs(){
  if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
  if(pdfJsPromise)return pdfJsPromise;
  /* Local copy first; if the hosted copy is missing the assets folder
     (split-file deploys), fall back to the same PDF.js version on CDN
     so papers still render in the desk instead of the viewer. */
  const sources=[
    ["assets/pdf.min.js","assets/pdf.worker.min.js"],
    ["pdf.min.js","pdf.worker.min.js"],
    ["https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
     "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"],
    ["https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js",
     "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js"]];
  pdfJsPromise=new Promise((resolve,reject)=>{
    const tryNext=i=>{
      if(i>=sources.length){pdfJsPromise=null;
        reject(new Error("PDF reader failed to load"));return}
      const sc=document.createElement("script");
      sc.src=sources[i][0];
      sc.onload=()=>{
        if(!window.pdfjsLib){tryNext(i+1);return}
        try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=sources[i][1]}catch(e){}
        resolve(window.pdfjsLib)};
      sc.onerror=()=>tryNext(i+1);
      document.head.appendChild(sc);
    };
    tryNext(0);
  });
  return pdfJsPromise;
}
/* Loading reliability: the archive/Cambridge send no CORS headers, so
   papers come through a CORS route. Only one public route serves these
   PDFs dependably, and it rate-limits parallel requests — QP and MS
   fetching at once is what made one of them fail. So fetches are
   serialised through one queue (visible pane first, the other preloads
   behind it), the working route is retried with backoff and a
   no-progress stall timeout, fetched PDFs are cached in memory and in
   IndexedDB so reopening is instant, and the viewer fallback engages
   automatically if every route fails — never a manual "Try viewer". */
/* Learned per session: once /api/pdf has served a paper, public
   proxies wait long enough that they are effectively never contacted
   on the server deploy; once it has 404'd (no server route here),
   they start immediately instead of paying the head-start delay. */
let pdfApiState="unknown"; /* unknown | ok | missing */
function pdfRoutes(url){
  const enc=encodeURIComponent(url);
  const proxyDelay=pdfApiState==="ok"?6000:pdfApiState==="missing"?0:800;
  /* Routes verified live 2026-12-13 against Physics (9-1) 0972/42
     May/June 2026 QP+MS: proxy.cors.dev (keyless, ACAO echo, ~1.3s)
     and corsproxy.link (ACAO *, ~1.5s) both serve the real PDF.
     allorigins (522) and codetabs (521) were down that day, so they
     only join the race late. Pearson sends ACAO:* itself. */
  /* Same-origin server route FIRST: on the Vercel deploy /api/pdf
     fetches the PDF server-side, so no CORS proxy is involved and
     ink overlays the real desk pages. Where no such route exists
     (Muse preview, plain static host) it 404s instantly, the race
     discards it (non-OK / not %PDF-), and the proxies below take
     over — they get a short delay so the server route wins cleanly
     when it exists instead of racing public proxies every time. */
  const routes=[
    {u:"/api/pdf?url="+enc,stall:16000,tag:"api"},
    {u:"https://proxy.cors.dev/"+url,stall:14000,delay:proxyDelay},
    {u:"https://corsproxy.link/?url="+enc,stall:14000,delay:proxyDelay}];
  if(/qualifications\.pearson\.com/.test(url))
    routes.splice(1,0,{u:url,stall:14000});
  else routes.push(
    {u:"https://api.codetabs.com/v1/proxy?quest="+enc,stall:9000,delay:3000},
    {u:"https://api.allorigins.win/raw?url="+enc,stall:9000,delay:3000});
  return routes;
}
const pdfIdb={
  db:null,
  open(){return new Promise(res=>{
    if(!window.indexedDB)return res(null);
    if(this.db)return res(this.db);
    try{
      const rq=indexedDB.open("flyin-papers",1);
      rq.onupgradeneeded=()=>{rq.result.createObjectStore("pdfs",{keyPath:"url"})};
      rq.onsuccess=()=>{this.db=rq.result;res(this.db)};
      rq.onerror=()=>res(null);
      rq.onblocked=()=>res(null);
    }catch(e){res(null)}
  })},
  async get(url){
    const db=await Promise.race([this.open(),
      new Promise(r=>setTimeout(()=>r(null),900))]);
    if(!db)return null;
    return Promise.race([new Promise(res=>{
      try{
        const rq=db.transaction("pdfs").objectStore("pdfs").get(url);
        rq.onsuccess=()=>res(rq.result?rq.result.bytes:null);
        rq.onerror=()=>res(null);
      }catch(e){res(null)}
    }),new Promise(r=>setTimeout(()=>r(null),900))]);
  },
  async put(url,bytes){
    const db=await this.open();if(!db)return;
    try{
      const store=db.transaction("pdfs","readwrite").objectStore("pdfs");
      store.put({url,bytes,at:Date.now()});
      const all=store.getAll();
      all.onsuccess=()=>{
        const rows=(all.result||[]).sort((a,b)=>b.at-a.at);
        rows.slice(14).forEach(r=>{try{store.delete(r.url)}catch(e){}});
      };
    }catch(e){}
  }
};
async function fetchAttempt(route,onProgress,outerSignal){
  const ctrl=new AbortController();
  const onOuter=()=>ctrl.abort();
  if(outerSignal){
    if(outerSignal.aborted)ctrl.abort();
    else outerSignal.addEventListener("abort",onOuter,{once:true});
  }
  let stallTimer=setTimeout(()=>ctrl.abort(),route.stall);
  const bump=()=>{clearTimeout(stallTimer);stallTimer=setTimeout(()=>ctrl.abort(),route.stall)};
  try{
    const res=await fetch(route.u,{signal:ctrl.signal,mode:"cors",credentials:"omit"});
    if(!res.ok)throw new Error("HTTP "+res.status);
    const total=+res.headers.get("Content-Length")||0;
    let buf;
    if(res.body&&res.body.getReader){
      const reader=res.body.getReader(),chunks=[];let loaded=0;
      for(;;){
        const{done,value}=await reader.read();
        if(done)break;
        bump();
        chunks.push(value);loaded+=value.length;
        if(onProgress)onProgress(loaded,total);
      }
      buf=new Uint8Array(loaded);let off=0;
      chunks.forEach(c=>{buf.set(c,off);off+=c.length});
      buf=buf.buffer;
    }else buf=await res.arrayBuffer();
    if(buf.byteLength<1000)throw new Error("Response too small");
    const magic=new TextDecoder().decode(new Uint8Array(buf.slice(0,5)));
    if(magic!=="%PDF-")throw new Error("Not a PDF response");
    return buf;
  }finally{
    clearTimeout(stallTimer);
    if(outerSignal)outerSignal.removeEventListener("abort",onOuter);
  }
}
/* Race every route at once: the first real PDF wins and the rest are
   aborted. A slow or dead route can no longer hold the paper hostage
   behind a serial retry chain (that chain is what left papers stuck
   on "Still loading — retrying" and dumped them into the viewer). */
function fetchRace(url,onProgress){
  const routes=pdfRoutes(url);
  return new Promise((resolve,reject)=>{
    const ctrls=routes.map(()=>new AbortController());
    const timers=[];
    const pending=[];
    let settled=false,failed=0,lastErr=null,bestPct=0;
    const progress=(loaded,total)=>{
      if(!onProgress)return;
      const pct=total?loaded/total:0;
      if(pct>=bestPct){bestPct=pct;onProgress(loaded,total)}
    };
    const fail=err=>{
      if(settled)return;
      lastErr=err;failed++;
      if(failed>=routes.length){settled=true;reject(lastErr||new Error("Could not fetch the paper"))}
    };
    routes.forEach((route,i)=>{
      let started=false;
      const start=()=>{
        if(settled||started)return;started=true;
        fetchAttempt(route,progress,ctrls[i].signal).then(buf=>{
          if(route.tag==="api")pdfApiState="ok";
          if(settled)return;
          settled=true;
          timers.forEach(clearTimeout);
          ctrls.forEach((c,j)=>{if(j!==i)c.abort()});
          resolve(buf);
        },err=>{
          if(route.tag==="api"){
            if(/HTTP 404|HTTP 405|HTTP 501/.test(err&&err.message||""))
              pdfApiState="missing";
            /* server route failed: release the delayed routes now
               instead of making the paper wait out their delay */
            pending.splice(0).forEach(fn=>fn());
          }
          fail(err);
        });
      };
      if(route.delay){pending.push(start);
        timers.push(setTimeout(start,route.delay));}
      else start();
    });
    /* hard cap: never spin forever */
    timers.push(setTimeout(()=>{
      if(settled)return;
      settled=true;
      ctrls.forEach(c=>c.abort());
      reject(lastErr||new Error("Paper load timed out"));
    },26000));
  });
}
const pdfInflight=new Map();
function boostPdfFetch(){}
function fetchPdfBytes(url,onProgress,onRetry){
  if(pdfBytesCache.has(url))return Promise.resolve(pdfBytesCache.get(url));
  if(pdfInflight.has(url))return pdfInflight.get(url);
  const promise=fetchPdfBytesNow(url,onProgress,onRetry)
    .finally(()=>pdfInflight.delete(url));
  pdfInflight.set(url,promise);
  return promise;
}
async function fetchPdfBytesNow(url,onProgress,onRetry){
  if(pdfBytesCache.has(url))return pdfBytesCache.get(url);
  const cached=await pdfIdb.get(url).catch(()=>null);
  if(cached&&cached.byteLength>1000){
    pdfBytesCache.set(url,cached);
    if(onProgress)onProgress(cached.byteLength,cached.byteLength);
    return cached;
  }
  try{
    const buf=await fetchRace(url,onProgress);
    pdfBytesCache.set(url,buf);
    pdfIdb.put(url,buf);
    return buf;
  }catch(err){
    /* one more wave — a route that was rate-limited a moment ago
       often answers now; the viewer is only for after this fails */
    if(onRetry)onRetry(1,2);
    await new Promise(r=>setTimeout(r,700));
    const buf=await fetchRace(url,onProgress);
    pdfBytesCache.set(url,buf);
    pdfIdb.put(url,buf);
    return buf;
  }
}
function paneStatus(pane){
  let el=pane.querySelector(".pdf-status");
  if(!el){el=document.createElement("div");el.className="pdf-status";pane.appendChild(el)}
  return el;
}
function pdfKeyFor(paneId){return paneId==="#paneMs"?"ms":"paper"}
async function renderPdfInto(key,url,title,bytesOverride){
  const pane=$(key==="ms"?"#paneMs":"#panePaper"),
        wrap=wrapEl(key),scroll=scrollEl(key),st=pdfState[key];
  const token=++st.token;
  st.url=url;st.pages=0;st.doc=null;
  if(st.observer){st.observer.disconnect();st.observer=null}
  pane.classList.add("real");pane.classList.remove("uploaded");
  wrap.querySelectorAll(".pdf-pages,.gviewer-frame").forEach(el=>el.remove());
  const pagesEl=document.createElement("div");
  pagesEl.className="pdf-pages";pagesEl.setAttribute("aria-label",title);
  wrap.appendChild(pagesEl);
  const status=paneStatus(pane);
  const setLoading=(msg,pct)=>{
    status.className="pdf-status loading";
    status.innerHTML=`<div class="pdf-load-pill"><span class="pdf-spinner" aria-hidden="true"></span>
      <span>${esc(msg)}</span>
      <span class="pdf-load-bar"><i style="width:${pct||0}%"></i></span></div>`;
  };
  setLoading("Loading paper…",4);
  try{
    const pdfjs=await loadPdfJs();
    const bytes=bytesOverride||await fetchPdfBytes(url,(loaded,total)=>{
      if(token!==st.token)return;
      const pct=total?Math.min(96,Math.round(loaded/total*96)):30;
      setLoading(total?`Loading paper… ${pct}%`:"Loading paper…",pct);
    },()=>{
      if(token!==st.token)return;
      setLoading("Still loading — retrying connection…",18);
    },key===activePane);
    if(token!==st.token)return;
    setLoading("Opening paper…",97);
    const doc=await pdfjs.getDocument({data:new Uint8Array(bytes.slice(0)),
      standardFontDataUrl:"assets/standard_fonts/"}).promise;
    if(token!==st.token){doc.destroy();return}
    st.doc=doc;st.pages=doc.numPages;
    if(key==="paper")pdfPage=Math.min(Math.max(1,pdfPage),doc.numPages);
    st.page=key==="paper"?pdfPage:1;
    /* page placeholders at the right aspect ratio, so ink lines up */
    const pageEls=[];
    for(let n=1;n<=doc.numPages;n++){
      const page=await doc.getPage(n);
      if(token!==st.token)return;
      const vp=page.getViewport({scale:1});
      const div=document.createElement("div");
      div.className="pdf-page";div.dataset.page=n;
      div.style.aspectRatio=vp.width+" / "+vp.height;
      const ink=document.createElement("canvas");
      ink.className="page-ink";ink.dataset.page=n;
      ink.setAttribute("aria-label","Write on page "+n);
      div.appendChild(ink);
      pagesEl.appendChild(div);pageEls.push(div);
    }
    sizeInk(key);redrawInk(key);redrawOverlays(key);
    const rendered=new Set();
    const renderPage=async n=>{
      if(rendered.has(n)||token!==st.token)return;
      rendered.add(n);
      try{
        const page=await doc.getPage(n);
        if(token!==st.token)return;
        const base=page.getViewport({scale:1});
        const cssW=Math.max(280,wrap.clientWidth||800);
        const scale=Math.min(1800/base.width,
          cssW/base.width*Math.min(window.devicePixelRatio||1,2)*1.35);
        const vp=page.getViewport({scale});
        const canvas=document.createElement("canvas");
        canvas.width=Math.floor(vp.width);canvas.height=Math.floor(vp.height);
        canvas.setAttribute("aria-label",title+", page "+n);
        pageEls[n-1].insertBefore(canvas,pageEls[n-1].firstChild);
        sizeInk(key);
        await page.render({canvasContext:canvas.getContext("2d"),viewport:vp}).promise;
        if(n===st.page||n===1){status.className="pdf-status";status.innerHTML=""}
        sizeInk(key);
      }catch(e){rendered.delete(n)}
    };
    if("IntersectionObserver" in window){
      st.observer=new IntersectionObserver(entries=>{
        entries.forEach(en=>{
          if(en.isIntersecting)renderPage(+en.target.dataset.page)});
      },{root:scroll,rootMargin:"1000px 0px"});
      pageEls.forEach(el=>st.observer.observe(el));
    }
    await renderPage(st.page);
    if(st.page<doc.numPages)renderPage(st.page+1);
    if(token!==st.token)return;
    status.className="pdf-status";status.innerHTML="";
    sizeInk(key);updatePageVal();
    if(st.page>1)goToPage(st.page,true,key);
  }catch(err){
    if(token!==st.token)return;
    /* every automatic route failed: engage the viewer on its own,
       with a small retry chip — the user never has to click for it */
    if(url){
      pagesEl.innerHTML="";
      const frame=document.createElement("iframe");
      frame.className="gviewer-frame";frame.title=title;
      frame.src="https://docs.google.com/viewer?url="+encodeURIComponent(url)+"&embedded=true";
      pagesEl.appendChild(frame);
      status.className="pdf-status viewer-note";
      status.innerHTML=`<div class="pdf-viewer-chip"><span>Loaded in viewer</span>
        <button type="button" data-pdf-retry="1">Retry workspace</button>
        <a href="${url}" target="_blank" rel="noopener">Open original</a></div>`;
      const retry=status.querySelector("[data-pdf-retry]");
      if(retry)retry.onclick=()=>renderPdfInto(key,url,title,bytesOverride);
      sizeInk(key);
      return;
    }
    status.className="pdf-status fallback";
    status.innerHTML=`<div class="pdf-status-card">
      <b>This paper could not be loaded in the workspace.</b>
      <span>Check your connection and try again.</span>
      <span class="pdf-status-actions">
        <button class="btn btn-cyan btn-sm" type="button" data-pdf-retry="1">Retry</button>
      </span></div>`;
    const retry=status.querySelector("[data-pdf-retry]");
    if(retry)retry.onclick=()=>renderPdfInto(key,url,title,bytesOverride);
  }
}
if("requestIdleCallback" in window)requestIdleCallback(()=>loadPdfJs().catch(()=>{}),{timeout:4000});
else setTimeout(()=>loadPdfJs().catch(()=>{}),2500);
function setRealPane(paneId,wrapId,url,title){
  if(!url){clearRealPane(paneId,wrapId);return}
  const key=pdfKeyFor(paneId);
  if(pdfState[key].url===url&&pdfState[key].pages>0)return;
  renderPdfInto(key,url,title);
}
function clearRealPane(paneId,wrapId){
  const key=pdfKeyFor(paneId),st=pdfState[key];
  st.token++;st.url=null;st.pages=0;
  if(st.observer){st.observer.disconnect();st.observer=null}
  if(st.doc){try{st.doc.destroy()}catch(e){}st.doc=null}
  const pane=$(paneId),wrap=$(wrapId);
  pane.classList.remove("real");
  wrap.querySelectorAll(".pdf-pages,.gviewer-frame,.real-frame").forEach(el=>el.remove());
  const status=pane.querySelector(".pdf-status");if(status)status.remove();
}
/* Grade thresholds and the examiner report are separate documents,
   not main tabs: the tabs always read QP | MS | Solved, the extra
   documents live in the ... menu (and the small links in paper
   rows), and the desk title names whichever document is showing.
   Tapping QP always goes back to the question paper. */
function deskExtraType(d){
  return d&&(d.type==="gt"||d.type==="er")?d.type:null;
}
function deskExtraName(type){
  return type==="gt"?"Thresholds":type==="er"?"Examiner report":null;
}
function syncDeskTitle(){
  if(typeof lastOpened!=="undefined"&&lastOpened.uploaded)return;
  const d=currentDoc,extra=deskExtraType(d);
  const solvedOn=document.body.classList.contains("solved-on");
  const msOnly=typeof activePane!=="undefined"&&activePane==="ms"&&!split;
  $("#wsTitle").textContent=extra&&!solvedOn&&!msOnly
    ?`${deskExtraName(extra)} · ${d.sess} ${d.year}`
    :`Paper ${d.paper}${d.variant||""} · ${d.sess} ${d.year}`;
}
function renderDocs(){
  const d=currentDoc;
  const real=realFor(d.code,d.year,d.sess,d.paper,d.variant);
  const leftUrl=real?(d.type==="er"?real.er:d.type==="gt"?real.gt:real.qp):null;
  syncDeskTitle();
  const orig=$("#wsOpenOrig");
  if(real&&leftUrl){orig.href=leftUrl;orig.hidden=false}else orig.hidden=true;
  $("#wsSub").textContent=`${d.subject} ${d.code} · ${d.qual}${real?"":" · "+(isUnreleased(d.year,d.sess)?"not yet released":"unavailable in paperfly")}`;
  $("#panePaper").setAttribute("aria-label",deskExtraName(deskExtraType(d))||"Question paper");
  $("#paneMs").setAttribute("aria-label","Mark scheme");
  $("#tabPaper").textContent="QP";
  $("#tabMs").textContent="MS";
  if(typeof syncDeskMenu==="function")syncDeskMenu();
  if(typeof syncSolvedTab==="function")syncSolvedTab();
  if(!$("#view-workspace").classList.contains("on"))return;
  if(real){
    const msFirst=d.type==="ms"&&real.ms;
    const loadPaper=()=>{
      if(leftUrl){setRealPane("#panePaper","#wrapPaper",leftUrl,`${d.subject} ${d.code} Paper ${d.paper}${d.variant} ${d.type.toUpperCase()}`);$("#docPaper").innerHTML=""}
      else{clearRealPane("#panePaper","#wrapPaper");
        $("#docPaper").innerHTML=finderHTML(d,deskExtraType(d)||"qp")}};
    const loadMs=()=>{
      if(real.ms){setRealPane("#paneMs","#wrapMs",real.ms,`${d.subject} ${d.code} Paper ${d.paper}${d.variant} mark scheme`);$("#docMs").innerHTML=""}
      else{clearRealPane("#paneMs","#wrapMs");$("#docMs").innerHTML=finderHTML(d,"ms")}};
    if(msFirst){loadMs();loadPaper()}else{loadPaper();loadMs()}
  }else{
    clearRealPane("#panePaper","#wrapPaper");clearRealPane("#paneMs","#wrapMs");
    $("#docPaper").innerHTML=finderHTML(d,deskExtraType(d)||"qp");
    $("#docMs").innerHTML=finderHTML(d,"ms");
  }
  $$("[data-finder-upload]").forEach(b=>b.onclick=()=>$("#pdfInput").click());
  $$("[data-finder-real]").forEach(b=>b.onclick=()=>{
    const r=parseSearch(d.code+" 41"),doc=docFromSearch(r);
    if(realFor(doc.code,doc.year,doc.sess,doc.paper,doc.variant))openDocument(doc);
    else toast("No available paper for "+d.code+" yet — try the official page or upload a PDF")});
}
let pdfPage=1;
function openDocument(d){
  currentDoc=d;
  pdfPage=Math.max(1,d.page||1);
  lastOpened={started:true,page:pdfPage,finished:false,doc:{...d}};
  const si=(typeof d.shelf==="number")?d.shelf
    :SHELVES.findIndex(sh=>sh.subjects.some(x=>x[1]===d.code));
  if(si>=0){const sj=SHELVES[si].subjects.findIndex(x=>x[1]===d.code);
    if(sj>=0){lib.shelf=si;lib.subject=sj;lib.qualOpen=true;lib.subjectOpen=true;
      lib.page="subject";lib.subjectRenderedFor="";lib.qualRenderedFor=-1}}
  if(typeof recordOpened==="function")recordOpened({doc:{...d},page:pdfPage});
  renderContinue();saveState();
  const pane=$("#panePaper");pane.classList.remove("uploaded");
  const old=pane.querySelector(".pdf-frame");if(old)old.remove();
  rightMode="ms";
  beginAnnotationSession(annotationIdentityForDoc(d));resetDone();resetTimer();
  zoom.paper=1;zoom.ms=1;applyZoom("paper");applyZoom("ms");
  $("#scrollPaper").scrollTop=0;$("#scrollMs").scrollTop=0;
  go("workspace");
  renderDocs();
  if(d.type==="solved"&&typeof showSolved==="function"&&showSolved()){/* Solved tab */}
  else if(d.type==="ms"){setSplit(false);showTab("ms")}
  else{showTab("paper")}
  if(pdfState.paper.pages>0&&pdfPage>1)goToPage(pdfPage,true,"paper");
  const real=realFor(d.code,d.year,d.sess,d.paper,d.variant);
  if(!real)toast(isUnreleased(d.year,d.sess)
    ?`${d.sess} ${d.year} has not been released yet`
    :`${d.code} Paper ${d.paper}${d.variant||""} ${d.sess} ${d.year} is unavailable in paperfly`);
}

/* ================= tabs + split ================= */
let split=false,rightMode="ms",activePane="paper";
function showTab(which){
  clearSelection();
  if(typeof hideSolvedPane==="function")hideSolvedPane();
  if(lastOpened.started&&!lastOpened.uploaded){
    lastOpened.doc.type=which==="ms"?"ms":(currentDoc.type==="er"||currentDoc.type==="gt"?currentDoc.type:"qp");
    renderContinue();saveState();
  }
  /* thresholds/report showing in the left pane: no main tab is on,
     QP | MS | Solved are the way back to the paper */
  const extraShowing=which==="paper"&&deskExtraType(currentDoc)&&
    !(lastOpened&&lastOpened.uploaded);
  $("#tabPaper").classList.toggle("on",which==="paper"&&!extraShowing);
  $("#tabMs").classList.toggle("on",which==="ms");
  $("#tabPaper").setAttribute("aria-selected",which==="paper"&&!extraShowing?"true":"false");
  $("#tabMs").setAttribute("aria-selected",which==="ms"?"true":"false");
  const solvedTab=$("#tabSolved");
  if(solvedTab)solvedTab.setAttribute("aria-selected","false");
  rightMode="ms";
  activePane=which==="ms"?"ms":"paper";
  if(!split){
    $("#panePaper").classList.toggle("hidden",which!=="paper");
    $("#paneMs").classList.toggle("hidden",which==="paper");
  }
  if(pdfState[activePane].url)boostPdfFetch(pdfState[activePane].url);
  syncDeskTitle();
  syncDeskMenu();
  requestAnimationFrame(()=>{sizeInk("paper");sizeInk("ms");applyZoom("paper");applyZoom("ms");updatePageVal();syncUndo();syncZoomPill()});
}
function setSplit(on){
  clearSelection();
  if(on&&typeof hideSolvedPane==="function")hideSolvedPane();
  split=on;
  $("#splitToggle").setAttribute("aria-pressed",on);
  $("#splitToggle").classList.toggle("on",on);
  $("#divider").classList.toggle("hidden",!on);
  $("#panes").classList.toggle("split",on);
  if(on){$("#panePaper").classList.remove("hidden");$("#paneMs").classList.remove("hidden");
    $("#panePaper").style.flex="1 1 50%";$("#paneMs").style.flex="1 1 50%";
    if($("#tabPaper").classList.contains("on")){/* keep paper tab, ms beside it */}}
  else{$("#panePaper").style.flex="";$("#paneMs").style.flex="";
    showTab($("#tabMs").classList.contains("on")?"ms":"paper");}
  syncDeskTitle();syncDeskMenu();
  requestAnimationFrame(()=>{sizeInk("paper");sizeInk("ms");applyZoom("paper");applyZoom("ms");updatePageVal();syncZoomPill()});
}
/* Swap the left pane between the question paper and a separate
   document (grade thresholds / examiner report) without reopening
   the paper: timer, Mark done and the MS pane all stay as they are. */
function switchDeskDoc(type){
  if(lastOpened&&lastOpened.uploaded){showTab("paper");return}
  const cur=deskExtraType(currentDoc)||"qp";
  if(cur===type){showTab("paper");return}
  currentDoc={...currentDoc,type};
  beginAnnotationSession(annotationIdentityForDoc(currentDoc));
  zoom.paper=1;$("#scrollPaper").scrollTop=0;
  renderDocs();
  showTab("paper");
}
$("#tabPaper").onclick=()=>switchDeskDoc("qp");
$("#tabMs").onclick=()=>showTab("ms");
$("#splitToggle").onclick=()=>setSplit(!split);
(function(){
  const div=$("#divider"),panes=$("#panes");let drag=false;
  div.addEventListener("pointerdown",e=>{drag=true;div.setPointerCapture(e.pointerId)});
  div.addEventListener("pointermove",e=>{
    if(!drag)return;
    const r=panes.getBoundingClientRect();
    const pct=Math.min(78,Math.max(22,(e.clientX-r.left)/r.width*100));
    $("#panePaper").style.flex=`1 1 ${pct}%`;$("#paneMs").style.flex=`1 1 ${100-pct}%`;
    sizeInk("paper");sizeInk("ms");
  });
  div.addEventListener("pointerup",()=>drag=false);
})();

/* ================= zoom + current-page tracking (internal only) =================
   No page/zoom controls on screen: scrolling is page navigation, pinch
   is zoom. The current page is still tracked for "Back to it". */
const zoom={paper:1,ms:1};
function wrapEl(k){return k==="paper"?$("#wrapPaper"):$("#wrapMs")}
function scrollEl(k){return k==="paper"?$("#scrollPaper"):$("#scrollMs")}
function applyZoom(k){
  const wrap=wrapEl(k),sc=scrollEl(k),z=zoom[k];
  wrap.style.transformOrigin="top left";
  wrap.style.transform="scale("+z+")";
  /* Centre the (scaled) page in the pane. The old code set only
     marginRight, so margin-left:auto swallowed all the free space
     and pushed the paper flush to the right on iPad. */
  const cs=getComputedStyle(sc);
  const avail=Math.max(0,sc.clientWidth-
    (parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0));
  const w=wrap.offsetWidth,h=wrap.offsetHeight;
  const left=Math.max(0,(avail-w*z)/2);
  wrap.style.marginLeft=left+"px";
  wrap.style.marginRight=(w*(z-1)+left)+"px";
  wrap.style.marginBottom=(h*(z-1))+"px";
  if(k===activePane)syncZoomPill();
}
function syncZoomPill(){
  const el=$("#zoomVal");if(!el)return;
  el.textContent=Math.round(zoom[activePane]*100)+"%";
}
function setZoom(k,next){
  const sc=scrollEl(k),old=zoom[k];
  next=Math.min(2.5,Math.max(.5,next));
  if(Math.abs(next-old)<.001){applyZoom(k);return}
  const cx=sc.scrollLeft+sc.clientWidth/2,cy=sc.scrollTop+sc.clientHeight/2;
  zoom[k]=next;applyZoom(k);
  const ratio=next/old;
  sc.scrollLeft=Math.max(0,cx*ratio-sc.clientWidth/2);
  sc.scrollTop=Math.max(0,cy*ratio-sc.clientHeight/2);
}
function pageCount(k){
  return pdfState[k].pages||wrapEl(k).querySelectorAll(".doc-page").length||1}
function isRealPane(k){return (k==="paper"?$("#panePaper"):$("#paneMs")).classList.contains("real")}
let rememberPageTimer=0;
function rememberPage(n){
  if(lastOpened.page===n)return;
  lastOpened.page=n;
  if(openedHistory.length&&!openedHistory[0].uploaded)openedHistory[0].page=n;
  /* Persist + re-render the (hidden) home/dashboard cards only once
     scrolling settles. Doing it on every page crossed mid-scroll
     rebuilt DOM and wrote localStorage inside the scroll frame —
     a main cause of finger-scroll jank. */
  clearTimeout(rememberPageTimer);
  rememberPageTimer=setTimeout(flushRememberPage,350);
}
function flushRememberPage(force){
  if(!rememberPageTimer)return;
  /* Never rebuild the home/dashboard cards or write localStorage
     mid-stroke: scroll-to-question then write immediately is the
     normal flow, and this timer used to land inside the first
     word. It waits for the pen to lift; pagehide still flushes. */
  if(!force&&typeof penActive!=="undefined"&&penActive){
    clearTimeout(rememberPageTimer);
    rememberPageTimer=setTimeout(flushRememberPage,350);
    return;
  }
  clearTimeout(rememberPageTimer);rememberPageTimer=0;
  renderContinue();
  if(typeof renderDashboardLists==="function")renderDashboardLists();
  saveState();
}
/* Closing/reloading inside the debounce window must not lose the
   page the user reached. */
addEventListener("pagehide",()=>flushRememberPage(true));
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="hidden")flushRememberPage(true)});
/* Page tops are cached: reading getBoundingClientRect for every
   page on every scroll event forced layout in the scroll path.
   The cache key covers everything that can move a page top
   (pane width, zoom, page count, total scroll height). */
const pageTopsCache={paper:null,ms:null};
function currentPdfPage(k){
  const sc=scrollEl(k),els=wrapEl(k).querySelectorAll(".pdf-page");
  if(!els.length)return pdfState[k].page||1;
  const key=[sc.clientWidth,sc.scrollHeight,zoom[k],els.length].join("|");
  let tops=pageTopsCache[k];
  if(!tops||tops.key!==key){
    const scTop=sc.getBoundingClientRect().top,st=sc.scrollTop;
    tops={key,list:[...els].map(el=>({
      page:+el.dataset.page,
      top:el.getBoundingClientRect().top-scTop+st}))};
    pageTopsCache[k]=tops;
  }
  const probe=sc.scrollTop+sc.clientHeight*.35;
  let cur=1;
  for(const t of tops.list){if(t.top<=probe)cur=t.page;else break}
  return cur;
}
/* No blur toggling while scrolling: flipping a class on <body>
   to drop backdrop-filter repainted every glass surface (and
   tripped the glass MutationObserver) at scroll start, again
   160ms after it settled, and could land mid-stroke. The glass
   stays exactly as it was in the thresholds build. */
function updatePageVal(){
  const k=activePane,sc=scrollEl(k),wrap=wrapEl(k),pages=pageCount(k);
  let cur;
  if(isRealPane(k)){
    cur=pdfState[k].pages?currentPdfPage(k):(pdfState[k].page||1);
    pdfState[k].page=cur;
    if(k==="paper"){pdfPage=cur;if(lastOpened.started&&!lastOpened.uploaded)rememberPage(cur)}
  }else{
    const pageH=(wrap.offsetHeight*zoom[k])/pages;
    cur=Math.min(pages,Math.max(1,Math.floor((sc.scrollTop+sc.clientHeight*.35)/Math.max(pageH,1))+1));
    if(lastOpened.started)rememberPage(cur);
  }
  const pv=$("#pageVal");
  if(pv){const label=cur+" / "+pages;
    if(pv.textContent!==label)pv.textContent=label}
}
function goToPage(n,instant,keyOverride){
  n=Math.max(1,n);
  const k=keyOverride||activePane,sc=scrollEl(k),wrap=wrapEl(k);
  if(isRealPane(k)){
    n=Math.min(pageCount(k),n);
    pdfState[k].page=n;
    if(k==="paper"){pdfPage=n;rememberPage(n)}
    const el=wrap.querySelector('.pdf-page[data-page="'+n+'"]');
    if(el){
      const top=el.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-12;
      sc.scrollTo({top,behavior:instant?"auto":"smooth"});
    }
    return;
  }
  const pages=pageCount(k);
  n=Math.min(pages,n);
  sc.scrollTo({top:(n-1)*(wrap.offsetHeight*zoom[k])/pages,behavior:"smooth"});
  rememberPage(n);updatePageVal();
}
["paper","ms"].forEach(k=>{
  /* Page tracking runs synchronously in the scroll event, as it
     did before the scroll-perf pass. The passive + rAF version
     moved its layout reads into the animation frame, where they
     competed with the pan/ink paint. No page-tracking work at
     all on pointerdown: a pen stroke never waits on it, and the
     indicator is already current from the last scroll. */
  scrollEl(k).addEventListener("scroll",()=>{
    if(activePane===k)updatePageVal();
  });
  /* ctrl/cmd + wheel zooms on desktop; plain wheel scrolls */
  scrollEl(k).addEventListener("wheel",e=>{
    if(!e.ctrlKey&&!e.metaKey)return;
    e.preventDefault();
    setZoom(k,zoom[k]*(e.deltaY<0?1.08:0.93));
  },{passive:false});
});

/* ================= annotation: ink anchored to its page =================
   PDF.js renders each page to canvas; paperfly's own ink layer sits in
   that same page element. Every annotation belongs to one page and is
   stored in page-relative coordinates, so it scrolls and zooms WITH
   the paper. QP and MS have separate annotation records and every
   committed change autosaves to IndexedDB on this device. */
const PEN_COLORS=["#0891c9","#16213a","#111111","#e11d63","#2563eb","#0a8a4d"];
const HL_COLORS=["#ffd02e","#ff8fb3","#7dd3fc","#86efac","#fda4af","#c4b5fd"];
const STICKY_COLORS=["#ffd02e","#a5f3fc","#fbcfe8","#bbf7d0"];
const INK_SETTINGS_KEY="flyin.stylus.v1";
/* Pen defaults are the approved handwriting-prototype values, in desk
   units: size 3, streamline 0.2 (stabilizer 10/50), thinning 0.1
   (pressure strength 10%), cyan instead of the prototype's pink. */
const inkDefaultSettings={
  protoInk:0,
  pen:{color:PEN_COLORS[0],thickness:3,opacity:100,stabilizer:10,style:"fountain",
    pressure:true,pressureSensitivity:10,snap:false},
  pencil:{color:"#343945",thickness:3.6,opacity:82,stabilizer:8,style:"pencil",
    pressure:true,pressureSensitivity:65,tilt:true,snap:false},
  highlighter:{color:HL_COLORS[0],thickness:26,opacity:38,stabilizer:6,style:"marker",
    pressure:false,pressureSensitivity:30,snap:false},
  shapes:{color:PEN_COLORS[0],thickness:3.6,opacity:100,fill:false},
  eraser:{mode:"stroke",size:34},
  select:{mode:"lasso"},
  fingerMode:"auto",hiddenTools:[],
  favouriteColors:[],recentColors:[],presets:[],
  stamp:"tick",stickyColor:STICKY_COLORS[0]
};
function cloneInk(v){return JSON.parse(JSON.stringify(v))}
function mergeInkSettings(base,saved){
  const out=cloneInk(base);
  if(!saved||typeof saved!=="object")return out;
  Object.keys(out).forEach(k=>{
    if(saved[k]===undefined)return;
    if(out[k]&&typeof out[k]==="object"&&!Array.isArray(out[k])&&
       saved[k]&&typeof saved[k]==="object"&&!Array.isArray(saved[k]))
      Object.assign(out[k],saved[k]);
    else out[k]=saved[k];
  });
  return out;
}
let inkSettings=inkDefaultSettings;
try{inkSettings=mergeInkSettings(inkDefaultSettings,
  JSON.parse(localStorage.getItem(INK_SETTINGS_KEY)||"null"))}catch(e){}
function saveInkSettings(){
  try{localStorage.setItem(INK_SETTINGS_KEY,JSON.stringify(inkSettings))}catch(e){}
}
/* One-time migration to the prototype ink: saved settings from the old
   engine would otherwise keep the old colour/thickness/stabilizer and
   the new pen would never show. Only the pen's writing feel + colour
   change; favourites, presets, eraser, dock layout all survive, and
   saved notes themselves are untouched. */
if(inkSettings.protoInk<2){
  /* Re-assert the exact prototype pen (size 3, streamline 0.2,
     thinning 0.1, cyan) over any saved settings, so the writing
     feel cannot drift back to the old engine's values. */
  inkSettings.protoInk=2;
  inkSettings.pen.color=PEN_COLORS[0];
  inkSettings.pen.thickness=3;
  inkSettings.pen.opacity=100;
  inkSettings.pen.stabilizer=10;
  inkSettings.pen.style="fountain";
  inkSettings.pen.pressure=true;
  inkSettings.pen.pressureSensitivity=10;
  inkSettings.pen.snap=false;
  inkSettings.pencil.snap=false;
  saveInkSettings();
}
let tool="hand",shapeType="arrow",optionsOpen=false;
let stylusSeen=false,stylusHintShown=false;
let penActive=false,penLiftedAtGlobal=0;
const inkState={
  paper:{objects:[],undo:[],redo:[]},
  ms:{objects:[],undo:[],redo:[]}};
let inkSelection={k:"paper",page:null,ids:new Set()};
let inkClipboard=[];
let editorTarget=null,pendingImageTarget=null;
let annotationDoc={key:"default",meta:cloneInk(currentDoc),uploaded:false};
let annotationReady={paper:false,ms:false};
let annotationLoadToken=0,annotationSaveQueue=Promise.resolve();
const annotationSaveTimers={paper:null,ms:null};
let annotationRestoredToastFor="";
const inkImageCache=new Map();

function inkId(){
  try{if(window.crypto&&crypto.randomUUID)return crypto.randomUUID()}catch(e){}
  return "ink-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);
}
function annotationIdentityForDoc(d){
  const leftType=(d.type==="er"||d.type==="gt")?d.type:"qp";
  return{key:["paper",d.board||"",d.qual||"",d.code||"",d.year||"",d.sess||"",
      d.paper||"",d.variant||""].join("|"),
    leftType,meta:cloneInk(d),uploaded:false};
}
/* Ink is stored per document: the left pane under qp/gt/er, the mark
   scheme always under qp, so MS notes survive a trip to the grade
   thresholds and back. Record keys match the old format exactly
   (base|qp|paper, base|gt|paper, base|qp|ms), so saved notes from
   before this change still load. Uploads keep their old keys too. */
function annotationRecordKey(identity,k){
  if(!identity.leftType)return identity.key+"|"+k;
  return identity.key+"|"+(k==="ms"?"qp":identity.leftType)+"|"+k;
}
function setInkSaveStatus(msg){
  const el=$("#inkSaveStatus");if(el)el.textContent=msg;
}
const annotationIdb={
  db:null,
  open(){return new Promise(res=>{
    if(!window.indexedDB)return res(null);
    if(this.db)return res(this.db);
    try{
      const rq=indexedDB.open("flyin-annotations",1);
      rq.onupgradeneeded=()=>{rq.result.createObjectStore("annotations",{keyPath:"key"})};
      rq.onsuccess=()=>{this.db=rq.result;res(this.db)};
      rq.onerror=()=>res(null);rq.onblocked=()=>res(null);
    }catch(e){res(null)}
  })},
  async get(key){
    const db=await Promise.race([this.open(),
      new Promise(r=>setTimeout(()=>r(null),1200))]);
    if(!db)throw new Error("IndexedDB unavailable");
    return new Promise((res,rej)=>{
      try{
        const rq=db.transaction("annotations").objectStore("annotations").get(key);
        rq.onsuccess=()=>res(rq.result||null);rq.onerror=()=>rej(rq.error);
      }catch(e){rej(e)}
    });
  },
  async put(record){
    const db=await this.open();
    if(!db)throw new Error("IndexedDB unavailable");
    return new Promise((res,rej)=>{
      try{
        const tx=db.transaction("annotations","readwrite");
        tx.objectStore("annotations").put(record);
        tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error);
      }catch(e){rej(e)}
    });
  },
  async all(){
    const db=await this.open();
    if(!db)throw new Error("IndexedDB unavailable");
    return new Promise((res,rej)=>{
      try{
        const rq=db.transaction("annotations").objectStore("annotations").getAll();
        rq.onsuccess=()=>res(rq.result||[]);rq.onerror=()=>rej(rq.error);
      }catch(e){rej(e)}
    });
  }
};
function annotationFallbackKey(key){return "flyin.ink."+key}
async function readAnnotationRecord(key){
  try{return await annotationIdb.get(key)}
  catch(e){
    try{return JSON.parse(localStorage.getItem(annotationFallbackKey(key))||"null")}
    catch(err){return null}
  }
}
async function writeAnnotationRecord(record){
  try{await annotationIdb.put(record)}
  catch(e){
    localStorage.setItem(annotationFallbackKey(record.key),JSON.stringify(record));
  }
}
function saveAnnotationNow(k,identity,objects){
  identity=identity||annotationDoc;
  const record={key:annotationRecordKey(identity,k),docKey:identity.key,pane:k,
    meta:cloneInk(identity.meta||{}),uploaded:!!identity.uploaded,
    objects:cloneInk(objects||inkState[k].objects),updatedAt:Date.now()};
  setInkSaveStatus("Saving notes on this device…");
  annotationSaveQueue=annotationSaveQueue
    .then(()=>writeAnnotationRecord(record))
    .then(()=>{
      if(annotationDoc.key===identity.key){
        const t=new Date(record.updatedAt);
        setInkSaveStatus("Notes autosaved on this device · "+
          t.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}));
      }
    })
    .catch(()=>setInkSaveStatus("Notes could not be saved on this device"));
  return annotationSaveQueue;
}
function scheduleAnnotationSave(k){
  if(!annotationReady[k])return;
  clearTimeout(annotationSaveTimers[k]);
  setInkSaveStatus("Saving notes on this device…");
  /* The clone + IndexedDB write must never land mid-stroke: at
     55ms after pen-up it fired inside the next word whenever
     writing was fast. It waits for the pen to lift (pagehide /
     document switch still flush immediately). */
  annotationSaveTimers[k]=setTimeout(()=>{
    if(typeof penActive!=="undefined"&&penActive){
      scheduleAnnotationSave(k);return}
    annotationSaveTimers[k]=null;saveAnnotationNow(k);
  },55);
}
function flushAnnotationSaves(){
  ["paper","ms"].forEach(k=>{
    if(annotationSaveTimers[k]){clearTimeout(annotationSaveTimers[k]);
      annotationSaveTimers[k]=null;saveAnnotationNow(k)}
  });
}
async function loadAnnotationPane(k,token,identity){
  const record=await readAnnotationRecord(annotationRecordKey(identity,k));
  /* MS notes written while thresholds/report were open used to save
     under that document; fold them into the one MS record. */
  let legacyMs=[];
  if(k==="ms"&&identity.leftType&&identity.leftType!=="qp"){
    const legacy=await readAnnotationRecord(
      identity.key+"|"+identity.leftType+"|ms").catch(()=>null);
    if(legacy&&Array.isArray(legacy.objects))legacyMs=legacy.objects;
  }
  if(token!==annotationLoadToken||annotationDoc.key!==identity.key||
     (annotationDoc.leftType||null)!==(identity.leftType||null))return;
  const loaded=(record&&Array.isArray(record.objects)?record.objects:[]).slice();
  const loadedIdSet=new Set(loaded.map(o=>o.id));
  legacyMs.forEach(o=>{if(!loadedIdSet.has(o.id))loaded.push(o)});
  const pending=inkState[k].objects;
  const loadedIds=new Set(loaded.map(o=>o.id));
  inkState[k].objects=loaded.concat(pending.filter(o=>!loadedIds.has(o.id)));
  inkState[k].undo=[];inkState[k].redo=[];
  annotationReady[k]=true;
  redrawInk(k);syncUndo();syncDeskMenu();
  if(pending.length||legacyMs.length)scheduleAnnotationSave(k);
  if(loaded.length&&annotationRestoredToastFor!==identity.key){
    annotationRestoredToastFor=identity.key;
    toast("Saved notes restored");
  }
  if(record&&record.updatedAt){
    const t=new Date(record.updatedAt);
    setInkSaveStatus("Notes autosaved on this device · "+
      t.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}));
  }else setInkSaveStatus("Notes autosave on this device");
}
function beginAnnotationSession(identity){
  if(annotationDoc.key===identity.key&&
     (annotationDoc.leftType||null)===(identity.leftType||null)&&
     annotationReady.paper&&annotationReady.ms){
    annotationDoc=identity;redrawInk("paper");redrawInk("ms");return;
  }
  flushAnnotationSaves();
  annotationDoc=identity;
  annotationReady={paper:false,ms:false};
  inkState.paper={objects:[],undo:[],redo:[]};
  inkState.ms={objects:[],undo:[],redo:[]};
  inkSelection={k:activePane||"paper",page:null,ids:new Set()};
  const token=++annotationLoadToken;
  setInkSaveStatus("Loading saved notes…");
  redrawInk("paper");redrawInk("ms");syncUndo();updateSelectionBar();
  loadAnnotationPane("paper",token,identity);
  loadAnnotationPane("ms",token,identity);
}
function snapshotInk(k){return cloneInk(inkState[k].objects)}
function pushInkHistory(k,before){
  inkState[k].undo.push(before);
  if(inkState[k].undo.length>90)inkState[k].undo.shift();
  inkState[k].redo=[];
}
function afterInkChange(k,page){
  if(page)redrawPage(k,page);else redrawInk(k);
  redrawOverlays(k);syncUndo();scheduleAnnotationSave(k);updateSelectionBar();
}
function mutateInk(k,fn,page){
  const before=snapshotInk(k);
  const result=fn();
  if(JSON.stringify(before)!==JSON.stringify(inkState[k].objects)){
    pushInkHistory(k,before);afterInkChange(k,page);
  }
  return result;
}
function commitLiveInk(k,before,page){
  if(JSON.stringify(before)!==JSON.stringify(inkState[k].objects)){
    pushInkHistory(k,before);afterInkChange(k,page);return true;
  }
  redrawPage(k,page);redrawOverlays(k);syncUndo();return false;
}
function undoInk(k,silent){
  k=k||activePane;
  const st=inkState[k];if(!st.undo.length)return;
  st.redo.push(snapshotInk(k));st.objects=st.undo.pop();
  inkSelection.ids.clear();afterInkChange(k);if(!silent)toast("Undo");
}
function redoInk(k){
  k=k||activePane;
  const st=inkState[k];if(!st.redo.length)return;
  st.undo.push(snapshotInk(k));st.objects=st.redo.pop();
  inkSelection.ids.clear();afterInkChange(k);toast("Redo");
}
function clearAllInk(){
  ["paper","ms"].forEach(k=>mutateInk(k,()=>{inkState[k].objects=[]}));
  inkSelection.ids.clear();updateSelectionBar();
}
function syncUndo(){
  const st=inkState[activePane]||inkState.paper;
  const u=$("#undoBtn"),r=$("#redoBtn");
  if(u)u.classList.toggle("dim",!st.undo.length);
  if(r)r.classList.toggle("dim",!st.redo.length);
}
window.addEventListener("pagehide",flushAnnotationSaves);
document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="hidden")flushAnnotationSaves();
});

/* ---------- geometry + rendering ---------- */
function pageAspect(k,page){
  const c=pageInkCanvas(k,page);
  if(c&&c.width&&c.height)return c.height/c.width;
  return 1.414;
}
function physicalPoint(p,aspect){return[p[0],p[1]*aspect]}
function pointDistance(a,b,aspect){
  const dx=a[0]-b[0],dy=(a[1]-b[1])*aspect;
  return Math.hypot(dx,dy);
}
function segmentDistance(p,a,b,aspect){
  const px=p[0],py=p[1]*aspect,ax=a[0],ay=a[1]*aspect,bx=b[0],by=b[1]*aspect;
  const dx=bx-ax,dy=by-ay,len2=dx*dx+dy*dy;
  let t=len2?((px-ax)*dx+(py-ay)*dy)/len2:0;
  t=Math.max(0,Math.min(1,t));
  return Math.hypot(px-(ax+t*dx),py-(ay+t*dy));
}
function rotateXY(x,y,cx,cy,angle,aspect){
  aspect=aspect||1.414;
  const px=x-cx,py=(y-cy)*aspect;
  const cos=Math.cos(angle),sin=Math.sin(angle);
  return[cx+px*cos-py*sin,cy+(px*sin+py*cos)/aspect];
}
function objectBBox(o){
  if(o.points&&o.points.length){
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    o.points.forEach(p=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);
      x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});
    const pad=(o.width||0.004)/2+0.004;
    return{x:x0-pad,y:y0-pad/1.414,w:Math.max(0.008,x1-x0+pad*2),
      h:Math.max(0.008,y1-y0+pad*1.414)};
  }
  if(o.x0!==undefined&&o.x1!==undefined){
    const pad=(o.width||0.004)/2+0.004;
    return{x:Math.min(o.x0,o.x1)-pad,y:Math.min(o.y0,o.y1)-pad/1.414,
      w:Math.max(0.01,Math.abs(o.x1-o.x0)+pad*2),
      h:Math.max(0.01,Math.abs(o.y1-o.y0)+pad*1.414)};
  }
  if(o.kind==="stamp"){
    const s=o.size||0.055;
    return{x:o.x-s/2,y:o.y-s/(2*1.414),w:s,h:s/1.414};
  }
  return{x:o.x||0,y:o.y||0,w:o.w||0.16,h:o.h||0.05};
}
function objectCenter(o){
  const b=objectBBox(o);return[b.x+b.w/2,b.y+b.h/2];
}
function rotatedBBoxCorners(o,aspect){
  const b=objectBBox(o),c=[b.x+b.w/2,b.y+b.h/2],a=o.rotation||0;
  return[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]]
    .map(p=>a?rotateXY(p[0],p[1],c[0],c[1],a,aspect):p);
}
function selectionBBox(k){
  const objs=inkState[k].objects.filter(o=>inkSelection.ids.has(o.id));
  if(!objs.length)return null;
  const aspect=pageAspect(k,inkSelection.page||objs[0].page);
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  objs.forEach(o=>rotatedBBoxCorners(o,aspect).forEach(p=>{
    x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);
    x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}));
  return{x:x0,y:y0,w:x1-x0,h:y1-y0,page:objs[0].page};
}
function pointInPolygon(p,poly){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];
    if(((yi>p[1])!==(yj>p[1]))&&
       p[0]<(xj-xi)*(p[1]-yi)/(yj-yi)+xi)inside=!inside;
  }
  return inside;
}
function pointInObject(o,p,aspect,tolerance){
  tolerance=tolerance===undefined?0.012:tolerance;
  if(o.points&&o.points.length){
    if(o.points.length===1)return pointDistance(p,o.points[0],aspect)<tolerance+(o.width||0)/2;
    for(let i=1;i<o.points.length;i++)
      if(segmentDistance(p,o.points[i-1],o.points[i],aspect)<tolerance+(o.width||0)/2)return true;
    return false;
  }
  if(["line","arrow","ruler"].includes(o.kind))
    return segmentDistance(p,[o.x0,o.y0],[o.x1,o.y1],aspect)<tolerance+(o.width||0)/2;
  const b=objectBBox(o),c=[b.x+b.w/2,b.y+b.h/2];
  let q=p;
  if(o.rotation)q=rotateXY(p[0],p[1],c[0],c[1],-o.rotation,aspect);
  const inside=q[0]>=b.x-tolerance&&q[0]<=b.x+b.w+tolerance&&
    q[1]>=b.y-tolerance/aspect&&q[1]<=b.y+b.h+tolerance/aspect;
  if(!inside)return false;
  if(o.kind==="circle"){
    const dx=(q[0]-c[0])/(b.w/2),dy=(q[1]-c[1])/(b.h/2);
    const d=Math.sqrt(dx*dx+dy*dy);
    return o.fill?d<1.08:Math.abs(d-1)<0.22;
  }
  if(o.kind==="triangle"&&!o.fill){
    const pts=[[c[0],b.y],[b.x,b.y+b.h],[b.x+b.w,b.y+b.h]];
    return pts.some((a,i)=>segmentDistance(q,a,pts[(i+1)%3],aspect)<tolerance);
  }
  return true;
}
function hitObject(k,page,p,aspect){
  const objs=inkState[k].objects;
  for(let i=objs.length-1;i>=0;i--){
    const o=objs[i];
    if(o.page===page&&pointInObject(o,p,aspect))return o;
  }
  return null;
}
function translateObject(o,dx,dy){
  if(o.points)o.points=o.points.map(p=>[p[0]+dx,p[1]+dy,p[2],p[3]]);
  if(o.x0!==undefined){o.x0+=dx;o.x1+=dx;o.y0+=dy;o.y1+=dy}
  if(o.x!==undefined&&o.x0===undefined){o.x+=dx;o.y+=dy}
}
function scaleObject(o,anchor,sx,sy){
  const avg=Math.sqrt(Math.abs(sx*sy))||1;
  if(o.points)o.points=o.points.map(p=>[
    anchor[0]+(p[0]-anchor[0])*sx,
    anchor[1]+(p[1]-anchor[1])*sy,
    p[2]?p[2]*avg:p[2],p[3]]);
  if(o.x0!==undefined){
    o.x0=anchor[0]+(o.x0-anchor[0])*sx;o.x1=anchor[0]+(o.x1-anchor[0])*sx;
    o.y0=anchor[1]+(o.y0-anchor[1])*sy;o.y1=anchor[1]+(o.y1-anchor[1])*sy;
  }else if(o.x!==undefined){
    o.x=anchor[0]+(o.x-anchor[0])*sx;
    o.y=anchor[1]+(o.y-anchor[1])*sy;
    if(o.w)o.w*=Math.abs(sx);if(o.h)o.h*=Math.abs(sy);
  }
  if(o.width)o.width*=avg;
  if(o.fontSize)o.fontSize*=avg;
  if(o.size)o.size*=avg;
}
function rotateObject(o,center,angle,aspect){
  if(o.points)o.points=o.points.map(p=>{
    const q=rotateXY(p[0],p[1],center[0],center[1],angle,aspect);
    return[q[0],q[1],p[2],p[3]]});
  if(o.x0!==undefined){
    const a=rotateXY(o.x0,o.y0,center[0],center[1],angle,aspect);
    const b=rotateXY(o.x1,o.y1,center[0],center[1],angle,aspect);
    o.x0=a[0];o.y0=a[1];o.x1=b[0];o.y1=b[1];
  }else if(o.x!==undefined){
    const c=objectCenter(o);
    const q=rotateXY(c[0],c[1],center[0],center[1],angle,aspect);
    o.x+=q[0]-c[0];o.y+=q[1]-c[1];o.rotation=(o.rotation||0)+angle;
  }
}
function pageInkCanvas(k,page){
  return wrapEl(k).querySelector('.page-ink[data-page="'+page+'"]');
}
function pageLiveCanvas(k,page,create){
  const ink=pageInkCanvas(k,page);if(!ink)return null;
  let live=ink.parentElement.querySelector(".page-live");
  if(!live&&create){
    live=document.createElement("canvas");
    live.className="page-live";live.dataset.page=page;
    live.setAttribute("aria-hidden","true");
    ink.parentElement.appendChild(live);
  }
  return live;
}
function sizeInk(k){
  wrapEl(k).querySelectorAll(".page-ink").forEach(c=>{
    const page=+c.dataset.page;
    const w=c.parentElement.offsetWidth,h=c.parentElement.offsetHeight;
    if(!w||!h)return;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const bw=Math.round(w*dpr),bh=Math.round(h*dpr);
    const live=pageLiveCanvas(k,page,true);
    if(c.width!==bw||c.height!==bh){
      c.width=bw;c.height=bh;
      if(live){live.width=bw;live.height=bh}
      redrawPage(k,page);redrawOverlay(k,page);
    }else if(live&&(live.width!==bw||live.height!==bh)){
      live.width=bw;live.height=bh;redrawOverlay(k,page);
    }
  });
}
function roundedRectPath(ctx,x,y,w,h,r){
  r=Math.min(r,w/2,h/2);
  ctx.beginPath();
  ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
function wrapCanvasText(ctx,text,maxWidth){
  const lines=[];
  String(text||"").split("\n").forEach(paragraph=>{
    const words=paragraph.split(/\s+/).filter(Boolean);
    if(!words.length){lines.push("");return}
    let line=words[0];
    words.slice(1).forEach(word=>{
      const next=line+" "+word;
      if(ctx.measureText(next).width>maxWidth&&line){lines.push(line);line=word}
      else line=next;
    });
    lines.push(line);
  });
  return lines;
}
function drawStamp(ctx,o,W,H){
  const x=o.x*W,y=o.y*H,s=(o.size||0.055)*W;
  ctx.save();ctx.translate(x,y);ctx.rotate(o.rotation||0);
  ctx.globalAlpha=o.opacity===undefined?1:o.opacity;
  ctx.strokeStyle=o.color;ctx.fillStyle=o.color;ctx.lineWidth=Math.max(2,s*0.09);
  ctx.lineCap="round";ctx.lineJoin="round";
  ctx.beginPath();ctx.arc(0,0,s/2,0,Math.PI*2);
  ctx.globalAlpha*=0.14;ctx.fill();ctx.globalAlpha=o.opacity===undefined?1:o.opacity;
  ctx.stroke();
  ctx.beginPath();
  if(o.stamp==="cross"){
    ctx.moveTo(-s*.22,-s*.22);ctx.lineTo(s*.22,s*.22);
    ctx.moveTo(s*.22,-s*.22);ctx.lineTo(-s*.22,s*.22);ctx.stroke();
  }else if(o.stamp==="star"){
    for(let i=0;i<10;i++){
      const r=i%2?s*.16:s*.34,a=-Math.PI/2+i*Math.PI/5;
      const px=Math.cos(a)*r,py=Math.sin(a)*r;
      i?ctx.lineTo(px,py):ctx.moveTo(px,py);
    }
    ctx.closePath();ctx.fill();
  }else if(o.stamp==="question"){
    ctx.font="900 "+Math.round(s*.58)+"px Archivo,sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("?",0,s*.03);
  }else{
    ctx.moveTo(-s*.28,0);ctx.lineTo(-s*.08,s*.22);ctx.lineTo(s*.3,-s*.26);ctx.stroke();
  }
  ctx.restore();
}
function drawQmark(ctx,o,W,H){
  const b=objectBBox(o),x=b.x*W,y=b.y*H,w=b.w*W,h=b.h*H;
  const colors={bookmark:"#0891c9",needs:"#e11d63",done:"#0a8a4d"};
  const color=colors[o.status]||colors.bookmark;
  ctx.save();
  ctx.translate(x+w/2,y+h/2);ctx.rotate(o.rotation||0);ctx.translate(-w/2,-h/2);
  ctx.shadowColor="rgba(0,0,0,.22)";ctx.shadowBlur=Math.max(3,W*.006);
  roundedRectPath(ctx,0,0,w,h,h/2);ctx.fillStyle=color;ctx.fill();
  ctx.shadowBlur=0;ctx.fillStyle="#fff";
  ctx.font="800 "+Math.max(10,Math.round(h*.42))+"px Archivo,sans-serif";
  ctx.textBaseline="middle";
  const icon=o.status==="done"?"✓":o.status==="needs"?"!":"◆";
  const label=(o.label||"Question").slice(0,22);
  ctx.fillText(icon+"  "+label,h*.34,h*.53,w-h*.55);
  if(o.note){ctx.beginPath();ctx.arc(w-h*.28,h*.28,Math.max(2.5,h*.1),0,Math.PI*2);
    ctx.fillStyle="#ffd02e";ctx.fill()}
  ctx.restore();
}
function drawRuler(ctx,o,W,H){
  const x0=o.x0*W,y0=o.y0*H,x1=o.x1*W,y1=o.y1*H;
  const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy);
  if(len<2)return;
  const angle=Math.atan2(dy,dx);
  const aspect=H/W;
  const pageWidthCm=aspect>=1?21:29.7;
  const cm=len/W*pageWidthCm;
  const band=Math.max(18,(o.width||0.032)*W);
  ctx.save();ctx.translate(x0,y0);ctx.rotate(angle);
  ctx.globalAlpha=o.opacity===undefined?1:o.opacity;
  ctx.fillStyle="rgba(255,208,46,.72)";
  ctx.strokeStyle="rgba(21,28,54,.72)";ctx.lineWidth=Math.max(1,W*.0015);
  roundedRectPath(ctx,0,-band/2,len,band,Math.min(8,band/3));ctx.fill();ctx.stroke();
  ctx.strokeStyle="rgba(21,28,54,.82)";ctx.fillStyle="#151c36";
  ctx.font="700 "+Math.max(8,Math.round(band*.34))+"px IBM Plex Mono,monospace";
  ctx.textAlign="center";
  const pxPerCm=W/pageWidthCm;
  for(let c=0;c<=Math.floor(cm);c++){
    const x=c*pxPerCm,tick=c%5===0?band*.42:band*.24;
    ctx.beginPath();ctx.moveTo(x,-band/2);ctx.lineTo(x,-band/2+tick);ctx.stroke();
    if(c%5===0&&c>0)ctx.fillText(String(c),x,band*.34);
  }
  ctx.restore();
  const deg=Math.round(((angle*180/Math.PI)+360)%360);
  const label=cm.toFixed(1)+" cm · "+deg+"°";
  ctx.save();
  ctx.font="800 "+Math.max(11,Math.round(W*.018))+"px IBM Plex Mono,monospace";
  const tw=ctx.measureText(label).width+18,th=Math.max(24,W*.034);
  const lx=Math.max(4,Math.min(W-tw-4,(x0+x1)/2-tw/2));
  const ly=Math.max(4,Math.min(H-th-4,(y0+y1)/2-th-14));
  roundedRectPath(ctx,lx,ly,tw,th,th/2);
  ctx.fillStyle="rgba(18,19,24,.94)";ctx.fill();
  ctx.strokeStyle="rgba(103,232,249,.75)";ctx.stroke();
  ctx.fillStyle="#fff";ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.fillText(label,lx+tw/2,ly+th/2+1);
  ctx.restore();
}
/* Prototype ink renderer (the approved handwriting test sheet, moved
   into the desk): a near-uniform pen laid down segment by segment.
   Each new point draws ONE midpoint quadratic segment and is never
   redrawn; finish() adds only a round cap at the last point received
   while the pen was down — no tail, no catch-up line on lift.
   Points stay in the existing stored format [x,y,width,alpha] in
   page-relative coordinates, so old notes render through this same
   replay and need no migration. Live drawing and replay share this
   renderer, so the ink on pen-up is the ink that was under the tip. */
function makeInkRenderer(ctx,o,W,H,offsetX,offsetY,alphaMul,widthScale){
  let prev=null,lastMid=null;
  ctx.strokeStyle=o.color;ctx.fillStyle=o.color;
  ctx.lineCap="round";ctx.lineJoin="round";
  const baseAlpha=(o.opacity===undefined?1:o.opacity)*(alphaMul===undefined?1:alphaMul);
  const ws=widthScale===undefined?1:widthScale;
  const ox=offsetX||0,oy=offsetY||0;
  const ptAlpha=p=>baseAlpha*(p[3]===undefined?1:p[3]);
  const ptWidth=p=>Math.max(.7,(p[2]||o.width||.003)*W*ws);
  return{
    add(p){
      const x=p[0]*W+ox,y=p[1]*H+oy;
      if(!prev){
        ctx.globalAlpha=ptAlpha(p);
        ctx.beginPath();ctx.arc(x,y,ptWidth(p)/2,0,Math.PI*2);ctx.fill();
        prev=p;lastMid=[x,y];return;
      }
      const px=prev[0]*W+ox,py=prev[1]*H+oy;
      const mid=[(px+x)/2,(py+y)/2];
      ctx.globalAlpha=(ptAlpha(prev)+ptAlpha(p))/2;
      ctx.lineWidth=(ptWidth(prev)+ptWidth(p))/2;
      ctx.beginPath();
      ctx.moveTo(lastMid[0],lastMid[1]);
      ctx.quadraticCurveTo(px,py,mid[0],mid[1]);
      ctx.stroke();
      lastMid=mid;prev=p;
    },
    finish(){
      if(!prev)return;
      /* Round cap at the last down point only. On a fast slash that
         point can sit far past the drawn ink; there the cap would
         detach into a stray dot, so the stroke ends where drawn. */
      const r=ptWidth(prev)/2;
      const dx=prev[0]*W+ox-lastMid[0],dy=prev[1]*H+oy-lastMid[1];
      if(dx*dx+dy*dy>4*r*r)return;
      ctx.globalAlpha=ptAlpha(prev);
      ctx.beginPath();ctx.arc(prev[0]*W+ox,prev[1]*H+oy,r,0,Math.PI*2);ctx.fill();
    }
  };
}
function drawFreehand(ctx,o,W,H){
  const pts=o.points||[];if(!pts.length)return;
  const baseAlpha=o.opacity===undefined?1:o.opacity;
  ctx.save();ctx.lineCap="round";ctx.lineJoin="round";
  if(o.kind==="eraser")ctx.globalCompositeOperation="destination-out";
  if(o.kind==="pencil"||o.style==="pencil"){
    const grain=Math.max(.7,W*.0011);
    [[0,0,.72,1],[grain,-grain*.55,.28,.72],[-grain*.8,grain*.7,.22,.58]]
    .forEach(([ox,oy,a,ws])=>{
      const r=makeInkRenderer(ctx,o,W,H,ox,oy,a,ws);
      pts.forEach(p=>r.add(p));r.finish();
    });
    ctx.fillStyle=o.color;
    pts.forEach((p,i)=>{
      if(i%2)return;
      const seed=Math.sin(i*127.1+(o.id?o.id.length:7)*311.7)*43758.5453;
      const frac=seed-Math.floor(seed);
      ctx.globalAlpha=baseAlpha*.16;
      ctx.beginPath();
      ctx.arc(p[0]*W+(frac-.5)*grain*3,p[1]*H+(frac-.35)*grain*2,
        Math.max(.45,grain*.55),0,Math.PI*2);ctx.fill();
    });
  }else{
    const r=makeInkRenderer(ctx,o,W,H);
    pts.forEach(p=>r.add(p));r.finish();
  }
  ctx.restore();
}
function drawObject(ctx,o,W,H){
  if(!o)return;
  if(o.kind==="stamp"){drawStamp(ctx,o,W,H);return}
  if(o.kind==="qmark"){drawQmark(ctx,o,W,H);return}
  if(o.kind==="ruler"){drawRuler(ctx,o,W,H);return}
  if(o.points){drawFreehand(ctx,o,W,H);return}
  const X=x=>x*W,Y=y=>y*H;
  ctx.save();ctx.lineCap="round";ctx.lineJoin="round";
  ctx.globalAlpha=o.opacity===undefined?1:o.opacity;
  if(o.kind==="text"||o.kind==="sticky"){
    const b=objectBBox(o),x=X(b.x),y=Y(b.y),w=b.w*W,h=b.h*H;
    ctx.translate(x+w/2,y+h/2);ctx.rotate(o.rotation||0);ctx.translate(-w/2,-h/2);
    if(o.kind==="sticky"){
      ctx.shadowColor="rgba(0,0,0,.24)";ctx.shadowBlur=Math.max(4,W*.008);
      roundedRectPath(ctx,0,0,w,h,Math.max(5,W*.01));
      ctx.fillStyle=o.bg||"#ffd02e";ctx.fill();ctx.shadowBlur=0;
      ctx.beginPath();ctx.moveTo(w-Math.min(22,w*.14),h);
      ctx.lineTo(w,h-Math.min(22,h*.2));ctx.lineTo(w,h);ctx.closePath();
      ctx.fillStyle="rgba(0,0,0,.13)";ctx.fill();
    }
    const pad=o.kind==="sticky"?Math.max(8,W*.014):2;
    const fontPx=Math.max(10,(o.fontSize||0.026)*W);
    ctx.fillStyle=o.kind==="sticky"?"#151c36":o.color;
    ctx.font=(o.kind==="sticky"?"700 ":"800 ")+Math.round(fontPx)+"px Archivo,sans-serif";
    ctx.textBaseline="top";
    const lines=wrapCanvasText(ctx,o.text||"",Math.max(20,w-pad*2));
    lines.slice(0,Math.max(1,Math.floor((h-pad*1.4)/(fontPx*1.28))))
      .forEach((line,i)=>ctx.fillText(line,pad,pad+i*fontPx*1.28));
    ctx.restore();return;
  }
  if(o.kind==="image"){
    const b=objectBBox(o),x=X(b.x),y=Y(b.y),w=b.w*W,h=b.h*H;
    ctx.translate(x+w/2,y+h/2);ctx.rotate(o.rotation||0);ctx.translate(-w/2,-h/2);
    let img=inkImageCache.get(o.src);
    if(!img){
      img=new Image();img.src=o.src;inkImageCache.set(o.src,img);
      img.onload=()=>{redrawInk("paper");redrawInk("ms")};
    }
    roundedRectPath(ctx,0,0,w,h,Math.max(4,W*.008));ctx.clip();
    if(img.complete&&img.naturalWidth)ctx.drawImage(img,0,0,w,h);
    else{ctx.fillStyle="rgba(8,145,201,.16)";ctx.fillRect(0,0,w,h)}
    ctx.restore();return;
  }
  ctx.strokeStyle=o.color;ctx.fillStyle=o.color;
  ctx.lineWidth=Math.max(1,(o.width||0.004)*W);
  const b=objectBBox(o);
  if(["rect","circle","triangle"].includes(o.kind)){
    const x=X(Math.min(o.x0,o.x1)),y=Y(Math.min(o.y0,o.y1));
    const w=Math.abs(X(o.x1)-X(o.x0)),h=Math.abs(Y(o.y1)-Y(o.y0));
    ctx.translate(x+w/2,y+h/2);ctx.rotate(o.rotation||0);ctx.translate(-w/2,-h/2);
    ctx.beginPath();
    if(o.kind==="rect")roundedRectPath(ctx,0,0,w,h,Math.min(8,w*.04,h*.04));
    else if(o.kind==="circle")ctx.ellipse(w/2,h/2,w/2,h/2,0,0,Math.PI*2);
    else{ctx.moveTo(w/2,0);ctx.lineTo(0,h);ctx.lineTo(w,h);ctx.closePath()}
    if(o.fill){ctx.save();ctx.globalAlpha*=0.18;ctx.fill();ctx.restore()}
    ctx.stroke();ctx.restore();return;
  }
  ctx.beginPath();
  ctx.moveTo(X(o.x0),Y(o.y0));ctx.lineTo(X(o.x1),Y(o.y1));ctx.stroke();
  if(o.kind==="arrow"){
    const a=Math.atan2(Y(o.y1)-Y(o.y0),X(o.x1)-X(o.x0));
    const head=Math.max(10,(o.width||0.004)*W*4.6);
    ctx.beginPath();
    ctx.moveTo(X(o.x1),Y(o.y1));
    ctx.lineTo(X(o.x1)-head*Math.cos(a-.45),Y(o.y1)-head*Math.sin(a-.45));
    ctx.moveTo(X(o.x1),Y(o.y1));
    ctx.lineTo(X(o.x1)-head*Math.cos(a+.45),Y(o.y1)-head*Math.sin(a+.45));
    ctx.stroke();
  }
  ctx.restore();
}
let overlayState={k:null,page:null,live:null,lasso:null,transformIds:null};
function redrawPage(k,page){
  const c=pageInkCanvas(k,page);if(!c||!c.width)return;
  const ctx=c.getContext("2d");
  ctx.clearRect(0,0,c.width,c.height);
  inkState[k].objects.forEach(o=>{
    if(o.page!==page)return;
    if(overlayState.k===k&&overlayState.page===page&&overlayState.transformIds&&
       overlayState.transformIds.has(o.id))return;
    drawObject(ctx,o,c.width,c.height);
  });
}
function redrawInk(k){
  wrapEl(k).querySelectorAll(".page-ink").forEach(c=>redrawPage(k,+c.dataset.page));
}
function redrawOverlay(k,page){
  const live=pageLiveCanvas(k,page,false);
  if(!live||!live.width)return;
  const ctx=live.getContext("2d"),W=live.width,H=live.height;
  ctx.clearRect(0,0,W,H);
  if(overlayState.k===k&&overlayState.page===page){
    if(overlayState.transformIds){
      inkState[k].objects.forEach(o=>{
        if(o.page===page&&overlayState.transformIds.has(o.id))drawObject(ctx,o,W,H)});
    }
    if(overlayState.live){
      const o=overlayState.live;
      if(o.kind==="eraser"&&o.points){
        drawObject(ctx,Object.assign({},o,{kind:"pen",color:"rgba(8,145,201,.42)",
          opacity:1}),W,H);
      }else drawObject(ctx,o,W,H);
    }
    if(overlayState.lasso&&overlayState.lasso.length>1){
      ctx.save();ctx.strokeStyle="#0891c9";ctx.fillStyle="rgba(34,211,238,.13)";
      ctx.lineWidth=Math.max(1.5,W*.002);ctx.setLineDash([7,5]);
      ctx.beginPath();
      overlayState.lasso.forEach((p,i)=>i?ctx.lineTo(p[0]*W,p[1]*H):ctx.moveTo(p[0]*W,p[1]*H));
      ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
    }
  }
  if(tool==="select"&&inkSelection.k===k&&inkSelection.page===page&&inkSelection.ids.size){
    const b=selectionBBox(k);if(!b)return;
    const x=b.x*W,y=b.y*H,w=b.w*W,h=b.h*H;
    ctx.save();ctx.strokeStyle="#0891c9";ctx.lineWidth=Math.max(1.6,W*.0022);
    ctx.setLineDash([8,5]);ctx.strokeRect(x,y,w,h);ctx.setLineDash([]);
    ctx.fillStyle="#fff";
    [[x,y],[x+w,y],[x+w,y+h],[x,y+h]].forEach(p=>{
      const s=Math.max(11,W*.016);
      roundedRectPath(ctx,p[0]-s/2,p[1]-s/2,s,s,3);ctx.fill();ctx.stroke();
    });
    const rx=x+w/2,ry=y-Math.max(30,H*.035);
    ctx.beginPath();ctx.moveTo(rx,y);ctx.lineTo(rx,ry);ctx.stroke();
    ctx.beginPath();ctx.arc(rx,ry,Math.max(8,W*.012),0,Math.PI*2);
    ctx.fill();ctx.stroke();
    ctx.fillStyle="#0891c9";ctx.font="900 "+Math.max(10,W*.014)+"px Archivo,sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("↻",rx,ry+1);
    ctx.restore();
  }
}
function redrawOverlays(k){
  wrapEl(k).querySelectorAll(".page-live").forEach(c=>redrawOverlay(k,+c.dataset.page));
}
function clearOverlay(){
  const old=overlayState;
  overlayState={k:null,page:null,live:null,lasso:null,transformIds:null};
  if(old.k&&old.page){
    /* live ink sits on its own canvas: clearing it needs no full
       page redraw (that redraw delayed the next stroke). Only a
       transform hid objects from the ink canvas and needs one. */
    if(old.transformIds)redrawPage(old.k,old.page);
    redrawOverlay(old.k,old.page);
  }
}

/* ---------- toolbar, quick options + hold-for-settings ---------- */
const SHAPE_ICONS={
  line:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 19 19 5"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 18.5 5.5M10 5h8.5v8.5"/></svg>',
  ruler:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 14-14 4 4L7 21l-4-4Z"/><path d="m8 16 2 2M11 13l2 2M14 10l2 2M17 7l2 2"/></svg>',
  rect:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="6.5" width="16" height="11" rx="1.5"/></svg>',
  circle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="7.5"/></svg>',
  triangle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 4 21 20H3Z"/></svg>',
  text:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 6V4.5h14V6M12 4.5V19m-3.5 0h7"/></svg>',
  sticky:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M5 3h14v11l-5 7H5Z"/><path d="M19 14h-5v7"/></svg>',
  stamp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/><path d="M4 21h16"/></svg>',
  image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="m5 18 5-5 3 3 2.5-2.5L20 18"/></svg>',
  qmark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4Z"/><path d="m9.5 8 2 2 3.5-4"/></svg>'};
const SHAPE_LABELS={line:"Line",arrow:"Arrow",rect:"Rectangle",circle:"Circle",
  triangle:"Triangle",ruler:"Ruler + measurement",text:"Text box",sticky:"Sticky note",
  stamp:"Stamp",image:"Insert image",qmark:"Question marker"};
const TUNE_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
function currentToolSettings(){
  if(tool==="pen")return inkSettings.pen;
  if(tool==="pencil")return inkSettings.pencil;
  if(tool==="highlighter")return inkSettings.highlighter;
  if(tool==="shapes")return inkSettings.shapes;
  if(tool==="eraser")return inkSettings.eraser;
  if(tool==="select")return inkSettings.select;
  return inkSettings.pen;
}
function uniqueColors(list){return[...new Set(list.filter(Boolean).map(c=>String(c).toLowerCase()))]}
function colorDots(colors,current,group,translucent){
  return uniqueColors(colors).map(c=>'<button class="color-dot'+
    (String(current).toLowerCase()===c?" on":"")+'" data-color-group="'+group+
    '" data-color="'+c+'" style="background:'+c+(translucent?";opacity:.78":"")+
    '" aria-label="Colour '+c+'" title="'+c+'"></button>').join("");
}
function quickColorHTML(group,current,palette,translucent){
  const colours=uniqueColors([...(inkSettings.favouriteColors||[]),
    ...(inkSettings.recentColors||[]),...palette]).slice(0,6);
  const fav=(inkSettings.favouriteColors||[]).includes(String(current).toLowerCase());
  return colorDots(colours,current,group,translucent)+
    '<label class="custom-color" title="Custom colour" aria-label="Custom colour">'+
    '<input type="color" data-custom-color="'+group+'" value="'+esc(current)+'"><span>+</span></label>'+
    '<button class="tool mini-tool'+(fav?" on":"")+'" data-favourite-color="1" '+
    'title="Favourite this colour" aria-label="Favourite this colour">'+
    '<svg viewBox="0 0 24 24" fill="'+(fav?"currentColor":"none")+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z"/></svg></button>';
}
function sizeDots(values,current,attr){
  return values.map((v,i)=>{
    const on=Math.abs(v-current)<Math.max(.4,Math.abs(values[1]-values[0])*.34);
    const px=5+i*5;
    return '<button class="size-dot'+(on?" on":"")+'" data-'+attr+'="'+v+
      '" aria-label="Size '+v+'"><i style="width:'+px+'px;height:'+px+'px"></i></button>';
  }).join("");
}
function presetHTML(){
  if(tool!=="pen"&&tool!=="pencil")return"";
  const presets=(inkSettings.presets||[]).filter(p=>p.tool===tool);
  if(!presets.length)return"";
  return '<span class="sep"></span>'+presets.map((p,i)=>
    '<button class="preset-chip" data-preset="'+i+'" title="Apply preset">'+
    '<i style="background:'+esc(p.color)+'"></i>'+esc(p.name)+'</button>').join("");
}
function renderToolOptions(){
  const box=$("#toolOptions");let html="";
  if(tool==="pen"||tool==="pencil"){
    const s=currentToolSettings();
    html='<span class="sep"></span>'+quickColorHTML(tool,s.color,PEN_COLORS)+
      '<span class="sep"></span>'+sizeDots([1.8,3,5.5],s.thickness,"thickness")+
      presetHTML();
  }else if(tool==="highlighter"){
    const s=inkSettings.highlighter;
    html='<span class="sep"></span>'+quickColorHTML("highlighter",s.color,HL_COLORS,true)+
      '<span class="sep"></span>'+sizeDots([14,26,42],s.thickness,"thickness");
  }else if(tool==="shapes"){
    html='<span class="sep"></span>'+Object.keys(SHAPE_ICONS).map(t=>
      '<button class="tool shape-tool'+(t===shapeType?" on":"")+'" data-shape="'+t+
      '" aria-label="'+SHAPE_LABELS[t]+'" title="'+SHAPE_LABELS[t]+'">'+SHAPE_ICONS[t]+'</button>').join("")+
      '<span class="sep"></span>'+quickColorHTML("shapes",inkSettings.shapes.color,PEN_COLORS)+
      '<span class="sep"></span>'+sizeDots([2.2,3.6,6.5],inkSettings.shapes.thickness,"thickness")+
      (shapeType==="stamp"?
        '<span class="sep"></span><div class="mini-seg" role="group" aria-label="Stamp type">'+
        [["tick","✓"],["cross","×"],["star","★"],["question","?"]].map(([id,label])=>
          '<button data-stamp-type="'+id+'" class="'+
          (inkSettings.stamp===id?"on":"")+'" aria-label="'+id+' stamp">'+label+'</button>').join("")+'</div>':
       shapeType==="sticky"?
        '<span class="sep"></span>'+colorDots(STICKY_COLORS,inkSettings.stickyColor,"sticky"):
       shapeType==="ruler"?
        '<span class="option-label">Drag to measure</span>':"");
  }else if(tool==="eraser"){
    const s=inkSettings.eraser;
    html='<span class="sep"></span><div class="mini-seg" role="group" aria-label="Eraser mode">'+
      '<button data-eraser-mode="stroke" class="'+(s.mode==="stroke"?"on":"")+'">Stroke</button>'+
      '<button data-eraser-mode="pixel" class="'+(s.mode==="pixel"?"on":"")+'">Pixel</button></div>'+
      '<span class="sep"></span>'+sizeDots([16,34,62],s.size,"eraser-size");
  }else if(tool==="select"){
    const s=inkSettings.select;
    html='<span class="sep"></span><div class="mini-seg" role="group" aria-label="Selection mode">'+
      '<button data-select-mode="lasso" class="'+(s.mode==="lasso"?"on":"")+'">Lasso</button>'+
      '<button data-select-mode="object" class="'+(s.mode==="object"?"on":"")+'">Object</button></div>'+
      (inkClipboard.length?'<button class="preset-chip" data-paste-ink="1">Paste</button>':"");
  }
  box.innerHTML=html;
  /* two dock states only: small pill, or pill expanded in place
     with this tool's colours/sizes — the dock sizes itself to fit,
     nothing scrolls sideways and nothing is clipped */
  $("#dockOptions").hidden=!optionsOpen;
  $("#deskToolbar").classList.toggle("expanded",optionsOpen);
}
function showToolHint(message,ms){
  const hint=$("#toolHint");
  if(message)hint.textContent=message;
  hint.classList.add("show");
  clearTimeout(showToolHint.timer);
  showToolHint.timer=setTimeout(()=>hint.classList.remove("show"),ms||3000);
}
function setTool(t,keepOptions){
  tool=t;
  if(t!=="select")clearSelection();
  if(!keepOptions)optionsOpen=t!=="hand";
  $$("#deskToolbar .tool[data-tool]").forEach(b=>b.classList.toggle("on",b.dataset.tool===t));
  $("#panes").dataset.tool=t;
  $$(".pane-scroll").forEach(sc=>sc.classList.toggle("hand",t==="hand"));
  renderToolOptions();
  updateSelectionBar();
}
function rememberColor(color){
  color=String(color).toLowerCase();
  inkSettings.recentColors=uniqueColors([color,...(inkSettings.recentColors||[])]).slice(0,6);
}
function setToolColor(group,color){
  color=String(color).toLowerCase();
  if(group==="highlighter")inkSettings.highlighter.color=color;
  else if(group==="sticky")inkSettings.stickyColor=color;
  else if(group==="shapes")inkSettings.shapes.color=color;
  else if(group==="pencil")inkSettings.pencil.color=color;
  else inkSettings.pen.color=color;
  rememberColor(color);saveInkSettings();renderToolOptions();
}
$("#toolOptions").addEventListener("click",e=>{
  const open=e.target.closest("[data-open-settings]");
  if(open){openToolSettings(tool);return}
  const fav=e.target.closest("[data-favourite-color]");
  if(fav){
    const color=String(currentToolSettings().color).toLowerCase();
    const list=inkSettings.favouriteColors||[];
    inkSettings.favouriteColors=list.includes(color)?
      list.filter(c=>c!==color):uniqueColors([color,...list]).slice(0,10);
    saveInkSettings();renderToolOptions();
    toast(list.includes(color)?"Colour removed from favourites":"Colour added to favourites");
    return;
  }
  const c=e.target.closest("[data-color]");
  if(c){setToolColor(c.dataset.colorGroup,c.dataset.color);return}
  const th=e.target.closest("[data-thickness]");
  if(th){currentToolSettings().thickness=+th.dataset.thickness;
    saveInkSettings();renderToolOptions();return}
  const es=e.target.closest("[data-eraser-size]");
  if(es){inkSettings.eraser.size=+es.dataset.eraserSize;
    saveInkSettings();renderToolOptions();return}
  const em=e.target.closest("[data-eraser-mode]");
  if(em){inkSettings.eraser.mode=em.dataset.eraserMode;
    saveInkSettings();renderToolOptions();return}
  const sm=e.target.closest("[data-select-mode]");
  if(sm){inkSettings.select.mode=sm.dataset.selectMode;
    saveInkSettings();renderToolOptions();return}
  const preset=e.target.closest("[data-preset]");
  if(preset){
    const list=(inkSettings.presets||[]).filter(p=>p.tool===tool);
    const p=list[+preset.dataset.preset];
    if(p){Object.assign(currentToolSettings(),cloneInk(p.settings));
      saveInkSettings();renderToolOptions();toast(p.name+" applied")}
    return;
  }
  if(e.target.closest("[data-paste-ink]")){pasteInk();return}
  const stamp=e.target.closest("[data-stamp-type]");
  if(stamp){inkSettings.stamp=stamp.dataset.stampType;
    saveInkSettings();renderToolOptions();return}
  const sh=e.target.closest("[data-shape]");
  if(sh){
    shapeType=sh.dataset.shape;renderToolOptions();
    if(shapeType==="image")chooseInkImage(null);
  }
});
$("#toolOptions").addEventListener("input",e=>{
  const custom=e.target.closest("[data-custom-color]");
  if(custom)setToolColor(custom.dataset.customColor,custom.value);
});
let suppressToolClickUntil=0;
$$("#deskToolbar .tool[data-tool]").forEach(btn=>{
  let holdTimer=null,held=false,startX=0,startY=0;
  btn.addEventListener("pointerdown",e=>{
    held=false;startX=e.clientX;startY=e.clientY;
    clearTimeout(holdTimer);
    holdTimer=setTimeout(()=>{
      held=true;suppressToolClickUntil=Date.now()+700;
      setTool(btn.dataset.tool,true);
      openToolSettings(btn.dataset.tool);
      if(navigator.vibrate)navigator.vibrate(8);
    },460);
  });
  btn.addEventListener("pointermove",e=>{
    if(Math.hypot(e.clientX-startX,e.clientY-startY)>12)clearTimeout(holdTimer);
  });
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>
    btn.addEventListener(ev,()=>clearTimeout(holdTimer)));
  btn.addEventListener("contextmenu",e=>e.preventDefault());
  btn.addEventListener("click",()=>{
    if(held||Date.now()<suppressToolClickUntil){held=false;return}
    const t=btn.dataset.tool;
    closeToolSettings();
    if(t===tool&&["pen","pencil","highlighter","shapes","eraser","select"].includes(t)){
      optionsOpen=!optionsOpen;renderToolOptions();return;
    }
    setTool(t);
  });
});
function sliderRow(label,key,min,max,step,value,unit){
  return '<label class="setting-row"><span>'+label+' <b data-setting-value="'+key+'">'+
    value+unit+'</b></span><input type="range" min="'+min+'" max="'+max+'" step="'+step+
    '" value="'+value+'" data-setting="'+key+'" aria-label="'+label+'"></label>';
}
function toggleRow(label,key,on){
  return '<label class="setting-toggle"><span>'+label+'</span>'+
    '<input type="checkbox" data-setting-toggle="'+key+'" aria-label="'+label+'"'+(on?" checked":"")+'></label>';
}
function segmentedRow(label,key,options,current){
  return '<div class="setting-block"><span class="setting-label">'+label+'</span>'+
    '<div class="setting-seg">'+options.map(o=>
      '<button type="button" data-setting-seg="'+key+'" data-value="'+o[0]+'" class="'+
      (current===o[0]?"on":"")+'">'+o[1]+'</button>').join("")+'</div></div>';
}
function toolbarSettingsHTML(){
  const hideable=[["pencil","Pencil"],["highlighter","Highlighter"],
    ["shapes","Shapes"],["select","Select"],["eraser","Eraser"]];
  return '<div class="settings-divider"></div><h4>Dock</h4>'+
    '<div class="setting-block"><span class="setting-label">Show tools</span>'+
    '<div class="tool-visibility">'+hideable.map(([id,label])=>
      '<label><input type="checkbox" data-tool-visible="'+id+'" aria-label="Show '+label+' tool"'+
      ((inkSettings.hiddenTools||[]).includes(id)?"":" checked")+'>'+label+'</label>').join("")+
    '</div></div>';
}
let settingsTool="pen";
function openToolSettings(t){
  settingsTool=t||tool;
  $("#selectionBar").hidden=true;
  const box=$("#toolSettings");
  const previousScroll=box.hidden?0:box.scrollTop;
  const titles={hand:"Dock settings",pen:"Pen settings",pencil:"Pencil settings",
    highlighter:"Highlighter settings",shapes:"Shape settings",
    eraser:"Eraser settings",select:"Selection settings"};
  let body="";
  if(settingsTool==="pen"||settingsTool==="pencil"||settingsTool==="highlighter"){
    const s=inkSettings[settingsTool];
    if(settingsTool==="pen")
      body+=segmentedRow("Pen style","style",
        [["fountain","Fountain"],["ballpoint","Ballpoint"],["brush","Brush"],["marker","Marker"]],s.style);
    body+=sliderRow("Stabilizer","stabilizer",0,40,1,s.stabilizer,"");
    body+=sliderRow("Thickness","thickness",
      settingsTool==="highlighter"?8:1,settingsTool==="highlighter"?60:14,.2,s.thickness,"");
    body+=sliderRow("Opacity","opacity",10,100,1,s.opacity,"%");
    body+=toggleRow("Pressure sensitivity","pressure",s.pressure);
    body+=sliderRow("Pressure strength","pressureSensitivity",0,90,1,s.pressureSensitivity,"%");
    if(settingsTool==="pencil")body+=toggleRow("Tilt shading + texture","tilt",s.tilt);
    if(settingsTool!=="highlighter")
      body+=toggleRow("Hold still to snap shapes","snap",s.snap);
    body+='<div class="preset-save"><input id="presetName" maxlength="24" '+
      'placeholder="Preset name" aria-label="Preset name">'+
      '<button type="button" data-save-preset="1">Save preset</button></div>';
    const presets=(inkSettings.presets||[]).filter(p=>p.tool===settingsTool);
    if(presets.length)body+='<div class="preset-list">'+presets.map((p,i)=>
      '<span><button type="button" data-apply-preset="'+i+'"><i style="background:'+
      esc(p.color)+'"></i>'+esc(p.name)+'</button>'+
      '<button type="button" data-delete-preset="'+i+'" aria-label="Delete '+esc(p.name)+'">×</button></span>').join("")+'</div>';
  }else if(settingsTool==="shapes"){
    const s=inkSettings.shapes;
    body+=sliderRow("Thickness","thickness",1,14,.2,s.thickness,"");
    body+=sliderRow("Opacity","opacity",10,100,1,s.opacity,"%");
    body+=toggleRow("Fill shapes lightly","fill",s.fill);
    body+='<p class="settings-note">Ruler is in Shapes. Drag it across a diagram for centimetres and angle.</p>';
  }else if(settingsTool==="eraser"){
    const s=inkSettings.eraser;
    body+=segmentedRow("Eraser","mode",[["stroke","Stroke"],["pixel","Pixel"]],s.mode);
    body+=sliderRow("Eraser size","size",8,96,1,s.size,"");
    body+='<p class="settings-note">Stroke eraser removes whole annotations. Pixel eraser rubs out only where you drag.</p>';
  }else if(settingsTool==="select"){
    body+=segmentedRow("Selection","mode",[["lasso","Lasso"],["object","Object"]],
      inkSettings.select.mode);
    body+='<p class="settings-note">Drag selected notes to move them. Corner handles resize; the round handle rotates.</p>';
  }
  body+=toolbarSettingsHTML();
  box.innerHTML='<div class="settings-head"><div><b>'+titles[settingsTool]+'</b>'+
    (settingsTool==="pen"?'<span>Hold the pen tool to open this</span>':"")+
    '</div><button type="button" data-close-settings="1" aria-label="Close settings">×</button></div>'+body;
  box.hidden=false;
  box.scrollTop=previousScroll;
}
function closeToolSettings(){
  $("#toolSettings").hidden=true;updateSelectionBar();
}
$("#toolSettings").addEventListener("input",e=>{
  const range=e.target.closest("[data-setting]");
  if(range){
    const key=range.dataset.setting;
    const target=settingsTool==="hand"?inkSettings:inkSettings[settingsTool];
    target[key]=+range.value;saveInkSettings();renderToolOptions();
    const label=$("#toolSettings [data-setting-value='"+key+"']");
    if(label)label.textContent=range.value+(key==="opacity"||key==="pressureSensitivity"?"%":"");
    return;
  }
  const toggle=e.target.closest("[data-setting-toggle]");
  if(toggle){
    inkSettings[settingsTool][toggle.dataset.settingToggle]=toggle.checked;
    saveInkSettings();return;
  }
  const visible=e.target.closest("[data-tool-visible]");
  if(visible){
    const id=visible.dataset.toolVisible;
    const hidden=new Set(inkSettings.hiddenTools||[]);
    if(visible.checked)hidden.delete(id);else hidden.add(id);
    inkSettings.hiddenTools=[...hidden];saveInkSettings();applyToolbarSettings();
  }
});
$("#toolSettings").addEventListener("click",e=>{
  if(e.target.closest("[data-close-settings]")){closeToolSettings();return}
  const seg=e.target.closest("[data-setting-seg]");
  if(seg){
    const key=seg.dataset.settingSeg,value=seg.dataset.value;
    inkSettings[settingsTool][key]=value;
    saveInkSettings();applyToolbarSettings();syncDeskMenu();
    openToolSettings(settingsTool);renderToolOptions();return;
  }
  if(e.target.closest("[data-save-preset]")){
    const input=$("#presetName");
    const name=(input&&input.value.trim())||
      (settingsTool==="pencil"?"Pencil ":"Pen ")+
      ((inkSettings.presets||[]).filter(p=>p.tool===settingsTool).length+1);
    const s=inkSettings[settingsTool];
    inkSettings.presets=inkSettings.presets||[];
    inkSettings.presets.push({name,tool:settingsTool,color:s.color,
      settings:cloneInk(s)});
    saveInkSettings();openToolSettings(settingsTool);renderToolOptions();
    toast("Preset saved");return;
  }
  const apply=e.target.closest("[data-apply-preset]");
  const del=e.target.closest("[data-delete-preset]");
  const list=(inkSettings.presets||[]).filter(p=>p.tool===settingsTool);
  if(apply){
    const p=list[+apply.dataset.applyPreset];
    if(p)Object.assign(inkSettings[settingsTool],cloneInk(p.settings));
    saveInkSettings();openToolSettings(settingsTool);renderToolOptions();return;
  }
  if(del){
    const p=list[+del.dataset.deletePreset];
    inkSettings.presets=(inkSettings.presets||[]).filter(x=>x!==p);
    saveInkSettings();openToolSettings(settingsTool);renderToolOptions();
  }
});
function applyToolbarSettings(){
  $$("#deskToolbar .tool[data-tool]").forEach(btn=>{
    btn.hidden=(inkSettings.hiddenTools||[]).includes(btn.dataset.tool);
  });
  if((inkSettings.hiddenTools||[]).includes(tool))setTool("hand");
}
document.addEventListener("pointerdown",e=>{
  if(!e.target.closest("#toolSettings,#deskToolbar"))closeToolSettings();
  if(!e.target.closest("#revisionPop,#menuRevision"))$("#revisionPop").hidden=true;
  /* Calculator is a floating desk tool, not a popover: tapping or
     scrolling the paper must never dismiss it. It closes only via
     its own × or the Calculator button, and stays where dragged. */
  if(!e.target.closest("#menuPop,#menuBtn")){
    $("#menuPop").classList.remove("show");
    $("#menuBtn").setAttribute("aria-expanded","false");
  }
});

/* ---------- selection editing ---------- */
function selectedObjects(k){
  k=k||inkSelection.k;
  return inkState[k].objects.filter(o=>inkSelection.ids.has(o.id));
}
function clearSelection(){
  if(inkSelection.ids.size){setSelection(inkSelection.k,inkSelection.page,[]);return}
  redrawOverlays("paper");redrawOverlays("ms");updateSelectionBar();
}
function setSelection(k,page,ids){
  inkSelection={k,page,ids:new Set(ids)};
  redrawOverlays("paper");redrawOverlays("ms");updateSelectionBar();
}
function expandGroupSelection(k,obj){
  if(!obj.groupId)return[obj.id];
  return inkState[k].objects.filter(o=>o.groupId===obj.groupId&&o.page===obj.page)
    .map(o=>o.id);
}
function updateSelectionBar(){
  const bar=$("#selectionBar");if(!bar)return;
  const objs=selectedObjects();
  if(!objs.length||tool!=="select"){bar.hidden=true;bar.innerHTML="";return}
  const grouped=objs.some(o=>o.groupId);
  bar.innerHTML='<span class="selection-count">'+objs.length+' selected</span>'+
    '<button data-selection-action="duplicate">Duplicate</button>'+
    '<button data-selection-action="copy">Copy</button>'+
    '<button data-selection-action="paste"'+(inkClipboard.length?"":" disabled")+'>Paste</button>'+
    '<button data-selection-action="forward">Forward</button>'+
    '<button data-selection-action="back">Back</button>'+
    (objs.length>1?'<button data-selection-action="group">Group</button>':"")+
    (grouped?'<button data-selection-action="ungroup">Ungroup</button>':"")+
    '<button data-selection-action="rotate-left" aria-label="Rotate left">↺</button>'+
    '<button data-selection-action="rotate-right" aria-label="Rotate right">↻</button>'+
    '<button class="danger" data-selection-action="delete">Delete</button>';
  bar.hidden=false;
}
function cloneForPaste(objs,k,page,offset){
  return objs.map(o=>{
    const c=cloneInk(o);c.id=inkId();c.page=page;
    translateObject(c,offset||0.025,(offset||0.025)/1.414);
    return c;
  });
}
function pasteInk(){
  if(!inkClipboard.length){toast("Copy an annotation first");return}
  const k=activePane,page=currentPdfPage(k)||pdfState[k].page||1;
  const pasted=cloneForPaste(inkClipboard,k,page,0.025);
  mutateInk(k,()=>{inkState[k].objects.push(...pasted)},page);
  setTool("select",true);setSelection(k,page,pasted.map(o=>o.id));
  toast("Pasted");
}
function selectionAction(action){
  const k=inkSelection.k,page=inkSelection.page,objs=selectedObjects(k);
  if(action==="paste"){pasteInk();return}
  if(!objs.length)return;
  if(action==="copy"){
    inkClipboard=cloneInk(objs);updateSelectionBar();renderToolOptions();
    toast(objs.length+" copied");return;
  }
  if(action==="duplicate"){
    const copies=cloneForPaste(objs,k,page,0.025);
    mutateInk(k,()=>{inkState[k].objects.push(...copies)},page);
    setSelection(k,page,copies.map(o=>o.id));return;
  }
  if(action==="delete"){
    mutateInk(k,()=>{
      inkState[k].objects=inkState[k].objects.filter(o=>!inkSelection.ids.has(o.id));
    },page);
    setSelection(k,page,[]);toast("Deleted");return;
  }
  if(action==="group"){
    const gid=inkId();
    mutateInk(k,()=>objs.forEach(o=>{o.groupId=gid}),page);return;
  }
  if(action==="ungroup"){
    mutateInk(k,()=>objs.forEach(o=>{delete o.groupId}),page);return;
  }
  if(action==="forward"||action==="back"){
    mutateInk(k,()=>{
      const arr=inkState[k].objects;
      if(action==="forward"){
        for(let i=arr.length-2;i>=0;i--)
          if(inkSelection.ids.has(arr[i].id)&&!inkSelection.ids.has(arr[i+1].id))
            [arr[i],arr[i+1]]=[arr[i+1],arr[i]];
      }else{
        for(let i=1;i<arr.length;i++)
          if(inkSelection.ids.has(arr[i].id)&&!inkSelection.ids.has(arr[i-1].id))
            [arr[i],arr[i-1]]=[arr[i-1],arr[i]];
      }
    },page);return;
  }
  if(action==="rotate-left"||action==="rotate-right"){
    const b=selectionBBox(k);if(!b)return;
    const center=[b.x+b.w/2,b.y+b.h/2];
    const angle=(action==="rotate-left"?-15:15)*Math.PI/180;
    mutateInk(k,()=>objs.forEach(o=>
      rotateObject(o,center,angle,pageAspect(k,page))),page);
  }
}
$("#selectionBar").addEventListener("click",e=>{
  const b=e.target.closest("[data-selection-action]");
  if(b&&!b.disabled)selectionAction(b.dataset.selectionAction);
});
document.addEventListener("keydown",e=>{
  if(!document.body.classList.contains("desk-mode"))return;
  if(e.target.closest("input,textarea,select"))return;
  const mod=e.metaKey||e.ctrlKey;
  if(mod&&e.key.toLowerCase()==="z"){e.preventDefault();
    e.shiftKey?redoInk():undoInk();return}
  if(mod&&e.key.toLowerCase()==="y"){e.preventDefault();redoInk();return}
  if(mod&&e.key.toLowerCase()==="c"&&inkSelection.ids.size){
    e.preventDefault();selectionAction("copy");return}
  if(mod&&e.key.toLowerCase()==="v"&&inkClipboard.length){
    e.preventDefault();pasteInk();return}
  if(mod&&e.key.toLowerCase()==="d"&&inkSelection.ids.size){
    e.preventDefault();selectionAction("duplicate");return}
  if((e.key==="Delete"||e.key==="Backspace")&&inkSelection.ids.size){
    e.preventDefault();selectionAction("delete");return}
  const shortcuts={h:"hand",p:"pen",n:"pencil",i:"highlighter",
    s:"shapes",l:"select",e:"eraser"};
  if(!mod&&shortcuts[e.key.toLowerCase()])setTool(shortcuts[e.key.toLowerCase()]);
});

/* ---------- text, sticky notes, question markers, images ---------- */
function openAnnotationEditor(target){
  editorTarget=target;
  const pop=$("#textPop"),pr=$("#panes").getBoundingClientRect();
  const existing=target.existingId?
    inkState[target.k].objects.find(o=>o.id===target.existingId):null;
  $("#textPopTitle").textContent=
    target.mode==="sticky"?"Sticky note":
    target.mode==="qmark"?"Question marker":"Text box";
  $("#textLabel").hidden=target.mode!=="qmark";
  $("#textStatus").hidden=target.mode!=="qmark";
  $("#textDelete").hidden=!existing;
  $("#textAdd").textContent=existing?"Save":"Add";
  $("#textLabel").value=existing?(existing.label||""):"";
  $("#textStatus").value=existing?(existing.status||"bookmark"):"bookmark";
  $("#textInput").value=existing?(existing.text||existing.note||""):"";
  $("#textInput").placeholder=target.mode==="qmark"?"Note for revision (optional)":
    target.mode==="sticky"?"Write a sticky note…":"Type a note…";
  pop.style.left=Math.max(8,Math.min(pr.width-352,target.clientX-pr.left))+"px";
  pop.style.top=Math.max(8,Math.min(pr.height-260,target.clientY-pr.top+12))+"px";
  pop.classList.add("show");
  setTimeout(()=>$(target.mode==="qmark"?"#textLabel":"#textInput").focus(),30);
}
function closeAnnotationEditor(){
  $("#textPop").classList.remove("show");editorTarget=null;
}
$("#textCancel").onclick=closeAnnotationEditor;
$("#textCancel2").onclick=closeAnnotationEditor;
$("#textDelete").onclick=()=>{
  if(!editorTarget||!editorTarget.existingId)return;
  const target=editorTarget;
  mutateInk(target.k,()=>{
    inkState[target.k].objects=inkState[target.k].objects
      .filter(o=>o.id!==target.existingId);
  },target.page);
  closeAnnotationEditor();toast("Deleted");
};
$("#textAdd").onclick=()=>{
  if(!editorTarget)return;
  const target=editorTarget;
  const text=$("#textInput").value.trim();
  const label=$("#textLabel").value.trim();
  if(target.mode!=="qmark"&&!text){closeAnnotationEditor();return}
  mutateInk(target.k,()=>{
    let obj=target.existingId?
      inkState[target.k].objects.find(o=>o.id===target.existingId):null;
    if(!obj){
      obj={id:inkId(),page:target.page,kind:target.mode,
        x:Math.max(0.01,Math.min(0.82,target.x)),
        y:Math.max(0.01,Math.min(0.92,target.y)),rotation:0};
      inkState[target.k].objects.push(obj);
    }
    if(target.mode==="qmark"){
      obj.label=label||"Question";obj.note=text;obj.text=text;
      obj.status=$("#textStatus").value;
      obj.w=Math.max(0.13,Math.min(0.34,0.075+obj.label.length*0.011));
      obj.h=0.034;obj.color="#0891c9";
    }else if(target.mode==="sticky"){
      obj.text=text;obj.w=0.24;obj.h=0.105;obj.fontSize=0.021;
      obj.bg=inkSettings.stickyColor;obj.color="#151c36";
    }else{
      obj.text=text;obj.w=0.3;obj.h=0.085;obj.fontSize=0.026;
      obj.color=inkSettings.shapes.color;
    }
  },target.page);
  closeAnnotationEditor();
  toast(target.mode==="qmark"?"Question saved to revision collection":"Note added");
};
$("#textInput").addEventListener("keydown",e=>{
  if(e.key==="Enter"&&(e.metaKey||e.ctrlKey))$("#textAdd").click();
});
$("#textLabel").addEventListener("keydown",e=>{
  if(e.key==="Enter")$("#textInput").focus();
});
function chooseInkImage(target){
  pendingImageTarget=target;
  $("#inkImageInput").click();
}
$("#inkImageInput").addEventListener("change",()=>{
  const file=$("#inkImageInput").files[0];
  $("#inkImageInput").value="";
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const max=1200,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
      const canvas=document.createElement("canvas");
      canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
      canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
      canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
      const src=canvas.toDataURL(file.type==="image/png"?"image/png":"image/jpeg",0.88);
      const target=pendingImageTarget||{k:activePane,
        page:currentPdfPage(activePane)||pdfState[activePane].page||1,x:0.5,y:0.42};
      const aspect=pageAspect(target.k,target.page);
      const w=0.34,h=w*(canvas.height/canvas.width)/aspect;
      const obj={id:inkId(),page:target.page,kind:"image",src,
        x:Math.max(0.01,Math.min(0.98-w,target.x-w/2)),
        y:Math.max(0.01,Math.min(0.98-h,target.y-h/2)),
        w,h,rotation:0,opacity:1};
      mutateInk(target.k,()=>inkState[target.k].objects.push(obj),target.page);
      setTool("select",true);setSelection(target.k,target.page,[obj.id]);
      toast("Image inserted — drag to move, corners resize");
      pendingImageTarget=null;
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(file);
});
async function allAnnotationRecords(){
  let records=[];
  try{records=await annotationIdb.all()}catch(e){}
  if(!records.length){
    try{
      for(let i=0;i<localStorage.length;i++){
        const key=localStorage.key(i);
        if(key&&key.startsWith("flyin.ink.")){
          const record=JSON.parse(localStorage.getItem(key)||"null");
          if(record)records.push(record);
        }
      }
    }catch(e){}
  }
  const currentKeys=new Set();
  ["paper","ms"].forEach(k=>{
    const key=annotationRecordKey(annotationDoc,k);currentKeys.add(key);
    records=records.filter(r=>r.key!==key);
    records.push({key,docKey:annotationDoc.key,pane:k,meta:annotationDoc.meta,
      uploaded:annotationDoc.uploaded,objects:inkState[k].objects,updatedAt:Date.now()});
  });
  return records;
}
async function renderRevisionCollection(){
  const list=$("#revisionList");
  list.innerHTML='<p class="revision-empty">Loading your revision collection…</p>';
  const records=await allAnnotationRecords();
  const items=[],seenQmarks=new Set();
  records.forEach(record=>{
    (record.objects||[]).filter(o=>o.kind==="qmark").forEach(o=>{
      if(o.id&&seenQmarks.has(o.id))return;
      if(o.id)seenQmarks.add(o.id);
      items.push({record,obj:o});
    });
  });
  const order={needs:0,bookmark:1,done:2};
  items.sort((a,b)=>(order[a.obj.status]-order[b.obj.status])||
    (b.record.updatedAt||0)-(a.record.updatedAt||0));
  if(!items.length){
    list.innerHTML='<p class="revision-empty">No questions saved yet. Use Shapes → Question marker beside a question.</p>';
    return;
  }
  list.innerHTML=items.map((item,i)=>{
    const m=item.record.meta||{};
    const title=m.uploaded||item.record.uploaded?(m.title||"Uploaded PDF"):
      ((m.subject||"Paper")+" "+(m.code||"")+" Paper "+(m.paper||"")+(m.variant||""));
    const sub=item.record.uploaded?"Uploaded PDF · page "+item.obj.page:
      ((m.sess||"")+" "+(m.year||"")+" · "+(item.record.pane==="ms"?"MS":"QP")+
       " · page "+item.obj.page);
    const status=item.obj.status==="done"?"Completed":
      item.obj.status==="needs"?"Needs work":"Bookmarked";
    return '<button type="button" class="revision-item" data-revision-index="'+i+'">'+
      '<span class="revision-status '+esc(item.obj.status)+'">'+status+'</span>'+
      '<span class="revision-main"><b>'+esc(item.obj.label||"Question")+'</b>'+
      '<span>'+esc(title)+'</span><small>'+esc(sub)+
      (item.obj.note?" · "+esc(item.obj.note):"")+'</small></span></button>';
  }).join("");
  list.querySelectorAll("[data-revision-index]").forEach(btn=>{
    btn.onclick=()=>{
      const item=items[+btn.dataset.revisionIndex];
      $("#revisionPop").hidden=true;$("#menuPop").classList.remove("show");
      if(item.record.uploaded){
        if(annotationDoc.key===item.record.docKey){
          showTab(item.record.pane);goToPage(item.obj.page,false,item.record.pane);
        }else toast("Re-upload that PDF to reopen its saved questions");
        return;
      }
      const doc=Object.assign({},item.record.meta,{page:item.obj.page});
      openDocument(doc);
      setTimeout(()=>{
        showTab(item.record.pane);
        goToPage(item.obj.page,false,item.record.pane);
      },450);
    };
  });
}
$("#revisionClose").onclick=()=>{$("#revisionPop").hidden=true};

/* ---------- desk menu: clear notes, download ---------- */
function syncDeskMenu(){
  const extra=deskExtraType(currentDoc);
  const leftName=extra==="gt"?"Thresholds":extra==="er"?"Report":"QP";
  const clear=$("#menuClear span");
  if(clear)clear.textContent="Clear notes on this "+
    (activePane==="ms"?"mark scheme":
     extra==="gt"?"thresholds document":
     extra==="er"?"examiner report":"document");
  const clearBoth=$("#menuClearBoth span");
  if(clearBoth)clearBoth.textContent="Clear notes on "+leftName+" + MS";
  const splitLabel=$("#menuSplit span");
  if(splitLabel)splitLabel.textContent="Side by side "+leftName+" + MS";
  /* grade thresholds + examiner report live here, not in the tabs;
     each appears only when this sitting actually has the document */
  const real=(typeof lastOpened!=="undefined"&&lastOpened.uploaded)?null
    :realFor(currentDoc.code,currentDoc.year,currentDoc.sess,
        currentDoc.paper,currentDoc.variant);
  const gtBtn=$("#menuThresholds"),erBtn=$("#menuReport");
  if(gtBtn){
    gtBtn.hidden=!real||!real.gt;
    gtBtn.querySelector("span").textContent=
      (extra==="gt"?"✓ ":"")+"Grade thresholds";
    gtBtn.setAttribute("aria-current",extra==="gt"?"true":"false");
  }
  if(erBtn){
    erBtn.hidden=!real||!real.er;
    erBtn.querySelector("span").textContent=
      (extra==="er"?"✓ ":"")+"Examiner report";
    erBtn.setAttribute("aria-current",extra==="er"?"true":"false");
  }
}
/* Clearing is instant — no warning. A yellow pill offers to put
   the notes straight back. */
let notesToastTimer=null;
function showPutBackNotes(panes){
  const t=$("#toast");
  clearTimeout(toastTimer);clearTimeout(notesToastTimer);
  t.innerHTML='<span>Notes cleared — put back notes?</span>'+
    '<button type="button" id="putBackNotes">Put back</button>';
  t.classList.add("show","notes-undo");
  const hide=()=>{t.classList.remove("show","notes-undo")};
  notesToastTimer=setTimeout(hide,8000);
  $("#putBackNotes").onclick=()=>{
    clearTimeout(notesToastTimer);hide();
    panes.forEach(k=>undoInk(k,true));
    toast("Notes put back");
  };
}
function clearInkScope(scope){
  inkSelection.ids.clear();
  const panes=scope==="both"?["paper","ms"]:[activePane];
  const page=scope==="page"?
    (currentPdfPage(activePane)||pdfState[activePane].page||1):null;
  const count=panes.reduce((n,k)=>n+inkState[k].objects
    .filter(o=>page===null||o.page===page).length,0);
  if(!count){toast("No notes to clear");updateSelectionBar();return}
  panes.forEach(k=>mutateInk(k,()=>{
    inkState[k].objects=page===null?[]:
      inkState[k].objects.filter(o=>o.page!==page);
  },page||undefined));
  updateSelectionBar();syncDeskMenu();
  showPutBackNotes(panes);
}
$("#menuClearPage").onclick=()=>{
  $("#menuPop").classList.remove("show");clearInkScope("page")};
$("#menuClear").onclick=()=>{
  $("#menuPop").classList.remove("show");clearInkScope("document")};
$("#menuClearBoth").onclick=()=>{
  $("#menuPop").classList.remove("show");clearInkScope("both")};
$("#menuRevision").onclick=()=>{
  $("#menuPop").classList.remove("show");
  $("#revisionPop").hidden=false;renderRevisionCollection();
};
$("#menuDownloadPage").onclick=()=>{
  $("#menuPop").classList.remove("show");
  const k=activePane,page=currentPdfPage(k)||pdfState[k].page||1;
  const pageEl=wrapEl(k).querySelector('.pdf-page[data-page="'+page+'"]');
  const pdfCanvas=pageEl?pageEl.querySelector("canvas:not(.page-ink):not(.page-live)"):null;
  const inkCanvas=pageInkCanvas(k,page);
  if(!pdfCanvas||!inkCanvas){toast("Open a rendered PDF page first");return}
  const out=document.createElement("canvas");
  out.width=pdfCanvas.width;out.height=pdfCanvas.height;
  const ctx=out.getContext("2d");
  ctx.drawImage(pdfCanvas,0,0);
  ctx.drawImage(inkCanvas,0,0,out.width,out.height);
  const a=document.createElement("a");
  a.download="paperfly-page-"+page+"-with-notes.png";
  a.href=out.toDataURL("image/png");a.click();
  toast("Page downloaded with notes");
};

/* ---------- stylus, finger and palm input ---------- */
/* Kill every Safari selection/copy path inside the desk, like the
   prototype: a Pencil long-press must write, never select text or
   raise the copy callout. Scoped to desk mode and never touches
   real text fields (search, preset name, annotation editor). */
["selectstart","contextmenu","dragstart","gesturestart","gesturechange",
 "gestureend","copy","cut"].forEach(type=>{
  document.addEventListener(type,e=>{
    if(!document.body.classList.contains("desk-mode"))return;
    if(e.target&&e.target.closest&&
       e.target.closest("input,textarea,[contenteditable]"))return;
    e.preventDefault();
  },{capture:true,passive:false});
});
document.addEventListener("selectionchange",()=>{
  if(!document.body.classList.contains("desk-mode"))return;
  const ae=document.activeElement;
  if(ae&&ae.closest&&ae.closest("input,textarea,[contenteditable]"))return;
  const sel=window.getSelection&&window.getSelection();
  if(sel&&!sel.isCollapsed)sel.removeAllRanges();
});

function fingerShouldScroll(){
  return inkSettings.fingerMode==="scroll"||
    (inkSettings.fingerMode==="auto"&&stylusSeen);
}
function markStylusDetected(){
  const first=!stylusSeen;
  stylusSeen=true;syncDeskMenu();
  if(first&&!stylusHintShown){
    stylusHintShown=true;
    showToolHint("Stylus detected — palm rejected",2600);
  }
}
function tiltAmount(e){
  if(typeof e.altitudeAngle==="number"&&e.altitudeAngle>0)
    return Math.max(0,Math.min(1,(Math.PI/2-e.altitudeAngle)/(Math.PI/2)));
  const tx=e.tiltX||0,ty=e.tiltY||0;
  return Math.max(0,Math.min(1,Math.hypot(tx,ty)/72));
}
/* Prototype pressure: real Pencil pressure, smoothed 0.6 toward each
   new sample, width = size * ((1 - thinning*0.55) + thinning*1.1*p).
   Default thinning 0.1 keeps the pen near-uniform like Papermunch.
   Mouse/touch fall back to a gentle velocity simulation. */
function rawPressureFor(e,velocity){
  /* Any stylus reporting pointerType "pen" (Apple Pencil, Samsung
     S Pen, Surface Pen, Wacom, USI): use its pressure when it
     reports one; pens with no pressure sensor report 0, which
     falls back to a neutral 0.5 instead of a hairline. */
  if(e.pointerType==="pen")return Math.max(.02,Math.min(1,e.pressure>0?e.pressure:.5));
  if(velocity!==undefined)
    return Math.max(.3,Math.min(.8,.8-velocity*.01));
  return .5;
}
function thinningFor(settings){
  if(!settings.pressure)return 0;
  let th=Math.max(0,Math.min(.9,(settings.pressureSensitivity||0)/100));
  if(settings.style==="ballpoint"||settings.style==="marker")th=0;
  if(settings.style==="brush")th=Math.min(.9,th*3);
  return th;
}
function strokeWidthFor(e,settings,pressure){
  const th=thinningFor(settings);
  let factor=(1-th*.55)+th*1.1*Math.max(0,Math.min(1,pressure));
  if(settings.style==="pencil"&&settings.tilt)
    factor*=1+tiltAmount(e)*1.55;
  return Math.max(0.0007,(settings.thickness/1000)*factor);
}
/* Prototype ink has no per-point alpha: opacity is carried once on
   the stroke object (settings.opacity), and the pencil grain alphas
   live in the renderer. Per-point alpha is therefore always 1.
   (This helper was dropped in the prototype integration while its
   two call sites stayed, so every pen-down threw and no stroke
   could ever start.) */
function strokeAlphaFor(){return 1}
/* Prototype streamline: the stored point follows the tip closely,
   t = 1 - streamline*0.5 (default streamline 0.2, so t = 0.9).
   Minimal lag, no rubber-band catch-up when the pen lifts. */
function streamlineFor(settings){
  return Math.max(0,Math.min(.8,(settings.stabilizer||0)/50));
}
function streamlinePoint(raw,prev,settings){
  if(!prev)return raw.slice();
  const t=1-streamlineFor(settings)*.5;
  return[prev[0]+(raw[0]-prev[0])*t,prev[1]+(raw[1]-prev[1])*t];
}
function simplifyPoints(points,epsilon){
  if(points.length<3)return points;
  const keep=new Array(points.length).fill(false);
  keep[0]=keep[points.length-1]=true;
  const stack=[[0,points.length-1]];
  while(stack.length){
    const [first,last]=stack.pop();
    let maxDist=0,index=-1;
    for(let i=first+1;i<last;i++){
      const d=segmentDistance(points[i],points[first],points[last],1.414);
      if(d>maxDist){maxDist=d;index=i}
    }
    if(maxDist>epsilon&&index>0){
      keep[index]=true;stack.push([first,index],[index,last]);
    }
  }
  return points.filter((p,i)=>keep[i]);
}
function recognizeStroke(points){
  if(points.length<5)return null;
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,path=0;
  points.forEach((p,i)=>{
    x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);
    x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);
    if(i)path+=pointDistance(p,points[i-1],1.414);
  });
  const w=x1-x0,h=y1-y0,chord=pointDistance(points[0],points[points.length-1],1.414);
  if(path>0.035&&chord/path>0.93){
    let maxDev=0;
    points.forEach(p=>{maxDev=Math.max(maxDev,
      segmentDistance(p,points[0],points[points.length-1],1.414))});
    if(maxDev<0.014)return{kind:"line",
      x0:points[0][0],y0:points[0][1],
      x1:points[points.length-1][0],y1:points[points.length-1][1]};
  }
  const closed=pointDistance(points[0],points[points.length-1],1.414)<0.04;
  if(!closed||w<0.025||h<0.018)return null;
  const cx=(x0+x1)/2,cy=(y0+y1)/2;
  let radialError=0;
  points.forEach(p=>{
    const dx=(p[0]-cx)/(w/2),dy=(p[1]-cy)/(h/2);
    radialError+=Math.abs(Math.sqrt(dx*dx+dy*dy)-1);
  });
  radialError/=points.length;
  if(radialError<0.16)return{kind:"circle",x0,y0,x1,y1};
  const simplified=simplifyPoints(points,0.012);
  const vertices=simplified.slice(0,-1);
  if(vertices.length===3)return{kind:"triangle",x0,y0,x1,y1};
  if(vertices.length===4)return{kind:"rect",x0,y0,x1,y1};
  return null;
}
function snapShapeEndpoint(drawing,p,e,aspect){
  let x=p[0],y=p[1];
  if(["line","arrow","ruler"].includes(drawing.kind)){
    const dx=x-drawing.x0,dy=(y-drawing.y0)*aspect;
    let angle=Math.atan2(dy,dx),dist=Math.hypot(dx,dy);
    const step=Math.PI/12,nearest=Math.round(angle/step)*step;
    if(e.shiftKey||Math.abs(angle-nearest)<0.09)angle=nearest;
    x=drawing.x0+Math.cos(angle)*dist;
    y=drawing.y0+Math.sin(angle)*dist/aspect;
  }else if(["rect","circle","triangle"].includes(drawing.kind)){
    const dx=x-drawing.x0,dy=(y-drawing.y0)*aspect;
    if(e.shiftKey||Math.abs(Math.abs(dx)-Math.abs(dy))<0.012){
      const side=Math.max(Math.abs(dx),Math.abs(dy));
      x=drawing.x0+Math.sign(dx||1)*side;
      y=drawing.y0+Math.sign(dy||1)*side/aspect;
    }
  }
  return[x,y];
}
/* No position dot/ring while writing: the ink under the tip is the
   indicator. These stay as no-ops so every call site is untouched. */
function updateInkCursor(){}
function hideInkCursor(){}

/* Live ink: each new point draws exactly one segment onto the live
   canvas, which sits in the same page box at the same backing size
   as the committed ink canvas — page point (x,y) lands on the
   identical pixel in both, so ink stays under the tip and the
   pen-up transfer below cannot snap. Nothing already drawn is
   ever redrawn while writing. */
function liveRenderers(k,action){
  if(action.renderers)return action.renderers;
  const live=pageLiveCanvas(k,action.page,true);
  const ink=pageInkCanvas(k,action.page);
  if(!live)return null;
  if(ink&&ink.width&&(live.width!==ink.width||live.height!==ink.height)){
    live.width=ink.width;live.height=ink.height;
  }
  if(!live.width)return null;
  const ctx=live.getContext("2d");
  ctx.clearRect(0,0,live.width,live.height);
  const preview=action.kind==="eraser"
    ?Object.assign({},action,{color:"rgba(8,145,201,.42)",opacity:1})
    :action;
  if(action.kind==="pencil"||action.style==="pencil"){
    const grain=Math.max(.7,live.width*.0011);
    action.renderers=[[0,0,.72,1],[grain,-grain*.55,.28,.72],
      [-grain*.8,grain*.7,.22,.58]]
      .map(([ox,oy,a,ws])=>makeInkRenderer(ctx,preview,live.width,live.height,ox,oy,a,ws));
  }else{
    action.renderers=[makeInkRenderer(ctx,preview,live.width,live.height)];
  }
  action.renderedPoints=0;
  return action.renderers;
}
function drawLiveSegments(k,action){
  const renderers=liveRenderers(k,action);
  if(!renderers){redrawOverlay(k,action.page);return}
  const pts=action.points;
  for(let i=action.renderedPoints||0;i<pts.length;i++)
    renderers.forEach(r=>r.add(pts[i]));
  action.renderedPoints=pts.length;
}
function finishLiveSegments(k,action){
  const renderers=liveRenderers(k,action);
  if(!renderers)return;
  drawLiveSegments(k,action);
  renderers.forEach(r=>r.finish());
}
["paper","ms"].forEach(k=>{
  const sc=scrollEl(k);
  const pointers=new Map(),rejected=new Map();
  let action=null,gesture=null,penDown=false,penLiftedAt=0;
  let touchSession=null,lastSelectTap={id:null,at:0};
  let scrollMomentum=null;
  /* Prototype pan/pinch, verbatim: every pointermove moves the
     paper synchronously in the event itself (panX += dx in the
     test sheet; scrollLeft/Top here). The rAF-coalesced version
     put a frame of lag between finger and paper and dropped the
     final pinch delta when fingers lifted before the frame ran. */
  function cancelScrollMomentum(){
    if(scrollMomentum){cancelAnimationFrame(scrollMomentum.raf);scrollMomentum=null}
  }
  function startScrollMomentum(vx,vy){
    cancelScrollMomentum();
    scrollMomentum={vx,vy,last:performance.now(),raf:0};
    const step=now=>{
      if(!scrollMomentum)return;
      const dt=Math.min(now-scrollMomentum.last,50);scrollMomentum.last=now;
      const ox=sc.scrollLeft,oy=sc.scrollTop;
      sc.scrollLeft-=scrollMomentum.vx*dt;
      sc.scrollTop-=scrollMomentum.vy*dt;
      const decay=Math.exp(-dt/325);
      scrollMomentum.vx*=decay;scrollMomentum.vy*=decay;
      if(Math.hypot(scrollMomentum.vx,scrollMomentum.vy)<.02||
         (sc.scrollLeft===ox&&sc.scrollTop===oy)){scrollMomentum=null;return}
      scrollMomentum.raf=requestAnimationFrame(step);
    };
    scrollMomentum.raf=requestAnimationFrame(step);
  }
  const pagePoint=(pageEl,e)=>{
    const r=pageEl.getBoundingClientRect();
    return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];
  };
  /* Contact geometry: a fingertip reports roughly 40-60px, a thumb
     up to ~70, a palm heel well over 90. The old 34px threshold
     classified ordinary fingers as palms and killed finger
     scrolling. While the pen is down every touch is rejected
     regardless of size; this only decides what may scroll when
     the pen is up. */
  const isPalm=e=>e.pointerType==="touch"&&
    ((e.width||0)>80||(e.height||0)>80);
  const touchCount=()=>[...pointers.values()].filter(p=>p.type==="touch").length;
  /* A leftover action (missed pointerup, palm scroll, browser
     takeover) must never swallow the next stroke: commit it as if
     it lifted, then the new pointer starts clean. No cooldown. */
  function forceFinishStaleAction(newId){
    if(!action||action.id===newId)return;
    const stale=action;
    finishAction({pointerId:stale.id,
      pointerType:stale.pointerType||"pen"},stale.pointerType==="touch");
  }
  function startFingerScroll(id,x,y,reactivated){
    /* Any scroll taking over — new finger, resting finger after
       pen lift, remaining pinch finger, rescued contact — stops
       a momentum glide dead. Pointerdown already cancels it, but
       a finger that was already on the sheet never gets a fresh
       pointerdown, so the glide used to fight its first scroll. */
    cancelScrollMomentum();
    action={type:"finger-scroll",id,pointerType:"touch",lastX:x,lastY:y,
      vx:0,vy:0,lastT:performance.now(),startedAt:performance.now(),
      sl0:sc.scrollLeft,st0:sc.scrollTop,moved:0,
      reactivated:!!reactivated};
  }
  /* Prototype beginStroke: a palm may land a moment before the
     Pencil and start steering — revert that steer, and every touch
     already on the sheet becomes a rejected palm while the pen is
     down (finger-sized ones reactivate as scroll on pen-up). */
  function revertRecentTouchSteer(){
    const now=performance.now();
    if(action&&action.type==="finger-scroll"&&
       now-(action.startedAt||0)<450){
      sc.scrollLeft=action.sl0;sc.scrollTop=action.st0;action=null;
    }
    if(gesture&&now-(gesture.startedAt||0)<450){
      zoom[k]=gesture.zoom0;applyZoom(k);
      sc.scrollLeft=gesture.sl0;sc.scrollTop=gesture.st0;
    }
    gesture=null;
    [...pointers.entries()].forEach(([id,rec])=>{
      if(rec.type!=="touch")return;
      rejected.set(id,{palmSize:false,x:rec.x,y:rec.y});
      pointers.delete(id);
    });
  }
  /* Finger scroll works immediately after pen lift — including a
     finger already resting on the sheet while writing. It was
     rejected only because the pen was down; if it is finger-sized
     it becomes a scroll/pinch touch right now, no need to lift and
     re-touch, no cooldown, no deliberate-drag threshold. A true
     palm-size contact stays rejected until it leaves the screen. */
  function reactivateRejected(){
    if(penDown||penActive)return;
    let changed=false;
    [...rejected.entries()].forEach(([id,info])=>{
      if(info.palmSize)return;
      rejected.delete(id);
      pointers.set(id,{type:"touch",x:info.x,y:info.y,
        startX:info.x,startY:info.y,lastX:info.x,lastY:info.y});
      changed=true;
    });
    if(!changed||action)return;
    if(touchCount()>=2){gesture=null;startGesture()}
    else{
      const entry=[...pointers.entries()].find(([,v])=>v.type==="touch");
      if(entry)startFingerScroll(entry[0],entry[1].x,entry[1].y,true);
    }
  }
  function cancelAction(restore){
    if(!action)return;
    clearTimeout(action.holdTimer);
    if(restore&&action.before){
      inkState[k].objects=cloneInk(action.before);
      redrawPage(k,action.page);
    }
    action=null;clearOverlay();hideInkCursor();
  }
  function beginTouchSession(e){
    if(!touchSession)touchSession={active:new Set(),max:0,start:Date.now(),moved:0};
    touchSession.active.add(e.pointerId);
    touchSession.max=Math.max(touchSession.max,touchSession.active.size);
  }
  function endTouchSession(e,cancelled){
    if(!touchSession||!touchSession.active.has(e.pointerId))return;
    touchSession.active.delete(e.pointerId);
    /* A session id whose contact is no longer tracked (tap on an
       in-pane control, dropped pointerup) must not keep the
       session alive and inflate the next gesture's finger count. */
    [...touchSession.active].forEach(id=>{
      if(!pointers.has(id))touchSession.active.delete(id)});
    if(touchSession.active.size)return;
    const session=touchSession;touchSession=null;
    const duration=Date.now()-session.start;
    if(!cancelled&&duration<340&&session.moved<16&&!penDown){
      if(session.max===2)undoInk(k);
      else if(session.max===3)redoInk(k);
    }
  }
  function startGesture(){
    const pts=[...pointers.values()].filter(p=>p.type==="touch").slice(0,2);
    if(pts.length<2)return;
    cancelScrollMomentum();
    gesture={dist:Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y),
      midX:(pts[0].x+pts[1].x)/2,midY:(pts[0].y+pts[1].y)/2,zoom:zoom[k],
      startedAt:performance.now(),zoom0:zoom[k],
      sl0:sc.scrollLeft,st0:sc.scrollTop};
  }
  function eraseAt(page,p){
    const radius=inkSettings.eraser.size/2000;
    const beforeCount=inkState[k].objects.length;
    inkState[k].objects=inkState[k].objects.filter(o=>
      o.page!==page||!pointInObject(o,p,pageAspect(k,page),radius));
    if(inkState[k].objects.length!==beforeCount){
      action.changed=true;redrawPage(k,page);
    }
  }
  function startFreehand(e,pageEl,page,p,temporaryEraser){
    const settings=temporaryEraser?inkSettings.eraser:currentToolSettings();
    const kind=temporaryEraser?"eraser":tool;
    const pressure=rawPressureFor(e);
    const width=temporaryEraser?inkSettings.eraser.size/1000:
      strokeWidthFor(e,settings,pressure);
    const alpha=temporaryEraser?1:strokeAlphaFor(e,settings);
    action={type:"draw",id:e.pointerId,page,pageEl,before:snapshotInk(k),
      kind,style:temporaryEraser?"eraser":settings.style,
      color:temporaryEraser?"#000000":settings.color,
      width:temporaryEraser?width:settings.thickness/1000,
      opacity:temporaryEraser?1:settings.opacity/100,
      points:[[p[0],p[1],width,alpha]],x0:p[0],y0:p[1],x1:p[0],y1:p[1],
      pressure,rawLast:p.slice(),rawPrevious:p.slice(),
      lastTime:e.timeStamp||Date.now(),
      recognized:false,settings:cloneInk(settings)};
    overlayState={k,page,live:action,lasso:null,transformIds:null};
    /* first point lands exact and draws its dot on the live canvas
       straight away — ink under the tip from the first pixel */
    drawLiveSegments(k,action);
  }
  function startShape(e,pageEl,page,p){
    const s=inkSettings.shapes;
    action={type:"draw",id:e.pointerId,page,pageEl,before:snapshotInk(k),
      kind:shapeType,style:"shape",color:s.color,
      width:shapeType==="ruler"?0.032:s.thickness/1000,
      opacity:s.opacity/100,fill:!!s.fill,
      points:null,x0:p[0],y0:p[1],x1:p[0],y1:p[1],settings:cloneInk(s)};
    overlayState={k,page,live:action,lasso:null,transformIds:null};
    redrawOverlay(k,page);
  }
  function selectionHandleAt(page,p){
    if(inkSelection.k!==k||inkSelection.page!==page||!inkSelection.ids.size)return null;
    const b=selectionBBox(k);if(!b)return null;
    const aspect=pageAspect(k,page),tol=0.032;
    const corners=[[b.x,b.y,"nw"],[b.x+b.w,b.y,"ne"],
      [b.x+b.w,b.y+b.h,"se"],[b.x,b.y+b.h,"sw"]];
    for(const [x,y,name] of corners)
      if(pointDistance(p,[x,y],aspect)<tol)return{mode:"resize",corner:name,bbox:b};
    const rotate=[b.x+b.w/2,b.y-Math.max(30,pageElHeight(page)*0.035)/pageElHeight(page)];
    if(pointDistance(p,rotate,aspect)<tol)return{mode:"rotate",bbox:b};
    return null;
  }
  function pageElWidth(page){
    const el=wrapEl(k).querySelector('.pdf-page[data-page="'+page+'"]');
    return el?el.getBoundingClientRect().width:800;
  }
  function pageElHeight(page){
    const el=wrapEl(k).querySelector('.pdf-page[data-page="'+page+'"]');
    return el?el.getBoundingClientRect().height:1131;
  }
  function startSelect(e,pageEl,page,p){
    const aspect=pageAspect(k,page);
    const handle=selectionHandleAt(page,p);
    if(handle){
      const objs=selectedObjects(k);
      const b=handle.bbox;
      const anchorMap={nw:[b.x+b.w,b.y+b.h],ne:[b.x,b.y+b.h],
        se:[b.x,b.y],sw:[b.x+b.w,b.y]};
      const cornerMap={nw:[b.x,b.y],ne:[b.x+b.w,b.y],
        se:[b.x+b.w,b.y+b.h],sw:[b.x,b.y+b.h]};
      action={type:"transform",id:e.pointerId,page,pageEl,mode:handle.mode,
        before:snapshotInk(k),originals:cloneInk(objs),start:p,bbox:b,
        anchor:anchorMap[handle.corner],corner:cornerMap[handle.corner],
        center:[b.x+b.w/2,b.y+b.h/2],
        startAngle:Math.atan2((p[1]-(b.y+b.h/2))*aspect,p[0]-(b.x+b.w/2)),
        moved:false};
      overlayState={k,page,live:null,lasso:null,
        transformIds:new Set(inkSelection.ids)};
      redrawPage(k,page);redrawOverlay(k,page);return;
    }
    const hit=hitObject(k,page,p,aspect);
    if(hit){
      const now=Date.now();
      if(lastSelectTap.id===hit.id&&now-lastSelectTap.at<420&&
         ["text","sticky","qmark"].includes(hit.kind)){
        openAnnotationEditor({mode:hit.kind,k,page,x:hit.x,y:hit.y,
          existingId:hit.id,clientX:e.clientX,clientY:e.clientY});
        return;
      }
      lastSelectTap={id:hit.id,at:now};
      if(e.shiftKey){
        const ids=new Set(inkSelection.k===k&&inkSelection.page===page?
          inkSelection.ids:[]);
        expandGroupSelection(k,hit).forEach(id=>
          ids.has(id)?ids.delete(id):ids.add(id));
        setSelection(k,page,[...ids]);
        if(!ids.size)return;
      }else if(!(inkSelection.k===k&&inkSelection.page===page&&
                 inkSelection.ids.has(hit.id))){
        setSelection(k,page,expandGroupSelection(k,hit));
      }
      action={type:"transform",id:e.pointerId,page,pageEl,mode:"move",
        before:snapshotInk(k),originals:cloneInk(selectedObjects(k)),
        start:p,moved:false};
      overlayState={k,page,live:null,lasso:null,
        transformIds:new Set(inkSelection.ids)};
      redrawPage(k,page);redrawOverlay(k,page);return;
    }
    action={type:"lasso",id:e.pointerId,page,pageEl,start:p,
      points:[p],before:snapshotInk(k),moved:false};
    overlayState={k,page,live:null,lasso:action.points,transformIds:null};
    redrawOverlay(k,page);
  }
  function startAction(e,pageEl,page,p){
    const temporaryEraser=e.button===5||e.button===2||(e.buttons&32)!==0;
    if(temporaryEraser&&["pen","pencil","highlighter"].includes(tool)){
      startFreehand(e,pageEl,page,p,true);return;
    }
    if(tool==="select"){startSelect(e,pageEl,page,p);return}
    if(tool==="eraser"){
      if(inkSettings.eraser.mode==="stroke"){
        action={type:"stroke-erase",id:e.pointerId,page,pageEl,
          before:snapshotInk(k),changed:false};
        eraseAt(page,p);
      }else startFreehand(e,pageEl,page,p,true);
      return;
    }
    if(["pen","pencil","highlighter"].includes(tool)){
      startFreehand(e,pageEl,page,p,false);return;
    }
    if(tool==="shapes"){
      const aspect=pageAspect(k,page);
      if(["text","sticky","qmark"].includes(shapeType)){
        const hit=hitObject(k,page,p,aspect);
        openAnnotationEditor({mode:shapeType,k,page,x:p[0],y:p[1],
          existingId:hit&&hit.kind===shapeType?hit.id:null,
          clientX:e.clientX,clientY:e.clientY});
        return;
      }
      if(shapeType==="stamp"){
        const obj={id:inkId(),page,kind:"stamp",stamp:inkSettings.stamp,
          x:p[0],y:p[1],size:0.055,color:inkSettings.shapes.color,
          opacity:inkSettings.shapes.opacity/100,rotation:0};
        mutateInk(k,()=>inkState[k].objects.push(obj),page);return;
      }
      if(shapeType==="image"){
        chooseInkImage({k,page,x:p[0],y:p[1]});return;
      }
      startShape(e,pageEl,page,p);
    }
  }
  sc.addEventListener("contextmenu",e=>{
    if(tool!=="hand")e.preventDefault();
  });
  /* Prototype touch guard, verbatim: Safari long-press callout /
     scroll takeover on the sheet — pointer events above own all
     input (pen writes, fingers pan/pinch), touch defaults own
     nothing. Removing these in the scroll-perf pass let Safari
     claim palm/finger gestures again and cancel strokes.
     Real controls in the pane keep their taps. */
  ["touchstart","touchmove","touchend"].forEach(type=>{
    sc.addEventListener(type,e=>{
      if(e.target.closest&&e.target.closest(
        "button,a,input,textarea,select,label,[contenteditable]"))return;
      e.preventDefault();
    },{passive:false});
  });
  sc.addEventListener("pointerdown",e=>{
    activePane=k;syncUndo();cancelScrollMomentum();
    const pageEl=e.target.closest?e.target.closest(".pdf-page"):null;
    if(e.pointerType==="pen"){
      /* Every pen down starts a stroke immediately: no palm-guard
         cooldown applies to the pen, and a stale action from a
         missed pointerup is committed, never left blocking. */
      markStylusDetected();
      rejected.delete(e.pointerId);
      revertRecentTouchSteer();
      forceFinishStaleAction(e.pointerId);
      penDown=true;penActive=true;
      pointers.set(e.pointerId,{type:"pen",x:e.clientX,y:e.clientY,
        startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY});
      if(action&&action.id===e.pointerId)return;
      if(!pageEl)return; /* pen landed in the margin: the move
        rescue below starts the stroke when it reaches the page */
      e.preventDefault();
      try{sc.setPointerCapture(e.pointerId)}catch(err){}
      if(tool==="hand")setTool("pen",true); /* pen writes, fingers steer */
      startAction(e,pageEl,+pageEl.dataset.page,pagePoint(pageEl,e));
      if(action)action.pointerType="pen";
      updateInkCursor(e,pageEl);
      return;
    }
    if(e.pointerType==="touch"){
      const palmSize=isPalm(e);
      /* Pen writes, fingers steer: touches are rejected only while
         the pen is down, or when the contact itself is palm-sized.
         No post-lift cooldown — a finger resting during writing
         becomes the scroll finger the instant the pen lifts
         (reactivateRejected). */
      if(penDown||penActive||palmSize){
        rejected.set(e.pointerId,{palmSize,x:e.clientX,y:e.clientY,
          sx:e.clientX,sy:e.clientY});
        /* Prototype captures every contact, palms included: an
           uncaptured rejected touch could lift over the dock and
           leave a stale entry posing as a second finger. */
        try{sc.setPointerCapture(e.pointerId)}catch(err){}
        return;
      }
      beginTouchSession(e);
      /* Stop-start guard: a scroll contact whose capture Safari
         dropped (and whose up never arrived) is pruned before it
         can pose as a phantom second finger and turn this scroll
         into a pinch against a point that never moves. */
      [...pointers.entries()].forEach(([id,rec])=>{
        if(rec.type!=="touch"||!rec.captureLost||id===e.pointerId)return;
        pointers.delete(id);
        if(action&&action.id===id)action=null;
        gesture=null;
      });
      /* A resting finger reactivated at pen lift that has not
         actually scrolled yet must not consume this deliberate
         scroll as a pinch: demote it back to resting and give
         the scroll to the finger that just landed. It reactivates
         again if it moves on its own. */
      if(action&&action.type==="finger-scroll"&&action.reactivated&&
         (action.moved||0)<6&&action.id!==e.pointerId){
        const rec=pointers.get(action.id);
        if(rec)rejected.set(action.id,{palmSize:false,x:rec.x,y:rec.y,
          sx:rec.x,sy:rec.y});
        pointers.delete(action.id);action=null;
      }
    }
    pointers.set(e.pointerId,{type:e.pointerType,x:e.clientX,y:e.clientY,
      startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY});
    /* Real controls in the pane keep their click: never capture
       their pointer for scrolling or drawing, and never let one
       pose as a pinch finger or leave a stale touch session. */
    if(e.target.closest&&e.target.closest(
      "button,a,input,textarea,select,label,[contenteditable]")){
      pointers.delete(e.pointerId);
      if(touchSession){touchSession.active.delete(e.pointerId);
        if(!touchSession.active.size)touchSession=null}
      return;
    }
    if(e.pointerType==="touch"&&touchCount()>=2){
      if(action&&action.pointerType==="pen"){
        rejected.set(e.pointerId,{palmSize:isPalm(e),x:e.clientX,y:e.clientY,
          sx:e.clientX,sy:e.clientY});
        pointers.delete(e.pointerId);
        try{sc.setPointerCapture(e.pointerId)}catch(err){}
        return;
      }
      if(action&&action.type!=="finger-scroll")cancelAction(true);
      action=null;gesture=null;startGesture();
      /* Prototype captures the pinch fingers too: the second
         finger used to go uncaptured, so lifting it over the
         dock/top bar could strand it in the pointer map. */
      try{sc.setPointerCapture(e.pointerId)}catch(err){}
      e.preventDefault();return;
    }
    if(action&&action.id!==e.pointerId)forceFinishStaleAction(e.pointerId);
    if(tool==="hand"){
      /* Fingers steer in JS in every tool (prototype): native pan
         is off, so a Pencil gesture can never be claimed for
         scrolling before the pen tool engages. */
      if(e.pointerType==="touch"){
        startFingerScroll(e.pointerId,e.clientX,e.clientY);
        try{sc.setPointerCapture(e.pointerId)}catch(err){}
        e.preventDefault();
      }else{
        action={type:"drag-scroll",id:e.pointerId,pointerType:e.pointerType,
          x:e.clientX,y:e.clientY,sl:sc.scrollLeft,st:sc.scrollTop};
        try{sc.setPointerCapture(e.pointerId)}catch(err){}
      }
      return;
    }
    if(e.pointerType==="touch"&&fingerShouldScroll()){
      startFingerScroll(e.pointerId,e.clientX,e.clientY);
      try{sc.setPointerCapture(e.pointerId)}catch(err){}
      e.preventDefault();return;
    }
    if(action||!pageEl)return;
    e.preventDefault();
    try{sc.setPointerCapture(e.pointerId)}catch(err){}
    const page=+pageEl.dataset.page,p=pagePoint(pageEl,e);
    startAction(e,pageEl,page,p);
    if(action)action.pointerType=e.pointerType;
    updateInkCursor(e,pageEl);
  });
  sc.addEventListener("pointermove",e=>{
    if(rejected.has(e.pointerId)){
      /* Rejected contacts never move the sheet, but keep tracking
         where they are: a finger resting during writing becomes
         the scroll finger on pen-up and must not jump from a
         stale position. */
      const info=rejected.get(e.pointerId);
      info.x=e.clientX;info.y=e.clientY;
      if(!penDown&&!penActive)reactivateRejected();
      if(rejected.has(e.pointerId)){
        /* A palm-sized contact that deliberately drags with the
           pen up is a thumb/finger pad trying to scroll, not a
           resting palm: promote it instead of leaving that whole
           contact dead until lift-and-retry. While the pen is
           down nothing here runs, so palm rejection while
           writing is unchanged. Scroll starts at the current
           position — no jump. */
        if(info.palmSize&&e.pointerType==="touch"&&(e.buttons&1)&&
           !penDown&&!penActive&&!action&&!gesture&&touchCount()===0&&
           (tool==="hand"||fingerShouldScroll())&&
           Math.hypot(e.clientX-(info.sx??info.x),
                      e.clientY-(info.sy??info.y))>30){
          rejected.delete(e.pointerId);
          pointers.set(e.pointerId,{type:"touch",x:e.clientX,y:e.clientY,
            startX:e.clientX,startY:e.clientY,
            lastX:e.clientX,lastY:e.clientY});
          beginTouchSession(e);
          if(touchSession)touchSession.moved=99;
          startFingerScroll(e.pointerId,e.clientX,e.clientY);
          try{sc.setPointerCapture(e.pointerId)}catch(err){}
          e.preventDefault();
        }
        return;
      }
    }
    /* Rescue: pen is down and moving but no live stroke owns it
       (down landed in the margin, or Safari dropped the down).
       Start the stroke here instead of eating the whole word. */
    const penDragTool=tool==="hand"||
      ["pen","pencil","highlighter","eraser","select"].includes(tool)||
      (tool==="shapes"&&["line","arrow","rect","circle","triangle","ruler"]
        .includes(shapeType));
    if(e.pointerType==="pen"&&(e.buttons&1)&&penDragTool&&
       (!action||action.id!==e.pointerId)){
      const pageEl=e.target.closest?e.target.closest(".pdf-page"):null;
      if(pageEl){
        markStylusDetected();
        revertRecentTouchSteer();
        forceFinishStaleAction(e.pointerId);
        penDown=true;penActive=true;
        pointers.set(e.pointerId,{type:"pen",x:e.clientX,y:e.clientY,
          startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY});
        e.preventDefault();
        try{sc.setPointerCapture(e.pointerId)}catch(err){}
        if(tool==="hand")setTool("pen",true);
        startAction(e,pageEl,+pageEl.dataset.page,pagePoint(pageEl,e));
        if(action)action.pointerType="pen";
        updateInkCursor(e,pageEl);
        return;
      }
    }
    const rec=pointers.get(e.pointerId);
    const recPrevX=rec?rec.x:e.clientX,recPrevY=rec?rec.y:e.clientY;
    if(rec){
      rec.x=e.clientX;rec.y=e.clientY;
      if(touchSession&&rec.type==="touch")
        touchSession.moved=Math.max(touchSession.moved,
          Math.hypot(e.clientX-rec.startX,e.clientY-rec.startY));
    }
    /* Scroll rescue, mirroring the pen rescue above: a finger
       that is down and moving but owns no scroll — its action
       was finished by a stray capture loss/cancel during a
       pause, it is the remaining pinch finger, or its down was
       consumed elsewhere — starts scrolling from here instead
       of staying dead until lift-and-retry. Scroll tools only:
       a finger that draws (no stylus seen) is never hijacked,
       and nothing runs while the pen is down. */
    if(e.pointerType==="touch"&&(e.buttons&1)&&!penDown&&!penActive&&
       (tool==="hand"||fingerShouldScroll())&&!gesture&&
       (!action||action.id!==e.pointerId)&&
       !(action&&action.type!=="finger-scroll")){
      if(action&&action.type==="finger-scroll"&&action.id!==e.pointerId){
        /* Stale scroll owner: finish it (no glide — the rescue
           scroll cancels momentum as it starts) and take over. */
        forceFinishStaleAction(e.pointerId);
      }
      if(!pointers.has(e.pointerId)){
        pointers.set(e.pointerId,{type:"touch",x:e.clientX,y:e.clientY,
          startX:recPrevX,startY:recPrevY,lastX:e.clientX,lastY:e.clientY});
        beginTouchSession(e);
        if(touchSession)touchSession.moved=Math.max(touchSession.moved,99);
      }
      if(touchCount()>=2){gesture=null;startGesture();e.preventDefault();return}
      startFingerScroll(e.pointerId,e.clientX,e.clientY);
      /* Pan this event's own delta too, so the rescue move is
         not a dead frame. */
      sc.scrollLeft-=(e.clientX-recPrevX);
      sc.scrollTop-=(e.clientY-recPrevY);
      action.moved=Math.hypot(e.clientX-recPrevX,e.clientY-recPrevY);
      try{sc.setPointerCapture(e.pointerId)}catch(err){}
      e.preventDefault();return;
    }
    if(action&&action.id===e.pointerId&&action.captureLost){
      action.captureLost=false;
      const r=pointers.get(e.pointerId);if(r)r.captureLost=false;
      try{sc.setPointerCapture(e.pointerId)}catch(err){}
    }
    const pageEl=e.target.closest?e.target.closest(".pdf-page"):null;
    if(!action&&!gesture)updateInkCursor(e,pageEl);
    if(gesture&&touchCount()>=2){
      e.preventDefault();
      /* Prototype pinch: applied synchronously in the move event,
         never deferred to a frame the fingers may not wait for. */
      const pts=[...pointers.values()].filter(p=>p.type==="touch").slice(0,2);
      if(pts.length<2)return;
      const dist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      const midX=(pts[0].x+pts[1].x)/2,midY=(pts[0].y+pts[1].y)/2;
      sc.scrollLeft-=midX-gesture.midX;
      sc.scrollTop-=midY-gesture.midY;
      if(gesture.dist>10&&dist>10){
        const next=Math.min(2.5,Math.max(.55,gesture.zoom*dist/gesture.dist));
        if(Math.abs(next-zoom[k])>.001){
          const r=sc.getBoundingClientRect(),ratio=next/zoom[k];
          zoom[k]=next;applyZoom(k);
          sc.scrollLeft+=(midX-r.left+sc.scrollLeft)*(ratio-1);
          sc.scrollTop+=(midY-r.top+sc.scrollTop)*(ratio-1);
        }
      }
      gesture.midX=midX;gesture.midY=midY;
      return;
    }
    if(!action||action.id!==e.pointerId)return;
    e.preventDefault();
    if(action.type==="drag-scroll"){
      sc.scrollLeft=action.sl-(e.clientX-action.x);
      sc.scrollTop=action.st-(e.clientY-action.y);return;
    }
    if(action.type==="finger-scroll"){
      const now=performance.now(),dt=Math.max(now-(action.lastT||now),1);
      const dx=e.clientX-action.lastX,dy=e.clientY-action.lastY;
      action.vx=(action.vx||0)*.7+(dx/dt)*.3;
      action.vy=(action.vy||0)*.7+(dy/dt)*.3;
      action.lastT=now;
      action.moved=(action.moved||0)+Math.hypot(dx,dy);
      sc.scrollLeft-=dx;sc.scrollTop-=dy; /* prototype: pan in the event */
      action.lastX=e.clientX;action.lastY=e.clientY;return;
    }
    const aspect=pageAspect(k,action.page);
    if(action.type==="stroke-erase"){
      let events=e.getCoalescedEvents?e.getCoalescedEvents():[e];
      if(!events.length)events=[e];
      events.forEach(ev=>eraseAt(action.page,pagePoint(action.pageEl,ev)));
      updateInkCursor(e,action.pageEl);return;
    }
    if(action.type==="lasso"){
      const p=pagePoint(action.pageEl,e);
      if(pointDistance(p,action.points[action.points.length-1],aspect)>0.002){
        action.points.push(p);action.moved=true;
        overlayState.lasso=action.points;redrawOverlay(k,action.page);
      }
      return;
    }
    if(action.type==="transform"){
      const p=pagePoint(action.pageEl,e);
      const originals=cloneInk(action.originals);
      const byId=new Map(originals.map(o=>[o.id,o]));
      inkState[k].objects=inkState[k].objects.map(o=>byId.get(o.id)||o);
      const objs=selectedObjects(k);
      if(action.mode==="move"){
        const dx=p[0]-action.start[0],dy=p[1]-action.start[1];
        objs.forEach(o=>translateObject(o,dx,dy));
        action.moved=action.moved||Math.hypot(dx,dy*aspect)>0.002;
      }else if(action.mode==="resize"){
        let sx=(p[0]-action.anchor[0])/(action.corner[0]-action.anchor[0]||0.001);
        let sy=(p[1]-action.anchor[1])/(action.corner[1]-action.anchor[1]||0.001);
        sx=Math.max(0.12,Math.min(5,sx));sy=Math.max(0.12,Math.min(5,sy));
        if(e.shiftKey){const s=Math.max(sx,sy);sx=s;sy=s}
        objs.forEach(o=>scaleObject(o,action.anchor,sx,sy));
        action.moved=true;
      }else if(action.mode==="rotate"){
        let angle=Math.atan2((p[1]-action.center[1])*aspect,
          p[0]-action.center[0])-action.startAngle;
        const step=Math.PI/12,nearest=Math.round(angle/step)*step;
        if(e.shiftKey||Math.abs(angle-nearest)<0.05)angle=nearest;
        objs.forEach(o=>rotateObject(o,action.center,angle,aspect));
        action.moved=true;
      }
      redrawOverlay(k,action.page);return;
    }
    if(action.type!=="draw")return;
    updateInkCursor(e,action.pageEl);
    let events=e.getCoalescedEvents?e.getCoalescedEvents():[e];
    if(!events.length)events=[e];
    const lastEv=events[events.length-1];
    if(lastEv.clientX!==e.clientX||lastEv.clientY!==e.clientY)
      events=events.concat(e);
    /* Coalesced Pencil events only — no predicted points, so ink
       never runs ahead of the tip and never jumps back. Points
       closer than the prototype minimum are skipped except the
       last event of the batch, which always lands. */
    const minDist=Math.max(.0004,.0008/Math.max(zoom[k],.1));
    events.forEach((ev,evIndex)=>{
      const raw=pagePoint(action.pageEl,ev);
      action.rawLast=raw;
      if(action.points&&!action.recognized){
        const settings=action.settings||{};
        const last=action.points[action.points.length-1];
        if(pointDistance(raw,last,aspect)<minDist&&evIndex<events.length-1)return;
        const pt=streamlinePoint(raw,last,settings);
        const velocity=pointDistance(raw,action.rawPrevious||raw,aspect)*1000;
        action.rawPrevious=raw;
        const rawP=rawPressureFor(ev,velocity);
        action.pressure=(action.pressure===undefined?rawP:
          action.pressure+(rawP-action.pressure)*.6);
        const width=action.kind==="eraser"?action.width:
          strokeWidthFor(ev,settings,action.pressure);
        const alpha=action.kind==="eraser"?1:strokeAlphaFor(ev,settings);
        action.points.push([pt[0],pt[1],width,alpha]);
        action.x1=pt[0];action.y1=pt[1];
        clearTimeout(action.holdTimer);
        if(settings.snap&&["pen","pencil"].includes(action.kind)&&
           action.points.length>7){
          const holdPoint=raw.slice();
          action.holdTimer=setTimeout(()=>{
            if(!action||action.recognized)return;
            if(pointDistance(action.rawLast,holdPoint,aspect)>0.006)return;
            const recognized=recognizeStroke(action.points);
            if(!recognized)return;
            action.recognized=true;
            action.kind=recognized.kind;
            action.x0=recognized.x0;action.y0=recognized.y0;
            action.x1=recognized.x1;action.y1=recognized.y1;
            action.points=null;action.renderers=null;
            overlayState.live=action;redrawOverlay(k,action.page);
          },560);
        }
      }else{
        const snapped=snapShapeEndpoint(action,raw,ev,aspect);
        action.x1=snapped[0];action.y1=snapped[1];
      }
    });
    overlayState.live=action;
    if(action.points&&!action.recognized)drawLiveSegments(k,action);
    else redrawOverlay(k,action.page);
  });
  function finishAction(e,cancelled){
    if(e.pointerType==="pen"){penDown=false;penActive=false;
      penLiftedAt=Date.now();penLiftedAtGlobal=Date.now()}
    const wasTouch=e.pointerType==="touch";
    pointers.delete(e.pointerId);rejected.delete(e.pointerId);
    if(gesture&&touchCount()<2)gesture=null;
    let finishedScroll=false;
    if(action&&action.id===e.pointerId){
      clearTimeout(action.holdTimer);
      const finished=action;action=null;
      finishedScroll=finished.type==="finger-scroll"||
        finished.type==="drag-scroll";
      /* Prototype glide condition: only when no finger remains.
         With a resting/remaining finger still down, the glide
         fought that finger's scroll, which never gets a fresh
         pointerdown to cancel it. */
      if(finished.type==="finger-scroll"&&!cancelled&&!penDown&&
         touchCount()===0&&
         performance.now()-(finished.lastT||0)<90&&
         Math.hypot(finished.vx||0,finished.vy||0)>.15)
        startScrollMomentum(finished.vx,finished.vy);
      if(cancelled&&finished.type!=="draw"&&finished.before){
        /* Transform/lasso/erase cancel restores. A draw cancel
           commits the points already laid down, exactly like the
           prototype (pointerup and pointercancel both end the
           stroke): if Safari ever cancels mid-word, the word
           stays instead of vanishing. */
        inkState[k].objects=cloneInk(finished.before);
        redrawPage(k,finished.page);clearOverlay();
      }else if(finished.type==="draw"){
        const aspect=pageAspect(k,finished.page);
        if(finished.points){
          /* The pointer-up position is deliberately NOT added: as
             the Pencil lifts it flicks onward, and landing that
             point drew a catch-up line past where the writing
             stopped (the self-finishing tail). The stroke ends at
             the last point received while the pen was down. Points
             are stored as drawn — no simplification — so replay
             reproduces the live ink exactly. */
          finished.points=finished.points.map(pt=>[
            Math.round(pt[0]*1e5)/1e5,Math.round(pt[1]*1e5)/1e5,
            Math.round(pt[2]*1e6)/1e6,
            pt[3]===undefined?1:Math.round(pt[3]*1000)/1000]);
          finishLiveSegments(k,finished);
        }
        const tiny=["line","arrow","rect","circle","triangle","ruler"]
          .includes(finished.kind)&&
          pointDistance([finished.x0,finished.y0],[finished.x1,finished.y1],aspect)<0.004;
        let drawnObj=null;
        if(!tiny){
          drawnObj={id:inkId(),page:finished.page,kind:finished.kind,
            style:finished.style,color:finished.color,width:finished.width,
            opacity:finished.opacity,fill:!!finished.fill,rotation:0};
          if(finished.points)drawnObj.points=finished.points;
          else{drawnObj.x0=finished.x0;drawnObj.y0=finished.y0;
            drawnObj.x1=finished.x1;drawnObj.y1=finished.y1}
          inkState[k].objects.push(drawnObj);
        }
        if(drawnObj){
          pushInkHistory(k,finished.before);
          const c=pageInkCanvas(k,finished.page);
          const live=pageLiveCanvas(k,finished.page,false);
          /* Commit by transferring the live bitmap onto the ink
             canvas. Same backing size, same page box: committed
             ink is the live ink pixel for pixel — zero snap on
             pen-up at any zoom, and no full-page redraw between
             words. Eraser (destination-out) and pencil (grain)
             commit through the object renderer instead. */
          if(finished.points&&
             finished.kind!=="eraser"&&finished.kind!=="pencil"&&
             c&&live&&c.width&&live.width===c.width&&live.height===c.height){
            c.getContext("2d").drawImage(live,0,0);
          }else if(c&&c.width){
            drawObject(c.getContext("2d"),drawnObj,c.width,c.height);
          }else redrawPage(k,finished.page);
          clearOverlay();redrawOverlays(k);syncUndo();
          scheduleAnnotationSave(k);updateSelectionBar();
        }else{clearOverlay();redrawOverlay(k,finished.page);syncUndo()}
      }else if(finished.type==="stroke-erase"){
        clearOverlay();commitLiveInk(k,finished.before,finished.page);
      }else if(finished.type==="transform"){
        clearOverlay();
        if(finished.moved)commitLiveInk(k,finished.before,finished.page);
        else{redrawPage(k,finished.page);redrawOverlay(k,finished.page)}
      }else if(finished.type==="lasso"){
        const aspect=pageAspect(k,finished.page);
        let ids=[];
        if(finished.moved&&finished.points.length>2){
          const poly=inkSettings.select.mode==="object"?
            [[finished.start[0],finished.start[1]],
             [finished.points[finished.points.length-1][0],finished.start[1]],
             finished.points[finished.points.length-1],
             [finished.start[0],finished.points[finished.points.length-1][1]]]:
            finished.points;
          inkState[k].objects.filter(o=>o.page===finished.page).forEach(o=>{
            const center=objectCenter(o);
            const points=o.points||[center];
            if(pointInPolygon(center,poly)||
               points.some(p=>pointInPolygon(p,poly)))
              ids.push(...expandGroupSelection(k,o));
          });
          ids=[...new Set(ids)];
        }
        clearOverlay();setSelection(k,finished.page,ids);
        if(ids.length)toast(ids.length+" selected");
      }
      hideInkCursor();
    }
    /* Remaining-finger handover, not just after a pinch: if a
       finger is still on the sheet when the scrolling finger
       lifts (resting finger, pinch partner), it becomes the
       scroll finger immediately instead of sitting dead in the
       pointer map and turning the next touch into a pinch. */
    if(wasTouch&&!penDown&&!penActive&&touchCount()>=1&&!action&&
       (tool==="hand"||fingerShouldScroll())){
      if(touchCount()>=2){gesture=null;startGesture()}
      else{
        const entry=[...pointers.entries()].find(([,v])=>v.type==="touch");
        if(entry)startFingerScroll(entry[0],entry[1].x,entry[1].y,true);
      }
    }
    /* a resting finger becomes the scroll finger the instant the
       pen lifts; a flicked scroll keeps gliding like native */
    if(e.pointerType==="pen")reactivateRejected();
    /* Prototype never releases capture by hand — the browser
       releases it implicitly after pointerup/cancel. The manual
       release queued a lostpointercapture after every scroll,
       which could land on a reused pointerId's next scroll and
       finish it before it moved. Pen/draw finishes unchanged. */
    if(!finishedScroll)try{
      if(sc.hasPointerCapture&&sc.hasPointerCapture(e.pointerId))
        sc.releasePointerCapture(e.pointerId);
    }catch(err){}
    if(wasTouch)endTouchSession(e,cancelled);
  }
  sc.addEventListener("pointerup",e=>finishAction(e,false));
  sc.addEventListener("pointercancel",e=>finishAction(e,true));
  /* A palm/finger lifting over the dock or top bar never reaches
     the pane: clean it up at window level so it cannot pose as a
     second finger and break the next scroll. */
  ["pointerup","pointercancel"].forEach(ev=>
    window.addEventListener(ev,e=>{
      if(pointers.has(e.pointerId)||rejected.has(e.pointerId)||
         (action&&action.id===e.pointerId))
        finishAction(e,ev==="pointercancel");
    }));
  sc.addEventListener("lostpointercapture",e=>{
    /* A scroll/pinch contact that loses capture mid-gesture
       (Safari gesture takeover, reused pointerId) is not
       finished here: finishing it left the still-down finger
       dead until lift-and-retry — the stop-start scroll. Mark
       it; its next move re-captures (rescue above), its lift
       finishes via pointerup/window, and a fresh finger prunes
       it if the lift never arrives. Pen/draw keep the
       prototype behaviour: capture loss ends the stroke. */
    if(action&&action.id===e.pointerId&&
       (action.type==="finger-scroll"||action.type==="drag-scroll")){
      action.captureLost=true;
      const rec=pointers.get(e.pointerId);if(rec)rec.captureLost=true;
      return;
    }
    if(gesture&&pointers.has(e.pointerId)){
      const rec=pointers.get(e.pointerId);if(rec)rec.captureLost=true;
      return;
    }
    if(action&&action.id===e.pointerId)finishAction(e,false);
  });
  sc.addEventListener("pointerleave",e=>{
    if(e.pointerType!=="touch"&&(!action||action.id!==e.pointerId))hideInkCursor();
  });
  sc.addEventListener("dblclick",()=>{
    if(tool!=="hand")return;
    setZoom(k,zoom[k]>1.05?1:1.8);
  });
});
$("#panes").addEventListener("gesturestart",e=>e.preventDefault());
$("#undoBtn").onclick=()=>undoInk(activePane);
$("#redoBtn").onclick=()=>redoInk(activePane);
window.addEventListener("resize",()=>{sizeInk("paper");sizeInk("ms");applyZoom("paper");applyZoom("ms")});
applyToolbarSettings();setTool("hand");syncUndo();syncDeskMenu();
beginAnnotationSession(annotationIdentityForDoc(currentDoc));
window.PaperflyInk={
  version:2,
  counts:()=>({paper:inkState.paper.objects.length,ms:inkState.ms.objects.length}),
  objects:k=>cloneInk(inkState[k||activePane].objects),
  save:()=>{flushAnnotationSaves();return annotationSaveQueue},
  clear:scope=>clearInkScope(scope||"document"),
  settings:()=>cloneInk(inkSettings)
};

/* ================= timer, done, menu, calculator ================= */
let timerSec=0,timerInt=null;
function fmtTimer(s){const m=Math.floor(s/60),r=s%60;return m+":"+String(r).padStart(2,"0")}
function resetTimer(){clearInterval(timerInt);timerInt=null;timerSec=0;
  $("#timerVal").textContent="0:00";$("#timerBtn").classList.remove("on")}
$("#timerBtn").onclick=()=>{
  if(timerInt){clearInterval(timerInt);timerInt=null;$("#timerBtn").classList.remove("on");
    toast("Timer paused at "+fmtTimer(timerSec))}
  else{timerInt=setInterval(()=>{timerSec++;$("#timerVal").textContent=fmtTimer(timerSec)},1000);
    $("#timerBtn").classList.add("on");toast("Timer running")}
};
const DONE_ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
function resetDone(){const b=$("#doneBtn");b.classList.remove("done");
  b.innerHTML=DONE_ICO+"<span>Mark done</span>"}
$("#doneBtn").onclick=e=>{
  const b=e.currentTarget,on=b.classList.toggle("done");
  b.innerHTML=DONE_ICO+"<span>"+(on?"Done":"Mark done")+"</span>";
  lastOpened.finished=on;renderContinue();saveState();
  toast(on?`Marked done in ${fmtTimer(timerSec)}`:"Marked as not done");
};

$("#menuBtn").onclick=()=>{
  const m=$("#menuPop"),open=m.classList.toggle("show");
  $("#menuBtn").setAttribute("aria-expanded",open);syncDeskMenu()};
$("#menuThresholds").onclick=()=>{$("#menuPop").classList.remove("show");
  $("#menuBtn").setAttribute("aria-expanded","false");switchDeskDoc("gt")};
$("#menuReport").onclick=()=>{$("#menuPop").classList.remove("show");
  $("#menuBtn").setAttribute("aria-expanded","false");switchDeskDoc("er")};
$("#menuSplit").onclick=()=>{$("#menuPop").classList.remove("show");setSplit(!split)};
$("#menuOrig").onclick=()=>{$("#menuPop").classList.remove("show");
  const o=$("#wsOpenOrig");
  if(o&&o.href&&!o.hidden)window.open(o.href,"_blank","noopener");
  else toast("No original PDF for this paper")};
$("#menuTimerReset").onclick=()=>{resetTimer();$("#menuPop").classList.remove("show");toast("Timer reset")};
$("#menuLibrary").onclick=()=>{$("#menuPop").classList.remove("show");openPapersHome()};
$("#menuUpload").onclick=()=>{$("#menuPop").classList.remove("show");$("#pdfInput").click()};

/* Calculator state machine. Bugs fixed in this pass:
   - chained divide-by-zero showed "NaN" (operator path never
     checked the result); overflow showed "Infinity"
   - expression line showed raw float noise (0.30000000000004)
   - Del edited a finished result / the accumulator display, then
     the next digit silently replaced the edit
   - +/- on 0 could not start a negative number; "-0" then a digit
     produced "-05"; long entries overflowed the display
   - % after + / - now means percent of the accumulator
     (200 + 10% = 220), repeat = repeats the last operation,
     Error locks until C or a fresh digit, keyboard works. */
const calc={acc:null,op:null,entry:"0",fresh:true,lastOp:null,lastB:null};
function calcFmt(v){
  if(typeof v!=="number"||!isFinite(v))return "Error";
  if(v===0)return "0";
  const r=parseFloat(v.toPrecision(12));
  if(Math.abs(r)>=1e12||Math.abs(r)<1e-9){
    return r.toExponential(6).replace(/\.?0+e/,"e").replace("e+","e");
  }
  return String(r);
}
function calcShow(){
  const val=$("#calcVal");
  val.textContent=calc.entry;
  val.style.fontSize=calc.entry.length>14?"1.05rem":
    calc.entry.length>10?"1.35rem":"";
  $("#calcExpr").textContent=calc.acc!==null&&calc.op?
    calcFmt(calc.acc)+" "+calc.op:"";
}
function calcApply(a,b,op){
  if(op==="+")return a+b; if(op==="\u2212")return a-b;
  if(op==="\u00d7")return a*b; if(op==="\u00f7")return b===0?NaN:a/b;
  return b;
}
function calcError(){
  calc.acc=null;calc.op=null;calc.lastOp=null;calc.lastB=null;
  calc.entry="Error";calc.fresh=true;
}
function calcKey(k){
  const isError=calc.entry==="Error";
  if(/[0-9]/.test(k)){
    if(calc.fresh||isError){calc.entry=k;calc.fresh=false;
      if(isError){calc.acc=null;calc.op=null}}
    else if(calc.entry==="0")calc.entry=k;
    else if(calc.entry==="-0")calc.entry="-"+k;
    else if(calc.entry.replace(/[-.]/g,"").length<12)calc.entry+=k;
  }
  else if(k==="."){
    if(calc.fresh||isError){calc.entry="0.";calc.fresh=false;
      if(isError){calc.acc=null;calc.op=null}}
    else if(!calc.entry.includes("."))calc.entry+=".";
  }
  else if(k==="C"){calc.acc=null;calc.op=null;calc.lastOp=null;
    calc.lastB=null;calc.entry="0";calc.fresh=true}
  else if(isError){/* locked: only C or a fresh digit recovers */}
  else if(k==="Del"){
    if(!calc.fresh){
      calc.entry=calc.entry.length>1?calc.entry.slice(0,-1):"0";
      if(calc.entry==="-"||calc.entry==="")calc.entry="0";
    }
  }
  else if(k==="\u00b1"){
    if(calc.fresh&&calc.acc!==null&&calc.op){
      calc.entry="-0";calc.fresh=false; /* start a negative operand */
    }else if(calc.entry.startsWith("-"))calc.entry=calc.entry.slice(1);
    else{calc.entry="-"+calc.entry;
      if(calc.entry==="-0")calc.fresh=false} /* type the negative */
  }
  else if(k==="%"){
    const v=parseFloat(calc.entry)||0;
    const r=(calc.acc!==null&&calc.op&&!calc.fresh&&(calc.op==="+"||calc.op==="\u2212"))
      ?calc.acc*v/100:v/100;
    calc.entry=calcFmt(r);calc.fresh=true;
    if(calc.entry==="Error")calcError();
  }
  else if(k==="="){
    if(calc.acc!==null&&calc.op){
      const b=parseFloat(calc.entry)||0;
      const r=calcApply(calc.acc,b,calc.op);
      if(!isFinite(r))calcError();
      else{calc.lastOp=calc.op;calc.lastB=b;calc.entry=calcFmt(r);
        calc.acc=null;calc.op=null;calc.fresh=true}
    }else if(calc.lastOp){
      const r=calcApply(parseFloat(calc.entry)||0,calc.lastB,calc.lastOp);
      if(!isFinite(r))calcError();
      else{calc.entry=calcFmt(r);calc.fresh=true}
    }
  }
  else{ /* operator */
    const v=parseFloat(calc.entry)||0;
    if(calc.acc!==null&&calc.op&&!calc.fresh){
      const r=calcApply(calc.acc,v,calc.op);
      if(!isFinite(r)){calcError();calcShow();return}
      calc.acc=r;
    }else if(!(calc.acc!==null&&calc.op&&calc.fresh)){
      calc.acc=v;
    } /* else: changing operator before typing the operand */
    calc.op=k;calc.entry=calcFmt(calc.acc);calc.fresh=true;
    if(calc.entry==="Error")calcError();
  }
  calcShow();
}
document.addEventListener("keydown",e=>{
  if(!$("#calcPop").classList.contains("show"))return;
  if(e.target.closest&&e.target.closest("input,textarea,[contenteditable]"))return;
  const map={"*":"\u00d7","/":"\u00f7","-":"\u2212","Enter":"=","=":"=",
    "Backspace":"Del","Escape":"C","%":"%",".":".","+":"+"};
  const k=/[0-9]/.test(e.key)?e.key:map[e.key];
  if(k){e.preventDefault();e.stopPropagation();calcKey(k)}
},true); /* capture: calculator keys never also trigger desk shortcuts */
$("#calcGrid").innerHTML=["C","Del","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","±","0",".","="]
  .map(k=>`<button data-calc="${k}" class="${"÷×−+".includes(k)?"op":k==="="?"eq":""}">${k}</button>`).join("");
$("#calcGrid").addEventListener("click",e=>{
  const b=e.target.closest("[data-calc]");if(b)calcKey(b.dataset.calc)});
$("#calcBtn").onclick=()=>{
  const c=$("#calcPop"),open=c.classList.toggle("show");
  $("#calcBtn").setAttribute("aria-expanded",open);calcShow();
  if(open)clampCalc()};

/* ---------- Apple Pencil taps on desk UI ----------
   Pencil taps on the selection bar / toolbar / top bar were dead
   (finger worked): Safari does not reliably turn a pen tap inside
   these scrollable glass bars into a click. Fire the button on pen
   pointerup ourselves and swallow the native click if it follows,
   so nothing ever triggers twice. */
(function(){
  const UI=".desk-bar,.desk-toolbar,#selectionBar,#toolSettings,"+
    "#calcPop,#menuPop,#revisionPop,#toast,#textPop";
  let down=null,suppress=null;
  document.addEventListener("pointerdown",e=>{
    if(e.pointerType!=="pen"||!e.target.closest)return;
    const b=e.target.closest("button");
    if(!b||!b.closest(UI))return;
    markStylusDetected();
    down={b,x:e.clientX,y:e.clientY,at:Date.now()};
  },true);
  document.addEventListener("pointerup",e=>{
    if(e.pointerType!=="pen"||!down)return;
    const d=down;down=null;
    const b=e.target.closest?e.target.closest("button"):null;
    if(b!==d.b||b.disabled)return;
    if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>16)return;
    if(Date.now()-d.at>900)return; /* long hold = settings, handled elsewhere */
    suppress={b,until:Date.now()+700};
    b.click();
  },true);
  document.addEventListener("pointercancel",e=>{
    if(e.pointerType==="pen")down=null;
  },true);
  document.addEventListener("click",e=>{
    if(!e.isTrusted||!suppress||Date.now()>suppress.until)return;
    const b=e.target.closest?e.target.closest("button"):null;
    if(b===suppress.b){e.preventDefault();e.stopPropagation();suppress=null}
  },true);
})();

/* ---------- zoom controls inside the dock ---------- */
$("#zoomIn").onclick=()=>setZoom(activePane,zoom[activePane]*1.2);
$("#zoomOut").onclick=()=>setZoom(activePane,zoom[activePane]/1.2);
$("#zoomVal").onclick=()=>setZoom(activePane,1);
syncZoomPill();

/* ---------- calculator: drag anywhere; corner resize scales the
   WHOLE calculator (display, buttons, fonts together) via transform,
   so rows are never clipped or removed ---------- */
const CALC_W=272,CALC_H=440;
function calcScale(){
  const v=parseFloat($("#calcPop").dataset.scale);
  return isFinite(v)&&v>0?v:1;
}
function applyCalcScale(scale){
  const c=$("#calcPop");
  const max=Math.min(1.55,(innerWidth-12)/CALC_W,(innerHeight-12)/CALC_H);
  scale=Math.max(.62,Math.min(Math.max(.62,max),scale));
  c.dataset.scale=scale;
  c.style.transform="scale("+scale+")";
  return scale;
}
function clampCalc(){
  const c=$("#calcPop");if(!c.classList.contains("show"))return;
  applyCalcScale(calcScale()); /* shrink to fit short/landscape screens */
  const r=c.getBoundingClientRect();
  const x=Math.min(Math.max(6,r.left),Math.max(6,innerWidth-r.width-6));
  const y=Math.min(Math.max(6,r.top),Math.max(6,innerHeight-r.height-6));
  c.style.left=x+"px";c.style.top=y+"px";c.style.right="auto";
}
(function(){
  const pop=$("#calcPop"),head=$("#calcHead"),grip=$("#calcResize");
  let drag=null;
  head.addEventListener("pointerdown",e=>{
    if(e.target.closest("button"))return;
    const r=pop.getBoundingClientRect();
    drag={mode:"move",id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top};
    pop.style.left=r.left+"px";pop.style.top=r.top+"px";pop.style.right="auto";
    try{head.setPointerCapture(e.pointerId)}catch(err){}
    e.preventDefault();
  });
  grip.addEventListener("pointerdown",e=>{
    const r=pop.getBoundingClientRect();
    drag={mode:"resize",id:e.pointerId,x:e.clientX,y:e.clientY,
      scale:calcScale()};
    pop.style.left=r.left+"px";pop.style.top=r.top+"px";pop.style.right="auto";
    try{grip.setPointerCapture(e.pointerId)}catch(err){}
    e.preventDefault();e.stopPropagation();
  });
  const move=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    e.preventDefault();
    if(drag.mode==="move"){
      const r=pop.getBoundingClientRect();
      pop.style.left=Math.min(Math.max(6,e.clientX-drag.dx),
        Math.max(6,innerWidth-r.width-6))+"px";
      pop.style.top=Math.min(Math.max(6,e.clientY-drag.dy),
        Math.max(6,innerHeight-r.height-6))+"px";
    }else{
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      const scale=drag.scale+
        (dx*CALC_W+dy*CALC_H)/(CALC_W*CALC_W+CALC_H*CALC_H);
      applyCalcScale(scale);
      clampCalc();
    }
  };
  head.addEventListener("pointermove",move);
  grip.addEventListener("pointermove",move);
  const end=e=>{if(drag&&drag.id===e.pointerId)drag=null};
  head.addEventListener("pointerup",end);
  head.addEventListener("pointercancel",end);
  grip.addEventListener("pointerup",end);
  grip.addEventListener("pointercancel",end);
  $("#calcClose").onclick=()=>{
    pop.classList.remove("show");
    $("#calcBtn").setAttribute("aria-expanded","false")};
  addEventListener("resize",clampCalc);
})();

/* ================= PDF upload ================= */
const pdfInput=$("#pdfInput");
["uploadBtnTop","uploadBtnDash","uploadBtnLib","uploadBtnHome","uploadBtnFoot"].forEach(id=>{
  const b=document.getElementById(id);if(b)b.onclick=()=>pdfInput.click()});
let uploadedBytes=null,uploadedName="";
pdfInput.addEventListener("change",async()=>{
  const f=pdfInput.files[0];if(!f)return;
  uploadedBytes=await f.arrayBuffer();
  uploadedName=f.name;
  beginAnnotationSession({
    key:["upload",f.name,f.size,f.lastModified||0].join("|"),
    meta:{uploaded:true,title:f.name,size:f.size,lastModified:f.lastModified||0},
    uploaded:true});
  pdfPage=1;
  $("#wsTitle").textContent=f.name;
  $("#wsSub").textContent="Your uploaded PDF · mark scheme beside it in side-by-side view";
  $("#wsOpenOrig").hidden=true;
  $("#uploadArea").innerHTML=`
    <button class="row-item" id="openUpload"><span class="chip qp">PDF</span>
      <span style="flex:1;min-width:0"><b>${esc(f.name)}</b><span>${(f.size/1024).toFixed(0)} KB · this session</span></span><svg class="row-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
    <button class="btn btn-sm" id="uploadAnother" style="margin-top:14px">Upload another</button>`;
  $("#openUpload").onclick=()=>{go("workspace");showTab("paper")};
  $("#uploadAnother").onclick=()=>pdfInput.click();
  lastOpened={started:true,uploaded:true,title:f.name,page:1,finished:false,doc:lastOpened.doc};
  if(typeof recordOpened==="function")recordOpened({uploaded:true,title:f.name,page:1});
  renderContinue();
  go("workspace");showTab("paper");
  $("#docPaper").innerHTML="";
  renderPdfInto("paper",null,f.name,uploadedBytes);
  pdfInput.value="";
});

renderShelfTabs();renderSubjectChips();renderDocs();
