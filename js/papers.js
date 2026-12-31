/* Paper controls stay mounted while results change. Only open sessions build rows. */
function syncSubjectStar(){
  const on=lib.favourites.has(lib.shelf+"|"+lib.subject);
  const b=$("[data-favourite]");
  b.classList.toggle("on",on);
  b.setAttribute("aria-pressed",String(on));
  b.setAttribute("aria-label",on?"Unstar subject":"Star subject");
}
function renderLibrary(){
  const key=lib.shelf+"|"+lib.subject;
  lib.subjectRenderedFor=key;
  const sh=shelf(),sub=sh.subjects[lib.subject];
  const {icon,subjectIcon}=paperflyUI;
  const symbol=subjectIcon(sub[0]);
  const hue={flask:2,leaf:1,atom:0,sum:3}[symbol]??lib.subject%4;
  const label=sub[0].replace(/ \(9-1\)$/,"");
  const qual=is91(sub)?"IGCSE (9-1)":qualShort(sh);
  $("#libHead").innerHTML=`<div class="course-mark hue-${hue}">${icon(symbol)}</div>
    <div><h1>${esc(label)}</h1><p>${esc(sh.board)} ${esc(qual)}<span>${esc(displayCode(lib.shelf,sub))}</span></p></div>`;
  $("#returnSubjects").dataset.qual=lib.shelf;
  syncSubjectStar();
  paperBrowser.open(sh,sub);
}
const paperBrowser=(()=>{
  const track=$("#paperSelector"),results=$("#libResults"),filter=$("#filterSheet");
  const sessions=$("#filterSession"),years=$("#filterYear"),variants=$("#variants");
  let all=[],groups=[],draft="all";
  const glyph=key=>paperflyUI.icon(key);
  const count=n=>n+" paper"+(n===1?"":"s");
  const months={"January":1,"Feb/March":3,"May/June":6,"October":10,"Oct/Nov":11,"November":11};
  const matches=(e,variant=lib.fVariant,sitting=lib.fSitting,year=lib.fYear)=>
    (lib.fPaper==="all"||e.paper===+lib.fPaper)&&
    (variant==="all"||e.variant===variant)&&
    (sitting==="all"||e.sess===sitting)&&
    (year==="all"||e.year===+year);
  function selectPaper(value){
    lib.fPaper=value;
    for(const [i,b] of [...track.querySelectorAll("button")].entries()){
      const on=b.dataset.filterPaper===value;
      b.setAttribute("aria-pressed",on);
      if(on)track.style.setProperty("--position",i);
    }
  }
  function open(sh,sub){
    all=subjectEntries(sh,sub);
    const papers=["all",...sub[2]];
    if(!papers.map(String).includes(lib.fPaper))lib.fPaper="all";
    track.style.setProperty("--options",papers.length);
    track.innerHTML='<span class="liquid-selection" aria-hidden="true"></span>'+papers.map(n=>
      `<button data-filter-paper="${n}" aria-label="${n==="all"?"All papers":"Paper "+n}">${n==="all"?"All":n}</button>`
    ).join("");
    selectPaper(lib.fPaper);
    track.parentElement.classList.toggle("many-options",papers.length>7);
    render(false);
  }
  function fileButton(e,type,abbreviation,label){
    const available=type==="solved"||!!e.real?.[type];
    return `<button class="doc-btn ${type}${available?"":" missing"}" data-open="${e.year}|${esc(e.sess)}|${e.paper}|${esc(e.variant)}|${type}"
      title="${available?label:"Unavailable. View options"}" aria-label="${label} ${e.paper}${esc(e.variant)}, ${esc(e.sess)} ${e.year}${available?"":", unavailable"}">
      <span>${abbreviation}</span></button>`;
  }
  function lines(group){
    const sub=shelf().subjects[lib.subject];
    return group.entries.map(e=>{
      const {year,sess,paper,variant}=e;
      const solved=hasSolved(sub[1],year,sess,paper,variant);
      const starred=isStarredPaper(year,sess,paper,variant);
      const label=String(paper)+variant;
      return `<div class="exam-row${solved?" has-solution":""}">
        <span class="paper-id">${glyph("file")}<span>Paper </span>${esc(label)}${e.real?"":'<small>Unavailable</small>'}</span>
        ${fileButton(e,"qp","QP","Question paper")}
        ${fileButton(e,"ms","MS","Mark scheme")}
        ${solved?fileButton(e,"solved","Solved","Worked answers"):""}
        <button class="save-paper${starred?" on":""}" data-star-paper="${year}|${esc(sess)}|${paper}|${esc(variant)}"
          aria-label="Star paper ${esc(label)}, ${esc(sess)} ${year}" aria-pressed="${starred}">${glyph("star")}</button>
      </div>`;
    }).join("");
  }
  function card(group,i){
    const {entries,name,extra}=group;
    const expanded=i===0||entries.length<=6;
    return `<section class="exam-set" data-sitting="${i}">
      <div class="set-head">
        <button class="set-toggle" aria-expanded="${expanded}" aria-controls="session-${i}">
          ${glyph("down")}<b>${esc(name)}</b><span>${count(entries.length)}</span>
        </button>
        ${extra?`<button class="session-options" data-session-options aria-label="Grade thresholds and examiner report for ${esc(name)}" aria-haspopup="dialog">${glyph("more")}</button>`:""}
      </div>
      <div class="exam-lines" id="session-${i}"${expanded?"":" hidden"}>${expanded?lines(group):""}</div>
    </section>`;
  }
  function render(animate=true){
    const entries=all.filter(e=>matches(e));
    const selected=[];
    if(lib.era)selected.push(ERAS.find(e=>e.id===lib.era).name);
    if(lib.fVariant!=="all")selected.push("Variant "+(lib.fVariant||"Main"));
    if(lib.fSitting!=="all")selected.push(lib.fSitting);
    if(lib.fYear!=="all")selected.push(lib.fYear);
    $("#paperCount").textContent=count(entries.length);
    const reset=$("#filterSelection");
    reset.hidden=!selected.length;
    reset.innerHTML=`<span>${esc(selected.join(" · "))}</span>${glyph("close")}`;
    reset.setAttribute("aria-label","Clear "+selected.join(", "));
    $("#paperFilters").classList.toggle("applied",!!selected.length);
    $("[data-filter-sort] span").textContent=lib.fSort==="newest"?"Newest":"Oldest";
    const byDate=new Map();
    for(const e of entries){
      const date=e.year*12+months[e.sess];
      if(!byDate.has(date))byDate.set(date,{date,name:e.sess+" "+e.year,entries:[]});
      const g=byDate.get(date);
      g.entries.push(e);
      if(!g.extra&&(e.real?.gt||e.real?.er))g.extra=e;
    }
    groups=[...byDate.values()].sort((a,b)=>lib.fSort==="newest"?b.date-a.date:a.date-b.date);
    for(const g of groups)g.entries.sort((a,b)=>a.paper-b.paper);
    results.innerHTML=groups.map(card).join("")||`<div class="exam-set no-papers">
      <h2>No papers found</h2><button class="pill frost" data-clear-filters>Clear filters</button></div>`;
    if(animate)motion.results();
  }
  function resetAll(clearPaper=false){
    lib.fVariant=lib.fSitting=lib.fYear="all";
    if(clearPaper)selectPaper("all");
    if(lib.era){
      lib.era=null;
      papersHomeRendered=false;
      all=subjectEntries(shelf(),shelf().subjects[lib.subject]);
    }
    render();
  }
  function updateCount(){
    const n=all.filter(e=>matches(e,draft,sessions.value,years.value)).length;
    const apply=$("#applyFilters");
    apply.textContent=n?"Show "+count(n):"No papers";
    apply.disabled=!n;
    for(const b of variants.children)b.setAttribute("aria-pressed",String(b.dataset.filterVariant===draft));
  }
  function showFilters(){
    const sh=shelf(),sub=sh.subjects[lib.subject];
    const list=variantOptions(sh,sub);
    draft=lib.fVariant;
    $("#variantGroup").hidden=list.length<2;
    variants.innerHTML=["all",...list].map(v=>`<button data-filter-variant="${esc(v)}">${v==="all"?"All":esc(v||"Main")}</button>`).join("");
    const menu=(select,values,value,none)=>{
      select.replaceChildren(new Option(none,"all"),...values.map(v=>new Option(v,v)));
      select.value=value;
    };
    menu(sessions,[...new Set(all.map(e=>e.sess))],lib.fSitting,"Any session");
    menu(years,[...new Set(all.map(e=>e.year))].sort((a,b)=>b-a),lib.fYear,"All years");
    updateCount();
    filter.showModal();
  }
  function activate(data){
    const sh=shelf(),sub=sh.subjects[lib.subject];
    const [year,sess,paper,variant,type]=data.split("|");
    openDocument({shelf:lib.shelf,board:sh.board,qual:sh.full,qualShort:sh.qual,
      subject:sub[0],code:sub[1],code91:"",year,sess,paper:+paper,variant,type});
  }
  function sessionOptions(group){
    const e=group.extra;
    $("#sessionTitle").textContent=group.name;
    for(const [id,type] of [["openThresholds","gt"],["openReport","er"]]){
      const b=document.getElementById(id);
      b.hidden=!e.real[type];
      b.onclick=()=>activate([e.year,e.sess,e.paper,e.variant,type].join("|"));
    }
    $("#sessionSheet").showModal();
  }
  results.onclick=ev=>{
    const b=ev.target.closest("button");
    if(!b)return;
    if(b.hasAttribute("data-clear-filters")){resetAll(true);return}
    if(b.dataset.open){activate(b.dataset.open);return}
    const group=groups[b.closest(".exam-set").dataset.sitting];
    if(b.hasAttribute("data-session-options")){sessionOptions(group);return}
    if(!b.classList.contains("set-toggle"))return;
    const list=document.getElementById(b.getAttribute("aria-controls"));
    if(!list.firstElementChild)list.innerHTML=lines(group);
    const open=b.getAttribute("aria-expanded")!=="true";
    b.setAttribute("aria-expanded",open);
    motion.expand(list,open);
  };
  track.onclick=e=>{
    const b=e.target.closest("[data-filter-paper]");
    if(!b||b.dataset.filterPaper===lib.fPaper)return;
    selectPaper(b.dataset.filterPaper);
    render();
  };
  $("#paperMore").onclick=()=>$("#paperSheet").showModal();
  $("#paperFilters").onclick=showFilters;
  $("#paperSearch").onclick=focusLookup;
  $("#filterSelection").onclick=()=>resetAll();
  variants.onclick=e=>{
    const b=e.target.closest("[data-filter-variant]");
    if(b){draft=b.dataset.filterVariant;updateCount()}
  };
  sessions.onchange=years.onchange=updateCount;
  $("#resetFilters").onclick=()=>{
    draft=sessions.value=years.value="all";
    updateCount();
  };
  $("#applyFilters").onclick=()=>{
    lib.fVariant=draft;
    lib.fYear=years.value;
    lib.fSitting=sessions.value;
    motion.dismiss(filter);
    render();
  };
  $("[data-filter-sort]").onclick=()=>{
    lib.fSort=lib.fSort==="newest"?"oldest":"newest";
    render();
  };
  return {open};
})();
