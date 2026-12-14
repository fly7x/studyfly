"use strict";
/* ================= paperfly Solved =================
   Worked-through model answers, one card per question part, in the
   desk as a third tab beside QP and MS and as a Solved button beside
   QP/MS in the paper rows. Answers are paperfly's own explanations,
   written from the official mark scheme and simplified to one point
   per mark — never copied from another site.

   Coverage grows in batches: SOLVED_INDEX lists every paper that has
   Solved content (the button/tab only appears for those), and each
   subject's cards live in assets/js/solved/<code>.js, lazy-loaded
   only when a Solved paper is opened (prefetched on hover/tap-down).
   To add a paper: add its key here and its entry to the subject file. */
const SOLVED_INDEX={
 /* Cambridge IGCSE · May/June 2026 · variant 2 */
 "0580|2026|May/June|2|2":1,"0580|2026|May/June|4|2":1,
 "0500|2026|May/June|1|2":1,"0500|2026|May/June|2|2":1,
 "0625|2026|May/June|2|2":1,"0625|2026|May/June|4|2":1,
 "0620|2026|May/June|2|2":1,"0620|2026|May/June|4|2":1,
 "0610|2026|May/June|2|2":1,"0610|2026|May/June|4|2":1,
 "0417|2026|May/June|1|2":1,
 "0478|2026|May/June|1|2":1,"0478|2026|May/June|2|2":1,
 "0450|2026|May/June|1|2":1,"0450|2026|May/June|2|2":1,
 "0455|2026|May/June|1|2":1,"0455|2026|May/June|2|2":1,
 "0452|2026|May/June|1|2":1,"0452|2026|May/June|2|2":1
};
const SOLVED_DATA={};
const SOLVED_LOADING={};
function solvedKey(code,year,sess,paper,variant){
  return [code,year,sess,paper,variant||""].join("|");
}
function hasSolved(code,year,sess,paper,variant){
  return !!SOLVED_INDEX[solvedKey(code,year,sess,paper,variant)];
}
function solvedForDoc(d){
  return !!d&&hasSolved(d.code,d.year,d.sess,d.paper,d.variant);
}
function solvedCount(){return Object.keys(SOLVED_INDEX).length}
function loadSolvedData(code){
  if(SOLVED_LOADING[code])return SOLVED_LOADING[code];
  SOLVED_LOADING[code]=new Promise((resolve,reject)=>{
    const s=document.createElement("script");
    s.src="assets/js/solved/"+code+".js";
    s.onload=()=>resolve();
    s.onerror=()=>{delete SOLVED_LOADING[code];reject(new Error("solved data failed to load"))};
    document.head.appendChild(s);
  });
  return SOLVED_LOADING[code];
}
function prefetchSolved(code){
  if(code&&SOLVED_INDEX&&Object.keys(SOLVED_INDEX).some(k=>k.startsWith(code+"|")))
    loadSolvedData(code).catch(()=>{});
}
/* tiny markup: **bold** only, everything else escaped */
function solvedText(v){
  return esc(v).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
}
function solvedAnswerHTML(answer){
  const lines=String(answer).split("\n").map(l=>l.trim()).filter(Boolean);
  let html="",list=null;
  const flush=()=>{if(list){html+="<ul>"+list.map(li=>"<li>"+solvedText(li)+"</li>").join("")+"</ul>";list=null}};
  lines.forEach(line=>{
    if(line.startsWith("• ")){if(!list)list=[];list.push(line.slice(2))}
    else{flush();html+="<p>"+solvedText(line)+"</p>"}
  });
  flush();
  return html;
}
const solvedState={key:null,hideQ:false,opened:new Set()};
function solvedOpenedStore(){
  try{
    if(typeof paperflyStore!=="undefined"){
      if(!paperflyStore.solvedOpened||typeof paperflyStore.solvedOpened!=="object")
        paperflyStore.solvedOpened={};
      return paperflyStore.solvedOpened;
    }
  }catch(e){}
  return {};
}
function solvedCardHTML(card,i){
  const opened=solvedState.opened.has(i);
  return `<article class="solved-card${opened?" opened":""}" data-solved-card="${i}">
    <div class="solved-card-head">
      <span class="solved-qnum">${esc(card.q)}</span>
      <h3>${solvedText(card.head)}</h3>
      <span class="solved-marks" title="Marks for this part">[${card.marks}]</span>
    </div>
    ${card.question?`<p class="solved-question">${solvedText(card.question)}</p>`:""}
    <button class="solved-toggle" type="button" data-solved-toggle="${i}" aria-expanded="${opened}">
      <span>${opened?"Hide the working":"Show how to do it"}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div class="solved-body"><div class="solved-body-in">
      ${card.steps&&card.steps.length?`<ol class="solved-steps">${card.steps.map(s=>`<li>${solvedText(s)}</li>`).join("")}</ol>`:""}
      <div class="solved-answer">
        <span class="solved-answer-label">Answer</span>
        ${solvedAnswerHTML(card.answer)}
      </div>
      ${card.trap?`<div class="solved-trap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4m0 3.2v.1"/></svg>
        <p><b>Trap.</b> ${solvedText(card.trap)}</p>
      </div>`:""}
      ${card.topic?`<p class="solved-revise">Revise this: <b>${esc(card.topic)}</b></p>`:""}
    </div></div>
  </article>`;
}
function solvedTopicHTML(cards){
  const byTopic={};
  cards.forEach(c=>{if(c.topic)byTopic[c.topic]=(byTopic[c.topic]||0)+(+c.marks||0)});
  const rows=Object.entries(byTopic).sort((a,b)=>b[1]-a[1]);
  if(rows.length<2)return"";
  const max=rows[0][1],total=rows.reduce((a,r)=>a+r[1],0);
  return `<section class="solved-topics">
    <h3>Where the marks were</h3>
    ${rows.map(([topic,marks])=>`<div class="solved-topic-row">
      <span class="solved-topic-name">${esc(topic)}</span>
      <span class="solved-topic-bar"><i style="width:${Math.max(4,Math.round(marks/max*100))}%"></i></span>
      <span class="solved-topic-marks">${marks} mark${marks===1?"":"s"}</span>
    </div>`).join("")}
    <p class="solved-topic-note">${total} marks across ${rows.length} topics. Revise the longest bars first.</p>
  </section>`;
}
function renderSolved(data,d){
  const pane=$("#paneSolved");
  const cards=data.cards||[];
  const totalMarks=data.totalMarks||cards.reduce((a,c)=>a+(+c.marks||0),0);
  pane.innerHTML=`<div class="solved-scroll" id="solvedScroll">
    <div class="solved-in">
      <div class="solved-hero">
        <div class="solved-kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Solved · worked through, a question at a time</div>
        <h2>Paper ${esc(d.paper)}${esc(d.variant||"")} · ${esc(d.sess)} ${esc(d.year)}</h2>
        <p class="solved-sub">${esc(d.subject)} ${esc(d.code)} · ${esc(d.qual)}</p>
        <div class="solved-meta">
          <span>${totalMarks} marks</span>
          ${data.duration?`<span>${esc(data.duration)}</span>`:""}
          <span>${cards.length} question parts</span>
          <span>One point per mark</span>
        </div>
        ${data.strategy&&data.strategy.length?`<div class="solved-strategy">
          <h3>How to approach this paper</h3>
          <ul>${data.strategy.map(s=>`<li>${solvedText(s)}</li>`).join("")}</ul>
        </div>`:""}
      </div>
      <div class="solved-controls">
        <button class="solved-ctl" type="button" id="solvedShowAll" aria-pressed="false">Show every answer</button>
        <button class="solved-ctl" type="button" id="solvedHideQ" aria-pressed="${solvedState.hideQ}">${solvedState.hideQ?"Show questions":"Hide questions"}</button>
        <span class="solved-progress" id="solvedProgress"></span>
      </div>
      <div class="solved-cards${solvedState.hideQ?" hide-questions":""}" id="solvedCards">
        ${cards.map(solvedCardHTML).join("")}
      </div>
      ${solvedTopicHTML(cards)}
      <p class="solved-disclaimer">Solved answers are paperfly's own explanations, written from the official mark scheme for this paper and simplified so each mark is one clear point you can memorise and write. Wording is original — check the MS tab for the examiner's exact phrasing and every acceptable alternative.</p>
    </div>
  </div>`;
  const cardsEl=$("#solvedCards");
  const progress=$("#solvedProgress");
  const showAllBtn=$("#solvedShowAll");
  function syncProgress(){
    const n=solvedState.opened.size;
    progress.textContent=n+" / "+cards.length+" opened";
    const all=n===cards.length&&cards.length>0;
    showAllBtn.textContent=all?"Hide every answer":"Show every answer";
    showAllBtn.setAttribute("aria-pressed",all);
  }
  function setCard(i,open,save){
    const el=cardsEl.querySelector('[data-solved-card="'+i+'"]');
    if(!el)return;
    el.classList.toggle("opened",open);
    const btn=el.querySelector("[data-solved-toggle]");
    btn.setAttribute("aria-expanded",open);
    btn.querySelector("span").textContent=open?"Hide the working":"Show how to do it";
    if(open)solvedState.opened.add(i);else solvedState.opened.delete(i);
    if(save!==false){
      const store=solvedOpenedStore();
      store[solvedState.key]=[...solvedState.opened];
      if(typeof saveState==="function")saveState();
    }
    syncProgress();
  }
  cardsEl.addEventListener("click",e=>{
    const btn=e.target.closest("[data-solved-toggle]");
    if(!btn)return;
    const i=+btn.dataset.solvedToggle;
    setCard(i,!solvedState.opened.has(i));
  });
  showAllBtn.onclick=()=>{
    const openAll=solvedState.opened.size!==cards.length;
    cards.forEach((c,i)=>setCard(i,openAll,false));
    const store=solvedOpenedStore();
    store[solvedState.key]=[...solvedState.opened];
    if(typeof saveState==="function")saveState();
    syncProgress();
  };
  $("#solvedHideQ").onclick=e=>{
    solvedState.hideQ=!solvedState.hideQ;
    cardsEl.classList.toggle("hide-questions",solvedState.hideQ);
    e.currentTarget.textContent=solvedState.hideQ?"Show questions":"Hide questions";
    e.currentTarget.setAttribute("aria-pressed",solvedState.hideQ);
  };
  syncProgress();
}
function showSolved(){
  const d=(typeof currentDoc!=="undefined")?currentDoc:null;
  if(!solvedForDoc(d))return false;
  if(typeof clearSelection==="function")clearSelection();
  /* leave split view: Solved is a single reading column */
  if(typeof split!=="undefined"&&split){
    split=false;
    $("#splitToggle").setAttribute("aria-pressed","false");
    $("#splitToggle").classList.remove("on");
    $("#divider").classList.add("hidden");
    $("#panes").classList.remove("split");
    $("#panePaper").style.flex="";$("#paneMs").style.flex="";
  }
  $("#tabPaper").classList.remove("on");
  $("#tabMs").classList.remove("on");
  const tab=$("#tabSolved");
  tab.hidden=false;tab.classList.add("on");
  $("#panePaper").classList.add("hidden");
  $("#paneMs").classList.add("hidden");
  $("#paneSolved").classList.remove("hidden");
  document.body.classList.add("solved-on");
  if(typeof lastOpened!=="undefined"&&lastOpened.started&&!lastOpened.uploaded){
    lastOpened.doc.type="solved";
    if(typeof renderContinue==="function")renderContinue();
    if(typeof saveState==="function")saveState();
  }
  const key=solvedKey(d.code,d.year,d.sess,d.paper,d.variant);
  if(solvedState.key!==key){
    solvedState.key=key;
    solvedState.hideQ=false;
    const saved=solvedOpenedStore()[key];
    solvedState.opened=new Set(Array.isArray(saved)?saved:[]);
    const pane=$("#paneSolved");
    pane.innerHTML=`<div class="solved-scroll"><div class="solved-in">
      <div class="solved-loading" role="status"><span class="solved-spinner" aria-hidden="true"></span>Loading Solved…</div>
    </div></div>`;
    loadSolvedData(d.code).then(()=>{
      if(solvedState.key!==key||!document.body.classList.contains("solved-on"))return;
      const data=SOLVED_DATA[key];
      if(data)renderSolved(data,d);
      else pane.innerHTML=`<div class="solved-scroll"><div class="solved-in">
        <div class="solved-loading">Solved for this paper is not ready yet — use the QP and MS tabs.</div>
      </div></div>`;
    }).catch(()=>{
      if(solvedState.key!==key)return;
      pane.innerHTML=`<div class="solved-scroll"><div class="solved-in">
        <div class="solved-loading">Solved could not load. Check your connection and tap Solved again.</div>
      </div></div>`;
    });
  }
  if(typeof syncDeskMenu==="function")syncDeskMenu();
  return true;
}
function hideSolvedPane(){
  document.body.classList.remove("solved-on");
  const pane=$("#paneSolved");
  if(pane)pane.classList.add("hidden");
  const tab=$("#tabSolved");
  if(tab)tab.classList.remove("on");
}
function syncSolvedTab(){
  const tab=$("#tabSolved");
  if(!tab)return;
  const d=(typeof currentDoc!=="undefined")?currentDoc:null;
  tab.hidden=!solvedForDoc(d);
  if(tab.hidden)hideSolvedPane();
  else prefetchSolved(d.code);
}
function renderSolvedStrip(){
  const box=$("#solvedStrip");
  if(!box||typeof SHELVES==="undefined")return;
  const keys=Object.keys(SOLVED_INDEX);
  if(!keys.length){box.innerHTML="";return}
  const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  box.innerHTML=`<section class="solved-strip" aria-label="Solved papers">
    <div class="solved-strip-head"><h2 class="sec">Solved</h2>
      <p>Worked through, a question at a time — ${keys.length} papers so far, starting with May/June 2026.</p></div>
    <div class="solved-strip-grid">${keys.map(key=>{
      const[code,year,sess,paper,variant]=key.split("|");
      let subject=code,shelf=0,qual="Cambridge IGCSE",qualShort="IGCSE",board="Cambridge";
      SHELVES.forEach((sh,i)=>sh.subjects.forEach(sub=>{
        if(sub[1]===code){subject=sub[0];shelf=i;qual=sh.full;qualShort=sh.qual;board=sh.board}
      }));
      return `<button class="solved-strip-card" type="button" data-solved-open="${esc(key)}"
        data-solved-code="${esc(code)}" data-solved-subject="${esc(subject)}"
        data-solved-shelf="${shelf}" data-solved-qual="${esc(qual)}"
        data-solved-qualshort="${esc(qualShort)}" data-solved-board="${esc(board)}">
        <span class="solved-strip-tag">${check}Solved</span>
        <b>${esc(subject)} ${esc(code)}</b>
        <span>Paper ${esc(paper)}${esc(variant)} · ${esc(sess)} ${esc(year)}</span>
      </button>`;
    }).join("")}</div>
  </section>`;
  box.querySelectorAll("[data-solved-open]").forEach(btn=>{
    btn.addEventListener("pointerenter",()=>prefetchSolved(btn.dataset.solvedCode));
    btn.onclick=()=>{
      const[code,year,sess,paper,variant]=btn.dataset.solvedOpen.split("|");
      if(typeof openDocument==="function")openDocument({
        shelf:+btn.dataset.solvedShelf,board:btn.dataset.solvedBoard,
        qual:btn.dataset.solvedQual,qualShort:btn.dataset.solvedQualshort,
        subject:btn.dataset.solvedSubject,code,code91:"",
        year,sess,paper:+paper,variant,type:"solved"});
    };
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  renderSolvedStrip();
  const tab=$("#tabSolved");
  if(tab){
    tab.addEventListener("click",()=>showSolved());
    tab.addEventListener("pointerenter",()=>{
      const d=(typeof currentDoc!=="undefined")?currentDoc:null;
      if(d)prefetchSolved(d.code);
    });
  }
});
/* prefetch a subject's Solved data as soon as its Solved button is
   touched or hovered in the paper rows, so opening feels instant */
document.addEventListener("pointerdown",e=>{
  const b=e.target.closest&&e.target.closest(".doc-btn.solved");
  if(b&&b.dataset.solvedCode)prefetchSolved(b.dataset.solvedCode);
},{passive:true});
document.addEventListener("mouseover",e=>{
  const b=e.target.closest&&e.target.closest(".doc-btn.solved");
  if(b&&b.dataset.solvedCode)prefetchSolved(b.dataset.solvedCode);
},{passive:true});
