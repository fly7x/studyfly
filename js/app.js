
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let toastTimer;
function toast(msg,duration=3200){const t=$("#toast");t.textContent=msg;
  t.classList.remove("notes-undo");t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),duration)}

/* ================= saved on this device =================
   Favourite subjects, starred
   subjects/papers, the last paper opened (and its page) and recent
   history persist in this browser on this device, so paperfly remembers
   you between visits. Uploaded PDFs themselves cannot be kept. */
const PAPERFLY_STORE_KEY="flyin.v1";
const paperflyStore=(()=>{try{return JSON.parse(localStorage.getItem(PAPERFLY_STORE_KEY))||{}}catch(e){return{}}})();
function saveState(){
  try{
    const data={...paperflyStore};
    if(typeof favSubjects!=="undefined")data.favSubjects=favSubjects;
    if(typeof lib!=="undefined")data.starredSubjects=[...lib.favourites];
    if(typeof starredPapers!=="undefined")data.starredPapers=starredPapers;
    if(typeof lastOpened!=="undefined"&&lastOpened.started&&!lastOpened.uploaded)
      data.lastOpened={started:true,page:lastOpened.page,finished:!!lastOpened.finished,doc:lastOpened.doc};
    if(typeof openedHistory!=="undefined")
      data.openedHistory=openedHistory.filter(h=>!h.uploaded).slice(0,8);
    localStorage.setItem(PAPERFLY_STORE_KEY,JSON.stringify(data));
    Object.assign(paperflyStore,data);
  }catch(e){}
}

// Native controls outside the open dialog must not retain keyboard focus.
let returnFocus;
function dialogState(open){
  if(open)returnFocus=document.activeElement;
  $$("header.site,.mobile-nav,main,footer.site,.back-top").forEach(el=>el.inert=open);
  if(!open)returnFocus?.focus({preventScroll:true});
}

/* ================= routing ================= */
let currentView="home";
let libRendered=false;
function go(view,opts){
  opts=opts||{};
  const was=currentView;
  currentView=view;
  if(was!==view)$("#toast:not(.notes-undo)")?.classList.remove("show");
  $("#headerSearchForm").classList.remove("open");
  $$(".search-results.show").forEach(box=>box.classList.remove("show"));
  if(view==="library")renderPapersPage();
  $$(".view").forEach(v=>v.classList.toggle("on",v.id==="view-"+view));
  $$("nav.main button,.mobile-nav button").forEach(b=>{
    b.classList.toggle("on",b.dataset.go===view);
    if(b.dataset.go===view)b.setAttribute("aria-current","page");
    else b.removeAttribute("aria-current");
  });
  document.body.classList.toggle("desk-mode",view==="workspace");
  if(!opts.keepScroll&&was!==view)window.scrollTo({top:0,left:0,behavior:"instant"});
  if(view==="workspace")requestAnimationFrame(()=>{sizeInk("paper");sizeInk("ms");updatePageVal()});
  if(view==="dashboard"&&typeof renderStarred==="function")renderStarred();
}
function scrollToEl(el){
  if(!el)return;
  requestAnimationFrame(()=>el.scrollIntoView({behavior:"auto",block:"start"}));
}
/* Inline dropdowns: scroll just enough that the tapped card stays in
   view and its expansion is seen unfolding underneath it — no jump
   that feels like a new page. */
function scrollToCard(el){
  if(!el)return;
  requestAnimationFrame(()=>{
    const r=el.getBoundingClientRect();
    if(r.top<84||r.top>window.innerHeight*.55)
      window.scrollTo({top:window.scrollY+r.top-92,left:0,behavior:"auto"});
  });
}
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-go]");
  if(g){
    if(g.id==="deskBack"){
      go("library",{keepScroll:true});
      renderPapersPage();
      window.scrollTo({top:0,left:0,behavior:"instant"});
    }else if(g.dataset.go==="library"){
      openPapersHome();
    }else if(g.dataset.go===currentView){
      window.scrollTo({top:0,behavior:"auto"});
    }else go(g.dataset.go);
  }
  const sl=e.target.closest("[data-shelf-link]");
  if(sl)openQual(+sl.dataset.shelfLink);
});


/* ================= home shelves ================= */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-shelf-subject]");
  if(b){const[i,j]=b.dataset.shelfSubject.split("|").map(Number);openSubject(i,j)}
});

/* exact paper counts, computed from the catalogue itself */
$$("[data-real-count]").forEach(el=>{
  const k=el.dataset.realCount;
  el.textContent=(k==="total"?[0,1,2,3].reduce((a,i)=>a+realTotalForShelf(i),0)
    :realTotalForShelf(+k)).toLocaleString("en-GB");
});

/* ================= FAQ ================= */
const FAQ=[
 ["Are these the boards' past papers?","[2]","Yes. Papers that open in the workspace are the board's question paper and mark scheme, all variants included: Cambridge variants 1, 2 and 3 (Feb/March is variant 2; (9-1) subjects are variants 1–2 in June, one variant in November), Edexcel regional R variants, tiers and unit alternatives. Cambridge June 2024 and Edexcel papers come from the boards' official sites; other Cambridge sittings come from the public past-paper archive. Rows marked unavailable have no copy in paperfly and offer the official page and PDF upload instead. Sittings that have not been released are not listed."],
 ["Where is IGCSE?","[1]","On the Papers page, under Cambridge International. Select Cambridge IGCSE and its subjects open on their own page; select a subject and its papers open on theirs, by year, sitting and variant."],
 ["What is Solved?","[2]","Solved works through a paper one question part at a time: tap Show how to do it for the steps, then the model answer — one clear point per mark, simplified from the official mark scheme so it is easy to understand, memorise and write. Yellow Trap boxes flag the tempting answer the mark scheme rejects. Solved covers May/June 2026 variant 2 for the core Cambridge IGCSE subjects, including the (9-1) versions (Mathematics 0980, English 0990, Physics 0972, Chemistry 0971, Biology 0970 and Co-ordinated Sciences 0973), and grows paper by paper. Each card shows a screenshot of the question from the real paper; Solved appears as a button beside QP and MS in a subject's paper list and as a third tab once you open the paper."],
 ["Can I write on the papers?","[2]","Yes. Papers open in the workspace with pen, pencil, highlighter, shapes, a measuring ruler, lasso selection, notes, stamps and stroke or pixel erasers. Hold the pen tool for its stabilizer, thickness, opacity and presets. Notes stay anchored to their page, autosave on this device separately for QP and MS, and palm touches are rejected while you write with a stylus."],
 ["Which Cambridge variant should I do?","[3]","Any of them. Cambridge sets a different version of each paper for different time zones, which is why you see 41, 42 and 43. They test the same syllabus to the same standard."],
 ["What does Mark done do?","[1]","It marks the paper as finished and saves that on this device, so Recently opened and Continue studying show it as done next time you visit."],
 ["Are any of these leaked papers?","[2]","No. Everything here is a past paper released by its exam board after the exam."],
 ["What is the difference between 0625 and 0972?","[2]","They are two separate Cambridge IGCSE Physics syllabuses: 0625 is graded A*–G and Physics (9-1) 0972 is graded 9–1. paperfly lists them as separate subjects, each showing only its own papers. The same applies to Biology 0610 / 0970, Chemistry 0620 / 0971, Mathematics 0580 / 0980 and the rest."],
 ["Does paperfly remember where I left off?","[1]","Yes. Your favourite subjects, starred subjects and papers, and the last paper you opened (with its page) are saved locally on this device, so Recently opened and Continue studying pick up where you left off."],
 ["How does search work?","[2]","Search understands subject names, A*–G codes (0625), (9-1) codes (0972), Edexcel codes (4PH1), paper numbers (0625 41), years, sessions and mark scheme."],
 ["Who owns the past papers?","[3]","The exam boards. Papers are embedded from the boards' official sites or the public past-paper archive and remain their copyright. paperfly is not affiliated with or endorsed by either board. The DMCA & Copyright policy in the footer explains how to send a takedown notice."],
 ["What happens to PDFs I upload?","[2]","They stay on your device for the session. paperfly has no account and does not store your files, so an uploaded PDF is gone when you close the tab."]
];
$("#faqCard").innerHTML=FAQ.map((f,i)=>`
 <div class="faq-item ${i===1?"open":""}">
   <button class="faq-q" aria-expanded="${i===1}"><span class="n">${i+1}</span>${f[0]}<span class="marks">${f[1]}</span></button>
   <div class="faq-a">${f[2]}</div>
 </div>`).join("");
$$(".faq-q").forEach(q=>q.onclick=()=>{
  const item=q.parentElement,open=item.classList.contains("open");
  $$(".faq-item").forEach(x=>{x.classList.remove("open");x.querySelector(".faq-q").setAttribute("aria-expanded","false")});
  if(!open){item.classList.add("open");q.setAttribute("aria-expanded","true")}
});


/* ================= legal: terms, privacy, DMCA, cookies, FAQ ================= */
const LEGAL={
terms:{title:"Terms of Service",body:`
 <p class="updated">Last updated 12 December 2026 · paperfly, made by flyx</p>
 <h3>1. What paperfly is</h3>
 <p>paperfly is a personal exam-study platform for finding, opening and annotating past papers from Cambridge International (IGCSE, AS &amp; A Level) and Pearson Edexcel (International GCSE (9-1), International AS &amp; A Level). By using paperfly you agree to these Terms, the Privacy Policy, the Cookie Policy, the Acceptable Use &amp; Academic Integrity policy and the DMCA &amp; Copyright policy.</p>
 <h3>2. No affiliation with the exam boards</h3>
 <p>paperfly is not affiliated with, sponsored or endorsed by Cambridge University Press &amp; Assessment, Cambridge International, or Pearson Education Limited. “Cambridge IGCSE” is a trademark of Cambridge University Press &amp; Assessment; “Edexcel” and “Pearson” are trademarks of Pearson Education Limited. Subject names and syllabus codes (including (9-1) codes) are used only to identify the exams students are studying for.</p>
 <h3>3. Past papers and other board material</h3>
 <p>Question papers, mark schemes, examiner reports and grade thresholds remain the copyright of their exam board. Where paperfly shows a real paper, it is embedded from the board's official website for private study. You may not copy, redistribute, sell, or republish board material obtained through paperfly, and you must follow the board's own terms for any paper you download from them.</p>
 <h3>4. Your uploads and annotations</h3>
 <p>You keep ownership of PDFs you upload and notes you write. Uploads are opened in your browser for the session and are not stored by paperfly. You are responsible for only uploading material you have the right to use, and for keeping your own copies — closing the tab discards the session.</p>
 <h3>5. Academic integrity</h3>
 <p>paperfly only carries past papers released by the boards after the exam. Using paperfly to seek, share or store leaked, stolen or embargoed exam material is prohibited and may be reported to the relevant board. See Acceptable Use &amp; Academic Integrity.</p>
 <h3>6. Accuracy and availability</h3>
 <p>paperfly is provided “as is” for study support. Catalogue entries, codes and paper availability are maintained in good faith but may contain errors or change when boards update syllabuses; always check the board's official subject page before relying on a code, date or grade boundary. paperfly does not guarantee that any paper will be available, that embedded documents will load, or that using paperfly will improve any grade.</p>
 <h3>7. Liability</h3>
 <p>To the fullest extent permitted by law, paperfly and flyx are not liable for indirect or consequential loss arising from use of the site, including missed revision, incorrect catalogue information, or loss of uploaded files or annotations. Nothing in these Terms limits liability that cannot be limited by law.</p>
 <h3>8. Changes</h3>
 <p>These Terms may be updated as paperfly grows; the date at the top shows the current version. Continuing to use paperfly after a change means you accept the updated Terms.</p>`},
privacy:{title:"Privacy Policy",body:`
 <p class="updated">Last updated 12 December 2026</p>
 <h3>What paperfly collects</h3>
 <p>paperfly has no accounts and does not ask for your name, email or school. Your favourite subjects, starred subjects and papers, the last paper you opened (and its page), recent history and your handwritten notes are saved locally on this device in your browser, so paperfly remembers you between visits. PDFs you upload are opened locally in your browser for the session and are not sent to or stored by paperfly.</p>
 <h3>Third-party content</h3>
 <p>Past papers are embedded directly from Cambridge International's and Pearson's official websites. Fonts are served by paperfly. Those providers may receive your IP address and browser information and may set their own cookies under their own privacy policies when their content loads.</p>
 <h3>Analytics and advertising</h3>
 <p>paperfly does not run advertising trackers. If privacy-respecting analytics are added in future, this policy and the Cookie Policy will be updated first.</p>
 <h3>Children and students</h3>
 <p>paperfly is a study tool. Students should use it in line with their school's policies, and younger students with a parent or guardian's knowledge.</p>
 <h3>Your rights</h3>
 <p>Because paperfly holds no account data about you, there is normally nothing to access, export or delete. Questions about this policy can be raised through the site owner, flyx.</p>`},
dmca:{title:"DMCA & Copyright",body:`
 <p class="updated">Last updated 12 December 2026 · Digital Millennium Copyright Act (17 U.S.C. § 512) and equivalent notice-and-takedown</p>
 <h3>Ownership</h3>
 <p>Past papers, mark schemes, examiner reports and grade thresholds belong to Cambridge University Press &amp; Assessment or Pearson Education Limited. paperfly embeds official documents from the boards' own sites for private study and claims no ownership of them. The paperfly name, wing artwork, interface and original 3D models are flyx's.</p>
 <h3>Sending a takedown notice</h3>
 <p>If you are a copyright owner (or authorised to act for one) and believe material on paperfly infringes your rights, send a notice to the site owner, flyx, identifying:</p>
 <ul>
  <li>the copyrighted work you say is infringed;</li>
  <li>the exact paperfly page and document concerned (subject, code — A*–G or (9-1) — session, paper and variant);</li>
  <li>your name, organisation, email address and phone number;</li>
  <li>a statement that you have a good-faith belief the use is not authorised by the owner, its agent, or the law;</li>
  <li>a statement, under penalty of perjury, that the information is accurate and you are authorised to act;</li>
  <li>your physical or electronic signature.</li>
 </ul>
 <p>Use this template:</p>
 <div class="template" id="dmcaTemplate">DMCA takedown notice — paperfly
Copyrighted work:
paperfly location (subject / code / session / paper):
Your name &amp; organisation:
Email / phone:
I have a good-faith belief that the use described above is not authorised by the copyright owner, its agent, or the law. I declare, under penalty of perjury, that this notice is accurate and that I am authorised to act for the owner.
Signature / date:</div>
 <p style="margin-top:14px"><button class="btn btn-cyan btn-sm" data-copy-dmca="1">Copy the DMCA template</button></p>
 <h3>What happens next</h3>
 <p>Complete notices are acted on promptly: the identified document is removed or its embedding disabled while the claim is reviewed, and the person who provided the material (where known) is informed. Incomplete notices may be returned for the missing information.</p>
 <h3>Counter-notice</h3>
 <p>If you believe material was removed by mistake or misidentification, you may send a counter-notice with your contact details, identification of the removed material and its former location, a statement under penalty of perjury that you believe it was removed in error, your consent to the jurisdiction of the appropriate court, and your signature.</p>
 <h3>Repeat infringers &amp; uploads</h3>
 <p>paperfly does not host user uploads on a server, but anyone who repeatedly uses paperfly to distribute infringing or leaked exam material will be blocked from the service where technically possible and may be reported to the relevant exam board.</p>`},
cookies:{title:"Cookie Policy",body:`
 <p class="updated">Last updated 12 December 2026</p>
 <h3>Cookies paperfly sets</h3>
 <p>paperfly itself does not set advertising or tracking cookies. Your favourites, starred items, place in a paper and handwritten notes are kept in your browser's local storage on this device, not in a cookie.</p>
 <h3>Third-party cookies</h3>
 <p>Embedded PDFs from Cambridge International, Pearson and the public past-paper archive may set cookies or similar technologies under those providers' own policies. Blocking third-party cookies in your browser may stop some embedded papers from loading; the unavailable notice on each paper links to the board's official page instead.</p>
 <h3>Managing cookies</h3>
 <p>You can clear cookies and site data at any time in your browser settings; clearing site data also removes your locally saved favourites, starred items and handwritten notes. paperfly holds no account data about you.</p>`},
acceptable:{title:"Acceptable Use & Academic Integrity",body:`
 <p class="updated">Last updated 12 December 2026</p>
 <h3>Use paperfly to study honestly</h3>
 <ul>
  <li>Only use past papers released by the exam boards after the exam.</li>
  <li>Never seek, upload, share or store leaked, stolen, embargoed or “predicted” live exam material. Anyone offering it is scamming you and risking your exam results.</li>
  <li>Only upload PDFs and notes you have the right to use.</li>
  <li>Do not copy, scrape or redistribute the boards' papers or paperfly's catalogue, artwork or 3D models for commercial use.</li>
  <li>Do not attempt to break, overload or gain unauthorised access to paperfly or the boards' sites.</li>
 </ul>
 <h3>Consequences</h3>
 <p>Breaches may lead to access being blocked and, for leaked-material offences, a report to the relevant exam board and your school or centre where known. Exam boards can disqualify candidates involved with leaked papers — it is never worth it.</p>`},
accessibility:{title:"Accessibility",body:`
 <p class="updated">Last updated 12 December 2026</p>
 <p>paperfly aims to be usable with keyboard, touch and Apple Pencil: search works from the top bar, subject cards and papers are reachable by keyboard, the desk toolbar has labelled controls, and page arrows move through a paper without dragging. The 3D wing and subject models are decorative study aids — every subject, code (including (9-1) codes) and paper is also available as text.</p>
 <p>Embedded board PDFs keep whatever accessibility features the board published them with. If something in paperfly blocks your studying — contrast, focus order, a control you cannot reach — tell flyx what you were trying to do and it will be treated as a bug, not a preference.</p>`},
faq:{title:"FAQ — Fair questions",body:""}
};
function openLegal(key){
  if(!LEGAL[key])key="terms";
  $("#legalTitle").textContent=LEGAL[key].title;
  $("#legalKicker").textContent=key==="faq"?"Answer all questions":"paperfly legal · made by flyx";
  $("#legalTabs").innerHTML=Object.keys(LEGAL).map(k=>
    `<button data-legal-tab="${k}" class="${k===key?"on":""}">${LEGAL[k].title.split(" — ")[0]}</button>`).join("");
  $("#legalBody").innerHTML=key==="faq"
    ? FAQ.map(f=>`<h3>${esc(f[0])} <span style="color:var(--muted)">${f[1]}</span></h3><p>${esc(f[2])}</p>`).join("")
    : LEGAL[key].body;
  $("#legalBody").scrollTop=0;
  const opening=$("#legalOverlay").hidden;
  if(opening)dialogState(true);
  $("#legalOverlay").hidden=false;
  document.body.style.overflow="hidden";
  if(opening)$("#legalClose").focus();
  else $("#legalTabs .on").focus();
}
function closeLegal(){
  $("#legalOverlay").hidden=true;
  document.body.style.overflow="";
  dialogState(false);
}
document.addEventListener("click",e=>{
  const l=e.target.closest("[data-legal]");
  if(l){openLegal(l.dataset.legal);return}
  const t=e.target.closest("[data-legal-tab]");
  if(t){openLegal(t.dataset.legalTab);return}
  if(e.target.closest("[data-copy-dmca]")){
    const txt=$("#dmcaTemplate").textContent;
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(txt).then(()=>toast("DMCA template copied"),
        ()=>toast("Select the template text to copy it"));
    else toast("Select the template text to copy it");
  }
});
$("#legalClose").onclick=closeLegal;
$("#legalOverlay").addEventListener("pointerdown",e=>{
  if(e.target.id==="legalOverlay")closeLegal()});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!$("#legalOverlay").hidden)closeLegal()});

/* ================= Papers: home -> your exam -> subject =================
   Tapping Papers opens its own page ("Which exam is yours?"), tapping a
   exam opens that exam's subject list, tapping a subject
   opens its papers with filters. Counts are computed from paperfly's actual
   catalogue (subjects, catalogue entries, sittings, available papers). */
const lib={page:"home",shelf:0,subject:0,query:"",qualQuery:"",sort:"subject",category:null,
  qualOpen:false,subjectOpen:false,qualRenderedFor:-1,subjectRenderedFor:"",modelPicks:{},headModelPick:null,
  era:null,codeTab:"cambridge",code91Mode:false,topicsOpen:false,
  fPaper:"all",fVariant:"all",fSitting:"all",fYear:"all",fSort:"newest",
  favourites:new Set(Array.isArray(paperflyStore.starredSubjects)?paperflyStore.starredSubjects:[])};
let starredPapers=Array.isArray(paperflyStore.starredPapers)?paperflyStore.starredPapers:[];
function shelf(){return SHELVES[lib.shelf]}
const fmtN=n=>n.toLocaleString("en-GB");
function subjectMatches(s,q){
  return !q||s[0].toLowerCase().includes(q)||s[1].toLowerCase().includes(q);
}
function visibleSubjects(){
  const q=lib.query.trim().toLowerCase(),out=[];
  SHELVES.forEach((sh,i)=>sh.subjects.forEach((sub,j)=>{
    if(subjectMatches(sub,q))out.push({s:sub,i:j,shelf:i})}));
  return out;
}
function qualTitle(sh){return sh.board==="Cambridge"?(sh.qual==="IGCSE"?"Cambridge IGCSE":"Cambridge International AS & A Level")
  :(sh.qual.includes("(9-1)")?"Pearson Edexcel International GCSE (9-1)":"Pearson Edexcel International AS & A Level")}
function qualShort(sh){return ["IGCSE","AS & A Level","International GCSE","International A Level"][SHELVES.indexOf(sh)]}
function exampleCode(sh){return ["0625","9702","4PH1","WPH11"][SHELVES.indexOf(sh)]}
function displayCode(i,sub){return i===3?sub[1].slice(0,3):sub[1]}
function sittingsPerYear(sh){return sh.sessions.length}
const CATALOGUE_CACHE={};
function catalogueEntries(sh,sub,years){
  const yrs=years||yearsFor(sub);
  const cacheKey=SHELVES.indexOf(sh)+"|"+sub[1]+"|"+yrs.join(",");
  if(cacheKey in CATALOGUE_CACHE)return CATALOGUE_CACHE[cacheKey];
  let n=0;
  yrs.forEach(year=>sh.sessions.forEach(([sessName,sessCode])=>{
    variantsFor(sh,sessCode,sub).forEach(v=>sub[2].forEach(paper=>{
      const variant=v===null?"":String(v);
      if(entryAllowed(sh,sub,year,sessCode,paper,variant,
        realFor(sub[1],year,sessName,paper,variant)))n++;
    }));
  }));
  CATALOGUE_CACHE[cacheKey]=n;
  return n;
}
function qualEntries(sh){return sh.subjects.reduce((a,sub)=>a+catalogueEntries(sh,sub),0)}
function realPdfCount(sh){return sh.subjects.reduce((a,sub)=>a+realCountFor(sub[1]),0)}
function subjectByCode(i,code){
  const j=SHELVES[i].subjects.findIndex(s=>s[1]===code);
  return j<0?null:{sub:SHELVES[i].subjects[j],j};
}
const FEATURED=[["0625","0610","0620","0653","0654","0580"],
  ["9709","9701","9702","9700","9695","9708"],
  ["4MA1","4SD0","4EA1","4CH1","4BI1","4PH1"],
  ["WMA11","WHI11","WCH11","WPH11","WBI11","WEC11"]];
// Home shows one qualification at a time, with shortcuts into the full catalogue.
function showShortcuts(i){
  const sh=SHELVES[i];
  const rows=FEATURED[i].map(code=>subjectByCode(i,code)).filter(Boolean);
  $$("#subjectTabs button").forEach((button,index)=>{
    button.setAttribute("aria-pressed",String(index===i));
  });
  $("#shelfGrid").innerHTML=rows.map(({sub,j})=>
    `<button data-shelf-subject="${i}|${j}"><span>${esc(sub[0])}</span><span class="mono">${esc(displayCode(i,sub))}</span></button>`
  ).join("")+`<button data-shelf-link="${i}">All ${sh.subjects.length} subjects <span>→</span></button>`;
}
$("#subjectTabs").innerHTML=SHELVES.map((sh,i)=>
  `<button class="glass" data-shortcut-board="${i}">${esc(qualShort(sh))}</button>`
).join("");
$("#subjectTabs").addEventListener("click",event=>{
  const btn=event.target.closest("[data-shortcut-board]");
  if(btn)showShortcuts(+btn.dataset.shortcutBoard);
});
showShortcuts(0);

const CATEGORIES=["Sciences","Mathematics","English","Languages",
  "Humanities and social sciences","Business and economics",
  "Computing and technology","Creative and practical"];
function categoryFor(sub){
  const n=sub[0].toLowerCase();
  if(/physics|chemistry|biology|combined science|co-ordinated|physical science|science \(double|agriculture|environmental management|marine science/.test(n))return"Sciences";
  if(/mathematics|mechanics|statistics/.test(n))return"Mathematics";
  if(/english|literature in english/.test(n))return"English";
  if(/computer|ict|digital media/.test(n))return"Computing and technology";
  if(/business|accounting|economics|commerce|enterprise/.test(n))return"Business and economics";
  if(/art|drama|music|food|physical education|design|travel|media studies/.test(n))return"Creative and practical";
  if(/geography|history|islamiyat|pakistan|religious|sociology|psychology|global perspectives|law/.test(n))return"Humanities and social sciences";
  return"Languages";
}
function categoriesFor(sh){
  return CATEGORIES.map(name=>({name,
    count:sh.subjects.filter(s=>categoryFor(s)===name).length})).filter(c=>c.count>0);
}
const ERAS=[
 {id:"recent",name:"Recent",yrs:"2024–2026",years:[2026,2025,2024],
  blurb:"The most recent released sittings in the catalogue."},
 {id:"past",name:"Earlier",yrs:"2016–2023",years:[2023,2022,2021,2020,2019,2018,2017,2016],
  blurb:"Earlier sittings, useful for additional practice."},
 {id:"ancient",name:"Before 2016",yrs:"Archive",years:[],
  blurb:"Not in the catalogue. Upload an older paper to annotate it in the workspace."}
];
function eraOf(year){return year>=2024?"recent":"past"}
function eraEntries(era){
  return SHELVES.reduce((a,sh)=>a+sh.subjects.reduce((b,sub)=>
    b+catalogueEntries(sh,sub,era.years),0),0);
}

/* ---- Papers: exams -> subjects -> subject papers ---- */
let papersHomeRendered=false;
/* Stepped Papermunch flow: Papers (exams) -> click IGCSE and the
   subjects view opens -> click a subject and its papers view opens
   (year / sitting / variant). Each step is its own view, with back
   navigation; chevron dropdowns live inside the views. */
function rescueExpansions(){}
function placeExpansions(){}
function renderPapersPage(){
  $("#papersHome").hidden=lib.page!=="home";
  $("#qualPage").hidden=lib.page!=="qual";
  $("#subjectPage").hidden=lib.page!=="subject";
  if(!papersHomeRendered){renderPapersHome();papersHomeRendered=true}
  if(lib.page==="qual"&&lib.qualRenderedFor!==lib.shelf)renderQualPage();
  const key=lib.shelf+"|"+lib.subject;
  if(lib.page==="subject"&&lib.subjectRenderedFor!==key)renderLibrary();
}
function openPapersHome(){
  lib.page="home";lib.qualOpen=false;lib.subjectOpen=false;
  go("library",{keepScroll:true});
  renderPapersPage();
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
function openQual(i,category,opts){
  const fresh=lib.page==="home"||lib.shelf!==i;
  lib.shelf=i;lib.page="qual";lib.qualOpen=true;lib.subjectOpen=false;lib.code91Mode=false;
  if(fresh){lib.qualQuery="";lib.sort="subject";lib.modelPicks={}}
  lib.category=category||null;
  lib.qualRenderedFor=-1;
  go("library",{keepScroll:true});
  renderPapersPage();
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
function openSubject(i,j,opts){
  opts=opts||{};
  const newQual=lib.shelf!==i;
  lib.shelf=i;lib.subject=j;lib.page="subject";lib.code91Mode=!!opts.code91;
  lib.qualOpen=true;lib.subjectOpen=true;lib.topicsOpen=false;
  lib.headModelPick=null;
  if(newQual){lib.qualQuery="";lib.sort="subject";lib.category=null;lib.modelPicks={};lib.qualRenderedFor=-1}
  if(!opts.keepFilters){lib.fPaper="all";lib.fVariant="all";lib.fSitting="all";
    lib.fYear="all";lib.fSort="newest"}
  lib.subjectRenderedFor="";
  go("library",{keepScroll:true});
  renderPapersPage();
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
function renderShelfTabs(){renderPapersPage()}
function renderSubjectChips(){}
function setShelf(i){openQual(i)}

/* ---- Papers home ---- */
function renderBackToIt(){
  const box=$("#backToIt");if(!box)return;
  if(typeof lastOpened==="undefined"||!lastOpened.started){
    box.hidden=box.previousElementSibling.hidden=true;
    return;
  }
  box.hidden=box.previousElementSibling.hidden=false;
  const d=lastOpened.doc;
  const title=lastOpened.uploaded?esc(lastOpened.title)
    :`${esc(d.subject)} ${esc(d.code)} — Paper ${d.paper}${d.variant||""}${d.type==="ms"?" Mark Scheme":d.type==="er"?" Examiner Report":d.type==="gt"?" Grade Thresholds":d.type==="solved"?" Solved":""}`;
  const sub=lastOpened.uploaded?"Your uploaded PDF":`${esc(d.qual)} · ${esc(d.sess)} ${esc(d.year)}`;
  box.innerHTML=`
    <button class="back-card back-last" data-continue-last="1">
      <span class="code-pill-y">${lastOpened.uploaded?"PDF":esc(d.code)}</span>
      <span class="back-main"><b>${title}</b><span class="sub">${sub}</span></span>
      <span class="back-page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6"/></svg>Page ${lastOpened.page}</span>
      <svg class="back-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
    </button>`;
}
function qualCardHTML(i){
  const sh=SHELVES[i],real=realPdfCount(sh);
  const featured=FEATURED[i].map(code=>subjectByCode(i,code)).filter(Boolean);
  return `<article class="qual-card art-${i}">
    <button class="qual-card-head ${i<2?"blue":"cyan"}" data-qual="${i}"
      aria-label="Open ${esc(qualTitle(sh))} subjects">
      <span class="object" aria-hidden="true"></span><h3>${esc(qualShort(sh))}</h3>
      <span class="counts">${sh.subjects.length} subjects · ${fmtN(real)} papers</span>
    </button>
    <div class="qual-rows">${featured.map(({sub,j})=>`
      <button class="qual-row" data-subject-card="${i}|${j}">
        <span class="rn">${esc(sub[0])}</span>
        <span class="rc">${esc(displayCode(i,sub))}</span></button>`).join("")}
    </div>
    <details class="categories"><summary>Categories</summary><div class="cat-chips">${categoriesFor(sh).map(c=>
      `<button data-cat-chip="${i}|${esc(c.name)}">${esc(c.name)}</button>`).join("")}
    </div></details>
    <button class="all-subjects" data-qual="${i}">All ${sh.subjects.length} subjects
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15m-6-7 7 7-7 7"/></svg>
    </button>
  </article>`;
}
const CODE_TABS={
 cambridge:{segs:[["0625","y"],["/",""],["4","p"],["2","b"],["/",""],["M/J","g"],["/",""],["24","y"]],
  legend:[["0625","The syllabus — Physics, in this case. Physics (9-1), a separate subject, is 0972."],
    ["4","The paper number. Papers 1 to 6, Core and Extended."],
    ["2","The variant — the same paper set for a different time zone."],
    ["M/J","The sitting: May/June. O/N is Oct/Nov, F/M is Feb/March."],
    ["24","The year, 2024."]]},
 file:{segs:[["0625","y"],["_",""],["s24","g"],["_",""],["qp","p"],["_",""],["42","b"],[".pdf",""]],
  legend:[["0625","The syllabus code again — it starts every Cambridge file name."],
    ["s24","Season and year: s is May/June, w is Oct/Nov, m is Feb/March."],
    ["qp","The document: qp question paper, ms mark scheme, er examiner report, gt grade thresholds."],
    ["42","Paper 4, variant 2 — the same two digits as the cover."]]},
 edexcel:{segs:[["WPH","y"],["11","p"],[" ",""],["4PH1","b"]],
  legend:[["WPH","The subject family — WPH is International A Level Physics, WMA is Maths, WCH is Chemistry."],
    ["11","The unit: Unit 1, paper 1. Units run 11 to 16 across AS and A2."],
    ["4PH1","International GCSE codes start with 4 instead: 4PH1 Physics, 4MA1 Maths A, 4CH1 Chemistry."]]}
};
function renderCodeCard(){
  const t=CODE_TABS[lib.codeTab];
  $("#codeCard").innerHTML=`
    <div class="code-string">${t.segs.map(([txt,cls])=>
      cls?`<span class="seg ${cls}">${esc(txt)}</span>`:`<span>${esc(txt)}</span>`).join("")}</div>
    <div class="code-legend">${t.legend.map(([k,v])=>
      `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("")}</div>`;
  $$("#codeTabs button").forEach(b=>b.classList.toggle("on",b.dataset.codeTab===lib.codeTab));
}
function renderPapersHome(){
  rescueExpansions();
  renderBackToIt();
  const era=ERAS.find(e=>e.id===lib.era);
  const note=$("#eraNote");
  if(era){note.classList.add("show");
    note.innerHTML=`<span>Showing <b>${era.name}</b> papers (${era.yrs}) in subject lists.</span>
      <button data-clear-era="1">Clear filter</button>`;
  }else{note.classList.remove("show");note.innerHTML=""}
  $("#boardSections").innerHTML=["Cambridge International","Pearson Edexcel"].map((name,i)=>
    `<section class="board-pair">
      <h2>${name}</h2>
      <div class="qual-grid">${qualCardHTML(i*2)}${qualCardHTML(i*2+1)}</div>
    </section>`).join("");
  $("#eraGrid").innerHTML=ERAS.map(e=>`
    <button class="era-card ${e.id}${lib.era===e.id?" on":""}" data-era="${e.id}"
      aria-pressed="${lib.era===e.id}">
      <span class="yrs">${e.yrs}</span><h3>${e.name}</h3><p>${e.blurb}</p>
      <span class="n">${e.years.length?fmtN(eraEntries(e))+" catalogue papers":"No papers filed yet"}</span>
    </button>`).join("");
  renderCodeCard();
  renderPapersSearchResults();
}
function renderPapersSearchResults(){
  const box=$("#papersSearchResults");if(!box)return;
  const q=lib.query.trim().toLowerCase();
  if(!q){box.innerHTML="";return}
  const hits=visibleSubjects().slice(0,6);
  box.innerHTML=hits.length?hits.map(({s,i,shelf})=>`
    <button class="back-card" data-subject-card="${shelf}|${i}">
      <span class="code-pill-y">${esc(displayCode(shelf,s))}</span>
      <span><b>${esc(s[0])}</b>
      <span class="sub">${esc(qualTitle(SHELVES[shelf]))}${realCountFor(s[1])?" · "+fmtN(realCountFor(s[1]))+" papers":""}</span></span>
    </button>`).join("")
    :`<p class="hero-note">No subject matches “${esc(lib.query)}” — try Physics, 0625, (9-1) 0972, or a paper like 0625 41.</p>`;
}

/* ---- exam page ---- */
/* Random each time the list opens, but always RELATED to that subject:
   Biology draws DNA / cell / leaf / heart, Chemistry atom / molecule /
   flask / element, Physics space / atom / circuit / pendulum, Maths
   geometry / protractor / graph / solid, Geography globe / mountain /
   delta. A globe only ever appears for geography/earth subjects. */
function modelPoolFor(sub){
  const n=sub[0].toLowerCase();
  if(/biology/.test(n))return["Biology DNA","Biology Cell","Biology Leaf","Biology Heart"];
  if(/chemistry/.test(n))return["Chemistry Atom","Chemistry Molecule","Chemistry Flask","Chemistry Element"];
  if(/physics/.test(n))return["Physics Space","Physics Atom","Physics Circuit","Physics Pendulum"];
  if(/mathematics|mechanics/.test(n))return["Mathematics Geometry","Mathematics Protractor","Mathematics Graph","Mathematics Solid"];
  if(/geography|global perspectives|pakistan studies/.test(n))return["Geography Globe","Geography Mountain","Geography Delta"];
  if(/marine/.test(n))return["Marine Science"];
  if(/environmental|agriculture/.test(n))return["Environmental Management","Biology Leaf","Geography Mountain"];
  if(/combined science|co-ordinated|physical science|science/.test(n))
    return["Physics Space","Chemistry Atom","Biology DNA"];
  if(/computer|ict|information/.test(n))return["Computer Science","Computer Chip","Physics Circuit"];
  if(/statistics/.test(n))return["Statistics","Mathematics Graph"];
  if(/english|literature/.test(n))return["English Literature"];
  if(/accounting/.test(n))return["Accounting"];
  if(/economics|business|commerce/.test(n))return["Economics","Statistics"];
  if(/enterprise/.test(n))return["Enterprise"];
  if(/history|latin|sanskrit/.test(n))return["History"];
  if(/religious|islamiyat/.test(n))return["Islamiyat"];
  if(/art/.test(n))return["Art & Design"];
  if(/music/.test(n))return["Music"];
  if(/drama/.test(n))return["Drama"];
  if(/physical education|sport/.test(n))return["Physical Education"];
  if(/design|technology/.test(n))return["Design & Technology"];
  if(/psychology/.test(n))return["Psychology"];
  if(/sociology/.test(n))return["Sociology"];
  if(/law/.test(n))return["Law"];
  if(/media|digital/.test(n))return["Media Studies"];
  if(/travel/.test(n))return["Travel & Tourism"];
  if(/food/.test(n))return["Food & Nutrition"];
  if(/agriculture/.test(n))return["Agriculture"];
  return[sub[0]];
}
function randomModelFor(i,sub){
  const key=i+"|"+sub[1];
  if(!lib.modelPicks[key]){
    const pool=modelPoolFor(sub);
    lib.modelPicks[key]={
      name:pool[Math.floor(Math.random()*pool.length)],
      seed:sub[1]+"-"+Math.floor(Math.random()*1e9),
      rot:(Math.random()*Math.PI*2).toFixed(3)};
  }
  return lib.modelPicks[key];
}
function subjectRowHTML(i,sub,j){
  const sh=SHELVES[i],real=realCountFor(sub[1]);
  return `<div class="subject-row-wrap">
    <button class="subject-row" data-subject-card="${i}|${j}"
      aria-label="Open ${esc(sub[0])} ${esc(sub[1])} past papers">
      <span class="sline"><span class="sname">${esc(sub[0])}</span><span class="leader" aria-hidden="true"></span><span class="scode">${esc(displayCode(i,sub))}</span></span>
      <span class="smeta">${yearRange(sub)} · ${real?fmtN(real)+" papers":fmtN(catalogueEntries(sh,sub))+" catalogue papers"}</span>
    </button>
  </div>`;
}
function renderQualList(){
  rescueExpansions();
  const i=lib.shelf,sh=SHELVES[i],q=lib.qualQuery.trim().toLowerCase();
  let items=sh.subjects.map((sub,j)=>({sub,j}))
    .filter(({sub})=>subjectMatches(sub,q))
    .filter(({sub})=>!lib.category||categoryFor(sub)===lib.category);
  const box=$("#qualList");if(!box)return;
  if(!items.length){
    placeExpansions();
    box.innerHTML=`<p class="qual-empty2">No subjects match${q?` “${esc(lib.qualQuery)}”`:""}${lib.category?` in ${esc(lib.category)}`:""}.
      Try a name like Physics, a code like 0625, or clear the filter.</p>`;
    return;
  }
  if(lib.sort==="az"){
    items.sort((a,b)=>a.sub[0].localeCompare(b.sub[0]));
    box.innerHTML=`<section class="subject-group"><h2>All subjects <span class="nsub">${items.length} SUBJECTS · A TO Z</span><button class="group-toggle" data-group-toggle="az" aria-expanded="true" aria-label="Collapse or expand this section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h2>
      <div class="rule"></div><div class="subject-rows">${items.map(({sub,j})=>subjectRowHTML(i,sub,j)).join("")}</div></section>`;
  }else if(lib.sort==="most"){
    items.sort((a,b)=>catalogueEntries(sh,b.sub)-catalogueEntries(sh,a.sub)||
      realCountFor(b.sub[1])-realCountFor(a.sub[1]));
    box.innerHTML=`<section class="subject-group"><h2>Most papers <span class="nsub">${items.length} SUBJECTS</span><button class="group-toggle" data-group-toggle="most" aria-expanded="true" aria-label="Collapse or expand this section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h2>
      <div class="rule"></div><div class="subject-rows">${items.map(({sub,j})=>subjectRowHTML(i,sub,j)).join("")}</div></section>`;
  }else{
    box.innerHTML=CATEGORIES.map(cat=>{
      const group=items.filter(({sub})=>categoryFor(sub)===cat)
        .sort((a,b)=>a.sub[0].localeCompare(b.sub[0]));
      if(!group.length)return"";
      return `<section class="subject-group"><h2>${esc(cat)} <span class="nsub">${group.length} SUBJECT${group.length===1?"":"S"}</span><button class="group-toggle" data-group-toggle="${esc(cat)}" aria-expanded="true" aria-label="Collapse or expand this section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h2>
        <div class="rule"></div><div class="subject-rows">${group.map(({sub,j})=>subjectRowHTML(i,sub,j)).join("")}</div></section>`;
    }).join("");
  }
  placeExpansions();
  if(window.paperflySubject3D)window.paperflySubject3D.observeAll();
}
function renderQualPage(){
  lib.qualRenderedFor=lib.shelf;
  const i=lib.shelf,sh=SHELVES[i],real=realPdfCount(sh);
  const desc=i===0?"Core and Extended, Papers 1 to 6. (9-1) subjects are listed separately from their A*–G equivalents, each with its own papers."
    :sh.desc;
  const years=sh.subjects.flatMap(sub=>yearsFor(sub));
  const yrRange=Math.min(...years)+"–"+Math.max(...years);
  const most=sh.subjects.map((sub,j)=>({sub,j}))
    .sort((a,b)=>realCountFor(b.sub[1])-realCountFor(a.sub[1])||
      catalogueEntries(sh,b.sub)-catalogueEntries(sh,a.sub)).slice(0,6);
  $("#qualPageIn").innerHTML=`
  <div class="qual-hero art-${i}"><div class="qual-hero-in">
    <span class="object" aria-hidden="true"></span>
    <button class="back-step" data-papers-home="1">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg>
      All exams</button>
    <div class="crumbs">${esc(sh.board.toUpperCase())} <span class="slash">/</span></div>
    <h2>${esc(qualTitle(sh))} <span class="code-pill-y">${esc(exampleCode(sh))}</span></h2>

    <p class="desc">${esc(desc)}</p>
    <div class="counts">${sh.subjects.length} subjects · ${fmtN(real)} papers · ${yrRange}</div>
  </div></div>
  <div class="wrap qual-tools">
    <div class="most-label">Most papers on file</div>
    <div class="most-pills" aria-label="Subjects with the most papers">${most.map(({sub,j})=>`
      <button data-subject-card="${i}|${j}"><span class="code-pill-y">${esc(displayCode(i,sub))}</span>${esc(sub[0])}</button>`).join("")}
    </div>
    <form class="qual-filter" id="qualFilterForm" role="search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="qualFilter" type="search" placeholder="Filter by name or code" aria-label="Filter subjects by name or code" autocomplete="off" value="${esc(lib.qualQuery)}">
    </form>
    <div class="seg-control" role="tablist" aria-label="Sort subjects">
      <button data-qual-sort="subject" class="${lib.sort==="subject"?"on":""}">By subject</button>
      <button data-qual-sort="az" class="${lib.sort==="az"?"on":""}">A to Z</button>
      <button data-qual-sort="most" class="${lib.sort==="most"?"on":""}">Most papers</button>
    </div>
    <div class="qual-cat-chips">${categoriesFor(sh).map(c=>`
      <button data-qual-cat="${esc(c.name)}" class="${lib.category===c.name?"on":""}"
        aria-pressed="${lib.category===c.name}">${esc(c.name)}<span class="cnt">${c.count}</span></button>`).join("")}
    </div>
    <div id="qualList"></div>
  </div>`;
  renderQualList();
}

/* ---- subject page ---- */
function subjectEntries(sh,sub){
  const out=[];
  const years=(lib.era?ERAS.find(e=>e.id===lib.era).years:YEARS).filter(y=>yearsFor(sub).includes(y));
  years.forEach(year=>sh.sessions.forEach(([sessName,sessCode])=>{
    variantsFor(sh,sessCode,sub).forEach(v=>sub[2].forEach(paper=>{
      const variant=v===null?"":String(v);
      const real=realFor(sub[1],year,sessName,paper,variant);
      if(entryAllowed(sh,sub,year,sessCode,paper,variant,real))
        out.push({year,sess:sessName,sessCode,paper,variant,real});
    }));
  }));
  return out;
}
function filteredEntries(sh,sub){
  return subjectEntries(sh,sub).filter(e=>
    (lib.fPaper==="all"||e.paper===+lib.fPaper)&&
    (lib.fVariant==="all"||e.variant===lib.fVariant)&&
    (lib.fSitting==="all"||e.sess===lib.fSitting)&&
    (lib.fYear==="all"||e.year===+lib.fYear));
}
function sessionOrder(sh){
  const chrono=sh.board==="Cambridge"?["Feb/March","May/June","Oct/Nov"]:["January","May/June","November","October"];
  /* Feb/March first within every year, then May/June, then Oct/Nov
     (years themselves still follow the newest/oldest sort). */
  return sh.sessions.slice().sort((a,b)=>chrono.indexOf(a[0])-chrono.indexOf(b[0]));
}

/* filter in place: re-rendering must never move the page or the
   horizontal filter rows (no jump back / to top) */
function keepPlace(fn){
  const y=window.scrollY,x=window.scrollX;
  const rows=$$(".paper-pills,.variant-sitting-row,.seg-control,.qual-cat-chips,.most-pills")
    .map(el=>[el.className,el.scrollLeft]);
  fn();
  const restore=()=>{
    $$(".paper-pills,.variant-sitting-row,.seg-control,.qual-cat-chips,.most-pills")
      .forEach((el,i)=>{if(rows[i])el.scrollLeft=rows[i][1]});
    if(Math.abs(window.scrollY-y)>1)window.scrollTo({top:y,left:x,behavior:"instant"});
  };
  restore();requestAnimationFrame(restore);
}
function renderSubjectFilterBar(){
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const sessShort={"May/June":"May/Jun","Oct/Nov":"Oct/Nov","Feb/March":"Feb/Mar","October":"Oct","November":"Nov","January":"Jan"};
  const ico={
    sort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v13m0 0-3.5-3.5M7 17l3.5-3.5M17 20V7m0 0 3.5 3.5M17 7l-3.5 3.5"/></svg>',
    shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h4l10 12h2m0 0-3-3m3 3-3 3M20 6h-2l-2.5 3M4 18h4l2.5-3"/></svg>',
    download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'};
  const sessOrder=sh.board==="Cambridge"
    ?["Feb/March","May/June","Oct/Nov"]:["January","May/June","October","November"];
  const sessList=sessOrder.filter(n=>sh.sessions.some(x=>x[0]===n));
  const variants=variantOptions(sh,sub);
  $("#subjectFilterBar").innerHTML=`<div class="subject-filter-in" role="group" aria-label="Filter papers">
    <h3 class="filter-heading">Filter papers</h3>
    <div class="paper-pills" aria-label="Paper">
      <button data-filter-paper="all" class="${lib.fPaper==="all"?"on":""}">All papers</button>
      ${sub[2].map(p=>`<button data-filter-paper="${p}" class="${lib.fPaper===String(p)?"on":""}" aria-label="Paper ${p}"><span>Paper </span>${p}</button>`).join("")}
    </div>
    <div class="variant-sitting-row">
      ${variants.length>1?`<span class="filter-seg small" aria-label="Variant"><span class="seg-label">Variant</span>
        ${["all",...variants].map(v=>`<button data-filter-variant="${v}" class="${lib.fVariant===v?"on":""}">${v==="all"?"All":v===""?"Main":v}</button>`).join("")}</span>`:""}
      <span class="filter-seg small sitting-seg" aria-label="Sitting">
        <button data-filter-sitting="all" class="${lib.fSitting==="all"?"on":""}">Any sitting</button>
        ${sessList.map(name=>`<button data-filter-sitting="${esc(name)}" class="${lib.fSitting===name?"on":""}">${sessShort[name]||name}</button>`).join("")}
      </span>
      <select class="filter-select" id="filterSession" aria-label="Filter by sitting">
        <option value="all">Any sitting</option>
        ${sessList.map(name=>`<option value="${esc(name)}" ${lib.fSitting===name?"selected":""}>${esc(name)}</option>`).join("")}
      </select>
      <select class="filter-select" id="filterYear" aria-label="Filter by year">
        <option value="all" ${lib.fYear==="all"?"selected":""}>All years</option>
        ${YEARS.slice().sort((a,b)=>b-a).map(y=>`<option value="${y}" ${lib.fYear===String(y)?"selected":""}>${y}</option>`).join("")}
      </select>
      <button class="filter-pill" data-filter-sort="1" aria-label="Toggle sort order">${ico.sort}${lib.fSort==="newest"?"Newest":"Oldest"}</button>
      ${lib.era?`<button class="filter-pill on" data-clear-era="1">${ERAS.find(e=>e.id===lib.era).name} only ${ico.x}</button>`:""}
      <button class="pick-btn" data-pick-one="1">${ico.shuffle}Pick one</button>
      <button class="filter-pill" data-download-these="1" aria-label="Download list">${ico.download}<span>Download list</span></button>
    </div>
  </div>`;
}
function renderSubjectResults(){
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const entries=filteredEntries(sh,sub);
  const res=$("#libResults");
  if(!entries.length){
    res.innerHTML=`<div class="no-match card"><h3>No papers match those filters</h3>
      <p>Try All papers, Any sitting, or clear the ${lib.era?ERAS.find(e=>e.id===lib.era).name+" layer":"year filter"}.</p>
      <button class="btn btn-yellow" data-clear-filters="1">Clear filters</button></div>`;
    return;
  }
  const years=[...new Set(entries.map(e=>e.year))]
    .sort((a,b)=>lib.fSort==="newest"?b-a:a-b);
  const erasToShow=ERAS.filter(era=>era.years.some(y=>years.includes(y)));
  let firstSitting=true;
  res.innerHTML=erasToShow.map(era=>{
    const eraYears=years.filter(y=>era.years.includes(y));
    if(!eraYears.length)return"";
    return `<section class="era-subject-card">
      <div class="era-subject-head ${era.id}">
        <h2>${era.name} <span class="yrs">${era.yrs}</span></h2>
        <p>${era.blurb}</p>
      </div>
      <div class="era-subject-body">
      ${eraYears.map(year=>`
        <div class="year-label">${year}</div>
        ${sessionOrder(sh).map(([sessName,sessCode])=>{
          const rows=entries.filter(e=>e.year===year&&e.sess===sessName);
          if(!rows.length)return"";
          const open=true;firstSitting=false; /* every sitting open by default */
          const papers=[...new Set(rows.map(e=>e.paper))].sort((a,b)=>a-b);
          const r0=rows.find(e=>e.real);
          const chosen=lib.fPaper!=="all";
          const docIco='<svg class="doc-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6"/></svg>';
          const line=e=>`<div class="paper-line">
                    ${chosen?`<span class="pline-sess">${sessName}</span>`:""}${docIco}<span class="vnum">${e.paper}${e.variant}</span>
                    <button class="doc-btn qp${e.real?"":" missing"}" title="${e.real?"Question paper — opens in the workspace":"Unavailable in paperfly — see options"}" data-open="${year}|${sessName}|${e.paper}|${e.variant}|qp">QP</button>
                    <button class="doc-btn ms${e.real?"":" missing"}" title="${e.real?"Mark scheme — opens in the workspace":"Unavailable in paperfly — see options"}" data-open="${year}|${sessName}|${e.paper}|${e.variant}|ms">MS</button>
                    ${typeof hasSolved==="function"&&hasSolved(sub[1],year,sessName,e.paper,e.variant)?`<button class="doc-btn solved" title="Solved — worked through, a question at a time" data-solved-code="${sub[1]}" data-open="${year}|${sessName}|${e.paper}|${e.variant}|solved">Solved</button>`:""}
                    <button class="star-paper${isStarredPaper(year,sessName,e.paper,e.variant)?" on":""}" data-star-paper="${year}|${sessName}|${e.paper}|${e.variant}" aria-label="Star Paper ${e.paper}${e.variant} ${sessName} ${year} for your dashboard" aria-pressed="${isStarredPaper(year,sessName,e.paper,e.variant)}">${STAR_SVG}</button>
                    ${e.real?"":`<span class="unavail">Unavailable</span>`}
                  </div>`;
          return `<div class="sitting${open?" open":""}">
            ${chosen?"":`<button class="sitting-head" data-sitting-toggle="1" aria-expanded="${open}">
              <b>${sessName}</b><span class="scode">${sessCode}${String(year).slice(2)}</span>
              <span class="n">${rows.length} paper${rows.length===1?"":"s"}${r0?"":" · unavailable"}</span>
              <svg class="chev ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>`}
            <div class="sitting-body">
              ${r0&&(r0.real.gt||r0.real.er)?`<div class="sitting-docs">
                ${r0.real.gt?`<button class="doc-link" data-open="${year}|${sessName}|${r0.paper}|${r0.variant}|gt">Grade thresholds</button>`:""}
                ${r0.real.er?`<button class="doc-link" data-open="${year}|${sessName}|${r0.paper}|${r0.variant}|er">Examiner report</button>`:""}
              </div>`:""}
              ${papers.map(paper=>`
                ${chosen?"":`<div class="plabel">Paper ${paper}</div>`}
                ${rows.filter(e=>e.paper===paper).map(line).join("")}`).join("")}
            </div>
          </div>`;
        }).join("")}`).join("")}
      </div>
    </section>`;
  }).join("")+(lib.era?"":
    `<section class="era-subject-card">
      <div class="era-subject-head ancient">
        <h2>Before 2016</h2>
        <p>The catalogue starts in 2016. Upload an older paper to annotate it in the workspace.</p>
      </div>
      <div class="era-subject-body" style="padding-top:22px">
        <button class="btn btn-yellow" data-upload-pdf="1">Upload an old paper</button>
      </div>
    </section>`);
}
// One listener survives every change of year, variant or sitting.
$("#libResults").addEventListener("click",event=>{
  const btn=event.target.closest("[data-open]");
  if(!btn)return;
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const [year,sess,paper,variant,type]=btn.dataset.open.split("|");
  openDocument({shelf:lib.shelf,board:sh.board,qual:sh.full,qualShort:sh.qual,
    subject:sub[0],code:sub[1],code91:"",year,sess,paper:+paper,variant,type});
});
function renderLibrary(){
  libRendered=true;
  lib.subjectRenderedFor=lib.shelf+"|"+lib.subject;
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const real=realCountFor(sub[1]);
  const total=catalogueEntries(sh,sub);
  const sittings=new Set(subjectEntries(sh,sub).map(e=>e.year+"|"+e.sess)).size;
  const favKey=lib.shelf+"|"+lib.subject;
  const starred=lib.favourites.has(favKey);
  if(!lib.headModelPick){
    const pool=modelPoolFor(sub);
    lib.headModelPick={name:pool[Math.floor(Math.random()*pool.length)],
      seed:sub[1]+"-head-"+Math.floor(Math.random()*1e9),
      rot:(Math.random()*Math.PI*2).toFixed(3)};
  }
  const star='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/></svg>';
  const help='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.6V14m0 3.2v.1"/></svg>';
  $("#libHead").innerHTML=`
    <button class="back-step" data-qual="${lib.shelf}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg>
      All ${esc(qualShort(sh))} subjects</button>
    <div class="crumbs">${esc(sh.board.toUpperCase())} <span class="slash">/</span> ${esc(qualShort(sh).toUpperCase())}</div>
    <h2>${esc(sub[0])} <span class="code-pill-y">${esc(displayCode(lib.shelf,sub))}</span></h2>

    <div class="counts">${fmtN(real||total)} papers · ${sittings} sittings · ${yearRange(sub)}</div>
    <div class="subject-actions">
      <button class="circle-btn star-circle${starred?" on":""}" data-favourite="1"
        aria-label="${starred?"Remove":"Star"} ${esc(sub[0])}${starred?" from":" for"} your dashboard" aria-pressed="${starred}">${star}</button>
      <button class="circle-btn" data-subject-help="1" aria-label="Help with these papers">${help}</button>
    </div>`;
  renderSubjectFilterBar();
  renderSubjectResults();
  const paperList=sub[2].map(x=>"Paper "+x).join(", ").replace(/, ([^,]*)$/," and $1");
  const sessList=sh.sessions.map(s=>s[0]).join(", ").replace(/, ([^,]*)$/," and $1");
  $("#subjectAbout").innerHTML=`
    <h2>About these papers</h2>
    <p>${esc(qualTitle(sh))} ${esc(sub[0])} (${esc(sub[1])}): <b>${fmtN(total)} catalogue papers</b> across <b>${sittings} sittings, ${yearRange(sub)}</b>, each question paper listed with its mark scheme.${real?` <b>${fmtN(real)}</b> open directly in the workspace, covering every variant the board set.`:" None are available in paperfly yet; each row offers the official subject page and PDF upload."}</p>
    <p>${esc(sub[0])} is examined in <b>${esc(sessList)}</b> and consists of <b>${esc(paperList)}</b>.${sh.variants?" The two-digit number is the paper and variant: 42 is Paper 4, variant 2. Variants are the same paper set for different time zones.":""}</p>
    <p>Select <b>QP</b> for a question paper and <b>MS</b> for its mark scheme. Both open in the workspace, side by side if you prefer, with pen, highlighter and eraser for mouse, finger or Apple Pencil.</p>`;
  if(window.paperflySubject3D)window.paperflySubject3D.observeAll();
}
function pickRandomPaper(){
  const sh=shelf(),sub=sh.subjects[lib.subject];
  let pool=filteredEntries(sh,sub);
  if(!pool.length)pool=subjectEntries(sh,sub);
  const realPool=pool.filter(e=>e.real);
  const usePool=realPool.length&&Math.random()<.75?realPool:pool;
  const e=usePool[Math.floor(Math.random()*usePool.length)]||pool[0];
  openDocument({shelf:lib.shelf,board:sh.board,
    qual:sh.full,qualShort:sh.qual,
    subject:sub[0],code:sub[1],code91:"",year:String(e.year),sess:e.sess,
    paper:e.paper,variant:e.variant,type:"qp"});
}
function downloadThese(){
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const entries=filteredEntries(sh,sub);
  const lines=[`paperfly — ${qualTitle(sh)} ${sub[0]} (${sub[1]})`,
    `${entries.length} catalogue papers matching your filters`,""];
  entries.forEach(e=>{
    lines.push(`${sub[1]}/${e.paper}${e.variant} · ${e.sess} ${e.year}`+
      (e.real?`\n  QP: ${e.real.qp}\n  MS: ${e.real.ms}`:" · unavailable in paperfly"));
  });
  const blob=new Blob([lines.join("\n")],{type:"text/plain"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download=`paperfly-${sub[1]}-papers.txt`;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast(`Downloaded the list of ${entries.length} papers`);
}

/* ---- Papers interactions ---- */
document.addEventListener("click",e=>{
  const card=e.target.closest("[data-subject-card]");
  if(card){
    if(card.dataset.dragged&&Date.now()-+card.dataset.dragged<350)return;
    const[i,j]=card.dataset.subjectCard.split("|").map(Number);
    openSubject(i,j);return;
  }
  const gt=e.target.closest("[data-group-toggle]");
  if(gt){const sec=gt.closest(".subject-group"),collapsed=sec.classList.toggle("collapsed");
    gt.setAttribute("aria-expanded",String(!collapsed));return}
  const qual=e.target.closest("[data-qual]");
  if(qual){openQual(+qual.dataset.qual);return}
  const catChip=e.target.closest("[data-cat-chip]");
  if(catChip){const[i,name]=catChip.dataset.catChip.split("|");openQual(+i,name);return}
  if(e.target.closest("[data-papers-home]")){openPapersHome();return}
  if(e.target.closest("[data-close-qual]")){openPapersHome();return}
  const eraBtn=e.target.closest("[data-era]");
  if(eraBtn){
    lib.era=lib.era===eraBtn.dataset.era?null:eraBtn.dataset.era;
    renderPapersHome();papersHomeRendered=true;
    if(lib.subjectOpen)renderLibrary();
    if(lib.era){toast(`${ERAS.find(x=>x.id===lib.era).name} filter on`);
      scrollToEl($("#boardSections"))}
    return;
  }
  if(e.target.closest("[data-clear-era]")){
    lib.era=null;
    if(lib.subjectOpen)renderLibrary();renderPapersHome();papersHomeRendered=true;
    return;
  }
  const codeTab=e.target.closest("[data-code-tab]");
  if(codeTab){lib.codeTab=codeTab.dataset.codeTab;renderCodeCard();return}
  const sortBtn=e.target.closest("[data-qual-sort]");
  if(sortBtn){lib.sort=sortBtn.dataset.qualSort;
    $$("[data-qual-sort]").forEach(b=>b.classList.toggle("on",b===sortBtn));
    keepPlace(renderQualList);return}
  const qualCat=e.target.closest("[data-qual-cat]");
  if(qualCat){
    lib.category=lib.category===qualCat.dataset.qualCat?null:qualCat.dataset.qualCat;
    $$("[data-qual-cat]").forEach(b=>{
      const on=b.dataset.qualCat===lib.category;
      b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
    renderQualList();return;
  }
  const fp=e.target.closest("[data-filter-paper]");
  if(fp){lib.fPaper=fp.dataset.filterPaper;keepPlace(()=>{renderSubjectFilterBar();renderSubjectResults()});return}
  const fv=e.target.closest("[data-filter-variant]");
  if(fv){lib.fVariant=fv.dataset.filterVariant;keepPlace(()=>{renderSubjectFilterBar();renderSubjectResults()});return}
  const fs=e.target.closest("[data-filter-sitting]");
  if(fs){lib.fSitting=fs.dataset.filterSitting;keepPlace(()=>{renderSubjectFilterBar();renderSubjectResults()});return}
  if(e.target.closest("[data-filter-sort]")){
    lib.fSort=lib.fSort==="newest"?"oldest":"newest";
    keepPlace(()=>{renderSubjectFilterBar();renderSubjectResults()});return}
  if(e.target.closest("[data-clear-filters]")){
    lib.fPaper="all";lib.fVariant="all";lib.fSitting="all";lib.fYear="all";lib.era=null;
    keepPlace(()=>{renderSubjectFilterBar();renderSubjectResults()});return}
  const sitting=e.target.closest("[data-sitting-toggle]");
  if(sitting){
    const wrap=sitting.parentElement;wrap.classList.toggle("open");
    sitting.setAttribute("aria-expanded",wrap.classList.contains("open"));return}
  if(e.target.closest("[data-pick-one]")){pickRandomPaper();return}
  if(e.target.closest("[data-download-these]")){downloadThese();return}
  if(e.target.closest("[data-favourite]")){
    const key=lib.shelf+"|"+lib.subject,sub=shelf().subjects[lib.subject];
    if(lib.favourites.has(key)){lib.favourites.delete(key);
      toast(`${sub[0]} removed from starred`)}
    else{lib.favourites.add(key);
      toast(`${sub[0]} starred — find it on your dashboard`)}
    saveState();renderLibrary();renderStarred();return}
  const sp=e.target.closest("[data-star-paper]");
  if(sp){const[year,sess,paper,variant]=sp.dataset.starPaper.split("|");
    toggleStarPaper(year,sess,+paper,variant,sp);return}
  const us=e.target.closest("[data-unstar-subject]");
  if(us){lib.favourites.delete(us.dataset.unstarSubject);saveState();renderStarred();
    if(lib.page==="subject")renderLibrary();return}
  const up=e.target.closest("[data-unstar-paper]");
  if(up){starredPapers.splice(+up.dataset.unstarPaper,1);saveState();renderStarred();return}
  const ss=e.target.closest("[data-starred-subject]");
  if(ss){const[i,j]=ss.dataset.starredSubject.split("|").map(Number);openSubject(i,j);return}
  const spp=e.target.closest("[data-starred-paper]");
  if(spp){const p=starredPapers[+spp.dataset.starredPaper];
    if(p)openDocument({shelf:p.shelf,board:p.board,qual:p.qual,qualShort:p.qualShort,
      subject:p.subject,code:p.code,code91:"",year:p.year,sess:p.sess,
      paper:p.paper,variant:p.variant,type:"qp"});
    return}
  if(e.target.closest("[data-subject-help]")){openLegal("faq");return}
  if(e.target.closest("[data-upload-pdf]")){$("#pdfInput").click();return}
});
document.addEventListener("input",e=>{
  if(e.target.id==="qualFilter"){lib.qualQuery=e.target.value;renderQualList()}
});
document.addEventListener("change",e=>{
  if(e.target.id==="filterSession"){
    lib.fSitting=e.target.value;
    $$("[data-filter-sitting]").forEach(b=>b.classList.toggle("on",b.dataset.filterSitting===lib.fSitting));
    keepPlace(renderSubjectResults);
  }
  if(e.target.id==="filterYear"){lib.fYear=e.target.value;keepPlace(renderSubjectResults)}
});
document.addEventListener("submit",e=>{
  if(e.target.id==="qualFilterForm")e.preventDefault();
});
$("#libSearch").addEventListener("input",e=>{
  lib.query=e.target.value;renderPapersSearchResults();
});
$("#libSearchForm").addEventListener("submit",e=>{e.preventDefault();searchEverywhere($("#libSearch").value)});


/* ================= search that actually works =================
   Understands: subject names, syllabus codes (0625, 4PH1), paper numbers
   (41, Paper 4), years (2024), sessions (May/June, s24, Oct/Nov, w24,
   Feb/March, m24) and document type (QP / MS / mark scheme).
   "0625 41", "physics paper 4 2024" and "9709 ms" all land somewhere real. */
function parseSearch(raw){
  const q=" "+raw.trim().toLowerCase().replace(/[/_-]+/g," ")+" ";
  const out={shelf:-1,subject:-1,paper:null,variant:null,year:null,sess:null,type:null,code91:null};
  if(/\bsolved\b/.test(q))out.type="solved";
  else if(/\b(ms|mark scheme|marking)\b/.test(q))out.type="ms";
  else if(/\b(qp|question paper|questions)\b/.test(q))out.type="qp";
  else if(/\b(er|examiner report)\b/.test(q))out.type="er";
  else if(/\b(gt|grade thresholds?|boundaries)\b/.test(q))out.type="gt";
  const ym=q.match(/\b(20[12][0-9])\b/); if(ym)out.year=ym[1];
  if(/\b(may|june|s24|summer)\b/.test(q))out.sess="May/June";
  else if(/\b(oct|october|nov|november|w24|winter)\b/.test(q))out.sess="Oct/Nov";
  else if(/\b(feb|february|march|m24)\b/.test(q))out.sess="Feb/March";
  /* subject: exact code first, then name (IGCSE shelf checked first) */
  const codeM=q.match(/\b([0-9]{4}|[0-9][a-z]{2}[0-9]|w[a-z]{2}[0-9]{2})\b/);
  outer:
  for(let i=0;i<SHELVES.length;i++){
    for(let j=0;j<SHELVES[i].subjects.length;j++){
      const sub=SHELVES[i].subjects[j];
      if(codeM&&sub[1].toLowerCase()===codeM[1]){out.shelf=i;out.subject=j;break outer}

    }
  }
  if(out.shelf<0){
    const alias={maths:"mathematics",math:"mathematics",bio:"biology",chem:"chemistry",
      phys:"physics",econ:"economics",cs:"computer science",english:"english language"};
    for(const k in alias)if(q.includes(" "+k+" ")){/* rewritten below via name match */}
    const order=/\ba level\b|\bas level\b/.test(q)?[1,3,0,2]
      :/\bedexcel\b/.test(q)?[2,3,0,1]:[0,1,2,3];
    outer2:
    for(const i of order){
      for(let j=0;j<SHELVES[i].subjects.length;j++){
        const name=SHELVES[i].subjects[j][0].toLowerCase();
        const aliasHit=Object.keys(alias).some(k=>q.includes(" "+k+" ")&&name.includes(alias[k]));
        if(aliasHit||q.includes(" "+name+" ")||name.split(" ").some(w=>w.length>3&&q.includes(" "+w+" "))){
          out.shelf=i;out.subject=j;break outer2}
      }
    }
  }
  /* paper: "paper 41", "paper 4", or a bare 41/42/… that is not the year/code */
  const pm=q.match(/\bpaper\s*([1-6])([1-3])?\b/)||q.match(/\bp\s*([1-6])([1-3])\b/);
  const em=!pm&&q.match(/\b([1-6])(pr|cr|br|fr|hr|p|c|b|f|h|r)\b/);
  if(pm){out.paper=+pm[1];out.variant=pm[2]||null}
  else if(em){out.paper=+em[1];out.variant=em[2].toUpperCase()}
  else{
    const bare=q.match(/\b([1-6])([1-3])\b/g);
    if(bare)for(const b of bare){
      if(out.year&&b===out.year.slice(2))continue;
      out.paper=+b[0];out.variant=b[1];break;
    }
  }
  return out;
}
function docFromSearch(r){
  const sh=SHELVES[r.shelf],sub=sh.subjects[r.subject];
  const year=r.year||"2024";
  let sess=r.sess||"May/June";
  if(isUnreleased(year,sess)&&!r.year)sess="May/June";
  if(r.shelf===2&&sess==="Oct/Nov")sess="November";
  if(r.shelf===3&&sess==="Oct/Nov")sess="October";
  if(r.shelf<2&&(sess==="November"||sess==="October"))sess="Oct/Nov";
  const paper=r.paper||sub[2][0];
  let variant=r.variant;
  const opts=variantOptions(sh,sub).map(String);
  if(variant===null||!opts.includes(String(variant))){
    variant=opts.find(v=>realFor(sub[1],year,sess,paper,v));
    if(variant===undefined)variant=opts[0]||"";
  }
  return{shelf:r.shelf,board:sh.board,
    qual:sh.full,qualShort:sh.qual,
    subject:sub[0],code:sub[1],code91:"",year,sess,paper,variant:String(variant),
    type:r.type||"qp"};
}
function searchEverywhere(raw){
  const q=raw.trim();
  if(!q){openPapersHome();return}
  const r=parseSearch(q);
  if(r.shelf>=0&&(r.paper||r.type||r.year)){
    const d=docFromSearch(r);openDocument(d);return;
  }
  if(r.shelf>=0){
    lib.query="";$("#libSearch").value="";
    openSubject(r.shelf,r.subject);
    return;
  }
  lib.query=q;$("#libSearch").value=q;go("library",{keepScroll:true});renderPapersSearchResults();window.scrollTo({top:0,behavior:"auto"});
  toast(`No subject matches “${q}” — try 0625, (9-1) 0972, Physics, or 0625 41`);
}
/* live dropdown results under every search box */
function searchIndex(){
  const items=[], byCode=new Map();
  SHELVES.forEach((sh,i)=>sh.subjects.forEach((sub,j)=>{
    byCode.set(sub[1],{sh,i,sub});
    items.push({label:`${sub[0]} — ${qualTitle(sh)}`,
      sub:`${sh.board} · ${sub[1]} · ${realCountFor(sub[1])?fmtN(realCountFor(sub[1]))+" papers with mark schemes":"catalogue + upload"}`,
      code:sub[1],act:()=>{lib.query="";$("#libSearch").value="";openSubject(i,j)}});
  }));
  Object.keys(REAL_PAPERS).forEach(k=>{
    const[code,year,sess,paper,variant]=k.split("|");
    const found=byCode.get(code);
    if(!found)return;
    items.push({label:`${found.sub[0]} Paper ${paper}${variant} — ${sess} ${year}`,
      sub:`${found.sh.qual} · question paper + mark scheme`,code:code+" "+paper+variant,
      act:()=>openDocument({shelf:found.i,board:found.sh.board,qual:found.sh.full,
        qualShort:found.sh.qual,subject:found.sub[0],code,year,sess,
        paper:+paper,variant,type:"qp"})});
  });
  for(const item of items)item.hay=(item.label+" "+item.sub+" "+item.code).toLowerCase();
  return items;
}
let SEARCH_INDEX=null;
function attachLiveSearch(input){
  if(!input)return;
  const wrap=input.closest(".search-wrap");
  const box=document.createElement("div");box.className="search-results";
  box.setAttribute("role","group");box.setAttribute("aria-label","Search results");wrap.appendChild(box);
  const hide=()=>box.classList.remove("show");
  input.addEventListener("input",()=>{
    const q=input.value.trim().toLowerCase();
    if(q.length<2){hide();return}
    if(!SEARCH_INDEX)SEARCH_INDEX=searchIndex();
    const words=q.split(/\s+/);
    const seenHit=new Set();
    let hits=[];
    for(const it of SEARCH_INDEX){
      if(!words.every(w=>it.hay.includes(w)))continue;
      const key=it.label+"|"+it.code;
      if(seenHit.has(key))continue;
      seenHit.add(key);hits.push(it);
      if(hits.length===8)break;
    }
    const parsed=parseSearch(input.value);
    if(parsed.shelf>=0&&parsed.paper){
      const d=docFromSearch(parsed);
      const real=realFor(d.code,d.year,d.sess,d.paper,d.variant);
      hits=[{label:`${d.subject} Paper ${d.paper}${d.variant} — ${d.sess} ${d.year}`,
        sub:`${d.qual} · ${real?"question paper + mark scheme":isUnreleased(d.year,d.sess)?"not yet released":"unavailable in paperfly"}`,
        code:d.code+" "+d.paper+d.variant,act:()=>openDocument(d)},
        ...hits.filter(h=>h.label!==`${d.subject} Paper ${d.paper}${d.variant} — ${d.sess} ${d.year}`)];
    }
    hits=hits.slice(0,8);
    box.innerHTML=hits.length?hits.map((h,i)=>
      `<button type="button" data-hit="${i}"><span class="sr-code">${esc(h.code)}</span>
       <span>${esc(h.label)}<span class="sr-sub">${esc(h.sub)}</span></span></button>`).join("")
      :`<div class="sr-none">Nothing matches “${esc(input.value.trim())}”. Try a code (0625), a (9-1) code (0972), a subject (Physics), or a paper (0625 41).</div>`;
    box.classList.add("show");
    box.querySelectorAll("[data-hit]").forEach(b=>b.onclick=()=>{hide();hits[+b.dataset.hit].act()});
  });
  wrap.addEventListener("keydown",e=>{
    if(e.key==="Escape"){hide();input.focus();return}
    if(e.target===input&&e.key==="Enter"){hide();return}
    if(!box.classList.contains("show")||!["ArrowDown","ArrowUp"].includes(e.key))return;
    const options=[input,...box.querySelectorAll("[data-hit]")];
    const next=options.indexOf(e.target)+(e.key==="ArrowDown"?1:-1);
    e.preventDefault();
    options[(next+options.length)%options.length].focus();
  });
  document.addEventListener("pointerdown",e=>{if(!wrap.contains(e.target))hide()});
}
attachLiveSearch($("#heroSearch"));
attachLiveSearch($("#dashSearch"));
/* Papers search shows one in-page result set — no duplicate dropdown */
attachLiveSearch($("#headerSearch"));
// On iOS the keyboard shrinks the visual viewport without resizing the page.
// Make room for results once it settles, without scrolling on keystrokes.
const screenArea=window.visualViewport;
let keyboardTimer;
screenArea?.addEventListener("resize",()=>{
  clearTimeout(keyboardTimer);
  const field=document.activeElement;
  if(!field?.matches("#heroSearch,#dashSearch,#libSearch,#qualFilter"))return;
  keyboardTimer=setTimeout(()=>{
    if(document.activeElement!==field || screenArea.scale!==1 || innerHeight-screenArea.height<100)return;
    const rect=field.closest("form").getBoundingClientRect();
    const room=screenArea.offsetTop+screenArea.height-rect.bottom;
    const shift=Math.min(rect.top-screenArea.offsetTop-92,190-room);
    if(shift>0)window.scrollBy({top:shift,behavior:"instant"});
  },110);
});
$("#heroSearchForm").addEventListener("submit",e=>{e.preventDefault();searchEverywhere($("#heroSearch").value)});
$("#dashSearchForm").addEventListener("submit",e=>{e.preventDefault();searchEverywhere($("#dashSearch").value)});
$("#headerSearchForm").addEventListener("submit",e=>{
  e.preventDefault();
  const input=$("#headerSearch");
  /* Open without moving the other header controls. */
  if(!$("#headerSearchForm").classList.contains("open")){
    $("#headerSearchForm").classList.add("open");input.focus();return;
  }
  $("#headerSearchForm").classList.remove("open");
  searchEverywhere(input.value);
});
document.addEventListener("pointerdown",e=>{
  if(!e.target.closest(".header-actions .search-wrap"))$("#headerSearchForm").classList.remove("open");
});
document.addEventListener("click",e=>{
  if(e.target.closest("[data-open-real]"))openDocument(defaultDoc());
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape")$("#headerSearchForm").classList.remove("open");
  if(e.key==="/"&&!document.body.matches(".desk-mode,.fav-open")&&$("#legalOverlay").hidden&&!/input|textarea|select/i.test(document.activeElement.tagName)){
    e.preventDefault();
    if(currentView==="library"&&!$("#papersHome").hidden){window.scrollTo({top:0,behavior:"auto"});$("#libSearch").focus()}
    else{$("#headerSearchForm").classList.add("open");$("#headerSearch").focus()}
  }
});

/* ================= continue finishing your past paper =================
   Remembers the last paper opened and the page it was on, saved on
   this device between visits. */
let lastOpened=(paperflyStore.lastOpened&&paperflyStore.lastOpened.started&&paperflyStore.lastOpened.doc)
  ?paperflyStore.lastOpened
  :{started:false,page:1,finished:false,
    doc:{shelf:0,board:"Cambridge",qual:"Cambridge IGCSE",qualShort:"IGCSE",
      subject:"Physics",code:"0625",code91:"",year:"2024",sess:"May/June",
      paper:4,variant:"1",type:"qp"}};
function continueTitle(){
  if(lastOpened.uploaded)return lastOpened.title;
  const d=lastOpened.doc;
  return `${d.subject} (${d.code}${d.code91?" · (9-1) "+d.code91:""}) — Paper ${d.paper}${d.variant||""}${d.type==="ms"?" Mark Scheme":d.type==="er"?" Examiner Report":d.type==="gt"?" Grade Thresholds":d.type==="solved"?" Solved":""}`;
}
function renderContinue(){
  const d=lastOpened.doc;
  const pageIco='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6"/></svg>';
  const html=lastOpened.started?`
    <div class="cont-paper">
      <div class="cont-kicker">Last opened</div>
      <h2>Continue studying</h2>
      <div class="cont-title">${esc(continueTitle())}</div>
      <div class="cont-sub">${lastOpened.uploaded?"Your uploaded PDF":`${esc(d.qual)} · ${esc(d.sess)} ${esc(d.year)}`}${lastOpened.finished?" · marked done":""}</div>
      <span class="page-chip">${pageIco}Page ${lastOpened.page}</span>
    </div>
    <button class="btn btn-cyan" data-continue-last="1">Continue on page ${lastOpened.page}</button>`
  :`
    <div class="cont-paper">
      <div class="cont-kicker">Start here</div>
      <h2>Open a past paper</h2>
      <div class="cont-sub">No paper opened yet. Choose your exam and subject, then select QP or MS.</div>
    </div>
    <button class="btn btn-cyan" data-go="library">Browse papers</button>`;
  $("#continueHome").parentElement.hidden=!lastOpened.started;
  ["#continueHome","#continueDash"].forEach(sel=>{const el=$(sel);if(el)el.innerHTML=html});
  if(typeof renderBackToIt==="function")renderBackToIt();
}
document.addEventListener("click",e=>{
  if(!e.target.closest("[data-continue-last]"))return;
  if(lastOpened.uploaded){go("workspace");return}
  openDocument({...lastOpened.doc,page:lastOpened.page});
});
renderContinue();

/* ================= starred subjects & papers =================
   Starring a subject or a paper puts it in the Dashboard Starred
   section; unstarring removes it. Saved on this device. */
const STAR_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/></svg>';
function starPaperKey(shelfI,code,year,sess,paper,variant){
  return [shelfI,code,year,sess,paper,variant].join("|")}
function isStarredPaper(year,sess,paper,variant){
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const key=starPaperKey(lib.shelf,sub[1],year,sess,paper,variant);
  return starredPapers.some(p=>starPaperKey(p.shelf,p.code,p.year,p.sess,p.paper,p.variant)===key);
}
function toggleStarPaper(year,sess,paper,variant,btn){
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const key=starPaperKey(lib.shelf,sub[1],year,sess,paper,variant);
  const at=starredPapers.findIndex(p=>
    starPaperKey(p.shelf,p.code,p.year,p.sess,p.paper,p.variant)===key);
  if(at>=0){starredPapers.splice(at,1);
    toast(`Paper ${paper}${variant} ${sess} ${year} removed from starred`)}
  else{starredPapers.unshift({shelf:lib.shelf,board:sh.board,qual:sh.full,
      qualShort:sh.qual,subject:sub[0],code:sub[1],year:String(year),sess,
      paper:+paper,variant});
    toast(`Paper ${paper}${variant} ${sess} ${year} starred — find it on your dashboard`)}
  if(btn){const on=at<0;btn.classList.toggle("on",on);btn.setAttribute("aria-pressed",on)}
  saveState();renderStarred();
}
function renderStarred(){
  const box=$("#starredList");if(!box)return;
  const subjRows=[...lib.favourites].map(key=>{
    const[i,j]=key.split("|").map(Number),sh=SHELVES[i],sub=sh&&sh.subjects[j];
    if(!sub)return"";
    return `<div class="starred-row">
      <button class="starred-main" data-starred-subject="${i}|${j}">
        <span class="code-pill-y">${esc(displayCode(i,sub))}</span>
        <span class="starred-info"><b>${esc(sub[0])}</b>
        <span>${esc(qualTitle(sh))} · all papers</span></span>
        <svg class="row-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
      </button>
      <button class="star-paper on" data-unstar-subject="${key}" aria-label="Unstar ${esc(sub[0])}">${STAR_SVG}</button>
    </div>`;
  }).join("");
  const paperRows=starredPapers.map((p,idx)=>`
    <div class="starred-row">
      <button class="starred-main" data-starred-paper="${idx}">
        <span class="code-pill-y">${esc(p.code)}</span>
        <span class="starred-info"><b>${esc(p.subject)} — Paper ${p.paper}${esc(p.variant||"")}</b>
        <span>${esc(p.qual)} · ${esc(p.sess)} ${esc(p.year)}</span></span>
        <svg class="row-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
      </button>
      <button class="star-paper on" data-unstar-paper="${idx}" aria-label="Unstar ${esc(p.subject)} Paper ${p.paper}${esc(p.variant||"")}">${STAR_SVG}</button>
    </div>`).join("");
  box.innerHTML=(subjRows+paperRows)||`<div class="empty"><b>Nothing starred yet</b>
    <p>Tap the star on a paper or subject to save it here.</p></div>`;
}

/* ================= dashboard =================
   Papers actually opened are listed, remembered on this device. */
let openedHistory=Array.isArray(paperflyStore.openedHistory)
  ?paperflyStore.openedHistory.filter(h=>h&&!h.uploaded&&h.doc):[];
function historyTitle(h){
  if(h.uploaded)return h.title;
  const d=h.doc;
  return `${d.subject} (${d.code}) — Paper ${d.paper}${d.variant||""}${d.type==="ms"?" Mark Scheme":d.type==="er"?" Examiner Report":d.type==="gt"?" Grade Thresholds":d.type==="solved"?" Solved":""}`;
}
function recordOpened(entry){
  const key=entry.uploaded?"upload|"+entry.title
    :[entry.doc.code,entry.doc.year,entry.doc.sess,entry.doc.paper,entry.doc.variant,entry.doc.type].join("|");
  openedHistory=openedHistory.filter(h=>h.key!==key);
  openedHistory.unshift({...entry,key});
  openedHistory=openedHistory.slice(0,8);
  renderDashboardLists();saveState();
}
function renderDashboardLists(){
  const empty=`<div class="empty"><b>No papers opened yet</b>
    <p>Your latest papers will appear here with the page you reached.</p></div>`;
  const cont=$("#continueList"),rec=$("#recentList");
  if(cont)cont.innerHTML=openedHistory.length?openedHistory.slice(0,3).map((h,i)=>`
   <button class="continue-card" data-continue="${i}">
     <span class="doc-thumb">${h.uploaded?"PDF":(h.doc.type||"qp").toUpperCase()}<i></i><i></i><i class="short"></i><i></i><i class="short"></i></span>
     <span class="info"><b>${esc(historyTitle(h))}</b>
     <span>${h.uploaded?"Your uploaded PDF":`${esc(h.doc.qual)} · ${esc(h.doc.sess)} ${esc(h.doc.year)}`}</span></span>
     <span class="chip ${h.uploaded?"qp":h.doc.type}">Page ${h.page||1}</span></button>`).join(""):empty;
  if(rec)rec.innerHTML=openedHistory.length?openedHistory.map((h,i)=>`
   <button class="row-item" data-recent="${i}"><span class="chip ${h.uploaded?"qp":h.doc.type}">${h.uploaded?"PDF":(h.doc.type||"qp").toUpperCase()}</span>
    <span style="flex:1;min-width:0"><b>${esc(historyTitle(h))}</b>
    <span>${h.uploaded?"Your uploaded PDF":`${esc(h.doc.qual)} · ${esc(h.doc.sess)} ${esc(h.doc.year)}`} · Page ${h.page||1}</span></span>
    <svg class="row-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`).join(""):empty;
}
renderDashboardLists();
/* Favourite subjects, edited from Home and Dashboard. */
let favSubjects=Array.isArray(paperflyStore.favSubjects)?paperflyStore.favSubjects:[];
let pickerShelf=0;
function favCardHTML(key){
  const[i,j]=key.split("|").map(Number),sh=SHELVES[i],sub=sh.subjects[j];
  if(!sub)return"";
  return `<button class="subject fav-subject" data-dash-subject="${i}|${j}">
    <span class="code">${esc(displayCode(i,sub))}</span>
    <h3>${esc(sub[0])}</h3><p>${esc(qualTitle(sh))} · papers &amp; mark schemes</p></button>`;
}
function renderYourSubjects(){
  const dash=$("#dashSubjects"),home=$("#yourSubjectsHome"),grid=$("#favGridHome");
  if(dash)dash.innerHTML=favSubjects.length?favSubjects.map(favCardHTML).join("")
    :`<div class="empty"><b>No favourite subjects yet</b>
      <p>Choose the subjects you want to keep handy.</p></div>`;
  if(home&&grid){
    home.hidden=!favSubjects.length;
    grid.innerHTML=favSubjects.map(favCardHTML).join("");
  }
}
function renderFavPicker(){
  $("#favShelves").innerHTML=SHELVES.map((sh,i)=>
    `<button type="button" role="tab" data-fav-shelf="${i}" class="${i===pickerShelf?"on":""}"
      aria-selected="${i===pickerShelf}">${esc(qualShort(sh))}</button>`).join("");
  const q=($("#favSearch").value||"").trim().toLowerCase();
  const sh=SHELVES[pickerShelf];
  const items=sh.subjects.map((sub,j)=>({sub,j}))
    .filter(({sub})=>!q||sub[0].toLowerCase().includes(q)||sub[1].toLowerCase().includes(q));
  $("#favPicks").innerHTML=items.length?items.map(({sub,j})=>{
    const key=pickerShelf+"|"+j,on=favSubjects.includes(key);
    return `<button type="button" class="fav-pick${on?" on":""}" data-fav-pick="${key}"
      aria-pressed="${on}"><span class="code-pill-y">${esc(displayCode(pickerShelf,sub))}</span>
      <span>${esc(sub[0])}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>`;
  }).join(""):`<p class="fav-none">No subjects match that search.</p>`;
  renderFavCount();
}
function renderFavCount(){
  $("#favCount").textContent=favSubjects.length
    ?favSubjects.length+" chosen":"None chosen yet";
}
function openFavPicker(){
  dialogState(true);
  renderFavPicker();
  $("#favOverlay").hidden=false;
  document.body.classList.add("fav-open");
  $("#favCard").focus({preventScroll:true});
}
function closeFavPicker(){
  saveState();
  $("#favOverlay").hidden=true;
  document.body.classList.remove("fav-open");
  dialogState(false);
  renderYourSubjects();
}
$("#favShelves").addEventListener("click",e=>{
  const b=e.target.closest("[data-fav-shelf]");if(!b)return;
  pickerShelf=+b.dataset.favShelf;renderFavPicker();
  $("#favPicks").scrollTop=0;
  $("#favShelves .on").focus({preventScroll:true});
});
$("#favPicks").addEventListener("click",e=>{
  const b=e.target.closest("[data-fav-pick]");if(!b)return;
  const key=b.dataset.favPick;
  favSubjects=favSubjects.includes(key)
    ?favSubjects.filter(k=>k!==key):[...favSubjects,key];
  const on=favSubjects.includes(key);
  b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on));
  saveState();renderFavCount();
});
$("#favSearch").addEventListener("input",renderFavPicker);
$("#favSearchForm").addEventListener("submit",e=>e.preventDefault());
$("#favDone").onclick=()=>{closeFavPicker();
  toast(favSubjects.length?"Your subjects are set":"No subjects chosen — edit them any time from the dashboard")};
$("#favSkip").onclick=closeFavPicker;
$("#editFavs").onclick=openFavPicker;
renderYourSubjects();
renderStarred();
$("#homeFavs").onclick=$("#manageFavs").onclick=openFavPicker;
$("#favOverlay").addEventListener("click",e=>{if(e.target===$("#favOverlay"))closeFavPicker()});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!$("#favOverlay").hidden)closeFavPicker();
});
$$("[data-search-code]").forEach(b=>b.onclick=()=>searchEverywhere(b.dataset.searchCode));
document.addEventListener("click",e=>{
  const cont=e.target.closest("[data-continue]"),rec=e.target.closest("[data-recent]");
  const openHist=h=>{if(!h)return;
    if(h.uploaded)go("workspace");else openDocument({...h.doc,page:h.page||1})};
  if(cont){openHist(openedHistory[+cont.dataset.continue]);return}
  if(rec){openHist(openedHistory[+rec.dataset.recent]);return}
  const d=e.target.closest("[data-dash-subject]");
  if(d){const[i,j]=d.dataset.dashSubject.split("|").map(Number);openSubject(i,j)}
  const sc=e.target.closest("[data-shortcut]");
  if(sc){const k=sc.dataset.shortcut;
    if(k==="lib")openPapersHome();
    else if(k==="ms"){
      if(lastOpened.started&&!lastOpened.uploaded){go("workspace");setSplit(true)}
      else{openPapersHome();toast("Open a paper first, then use Side by side for its mark scheme")}}
    else{openPapersHome();toast(k==="gt"?"Grade thresholds sit at the top of every sitting":"Examiner reports sit at the top of every sitting")}}
});
$("#tryDeskBtn").onclick=()=>{openDocument(defaultDoc())};
