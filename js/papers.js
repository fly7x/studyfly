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
  const {icon}=paperflyUI;
  const label=sub[0].replace(/ \(9-1\)$/,"");
  const qual=is91(sub)?"IGCSE (9-1)":qualShort(sh);
  const entries=subjectEntries(sh,sub);
  const n=new Set(entries.map(e=>e.year+e.sess)).size;
  const available=entries.filter(e=>e.real).length;
  const total=available?available+" papers":entries.length+" listings";
  $("#libHead").innerHTML=`<div class="imprint">${esc(sh.board)} ${esc(qual)}<i></i>${esc(displayCode(lib.shelf,sub))}</div>
    <h1 id="courseName" class="${label.length>17?"long-name":label.length>8?"medium-name":""}">${esc(label)}</h1>
    <div class="totals">${icon("fileText")} ${total} <i></i>${icon("calendar")} ${n} sessions</div>`;
  $("#returnSubjects").dataset.qual=lib.shelf;
  syncSubjectStar();
  paperBrowser.open(sh,sub,entries);
}

// Keep both layouts on the same selection. Only the visible sitting needs rows.
const paperBrowser=(()=>{
  const results=$("#libResults"),filter=$("#filterSheet");
  const sessions=$("#filterSession"),years=$("#filterYear"),order=$("#filterOrder");
  const index=$("#sittings"),mobile=$("#sessionSelect"),extras=$("[data-session-options]");
  const paper=$("#component"),variant=$("#variant"),sort=$("[data-filter-sort]");
  const glyph=key=>paperflyUI.icon(key);
  const count=n=>n+" paper"+(n===1?"":"s");
  const months={January:1,"Feb/March":3,"May/June":6,October:10,"Oct/Nov":11,November:11};
  let all=[],groups=[],active,choices=[],numbers=[],draft;
  function matches(e,f=lib){
    return (f.fPaper==="all"||e.paper===+f.fPaper)&&
      (f.fVariant==="all"||e.variant===f.fVariant)&&
      (f.fSitting==="all"||e.sess===f.fSitting)&&
      (f.fYear==="all"||e.year===+f.fYear);
  }
  function menu(select,values,value,none,prefix=""){
    select.replaceChildren(new Option(none,"all"),...values.map(v=>new Option(prefix+(v||"Main"),v)));
    select.value=value;
  }
  function open(sh,sub,entries){
    all=entries;
    active=null;
    numbers=sub[2].map(String);
    choices=variantOptions(sh,sub).map(String);
    if(!numbers.includes(lib.fPaper))lib.fPaper="all";
    if(!choices.includes(lib.fVariant))lib.fVariant="all";
    menu(paper,numbers,lib.fPaper,"All papers","Paper ");
    menu(variant,choices,lib.fVariant,"All variants","Variant ");
    $("#variantSelect").hidden=$("#variantGroup").hidden=choices.length<2;
    render(false);
  }
  function fileButton(e,type,abbreviation,label){
    const available=type==="solved"||!!e.real?.[type];
    return `<button class="doc-btn ${type}${available?"":" missing"}" data-open="${e.year}|${esc(e.sess)}|${e.paper}|${esc(e.variant)}|${type}"
      title="${available?label:"Unavailable. View options"}" aria-label="${label} ${e.paper}${esc(e.variant)}, ${esc(e.sess)} ${e.year}${available?"":", unavailable"}">
      <span class="short">${abbreviation}</span><span class="long">${type==="solved"?abbreviation:label}</span>${glyph("arrow")}</button>`;
  }
  function describe(e,code){
    if(!e.real)return "Unavailable";
    if(/^(0610|0620|0625|0971|0972|0970)$/.test(code)&&e.year>=2016){
      return ["","Multiple choice · Core","Multiple choice · Extended","Theory · Core","Theory · Extended","Practical test","Alternative to practical"][e.paper]||"";
    }
    if(/^(0580|0980)$/.test(code)&&e.year>=2025)
      return (e.paper<3?"Non-calculator":"Calculator")+(e.paper%2?" · Core":" · Extended");
    return e.variant?"Variant "+esc(e.variant):"";
  }
  function lines(group){
    const code=shelf().subjects[lib.subject][1];
    return group.entries.map(e=>{
      const {year,sess,paper,variant}=e;
      const solved=hasSolved(code,year,sess,paper,variant);
      const starred=isStarredPaper(year,sess,paper,variant);
      const label=String(paper)+variant;
      return `<div class="exam-row${solved?" has-solution":""}">
        <div class="paper-id">${glyph("file")}<div>Paper ${esc(label)}<small>${describe(e,code)}</small></div></div>
        ${fileButton(e,"qp","QP","Question paper")}
        ${fileButton(e,"ms","MS","Mark scheme")}
        ${solved?fileButton(e,"solved","Solved","Worked answers"):""}
        <button class="save-paper${starred?" on":""}" data-star-paper="${year}|${esc(sess)}|${paper}|${esc(variant)}"
          aria-label="Star paper ${esc(label)}, ${esc(sess)} ${year}" aria-pressed="${starred}">${glyph("star")}</button>
      </div>`;
    }).join("");
  }
  function selectGroup(id,animate=true){
    active=groups.find(g=>g.id===id)||groups[0];
    mobile.disabled=!active;
    mobile.value=active?.id||"";
    for(const b of index.querySelectorAll("button"))b.setAttribute("aria-pressed",b.dataset.session===active.id);
    const name=active?.name||"Sessions";
    $("#currentSession").textContent=$("#sessionHeading").textContent=name;
    extras.hidden=!active?.extra;
    $(".session-pager").hidden=groups.length<2;
    if(groups.length>1){
      const pos=groups.indexOf(active);
      $("#sessionPosition").textContent=(pos+1)+" / "+groups.length;
      for(const [button,group] of [[$("#prevSession"),groups[pos-1]],[$("#nextSession"),groups[pos+1]]]){
        button.hidden=!group;
        button.onclick=group?()=>selectGroup(group.id):null;
        if(group)button.querySelector("span").textContent=group.name;
      }
    }
    results.innerHTML=active?lines(active):`<div class="no-papers">
      <h2>No papers found</h2><button class="pill frost" data-clear-filters>Clear filters</button></div>`;
    if(animate){
      const chosen=index.querySelector("[aria-pressed=true]");
      if(chosen&&(chosen.offsetTop<index.scrollTop||chosen.offsetTop+chosen.offsetHeight>index.scrollTop+index.clientHeight))
        index.scrollTo({top:chosen.offsetTop-50,behavior:motion.behavior()});
      motion.enter($("#sessionHeading"),0,0,7);
      motion.enter($("#currentSession"),0,0,7);
      motion.results();
      const top=$(".files").getBoundingClientRect().top-pageScroll.getBoundingClientRect().top;
      if(top<0)pageScroll.scrollBy({top:top-12,behavior:motion.behavior()});
    }
  }
  function render(animate=true){
    const selected=[];
    if(lib.era)selected.push(ERAS.find(e=>e.id===lib.era).name);
    if(lib.fPaper!=="all")selected.push("Paper "+lib.fPaper);
    if(lib.fVariant!=="all")selected.push("Variant "+(lib.fVariant||"Main"));
    if(lib.fSitting!=="all")selected.push(lib.fSitting);
    if(lib.fYear!=="all")selected.push(lib.fYear);
    const reset=$("#filterSelection");
    $("#paperSummary").hidden=!selected.length;
    reset.innerHTML=`<span>${esc(selected.join(" · "))}</span>${glyph("close")}`;
    reset.setAttribute("aria-label","Clear "+selected.join(", "));
    $("#paperFilters").classList.toggle("applied",!!selected.length);
    sort.title=lib.fSort==="newest"?"Newest first":"Oldest first";
    sort.setAttribute("aria-label",sort.title+". Reverse order");
    paper.value=lib.fPaper;
    variant.value=lib.fVariant;
    $("#componentLabel").textContent=paper.selectedOptions[0].label;
    $("#variantLabel").textContent=variant.selectedOptions[0].label;
    const byDate=new Map();
    for(const e of all){
      if(!matches(e))continue;
      const date=e.year*12+months[e.sess];
      const id=e.year+"-"+e.sess;
      if(!byDate.has(id))byDate.set(id,{id,date,name:e.sess+" "+e.year,year:e.year,label:e.sess,entries:[]});
      const g=byDate.get(id);
      g.entries.push(e);
      if(!g.extra&&(e.real?.gt||e.real?.er))g.extra=e;
    }
    groups=[...byDate.values()].sort((a,b)=>lib.fSort==="newest"?b.date-a.date:a.date-b.date);
    let last;
    index.innerHTML=groups.map(g=>{
      g.entries.sort((a,b)=>a.paper-b.paper);
      const heading=last===g.year?"":`<h3>${g.year}</h3>`;
      last=g.year;
      return heading+`<button data-session="${esc(g.id)}" aria-label="${esc(g.name)}, ${count(g.entries.length)}">
        ${esc(g.label)}<span>${g.entries.length}</span></button>`;
    }).join("");
    mobile.replaceChildren(...groups.map(g=>new Option(g.name,g.id)));
    selectGroup(active?.id,animate);
    if(!animate)index.scrollTop=0;
  }
  function resetAll(){
    lib.fPaper=lib.fVariant=lib.fSitting=lib.fYear="all";
    if(lib.era){
      lib.era=null;
      papersHomeRendered=false;
      renderLibrary();
      motion.results();
    }else render();
  }
  function updateCount(){
    draft.fSitting=sessions.value;
    draft.fYear=years.value;
    draft.fSort=order.value;
    const n=all.filter(e=>matches(e,draft)).length;
    const apply=$("#applyFilters");
    apply.textContent=n?"Show "+count(n):"No papers";
    apply.disabled=!n;
    for(const b of $("#variants").children)b.setAttribute("aria-pressed",b.dataset.filterVariant===draft.fVariant);
    for(const b of $("#paperSelector").children)b.setAttribute("aria-pressed",b.dataset.filterPaper===draft.fPaper);
  }
  function showFilters(){
    draft={fPaper:lib.fPaper,fVariant:lib.fVariant};
    const buttons=(values,key)=>["all",...values].map(v=>`<button data-filter-${key}="${esc(v)}">${v==="all"?"All":esc(v||"Main")}</button>`).join("");
    $("#variants").innerHTML=buttons(choices,"variant");
    $("#paperSelector").innerHTML=buttons(numbers,"paper");
    menu(sessions,[...new Set(all.map(e=>e.sess))],lib.fSitting,"Any session");
    menu(years,[...new Set(all.map(e=>e.year))].sort((a,b)=>b-a),lib.fYear,"All years");
    order.value=lib.fSort;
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
  index.onclick=e=>{
    const b=e.target.closest("[data-session]");
    if(b&&active.id!==b.dataset.session)selectGroup(b.dataset.session);
  };
  mobile.onchange=()=>selectGroup(mobile.value);
  extras.onclick=()=>sessionOptions(active);
  results.onclick=e=>{
    const b=e.target.closest("button");
    if(b?.hasAttribute("data-clear-filters"))resetAll();
    if(b?.dataset.open)activate(b.dataset.open);
  };
  paper.onchange=()=>{lib.fPaper=paper.value;render()};
  variant.onchange=()=>{lib.fVariant=variant.value;render()};
  $("#paperMore").onclick=()=>$("#paperSheet").showModal();
  $("#paperFilters").onclick=showFilters;
  $("#filterSelection").onclick=resetAll;
  $("#variants").onclick=e=>{
    if(e.target.hasAttribute("data-filter-variant")){draft.fVariant=e.target.dataset.filterVariant;updateCount()}
  };
  $("#paperSelector").onclick=e=>{
    if(e.target.hasAttribute("data-filter-paper")){draft.fPaper=e.target.dataset.filterPaper;updateCount()}
  };
  order.onchange=sessions.onchange=years.onchange=updateCount;
  $("#resetFilters").onclick=()=>{
    draft.fPaper=draft.fVariant=sessions.value=years.value="all";
    order.value="newest";
    updateCount();
  };
  $("#applyFilters").onclick=()=>{
    if(draft.fSort!==lib.fSort)active=null;
    Object.assign(lib,draft);
    motion.dismiss(filter);
    render();
  };
  sort.onclick=()=>{
    lib.fSort=lib.fSort==="newest"?"oldest":"newest";
    active=null;
    render();
  };
  return {open};
})();
