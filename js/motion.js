/* The destination is interactive immediately. Animate just the pieces that
   change, without snapshotting a whole page or sequencing navigation timers. */
const motion=(()=>{
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const data=matchMedia("(prefers-reduced-data: reduce)");
  const light=()=>reduce.matches||data.matches||navigator.connection?.saveData||
    document.documentElement.classList.contains("glass-lite")||!Element.prototype.animate;
  const spring=getComputedStyle(document.documentElement).getPropertyValue("--spring").trim();
  const active=new WeakMap();
  function play(el,frames,duration=370,delay=0,easing=spring){
    if(!el||light())return;
    active.get(el)?.cancel();
    const animation=el.animate(frames,{duration,delay,easing,fill:"backwards"});
    active.set(el,animation);
    return animation;
  }
  function enter(el,delay=0,x=0,y=16){
    play(el,[{opacity:.08,transform:`translate(${x}px,${y}px) scale(.99)`},
      {opacity:1,transform:"none"}],390,delay);
  }
  function pop(el){
    play(el,[{transform:"scale(.78) rotate(-9deg)"},{transform:"scale(1.16)",offset:.48},{transform:"none"}],330,0,"ease-out");
  }
  let level=0;
  function page(view,section,was){
    const next={subject:2,qual:1}[section]||0;
    const x=was==="library"&&view==="library"?Math.sign(next-level)*22:0;
    level=next;
    if(light())return;
    const get=s=>document.querySelector(s);
    if(view==="home"){
      enter(get(".time-area"),0,0,9);
      enter(get(".command"),36);
      enter(get(".folder-zone"),62);
      enter(get(".latest"),98);
    }else if(view==="workspace"){
      // The reader maintains its own transform and hit testing for annotation.
      play(get("#view-workspace"),[{opacity:.25},{opacity:1}],210);
    }else if(next===2){
      enter(get(".subject-head"),0,x,9);
      enter(get(".paper-tools"),28,x,11);
      enter(get("#paperSummary"),53,x);
      results(65);
    }else if(next===1){
      // A single subject list can span several screens.
      enter(get("#qualPage .qual-hero"),0,x);
      enter(get("#qualFilterForm"),25,x);
      enter(get("#qualPage .seg-control"),40,x);
      enter(get("#qualPage .qual-cat-chips"),60,x);
      enter(get("#qualList .subject-group h2"),80,x);
    }else{
      const target=get(section?"#papersHome":"#view-"+view);
      Array.from(target.children).slice(0,6).forEach((item,i)=>enter(item,Math.min(i*38,110),x));
    }
  }
  function results(delay=0){
    if(light())return;
    const list=document.getElementById("libResults");
    for(let i=0;i<Math.min(4,list.children.length);i++)enter(list.children[i],delay+i*33,0,13);
  }
  function expand(list,open){
    if(light()){active.get(list)?.cancel();list.style.overflow="";list.hidden=!open;return}
    const from=list.hidden?0:list.getBoundingClientRect().height;
    list.hidden=false;
    list.style.overflow="hidden";
    const animation=play(list,[{height:from+"px",opacity:open ? .3 : 1},
      {height:(open?list.scrollHeight:0)+"px",opacity:open?1:0}],open?340:210);
    animation.onfinish=()=>{
      list.hidden=!open;
      list.style.overflow="";
    };
  }
  function dismiss(sheet){
    if(light()){sheet.close();return}
    if(sheet.classList.contains("leaving"))return;
    sheet.classList.add("leaving");
    const out=play(sheet,[{opacity:1,transform:"none"},{opacity:0,transform:"translateY(15px) scale(.97)"}],155,0,"ease-in");
    out.onfinish=()=>{sheet.classList.remove("leaving");sheet.close()};
  }
  return {page,enter,results,expand,pop,dismiss};
})();
