/* Local wallpapers. Only the current full-size scene loads on a cold start. */
const scenes=(()=>{
  const photos={
    saturn:["Saturn","#ffe9b5","#efc27b"],
    luna:["Luna","#dff5ca","#a8dcb2"],
    quartz:["Quartz","#ffdbbe","#f2a78e"],
    spiral:["Nautilus","#e8deff","#c2a6f6"],
    violet:["Violet hour","#ecd8ff","#ba9cff"],
    aurora:["Aurora","#9eeded","#8caaff"],
    alpine:["Alpine","#b8e0ff","#92c3eb"],
    coast:["Coast","#a6f9df","#61c4bf"],
    summit:["Starlight","#e1d3ff","#a5b4fa"],
    pines:["Lake","#b6e6ed","#7cc8c0"],
    twilight:["Sunrise","#ffe1be","#efb989"],
    mist:["Forest","#d2eec8","#91daba"],
    japan:["Kyoto","#ffddc7","#ffb695"],
    ink:["Ink","#ecf2ff","#aab2c1"]
  };
  const root=document.documentElement;
  const layers=[...document.querySelectorAll(".wall-photo")];
  const get=key=>{try{return localStorage.getItem("paperfly."+key)}catch{return null}};
  const save=(key,v)=>{try{localStorage.setItem("paperfly."+key,v)}catch{}};
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const less=matchMedia("(prefers-reduced-data: reduce)");
  const saveData=()=>navigator.connection?.saveData||less.matches;
  const keys=Object.keys(photos);
  const rotation=keys.filter(key=>key!=="ink");
  let active,theme;
  let interval=get("interval")||"15";
  let timer=0,version=0,front=0;
  const next=(names,key)=>names[(names.indexOf(key)+1)%names.length];
  const portrait=matchMedia("(max-aspect-ratio: 4/5)");
  const url=name=>{
    const version=name==="violet"&&portrait.matches?"violet-portrait":name;
    return new URL("assets/"+version+".webp",document.baseURI).href;
  };
  const source=key=>key==="ink"?"linear-gradient(140deg,#23252a,#07090d 88%)":`url("${url(key)}")`;

  function updateTheme(){
    root.dataset.scene=active;
    document.getElementById("subjectMode").setAttribute("aria-pressed",interval!=="visit"&&interval!=="fixed"&&theme===active);
    const [,light,accent]=photos[active];
    root.style.setProperty("--wall",source(active));
    root.style.setProperty("--accent-light",light);
    root.style.setProperty("--accent-end",accent);
    root.style.setProperty("--accent",accent);
    document.querySelectorAll("[data-wall]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.wall===active));
    save("scene",active);
  }
  function schedule(){
    clearTimeout(timer);
    if(document.hidden||saveData()||reduced.matches||!["5","15","60"].includes(interval))return;
    timer=setTimeout(rotate,Number(interval)*60000);
  }
  function rotate(){
    if(document.hidden||saveData()||reduced.matches)return;
    if(document.body.matches(".desk-mode,.fav-open") || document.querySelector("dialog[open],.legal-overlay:not([hidden]),.searching,.search-results.show,input:focus")){
      timer=setTimeout(rotate,30000);
      return;
    }
    change(next(rotation,active));
  }
  async function change(key){
    const id=++version;
    if(active===key){updateTheme();schedule();return}
    if(key!=="ink"){
      const photo=new Image();
      photo.src=url(key);
      try{await photo.decode()}catch{
        if(id===version)schedule();
        return;
      }
    }
    if(id!==version)return;
    const old=layers[front],slide=layers[1-front];
    slide.style.backgroundImage=source(key);
    slide.dataset.photo=key;
    old.classList.remove("in-view");
    slide.classList.add("in-view");
    front=1-front;
    active=key;
    updateTheme();
    // Once the transition finishes, release the old decoded photo.
    setTimeout(()=>{
      if(id!==version)return;
      if(layers[front]!==old)old.style.backgroundImage="none";
      document.dispatchEvent(new Event("wallpaper-ready"));
    },reduced.matches||saveData()?0:700);
    schedule();
  }
  function subject(key){
    if(active){
      if(theme===key)return;
      theme=key;
      if(interval!=="fixed"&&interval!=="visit")change(key);
      else updateTheme();
      return;
    }
    theme=key;
    const saved=get("scene");
    active=key;
    if(photos[saved]&&interval==="fixed")active=saved;
    else if(interval==="visit"&&saved&&!saveData()&&!reduced.matches)active=next(rotation,saved);
    layers[0].style.backgroundImage=source(active);
    layers[0].dataset.photo=active;
    layers[0].classList.add("in-view");
    updateTheme();
    schedule();
  }
  function connect(settings){
    const select=document.querySelector("#wallInterval");
    select.value=interval;
    select.onchange=()=>{
      interval=select.value;
      save("interval",interval);
      updateTheme();
      schedule();
    };
    document.getElementById("subjectMode").onclick=()=>{
      if(interval==="fixed"||interval==="visit"){
        select.value="15";
        select.onchange();
      }
      change(theme);
    };
    const list=settings.querySelector(".wallpapers");
    list.innerHTML=keys.map(key=>`<button data-wall="${key}" aria-pressed="${active===key}"
      style="--thumb:${key==="ink"?"linear-gradient(135deg,#282a32,#040509)":"url('"+url(key+"-thumb")+"')"}">
      ${photos[key][0]}</button>`).join("");
    list.onclick=e=>{
      const button=e.target.closest("[data-wall]");
      if(!button)return;
      // Picking a specific image pins it until the user enables rotation again.
      select.value="fixed";
      select.onchange();
      change(button.dataset.wall);
    };
    document.querySelectorAll("[data-next-wall]").forEach(button=>{
      button.onclick=()=>change(next(rotation,active));
    });
    for(const mq of [less,reduced,navigator.connection])mq?.addEventListener("change",schedule);
    portrait.addEventListener("change",async()=>{
      if(active!=="violet")return;
      const image=new Image();
      image.src=url(active);
      try{await image.decode()}catch{return}
      if(active!=="violet"||image.src!==url(active))return;
      layers[front].style.backgroundImage=source(active);
      root.style.setProperty("--wall",source(active));
      document.dispatchEvent(new Event("wallpaper-ready"));
    });
    document.addEventListener("visibilitychange",schedule);
    schedule();
  }
  return {connect,subject};
})();
