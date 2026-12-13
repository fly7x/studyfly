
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
        <small>${d.board==="Cambridge"?"International Education":"International Qualifications"}</small></div>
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
    <div class="page-foot"><span>Flyin desk · ${d.code}/${d.paper}${d.variant||""}</span><span>Page 1</span></div>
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
  const docName=kind==="ms"?"mark scheme":"question paper";
  return `<div class="finder-card">
    <span class="avail-badge">${unreleased?"Not yet released":"Unavailable in Flyin"}</span>
    <h3>${esc(d.subject)} ${esc(d.code)} Paper ${d.paper}${d.variant||""}</h3>
    <p>${esc(d.qual)} · ${esc(d.sess)} ${esc(d.year)} — ${unreleased
      ?`this sitting has not been released, so the ${docName} is not available yet.`
      :`no copy of this ${docName} is available in Flyin. This can happen for locked recent series and subjects with no public archive copy.`}</p>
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
  pdfJsPromise=new Promise((resolve,reject)=>{
    const sc=document.createElement("script");
    sc.src="assets/pdf.min.js";
    sc.onload=()=>{
      try{window.pdfjsLib.GlobalWorkerOptions.workerSrc="assets/pdf.worker.min.js"}catch(e){}
      resolve(window.pdfjsLib)};
    sc.onerror=()=>{pdfJsPromise=null;reject(new Error("PDF reader failed to load"))};
    document.head.appendChild(sc);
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
function pdfRoutes(url){
  const enc=encodeURIComponent(url);
  /* Routes verified live 2026-12-13 against Physics (9-1) 0972/42
     May/June 2026 QP+MS: proxy.cors.dev (keyless, ACAO echo, ~1.3s)
     and corsproxy.link (ACAO *, ~1.5s) both serve the real PDF.
     allorigins (522) and codetabs (521) were down that day, so they
     only join the race late. Pearson sends ACAO:* itself. */
  const routes=[
    {u:"https://proxy.cors.dev/"+url,stall:14000},
    {u:"https://corsproxy.link/?url="+enc,stall:14000}];
  if(/qualifications\.pearson\.com/.test(url))
    routes.unshift({u:url,stall:14000});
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
      const start=()=>{
        if(settled)return;
        fetchAttempt(route,progress,ctrls[i].signal).then(buf=>{
          if(settled)return;
          settled=true;
          timers.forEach(clearTimeout);
          ctrls.forEach((c,j)=>{if(j!==i)c.abort()});
          resolve(buf);
        },fail);
      };
      if(route.delay)timers.push(setTimeout(start,route.delay));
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
function renderDocs(){
  const d=currentDoc;
  const real=realFor(d.code,d.year,d.sess,d.paper,d.variant);
  const leftUrl=real?(d.type==="er"?real.er:d.type==="gt"?real.gt:real.qp):null;
  $("#wsTitle").textContent=`Paper ${d.paper}${d.variant||""} · ${d.sess} ${d.year}`;
  const orig=$("#wsOpenOrig");
  if(real&&leftUrl){orig.href=leftUrl;orig.hidden=false}else orig.hidden=true;
  $("#wsSub").textContent=`${d.subject} ${d.code} · ${d.qual}${real?"":" · "+(isUnreleased(d.year,d.sess)?"not yet released":"unavailable in Flyin")}`;
  $("#paneMs").setAttribute("aria-label","Mark scheme");
  $("#tabPaper").textContent=d.type==="er"?"Report":d.type==="gt"?"Thresholds":"QP";
  $("#tabMs").textContent="MS";
  if(!$("#view-workspace").classList.contains("on"))return;
  if(real&&leftUrl){
    const msFirst=d.type==="ms"&&real.ms;
    const loadPaper=()=>{setRealPane("#panePaper","#wrapPaper",leftUrl,`${d.subject} ${d.code} Paper ${d.paper}${d.variant} ${d.type.toUpperCase()}`);$("#docPaper").innerHTML=""};
    const loadMs=()=>{setRealPane("#paneMs","#wrapMs",real.ms,`${d.subject} ${d.code} Paper ${d.paper}${d.variant} mark scheme`);$("#docMs").innerHTML=""};
    if(msFirst){loadMs();loadPaper()}else{loadPaper();if(real.ms)loadMs()}
    if(!real.ms){
      clearRealPane("#paneMs","#wrapMs");
      $("#docMs").innerHTML=finderHTML(d,"ms");
    }
  }else{
    clearRealPane("#panePaper","#wrapPaper");clearRealPane("#paneMs","#wrapMs");
    $("#docPaper").innerHTML=finderHTML(d,"qp");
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
  clearAllInk();resetDone();resetTimer();
  zoom.paper=1;zoom.ms=1;applyZoom("paper");applyZoom("ms");
  $("#scrollPaper").scrollTop=0;$("#scrollMs").scrollTop=0;
  go("workspace");
  renderDocs();
  if(d.type==="ms"){setSplit(false);showTab("ms")}
  else{showTab("paper")}
  if(pdfState.paper.pages>0&&pdfPage>1)goToPage(pdfPage,true,"paper");
  const real=realFor(d.code,d.year,d.sess,d.paper,d.variant);
  if(!real)toast(isUnreleased(d.year,d.sess)
    ?`${d.sess} ${d.year} has not been released yet`
    :`${d.code} Paper ${d.paper}${d.variant||""} ${d.sess} ${d.year} is unavailable in Flyin`);
}

/* ================= tabs + split ================= */
let split=false,rightMode="ms",activePane="paper";
function showTab(which){
  if(lastOpened.started&&!lastOpened.uploaded){
    lastOpened.doc.type=which==="ms"?"ms":(currentDoc.type==="er"||currentDoc.type==="gt"?currentDoc.type:"qp");
    renderContinue();saveState();
  }
  $("#tabPaper").classList.toggle("on",which==="paper");
  $("#tabMs").classList.toggle("on",which==="ms");
  rightMode="ms";
  activePane=which==="ms"?"ms":"paper";
  if(!split){
    $("#panePaper").classList.toggle("hidden",which!=="paper");
    $("#paneMs").classList.toggle("hidden",which==="paper");
  }
  if(pdfState[activePane].url)boostPdfFetch(pdfState[activePane].url);
  requestAnimationFrame(()=>{sizeInk("paper");sizeInk("ms");updatePageVal();syncUndo()});
}
function setSplit(on){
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
  requestAnimationFrame(()=>{sizeInk("paper");sizeInk("ms");updatePageVal()});
}
$("#tabPaper").onclick=()=>showTab("paper");
$("#tabMs").onclick=()=>showTab("ms");
$("#splitToggle").onclick=()=>{setSplit(!split);
  toast(split?"Side by side: question paper + mark scheme":"Single-document view")};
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
  const wrap=wrapEl(k);
  wrap.style.transformOrigin="top left";
  wrap.style.transform="scale("+zoom[k]+")";
  wrap.style.marginBottom=(wrap.offsetHeight*(zoom[k]-1))+"px";
  wrap.style.marginRight=(wrap.offsetWidth*(zoom[k]-1))+"px";
}
function pageCount(k){
  return pdfState[k].pages||wrapEl(k).querySelectorAll(".doc-page").length||1}
function isRealPane(k){return (k==="paper"?$("#panePaper"):$("#paneMs")).classList.contains("real")}
function rememberPage(n){
  if(lastOpened.page!==n){lastOpened.page=n;
    if(openedHistory.length&&!openedHistory[0].uploaded)openedHistory[0].page=n;
    renderContinue();if(typeof renderDashboardLists==="function")renderDashboardLists();
    saveState()}
}
function currentPdfPage(k){
  const sc=scrollEl(k),els=wrapEl(k).querySelectorAll(".pdf-page");
  if(!els.length)return pdfState[k].page||1;
  const probe=sc.scrollTop+sc.clientHeight*.35;
  let cur=1;
  els.forEach(el=>{
    const top=el.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop;
    if(top<=probe)cur=+el.dataset.page;
  });
  return cur;
}
function updatePageVal(){
  const k=activePane,sc=scrollEl(k),wrap=wrapEl(k),pages=pageCount(k);
  if(isRealPane(k)){
    const cur=pdfState[k].pages?currentPdfPage(k):(pdfState[k].page||1);
    pdfState[k].page=cur;
    if(k==="paper"){pdfPage=cur;if(lastOpened.started&&!lastOpened.uploaded)rememberPage(cur)}
    return;
  }
  const pageH=(wrap.offsetHeight*zoom[k])/pages;
  const cur=Math.min(pages,Math.max(1,Math.floor((sc.scrollTop+sc.clientHeight*.35)/Math.max(pageH,1))+1));
  if(lastOpened.started)rememberPage(cur);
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
  scrollEl(k).addEventListener("scroll",()=>{if(activePane===k)updatePageVal()},{passive:true});
  scrollEl(k).addEventListener("pointerdown",()=>{activePane=k;updatePageVal()});
  /* ctrl/cmd + wheel zooms on desktop; plain wheel scrolls */
  scrollEl(k).addEventListener("wheel",e=>{
    if(!e.ctrlKey&&!e.metaKey)return;
    e.preventDefault();
    zoom[k]=Math.min(2.5,Math.max(.55,zoom[k]*(e.deltaY<0?1.08:0.93)));
    applyZoom(k);
  },{passive:false});
});

/* ================= annotation: ink anchored to its page =================
   Every stroke belongs to one page and is stored in page-relative
   coordinates (x,y in 0..1 across that page). Each page has its own
   ink canvas inside the page element, so ink scrolls and zooms WITH
   the paper — it can never float on the screen or span two pages. */
const PEN_COLORS=["#1c2447","#e11d63","#2563eb","#0a8a4d"];
const HL_COLORS=["#ffd02e","#ff8fb3","#7dd3fc","#86efac"];
const STROKE_SIZES=[0.0022,0.004,0.0075]; /* fraction of page width */
let tool="hand",shapeType="arrow";
let penColor=PEN_COLORS[0],hlColor=HL_COLORS[0],strokeSize=1;
let optionsOpen=false,hintShown=false;
const inkState={paper:{strokes:[],redo:[]},ms:{strokes:[],redo:[]}};

const SHAPE_ICONS={
  line:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 19 19 5"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 18.5 5.5M10 5h8.5v8.5"/></svg>',
  rect:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="6.5" width="16" height="11" rx="1.5"/></svg>',
  circle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="7.5"/></svg>',
  text:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 6V4.5h14V6M12 4.5V19m-3.5 0h7"/></svg>'};
function colorDots(colors,current,group,translucent){
  return colors.map(c=>'<button class="color-dot'+(c===current?" on":"")+'" data-color-group="'+group+
    '" data-color="'+c+'" style="background:'+c+(translucent?";opacity:.75":"")+
    '" aria-label="Colour '+c+'"></button>').join("");
}
function sizeDots(){
  return STROKE_SIZES.map((s,i)=>'<button class="size-dot'+(i===strokeSize?" on":"")+
    '" data-size="'+i+'" aria-label="Stroke size '+(i+1)+'"><i style="width:'+(5+i*5)+'px;height:'+(5+i*5)+'px"></i></button>').join("");
}
function renderToolOptions(scrollToOptions){
  const box=$("#toolOptions");
  let html="";
  if(tool==="pen")
    html='<span class="sep"></span>'+colorDots(PEN_COLORS,penColor,"pen")+
         '<span class="sep"></span>'+sizeDots();
  else if(tool==="highlighter")
    html='<span class="sep"></span>'+colorDots(HL_COLORS,hlColor,"hl",true);
  else if(tool==="shapes")
    html='<span class="sep"></span>'+Object.keys(SHAPE_ICONS).map(t=>
      '<button class="tool shape-tool'+(t===shapeType?" on":"")+'" data-shape="'+t+
      '" aria-label="'+t+'">'+SHAPE_ICONS[t]+'</button>').join("")+
      '<span class="sep"></span>'+colorDots(PEN_COLORS,penColor,"pen")+
      '<span class="sep"></span>'+sizeDots();
  box.innerHTML=html;
  box.hidden=!html||!optionsOpen;
  if(html&&optionsOpen&&scrollToOptions){
    /* slide the bar so the selected tool and its options are visible */
    requestAnimationFrame(()=>{
      const bar=$("#deskToolbar");
      const sel=bar.querySelector('.tool[data-tool="'+tool+'"]');
      const target=sel?sel.offsetLeft-14:Math.max(0,box.offsetLeft-150);
      bar.scrollTo({left:Math.max(0,target),behavior:"smooth"});
    });
  }
}
function showToolHint(){
  if(hintShown)return;hintShown=true;
  const hint=$("#toolHint");
  hint.classList.add("show");
  setTimeout(()=>hint.classList.remove("show"),3000);
}
function setTool(t){
  tool=t;
  optionsOpen=["pen","highlighter","shapes"].includes(t);
  $$("#deskToolbar .tool[data-tool]").forEach(b=>b.classList.toggle("on",b.dataset.tool===t));
  $("#panes").dataset.tool=t;
  $$(".pane-scroll").forEach(sc=>sc.classList.toggle("hand",t==="hand"));
  renderToolOptions(true);
  if(optionsOpen)showToolHint();
}
$$("#deskToolbar .tool[data-tool]").forEach(b=>b.onclick=()=>{
  const t=b.dataset.tool;
  if(t===tool&&["pen","highlighter","shapes"].includes(t)){
    optionsOpen=!optionsOpen;renderToolOptions(optionsOpen);return;
  }
  setTool(t);
});
$("#toolOptions").addEventListener("click",e=>{
  const c=e.target.closest("[data-color]");
  if(c){
    if(c.dataset.colorGroup==="hl")hlColor=c.dataset.color;else penColor=c.dataset.color;
    renderToolOptions();return;
  }
  const sz=e.target.closest("[data-size]");
  if(sz){strokeSize=+sz.dataset.size;renderToolOptions();return}
  const sh=e.target.closest("[data-shape]");
  if(sh){shapeType=sh.dataset.shape;renderToolOptions()}
});
document.addEventListener("pointerdown",e=>{
  if(!e.target.closest("#calcPop,#calcBtn")){$("#calcPop").classList.remove("show");$("#calcBtn").setAttribute("aria-expanded","false")}
  if(!e.target.closest("#menuPop,#menuBtn")){$("#menuPop").classList.remove("show");$("#menuBtn").setAttribute("aria-expanded","false")}
});

function pageInkCanvas(k,page){
  return wrapEl(k).querySelector('.page-ink[data-page="'+page+'"]')}
function sizeInk(k){
  wrapEl(k).querySelectorAll(".page-ink").forEach(c=>{
    const w=c.parentElement.offsetWidth,h=c.parentElement.offsetHeight;
    if(!w||!h)return;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const bw=Math.round(w*dpr),bh=Math.round(h*dpr);
    if(c.width!==bw||c.height!==bh){c.width=bw;c.height=bh;redrawPage(k,+c.dataset.page)}
  });
}
function drawStroke(ctx,s,W,H){
  ctx.save();ctx.lineCap="round";ctx.lineJoin="round";
  const X=x=>x*W,Y=y=>y*H;
  if(s.kind==="text"){
    ctx.fillStyle=s.color;
    ctx.font="700 "+Math.round(s.fontSize*W)+"px Archivo,sans-serif";
    ctx.fillText(s.text,X(s.x),Y(s.y));ctx.restore();return;
  }
  ctx.strokeStyle=s.color;ctx.lineWidth=Math.max(1,s.width*W);
  if(s.kind==="highlighter")ctx.globalAlpha=.38;
  if(s.kind==="eraser")ctx.globalCompositeOperation="destination-out";
  ctx.beginPath();
  if(s.kind==="rect"){
    ctx.strokeRect(X(Math.min(s.x0,s.x1)),Y(Math.min(s.y0,s.y1)),
      Math.abs(X(s.x1)-X(s.x0)),Math.abs(Y(s.y1)-Y(s.y0)));
  }else if(s.kind==="circle"){
    ctx.ellipse((X(s.x0)+X(s.x1))/2,(Y(s.y0)+Y(s.y1))/2,
      Math.abs(X(s.x1)-X(s.x0))/2,Math.abs(Y(s.y1)-Y(s.y0))/2,0,0,Math.PI*2);
    ctx.stroke();
  }else if(s.kind==="line"||s.kind==="arrow"){
    ctx.moveTo(X(s.x0),Y(s.y0));ctx.lineTo(X(s.x1),Y(s.y1));ctx.stroke();
    if(s.kind==="arrow"){
      const a=Math.atan2(Y(s.y1)-Y(s.y0),X(s.x1)-X(s.x0)),head=Math.max(9,s.width*W*4.5);
      ctx.beginPath();
      ctx.moveTo(X(s.x1),Y(s.y1));
      ctx.lineTo(X(s.x1)-head*Math.cos(a-.45),Y(s.y1)-head*Math.sin(a-.45));
      ctx.moveTo(X(s.x1),Y(s.y1));
      ctx.lineTo(X(s.x1)-head*Math.cos(a+.45),Y(s.y1)-head*Math.sin(a+.45));
      ctx.stroke();
    }
  }else{
    const pts=s.points;
    if(pts.length===1){ctx.moveTo(X(pts[0][0]),Y(pts[0][1]));
      ctx.lineTo(X(pts[0][0])+.1,Y(pts[0][1]));}
    else pts.forEach((pt,i)=>i?ctx.lineTo(X(pt[0]),Y(pt[1])):ctx.moveTo(X(pt[0]),Y(pt[1])));
    ctx.stroke();
  }
  ctx.restore();
}
function redrawPage(k,page,live){
  const c=pageInkCanvas(k,page);if(!c||!c.width)return;
  const ctx=c.getContext("2d");
  ctx.clearRect(0,0,c.width,c.height);
  inkState[k].strokes.forEach(s=>{if(s.page===page)drawStroke(ctx,s,c.width,c.height)});
  if(live&&live.page===page)drawStroke(ctx,live,c.width,c.height);
}
function redrawInk(k){
  wrapEl(k).querySelectorAll(".page-ink").forEach(c=>redrawPage(k,+c.dataset.page));
}
function clearAllInk(){
  Object.keys(inkState).forEach(k=>inkState[k]={strokes:[],redo:[]});
  redrawInk("paper");redrawInk("ms");syncUndo();
}
function syncUndo(){
  const st=inkState[activePane];
  $("#undoBtn").classList.toggle("dim",!st.strokes.length);
  $("#redoBtn").classList.toggle("dim",!st.redo.length);
}
let textTarget=null;

/* --- gestures + palm rejection ---
   Hand: one finger scrolls natively.
   Pen/highlighter/shapes/eraser: one finger (or Apple Pencil) writes,
   two fingers scroll + pinch-zoom. A palm is rejected three ways:
   oversized touch contact, any touch while a pen is down (or just
   lifted), and extra touches never start a stroke. */
let penSeenGlobal=false;
["paper","ms"].forEach(k=>{
  const sc=scrollEl(k);
  const pointers=new Map();
  let drawing=null,gesture=null,penDown=false,penLiftedAt=0;
  const pagePoint=(pageEl,e)=>{
    const r=pageEl.getBoundingClientRect();
    return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];
  };
  /* a fingertip reports roughly 18-38px of contact on iPad/iPhone;
     a resting palm reports far more, and an Apple Pencil ~1px */
  const isPalm=e=>e.pointerType==="touch"&&
    ((e.width||0)>42||(e.height||0)>42||(e.width||0)*(e.height||0)>1500);
  const cancelDrawing=()=>{
    if(drawing){const pg=drawing.page;drawing=null;redrawPage(k,pg)}
  };
  sc.addEventListener("pointerdown",e=>{
    activePane=k;
    if(tool==="hand")return;
    if(isPalm(e))return;                                   /* palm */
    /* While the Pencil is down (or just lifted) a touch is a palm:
       ignore it completely — never let it join the gesture and
       cancel the stroke being written. Once a Pencil has been used
       on this desk, touches never draw at all (stylus writes, two
       fingers scroll); finger-writing still works where no Pencil
       has been used, e.g. on a phone. */
    if(e.pointerType==="touch"&&(penDown||Date.now()-penLiftedAt<900))return;
    if(e.pointerType==="pen"){penDown=true;penSeenGlobal=true;cancelDrawing()}
    else if(e.pointerType==="touch"&&penSeenGlobal){
      pointers.set(e.pointerId,{type:e.pointerType,x:e.clientX,y:e.clientY});
      if(pointers.size===2&&!drawing){
        const pts=[...pointers.values()];
        gesture={dist:Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y),
          midX:(pts[0].x+pts[1].x)/2,midY:(pts[0].y+pts[1].y)/2,zoom:zoom[k]};
      }
      return;
    }
    pointers.set(e.pointerId,{type:e.pointerType,x:e.clientX,y:e.clientY});
    if(pointers.size===2){
      cancelDrawing();                                     /* two fingers: scroll/pinch */
      const pts=[...pointers.values()];
      gesture={dist:Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y),
        midX:(pts[0].x+pts[1].x)/2,midY:(pts[0].y+pts[1].y)/2,zoom:zoom[k]};
      return;
    }
    if(pointers.size>2||drawing)return;
    const pageEl=e.target.closest?e.target.closest(".pdf-page"):null;
    if(!pageEl)return;
    e.preventDefault();
    const page=+pageEl.dataset.page,[x,y]=pagePoint(pageEl,e);
    if(tool==="shapes"&&shapeType==="text"){
      textTarget={k,page,x,y};
      const pop=$("#textPop"),pr=$("#panes").getBoundingClientRect();
      pop.style.left=Math.max(8,Math.min(pr.width-300,e.clientX-pr.left))+"px";
      pop.style.top=(e.clientY-pr.top+12)+"px";
      pop.classList.add("show");$("#textInput").value="";$("#textInput").focus();
      pointers.delete(e.pointerId);
      return;
    }
    const pressure=e.pointerType==="pen"&&e.pressure>0?e.pressure:.5;
    const base=tool==="highlighter"?0.026:tool==="eraser"?0.04:STROKE_SIZES[strokeSize];
    drawing={id:e.pointerId,page,pageEl,
      kind:tool==="shapes"?shapeType:tool,
      color:tool==="highlighter"?hlColor:penColor,
      width:tool==="pen"?base*(0.7+pressure*0.9):base,
      points:[[x,y]],x0:x,y0:y,x1:x,y1:y};
    try{sc.setPointerCapture(e.pointerId)}catch(err){}
  });
  sc.addEventListener("pointermove",e=>{
    const rec=pointers.get(e.pointerId);
    if(rec){rec.x=e.clientX;rec.y=e.clientY}
    if(gesture&&pointers.size>=2){
      e.preventDefault();
      const pts=[...pointers.values()].slice(0,2);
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
    if(!drawing||drawing.id!==e.pointerId)return;
    e.preventDefault();
    const events=e.getCoalescedEvents?e.getCoalescedEvents():[e];
    events.forEach(ev=>{
      const[x,y]=pagePoint(drawing.pageEl,ev);
      drawing.x1=x;drawing.y1=y;
      if(["pen","highlighter","eraser"].includes(drawing.kind)){
        const last=drawing.points[drawing.points.length-1];
        if(Math.hypot(x-last[0],y-last[1])>0.0008)drawing.points.push([x,y]);
      }
    });
    redrawPage(k,drawing.page,drawing);
  });
  const finish=e=>{
    if(e.pointerType==="pen"){penDown=false;penLiftedAt=Date.now()}
    pointers.delete(e.pointerId);
    if(gesture){if(pointers.size<2)gesture=null;return}
    if(!drawing||drawing.id!==e.pointerId)return;
    const s=drawing;drawing=null;
    const tiny=["line","arrow","rect","circle"].includes(s.kind)&&
      Math.hypot(s.x1-s.x0,s.y1-s.y0)<0.004;
    if(!tiny){
      inkState[k].strokes.push({page:s.page,kind:s.kind,color:s.color,
        width:s.width,points:s.points,x0:s.x0,y0:s.y0,x1:s.x1,y1:s.y1});
      inkState[k].redo=[];
    }
    redrawPage(k,s.page);syncUndo();
  };
  sc.addEventListener("pointerup",finish);
  sc.addEventListener("pointercancel",finish);
  /* mouse drag-to-scroll with the hand tool */
  let drag=null;
  sc.addEventListener("pointerdown",e=>{
    if(tool!=="hand"||e.pointerType!=="mouse")return;
    drag={x:e.clientX,y:e.clientY,sl:sc.scrollLeft,st:sc.scrollTop};
  });
  sc.addEventListener("pointermove",e=>{
    if(!drag)return;
    sc.scrollLeft=drag.sl-(e.clientX-drag.x);
    sc.scrollTop=drag.st-(e.clientY-drag.y);
  });
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>sc.addEventListener(ev,()=>drag=null));
  /* double-tap / double-click with hand toggles zoom */
  sc.addEventListener("dblclick",()=>{
    if(tool!=="hand")return;
    zoom[k]=zoom[k]>1.05?1:1.8;applyZoom(k);
  });
});
/* stop iOS page pinch-zoom fighting the desk pinch */
$("#panes").addEventListener("gesturestart",e=>e.preventDefault());
$("#textAdd").onclick=()=>{
  const v=$("#textInput").value.trim();
  if(v&&textTarget){
    inkState[textTarget.k].strokes.push({page:textTarget.page,kind:"text",
      color:penColor,text:v,x:textTarget.x,y:textTarget.y,fontSize:0.026});
    inkState[textTarget.k].redo=[];
    redrawPage(textTarget.k,textTarget.page);syncUndo();
  }
  $("#textPop").classList.remove("show");
};
$("#textInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("#textAdd").click()});
$("#undoBtn").onclick=()=>{
  const st=inkState[activePane],s=st.strokes.pop();
  if(s){st.redo.push(s);redrawPage(activePane,s.page);syncUndo()}};
$("#redoBtn").onclick=()=>{
  const st=inkState[activePane],s=st.redo.pop();
  if(s){st.strokes.push(s);redrawPage(activePane,s.page);syncUndo()}};
window.addEventListener("resize",()=>{sizeInk("paper");sizeInk("ms")});
setTool("hand");syncUndo();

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
  $("#menuBtn").setAttribute("aria-expanded",open)};
$("#menuClear").onclick=()=>{inkState[activePane]={strokes:[],redo:[]};
  redrawInk(activePane);syncUndo();$("#menuPop").classList.remove("show");toast("Ink cleared from this document")};
$("#menuSplit").onclick=()=>{$("#menuPop").classList.remove("show");setSplit(!split);
  toast(split?"Side by side: question paper + mark scheme":"Single-document view")};
$("#menuOrig").onclick=()=>{$("#menuPop").classList.remove("show");
  const o=$("#wsOpenOrig");
  if(o&&o.href&&!o.hidden)window.open(o.href,"_blank","noopener");
  else toast("No original PDF for this paper")};
$("#menuTimerReset").onclick=()=>{resetTimer();$("#menuPop").classList.remove("show");toast("Timer reset")};
$("#menuLibrary").onclick=()=>{$("#menuPop").classList.remove("show");openPapersHome()};
$("#menuUpload").onclick=()=>{$("#menuPop").classList.remove("show");$("#pdfInput").click()};

const calc={acc:null,op:null,entry:"0",fresh:true};
function calcShow(){$("#calcVal").textContent=calc.entry;
  $("#calcExpr").textContent=calc.acc!==null&&calc.op?calc.acc+" "+calc.op:""}
function calcApply(a,b,op){
  if(op==="+")return a+b; if(op==="−")return a-b;
  if(op==="×")return a*b; if(op==="÷")return b===0?NaN:a/b;
  return b;
}
function calcKey(k){
  if(/[0-9]/.test(k)){calc.entry=calc.fresh||calc.entry==="0"?k:calc.entry+k;calc.fresh=false}
  else if(k==="."){if(calc.fresh){calc.entry="0.";calc.fresh=false}
    else if(!calc.entry.includes("."))calc.entry+="."}
  else if(k==="C"){calc.acc=null;calc.op=null;calc.entry="0";calc.fresh=true}
  else if(k==="Del"){calc.entry=calc.entry.length>1?calc.entry.slice(0,-1):"0"}
  else if(k==="±"){calc.entry=String(-parseFloat(calc.entry)||0)}
  else if(k==="%"){calc.entry=String((parseFloat(calc.entry)||0)/100)}
  else if(k==="="){
    if(calc.acc!==null&&calc.op){
      const r=calcApply(calc.acc,parseFloat(calc.entry),calc.op);
      calc.entry=isNaN(r)?"Error":String(Math.round(r*1e10)/1e10);
      calc.acc=null;calc.op=null;calc.fresh=true}
  }
  else{ /* operator */
    const v=parseFloat(calc.entry)||0;
    if(calc.acc!==null&&calc.op&&!calc.fresh)
      calc.acc=calcApply(calc.acc,v,calc.op);
    else calc.acc=v;
    calc.op=k;calc.entry=String(Math.round(calc.acc*1e10)/1e10);calc.fresh=true;
  }
  calcShow();
}
$("#calcGrid").innerHTML=["C","Del","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","±","0",".","="]
  .map(k=>`<button data-calc="${k}" class="${"÷×−+".includes(k)?"op":k==="="?"eq":""}">${k}</button>`).join("");
$("#calcGrid").addEventListener("click",e=>{
  const b=e.target.closest("[data-calc]");if(b)calcKey(b.dataset.calc)});
$("#calcBtn").onclick=()=>{
  const c=$("#calcPop"),open=c.classList.toggle("show");
  $("#calcBtn").setAttribute("aria-expanded",open);calcShow()};

/* ================= PDF upload ================= */
const pdfInput=$("#pdfInput");
["uploadBtnTop","uploadBtnDash","uploadBtnLib","uploadBtnHome","uploadBtnFoot"].forEach(id=>{
  const b=document.getElementById(id);if(b)b.onclick=()=>pdfInput.click()});
let uploadedBytes=null,uploadedName="";
pdfInput.addEventListener("change",async()=>{
  const f=pdfInput.files[0];if(!f)return;
  uploadedBytes=await f.arrayBuffer();
  uploadedName=f.name;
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
