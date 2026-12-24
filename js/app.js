"use strict";
var VIBES=[["minimal","Minimal"],["tailored","Tailored"],["streetwear","Streetwear"],["romantic","Romantic"],["bold","Bold color"],["vintage","Vintage"],["athleisure","Athleisure"],["boho","Boho"]];
var COLORS=[["neutrals","Neutrals","#cbb59a"],["black","Black","#1d1d1f"],["white","White","#ffffff"],["earth","Earth tones","#8a5a3b"],["pastels","Pastels","#f2c6d8"],["jewel","Jewel tones","#5b2a86"],["denim","Denim blue","#46618f"],["brights","Brights","#ff5a3c"]];
var OCCASIONS=[["everyday","Everyday"],["work","Work"],["evening","Evening"],["weekend","Weekend"],["date","Date night"],["travel","Travel"]];
var BUDGETS=[["under75","Under $75",0,75],["75-150","$75–150",75,150],["150-300","$150–300",150,300],["300plus","$300+",300,Infinity]];
var CATALOG=[
 {id:"blazer",name:"Tailored single-button blazer",slot:"layer",type:"blazer",price:198,vibes:["tailored","minimal"],colors:["black"],occasions:["work","evening"],c1:"#232326",c2:"#45454b",bg:"#ececf0"},
 {id:"poplin",name:"Oversized poplin shirt",slot:"top",type:"shirt",price:88,vibes:["minimal","tailored"],colors:["white"],occasions:["work","everyday"],c1:"#f7f7f5",c2:"#cfcfc9",bg:"#eef1f4"},
 {id:"tee",name:"Boxy graphic tee",slot:"top",type:"tee",price:48,vibes:["streetwear","bold"],colors:["brights"],occasions:["weekend","everyday"],c1:"#ff5a3c",c2:"#ffd23c",bg:"#fff0e8"},
 {id:"cami",name:"Silk camisole",slot:"top",type:"cami",price:72,vibes:["romantic","minimal"],colors:["pastels"],occasions:["date","evening"],c1:"#f2c6d8",c2:"#e39bb8",bg:"#fdf0f5"},
 {id:"knit",name:"Ribbed knit sweater",slot:"top",type:"knit",price:96,vibes:["minimal","boho"],colors:["earth","neutrals"],occasions:["everyday","travel"],c1:"#b08968",c2:"#8a5a3b",bg:"#f5ede3"},
 {id:"denimjacket",name:"Cropped denim jacket",slot:"layer",type:"jacket",price:118,vibes:["vintage","streetwear"],colors:["denim"],occasions:["weekend","everyday"],c1:"#46618f",c2:"#2f4566",bg:"#e8eef7"},
 {id:"coat",name:"Long wool-blend coat",slot:"layer",type:"coat",price:289,vibes:["minimal","tailored"],colors:["neutrals","earth"],occasions:["work","travel"],c1:"#cbb59a",c2:"#a98f6f",bg:"#f4efe6"},
 {id:"overshirt",name:"Utility overshirt",slot:"layer",type:"jacket",price:96,vibes:["athleisure","boho"],colors:["earth"],occasions:["weekend","travel"],c1:"#7a7d52",c2:"#5c5f3d",bg:"#eff0e4"},
 {id:"trousers",name:"Wide-leg trousers",slot:"bottom",type:"pants",price:128,vibes:["minimal","tailored"],colors:["neutrals"],occasions:["work","evening"],c1:"#d8cfc0",c2:"#b8ab93",bg:"#f5f1e8"},
 {id:"jeans",name:"Straight-leg jeans",slot:"bottom",type:"jeans",price:98,vibes:["vintage","minimal"],colors:["denim"],occasions:["everyday","weekend"],c1:"#4a6a99",c2:"#334e73",bg:"#e9eff7"},
 {id:"skirt",name:"Satin midi skirt",slot:"bottom",type:"skirt",price:86,vibes:["romantic"],colors:["jewel"],occasions:["date","evening"],c1:"#5b2a86",c2:"#7c4db0",bg:"#f1eafd"},
 {id:"cargo",name:"Cargo trousers",slot:"bottom",type:"pants",price:92,vibes:["streetwear","athleisure"],colors:["earth"],occasions:["weekend","travel"],c1:"#8a7a5c",c2:"#6b5d45",bg:"#f2eee3"},
 {id:"tennisskirt",name:"Pleated tennis skirt",slot:"bottom",type:"skirt",price:64,vibes:["athleisure","bold"],colors:["pastels","white"],occasions:["weekend"],c1:"#f7f7f5",c2:"#f2c6d8",bg:"#fdf3f7"},
 {id:"slip",name:"Slip midi dress",slot:"top",type:"slip",price:148,dress:true,vibes:["romantic","minimal"],colors:["jewel","black"],occasions:["evening","date"],c1:"#7a1f3d",c2:"#a63a5c",bg:"#fbeaf0"},
 {id:"knitdress",name:"Knit column dress",slot:"top",type:"dress",price:132,dress:true,vibes:["minimal","boho"],colors:["earth","neutrals"],occasions:["everyday","date"],c1:"#a9714b",c2:"#8a5a3b",bg:"#f6ece2"},
 {id:"sneakers",name:"Minimal leather sneakers",slot:"shoes",type:"sneaker",price:110,vibes:["minimal","streetwear"],colors:["white"],occasions:["everyday","travel","work"],c1:"#f7f7f5",c2:"#d81b60",bg:"#f2f2f4"},
 {id:"runners",name:"Chunky runners",slot:"shoes",type:"runner",price:135,vibes:["streetwear","athleisure"],colors:["brights","black"],occasions:["weekend","everyday"],c1:"#2b2b30",c2:"#ff5a3c",bg:"#eeeef2"},
 {id:"loafers",name:"Leather loafers",slot:"shoes",type:"loafer",price:165,vibes:["tailored","minimal"],colors:["black"],occasions:["work","evening"],c1:"#3a2a22",c2:"#241a15",bg:"#f1e9e2"},
 {id:"heels",name:"Strappy heels",slot:"shoes",type:"heel",price:118,vibes:["romantic","bold"],colors:["jewel"],occasions:["evening","date"],c1:"#b3124f",c2:"#d81b60",bg:"#fde8f0"},
 {id:"boots",name:"Chelsea boots",slot:"shoes",type:"boot",price:185,vibes:["vintage","tailored"],colors:["earth","black"],occasions:["everyday","evening"],c1:"#5c4033",c2:"#3e2a20",bg:"#f2eae3"},
 {id:"tote",name:"Structured tote",slot:"accessory",type:"tote",price:175,vibes:["minimal","tailored"],colors:["neutrals"],occasions:["work","travel"],c1:"#cbb59a",c2:"#8a5a3b",bg:"#f5efe4"},
 {id:"crossbody",name:"Crossbody bag",slot:"accessory",type:"crossbody",price:84,vibes:["streetwear","athleisure"],colors:["black"],occasions:["everyday","travel"],c1:"#232326",c2:"#d81b60",bg:"#ececf0"},
 {id:"scarf",name:"Silk neck scarf",slot:"accessory",type:"scarf",price:42,vibes:["vintage","bold"],colors:["brights"],occasions:["weekend","date"],c1:"#ff8a3c",c2:"#d81b60",bg:"#fff1e6"},
 {id:"hoops",name:"Gold hoop set",slot:"accessory",type:"hoops",price:38,vibes:["romantic","minimal"],colors:["neutrals"],occasions:["evening","date","everyday"],c1:"#d4a017",c2:"#b3124f",bg:"#fdf6e0"}
];
var SLOT_LABEL={top:"Top / Dress",bottom:"Bottom",shoes:"Shoes",layer:"Layer",accessory:"Accessory"};
function label(list,key){for(var i=0;i<list.length;i++)if(list[i][0]===key)return list[i][1];return key;}
function budgetOf(key){for(var i=0;i<BUDGETS.length;i++)if(BUDGETS[i][0]===key)return BUDGETS[i];return BUDGETS[1];}
function byId(id){for(var i=0;i<CATALOG.length;i++)if(CATALOG[i].id===id)return CATALOG[i];return null;}
function money(n){return "$"+n.toLocaleString("en-US");}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}

function garment(item){
  var a=item.c1,b=item.c2,s='stroke="rgba(0,0,0,.12)" stroke-width="1.5"';
  var shapes={
    shirt:'<path d="M38 18 L22 26 L14 46 L28 50 L28 84 L72 84 L72 50 L86 46 L78 26 L62 18 L50 32 Z" fill="'+a+'" '+s+'/><path d="M50 32 L50 84" stroke="'+b+'" stroke-width="2.5"/><circle cx="50" cy="44" r="2" fill="'+b+'"/><circle cx="50" cy="56" r="2" fill="'+b+'"/><circle cx="50" cy="68" r="2" fill="'+b+'"/>',
    tee:'<path d="M38 20 L20 30 L13 50 L29 54 L29 82 L71 82 L71 54 L87 50 L80 30 L62 20 Q50 30 38 20 Z" fill="'+a+'" '+s+'/><circle cx="50" cy="56" r="11" fill="'+b+'"/><path d="M42 56 L58 56" stroke="'+a+'" stroke-width="3"/>',
    cami:'<path d="M36 14 L40 34 M64 14 L60 34" stroke="'+b+'" stroke-width="3"/><path d="M38 32 Q50 42 62 32 L66 82 L34 82 Z" fill="'+a+'" '+s+'/><path d="M36 66 L64 66" stroke="'+b+'" stroke-width="2.5"/>',
    knit:'<path d="M38 20 L24 26 L17 66 L30 68 L30 84 L70 84 L70 68 L83 66 L76 26 L62 20 Q50 28 38 20 Z" fill="'+a+'" '+s+'/><path d="M30 74 L70 74 M30 64 L70 64" stroke="'+b+'" stroke-width="2.5" opacity=".65"/>',
    blazer:'<path d="M36 16 L22 24 L16 64 L29 66 L29 86 L71 86 L71 66 L84 64 L78 24 L64 16 L50 44 Z" fill="'+a+'" '+s+'/><path d="M36 16 L50 44 L42 86 L29 86 L29 66 L16 64 L22 24 Z" fill="'+b+'" opacity=".55"/><path d="M64 16 L50 44 L58 86 L71 86 L71 66 L84 64 L78 24 Z" fill="'+b+'" opacity=".35"/><circle cx="50" cy="58" r="2.4" fill="#f5f5f7"/>',
    jacket:'<path d="M36 16 L22 24 L16 62 L29 64 L29 84 L71 84 L71 64 L84 62 L78 24 L64 16 L50 30 Z" fill="'+a+'" '+s+'/><path d="M50 30 L50 84" stroke="'+b+'" stroke-width="3"/><rect x="34" y="52" width="11" height="10" fill="none" stroke="'+b+'" stroke-width="2"/><rect x="55" y="52" width="11" height="10" fill="none" stroke="'+b+'" stroke-width="2"/>',
    coat:'<path d="M36 14 L22 22 L16 70 L28 72 L28 90 L72 90 L72 72 L84 70 L78 22 L64 14 L50 40 Z" fill="'+a+'" '+s+'/><path d="M28 58 L72 58" stroke="'+b+'" stroke-width="4"/><rect x="46" y="54" width="8" height="8" fill="none" stroke="'+b+'" stroke-width="2.5"/>',
    pants:'<path d="M32 16 L68 16 L74 86 L58 86 L50 42 L42 86 L26 86 Z" fill="'+a+'" '+s+'/><path d="M32 26 L68 26" stroke="'+b+'" stroke-width="3"/><path d="M50 26 L50 42" stroke="'+b+'" stroke-width="2"/>',
    jeans:'<path d="M32 16 L68 16 L72 86 L57 86 L50 42 L43 86 L28 86 Z" fill="'+a+'" '+s+'/><path d="M32 26 L68 26 M36 26 Q38 38 46 38 M64 26 Q62 38 54 38" fill="none" stroke="'+b+'" stroke-width="2.2"/>',
    skirt:'<path d="M34 18 L66 18 L78 82 Q50 90 22 82 Z" fill="'+a+'" '+s+'/><path d="M34 28 L66 28" stroke="'+b+'" stroke-width="3"/><path d="M42 28 L38 84 M50 28 L50 86 M58 28 L62 84" stroke="'+b+'" stroke-width="1.8" opacity=".6"/>',
    slip:'<path d="M38 12 L42 30 M62 12 L58 30" stroke="'+b+'" stroke-width="3"/><path d="M40 28 Q50 36 60 28 L64 56 L70 88 Q50 94 30 88 L36 56 Z" fill="'+a+'" '+s+'/><path d="M37 56 L63 56" stroke="'+b+'" stroke-width="2.5" opacity=".7"/>',
    dress:'<path d="M38 16 Q50 24 62 16 L60 46 L66 88 L34 88 L40 46 Z" fill="'+a+'" '+s+'/><path d="M40 46 L60 46" stroke="'+b+'" stroke-width="3.5"/>',
    sneaker:'<path d="M14 66 Q14 54 28 50 L46 38 Q54 32 62 40 L86 56 Q90 59 90 66 L90 70 L14 70 Z" fill="'+a+'" '+s+'/><path d="M12 70 L92 70 L92 78 L12 78 Z" fill="'+b+'"/><path d="M44 44 L56 50 M50 39 L62 46" stroke="'+b+'" stroke-width="2.5"/>',
    runner:'<path d="M12 62 Q14 48 30 46 L48 34 Q58 28 66 38 L88 52 Q92 55 92 62 L92 66 L12 66 Z" fill="'+a+'" '+s+'/><path d="M10 66 L94 66 L94 76 Q52 82 10 76 Z" fill="'+b+'"/><path d="M30 52 L74 52" stroke="'+b+'" stroke-width="3"/>',
    loafer:'<path d="M14 68 Q16 54 34 52 L52 44 Q60 40 68 46 L88 60 Q92 63 92 68 L92 72 L14 72 Z" fill="'+a+'" '+s+'/><path d="M12 72 L94 72 L94 79 L12 79 Z" fill="'+b+'"/><rect x="46" y="48" width="18" height="6" rx="3" fill="'+b+'"/>',
    heel:'<path d="M16 40 Q30 62 58 64 L90 64 L90 70 L30 70 Q20 56 16 40 Z" fill="'+a+'" '+s+'/><path d="M24 68 L30 68 L32 88 L26 88 Z" fill="'+b+'"/><path d="M18 40 Q34 34 44 48 M44 48 Q58 40 66 58" fill="none" stroke="'+b+'" stroke-width="3"/>',
    boot:'<path d="M34 14 L62 14 L62 52 L88 64 Q92 66 92 72 L92 76 L34 76 Z" fill="'+a+'" '+s+'/><path d="M32 76 L94 76 L94 83 L32 83 Z" fill="'+b+'"/><rect x="62" y="20" width="7" height="16" rx="3" fill="'+b+'"/>',
    tote:'<path d="M38 36 Q38 16 50 16 Q62 16 62 36" fill="none" stroke="'+b+'" stroke-width="4"/><path d="M26 36 L74 36 L79 86 L21 86 Z" fill="'+a+'" '+s+'/><path d="M26 50 L74 50" stroke="'+b+'" stroke-width="2.5" opacity=".6"/>',
    crossbody:'<path d="M30 12 L74 58" stroke="'+b+'" stroke-width="5"/><rect x="24" y="46" width="54" height="38" rx="10" fill="'+a+'" '+s+'/><path d="M24 60 L78 60" stroke="'+b+'" stroke-width="2.5"/><circle cx="51" cy="68" r="3.5" fill="'+b+'"/>',
    scarf:'<path d="M22 30 Q38 16 50 30 Q62 44 78 30 L78 46 Q62 60 50 46 Q38 32 22 46 Z" fill="'+a+'" '+s+'/><path d="M34 42 L28 78 L44 78 L46 48 Z" fill="'+b+'" '+s+'/><path d="M28 70 L44 70" stroke="'+a+'" stroke-width="3"/>',
    hoops:'<circle cx="36" cy="52" r="22" fill="none" stroke="'+a+'" stroke-width="6"/><circle cx="66" cy="52" r="22" fill="none" stroke="'+a+'" stroke-width="6"/><circle cx="36" cy="28" r="4" fill="'+b+'"/><circle cx="66" cy="28" r="4" fill="'+b+'"/>'
  };
  return '<svg viewBox="0 0 100 100" role="img" aria-label="'+esc(item.name)+' illustration">'+(shapes[item.type]||shapes.tee)+'</svg>';
}

/* ---------- state ---------- */
var state;
function defaultState(){
  return {
    profile:{vibes:["minimal","tailored"],colors:["neutrals","black"],budget:"75-150",occasions:["everyday","work"],done:false},
    learned:{vibe:{},color:{}},
    liked:{}, saved:{trousers:true,sneakers:true}, skipped:{},
    occFilter:"all", whyOn:true,
    builder:{top:null,bottom:null,shoes:null,layer:null,accessory:null},
    activeSlot:null, looks:[], notify:false, checkedIn:false
  };
}
state=defaultState();
var quizStep=0, quizOpen=true, draft=null;
function cloneProfile(p){return {vibes:p.vibes.slice(),colors:p.colors.slice(),budget:p.budget,occasions:p.occasions.slice(),done:p.done};}

/* ---------- scoring ---------- */
function scoreItem(item){
  var p=state.profile, reasons=[], pts=8;
  var vHit=item.vibes.filter(function(v){return p.vibes.indexOf(v)>-1;});
  if(vHit.length){pts+=vHit.length>=2?30:22;reasons.push("Matches your "+vHit.map(function(v){return label(VIBES,v);}).join(" + ")+" vibe");}
  var cHit=item.colors.filter(function(c){return p.colors.indexOf(c)>-1;});
  if(cHit.length){pts+=cHit.length>=2?20:14;reasons.push("In your "+cHit.map(function(c){return label(COLORS,c);}).join(" + ")+" palette");}
  var oHit=item.occasions.filter(function(o){return p.occasions.indexOf(o)>-1;});
  if(oHit.length){pts+=15;reasons.push("Made for "+oHit.map(function(o){return label(OCCASIONS,o);}).join(" & "));}
  else pts+=4;
  var b=budgetOf(p.budget);
  if(item.price<=b[3]&&item.price>=b[2]*0.55){pts+=15;reasons.push("Fits your "+b[1]+" budget");}
  else if(item.price<b[2]*0.55){pts+=11;reasons.push("Under your "+b[1]+" budget");}
  else{pts+=Math.max(0,15-Math.round((item.price-b[3])/b[3]*22));}
  var learned=0;
  item.vibes.forEach(function(v){learned+=state.learned.vibe[v]||0;});
  item.colors.forEach(function(c){learned+=state.learned.color[c]||0;});
  learned=Math.max(-12,Math.min(18,learned));
  pts+=learned;
  if(learned>=5)reasons.unshift("Boosted by pieces you liked and saved");
  if(learned<=-4)reasons.push("Demoted by your skips — still shown so you can correct it");
  if(!reasons.length)reasons.push("Exploration pick — outside your current profile");
  return {score:Math.max(12,Math.min(98,Math.round(pts))),reasons:reasons.slice(0,3)};
}
function ranked(){
  return CATALOG.filter(function(i){return !state.skipped[i.id];})
    .map(function(i){var s=scoreItem(i);return {item:i,score:s.score,reasons:s.reasons};})
    .sort(function(x,y){return y.score-x.score||x.item.price-y.item.price;});
}

/* ---------- toast + log ---------- */
var toastTimer=null;
function toast(msg){
  var t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show");},3200);
}
function log(msg,undoId){
  var ul=document.getElementById("loopLog");
  var empty=ul.querySelector(".empty");if(empty)empty.remove();
  var li=document.createElement("li");
  li.innerHTML='<span class="dot" aria-hidden="true"></span><span>'+esc(msg)+'</span>';
  if(undoId){
    var btn=document.createElement("button");btn.type="button";btn.textContent="Undo";
    btn.addEventListener("click",function(){
      delete state.skipped[undoId];li.remove();renderAll();toast("Brought back into your feed.");
    });
    li.appendChild(btn);
  }
  ul.insertBefore(li,ul.firstChild);
  while(ul.children.length>6)ul.removeChild(ul.lastChild);
}
function learn(item,vAmt,cAmt){
  item.vibes.forEach(function(v){state.learned.vibe[v]=(state.learned.vibe[v]||0)+vAmt;});
  item.colors.forEach(function(c){state.learned.color[c]=(state.learned.color[c]||0)+cAmt;});
}
function learnSummary(item,sign){
  var parts=item.vibes.map(function(v){return sign+label(VIBES,v);})
    .concat(item.colors.map(function(c){return sign+label(COLORS,c);}));
  return parts.join(", ");
}

/* ---------- quiz + profile ---------- */
var QUIZ=[
 {key:"vibes",q:"Pick your vibes",hint:"Up to three. This is the strongest ranking signal.",options:VIBES,max:3},
 {key:"colors",q:"Your palette",hint:"Colors you actually reach for, not colors you admire on others.",options:COLORS,swatch:true},
 {key:"budget",q:"Budget per piece",hint:"Ranking favors pieces inside your band — and says so on the card.",options:BUDGETS,single:true},
 {key:"occasions",q:"Where will you wear it?",hint:"Occasions tune the feed and the weekly drop.",options:OCCASIONS}
];
function renderQuiz(){
  var box=document.getElementById("quizBox"),prof=document.getElementById("profileBox");
  if(!quizOpen){box.hidden=true;prof.hidden=false;renderProfile();return;}
  box.hidden=false;prof.hidden=true;
  if(!draft)draft=cloneProfile(state.profile);
  var step=QUIZ[quizStep];
  var selected=step.single?[draft.budget]:draft[step.key];
  var chips=step.options.map(function(opt){
    var on=selected.indexOf(opt[0])>-1;
    var sw=step.swatch?'<span class="sw" style="background:'+opt[2]+'"></span>':"";
    return '<button type="button" class="chip" data-quiz-opt="'+opt[0]+'" aria-pressed="'+on+'">'+sw+esc(opt[1])+'</button>';
  }).join("");
  var canNext=selected.length>0;
  box.innerHTML=
    '<h3>Style quiz</h3><p class="sub">Four questions. Your answers rank the feed instantly — no account, nothing leaves this page.</p>'+
    '<div class="progress" aria-hidden="true"><i style="width:'+((quizStep+1)/QUIZ.length*100)+'%"></i></div>'+
    '<p class="quiz-q">'+esc(step.q)+'</p><p class="quiz-hint">'+esc(step.hint)+'</p>'+
    '<div class="chips">'+chips+'</div>'+
    '<div class="quiz-nav">'+
      (quizStep>0?'<button type="button" class="btn btn-ghost btn-small" id="quizBack">Back</button>':"")+
      '<span class="step-label">Step '+(quizStep+1)+' of '+QUIZ.length+'</span><span class="spacer"></span>'+
      '<button type="button" class="btn btn-primary btn-small" id="quizNext" '+(canNext?"":"disabled")+'>'+
      (quizStep===QUIZ.length-1?"See my feed":"Next")+'</button></div>'+
    (state.profile.done?'<p style="margin:14px 0 0"><button type="button" class="btn btn-ghost btn-small" id="quizCancel">Cancel editing</button></p>':"");
  box.querySelectorAll("[data-quiz-opt]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var val=btn.getAttribute("data-quiz-opt");
      if(step.single){draft.budget=val;}
      else{
        var arr=draft[step.key],idx=arr.indexOf(val);
        if(idx>-1)arr.splice(idx,1);
        else if(step.max&&arr.length>=step.max){toast("Three vibes max — remove one to swap.");return;}
        else arr.push(val);
      }
      renderQuiz();
    });
  });
  var back=document.getElementById("quizBack");
  if(back)back.addEventListener("click",function(){quizStep--;renderQuiz();});
  var cancel=document.getElementById("quizCancel");
  if(cancel)cancel.addEventListener("click",function(){quizOpen=false;draft=null;renderQuiz();});
  document.getElementById("quizNext").addEventListener("click",function(){
    if(quizStep<QUIZ.length-1){quizStep++;renderQuiz();return;}
    state.profile=cloneProfile(draft);state.profile.done=true;
    draft=null;quizOpen=false;quizStep=0;
    log("Profile set from quiz: "+state.profile.vibes.map(function(v){return label(VIBES,v);}).join(" + ")+", "+budgetOf(state.profile.budget)[1]+" budget. Feed re-ranked.");
    renderAll();
    toast("Profile saved — your feed just re-ranked.");
    document.getElementById("feed").scrollIntoView({behavior:"smooth",block:"start"});
  });
}
function vibeStrength(v){
  var base=state.profile.vibes.indexOf(v)>-1?55:15;
  return Math.max(4,Math.min(98,base+(state.learned.vibe[v]||0)*7));
}
function renderProfile(){
  var p=state.profile,box=document.getElementById("profileBox");
  var top=p.vibes.slice(0,2).map(function(v){return label(VIBES,v);}).join(" × ");
  var dna=VIBES.map(function(v){return {key:v[0],name:v[1],val:vibeStrength(v[0])};})
    .sort(function(a,b){return b.val-a.val;}).slice(0,5)
    .map(function(r){
      return '<div class="dna-row"><span>'+esc(r.name)+'</span><span class="bar"><i style="width:'+r.val+'%"></i></span><span class="val">'+r.val+'</span></div>';
    }).join("");
  var chips=p.colors.map(function(c){return '<span class="tag">'+esc(label(COLORS,c))+'</span>';}).join(" ")+
    ' <span class="tag rose">'+esc(budgetOf(p.budget)[1])+' / piece</span> '+
    p.occasions.map(function(o){return '<span class="tag violet">'+esc(label(OCCASIONS,o))+'</span>';}).join(" ");
  box.innerHTML=
    '<p class="eyebrow" style="margin-bottom:2px">Your style profile</p>'+
    '<p class="profile-name"><span class="serif">'+esc(top||"Still discovering")+'</span></p>'+
    '<p class="sub">The feed, builder suggestions, and Friday drop all rank against this profile — and your likes, saves, and skips keep tuning it.</p>'+
    '<div style="display:flex;flex-wrap:wrap;gap:6px">'+chips+'</div>'+
    '<div class="dna" aria-label="Style DNA strengths">'+dna+'</div>'+
    '<p class="sample-note">Style DNA moves as you like, save, and skip. Skips count least — they are the noisiest signal.</p>'+
    '<button type="button" class="btn btn-ghost btn-small" id="editQuiz" style="margin-top:10px">Retake / edit quiz</button>';
  document.getElementById("editQuiz").addEventListener("click",function(){
    draft=cloneProfile(state.profile);quizStep=0;quizOpen=true;renderQuiz();
  });
}

/* ---------- feed ---------- */
function renderFilters(){
  var box=document.getElementById("occFilters");
  var opts=[["all","All occasions"]].concat(OCCASIONS);
  box.innerHTML=opts.map(function(o){
    return '<button type="button" class="chip" data-occ="'+o[0]+'" aria-pressed="'+(state.occFilter===o[0])+'">'+esc(o[1])+'</button>';
  }).join("");
  box.querySelectorAll("[data-occ]").forEach(function(btn){
    btn.addEventListener("click",function(){state.occFilter=btn.getAttribute("data-occ");renderFeed();renderFilters();});
  });
}
function renderFeed(){
  var grid=document.getElementById("feedGrid");
  var list=ranked().filter(function(r){
    return state.occFilter==="all"||r.item.occasions.indexOf(state.occFilter)>-1;
  });
  document.getElementById("feedNote").textContent=
    (state.profile.done?"Ranked for your quiz profile":"Ranked for a starter profile — take the quiz to make it yours")+
    " · sample catalog, illustrative prices · no real brands";
  if(!list.length){
    grid.innerHTML='<div class="card feed-empty">Nothing left in this filter. <button type="button" class="btn btn-ghost btn-small" id="feedReset">Reset demo</button></div>';
    document.getElementById("feedReset").addEventListener("click",resetDemo);
    return;
  }
  grid.innerHTML=list.map(function(r,i){
    var it=r.item,liked=!!state.liked[it.id],saved=!!state.saved[it.id];
    return '<article class="item">'+
      '<div class="art" style="background:'+it.bg+'">'+garment(it)+
      '<span class="match">'+r.score+'% match</span><span class="rank">#'+(i+1)+'</span></div>'+
      '<div class="body"><h4>'+esc(it.name)+'</h4>'+
      '<div class="meta"><span class="price">'+money(it.price)+'</span><span class="slot">'+esc(it.dress?"Dress":SLOT_LABEL[it.slot])+'</span></div>'+
      (state.whyOn?'<p class="why"><b>Why:</b> '+esc(r.reasons.join(" · "))+'</p>':"")+
      '<div class="actions">'+
      '<button type="button" class="act'+(liked?" on-like":"")+'" data-act="like" data-id="'+it.id+'" aria-pressed="'+liked+'" aria-label="Like '+esc(it.name)+'">'+(liked?"♥ Liked":"♡ Like")+'</button>'+
      '<button type="button" class="act'+(saved?" on-save":"")+'" data-act="save" data-id="'+it.id+'" aria-pressed="'+saved+'" aria-label="Save '+esc(it.name)+' to wardrobe">'+(saved?"✓ Saved":"Save")+'</button>'+
      '<button type="button" class="act skip" data-act="skip" data-id="'+it.id+'" aria-label="Skip '+esc(it.name)+'">Skip</button>'+
      '</div></div></article>';
  }).join("");
  grid.querySelectorAll("[data-act]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var item=byId(btn.getAttribute("data-id")),act=btn.getAttribute("data-act");
      if(act==="like"){
        if(state.liked[item.id]){delete state.liked[item.id];learn(item,-3,-2);log("Unliked "+item.name+" — weights eased back.");}
        else{state.liked[item.id]=true;learn(item,3,2);log("Liked "+item.name+" → "+learnSummary(item,"+")+". Feed re-ranked.");}
      }else if(act==="save"){
        if(state.saved[item.id]){delete state.saved[item.id];learn(item,-5,-3);log("Removed "+item.name+" from wardrobe.");}
        else{state.saved[item.id]=true;learn(item,5,3);log("Saved "+item.name+" → "+learnSummary(item,"+")+". Pairs and builder updated.");toast("Saved to your wardrobe — check Pairs below.");}
      }else{
        state.skipped[item.id]=true;learn(item,-2,-1);
        log("Skipped "+item.name+" → "+learnSummary(item,"−")+" (small penalty).",item.id);
      }
      renderAll();
    });
  });
}

/* ---------- builder ---------- */
var SLOT_ORDER=["top","bottom","shoes","layer","accessory"];
function placedItems(){
  return SLOT_ORDER.map(function(s){return state.builder[s]?byId(state.builder[s]):null;}).filter(Boolean);
}
function completeness(){
  var b=state.builder,top=b.top?byId(b.top):null,pts=0;
  if(top)pts+=30;
  if(b.bottom||(top&&top.dress))pts+=30;
  if(b.shoes)pts+=25;
  if(b.layer)pts+=8;
  if(b.accessory)pts+=7;
  return pts;
}
function renderBuilder(){
  var box=document.getElementById("slots");
  box.innerHTML=SLOT_ORDER.map(function(slot){
    var item=state.builder[slot]?byId(state.builder[slot]):null;
    var inner=item?
      '<span class="art" style="background:'+item.bg+'">'+garment(item)+'</span><b>'+esc(item.name)+'</b>'+
      '<span class="p">'+money(item.price)+'</span>'+
      '<span class="src" style="color:'+(state.saved[item.id]?"var(--green)":"var(--violet)")+'">'+(state.saved[item.id]?"From your wardrobe":"Suggested piece")+'</span>':
      '<span class="empty-art" aria-hidden="true">+</span><b>Add a piece</b><span class="p">Saved pieces first, then suggestions</span>';
    return '<button type="button" class="slot-card'+(item?" filled":"")+(state.activeSlot===slot?" active":"")+'" data-slot="'+slot+'" aria-label="'+SLOT_LABEL[slot]+' slot'+(item?": "+esc(item.name):", empty")+'">'+
      '<span class="slot-label">'+SLOT_LABEL[slot]+'</span>'+inner+'</button>';
  }).join("");
  box.querySelectorAll("[data-slot]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var slot=btn.getAttribute("data-slot");
      state.activeSlot=state.activeSlot===slot?null:slot;
      renderBuilder();
    });
  });
  renderTray();renderSummary();
}
function renderTray(){
  var tray=document.getElementById("tray"),slot=state.activeSlot;
  if(!slot){tray.hidden=true;tray.innerHTML="";return;}
  tray.hidden=false;
  var cands=CATALOG.filter(function(i){return i.slot===slot&&!state.skipped[i.id];})
    .map(function(i){return {item:i,score:scoreItem(i).score,saved:!!state.saved[i.id]};})
    .sort(function(a,b){return (b.saved-a.saved)||b.score-a.score;});
  tray.innerHTML='<h4>'+SLOT_LABEL[slot]+' — pick a piece</h4>'+
    '<p class="sub">Your saved pieces come first; suggestions are ranked by match. Tap the selected piece again to clear the slot.</p>'+
    '<div class="tray-grid">'+cands.map(function(c){
      var sel=state.builder[slot]===c.item.id;
      return '<button type="button" class="tray-item'+(sel?" sel":"")+'" data-pick="'+c.item.id+'" aria-pressed="'+sel+'">'+
        '<span class="art" style="background:'+c.item.bg+'">'+garment(c.item)+'</span>'+
        '<b>'+esc(c.item.name)+'</b><span>'+money(c.item.price)+' · '+(c.saved?"in wardrobe":c.score+"% match")+'</span></button>';
    }).join("")+'</div>';
  tray.querySelectorAll("[data-pick]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var id=btn.getAttribute("data-pick");
      state.builder[slot]=state.builder[slot]===id?null:id;
      renderBuilder();
    });
  });
}
function renderSummary(){
  var items=placedItems(),total=items.reduce(function(s,i){return s+i.price;},0);
  var owned=items.filter(function(i){return state.saved[i.id];}).length;
  var comp=completeness();
  document.getElementById("sumPieces").textContent=items.length+" of 5 slots";
  document.getElementById("sumTotal").textContent=money(total);
  document.getElementById("sumOwned").textContent=owned+(owned===1?" piece":" pieces");
  document.getElementById("sumComplete").textContent=comp+"%";
  document.getElementById("completeBar").style.width=comp+"%";
  var top=state.builder.top?byId(state.builder.top):null;
  document.getElementById("completeHint").textContent=
    comp>=85?"Complete look — save it to count toward your weekly styled outfits.":
    top&&top.dress?"A dress covers top + bottom. Add shoes to complete the core look.":
    "A complete look needs a top (or dress), bottom, and shoes. Layer and accessory are polish.";
  var coh="—";
  if(items.length>=2){
    var pairs=0,shared=0;
    for(var i=0;i<items.length;i++)for(var j=i+1;j<items.length;j++){
      pairs++;
      var shareV=items[i].vibes.some(function(v){return items[j].vibes.indexOf(v)>-1;});
      var shareC=items[i].colors.some(function(c){return items[j].colors.indexOf(c)>-1;});
      if(shareV||shareC)shared++;
    }
    coh=Math.round(shared/pairs*100)+"% of pairs share a vibe or palette";
  }
  document.getElementById("sumCoherence").textContent=coh;
  var b=budgetOf(state.profile.budget);
  document.getElementById("sumBudget").textContent=items.length?
    "Avg "+money(Math.round(total/items.length))+"/piece vs "+b[1]+" band":"—";
  document.getElementById("saveLook").disabled=comp<85;
  var list=document.getElementById("looksList");
  list.innerHTML=state.looks.length?state.looks.map(function(l){
    return '<li><b>'+esc(l.name)+'</b> · '+money(l.total)+'<br><span class="muted">'+esc(l.pieces)+'</span></li>';
  }).join(""):'<li class="muted">No looks saved yet this session. Your first saved look starts the weekly count.</li>';
  document.getElementById("nsCount").textContent=state.looks.length;
  document.getElementById("nsBar").style.width=Math.min(100,state.looks.length/3*100)+"%";
  document.getElementById("nsHint").textContent=
    state.looks.length>=3?"Weekly target hit in this session — that is the habit the loop is designed to build.":
    state.looks.length?"Keep going — "+(3-state.looks.length)+" more look"+(3-state.looks.length===1?"":"s")+" to the weekly target preview.":
    "Save a look in the builder to move this.";
}

/* ---------- wardrobe ---------- */
function renderWardrobe(){
  var savedIds=Object.keys(state.saved);
  var grid=document.getElementById("savedGrid");
  document.getElementById("wardSub").textContent=savedIds.length?
    savedIds.length+" saved piece"+(savedIds.length===1?"":"s")+" (two starter sample pieces included — remove anytime). They feed the builder and pairing suggestions.":
    "Pieces you save from the feed land here and feed the builder and pairing suggestions.";
  grid.innerHTML=savedIds.length?savedIds.map(function(id){
    var it=byId(id);
    return '<div class="saved-item"><div class="art" style="background:'+it.bg+'">'+garment(it)+'</div>'+
      '<b>'+esc(it.name)+'</b><span>'+money(it.price)+'</span><br>'+
      '<button type="button" data-remove="'+id+'">Remove</button></div>';
  }).join(""):'<p class="sample-note">Your wardrobe is empty. Save a piece from the feed to start the loop.</p>';
  grid.querySelectorAll("[data-remove]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var item=byId(btn.getAttribute("data-remove"));
      delete state.saved[item.id];learn(item,-5,-3);
      log("Removed "+item.name+" from wardrobe.");
      renderAll();
    });
  });
  /* pairs */
  var pairBox=document.getElementById("pairList");
  if(!savedIds.length){
    pairBox.innerHTML='<p class="sample-note">Save a piece and StyleLoop suggests complements — different slot, shared vibe or palette.</p>';
  }else{
    var anchor=byId(savedIds[savedIds.length-1]);
    var pairs=CATALOG.filter(function(i){
      return !state.saved[i.id]&&!state.skipped[i.id]&&i.slot!==anchor.slot;
    }).map(function(i){
      var shareV=i.vibes.filter(function(v){return anchor.vibes.indexOf(v)>-1;});
      var shareC=i.colors.filter(function(c){return anchor.colors.indexOf(c)>-1;});
      return {item:i,shareV:shareV,shareC:shareC,score:scoreItem(i).score};
    }).filter(function(p){return p.shareV.length||p.shareC.length;})
      .sort(function(a,b){return b.score-a.score;}).slice(0,3);
    document.getElementById("pairSub").textContent="Anchored on your most recent save: "+anchor.name+".";
    pairBox.innerHTML=pairs.length?pairs.map(function(p){
      var why=p.shareV.length?"shared "+p.shareV.map(function(v){return label(VIBES,v);}).join(" + ")+" vibe":
        "shared "+p.shareC.map(function(c){return label(COLORS,c);}).join(" + ")+" palette";
      return '<div class="pair-row"><span class="art" style="background:'+p.item.bg+'">'+garment(p.item)+'</span>'+
        '<div><b>'+esc(p.item.name)+'</b><p>Pairs with your '+esc(anchor.name.toLowerCase())+' — '+esc(why)+' · '+p.score+'% match</p></div>'+
        '<span class="price">'+money(p.item.price)+'</span>'+
        '<button type="button" class="btn btn-ghost btn-small" data-pair-save="'+p.item.id+'">Save</button></div>';
    }).join(""):'<p class="sample-note">No complements left in the sample catalog for this anchor.</p>';
    pairBox.querySelectorAll("[data-pair-save]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var item=byId(btn.getAttribute("data-pair-save"));
        state.saved[item.id]=true;learn(item,5,3);
        log("Saved pairing suggestion "+item.name+" → "+learnSummary(item,"+")+".");
        renderAll();toast("Saved — new pairs generated from "+item.name+".");
      });
    });
  }
  /* drop */
  var drop=ranked().filter(function(r){return !state.saved[r.item.id];}).slice(0,3);
  document.getElementById("dropItems").innerHTML=drop.map(function(r){
    return '<div class="drop-item"><div class="art" style="background:'+r.item.bg+'">'+garment(r.item)+'</div>'+
      '<b>'+esc(r.item.name)+'</b><span>'+money(r.item.price)+' · '+r.score+'% match</span></div>';
  }).join("");
  /* streak */
  var days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  var today=(new Date().getDay()+6)%7;
  document.getElementById("streakRow").innerHTML=days.map(function(d,i){
    var done=i<today||(i===today&&state.checkedIn);
    return '<div class="day'+(done?" done":"")+(i===today?" today":"")+'"><i aria-hidden="true">✓</i>'+d+'</div>';
  }).join("");
}

/* ---------- wiring ---------- */
function renderAll(){renderQuiz();renderFilters();renderFeed();renderBuilder();renderWardrobe();}
function resetDemo(){
  state=defaultState();quizStep=0;quizOpen=true;draft=null;
  document.getElementById("loopLog").innerHTML='<li class="empty">Like, save, or skip a piece and the profile updates here — then the feed re-ranks.</li>';
  document.getElementById("whyOn").setAttribute("aria-pressed","true");
  document.getElementById("whyOff").setAttribute("aria-pressed","false");
  var nb=document.getElementById("notifyBtn");
  nb.setAttribute("aria-pressed","false");nb.textContent="Notify me Friday";
  document.getElementById("notifyNote").textContent="";
  document.getElementById("checkIn").disabled=false;
  document.getElementById("streakNote").textContent="Sample week shown; today is outlined.";
  renderAll();toast("Demo reset to the starter profile.");
}
document.getElementById("whyOn").addEventListener("click",function(){
  state.whyOn=true;this.setAttribute("aria-pressed","true");
  document.getElementById("whyOff").setAttribute("aria-pressed","false");renderFeed();
});
document.getElementById("whyOff").addEventListener("click",function(){
  state.whyOn=false;this.setAttribute("aria-pressed","true");
  document.getElementById("whyOn").setAttribute("aria-pressed","false");renderFeed();
  toast("Why reasons off — this is Experiment B's control arm.");
});
document.getElementById("resetDemo").addEventListener("click",resetDemo);
document.getElementById("saveLook").addEventListener("click",function(){
  var items=placedItems();
  var look={name:"Look "+String(state.looks.length+1).padStart(2,"0"),
    total:items.reduce(function(s,i){return s+i.price;},0),
    pieces:items.map(function(i){return i.name;}).join(" · ")};
  state.looks.push(look);
  state.builder={top:null,bottom:null,shoes:null,layer:null,accessory:null};
  state.activeSlot=null;
  log("Saved "+look.name+" ("+money(look.total)+") — weekly styled outfits: "+state.looks.length+".");
  renderAll();
  toast(look.name+" saved. Weekly styled outfits: "+state.looks.length+" of 3.");
});
document.getElementById("notifyBtn").addEventListener("click",function(){
  state.notify=!state.notify;
  this.setAttribute("aria-pressed",String(state.notify));
  this.textContent=state.notify?"✓ Friday drop on":"Notify me Friday";
  document.getElementById("notifyNote").textContent=state.notify?"Session preview only — no real notification is sent.":"";
});
document.getElementById("checkIn").addEventListener("click",function(){
  state.checkedIn=true;this.disabled=true;
  document.getElementById("streakNote").textContent="Checked in. In the product, a missed day pauses the streak — it never resets to zero.";
  log("Styling streak check-in for today.");
  renderWardrobe();
});
renderAll();
