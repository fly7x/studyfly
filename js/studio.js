/* The desk reads real catalogue entries and the same local history as the reader. */
(() => {
  const paths = {
    home: '<path d="m3 9 8-6q1-1 2 0l8 6v10a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2z"/>',
    books: '<path d="M4 4v16M8 4v16m4-12v12m3-16 5 15"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1z"/>',
    history: '<path d="M3 4v5h5M3.6 9a9 9 0 1 1 .4 7M12 7v5l3 2"/>',
    folder: '<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18"/>',
    cube: '<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12L3 7m9 5 9-5"/>',
    settings: '<circle cx="12" cy="12" r="3.3"/><path d="m14 2 .7 2.2 2.3 1.3 2.3-.4 2 3.5-1.5 1.8V13l1.5 2-2 3.5-2.4-.3-2.2 1.3L14 22h-4l-.7-2.5-2.2-1.3-2.4.3-2-3.5 1.5-2v-2.6L2.7 8.6l2-3.5 2.3.4 2.3-1.3L10 2z"/>',
    help:'<circle cx="12" cy="12" r="9.3"/><path d="M9.3 9a2.8 2.8 0 1 1 4.3 2.6c-1.2.7-1.6 1.4-1.6 2.3m0 3h.01"/>',
    search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
    expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5"/>',
    play:'<path d="M6 4q0-2 2-1l13 8q1.5 1 0 2L8 21q-2 1-2-1z" fill="currentColor" stroke="none"/>',
    edit:'<path d="m4 15 12-12a1.5 1.5 0 0 1 2 0l3 3a1.5 1.5 0 0 1 0 2L9 20l-6 1zm10-10 5 5M3 21h18"/>',
    right:'<path d="m9 5 7 7-7 7"/>',
    more:'<path stroke-width="3.8" d="M5 12h.1M12 12h.1M19 12h.1"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    reset:'<path d="M3 4v6h6M3.4 10A9 9 0 1 1 5 18"/>',
    atom:'<ellipse cx="12" cy="12" rx="4.4" ry="11" transform="rotate(-45 12 12)"/><ellipse cx="12" cy="12" rx="4.4" ry="11" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',
    leaf:'<path d="M20 3C15 7 6 3 4 12a7 7 0 0 0 10 8c7-3 7-11 6-17ZM3 22l13-12M9 16v-4"/>',
    flask:'<path d="M8 3h8m-6 0v7L3.8 20c-.4.6.1 1.3.8 1.3h14.8c.7 0 1.2-.7.8-1.3L14 10V3M8 14c3-2 5 2 8 0"/>',
    sum:'<path d="M19 6V3H5l8 9-8 9h14v-3" stroke-width="2"/>',
    book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14"/>',
    code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
    file:'<path d="M6 2.5h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1zM14 3v5h5m-10 5h6m-6 4h5"/>'
  };
  const icon = key => `<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[key]}</svg>`;
  for (const el of $$("[data-icon]")) el.outerHTML=icon(el.dataset.icon);

  function subjectIcon(name) {
    if (/physics/i.test(name)) return "atom";
    if (/math|statistic/i.test(name)) return "sum";
    if (/biolog|environ/i.test(name)) return "leaf";
    if (/chemi|science/i.test(name) && !/computer/i.test(name)) return "flask";
    if (/computer|technology/i.test(name)) return "code";
    return "book";
  }
  function subjectFor(key) {
    const [i,j]=key.split("|").map(Number);
    const sh=SHELVES[i],sub=sh?.subjects[j];
    if (sub) return {i,j,sh,sub};
  }
  function folder({i,j,sub,sh}, index) {
    return `<button class="subject-file hue-${index%4}" data-shelf-subject="${i}|${j}"
        title="${esc(qualTitle(sh))} · ${esc(sub[0])} ${esc(sub[1])}">
      <span class="file-back"></span><span class="sheets"></span>
      <span class="file-front">${icon(subjectIcon(sub[0]))}
        <strong>${esc(sub[0])}</strong><small>${esc(displayCode(i,sub))}</small>
      </span>
    </button>`;
  }
  const latest = new Map();
  function latestDoc({i,j,sub,sh}) {
    const key=i+"|"+j;
    if(!latest.has(key)){
      const date=e=>e.year*12+({"Oct/Nov":10,November:11,October:10,"May/June":6,"Feb/March":3,January:1}[e.sess]||0);
      const entry=subjectEntries(sh,sub,null).filter(e=>e.real?.qp)
        .sort((a,b)=>date(b)-date(a)||Number(b.paper===4)-Number(a.paper===4))[0];
      if(entry)latest.set(key,{shelf:i,subjectIndex:j,board:sh.board,qual:sh.full,qualShort:sh.qual,
        subject:sub[0],code:sub[1],code91:"",year:String(entry.year),sess:entry.sess,
        paper:entry.paper,variant:entry.variant});
      else latest.set(key,null);
    }
    return latest.get(key);
  }
  function paperRow(d,index) {
    const key=p=>starPaperKey(p.shelf,p.code,p.year,p.sess,p.paper,p.variant);
    const on=starredPapers.some(p=>key(p)===key(d));
    const label=esc(d.subject+" "+d.paper+d.variant);
    const ms=realFor(d.code,d.year,d.sess,d.paper,d.variant)?.ms;
    return `<div class="quick-row hue-${index%4}">
      <button class="quick-main" data-quick="${index}" data-kind="qp">
        <span class="file-icon">${icon("file")}</span>
        <b>${esc(d.subject)} <small>${esc(d.code)}</small></b>
        <span class="pnum">Paper ${esc(d.paper+d.variant)}</span>
        <span class="paper-date">${esc(d.sess)} ${esc(d.year)}</span>
      </button>
      <button class="format" data-quick="${index}" data-kind="qp" aria-label="${label} question paper">QP</button>
      ${ms?`<button class="format" data-quick="${index}" data-kind="ms" aria-label="${label} mark scheme">MS</button>`:""}
      <button class="quick-star${on?" on":""}" data-quick="${index}" aria-pressed="${on}" aria-label="Star ${label}">${icon("star")}</button>
    </div>`;
  }
  let docs=[],folderState;
  window.refreshHome=()=>{
    const subjects=favSubjects.map(subjectFor).filter(Boolean);
    if(folderState!==favSubjects){
      folderState=favSubjects;
      $("#folders").innerHTML=subjects.map(folder).join("")||'<button class="pill frost" id="addFirst">Choose subjects</button>';
      if(!subjects.length)$("#addFirst").onclick=openFavPicker;
    }
    const history=openedHistory.length?openedHistory:lastOpened.started&&!lastOpened.uploaded?[lastOpened]:[];
    const choice=$("#listChoice");
    choice.hidden=!history.length;
    const recent=history.length>0 && choice.value==="recent";
    $("#latestTitle").textContent=recent?"Recent papers":"Latest papers";
    $("#allPapers").dataset.go=recent?"recent":"library";
    let rows;
    if(recent){
      rows=history.slice(0,4).map((h,i)=>`
        <button class="history-link hue-${i%4}" data-resume="${i}">
          <span class="file-icon">${icon("file")}</span><span>${esc(historyTitle(h))}</span>
          <small>${h.uploaded?"PDF":esc(h.doc.sess+" "+h.doc.year)}</small><span>${i===0&&lastOpened.finished?"Done":"Page "+(h.page||1)}</span>${icon("right")}
        </button>`).join("");
    }else{
      docs=subjects.slice(0,8).map(latestDoc).filter(Boolean);
      if(!docs.length)docs=defaultSubjects.map(subjectFor).map(latestDoc).filter(Boolean);
      rows=docs.slice(0,4).map(paperRow).join("");
    }
    $("#quickList").innerHTML=rows;
    $("#quickList").onclick=e=>{
      const resume=e.target.closest("[data-resume]");
      if(resume){
        const h=history[resume.dataset.resume];
        if(h.uploaded)openUploaded(h.file);
        else openDocument({...h.doc,page:h.page||1});
        return;
      }
      const b=e.target.closest("[data-quick]");
      if(!b)return;
      const d=docs[b.dataset.quick];
      if(b.dataset.kind)openDocument({...d,type:b.dataset.kind});
      else toggleStarPaper(d.year,d.sess,d.paper,d.variant,b,d.shelf,d.subjectIndex);
    };
  };
  $("#listChoice").onchange=window.refreshHome;
  window.refreshHome();

  const settings=$("#settingsSheet"),focus=$("#focusSheet"),more=$("#moreSheet");
  $("#moreMenu").onclick=()=>more.showModal();
  for(const sheet of $$("dialog")){
    sheet.addEventListener("click",e=>{
      if(e.target.closest("[data-dismiss],[data-go],[data-legal],[data-settings]"))sheet.close();
      if(e.target===sheet){
        const r=sheet.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close();
      }
    },true);
  }
  $$("[data-settings]").forEach(b=>b.onclick=()=>settings.showModal());
  const store=(key,value)=>{try{localStorage.setItem("paperfly."+key,value)}catch{}};
  function setScene(value){
    document.documentElement.dataset.scene=value;
    for(const b of $$("[data-wall]"))b.setAttribute("aria-pressed",b.dataset.wall===value);
  }
  setScene(document.documentElement.dataset.scene);
  for(const b of $$("[data-wall]"))b.onclick=()=>{setScene(b.dataset.wall);store("scene",b.dataset.wall)};
  const mode=$("#clockMode");
  mode.checked=true;
  try{mode.checked=localStorage.getItem("paperfly.clock")!=="12"}catch{}
  const day=new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric"});
  const pad=n=>String(n).padStart(2,"0");
  function setText(selector,value){
    const el=$(selector);
    if(el.textContent!==value)el.textContent=value;
  }
  function clock(){
    const now=new Date(),hours=now.getHours();
    setText("#localTime",(mode.checked?pad(hours):(hours%12||12))+":"+pad(now.getMinutes()));
    setText("#ampm",mode.checked?"":hours>=12?"PM":"AM");
    setText("#localDate",day.format(now));
  }
  mode.onchange=()=>{store("clock",mode.checked?"24":"12");clock()};
  let minutes=25,remaining=minutes*60,end=0,tick;
  // Schedule only the next visible change. The target time survives background tabs.
  function update(){
    clearTimeout(tick);
    clock();
    if(end){
      remaining=Math.max(0,Math.ceil((end-Date.now())/1000));
      if(!remaining){end=0;toast("Focus complete")}
    }
    const value=pad(Math.floor(remaining/60))+":"+pad(remaining%60);
    setText("#countdown",value);
    setText("#begin",end?"Pause":remaining===minutes*60?"Start":remaining?"Resume":"Start again");
    setText("#focusBtn span",end||remaining!==minutes*60?value:"Focus");
    tick=setTimeout(update,end?Math.max(50,(end-Date.now())%1000+10):60010-Date.now()%60000);
  }
  $("#focusBtn").onclick=()=>focus.showModal();
  $("#begin").onclick=()=>{
    if(!remaining)remaining=minutes*60;
    if(end){
      remaining=Math.max(0,Math.ceil((end-Date.now())/1000));
      end=0;
    }else end=Date.now()+remaining*1000;
    update();
  };
  $("#resetFocus").onclick=()=>{end=0;remaining=minutes*60;update()};
  for(const b of $$("[data-minutes]"))b.onclick=()=>{
    minutes=+b.dataset.minutes;
    for(const item of $$("[data-minutes]"))item.setAttribute("aria-pressed",item===b);
    $("#resetFocus").click();
  };
  document.addEventListener("visibilitychange",()=>document.hidden?clearTimeout(tick):update());
  update();
  const full=$("#fullScreen");
  full.hidden=!document.fullscreenEnabled;
  full.onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    }catch{toast("Full screen is unavailable")}
  };
  document.addEventListener("fullscreenchange",()=>full.setAttribute("aria-pressed",!!document.fullscreenElement));
})();
