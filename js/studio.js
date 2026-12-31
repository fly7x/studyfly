/* Shared icons, study shortcuts, global navigation and the focus timer. */
(() => {
  const paths = {
    menu:'<path d="M3 8h18M3 16h18"/>',
    arrow:'<path d="M6 18 18 6M6 6h12v12"/>',
    plus:'<path d="M12 4v16M4 12h16"/>',
    check:'<path d="M4 12l5 5L20 6"/>',
    auto:'<path d="m10 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 14v7m-3.5-3.5h7M19 2v4m-2-2h4"/>',
    fileText:'<path d="M7 2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM14 2v6h5M9 12h6m-6 4h4"/>',
    home: '<path d="m3 9 8-6q1-1 2 0l8 6v10a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2z"/>',
    books: '<path d="M4 4v16M8 4v16m4-12v12m3-16 5 15"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l6.9-1z"/>',
    history: '<path d="M3 4v5h5M3.6 9a9 9 0 1 1 .4 7M12 7v5l3 2"/>',
    folder: '<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18"/>',
    sliders:'<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
    wall:'<rect x="2.5" y="3.5" width="19" height="17" rx="5"/><circle cx="8" cy="9" r="1.5"/><path d="m3 17 4-4a1 1 0 0 1 1.5 0l3 3 5-6a1 1 0 0 1 1.5 0l3 4"/>',
    left:'<path d="m15 5-7 7 7 7"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    sort:'<path d="M7 4v16m-4-4 4 4 4-4m6 4V4m-4 4 4-4 4 4"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5m-13 6v3q0 2 2 2h12q2 0 2-2v-3"/>',
    chart:'<path d="M5 20V10m7 10V4m7 16v-7"/>',
    shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q1.5 0 3-2m6-8q1.5-2 3-2h3m-3-3 3 3-3 3"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="4"/><path d="M7.5 3v4m9-4v4M3 10h18m-13 5h.01M12 15h.01M16 15h.01"/>',
    settings: '<circle cx="12" cy="12" r="3.3"/><path d="m14 2 .7 2.2 2.3 1.3 2.3-.4 2 3.5-1.5 1.8V13l1.5 2-2 3.5-2.4-.3-2.2 1.3L14 22h-4l-.7-2.5-2.2-1.3-2.4.3-2-3.5 1.5-2v-2.6L2.7 8.6l2-3.5 2.3.4 2.3-1.3L10 2z"/>',
    help:'<circle cx="12" cy="12" r="9.3"/><path d="M9.3 9a2.8 2.8 0 1 1 4.3 2.6c-1.2.7-1.6 1.4-1.6 2.3m0 3h.01"/>',
    search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/>',
    expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    upload:'<path d="M12 15V3m-5 5 5-5 5 5M4 14v5a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-5"/>',
    timer:'<circle cx="12" cy="14" r="8"/><path d="M12 14l3-4m-5-8h4m-2 0v2m6 4 2-2"/>',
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
  const themeOf=name=>({atom:"saturn",leaf:"luna",flask:"quartz",sum:"spiral",code:"aurora",book:"summit"}[subjectIcon(name)]);
  window.paperflyUI={icon,subjectIcon,themeOf};
  function subjectFor(key) {
    const [i,j]=key.split("|").map(Number);
    const sh=SHELVES[i],sub=sh?.subjects[j];
    if (sub) return {i,j,sh,sub};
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
  let selected;
  try{selected=localStorage.getItem("paperfly.subject")}catch{}
  const tabs=$("#courses");
  // A long syllabus title can wrap even when the artwork normally fits.
  new ResizeObserver(([entry])=>{
    if(entry.target.offsetHeight)$("#scenery").style.setProperty("--art-height",entry.target.offsetHeight+"px");
  }).observe($(".cover"));
  function markOverflow(){
    tabs.classList.toggle("overflow-left",tabs.scrollLeft>2);
    tabs.classList.toggle("overflow-right",tabs.scrollWidth-tabs.clientWidth-tabs.scrollLeft>2);
  }
  tabs.addEventListener("scroll",markOverflow,{passive:true});
  new ResizeObserver(markOverflow).observe(tabs);
  function home(){
    if(currentView==="library"&&lib.page==="subject"){
      pageScroll.scrollTo({top:0,behavior:motion.behavior()});
      return;
    }
    const match=subjectFor(selected||"")||favSubjects.map(subjectFor).find(Boolean)||subjectFor(defaultSubjects[0]);
    const changed=lib.era!==null;
    lib.era=null;
    if(changed)papersHomeRendered=false;
    openSubject(match.i,match.j);
  }
  function refresh(){
    if(lib.page!=="subject"||currentView!=="library")return;
    const key=lib.shelf+"|"+lib.subject;
    const {sub,sh}=subjectFor(key);
    const keepFocus=tabs.contains(document.activeElement);
    selected=key;
    try{localStorage.setItem("paperfly.subject",key)}catch{}
    // A search result outside My subjects gets one temporary tab at the start.
    const order=favSubjects.includes(key)?favSubjects:[key,...favSubjects];
    const subjects=[...new Set(order)].map(subjectFor).filter(Boolean);
    const left=tabs.scrollLeft;
    const previous=tabs.querySelector("[aria-pressed=true]");
    const position=previous?.offsetLeft,width=previous?.offsetWidth;
    const moving=previous&&previous.dataset.shelfSubject!==key;
    tabs.innerHTML=subjects.map(({i,j,sh,sub})=>{
      const current=i+"|"+j;
      const duplicate=subjects.some(other=>other.sub!==sub&&other.sub[0]===sub[0]);
      const title=sub[0]+(duplicate?" "+displayCode(i,sub):"");
      return `<button class="course-link" data-shelf-subject="${current}" aria-pressed="${key===current}"
        title="${esc(qualTitle(sh))} · ${esc(sub[0])} ${esc(sub[1])}">${icon(subjectIcon(sub[0]))}<span>${esc(title)}</span></button>`;
    }).join("");
    tabs.scrollLeft=left;
    const b=tabs.querySelector("[aria-pressed=true]");
    markOverflow();
    const line=document.createElement("span");
    line.id="tabLine";
    b.appendChild(line);
    if(moving&&width&&b.offsetWidth){
      const dx=position-b.offsetLeft;
      motion.play(line,[{transform:`translateX(${dx}px) scaleX(${width/b.offsetWidth})`},{transform:"none"}],420);
    }
    if(keepFocus)b.focus({preventScroll:true});
    if(b.offsetLeft<tabs.scrollLeft+3||b.offsetLeft+b.offsetWidth>tabs.scrollLeft+tabs.clientWidth-3)
      tabs.scrollTo({left:b.offsetLeft-(tabs.clientWidth-b.offsetWidth)/2,behavior:motion.behavior()});
    const history=openedHistory.find(h=>!h.uploaded&&h.doc.code===sub[1]&&h.doc.shelf===lib.shelf);
    const resume=$("#resume");
    resume.hidden=!history;
    $("#random").classList.toggle("icon-random",!!history);
    $("#random").setAttribute("aria-label","Random paper");
    $("#random").title="Random paper";
    if(history){
      const {type,paper,variant}=history.doc;
      resume.querySelector("span").textContent=({gt:"Grade thresholds",er:"Examiner report",ms:"Mark scheme "+paper+variant,
        solved:"Solutions "+paper+variant})[type]||"Resume paper "+paper+variant;
      resume.onclick=()=>openDocument({...history.doc,page:history.page||1});
    }
    scenes.subject(themeOf(sub[0]));
    document.title=sub[0]+" · Paperfly";
  }
  function suggest(){
    const docs=favSubjects.map(subjectFor).filter(Boolean).slice(0,10).map(latestDoc).filter(Boolean);
    if(!docs.length)docs.push(...defaultSubjects.map(subjectFor).map(latestDoc).filter(Boolean));
    const list=$("#quickList");
    list.innerHTML=docs.map(paperRow).join("");
    list.onclick=e=>{
      const b=e.target.closest("[data-quick]");
      if(!b)return;
      const d=docs[b.dataset.quick];
      if(b.dataset.kind)openDocument({...d,type:b.dataset.kind});
      else toggleStarPaper(d.year,d.sess,d.paper,d.variant,b,d.shelf,d.subjectIndex);
    };
  }
  window.subjectDesk={home,refresh,suggest};
  // The marker follows actual text bounds when the font loads or links change.
  const nav=$(".main-nav"),mark=nav.querySelector(".nav-stroke");
  function moveMarker(){
    const b=nav.querySelector(".on");
    if(!b)return;
    mark.style.width=b.offsetWidth+"px";
    mark.style.transform="translateX("+b.offsetLeft+"px)";
  }
  const navSize=new ResizeObserver(moveMarker);
  nav.querySelectorAll("button").forEach(b=>navSize.observe(b));
  document.addEventListener("route-change",()=>{
    moveMarker();
    if(!document.body.classList.contains("browsing-papers")){
      const name=nav.querySelector(".on")?.textContent;
      document.title=name?name+" · Paperfly":"Paperfly";
    }
  });
  if(!/Mac|iPhone|iPad/.test(navigator.platform))$("#openSearch kbd").textContent="Ctrl K";
  const settings=$("#settingsSheet"),focus=$("#focusSheet"),more=$("#moreSheet");
  $("#moreMenu").onclick=()=>more.showModal();
  for(const sheet of $$("dialog")){
    sheet.addEventListener("cancel",e=>{e.preventDefault();motion.dismiss(sheet)});
    sheet.addEventListener("click",e=>{
      if(e.target.closest(".round[data-dismiss]"))motion.dismiss(sheet);
      else if(e.target.closest("[data-dismiss],[data-go],[data-legal],[data-settings]"))sheet.close();
      if(e.target===sheet){
        const r=sheet.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)motion.dismiss(sheet);
      }
    },true);
  }
  $$("[data-settings]").forEach(b=>b.onclick=()=>settings.showModal());
  const store=(key,value)=>{try{localStorage.setItem("paperfly."+key,value)}catch{}};
  scenes.connect(settings);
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
    $("#focusBtn").classList.toggle("ticking",!!end||remaining!==minutes*60);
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
  home();
  const full=$("#fullScreen");
  full.hidden=!document.fullscreenEnabled;
  full.onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    }catch{toast("Full screen is unavailable")}
  };
  document.addEventListener("fullscreenchange",()=>{
    full.setAttribute("aria-pressed",!!document.fullscreenElement);
    full.querySelector("span").textContent=document.fullscreenElement?"Exit full screen":"Full screen";
  });
})();
