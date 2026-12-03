import{a as B,b as ee,c as W,e as at}from"./chunk-J3HHUW2Z.js";function jt(e,c,v,{mountBoard:s,subject:b="maths",cssText:a=""}={}){if(!e||typeof e.register!="function"||typeof s!="function")return;function i(){if(!a||typeof document>"u"||document.getElementById("kym-atlas-board-css"))return;let p=document.createElement("style");p.id="kym-atlas-board-css",p.textContent=a,document.head.appendChild(p)}e.register(c,(p,n={})=>{let o=String(n.board||n.boardId||n.id||"").trim(),l=v&&o?v[o]:null;if(!l){p.textContent="";let y=document.createElement("p");return y.className="board-missing",y.textContent=`Interactive board "${o||"unknown"}" could not be found.`,p.appendChild(y),{destroy(){}}}i();let r=n.variant||(l.kind==="mistake"?"micro":"full"),$=r==="micro"||l.kind==="mistake",h=n.openLabel||l.ctaLabel||($?"See why it breaks":"Play the board"),k=$?"Hide check":"Hide the board",d=document.createElement("div");d.className="kym-board-disclosure";let w=document.createElement("div");w.className="kym-board-disclosure-bar";let z=document.createElement("button");z.type="button",z.className="kym-board-toggle",z.setAttribute("aria-expanded","true"),z.textContent=k;let m=document.createElement("span");m.className="kym-board-disclosure-hint",m.textContent=l.title||"",w.append(z,m);let S=document.createElement("div");S.className="kym-board-stage-slot",S.hidden=!1,d.append(w,S),p.textContent="",p.appendChild(d);let F=null,x=!1;function L(y){x=!!y,z.setAttribute("aria-expanded",String(x)),z.textContent=x?k:h,S.hidden=!x,x&&!F?F=s(S,l,{subject:n.subject||l.subject||b,variant:r}):!x&&F&&F.pause?.()}let A=()=>L(!x);return z.addEventListener("click",A),n.collapsed!==!0&&L(!0),{destroy(){z.removeEventListener("click",A);try{F?.destroy?.()}catch{}F=null}}})}var ye=Object.freeze([.75,1,1.25,1.5]),Ee=Object.freeze({maths:Object.freeze({legend:Object.freeze([{role:"given",label:"Starting numbers"},{role:"moves",label:"What changes"},{role:"stays",label:"What stays the same"}]),variantLabel:"New numbers",textModeLabel:"Text solution",diagramAriaLabel:"Mathematical diagram"}),physics:Object.freeze({legend:Object.freeze([{role:"given",label:"Given quantities"},{role:"moves",label:"What changes"},{role:"stays",label:"What is conserved"}]),variantLabel:"New conditions",textModeLabel:"Text solution",diagramAriaLabel:"Physics diagram"}),chemistry:Object.freeze({legend:Object.freeze([{role:"given",label:"Starting substances"},{role:"moves",label:"What shifts"},{role:"stays",label:"Conserved atoms & charge"}]),variantLabel:"New conditions",textModeLabel:"Text walkthrough",diagramAriaLabel:"Chemistry diagram"}),biology:Object.freeze({legend:Object.freeze([{role:"given",label:"Structure & starting state"},{role:"moves",label:"Active process"},{role:"stays",label:"Living rule"}]),variantLabel:"New specimen",textModeLabel:"Text walkthrough",diagramAriaLabel:"Biology diagram"})}),ot=Object.freeze({rightleftharpoons:"\u21CC",rightarrow:"\u2192",leftarrow:"\u2190",Delta:"\u0394",lambda:"\u03BB",Omega:"\u03A9",mu:"\u03BC",theta:"\u03B8",pi:"\u03C0",rho:"\u03C1",Phi:"\u03A6",phi:"\u03C6",alpha:"\u03B1",beta:"\u03B2",gamma:"\u03B3",delta:"\u03B4",Psi:"\u03A8",uparrow:"\u2191",downarrow:"\u2193",quad:"  ",cdot:"\xB7",cdots:"\u22EF",times:"\xD7",circ:"\xB0",neq:"\u2260",approx:"\u2248",sim:"\u223C",propto:"\u221D",perp:"\u22A5",gg:"\u226B",ll:"\u226A",pm:"\xB1"}),pt=/^\d*[+−-]$/,D=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Oe=Object.freeze({given:"given",blue:"given",moves:"moves",red:"moves",stays:"stays",amber:"stays",yellow:"stays",proven:"proven",green:"proven"});function le(e,c){if(e[c]!=="{")return null;let v=1,s=c+1;for(;s<e.length&&v>0;)e[s]==="{"?v++:e[s]==="}"&&v--,s++;return v!==0?null:{content:e.slice(c+1,s-1),nextIndex:s}}function Ae(e){return D(e).replace(/&lt;=&gt;/g,"\u21CC").replace(/&lt;-&gt;/g,"\u21CC").replace(/&lt;=/g,"\u2264").replace(/&gt;=/g,"\u2265").replace(/!=/g,"\u2260").replace(/-&gt;/g,"\u2192").replace(/\+-/g,"\xB1")}function it(e){return Ae(e).replace(/-/g,"\u2212")}function V(e){let c=String(e??""),v="",s=0;for(;s<c.length;){if(c.startsWith("\\frac{",s)){let a=le(c,s+5);if(a&&c[a.nextIndex]==="{"){let i=le(c,a.nextIndex);if(i){v+=`<span class="ab-frac"><span class="ab-num">${V(a.content)}</span><span class="ab-den">${V(i.content)}</span></span>`,s=i.nextIndex;continue}}}if(c.startsWith("\\sqrt{",s)){let a=le(c,s+5);if(a){v+=`<span class="ab-sqrt"><span class="ab-sqrt-sign" aria-hidden="true">\u221A</span><span class="ab-rad">${V(a.content)}</span></span>`,s=a.nextIndex;continue}}if(c.startsWith("\\text{",s)){let a=le(c,s+5);if(a){v+=`<span class="ab-text">${V(a.content)}</span>`,s=a.nextIndex;continue}}if(c.startsWith("\\xrightarrow{",s)){let a=le(c,s+12);if(a){v+=`<span class="ab-xarrow"><span class="ab-xarrow-lbl">${V(a.content)}</span><span class="ab-xarrow-sym" aria-hidden="true">\u2192</span></span>`,s=a.nextIndex;continue}}if(c.startsWith("\\xrightleftharpoons{",s)){let a=le(c,s+19);if(a){v+=`<span class="ab-xarrow ab-eq-arrow"><span class="ab-xarrow-lbl">${V(a.content)}</span><span class="ab-xarrow-sym" aria-hidden="true">\u21CC</span></span>`,s=a.nextIndex;continue}}if(c.startsWith("\\%",s)){v+="%",s+=2;continue}if(c.startsWith("\\&",s)){v+="&amp;",s+=2;continue}if(c.startsWith("\\;",s)||c.startsWith("\\,",s)){v+=" ",s+=2;continue}if(c.startsWith("\\{",s)){v+="{",s+=2;continue}if(c.startsWith("\\}",s)){v+="}",s+=2;continue}if(c.startsWith("\\mid",s)&&!/[A-Za-z]/.test(c[s+4]||"")){v+='<span class="ab-mid">|</span>',s+=4;continue}if(c.startsWith("\\not<",s)){v+="\u226E",s+=5;continue}if(c.startsWith("\\not>",s)){v+="\u226F",s+=5;continue}if(c.startsWith("\\not=",s)){v+="\u2260",s+=5;continue}if(c[s]==="\\"){let a=/^\\([A-Za-z]+)/.exec(c.slice(s));if(a&&Object.prototype.hasOwnProperty.call(ot,a[1])){v+=ot[a[1]],s+=a[0].length;continue}}if(c[s]==="{"){let a=c.indexOf(":",s+1);if(a>s+1&&a-s<=10){let i=c.slice(s+1,a).toLowerCase(),p=Oe[i];if(p){let n=le(c,s);if(n){let o=n.content.slice(a-s);v+=`<span class="ab-byrne ab-byrne-${p}" data-byrne="${p}">${V(o)}</span>`,s=n.nextIndex;continue}}}}if(c[s]==="^")if(c[s+1]==="{"){let a=le(c,s+1);if(a){let i=a.content.trim();pt.test(i)?v+=`<sup class="ab-sup ab-charge">${it(i)}</sup>`:v+=`<sup class="ab-sup">${V(a.content)}</sup>`,s=a.nextIndex;continue}}else{let a=/^(\d*[+−-])(?![0-9])/.exec(c.slice(s+1));if(a){v+=`<sup class="ab-sup ab-charge">${it(a[1])}</sup>`,s+=1+a[1].length;continue}let i=/^([−-]?\d+|[A-Za-z])/.exec(c.slice(s+1));if(i){v+=`<sup class="ab-sup">${Ae(i[1])}</sup>`,s+=1+i[1].length;continue}}if(c[s]==="_")if(c[s+1]==="{"){let a=le(c,s+1);if(a){v+=`<sub class="ab-sub">${V(a.content)}</sub>`,s=a.nextIndex;continue}}else{let a=/^(\d+|[A-Za-z])/.exec(c.slice(s+1));if(a){v+=`<sub class="ab-sub">${Ae(a[1])}</sub>`,s+=1+a[1].length;continue}}let b=s+1;for(;b<c.length&&c[b]!=="{"&&c[b]!=="\\"&&c[b]!=="^"&&c[b]!=="_";)b++;v+=Ae(c.slice(s,b)),s=b}return v}function xe(e,c={}){let v=c?.subject==="chemistry"?" reacts to form ":" gives ",s=String(e??""),b="";for(;s!==b;)b=s,s=s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,"$1 over $2").replace(/\\sqrt\{([^{}]+)\}/g,"square root of $1").replace(/\\text\{([^{}]*)\}/g,"$1").replace(/\\xrightleftharpoons\{([^{}]*)\}/g," ($1) is in equilibrium with ").replace(/\\xrightarrow\{([^{}]*)\}/g," ($1) to ").replace(/\\rightleftharpoons(?![A-Za-z])/g," is in equilibrium with ").replace(/\\rightarrow(?![A-Za-z])/g,v).replace(/\\leftarrow(?![A-Za-z])/g," pulls left from ").replace(/\\Delta(?![A-Za-z])/g,"delta ").replace(/\\delta(?![A-Za-z])/g,"partial ").replace(/\\Psi(?![A-Za-z])/g,"water potential ").replace(/\\uparrow(?![A-Za-z])/g," increases ").replace(/\\downarrow(?![A-Za-z])/g," decreases ").replace(/\\quad(?![A-Za-z])/g,", ").replace(/\\;|\\,/g," ").replace(/\\\{|\\\}/g,"").replace(/\{,\}/g,",").replace(/\\lambda(?![A-Za-z])/g,"lambda ").replace(/\\Omega(?![A-Za-z])/g," ohms").replace(/\\mu(?![A-Za-z])/g,"micro").replace(/\\theta(?![A-Za-z])/g,"theta ").replace(/\\pi(?![A-Za-z])/g,"pi").replace(/\\rho(?![A-Za-z])/g,"rho ").replace(/\\Phi(?![A-Za-z])/g,"flux ").replace(/\\phi(?![A-Za-z])/g,"threshold ").replace(/\\alpha(?![A-Za-z])/g,"alpha ").replace(/\\beta(?![A-Za-z])/g,"beta ").replace(/\\gamma(?![A-Za-z])/g,"gamma ").replace(/\\cdots(?![A-Za-z])/g," and so on ").replace(/\\cdot(?![A-Za-z])/g," ").replace(/\\times(?![A-Za-z])/g," times ").replace(/\\circ(?![A-Za-z])/g," degrees").replace(/\\neq(?![A-Za-z])/g," does not equal ").replace(/\\approx(?![A-Za-z])/g," is about ").replace(/\\sim(?![A-Za-z])/g," about ").replace(/\\propto(?![A-Za-z])/g," is proportional to ").replace(/\\perp(?![A-Za-z])/g," is perpendicular to ").replace(/\\gg(?![A-Za-z])/g," is much greater than ").replace(/\\ll(?![A-Za-z])/g," is much less than ").replace(/\\pm(?![A-Za-z])/g," plus or minus ").replace(/\\&/g," and ").replace(/\\%/g,"%").replace(/\\mid(?![A-Za-z])/g," given ").replace(/\\not</g," is not less than ").replace(/\\not>/g," is not greater than ").replace(/\\not=/g," does not equal ").replace(/\{(?:given|blue|moves|red|stays|amber|yellow|proven|green):([^{}]*)\}/gi,"$1");for(s=s.replace(/([a-z])([A-Z])(?=[A-Za-z0-9]*[_^])/g,"$1 $2").replace(/([A-Z])([A-Z])(?=[_^])/g,"$1 $2"),s=s.replace(/\bm\s*s\^\{?[−-]2\}?(?![A-Za-z0-9])/g,"metres per second squared").replace(/\bm\/s\^\{?2\}?(?![A-Za-z0-9])/g,"metres per second squared").replace(/\bm\s*s\^\{?[−-]1\}?(?![A-Za-z0-9])/g,"metres per second").replace(/\bmol\s*dm\^\{?[−-]3\}?(?![A-Za-z0-9])/g,"moles per decimetre cubed").replace(/\bmol\/dm\^\{?3\}?(?![A-Za-z0-9])/g,"moles per decimetre cubed"),s=s.replace(/\^\{(\d*)([+−-])\}/g,(a,i,p)=>` ${i?`${i} `:""}${p==="+"?"plus":"minus"}`).replace(/\^(\d*)([+−-])(?![0-9])/g,(a,i,p)=>` ${i?`${i} `:""}${p==="+"?"plus":"minus"}`),s=s.replace(/\^\{([^{}]+)\}/g,(a,i)=>i==="2"?" squared":i==="3"?" cubed":` to the power of ${i}`).replace(/\^([−-]?\d+|[A-Za-z])/g,(a,i)=>i==="2"?" squared":i==="3"?" cubed":` to the power of ${i}`).replace(/_\{([^{}]+)\}(?=[A-Z])/g," $1 ").replace(/_\{([^{}]+)\}/g," $1").replace(/_(\d+|[A-Za-z])(?=[A-Z])/g," $1 ").replace(/_(\d+|[A-Za-z])/g," $1"),b="";s!==b;)b=s,s=s.replace(/\{(?:given|blue|moves|red|stays|amber|yellow|proven|green):([^{}]*)\}/gi,"$1");return s.replace(/<=>|<->|⇌/g," is in equilibrium with ").replace(/->|→/g,v).replace(/!=/g," does not equal ").replace(/<=/g," is at most ").replace(/>=/g," is at least ").replace(/\+-/g," plus or minus ").replace(/\s+/g," ").trim()}function Me(e){let c=Math.max(0,Math.floor(Number(e)||0)),v=Math.floor(c/60),s=c%60;return`${v}:${String(s).padStart(2,"0")}`}function Ne(e=[]){let c=Array.isArray(e)?e:[],v=[],s=0;for(let b=0;b<c.length;b++){let a=c[b]||{},i=Math.max(.2,Number(a.duration)||2.2),p=Math.max(0,a.pause===void 0?.9:Number(a.pause)||0),n=s,o=n+i,l=o+p,r=a.kind==="mistake"?"mistake":a.kind==="answer"?"answer":a.kind==="predict-gate"?"predict-gate":"step",$=a.predict&&Array.isArray(a.predict.choices)&&a.predict.choices.length>=2?{prompt:String(a.predict.prompt||a.label||"Predict what happens next"),choices:a.predict.choices.map((h,k)=>({id:String(h?.id||`c-${k+1}`),label:String(h?.label||""),role:Oe[String(h?.role||"").toLowerCase()]||"given",isCorrect:!!h?.isCorrect,feedback:String(h?.feedback||"")}))}:null;v.push({index:b,id:String(a.id||`step-${b+1}`),label:String(a.label||`Step ${b+1}`),math:String(a.math||""),reason:String(a.reason||""),caption:String(a.caption||a.reason||a.label||""),kind:r,predict:$,duration:i,pause:p,start:n,activeEnd:o,end:l,data:a.data||null}),s=l}return{beats:v,count:v.length,totalDuration:s}}function oe(e,c=0){let v=e?.beats||[],s=Math.max(0,Number(e?.totalDuration)||0);if(!v.length||s<=0)return{t:0,duration:0,progress:0,stepIndex:0,step:null,localT:0,stepProgress:0,eased:0,visibleCount:0,caption:"",isComplete:!0};let b=ee(Number(c)||0,0,s),a=v.length-1;for(let o=0;o<v.length;o++)if(b<v[o].end-1e-9){a=o;break}let i=v[a],p=ee(b-i.start,0,i.end-i.start),n=B(p/i.duration);return{t:b,duration:s,progress:s>0?b/s:0,stepIndex:a,step:i,localT:p,stepProgress:n,eased:at(n),visibleCount:a+1,caption:i.caption,isComplete:b>=s-1e-6}}function Ge(e,c){let v=e?.beats||[];if(!v.length)return 0;let s=ee(Math.floor(Number(c)||0),0,v.length-1);return v[s].start}function ge(e,c){let v=e?.beats||[];if(!v.length)return 0;let s=ee(Math.floor(Number(c)||0),0,v.length-1);return v[s].activeEnd}function xt(e={},c=null){let s=(c||Ne(e.steps||[])).beats.map(a=>{let i=a.kind==="mistake"?"ab-text-step is-mistake":a.kind==="answer"?"ab-text-step is-answer":a.kind==="predict-gate"?"ab-text-step is-predict":"ab-text-step",p=a.kind==="mistake"?"Watch out":a.kind==="predict-gate"?"Predict first":`Step ${a.index+1}`;if(a.kind==="predict-gate"&&a.predict){let n=a.predict.choices.find(l=>l.isCorrect),o=a.predict.choices.map(l=>D(xe(l.label))).join(" \xB7 ");return`<li class="${i}" data-step-index="${a.index}">  <div class="ab-text-head">    <span class="ab-step-badge">${D(p)}</span>    <strong class="ab-text-label">${D(a.predict.prompt)}</strong>  </div>  <p class="ab-text-reason">Choices: ${o}</p>  <details class="ab-text-predict"><summary>Check the prediction</summary>`+(n?`<p class="ab-text-reason"><strong>${V(n.label)}</strong> \u2014 ${V(n.feedback)}</p>`:"")+"  </details></li>"}return`<li class="${i}" data-step-index="${a.index}">  <div class="ab-text-head">    <span class="ab-step-badge">${D(p)}</span>    <strong class="ab-text-label">${D(a.label)}</strong>  </div>`+(a.math?`  <div class="ab-math-line">${V(a.math)}</div>`:"")+(a.reason?`  <p class="ab-text-reason">${V(a.reason)}</p>`:"")+"</li>"}).join(`
`),b=e.sayBack?`<aside class="ab-sayback"><span class="ab-kicker">Say it back</span><p>${V(e.sayBack)}</p></aside>`:"";return`<ol class="ab-text-list">${s}</ol>${b}`}function Bt(e,c={},v={}){if(!e||typeof document>"u")return null;let s=typeof c.makeVariant=="function"&&Number(c.variantCount)>1?Math.floor(Number(c.variantCount)):1,b=s>1?(Math.floor(Number(v.initialVariant)||0)%s+s)%s:0,a=s>1?c.makeVariant(b):c,i=Ne(a.steps||[]),p=!!(v.reducedMotion??(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)),n=!!v.renderOnly,o=v.initialMode==="text"?"text":"board",l=ye.includes(Number(v.initialSpeed))?Number(v.initialSpeed):1,r=v.captions!==!1,$=!!v.voiceSync,h=!1,k=!1,d=ee(Number(v.initialTime??(p?ge(i,0):0))||0,0,i.totalDuration),w=!!(v.autoplay&&!p&&!n),z=!1,m=-1,S=0,F=0,x=0,L=!1,A=new Map,y=document.createElement("section"),u=v.variant||(a.kind==="mistake"?"micro":"full"),C=()=>{let f=String(a.subject||c.subject||v.subject||"maths").toLowerCase();return Object.prototype.hasOwnProperty.call(Ee,f)?f:"maths"},E=()=>Ee[C()]||Ee.maths;y.className=u==="micro"?"ab-board is-micro":"ab-board",y.dataset.subject=C(),y.setAttribute("aria-label",a.title||"Worked example board"),y.tabIndex=0;let N,_,Z,O,U,de,ce,ie,ke,Pe,We,nt,J,Ce,Te,je,we,Fe,rt,He=[],ze=[],he=[],Ze=[],De=[];function Re(){let f=E();y.dataset.subject=C();let P=Array.isArray(a.legend)&&a.legend.length?a.legend:f.legend,M=i.beats.map(H=>{let fe=H.kind==="mistake"?" is-mistake":H.kind==="answer"?" is-answer":H.kind==="predict-gate"?" is-predict":"",qe=H.kind==="mistake"?"!":H.kind==="predict-gate"?"?":String(H.index+1);return`<button type="button" class="ab-line${fe}" data-ab-step="${H.index}" aria-current="false">  <span class="ab-line-num" aria-hidden="true">${D(qe)}</span>  <span class="ab-line-body">    <span class="ab-line-label">${D(H.label)}</span>`+(H.math?`    <span class="ab-math-line">${V(H.math)}</span>`:"")+(H.reason?`    <span class="ab-line-reason">${V(H.reason)}</span>`:"")+"  </span></button>"}).join(`
`),j=i.beats.map(H=>{let fe=i.totalDuration>0?H.start/i.totalDuration*100:0;return`<button type="button" class="${H.kind==="predict-gate"?"ab-tick is-predict":"ab-tick"}" data-ab-tick="${H.index}" style="left:${fe.toFixed(2)}%" title="Jump to step ${H.index+1}: ${D(H.label)}" aria-label="Jump to step ${H.index+1}: ${D(H.label)}"></button>`}).join(""),G=i.beats.map(H=>{let fe=H.kind==="mistake"?"!":H.kind==="predict-gate"?"?":String(H.index+1);return`<button type="button" class="ab-step-pill${H.kind==="mistake"?" is-mistake":H.kind==="predict-gate"?" is-predict":""}" data-ab-pill="${H.index}" aria-current="false" aria-label="Step ${H.index+1}: ${D(H.label)}">${D(fe)}</button>`}).join(""),te=P.map(H=>`<span class="ab-key-item"><span class="ab-dot ab-dot-${Oe[String(H.role||"").toLowerCase()]||"given"}" aria-hidden="true"></span>${D(H.label)}</span>`).join(""),X=ye.map(H=>`<button type="button" class="ab-speed-opt" data-ab-speed="${H}" aria-pressed="${H===l}">${H}\xD7</button>`).join(""),ae=a.variantLabel||c.variantLabel||f.variantLabel,R=a.textModeLabel||c.textModeLabel||f.textModeLabel,pe=a.diagramAlt||a.title||f.diagramAriaLabel,ct=s>1?`<button type="button" class="ab-ctl-btn ab-variant-btn" data-ab-variant aria-label="${D(ae)}, set ${b+1} of ${s}">${D(ae)} (${b+1}/${s})</button>`:"";y.setAttribute("aria-label",a.title||"Worked example board"),y.innerHTML=['<header class="ab-head">','  <div class="ab-head-text">',a.kicker?`    <span class="ab-kicker">${D(a.kicker)}</span>`:"",`    <h2 class="ab-title">${D(a.title||"Worked example")}</h2>`,a.prompt?`    <p class="ab-prompt">${V(a.prompt)}</p>`:"","  </div>",'  <div class="ab-head-actions">',ct,'    <div class="ab-mode-bar" role="group" aria-label="Explanation format">',`      <button type="button" class="ab-mode-btn" data-ab-mode="board" aria-pressed="${o==="board"}">Play the board</button>`,`      <button type="button" class="ab-mode-btn" data-ab-mode="text" aria-pressed="${o==="text"}">${D(R)}</button>`,"    </div>","  </div>","</header>",`<div class="ab-board-pane" data-ab-pane="board"${o!=="board"?" hidden":""}>`,`  <div class="ab-stage-grid${typeof a.renderDiagram=="function"?" has-diagram":""}">`,typeof a.renderDiagram=="function"?`    <div class="ab-diagram-card"><div class="ab-diagram-head"><span class="ab-kicker">Picture</span><div class="ab-key">${te}</div></div><div class="ab-diagram-slot" data-ab-diagram role="img" aria-label="${D(pe)}"></div></div>`:"",`    <div class="ab-steps-card${k?" is-steps-expanded":""}" data-ab-steps-card>`,`      <div class="ab-steps-head"><span class="ab-kicker">Step by step</span><div class="ab-step-pills" role="group" aria-label="Jump to step">${G}</div><div class="ab-steps-meta"><span class="ab-step-counter" data-ab-counter>1 / ${Math.max(1,i.count)}</span><button type="button" class="ab-steps-toggle" data-ab-steps-toggle aria-expanded="${k}">${k?"Hide steps \u25B4":`All ${Math.max(1,i.count)} steps \u25BE`}</button></div></div>`,`      <div class="ab-lines" data-ab-lines>${M}</div>`,"    </div>","  </div>",'  <div class="ab-predict-slot" data-ab-predict-slot hidden></div>',`  <div class="ab-caption-bar" data-ab-caption-bar${r?"":" hidden"} aria-live="polite">`,'    <span class="ab-caption-step" data-ab-caption-step>Step 1</span>','    <p class="ab-caption-text" data-ab-caption></p>',"  </div>",'  <div class="ab-transport" role="region" aria-label="Board playback controls">','    <div class="ab-transport-main">',`      <button type="button" class="ab-play-btn" data-ab-play aria-pressed="${w}">${w?"Pause":"Play"}</button>`,'      <button type="button" class="ab-ctl-btn" data-ab-prev aria-label="Previous step">\u2190</button>','      <button type="button" class="ab-ctl-btn" data-ab-next aria-label="Next step">\u2192</button>',`      <button type="button" class="ab-ctl-btn ab-speed-cycle" data-ab-speed-cycle aria-label="Playback speed ${l}\xD7">${l}\xD7</button>`,'      <button type="button" class="ab-ctl-btn ab-replay-btn" data-ab-replay aria-label="Replay from start">Replay</button>','      <div class="ab-scrub-wrap">',`        <div class="ab-ticks" aria-hidden="false">${j}</div>`,`        <input type="range" class="ab-scrub" data-ab-scrub min="0" max="${i.totalDuration.toFixed(3)}" step="0.01" value="${d.toFixed(3)}" aria-label="Board timeline">`,"      </div>",`      <output class="ab-time" data-ab-time>${Me(d)} / ${Me(i.totalDuration)}</output>`,"    </div>",'    <div class="ab-transport-meta">',`      <div class="ab-speed-group" role="group" aria-label="Playback speed"><span class="ab-speed-label">Speed</span>${X}</div>`,`      <button type="button" class="ab-ctl-btn ab-cc-btn" data-ab-cc aria-pressed="${r}">Captions</button>`,"    </div>","  </div>","</div>",`<div class="ab-text-pane" data-ab-pane="text"${o!=="text"?" hidden":""}>`,xt(a,i),"</div>"].filter(Boolean).join(`
`),N=y.querySelector('[data-ab-pane="board"]'),_=y.querySelector('[data-ab-pane="text"]'),Z=y.querySelector("[data-ab-diagram]"),O=y.querySelector("[data-ab-counter]"),U=y.querySelector("[data-ab-caption-bar]"),de=y.querySelector("[data-ab-caption-step]"),ce=y.querySelector("[data-ab-caption]"),ie=y.querySelector("[data-ab-predict-slot]"),ke=y.querySelector("[data-ab-play]"),Pe=y.querySelector("[data-ab-prev]"),We=y.querySelector("[data-ab-next]"),nt=y.querySelector("[data-ab-replay]"),J=y.querySelector("[data-ab-scrub]"),Ce=y.querySelector("[data-ab-time]"),Te=y.querySelector("[data-ab-cc]"),je=y.querySelector("[data-ab-steps-card]"),we=y.querySelector("[data-ab-steps-toggle]"),Fe=y.querySelector("[data-ab-speed-cycle]"),rt=y.querySelector("[data-ab-variant]"),He=[...y.querySelectorAll("[data-ab-step]")],ze=[...y.querySelectorAll("[data-ab-tick]")],he=[...y.querySelectorAll("[data-ab-pill]")],Ze=[...y.querySelectorAll("[data-ab-mode]")],De=[...y.querySelectorAll("[data-ab-speed]")]}Re(),e.innerHTML="",e.appendChild(y);function ne(f){z||(z=!0,v.onAssisted?.({source:f,boardId:a.id||c.id||""}))}function re(){x&&(clearTimeout(x),x=0)}function Ve(f){if(n)return-1;for(let P=0;P<Math.min(f,i.beats.length);P++){let M=i.beats[P];if(M.kind==="predict-gate"&&M.predict&&!A.has(M.id))return P}return-1}function be(f){return!n&&f?.step?.kind==="predict-gate"&&!!f.step.predict&&!A.has(f.step.id)}function Q(f){let P=f||oe(i,d);v.onPlaybackStateChange?.({boardId:a.id||c.id||"",playing:w,stepIndex:P.stepIndex,isComplete:P.isComplete,waitingForPredict:be(P)})}function _e(f){let P=f||oe(i,d),M=P.step,j=C(),G={subject:j};return{boardId:a.id||c.id||"",subject:j,title:a.title||"",variantIndex:b,variantCount:s,stepIndex:P.stepIndex,stepCount:i.count,label:M?.label||"",math:M?.math||"",plainMath:xe(M?.math||"",G),reason:M?.reason||"",plainReason:xe(M?.reason||"",G),plainCaption:xe(P.caption||"",G),sayBack:xe(a.sayBack||"",G),kind:M?.kind||"step",waitingForPredict:be(P),predictPrompt:M?.predict?xe(M.predict.prompt,G):""}}function st(f){if(!ie)return;let P=f.step;if(!P||P.kind!=="predict-gate"||!P.predict){ie.hidden=!0,ie.innerHTML="";return}let M=A.get(P.id)||null,j=P.predict.choices.map((X,ae)=>{let R="";return M&&M.choiceId===X.id?R=X.isCorrect?" is-chosen-right":" is-chosen-wrong":M&&X.isCorrect&&(R=" is-reveal-right"),`<button type="button" class="ab-predict-choice ab-role-${X.role}${R}" data-ab-predict-choice="${D(X.id)}" data-ab-predict-step="${D(P.id)}" aria-pressed="${M?.choiceId===X.id}">  <span class="ab-predict-key" aria-hidden="true">${ae+1}</span>  <span class="ab-predict-label">${V(X.label)}</span></button>`}).join(""),G="";if(M){let X=P.predict.choices.find(R=>R.id===M.choiceId),ae=M.skipped?"Skipped \u2014 watch how the proof settles it.":X?.feedback||"";G=ae?`<p class="ab-predict-feedback ${M.isCorrect?"is-right":"is-nudge"}" role="status">${V(ae)}</p>`:""}let te=M?"":`<button type="button" class="ab-predict-skip" data-ab-predict-skip="${D(P.id)}">Skip &amp; reveal</button>`;ie.hidden=!1,ie.innerHTML=`<div class="ab-predict-card" role="group" aria-label="Predict before the reveal">  <div class="ab-predict-head">    <span class="ab-kicker">Predict first</span>    ${te}  </div>  <p class="ab-predict-prompt">${V(P.predict.prompt)}</p>  <div class="ab-predict-choices">${j}</div>  ${G}</div>`}function Y(){let f=oe(i,d),P=be(f);if(O&&(O.textContent=`${f.stepIndex+1} / ${Math.max(1,i.count)}`),de&&f.step&&(de.textContent=f.step.kind==="mistake"?"Watch out":f.step.kind==="predict-gate"?`Predict \xB7 ${f.step.label}`:`Step ${f.stepIndex+1} \xB7 ${f.step.label}`),ce&&(ce.innerHTML=V(f.caption)),U&&(U.hidden=!r),J){J.max=i.totalDuration.toFixed(3),J.value=f.t.toFixed(3);let M=i.totalDuration>0?f.t/i.totalDuration*100:0;J.style.setProperty("--ab-fill",`${M.toFixed(2)}%`)}Ce&&(Ce.textContent=`${Me(f.t)} / ${Me(i.totalDuration)}`),ke&&(ke.setAttribute("aria-pressed",String(w)),ke.textContent=w?"Pause":f.isComplete?"Replay":"Play"),Pe&&(Pe.disabled=f.stepIndex<=0&&f.localT<=.05),We&&(We.disabled=f.stepIndex>=i.count-1&&f.stepProgress>=1||P);for(let M=0;M<He.length;M++){let j=He[M],G=M===f.stepIndex,te=M<f.stepIndex,X=M>f.stepIndex;j.classList.toggle("is-active",G),j.classList.toggle("is-done",te),j.classList.toggle("is-future",X),j.setAttribute("aria-current",G?"step":"false")}for(let M=0;M<ze.length;M++)ze[M].classList.toggle("is-active",M===f.stepIndex),ze[M].classList.toggle("is-done",M<f.stepIndex);for(let M=0;M<he.length;M++)he[M].classList.toggle("is-active",M===f.stepIndex),he[M].classList.toggle("is-done",M<f.stepIndex),he[M].setAttribute("aria-current",M===f.stepIndex?"step":"false");return st(f),Z&&typeof a.renderDiagram=="function"&&(Z.innerHTML=a.renderDiagram(f,a)),f.stepIndex!==m&&(m=f.stepIndex,v.onStepChange?.(f.stepIndex,f.step,{...f,..._e(f)})),f}function K(){S&&(cancelAnimationFrame(S),S=0),F=0}function me(f){if(L||!w){K();return}let P=F?Math.min(.05,Math.max(0,(f-F)/1e3)):0;F=f;let M=oe(i,d),j=ee(d+P*l,0,i.totalDuration);if(!n&&M.step?.kind==="predict-gate"&&M.step.predict&&!A.has(M.step.id)&&j>=M.step.activeEnd){d=M.step.activeEnd,w=!1,h=!1;let te=Y();K(),Q(te);return}if($&&M.step&&j>=M.step.activeEnd){d=M.step.activeEnd,h=!0,Y(),K();return}d=j;let G=Y();if(G.isComplete){w=!1,h=!1,Y(),K(),Q(G);return}S=requestAnimationFrame(me)}function ue(){if(n||L)return;re(),ne("play");let f=oe(i,d);if(be(f)){ie?.querySelector(".ab-predict-choice")?.focus?.(),Q(f);return}d>=i.totalDuration-1e-4&&(A.clear(),d=0,m=-1),w=!0,h=!1;let P=Y();Q(P),K(),S=requestAnimationFrame(me)}function Se(){re(),w=!1,h=!1,K();let f=Y();Q(f)}function Xe(f){re();let P=ee(Number(f)||0,0,i.totalDuration);if(!n){let M=oe(i,P),j=Ve(M.stepIndex);j>=0&&(P=ge(i,j))}return d=P,Y()}function se(f,{settled:P=!1}={}){re(),w=!1,h=!1,K();let M=ee(Math.floor(Number(f)||0),0,Math.max(0,i.count-1)),j=Ve(M);j>=0&&(M=j,P=!0),d=P?ge(i,M):Ge(i,M);let G=Y();return Q(G),G}function lt(f){$=!!f,h=!1,!$&&w&&!S&&(S=requestAnimationFrame(me))}function Ye(){if(L||!$||!w)return!1;let f=oe(i,d);if(be(f))return w=!1,h=!1,Q(f),!1;if(f.stepIndex>=i.count-1){d=i.totalDuration,w=!1,h=!1,K();let j=Y();return Q(j),!1}let P=f.stepIndex+1;d=Ge(i,P),h=!1;let M=Y();return Q(M),K(),p?(d=ge(i,P),Y()):S=requestAnimationFrame(me),!0}function Ie(f,P,M=!1){let j=i.beats.find(R=>R.id===f);if(!j||!j.predict)return;let G=M?null:j.predict.choices.find(R=>R.id===P);if(!M&&!G)return;A.set(j.id,{choiceId:G?.id||null,isCorrect:!!G?.isCorrect,skipped:M});let te=Y();v.onPredict?.({boardId:a.id||c.id||"",stepId:j.id,choiceId:G?.id||"",isCorrect:!!G?.isCorrect,skipped:M,feedbackPlain:G?xe(G.feedback,{subject:C()}):""});let X=Math.min(i.count-1,j.index+1);if($){w=!0,M&&Ye();return}re(),x=setTimeout(()=>{if(x=0,!L&&X>j.index)if(p)se(X,{settled:!0});else{d=Ge(i,X),w=!0;let R=Y();Q(R),K(),S=requestAnimationFrame(me)}},M||p?0:650)}function Ue(f){if(s<=1||typeof c.makeVariant!="function")return b;re(),w=!1,h=!1,K(),A.clear(),b=(Math.floor(Number(f)||0)%s+s)%s,a=c.makeVariant(b),i=Ne(a.steps||[]),d=p?ge(i,0):0,m=-1,Re();let P=Y();return v.onVariantChange?.({boardId:a.id||c.id||"",variantIndex:b,variantCount:s,totalDuration:i.totalDuration}),Q(P),b}function Je(f){o=f==="text"?"text":"board",o==="text"&&(ne("text"),Se()),N&&(N.hidden=o!=="board"),_&&(_.hidden=o!=="text");for(let P of Ze)P.setAttribute("aria-pressed",String(P.dataset.abMode===o))}function Be(f){let P=Number(f);if(!(!Number.isFinite(P)||P<=0)){l=P;for(let M of De)M.setAttribute("aria-pressed",String(Number(M.dataset.abSpeed)===l));Fe&&(Fe.textContent=`${l}\xD7`,Fe.setAttribute("aria-label",`Playback speed ${l}\xD7`)),v.onSpeedChange?.(l)}}function dt(f){k=!!f,je&&je.classList.toggle("is-steps-expanded",k),we&&(we.setAttribute("aria-expanded",String(k)),we.textContent=k?"Hide steps \u25B4":`All ${Math.max(1,i.count)} steps \u25BE`)}let Ke=f=>{let P=f.target.closest("[data-ab-predict-choice]");if(P){Ie(P.dataset.abPredictStep,P.dataset.abPredictChoice,!1);return}let M=f.target.closest("[data-ab-predict-skip]");if(M){Ie(M.dataset.abPredictSkip,null,!0);return}if(f.target.closest("[data-ab-variant]")){Ue((b+1)%s);return}let j=f.target.closest("[data-ab-mode]");if(j){Je(j.dataset.abMode);return}let G=f.target.closest("[data-ab-speed]");if(G){Be(Number(G.dataset.abSpeed));return}if(f.target.closest("[data-ab-speed-cycle]")){let R=ye.indexOf(l),pe=ye[(R+1)%ye.length];Be(pe);return}if(f.target.closest("[data-ab-steps-toggle]")){dt(!k);return}if(f.target.closest("[data-ab-play]")){w?Se():ue();return}if(f.target.closest("[data-ab-prev]")){let R=oe(i,d),pe=R.localT>.35?R.stepIndex:Math.max(0,R.stepIndex-1);se(pe,{settled:p});return}if(f.target.closest("[data-ab-next]")){ne("step");let R=oe(i,d),pe=Math.min(i.count-1,R.stepIndex+1);se(pe,{settled:!0});return}if(f.target.closest("[data-ab-replay]")){re(),A.clear(),d=0,m=-1,p?Y():ue();return}if(f.target.closest("[data-ab-cc]")){r=!r,Te&&Te.setAttribute("aria-pressed",String(r)),Y();return}let te=f.target.closest("[data-ab-step]");if(te){ne("line"),se(Number(te.dataset.abStep),{settled:!0});return}let X=f.target.closest("[data-ab-tick]");if(X){ne("tick"),se(Number(X.dataset.abTick),{settled:!0});return}let ae=f.target.closest("[data-ab-pill]");ae&&(ne("pill"),se(Number(ae.dataset.abPill),{settled:!0}))},Qe=f=>{f.target===J&&(ne("scrub"),w=!1,h=!1,K(),Xe(Number(J.value)),Q())},et=f=>{if(f.target===J&&typeof J.setPointerCapture=="function")try{J.setPointerCapture(f.pointerId)}catch{}},Le=f=>{if(f.target===J&&typeof J.releasePointerCapture=="function")try{J.releasePointerCapture(f.pointerId)}catch{}},tt=f=>{if(f.target.closest?.("input, textarea, select")||o!=="board")return;let P=oe(i,d),M=be(P);if(M&&(f.key==="1"||f.key==="2"||f.key==="3")){let j=P.step.predict.choices[Number(f.key)-1];j&&(f.preventDefault(),Ie(P.step.id,j.id,!1));return}f.key===" "?(f.preventDefault(),M?ie?.querySelector(".ab-predict-choice")?.focus?.():w?Se():ue()):f.key==="ArrowRight"?(f.preventDefault(),M?ie?.querySelector(".ab-predict-choice")?.focus?.():(ne("step"),se(Math.min(i.count-1,P.stepIndex+1),{settled:!0}))):f.key==="ArrowLeft"?(f.preventDefault(),ne("step"),se(Math.max(0,P.stepIndex-1),{settled:!0})):(f.key==="r"||f.key==="R")&&(f.preventDefault(),re(),A.clear(),d=0,m=-1,p?Y():ue())};return y.addEventListener("click",Ke),y.addEventListener("input",Qe),y.addEventListener("pointerdown",et),y.addEventListener("pointerup",Le),y.addEventListener("pointercancel",Le),y.addEventListener("keydown",tt),Y(),w&&(S=requestAnimationFrame(me)),{root:y,get timeline(){return i},getTimeline:()=>i,seek:Xe,play:ue,pause:Se,setStep:se,setMode:Je,setSpeed:Be,setVariant:Ue,setVoiceSync:lt,advanceFromVoice:Ye,getActiveStepContext:()=>_e(),getPose:()=>oe(i,d),destroy(){L=!0,re(),K(),y.removeEventListener("click",Ke),y.removeEventListener("input",Qe),y.removeEventListener("pointerdown",et),y.removeEventListener("pointerup",Le),y.removeEventListener("pointercancel",Le),y.removeEventListener("keydown",tt)}}}var Gt=`/* engine/board.css \u2014 Quiet paper, loud proof: Byrne-coloured animated mathematical board.
   Honors KymMaths / Atlas tokens (--paper, --sheet, --ink, --muted, --faint, --proton, --electron, --neutron, --green),
   single filled primary button per card, >=44px touch targets, hover-gated states, and prefers-reduced-motion. */

:root,
:root[data-theme="light"] {
  --paper: #f6f4ec;
  --sheet: #fbfaf5;
  --surface: #fbfaf5;
  --ink: #1d2422;
  --muted: #5d6c66;
  --faint: rgba(29, 36, 34, 0.16);
  --proton: #c83e37;
  --moves: #c83e37;
  --electron: #1d5b8c;
  --given: #1d5b8c;
  --neutron: #8a6200;
  --stays: #8a6200;
  --stays-fill: #e5ad16;
  --green: #1e7a50;
  --proven: #1e7a50;
  --ab-font-scale: 1;
}

:root[data-theme="dark"] {
  --paper: #16181f;
  --sheet: #1e212b;
  --surface: #1e212b;
  --ink: #f1efe8;
  --muted: #a6a39a;
  --faint: rgba(241, 239, 232, 0.16);
  --proton: #ff7a70;
  --moves: #ff7a70;
  --electron: #78b7f7;
  --given: #78b7f7;
  --neutron: #f3c44d;
  --stays: #f3c44d;
  --stays-fill: #f3c44d;
  --green: #52d193;
  --proven: #52d193;
}

.ab-board {
  --ab-paper: var(--paper, #f6f4ec);
  --ab-surface: var(--surface, var(--sheet, #fbfaf5));
  --ab-ink: var(--ink, var(--strong, #1d2422));
  --ab-muted: var(--muted, #5d6c66);
  --ab-faint: var(--faint, rgba(29, 36, 34, 0.16));
  --ab-given: var(--given, var(--electron, #1d5b8c));
  --ab-moves: var(--moves, var(--proton, #c83e37));
  --ab-stays: var(--stays, var(--neutron, #8a6200));
  --ab-stays-fill: var(--stays-fill, #e5ad16);
  --ab-proven: var(--proven, var(--green, #1e7a50));
  --ab-serif: var(--serif, "New York", Georgia, "Times New Roman", serif);
  --ab-sans: var(--sans, -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif);
  --ab-mono: var(--mono, ui-monospace, SFMono-Regular, Menlo, monospace);

  container-type: inline-size;
  background: var(--ab-surface);
  color: var(--ab-ink);
  border: 1px solid var(--ab-faint);
  border-radius: 14px;
  padding: 18px;
  font-family: var(--ab-sans);
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
  outline: none;
}

.ab-board:focus-visible {
  box-shadow: 0 0 0 2px var(--ab-ink);
}

/* Compact inline misconception micro-board (Step 7 "See why it breaks") */
.ab-board.is-micro {
  padding: 12px 14px;
  border-left: 3px solid var(--ab-moves);
}

.ab-board.is-micro .ab-head {
  padding-bottom: 8px;
  gap: 8px 12px;
}

.ab-board.is-micro .ab-title {
  font-size: 17px;
}

.ab-board.is-micro .ab-prompt {
  display: none;
}

.ab-board.is-micro .ab-diagram-slot {
  min-height: 168px;
  padding: 4px;
}

.ab-board.is-micro .ab-diagram-slot svg {
  max-height: 210px;
}

.ab-board.is-micro .ab-transport-meta {
  display: none;
}

.ab-board *,
.ab-board *::before,
.ab-board *::after {
  box-sizing: border-box;
}

/* Header */
.ab-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ab-faint);
}

.ab-head-text {
  flex: 1 1 260px;
  min-width: 0;
}

.ab-kicker {
  display: inline-block;
  font: 600 11px/1.2 var(--ab-mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--ab-muted);
}

.ab-title {
  margin: 4px 0 0;
  font: 600 22px/1.24 var(--ab-serif);
  letter-spacing: -0.015em;
  color: var(--ab-ink);
}

.ab-prompt {
  margin: 6px 0 0;
  font: 400 16px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

/* Mode toggle (Play the board | Text solution) */
.ab-mode-bar {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-radius: 999px;
}

.ab-mode-btn {
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--ab-muted);
  font: 600 13px/1 var(--ab-sans);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.ab-mode-btn[aria-pressed="true"] {
  background: var(--ab-surface);
  color: var(--ab-ink);
  border-color: var(--ab-faint);
}

/* Stage grid */
.ab-stage-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 16px;
}

@container (min-width: 800px) {
  .ab-stage-grid.has-diagram {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: stretch;
  }
}

.ab-diagram-card,
.ab-steps-card {
  display: flex;
  flex-direction: column;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-radius: 10px;
  padding: 14px;
  min-width: 0;
}

.ab-diagram-head,
.ab-steps-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.ab-key {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font: 500 11.5px/1.2 var(--ab-sans);
  color: var(--ab-muted);
}

.ab-key-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ab-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  display: inline-block;
}

.ab-dot-given { background: var(--ab-given); }
.ab-dot-moves { background: var(--ab-moves); }
.ab-dot-stays { background: var(--ab-stays-fill); border: 1px solid var(--ab-ink); }
.ab-dot-proven { background: var(--ab-proven); }

.ab-diagram-slot {
  flex: 1 1 auto;
  display: grid;
  place-items: center;
  min-height: 220px;
  background: var(--ab-surface);
  border: 1px solid var(--ab-faint);
  border-radius: 8px;
  padding: 8px;
  overflow: hidden;
}

.ab-diagram-slot svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 310px;
}

.ab-step-counter {
  font: 600 12px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ab-muted);
}

.ab-steps-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.ab-steps-toggle,
.ab-speed-cycle,
.ab-step-pills {
  display: none;
}

.ab-step-pills {
  align-items: center;
  gap: 6px;
}

.ab-step-pill {
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid var(--ab-faint);
  background: var(--ab-surface);
  color: var(--ab-muted);
  font: 600 13px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: transform 100ms ease;
}

.ab-step-pill.is-done {
  border-color: var(--ab-proven);
  color: var(--ab-proven);
}

.ab-step-pill.is-active {
  background: var(--ab-ink);
  border-color: var(--ab-ink);
  color: var(--ab-surface);
}

.ab-step-pill.is-mistake.is-active {
  background: var(--ab-stays-fill);
  border-color: var(--ab-ink);
  color: var(--ab-ink);
}

.ab-steps-toggle {
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--ab-faint);
  border-radius: 999px;
  background: var(--ab-surface);
  color: var(--ab-ink);
  font: 600 12px/1 var(--ab-sans);
  cursor: pointer;
}

/* Stacked Byrne derivation lines */
.ab-lines {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-line {
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  text-align: left;
  padding: 10px 12px;
  background: var(--ab-surface);
  color: var(--ab-ink);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition: opacity 180ms ease, border-color 180ms ease, transform 180ms ease;
}

.ab-line.is-future {
  opacity: 0.32;
}

.ab-line.is-done {
  opacity: 0.86;
  border-left-color: var(--ab-proven);
}

.ab-line.is-active {
  opacity: 1;
  border-color: var(--ab-ink);
  border-left: 3px solid var(--ab-moves);
}

.ab-line.is-mistake.is-active,
.ab-line.is-mistake.is-done {
  border-left-color: var(--ab-stays-fill);
}

.ab-line-num {
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  display: inline-grid;
  place-items: center;
  border-radius: 5px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  font: 600 11px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ab-muted);
}

.ab-line.is-active .ab-line-num {
  background: var(--ab-ink);
  border-color: var(--ab-ink);
  color: var(--ab-surface);
}

.ab-line-body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ab-line-label {
  font: 600 12.5px/1.25 var(--ab-sans);
  color: var(--ab-muted);
}

.ab-line.is-active .ab-line-label {
  color: var(--ab-ink);
}

.ab-math-line {
  display: block;
  font: 500 19px/1.4 var(--ab-serif);
  color: var(--ab-ink);
  font-variant-numeric: lining-nums tabular-nums;
  word-break: break-word;
}

.ab-line-reason {
  display: block;
  font: 400 13.5px/1.4 var(--ab-serif);
  color: var(--ab-muted);
}

/* Byrne semantic inks & stacked math typography */
.ab-byrne-given { color: var(--ab-given); font-weight: 600; }
.ab-byrne-moves { color: var(--ab-moves); font-weight: 600; }
.ab-byrne-stays { color: var(--ab-stays); font-weight: 600; }
.ab-byrne-proven { color: var(--ab-proven); font-weight: 600; }

.ab-frac {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  vertical-align: middle;
  margin: 0 3px;
  line-height: 1.1;
  font-size: 0.88em;
}

.ab-num {
  padding: 0 4px 2px;
  border-bottom: 1.5px solid currentColor;
}

.ab-den {
  padding: 2px 4px 0;
}

.ab-sqrt {
  display: inline-flex;
  align-items: baseline;
}

.ab-sqrt-sign {
  font-size: 1.05em;
  margin-right: 1px;
}

.ab-text {
  font-family: var(--ab-sans);
  font-size: 0.86em;
  font-weight: 500;
}

.ab-mid {
  margin: 0 3px;
  color: var(--ab-muted);
}

.ab-xarrow {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  vertical-align: middle;
  margin: 0 5px;
  line-height: 0.95;
}

.ab-xarrow-lbl {
  font-family: var(--ab-mono);
  font-size: 0.65em;
  margin-bottom: -2px;
}

.ab-xarrow-sym {
  font-size: 0.95em;
}

.ab-eq-arrow .ab-xarrow-sym {
  font-size: 1.05em;
  letter-spacing: -0.02em;
}

.ab-rad {
  border-top: 1.5px solid currentColor;
  padding: 0 3px;
}

.ab-sup,
.ab-sub {
  font-size: 0.72em;
  line-height: 0;
}

.ab-charge {
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-left: 1px;
}

/* Live synced caption strip */
.ab-caption-bar {
  margin-top: 14px;
  padding: 12px 14px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid var(--ab-given);
  border-radius: 8px;
}

.ab-caption-step {
  display: block;
  font: 600 11px/1.2 var(--ab-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ab-muted);
  margin-bottom: 4px;
}

.ab-caption-text {
  margin: 0;
  font: 400 16px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

/* Transport controls */
.ab-transport {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--ab-faint);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-transport-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ab-transport-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* The single filled primary button on the board */
.ab-play-btn {
  min-height: 44px;
  min-width: 84px;
  padding: 0 16px;
  border: 1.5px solid var(--ab-ink);
  border-radius: 999px;
  background: var(--ab-ink);
  color: var(--ab-surface);
  font: 600 13.5px/1 var(--ab-sans);
  cursor: pointer;
  transition: opacity 140ms ease, transform 120ms ease;
}

.ab-ctl-btn {
  min-height: 44px;
  min-width: 44px;
  padding: 0 12px;
  border: 1px solid var(--ab-faint);
  border-radius: 999px;
  background: var(--ab-paper);
  color: var(--ab-ink);
  font: 600 13px/1 var(--ab-sans);
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease;
}

.ab-ctl-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.ab-cc-btn[aria-pressed="true"] {
  border-color: var(--ab-ink);
  background: var(--ab-surface);
}

/* Scrubber + step markers */
.ab-scrub-wrap {
  position: relative;
  flex: 1 1 180px;
  min-width: 140px;
  height: 44px;
  display: flex;
  align-items: center;
}

.ab-ticks {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 4px;
  height: 12px;
  pointer-events: none;
}

.ab-tick {
  position: absolute;
  top: 0;
  width: 10px;
  height: 10px;
  transform: translateX(-50%);
  padding: 0;
  border-radius: 999px;
  border: 1.5px solid var(--ab-muted);
  background: var(--ab-surface);
  pointer-events: auto;
  cursor: pointer;
}

/* Generous 44\xD744px invisible tap target around each step tick for iPad finger & Apple Pencil */
.ab-tick::after {
  content: "";
  position: absolute;
  inset: -17px;
}

.ab-tick.is-done {
  border-color: var(--ab-proven);
  background: var(--ab-proven);
}

.ab-tick.is-active {
  border-color: var(--ab-moves);
  background: var(--ab-moves);
}

.ab-scrub {
  width: 100%;
  margin: 12px 0 0;
  accent-color: var(--ab-ink);
  touch-action: none;
  cursor: pointer;
}

.ab-time {
  font: 600 12px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  color: var(--ab-muted);
  min-width: 78px;
  text-align: right;
}

/* Speed selector */
.ab-speed-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ab-speed-label {
  font: 600 11px/1 var(--ab-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ab-muted);
  margin-right: 4px;
}

.ab-speed-opt {
  min-height: 44px;
  min-width: 44px;
  padding: 0 8px;
  border: 1px solid var(--ab-faint);
  border-radius: 8px;
  background: var(--ab-paper);
  color: var(--ab-muted);
  font: 600 12px/1 var(--ab-mono);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}

.ab-speed-opt[aria-pressed="true"] {
  border-color: var(--ab-ink);
  background: var(--ab-surface);
  color: var(--ab-ink);
}

/* Text solution pane */
.ab-text-pane {
  margin-top: 16px;
}

.ab-text-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-text-step {
  padding: 12px 14px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid var(--ab-given);
  border-radius: 8px;
}

.ab-text-step.is-answer {
  border-left-color: var(--ab-proven);
}

.ab-text-step.is-mistake {
  border-left-color: var(--ab-stays-fill);
}

.ab-text-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 4px;
}

.ab-step-badge {
  font: 600 11px/1 var(--ab-mono);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ab-muted);
}

.ab-text-label {
  font: 600 14px/1.3 var(--ab-sans);
  color: var(--ab-ink);
}

.ab-text-reason {
  margin: 4px 0 0;
  font: 400 15px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

.ab-sayback {
  margin-top: 14px;
  padding: 12px 14px;
  background: var(--ab-surface);
  border: 1px solid var(--ab-ink);
  border-radius: 8px;
}

.ab-sayback p {
  margin: 4px 0 0;
  font: italic 16px/1.45 var(--ab-serif);
  color: var(--ab-ink);
}

@media (hover: hover) and (pointer: fine) {
  .ab-play-btn:hover { opacity: 0.9; }
  .ab-ctl-btn:hover:not(:disabled),
  .ab-speed-opt:hover,
  .ab-steps-toggle:hover,
  .ab-step-pill:hover,
  .ab-line:hover { border-color: var(--ab-ink); }
  .ab-mode-btn:hover { color: var(--ab-ink); }
}

.ab-play-btn:active,
.ab-ctl-btn:active:not(:disabled),
.ab-step-pill:active,
.ab-steps-toggle:active {
  transform: scale(0.97);
}

/* iPad Landscape (e.g. 1180x820) compact vertical pacing so the full 2-column spread + transport fits in 820px height */
@media (min-width: 840px) and (max-height: 860px) {
  .ab-board {
    padding: 14px 16px;
  }
  .ab-head {
    padding-bottom: 10px;
  }
  .ab-stage-grid {
    margin-top: 10px;
    gap: 12px;
  }
  .ab-diagram-card,
  .ab-steps-card {
    padding: 10px 12px;
  }
  .ab-lines {
    gap: 5px;
  }
  .ab-line {
    padding: 7px 10px;
  }
  .ab-line:not(.is-active) .ab-line-reason {
    display: none;
  }
  .ab-math-line {
    font-size: 17.5px;
    line-height: 1.3;
  }
  .ab-caption-bar {
    margin-top: 10px;
    padding: 9px 12px;
  }
  .ab-caption-text {
    font-size: 15px;
  }
  .ab-transport {
    margin-top: 10px;
    padding-top: 10px;
    gap: 6px;
  }
}

/* iPad Reading Column, iPad Portrait (820x1180 / 744x1133) & 50% Split View (540px - 799px):
   Large full-width diagram, 1-tap numbered step pill ribbon, active Byrne spotlight + drawer, single-row iPad dock. */
@container (min-width: 540px) and (max-width: 799px) {
  .ab-head {
    gap: 10px 14px;
    padding-bottom: 12px;
  }

  .ab-title {
    font-size: 21px;
  }

  .ab-prompt {
    font-size: 15px;
  }

  .ab-stage-grid {
    gap: 12px;
    margin-top: 12px;
  }

  .ab-diagram-card {
    background: transparent;
    border: 0;
    padding: 0;
    gap: 8px;
  }

  .ab-diagram-head {
    order: 2;
    margin: 0;
    justify-content: center;
  }

  .ab-diagram-head .ab-kicker {
    display: none;
  }

  .ab-diagram-slot {
    order: 1;
    min-height: 220px;
    padding: 6px 10px;
  }

  .ab-diagram-slot svg {
    max-height: 270px;
  }

  .ab-steps-card {
    padding: 10px 12px;
    gap: 8px;
  }

  .ab-steps-head {
    margin-bottom: 2px;
    gap: 8px;
  }

  .ab-steps-head .ab-kicker,
  .ab-step-counter {
    display: none;
  }

  .ab-step-pills {
    display: inline-flex;
    flex-wrap: wrap;
  }

  .ab-steps-toggle {
    display: inline-flex;
    align-items: center;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line:not(.is-active) {
    display: none;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line.is-active .ab-line-reason {
    display: none;
  }

  .ab-caption-bar {
    margin-top: 10px;
    padding: 10px 12px;
  }

  .ab-caption-step {
    display: none;
  }

  .ab-transport {
    margin-top: 12px;
    padding-top: 10px;
    gap: 0;
  }

  .ab-transport-main {
    flex-wrap: nowrap;
    gap: 5px;
  }

  .ab-play-btn {
    min-width: 68px;
    padding: 0 12px;
  }

  .ab-ctl-btn[data-ab-prev],
  .ab-ctl-btn[data-ab-next] {
    padding: 0;
  }

  .ab-speed-cycle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 48px;
    padding: 0 6px;
    font-family: var(--ab-mono);
    font-variant-numeric: tabular-nums;
    font-size: 12px;
  }

  .ab-replay-btn {
    padding: 0 10px;
    font-size: 12.5px;
  }

  .ab-scrub-wrap {
    flex: 1 1 140px;
    min-width: 112px;
  }

  .ab-time {
    min-width: 68px;
    font-size: 11.5px;
  }

  .ab-transport-meta {
    display: none;
  }
}

/* Compact mobile & iPad Slide Over theater layout (< 540px):
   Keeps header, full-width diagram, active Byrne step + caption, and scrub/play controls above the fold on 390x844. */
@media (max-width: 539px) {
  .ab-board {
    padding: 10px;
    border-radius: 12px;
  }
}

@container (max-width: 539px) {
  .ab-head {
    gap: 8px;
    padding-bottom: 8px;
  }

  .ab-title {
    font-size: 18px;
    line-height: 1.2;
  }

  .ab-prompt {
    display: none;
  }

  .ab-mode-bar {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .ab-mode-btn {
    width: 100%;
    padding: 0 10px;
    font-size: 13px;
  }

  .ab-stage-grid {
    gap: 8px;
    margin-top: 8px;
  }

  /* Remove nested double-box chrome so the SVG spans full mobile width */
  .ab-diagram-card {
    background: transparent;
    border: 0;
    padding: 0;
    gap: 5px;
  }

  .ab-diagram-head {
    order: 2;
    margin: 0;
    justify-content: flex-start;
  }

  .ab-diagram-head .ab-kicker {
    display: none;
  }

  .ab-key {
    gap: 4px 10px;
    font-size: 11px;
  }

  .ab-diagram-slot {
    order: 1;
    min-height: 168px;
    padding: 2px 4px;
  }

  .ab-diagram-slot svg {
    max-height: 196px;
  }

  /* Focused active-step card with expandable "All N steps" drawer */
  .ab-steps-card {
    padding: 6px 10px 8px;
    gap: 4px;
  }

  .ab-steps-head {
    margin-bottom: 2px;
  }

  .ab-steps-toggle {
    display: inline-flex;
    align-items: center;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line:not(.is-active) {
    display: none;
  }

  .ab-steps-card:not(.is-steps-expanded) .ab-line.is-active .ab-line-reason {
    display: none;
  }

  .ab-line {
    padding: 7px 10px;
    gap: 8px;
  }

  .ab-line-label {
    font-size: 12px;
  }

  .ab-math-line {
    font-size: 17px;
    line-height: 1.3;
  }

  /* Tight live caption bar directly beneath the active Byrne equation */
  .ab-caption-bar {
    margin-top: 6px;
    padding: 7px 10px;
  }

  .ab-caption-step {
    display: none;
  }

  .ab-caption-text {
    font-size: 14px;
    line-height: 1.38;
  }

  /* Thumb-friendly two-row dock: Scrubber row on top, single balanced action row below */
  .ab-transport {
    margin-top: 8px;
    padding-top: 6px;
    gap: 4px;
  }

  .ab-transport-main {
    display: grid;
    grid-template-columns: minmax(76px, 1fr) 44px 44px 54px auto;
    grid-template-areas:
      "scrub scrub scrub scrub time"
      "play  prev  next  speed replay";
    align-items: center;
    gap: 6px;
  }

  .ab-scrub-wrap {
    grid-area: scrub;
    min-width: 0;
    height: 44px;
  }

  .ab-time {
    grid-area: time;
    min-width: 0;
    font-size: 11px;
    white-space: nowrap;
  }

  .ab-play-btn {
    grid-area: play;
    min-width: 0;
    width: 100%;
    padding: 0 12px;
  }

  .ab-ctl-btn[data-ab-prev] {
    grid-area: prev;
    padding: 0;
  }

  .ab-ctl-btn[data-ab-next] {
    grid-area: next;
    padding: 0;
  }

  .ab-speed-cycle {
    grid-area: speed;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 6px;
    font-family: var(--ab-mono);
    font-variant-numeric: tabular-nums;
    font-size: 12px;
  }

  .ab-replay-btn {
    grid-area: replay;
    padding: 0 10px;
    font-size: 12.5px;
  }

  .ab-transport-meta {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ab-line,
  .ab-play-btn,
  .ab-ctl-btn,
  .ab-mode-btn,
  .ab-predict-choice {
    transition: none;
  }
}

/* Head action cluster (New numbers + mode switch) */
.ab-head-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ab-variant-btn {
  min-height: 44px;
  padding: 0 12px;
  font: 600 calc(13px * var(--ab-font-scale, 1))/1 var(--ab-sans);
  border-radius: 999px;
  border: 1px solid var(--ab-faint);
  background: var(--ab-paper);
  color: var(--ab-ink);
  white-space: nowrap;
}

/* Dynamic Type scaling on reading & math typography */
.ab-title {
  font-size: calc(22px * var(--ab-font-scale, 1));
}

.ab-prompt {
  font-size: calc(16px * var(--ab-font-scale, 1));
}

.ab-caption-text {
  font-size: calc(15px * var(--ab-font-scale, 1));
}

.ab-math-line {
  font-size: calc(19px * var(--ab-font-scale, 1));
}

.ab-line-label {
  font-size: calc(12.5px * var(--ab-font-scale, 1));
}

.ab-line-reason {
  font-size: calc(13.5px * var(--ab-font-scale, 1));
}

/* iPad WKWebView gesture coexistence: vertical page scroll on cards, isolated horizontal drag on scrubber */
.ab-diagram-card,
.ab-steps-card {
  touch-action: pan-y;
}

.ab-scrub-wrap,
.ab-scrub {
  touch-action: none;
}

/* Predict-Then-Play active retrieval gate */
.ab-predict-slot {
  margin-top: 12px;
}

.ab-predict-card {
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  border-left: 3px solid var(--ab-stays-fill);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-predict-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ab-predict-prompt {
  margin: 0;
  font: 600 calc(16px * var(--ab-font-scale, 1))/1.38 var(--ab-serif);
  color: var(--ab-ink);
}

.ab-predict-choices {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ab-predict-choice {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1.5px solid var(--ab-faint);
  background: var(--ab-surface);
  color: var(--ab-ink);
  font: 500 calc(14px * var(--ab-font-scale, 1))/1.25 var(--ab-sans);
  text-align: left;
  cursor: pointer;
  transition: border-color 140ms ease, background-color 140ms ease, transform 120ms ease;
}

.ab-predict-choice.ab-role-given { border-color: color-mix(in srgb, var(--ab-given) 45%, var(--ab-faint)); }
.ab-predict-choice.ab-role-moves { border-color: color-mix(in srgb, var(--ab-moves) 45%, var(--ab-faint)); }
.ab-predict-choice.ab-role-stays { border-color: color-mix(in srgb, var(--ab-stays) 55%, var(--ab-faint)); }
.ab-predict-choice.ab-role-proven { border-color: color-mix(in srgb, var(--ab-proven) 45%, var(--ab-faint)); }

@media (hover: hover) and (pointer: fine) {
  .ab-predict-choice:hover {
    border-color: var(--ab-ink);
    background: var(--ab-paper);
  }
  .ab-variant-btn:hover {
    border-color: var(--ab-ink);
  }
}

.ab-predict-choice:active {
  transform: scale(0.985);
}

.ab-predict-choice.is-chosen-right,
.ab-predict-choice.is-reveal-right {
  border-color: var(--ab-proven);
  background: color-mix(in srgb, var(--ab-proven) 12%, var(--ab-surface));
}

.ab-predict-choice.is-chosen-wrong {
  border-color: var(--ab-stays);
  background: color-mix(in srgb, var(--ab-stays-fill) 16%, var(--ab-surface));
}

.ab-predict-key {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
  font: 600 11px/1 var(--ab-mono);
  color: var(--ab-muted);
  flex: 0 0 auto;
}

.ab-predict-feedback {
  margin: 0;
  font: 500 calc(14px * var(--ab-font-scale, 1))/1.42 var(--ab-sans);
  color: var(--ab-ink);
}

.ab-predict-feedback.is-right {
  color: var(--ab-proven);
}

.ab-predict-feedback.is-nudge {
  color: var(--ab-stays);
}

.ab-predict-skip {
  min-height: 44px;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: var(--ab-muted);
  font: 500 12.5px/1 var(--ab-sans);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.ab-text-predict {
  margin-top: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--ab-paper);
  border: 1px solid var(--ab-faint);
}

.ab-text-predict summary {
  cursor: pointer;
  font: 600 13px/1.3 var(--ab-sans);
  color: var(--ab-given);
}

.ab-line.is-predict .ab-line-num,
.ab-step-pill.is-predict {
  border-color: var(--ab-stays-fill);
}
`;var t=Object.freeze({ink:"var(--ab-ink, #1d2422)",muted:"var(--ab-muted, #5d6c66)",faint:"var(--ab-faint, rgba(29,36,34,0.18))",given:"var(--ab-given, #1d5b8c)",moves:"var(--ab-moves, #c83e37)",stays:"var(--ab-stays-fill, #e5ad16)",staysText:"var(--ab-stays, #8a6200)",proven:"var(--ab-proven, #1e7a50)",surf:"var(--ab-surface, #fbfaf5)",paper:"var(--ab-paper, #f6f4ec)"}),mt={given:t.given,blue:t.given,moves:t.moves,red:t.moves,stays:t.stays,amber:t.stays,yellow:t.stays,proven:t.proven,green:t.proven,ink:t.ink,muted:t.muted},T=(e,c=t.given)=>mt[String(e||"").toLowerCase()]||c,ve=e=>{if(typeof e!="number"||!Number.isFinite(e))return String(e??"");let c=Math.abs(e-Math.round(e))<1e-9?Math.round(e):Number(e.toFixed(2));return c<0?`\u2212${Math.abs(c)}`:String(c)},g=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),I=`paint-order:stroke;stroke:${t.surf};stroke-width:5px;stroke-linejoin:round`;function q(e,c,v,s,b=[],a=""){let i=s?`<text x="18" y="22" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" letter-spacing="0.8" fill="${t.muted}">${g(s)}</text>`:"",p=18,n=(b||[]).map(o=>{let l=T(o.role,t.ink),r=Math.max(82,Math.min(e-p-16,String(o.text||"").length*7.2+24)),$=`<rect x="${p}" y="31" width="${r.toFixed(0)}" height="23" rx="11.5" fill="none" stroke="${l}" stroke-width="1.5"/><text x="${(p+r/2).toFixed(1)}" y="46.5" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${o.role==="stays"?t.ink:l}">${g(o.text)}</text>`;return p+=r+8,$}).join("");return`<svg viewBox="0 0 ${e} ${c}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${g(v)}">${i}${n}${a}</svg>`}function ft(e={},c={eased:1}){let a=B(c?.eased??1),i=e.min??-10,p=e.max??10,n=m=>34+(m-i)/Math.max(1e-6,p-i)*372,o=e.ticks||[i,Math.round((i+p)/2),p],l=new Set(e.highlightTicks||[0]),r=o.map(m=>{let S=n(m),F=l.has(m),x=m===e.provenTick?t.proven:m===e.movesTick?t.moves:F?t.ink:t.muted;return`<line x1="${S.toFixed(1)}" y1="${158-(F?8:5)}" x2="${S.toFixed(1)}" y2="${158+(F?8:5)}" stroke="${F?t.ink:t.muted}" stroke-width="${F?2:1.2}"/><text x="${S.toFixed(1)}" y="182" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="${F?700:500}" fill="${x}" style="${I}">${m>0&&e.plusSign?`+${ve(m)}`:ve(m)}</text>`}).join(""),$="";if(e.ray){let m=n(e.ray.from),S=W(m,e.ray.dir>0?416:24,a),F=T(e.ray.role,t.moves);$=`<line x1="${m.toFixed(1)}" y1="136" x2="${S.toFixed(1)}" y2="136" stroke="${F}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${m.toFixed(1)}" cy="136" r="6" fill="${e.ray.closed?F:t.surf}" stroke="${F}" stroke-width="2.2"/>`}let h=(e.hops||[]).map((m,S,F)=>{let x=B(a*F.length-S);if(x<=.01)return"";let L=n(m.from),A=n(m.to),y=(L+A)/2,u=T(m.role,t.moves);return`<path d="M ${L.toFixed(1)} 150 Q ${y.toFixed(1)} 120 ${A.toFixed(1)} 150" fill="none" stroke="${u}" stroke-width="2.2" opacity="${(.3+.7*x).toFixed(2)}"/>`+(m.label?`<text x="${y.toFixed(1)}" y="128" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${u}" opacity="${x.toFixed(2)}">${g(m.label)}</text>`:"")}).join(""),k="";if(e.arrow){let m=n(e.arrow.origin??0),S=W(e.arrow.fromLen??e.arrow.len??0,e.arrow.len??0,a),F=W(e.arrow.fromDeg??e.arrow.deg??0,e.arrow.deg??0,a),x=F*Math.PI/180,L=Math.abs(S)*(372/Math.max(1e-6,p-i)),A=m+Math.cos(x)*L,y=158-Math.sin(x)*L,u=T(e.arrow.role,t.given),C=10,E=A-C*Math.cos(x-.42),N=y+C*Math.sin(x-.42),_=A-C*Math.cos(x+.42),Z=y+C*Math.sin(x+.42),O=L,U="";if(e.arrow.showArcs&&O>12){let de=B(F/180),ce=B((F-180)/180);de>.02&&(U+=`<path d="M ${(m+O).toFixed(1)} 158 A ${O.toFixed(1)} ${O.toFixed(1)} 0 0 0 ${(m+O*Math.cos(Math.PI*de)).toFixed(1)} ${(158-O*Math.sin(Math.PI*de)).toFixed(1)}" fill="none" stroke="${t.moves}" stroke-width="2" stroke-dasharray="5 3"/>`),ce>.02&&(U+=`<path d="M ${(m-O).toFixed(1)} 158 A ${O.toFixed(1)} ${O.toFixed(1)} 0 0 0 ${(m+O*Math.cos(Math.PI+Math.PI*ce)).toFixed(1)} ${(158-O*Math.sin(Math.PI+Math.PI*ce)).toFixed(1)}" fill="none" stroke="${t.moves}" stroke-width="2" stroke-dasharray="5 3"/>`)}k=`${U}<line x1="${m.toFixed(1)}" y1="158" x2="${A.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${u}" stroke-width="4" stroke-linecap="round"/><polygon points="${A.toFixed(1)},${y.toFixed(1)} ${E.toFixed(1)},${N.toFixed(1)} ${_.toFixed(1)},${Z.toFixed(1)}" fill="${u}"/><circle cx="${m.toFixed(1)}" cy="158" r="4.5" fill="${t.ink}"/>`}let d=(e.points||[]).map(m=>{let S=n(W(m.from??m.at,m.at,a)),F=T(m.role,t.given),x=158-(e.hops?.length||e.ray?34:16);return`<circle cx="${S.toFixed(1)}" cy="158" r="6.5" fill="${F}" stroke="${t.surf}" stroke-width="1.8"/>`+(m.label?`<text x="${S.toFixed(1)}" y="${x}" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${F}" style="${I}">${g(m.label)}</text>`:"")}).join(""),z=`${e.note?`<rect x="18" y="64" width="404" height="32" rx="8" fill="none" stroke="${T(e.noteRole,t.stays)}" stroke-width="1.5" stroke-dasharray="5 3"/><text x="220" y="84" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" fill="${t.ink}">${g(e.note)}</text>`:""}<line x1="24" y1="158" x2="416" y2="158" stroke="${t.ink}" stroke-width="2"/>${r}${$}${h}${k}${d}`;return q(440,260,e.ariaLabel||"Number line diagram",e.banner,e.badges,z)}function $t(e={},c={eased:1}){let b=B(c?.eased??1),a=e.nodes||[],i=e.edges||[],p=new Map(a.map(r=>[r.id,r])),n=i.map(r=>{let $=p.get(r.from),h=p.get(r.to);if(!$||!h)return"";let k=r.animate?b:r.visible===!1?0:1;return k<=.01?"":`<line x1="${$.x}" y1="${$.y}" x2="${W($.x,h.x,k).toFixed(1)}" y2="${W($.y,h.y,k).toFixed(1)}" stroke="${t.ink}" stroke-width="2"/>`}).join(""),o=a.map(r=>{let $=r.animate?b:r.visible===!1?0:1;if($<=.01)return"";let h=r.prime?19:21,k=r.prime?t.proven:T(r.role,t.given),d=r.prime?`<circle cx="${r.x}" cy="${r.y}" r="${h+4}" fill="none" stroke="${t.proven}" stroke-width="1.4" stroke-dasharray="3 2" opacity="${$.toFixed(2)}"/>`:"";return`<g opacity="${$.toFixed(2)}">${d}<circle cx="${r.x}" cy="${r.y}" r="${h}" fill="${t.surf}" stroke="${k}" stroke-width="${r.active?2.8:2.1}"/><text x="${r.x}" y="${r.y+5}" text-anchor="middle" font-family="Georgia, serif" font-size="15.5" font-weight="700" fill="${r.prime?t.proven:t.ink}">${g(r.label)}</text></g>`}).join(""),l=e.callout?`<g opacity="${b.toFixed(2)}"><rect x="18" y="180" width="154" height="76" rx="8" fill="${t.surf}" stroke="${T(e.callout.role,t.proven)}" stroke-width="1.8"/><text x="95" y="201" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${T(e.callout.role,t.proven)}">${g(e.callout.kicker||"CHECK")}</text><text x="95" y="223" text-anchor="middle" font-family="Georgia, serif" font-size="14.5" font-weight="700" fill="${t.ink}">${g(e.callout.main)}</text><text x="95" y="242" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.muted}">${g(e.callout.sub||"")}</text></g>`:"";return q(440,276,e.ariaLabel||"Factor tree diagram",e.banner,e.badges,`${n}${o}${l}`)}function ht(e){let c=2166136261;for(let v=0;v<e.length;v++)c^=e.charCodeAt(v),c=Math.imul(c,16777619);return(c>>>0).toString(36)}function ut(e={},c={eased:1}){let b=B(c?.eased??1),a=166,i=250,p=148,n=68,o=`ab-v-clip-${ht(`${e.clipId||""}|${e.labelA||""}|${e.labelB||""}|${e.onlyA??""}|${e.both??""}|${e.onlyB??""}`)}`,l=e.highlight==="both"||e.highlight==="union",r=e.highlight==="left"||e.highlight==="union",$=e.highlight==="right"||e.highlight==="union",h=[r?`<circle cx="${a}" cy="${p}" r="${n}" fill="${t.given}" opacity="${(.14*b).toFixed(2)}"/>`:"",$?`<circle cx="${i}" cy="${p}" r="${n}" fill="${t.moves}" opacity="${(.14*b).toFixed(2)}"/>`:"",l?`<clipPath id="${o}"><circle cx="${a}" cy="${p}" r="${n}"/></clipPath><circle cx="${i}" cy="${p}" r="${n}" clip-path="url(#${o})" fill="${T(e.bothRole,t.proven)}" opacity="${(.24*b).toFixed(2)}"/>`:""].join(""),k=String(e.both??""),d=k.length>4?12.5:k.length>2?15:18,w=`
    <rect x="28" y="60" width="384" height="178" rx="10" fill="none" stroke="${t.faint}" stroke-width="1.5"/>
    ${e.universalLabel?`<text x="398" y="224" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${t.muted}">${g(e.universalLabel)}</text>`:""}
    ${h}
    <circle cx="${a}" cy="${p}" r="${n}" fill="none" stroke="${t.given}" stroke-width="2.4"/>
    <circle cx="${i}" cy="${p}" r="${n}" fill="none" stroke="${t.moves}" stroke-width="2.4"/>
    <text x="${a-44}" y="${p-74}" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${t.given}">${g(e.labelA||"Set A")}</text>
    <text x="${i+44}" y="${p-74}" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${t.moves}">${g(e.labelB||"Set B")}</text>
    <text x="${a-32}" y="${p+5}" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="700" fill="${t.given}">${g(e.onlyA??"")}</text>
    <text x="${(a+i)/2}" y="${p+2}" text-anchor="middle" font-family="Georgia, serif" font-size="${d}" font-weight="700" fill="${T(e.bothRole,t.proven)}" style="${I}">${g(k)}</text>
    ${e.bothSub?`<text x="${(a+i)/2}" y="${p+22}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${T(e.bothRole,t.proven)}">${g(e.bothSub)}</text>`:""}
    <text x="${i+32}" y="${p+5}" text-anchor="middle" font-family="Georgia, serif" font-size="19" font-weight="700" fill="${t.moves}">${g(e.onlyB??"")}</text>
    ${e.outside!=null?`<text x="44" y="224" font-family="ui-monospace, monospace" font-size="11.5" font-weight="600" fill="${t.muted}">Outside: ${g(e.outside)}</text>`:""}
  `;return q(440,264,e.ariaLabel||"Venn diagram",e.banner,e.badges,w)}function yt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.bars||[],i=e.badges?.length?74:52,p=a.length>2?56:74,n=112,o=304,l=a.map((r,$)=>{let h=i+$*p,k=34,d=r.segments||[],w=d.reduce((x,L)=>x+Math.max(.01,L.weight??1),0),z=(r.scale??1)*o,m=n,S=d.map((x,L)=>{let A=(x.weight??1)/w*z,y=x.animate?W(0,A,b):A,u=T(x.role,t.given),C=x.muted?.08:x.active?.28:.16,E=y<46?10:y<68?11.5:13,N=`<rect x="${m.toFixed(1)}" y="${h}" width="${Math.max(1,y).toFixed(1)}" height="${k}" rx="3" fill="${u}" fill-opacity="${C}" stroke="${u}" stroke-width="${x.active?2.4:1.7}"/>`+(y>22&&x.label?`<text x="${(m+y/2).toFixed(1)}" y="${h+21}" text-anchor="middle" font-family="Georgia, serif" font-size="${E}" font-weight="700" fill="${t.ink}" style="${I}">${g(x.label)}</text>`:""),_="";if(x.subdivide>1)for(let Z=1;Z<x.subdivide;Z++){let O=m+y*Z/x.subdivide;_+=`<line x1="${O.toFixed(1)}" y1="${h}" x2="${O.toFixed(1)}" y2="${h+k}" stroke="${t.moves}" stroke-width="1.4" stroke-dasharray="3 2" opacity="${b.toFixed(2)}"/>`}return m+=A,N+_}).join(""),F=r.totalLabel?`<text x="${(n+z/2).toFixed(1)}" y="${h+k+16}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${T(r.totalRole,t.muted)}">${g(r.totalLabel)}</text>`:"";return`<text x="${n-10}" y="${h+21}" text-anchor="end" font-family="Georgia, serif" font-size="12" font-weight="700" fill="${t.ink}">${g(r.label||"")}</text>${S}${F}`}).join("");return q(440,264,e.ariaLabel||"Singapore bar model",e.banner,e.badges,l)}function gt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.cols||[{label:"x",weight:1.5},{label:"+3",weight:1}],i=e.rows||[{label:"x",weight:1.5},{label:"+5",weight:1}],p=e.cells||[],n=92,o=76,l=290,r=154,$=a.reduce((x,L)=>x+(L.weight??1),0),h=i.reduce((x,L)=>x+(L.weight??1),0),k=n,d=a.map(x=>{let L=(x.weight??1)/$*l,A={...x,x:k,w:L};return k+=L,A}),w=o,z=i.map(x=>{let L=(x.weight??1)/h*r,A={...x,y:w,h:L};return w+=L,A}),m=d.map(x=>`<text x="${(x.x+x.w/2).toFixed(1)}" y="${o-10}" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${T(x.role,t.given)}">${g(x.label)}</text>`).join(""),S=z.map(x=>`<text x="${n-12}" y="${(x.y+x.h/2+5).toFixed(1)}" text-anchor="end" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${T(x.role,t.moves)}">${g(x.label)}</text>`).join(""),F=[];for(let x=0;x<z.length;x++)for(let L=0;L<d.length;L++){let A=z[x],y=d[L],u=p[x*d.length+L]||{},C=T(u.role,t.given),E=u.animate?b:u.hidden?.12:1,N=u.crossed?.06:u.active?.26*E:.14*E,_=u.shiftX?u.shiftX*b:0,Z=u.shiftY?u.shiftY*b:0;F.push(`<g transform="translate(${_.toFixed(1)},${Z.toFixed(1)})"><rect x="${y.x.toFixed(1)}" y="${A.y.toFixed(1)}" width="${y.w.toFixed(1)}" height="${A.h.toFixed(1)}" fill="${C}" fill-opacity="${N.toFixed(2)}" stroke="${u.active?C:t.ink}" stroke-width="${u.active?2.4:1.5}" ${u.dashed?'stroke-dasharray="5 3"':""}/>`+(u.crossed?`<line x1="${y.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${(y.x+y.w).toFixed(1)}" y2="${(A.y+A.h).toFixed(1)}" stroke="${t.moves}" stroke-width="2" opacity="${b.toFixed(2)}"/>`:"")+(u.label?`<text x="${(y.x+y.w/2).toFixed(1)}" y="${(A.y+A.h/2+5).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="700" fill="${u.active?C:t.ink}" opacity="${E.toFixed(2)}">${g(u.label)}</text>`:"")+"</g>")}return q(440,264,e.ariaLabel||"Area box model",e.banner,e.badges,`${m}${S}${F.join("")}`)}function vt(e={},c={eased:1}){let b=B(c?.eased??1),a=W(e.fromTilt??0,e.tilt??0,b),i=220,p=174,n=122,o=a*Math.PI/180,l=i-Math.cos(o)*n,r=p-Math.sin(o)*n,$=i+Math.cos(o)*n,h=p+Math.sin(o)*n,k=(w=[],z,m)=>{let S=z-(w.length-1)*34/2;return w.map((F,x)=>{let L=S+x*34,A=F.removing?-28*b:0,y=F.removing?1-.85*b:1,u=T(F.role,t.given);return`<g opacity="${y.toFixed(2)}" transform="translate(0,${A.toFixed(1)})"><rect x="${(L-14).toFixed(1)}" y="${(m-34).toFixed(1)}" width="28" height="28" rx="5" fill="${u}" fill-opacity="0.2" stroke="${u}" stroke-width="2"/><text x="${L.toFixed(1)}" y="${(m-15).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${t.ink}">${g(F.label)}</text></g>`}).join("")},d=`
    <polygon points="${i-24},232 ${i+24},232 ${i},${p}" fill="${t.paper}" stroke="${t.ink}" stroke-width="2"/>
    <line x1="${l.toFixed(1)}" y1="${r.toFixed(1)}" x2="${$.toFixed(1)}" y2="${h.toFixed(1)}" stroke="${t.ink}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="${i}" cy="${p}" r="5.5" fill="${t.ink}"/>
    <rect x="${(l-58).toFixed(1)}" y="${(r-6).toFixed(1)}" width="116" height="8" rx="4" fill="${t.ink}"/>
    <rect x="${($-58).toFixed(1)}" y="${(h-6).toFixed(1)}" width="116" height="8" rx="4" fill="${t.ink}"/>
    ${k(e.leftItems,l,r)}
    ${k(e.rightItems,$,h)}
    <text x="${l.toFixed(1)}" y="${(r+24).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${t.given}">${g(e.leftLabel||"")}</text>
    <text x="${$.toFixed(1)}" y="${(h+24).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${t.proven}">${g(e.rightLabel||"")}</text>
    <text x="${i}" y="${p-26}" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${Math.abs(a)<1?t.proven:t.moves}">${Math.abs(a)<1?"=":"\u2260"}</text>
  `;return q(440,264,e.ariaLabel||"Balance scale equation model",e.banner,e.badges,d)}function kt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.bars||[],i=224,p=48,n=350,o=132,l=a.reduce((d,w)=>d+(w.width??1),0)||1,r=e.maxVal??Math.max(1,...a.map(d=>d.value??0)),$=p,h=a.map((d,w)=>{let z=(d.width??1)/l*n,m=(d.value??0)/r*o*(d.animate?b:1),S=T(d.role,t.given),F=e.touching?0:4,x=Math.max(4,z-F),L=`<rect x="${$.toFixed(1)}" y="${(i-m).toFixed(1)}" width="${x.toFixed(1)}" height="${m.toFixed(1)}" fill="${S}" fill-opacity="${d.active?.28:.16}" stroke="${S}" stroke-width="${d.active?2.2:1.6}"/>`+(d.topLabel?`<text x="${($+x/2).toFixed(1)}" y="${(i-m-7).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${S}">${g(d.topLabel)}</text>`:"")+(d.insideLabel&&m>22?`<text x="${($+x/2).toFixed(1)}" y="${(i-m/2+4).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${t.ink}">${g(d.insideLabel)}</text>`:"")+(d.bottomLabel?`<text x="${($+x/2).toFixed(1)}" y="${i+16}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.muted}">${g(d.bottomLabel)}</text>`:""),A="";if(d.mirrorVal){let y=d.mirrorVal/r*o,u=W(i-m-y-24,i-m-y,b);A=`<rect x="${$.toFixed(1)}" y="${u.toFixed(1)}" width="${x.toFixed(1)}" height="${y.toFixed(1)}" fill="${t.moves}" fill-opacity="${(.2*b).toFixed(2)}" stroke="${t.moves}" stroke-width="1.6" stroke-dasharray="4 2" opacity="${b.toFixed(2)}"/>`}return $+=z,L+A}).join(""),k=`<line x1="${p-8}" y1="${i}" x2="${p+n+10}" y2="${i}" stroke="${t.ink}" stroke-width="2"/><line x1="${p}" y1="${i}" x2="${p}" y2="${i-o-14}" stroke="${t.ink}" stroke-width="1.6"/>`+(e.yLabel?`<text x="${p-6}" y="${i-o-20}" text-anchor="start" font-family="ui-monospace, monospace" font-size="10" font-weight="600" fill="${t.muted}">${g(e.yLabel)}</text>`:"")+h;return q(440,264,e.ariaLabel||"Staircase and bar chart diagram",e.banner,e.badges,k)}function wt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.xMin??-1,i=e.xMax??6,p=e.yMin??-1,n=e.yMax??10,o=48,l=24,r=62,$=34,h=u=>o+(u-a)/Math.max(1e-6,i-a)*(440-o-l),k=u=>264-$-(u-p)/Math.max(1e-6,n-p)*(264-r-$),d=h(ee(0,a,i)),w=k(ee(0,p,n)),z=e.xTicks||[],m=e.yTicks||[],S=[...z.map(u=>`<line x1="${h(u).toFixed(1)}" y1="${r}" x2="${h(u).toFixed(1)}" y2="${264-$}" stroke="${t.faint}" stroke-width="1"/><text x="${h(u).toFixed(1)}" y="${264-$+15}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" fill="${t.muted}">${ve(u)}</text>`),...m.map(u=>`<line x1="${o}" y1="${k(u).toFixed(1)}" x2="${440-l}" y2="${k(u).toFixed(1)}" stroke="${t.faint}" stroke-width="1"/><text x="${o-8}" y="${(k(u)+3.5).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10" fill="${t.muted}">${ve(u)}</text>`)].join(""),F=(e.rects||[]).map(u=>{let C=h(u.x0),E=h(u.x1),N=k(0),_=k(u.y*(u.animate?b:1)),Z=Math.min(N,_),O=Math.abs(_-N),U=T(u.role,t.given);return`<rect x="${C.toFixed(1)}" y="${Z.toFixed(1)}" width="${Math.max(1,E-C).toFixed(1)}" height="${O.toFixed(1)}" fill="${U}" fill-opacity="0.2" stroke="${U}" stroke-width="1.3"/>`}).join(""),x=(e.curves||[]).map(u=>{let C=u.points||[];if(C.length<2)return"";let E=u.animate?Math.max(2,Math.round(W(2,C.length,b))):C.length,N=C.slice(0,E).map(([Z,O],U)=>`${U===0?"M":"L"} ${h(Z).toFixed(1)} ${k(O).toFixed(1)}`).join(" "),_=T(u.role,t.given);return`<path d="${N}" fill="none" stroke="${_}" stroke-width="${u.width||2.6}" ${u.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round" stroke-linejoin="round"/>`}).join(""),L="";if(e.slopeTri){let u=e.slopeTri,C=h(u.x1),E=k(u.y1),N=h(W(u.fromX2??u.x2,u.x2,b)),_=k(W(u.fromY2??u.y2,u.y2,b)),Z=N>372,O=Z?N-8:N+8,U=Z?"end":"start";L=`<line x1="${C.toFixed(1)}" y1="${E.toFixed(1)}" x2="${N.toFixed(1)}" y2="${E.toFixed(1)}" stroke="${t.staysText}" stroke-width="2" stroke-dasharray="4 2"/><line x1="${N.toFixed(1)}" y1="${E.toFixed(1)}" x2="${N.toFixed(1)}" y2="${_.toFixed(1)}" stroke="${t.moves}" stroke-width="2.2" stroke-dasharray="4 2"/>`+(u.runLabel?`<text x="${((C+N)/2).toFixed(1)}" y="${(E+14).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.staysText}" style="${I}">${g(u.runLabel)}</text>`:"")+(u.riseLabel?`<text x="${O.toFixed(1)}" y="${((E+_)/2+4).toFixed(1)}" text-anchor="${U}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.moves}" style="${I}">${g(u.riseLabel)}</text>`:"")}let A=(e.points||[]).map(u=>{let C=h(W(u.fromX??u.x,u.x,b)),E=k(W(u.fromY??u.y,u.y,b)),N=T(u.role,t.moves);return`<circle cx="${C.toFixed(1)}" cy="${E.toFixed(1)}" r="5.5" fill="${N}" stroke="${t.surf}" stroke-width="1.6"/>`+(u.label?`<text x="${(C+(u.dx??8)).toFixed(1)}" y="${(E+(u.dy??-8)).toFixed(1)}" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${N}" style="${I}">${g(u.label)}</text>`:"")}).join(""),y=`<line x1="${o}" y1="${w.toFixed(1)}" x2="${440-l}" y2="${w.toFixed(1)}" stroke="${t.ink}" stroke-width="1.8"/><line x1="${d.toFixed(1)}" y1="${r}" x2="${d.toFixed(1)}" y2="${264-$}" stroke="${t.ink}" stroke-width="1.8"/>`;return q(440,264,e.ariaLabel||"Coordinate graph",e.banner,e.badges,`${S}${F}${y}${x}${L}${A}`)}function Ft(e={},c={eased:1}){let b=B(c?.eased??1),a=(e.lines||[]).map(o=>{let l=o.animate?W(o.x1,o.x2,b):o.x2,r=o.animate?W(o.y1,o.y2,b):o.y2,$=T(o.role,t.ink);return`<line x1="${o.x1}" y1="${o.y1}" x2="${l.toFixed(1)}" y2="${r.toFixed(1)}" stroke="${$}" stroke-width="${o.width||2.2}" ${o.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round"/>`}).join(""),i=(e.arcs||[]).map(o=>{let l=o.startDeg??0,r=o.animate?W(l,o.endDeg??90,b):o.endDeg??90,$=o.r??30,h=l*Math.PI/180,k=r*Math.PI/180,d=o.cx+Math.cos(h)*$,w=o.cy+Math.sin(h)*$,z=o.cx+Math.cos(k)*$,m=o.cy+Math.sin(k)*$,S=Math.abs(r-l)>180?1:0,F=r>=l?1:0,x=T(o.role,t.moves),L=(l+r)/2*(Math.PI/180),A=o.cx+Math.cos(L)*($+17),y=o.cy+Math.sin(L)*($+17);return`<path d="M ${d.toFixed(1)} ${w.toFixed(1)} A ${$} ${$} 0 ${S} ${F} ${z.toFixed(1)} ${m.toFixed(1)}" fill="none" stroke="${x}" stroke-width="2.6"/>`+(o.label?`<text x="${A.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${x}" style="${I}">${g(o.label)}</text>`:"")}).join(""),p=(e.circles||[]).map(o=>{let l=T(o.role,t.given);return`<circle cx="${o.cx}" cy="${o.cy}" r="${(o.animate?W(4,o.r,b):o.r).toFixed(1)}" fill="none" stroke="${l}" stroke-width="1.8" ${o.dashed?'stroke-dasharray="5 3"':""}/>`}).join(""),n=(e.labels||[]).map(o=>`<text x="${o.x}" y="${o.y}" text-anchor="${o.anchor||"middle"}" font-family="${o.mono?"ui-monospace, monospace":"Georgia, serif"}" font-size="${o.size||13}" font-weight="700" fill="${T(o.role,t.ink)}" style="${I}">${g(o.text)}</text>`).join("");return q(440,264,e.ariaLabel||"Angle and bearing diagram",e.banner,e.badges,`${p}${a}${i}${n}`)}function zt(e={},c={eased:1}){let b=B(c?.eased??1),a=(e.polygons||[]).map(o=>{let l=o.points.map(([$,h],k)=>o.fromPoints&&o.fromPoints[k]?`${W(o.fromPoints[k][0],$,b).toFixed(1)},${W(o.fromPoints[k][1],h,b).toFixed(1)}`:`${$},${h}`).join(" "),r=T(o.role,t.given);return`<polygon points="${l}" fill="${r}" fill-opacity="${o.fillOpacity??.16}" stroke="${r}" stroke-width="${o.width||2.2}" ${o.dashed?'stroke-dasharray="5 3"':""}/>`}).join(""),i=(e.circles||[]).map(o=>{let l=T(o.role,t.given);return`<circle cx="${o.cx}" cy="${o.cy}" r="${o.r}" fill="${o.fill?l:"none"}" fill-opacity="${o.fillOpacity??.12}" stroke="${l}" stroke-width="${o.width||2}" ${o.dashed?'stroke-dasharray="4 3"':""}/>`}).join(""),p=(e.lines||[]).map(o=>{let l=o.animate?W(o.x1,o.x2,b):o.x2,r=o.animate?W(o.y1,o.y2,b):o.y2,$=T(o.role,t.ink);return`<line x1="${o.x1}" y1="${o.y1}" x2="${l.toFixed(1)}" y2="${r.toFixed(1)}" stroke="${$}" stroke-width="${o.width||2}" ${o.dashed?'stroke-dasharray="4 3"':""}/>`}).join(""),n=(e.labels||[]).map(o=>`<text x="${o.x}" y="${o.y}" text-anchor="${o.anchor||"middle"}" font-family="${o.mono?"ui-monospace, monospace":"Georgia, serif"}" font-size="${o.size||13.5}" font-weight="700" fill="${T(o.role,t.ink)}" style="${I}">${g(o.text)}</text>`).join("");return q(440,264,e.ariaLabel||"Geometric shape diagram",e.banner,e.badges,`${i}${a}${p}${n}`)}function St(e={},c={eased:1}){let b=B(c?.eased??1),a=e.nodes||[],i=e.edges||[],p=new Map(a.map(l=>[l.id,l])),n=i.map(l=>{let r=p.get(l.from),$=p.get(l.to);if(!r||!$)return"";let h=l.animate?b:1,k=T(l.role,l.highlight?t.moves:t.muted),d=(r.x+$.x)/2,w=(r.y+$.y)/2;return`<line x1="${r.x}" y1="${r.y}" x2="${W(r.x,$.x,h).toFixed(1)}" y2="${W(r.y,$.y,h).toFixed(1)}" stroke="${k}" stroke-width="${l.highlight?2.8:1.7}"/>`+(l.label?`<text x="${d.toFixed(1)}" y="${(w+(l.dy??-6)).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${k}" style="${I}">${g(l.label)}</text>`:"")}).join(""),o=a.map(l=>{let r=T(l.role,t.given),$=l.w||74,h=28;return`<rect x="${(l.x-$/2).toFixed(1)}" y="${(l.y-h/2).toFixed(1)}" width="${$}" height="${h}" rx="7" fill="${t.surf}" stroke="${r}" stroke-width="${l.highlight?2.4:1.6}"/><text x="${l.x}" y="${l.y+4.5}" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="${t.ink}">${g(l.label)}</text>`}).join("");return q(440,264,e.ariaLabel||"Probability and sampling tree",e.banner,e.badges,`${n}${o}`)}function Lt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.ox??190,i=e.oy??186,p=e.scale??34,n=(d,w)=>[a+d*p,i-w*p],o=[];for(let d=-4;d<=6;d++){let[w]=n(d,0);w>=28&&w<=416&&o.push(`<line x1="${w}" y1="62" x2="${w}" y2="244" stroke="${t.faint}" stroke-width="1"/>`)}for(let d=-2;d<=4;d++){let[,w]=n(0,d);w>=62&&w<=244&&o.push(`<line x1="28" y1="${w}" x2="416" y2="${w}" stroke="${t.faint}" stroke-width="1"/>`)}let l="";if(e.parallelogram){let[d,w]=e.parallelogram.i,[z,m]=e.parallelogram.j,S=[W(1,d,b),W(0,w,b)],F=[W(0,z,b),W(1,m,b)],x=n(0,0),L=n(S[0],S[1]),A=n(S[0]+F[0],S[1]+F[1]),y=n(F[0],F[1]);l=`<polygon points="${x[0]},${x[1]} ${L[0]},${L[1]} ${A[0]},${A[1]} ${y[0]},${y[1]}" fill="${t.stays}" fill-opacity="0.22" stroke="${t.staysText}" stroke-width="1.8" stroke-dasharray="4 2"/>`}let r=(e.vectors||[]).map(d=>{let w=d.from?.[0]??0,z=d.from?.[1]??0,m=W(d.fromTo?.[0]??d.to[0],d.to[0],b),S=W(d.fromTo?.[1]??d.to[1],d.to[1],b),[F,x]=n(w,z),[L,A]=n(m,S),y=Math.atan2(x-A,L-F),u=10,C=L-u*Math.cos(y-.42),E=A+u*Math.sin(y-.42),N=L-u*Math.cos(y+.42),_=A+u*Math.sin(y+.42),Z=T(d.role,t.given);return`<line x1="${F.toFixed(1)}" y1="${x.toFixed(1)}" x2="${L.toFixed(1)}" y2="${A.toFixed(1)}" stroke="${Z}" stroke-width="3" ${d.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round"/><polygon points="${L.toFixed(1)},${A.toFixed(1)} ${C.toFixed(1)},${E.toFixed(1)} ${N.toFixed(1)},${_.toFixed(1)}" fill="${Z}"/>`+(d.label?`<text x="${((F+L)/2+(d.dx??10)).toFixed(1)}" y="${((x+A)/2+(d.dy??-8)).toFixed(1)}" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${Z}" style="${I}">${g(d.label)}</text>`:"")}).join(""),$=(e.eigenAxes||[]).map(d=>{let[w,z]=d.dir||[1,0],m=Math.hypot(w,z)||1,S=w/m*5.2,F=z/m*5.2,[x,L]=n(-S,-F),[A,y]=n(S,F),u=T(d.role,t.proven);return`<line x1="${x.toFixed(1)}" y1="${L.toFixed(1)}" x2="${A.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${u}" stroke-width="1.6" stroke-dasharray="5 3" opacity="0.72"/>`+(d.label?`<text x="${n(S*.65,F*.65)[0].toFixed(1)}" y="${(n(S*.65,F*.65)[1]-6).toFixed(1)}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${u}" style="${I}">${g(d.label)}</text>`:"")}).join(""),h="";if(e.dotAngle){let[d,w]=e.dotAngle.a||[1,0],[z,m]=e.dotAngle.b||[0,1],S=Math.hypot(d,w)||1,F=Math.hypot(z,m)||1,x=.45,L=n(d/S*x,w/S*x),A=n((d/S+z/F)*x,(w/S+m/F)*x),y=n(z/F*x,m/F*x),u=T(e.dotAngle.role,t.proven);h=`<polyline points="${L[0].toFixed(1)},${L[1].toFixed(1)} ${A[0].toFixed(1)},${A[1].toFixed(1)} ${y[0].toFixed(1)},${y[1].toFixed(1)}" fill="none" stroke="${u}" stroke-width="2"/>`+(e.dotAngle.label?`<text x="${(A[0]+10).toFixed(1)}" y="${(A[1]-4).toFixed(1)}" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${u}" style="${I}">${g(e.dotAngle.label)}</text>`:"")}let k=`<line x1="28" y1="${i}" x2="416" y2="${i}" stroke="${t.ink}" stroke-width="1.6"/><line x1="${a}" y1="62" x2="${a}" y2="244" stroke="${t.ink}" stroke-width="1.6"/><circle cx="${a}" cy="${i}" r="4" fill="${t.ink}"/>`;return q(440,264,e.ariaLabel||"Vector and matrix grid diagram",e.banner,e.badges,`${o.join("")}${$}${l}${k}${h}${r}`)}function Mt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.cols||["P","Q","P \u2192 Q"],i=e.rows||[],p=26,n=66,l=388/Math.max(1,a.length),r=Math.min(36,Math.floor(172/Math.max(1,i.length+1))),$=a.map((d,w)=>{let z=p+w*l,m=w===a.length-1,S=m?t.stays:t.paper;return`<rect x="${z.toFixed(1)}" y="${n}" width="${l.toFixed(1)}" height="${r}" fill="${S}" fill-opacity="${m?"0.24":"1"}" stroke="${t.faint}" stroke-width="1.2"/><text x="${(z+l/2).toFixed(1)}" y="${(n+r/2+4.5).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.ink}">${g(d)}</text>`}).join(""),h=i.map((d,w)=>{let z=Array.isArray(d)?d:d.cells||[],m=!Array.isArray(d)&&!!d.highlight,S=Array.isArray(d)?null:d.role,F=n+(w+1)*r,x=w===i.length-1?(.35+.65*b).toFixed(2):"1",L=m?T(S,t.proven):t.surf;return`<g opacity="${x}">`+z.map((A,y)=>{let u=p+y*l,C=String(A).toUpperCase()==="F",E=m&&y===z.length-1?T(S,t.proven):C?t.moves:t.ink;return`<rect x="${u.toFixed(1)}" y="${F}" width="${l.toFixed(1)}" height="${r}" fill="${L}" fill-opacity="${m?"0.14":"1"}" stroke="${m?L:t.faint}" stroke-width="${m?"1.8":"1.1"}"/><text x="${(u+l/2).toFixed(1)}" y="${(F+r/2+4.5).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" font-weight="${m?"700":"600"}" fill="${E}">${g(A)}</text>`}).join("")+"</g>"}).join(""),k=e.note?`<text x="${440/2}" y="250" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.given}">${g(e.note)}</text>`:"";return q(440,264,e.ariaLabel||"Truth table diagram",e.banner,e.badges,`${$}${h}${k}`)}function At(e={},c={eased:1}){let b=B(c?.eased??1),a=e.A||[76,214],i=e.B||[330,214],p=e.C||[330,92],n=e.rightAt??"B",o=`<polygon points="${a[0]},${a[1]} ${i[0]},${i[1]} ${p[0]},${p[1]}" fill="${t.given}" fill-opacity="0.08"/>`,r=[{from:a,to:i,label:e.adjLabel,role:e.adjRole||"given",dx:0,dy:20},{from:i,to:p,label:e.oppLabel,role:e.oppRole||"moves",dx:14,dy:4,anchor:"start"},{from:a,to:p,label:e.hypLabel,role:e.hypRole||"stays",dx:-14,dy:-10,anchor:"end"}].map((x,L)=>{let A=T(x.role,t.ink),y=L===2?.4+.6*b:1,u=W(x.from[0],x.to[0],y),C=W(x.from[1],x.to[1],y),E=(x.from[0]+x.to[0])/2+x.dx,N=(x.from[1]+x.to[1])/2+x.dy;return`<line x1="${x.from[0]}" y1="${x.from[1]}" x2="${u.toFixed(1)}" y2="${C.toFixed(1)}" stroke="${A}" stroke-width="3" stroke-linecap="round"/>`+(x.label?`<text x="${E.toFixed(1)}" y="${N.toFixed(1)}" text-anchor="${x.anchor||"middle"}" font-family="Georgia, serif" font-size="13.5" font-weight="700" fill="${x.role==="stays"?t.staysText:A}" style="${I}">${g(x.label)}</text>`:"")}).join(""),$="";n==="B"&&($=`<polyline points="${i[0]-16},${i[1]} ${i[0]-16},${i[1]-16} ${i[0]},${i[1]-16}" fill="none" stroke="${t.ink}" stroke-width="1.8"/>`);let h=Math.atan2(a[1]-p[1],p[0]-a[0]),k=34,d=a[0]+k,w=a[1],z=a[0]+k*Math.cos(h),m=a[1]-k*Math.sin(h),S=e.angleLabel?`<path d="M ${d.toFixed(1)} ${w.toFixed(1)} A ${k} ${k} 0 0 0 ${z.toFixed(1)} ${m.toFixed(1)}" fill="none" stroke="${t.moves}" stroke-width="2.2"/><text x="${(a[0]+k+14).toFixed(1)}" y="${(a[1]-10).toFixed(1)}" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.moves}" style="${I}">${g(e.angleLabel)}</text>`:"",F=e.ratioText?`<rect x="26" y="64" width="164" height="30" rx="8" fill="${t.surf}" stroke="${t.proven}" stroke-width="1.6"/><text x="108" y="83" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="${t.proven}">${g(e.ratioText)}</text>`:"";return q(440,264,e.ariaLabel||"Trigonometry triangle diagram",e.banner,e.badges,`${o}${$}${S}${r}${F}`)}function Pt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.counts||[1,6,15,20,15,6,1],i=e.labels||a.map((F,x)=>String(x)),p=Math.max(1,...a),n=Math.min(6,Math.max(0,Number(e.pegRows??4))),o=42,l=398,r=232,$=n>0?86:136,h="";if(n>0)for(let F=0;F<n;F++){let x=74+F*17;for(let L=0;L<=F;L++){let A=220+(L-F/2)*26;h+=`<circle cx="${A.toFixed(1)}" cy="${x.toFixed(1)}" r="3.2" fill="${t.given}" opacity="0.72"/>`}}let k=(l-o)/Math.max(1,a.length),d=Math.max(14,k-8),w=[],z=a.map((F,x)=>{let L=o+(x+.5)*k,A=F/p*$*(.2+.8*b),y=r-A;w.push([L,y]);let u=e.highlightIndex===x,C=u?t.moves:t.given;return`<rect x="${(L-d/2).toFixed(1)}" y="${y.toFixed(1)}" width="${d.toFixed(1)}" height="${A.toFixed(1)}" rx="3" fill="${C}" fill-opacity="${u?"0.28":"0.16"}" stroke="${C}" stroke-width="${u?"2.2":"1.4"}"/><text x="${L.toFixed(1)}" y="${(y-5).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${C}">${g(F)}</text><text x="${L.toFixed(1)}" y="${r+15}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="${t.muted}">${g(i[x]??x)}</text>`}).join(""),m=e.showCurve!==!1&&w.length>=3?`<polyline points="${w.map(F=>`${F[0].toFixed(1)},${F[1].toFixed(1)}`).join(" ")}" fill="none" stroke="${t.proven}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`:"",S=`<line x1="${o-8}" y1="${r}" x2="${l+8}" y2="${r}" stroke="${t.ink}" stroke-width="1.5"/>`;return q(440,264,e.ariaLabel||"Pegboard and bell distribution diagram",e.banner,e.badges,`${h}${S}${z}${m}`)}function Wt(e={},c={eased:1}){let b=B(c?.eased??1),a=(e.arcs||[]).map(n=>{let o=T(n.role,t.given),l=n.r??60,r=n.dashed!==!1?'stroke-dasharray="5 3"':"";return`<circle cx="${n.cx}" cy="${n.cy}" r="${(l*(n.animate?b:1)).toFixed(1)}" fill="${n.fill?o:"none"}" fill-opacity="0.08" stroke="${o}" stroke-width="1.8" ${r}/>`}).join(""),i=(e.segments||[]).map(n=>{let o=T(n.role,t.ink),l=n.animate?b:1,r=W(n.x1,n.x2,l),$=W(n.y1,n.y2,l);return`<line x1="${n.x1}" y1="${n.y1}" x2="${r.toFixed(1)}" y2="${$.toFixed(1)}" stroke="${o}" stroke-width="${n.width??2.4}" ${n.dashed?'stroke-dasharray="5 3"':""} stroke-linecap="round"/>`+(n.label?`<text x="${((n.x1+n.x2)/2+(n.dx??0)).toFixed(1)}" y="${((n.y1+n.y2)/2+(n.dy??-8)).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${o}" style="${I}">${g(n.label)}</text>`:"")}).join(""),p=(e.points||[]).map(n=>{let o=T(n.role,t.ink);return`<circle cx="${n.x}" cy="${n.y}" r="${n.r??4.5}" fill="${o}"/>`+(n.label?`<text x="${(n.x+(n.dx??9)).toFixed(1)}" y="${(n.y+(n.dy??-7)).toFixed(1)}" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${o}" style="${I}">${g(n.label)}</text>`:"")}).join("");return q(440,264,e.ariaLabel||"Compass and locus diagram",e.banner,e.badges,`${a}${i}${p}`)}function Ct(e={},c={eased:1}){let b=B(c?.eased??1),a=e.ox??220,i=e.oy??156,p=e.scale??22,n=(z,m)=>[a+z*p,i-m*p],o=[];for(let z=-8;z<=8;z++){let[m]=n(z,0);m>=26&&m<=414&&o.push(`<line x1="${m}" y1="62" x2="${m}" y2="246" stroke="${t.faint}" stroke-width="1"/>`)}for(let z=-4;z<=4;z++){let[,m]=n(0,z);m>=62&&m<=246&&o.push(`<line x1="26" y1="${m}" x2="414" y2="${m}" stroke="${t.faint}" stroke-width="1"/>`)}let l=`<line x1="26" y1="${i}" x2="414" y2="${i}" stroke="${t.ink}" stroke-width="1.5"/><line x1="${a}" y1="62" x2="${a}" y2="246" stroke="${t.ink}" stroke-width="1.5"/>`,r="";if(e.mirrorLine){let[z,m]=e.mirrorLine,[S,F]=n(z[0],z[1]),[x,L]=n(m[0],m[1]);r=`<line x1="${S.toFixed(1)}" y1="${F.toFixed(1)}" x2="${x.toFixed(1)}" y2="${L.toFixed(1)}" stroke="${t.staysText}" stroke-width="2.2" stroke-dasharray="6 3"/>`+(e.mirrorLabel?`<text x="${(x-8).toFixed(1)}" y="${(L-6).toFixed(1)}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.staysText}" style="${I}">${g(e.mirrorLabel)}</text>`:"")}let $=(z,m,S,F=!1)=>{if(!z?.length)return"";let x=z.map(([u,C])=>n(u,C)),L=T(m,t.given),A=x.reduce((u,C)=>u+C[0],0)/x.length,y=x.reduce((u,C)=>u+C[1],0)/x.length;return`<polygon points="${x.map(u=>`${u[0].toFixed(1)},${u[1].toFixed(1)}`).join(" ")}" fill="${L}" fill-opacity="0.16" stroke="${L}" stroke-width="2.2" ${F?'stroke-dasharray="4 3"':""}/>`+(S?`<text x="${A.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" font-weight="700" fill="${L}" style="${I}">${g(S)}</text>`:"")},h=$(e.object,"given",e.objectLabel||"A"),k=e.object&&e.image&&e.object.length===e.image.length?e.object.map((z,m)=>[W(z[0],e.image[m][0],b),W(z[1],e.image[m][1],b)]):e.image,d=$(k,e.imageRole||"moves",e.imageLabel||"A'"),w="";if(e.centre){let[z,m]=n(e.centre[0],e.centre[1]);w=`<circle cx="${z.toFixed(1)}" cy="${m.toFixed(1)}" r="4.5" fill="${t.proven}"/><text x="${(z+8).toFixed(1)}" y="${(m-6).toFixed(1)}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}" style="${I}">${g(e.centreLabel||"Centre")}</text>`}return q(440,264,e.ariaLabel||"Geometric transformation grid",e.banner,e.badges,`${o.join("")}${l}${r}${h}${d}${w}`)}function Tt(e={},c={eased:1}){let b=B(c?.eased??1);if(e.mode==="stem"){let F=e.rows||[],x=112,L=`<line x1="${x}" y1="68" x2="${x}" y2="236" stroke="${t.ink}" stroke-width="2"/><text x="${x-16}" y="80" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.muted}">STEM</text><text x="${x+16}" y="80" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.muted}">LEAVES</text>`;return F.forEach((A,y)=>{let u=108+y*30,C=Array.isArray(A.leaves)?A.leaves.join("   "):String(A.leaves||""),E=A.highlight?t.moves:t.ink;L+=`<text x="${x-16}" y="${u}" text-anchor="end" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${t.given}">${g(A.stem)}</text><text x="${x+16}" y="${u}" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${E}" opacity="${(.35+.65*b).toFixed(2)}">${g(C)}</text>`}),e.keyLabel&&(L+=`<text x="26" y="248" font-family="ui-monospace, monospace" font-size="11" font-weight="600" fill="${t.proven}">${g(e.keyLabel)}</text>`),q(440,264,e.ariaLabel||"Stem and leaf diagram",e.banner,e.badges,L)}let a=e.min??0,i=e.max??100,p=F=>38+(F-a)/Math.max(1e-6,i-a)*364,n=148,o=54,l=p(e.low??10),r=p(e.q1??30),$=p(e.median??50),h=p(e.q3??70),k=p(e.high??90),d=`<line x1="34" y1="212" x2="406" y2="212" stroke="${t.ink}" stroke-width="1.5"/>`+[e.low,e.q1,e.median,e.q3,e.high].filter(F=>F!==void 0).map(F=>`<line x1="${p(F).toFixed(1)}" y1="207" x2="${p(F).toFixed(1)}" y2="217" stroke="${t.ink}" stroke-width="1.4"/><text x="${p(F).toFixed(1)}" y="232" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" fill="${t.muted}">${g(ve(F))}</text>`).join(""),w=Math.max(6,(h-r)*(.25+.75*b)),z=`<line x1="${l.toFixed(1)}" y1="${n}" x2="${r.toFixed(1)}" y2="${n}" stroke="${t.given}" stroke-width="2.2"/><line x1="${h.toFixed(1)}" y1="${n}" x2="${k.toFixed(1)}" y2="${n}" stroke="${t.given}" stroke-width="2.2"/><line x1="${l.toFixed(1)}" y1="${n-14}" x2="${l.toFixed(1)}" y2="${n+14}" stroke="${t.given}" stroke-width="2.2"/><line x1="${k.toFixed(1)}" y1="${n-14}" x2="${k.toFixed(1)}" y2="${n+14}" stroke="${t.given}" stroke-width="2.2"/>`,m=`<rect x="${r.toFixed(1)}" y="${n-o/2}" width="${w.toFixed(1)}" height="${o}" rx="5" fill="${t.proven}" fill-opacity="0.18" stroke="${t.proven}" stroke-width="2.4"/><line x1="${$.toFixed(1)}" y1="${n-o/2}" x2="${$.toFixed(1)}" y2="${n+o/2}" stroke="${t.moves}" stroke-width="2.8"/>`,S=e.iqrLabel?`<text x="${((r+h)/2).toFixed(1)}" y="${n-o/2-12}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11.5" font-weight="700" fill="${t.proven}" style="${I}">${g(e.iqrLabel)}</text>`:"";return q(440,264,e.ariaLabel||"Box plot diagram",e.banner,e.badges,`${d}${z}${m}${S}`)}var Ot=Object.freeze({numberLine:ft,factorTree:$t,venn:ut,barModel:yt,areaBox:gt,balanceScale:vt,staircase:kt,coordGraph:wt,angleDiagram:Ft,shapeGeometry:zt,probTree:St,vectorMatrix:Lt,truthTable:Mt,rightTriangleTrig:At,pegboardBell:Pt,compassLocus:Wt,transformGrid:Ct,boxStemPlot:Tt});function $e(e,c=t.given){return e==="given"||e==="blue"?t.given:e==="moves"||e==="red"?t.moves:e==="stays"||e==="amber"?t.staysText:e==="proven"||e==="green"?t.proven:c}function Rt(e={},c={eased:1}){let b=B(c?.eased??1),a=e.rungs||[{label:"Atom",size:"0.1 nm",frac:.08,role:"given"},{label:"Virus",size:"100 nm",frac:.34,role:"stays"},{label:"Bacterium",size:"2 \xB5m",frac:.58,role:"moves"},{label:"Plant cell",size:"50 \xB5m",frac:.8,role:"proven"},{label:"Sand grain",size:"1 mm",frac:.96,role:"given"}],i=36,p=404,n=148,o=`<line x1="${i}" y1="${n}" x2="${p}" y2="${n}" stroke="${t.ink}" stroke-width="2.4"/>`;return a.forEach((l,r)=>{let $=i+l.frac*(p-i),h=$e(l.role,t.given),k=r%2===0,d=W(4,7.5,b);o+=`<line x1="${$.toFixed(1)}" y1="${n-10}" x2="${$.toFixed(1)}" y2="${n+10}" stroke="${h}" stroke-width="2"/><circle cx="${$.toFixed(1)}" cy="${n}" r="${d.toFixed(1)}" fill="${h}" stroke="${t.surf}" stroke-width="1.6"/><text x="${$.toFixed(1)}" y="${k?n-28:n+32}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${h}" style="${I}">${g(l.label)}</text><text x="${$.toFixed(1)}" y="${k?n-15:n+46}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" fill="${t.muted}">${g(l.size)}</text>`}),e.footerLabel&&(o+=`<text x="220" y="242" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}">${g(e.footerLabel)}</text>`),q(440,264,e.ariaLabel||"Logarithmic biological scale ladder",e.banner,e.badges,o)}function Vt(e={},c={eased:1}){let b=B(c?.eased??1),a="";if(e.mode==="cells"){let o=(l,r,$,h,k)=>{let d=l-64,w=96,z=128,m=104,S=h?W(8,22,b):7;a+=`<rect x="${d}" y="${w}" width="${z}" height="${m}" rx="10" fill="none" stroke="${t.ink}" stroke-width="3"/><rect x="${(d+S).toFixed(1)}" y="${(w+S).toFixed(1)}" width="${(z-2*S).toFixed(1)}" height="${(m-2*S).toFixed(1)}" rx="6" fill="${k}" fill-opacity="0.16" stroke="${k}" stroke-width="2"/><ellipse cx="${l}" cy="${w+m/2}" rx="${(h?24:38).toFixed(1)}" ry="${(h?16:26).toFixed(1)}" fill="${t.given}" fill-opacity="0.24" stroke="${t.given}" stroke-width="1.6"/><text x="${l}" y="${w+m/2+4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.ink}">Vacuole</text><text x="${l}" y="220" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${k}">${g(r)}</text><text x="${l}" y="236" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" fill="${t.muted}">${g($)}</text>`};return o(116,e.leftLabel||"Pure water: Turgid",e.leftSub||"Water enters -> wall pushes back",!1,t.proven),o(324,e.rightLabel||"Salty water: Plasmolysed",e.rightSub||"Water exits -> membrane pulls in",!0,t.moves),a+=`<text x="220" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${t.muted}">vs</text>`,q(440,264,e.ariaLabel||"Osmosis plant cell turgor diagram",e.banner,e.badges,a)}let i=220;a+=`<rect x="${i-10}" y="86" width="20" height="130" rx="6" fill="${t.stays}" fill-opacity="0.22" stroke="${t.staysText}" stroke-width="1.8" stroke-dasharray="4 3"/><text x="112" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.given}">${g(e.leftLabel||"High concentration")}</text><text x="328" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.moves}">${g(e.rightLabel||"Low concentration")}</text>`;let p=e.leftCount??10,n=e.rightCount??3;for(let o=0;o<p;o++){let l=54+o%4*34+o%2*8,r=116+Math.floor(o/4)*28;a+=`<circle cx="${l}" cy="${r}" r="5.2" fill="${t.given}" fill-opacity="0.32" stroke="${t.given}" stroke-width="1.7"/>`}for(let o=0;o<n;o++){let l=270+o%4*34+o%2*8,r=116+Math.floor(o/4)*28;a+=`<circle cx="${l}" cy="${r}" r="5.2" fill="${t.moves}" fill-opacity="0.32" stroke="${t.moves}" stroke-width="1.7"/>`}if(e.mode==="equilibrium"){let o=W(-10,10,b);a+=`<line x1="${(182+o).toFixed(1)}" y1="138" x2="${(258+o).toFixed(1)}" y2="138" stroke="${t.proven}" stroke-width="2.6"/><line x1="${(258-o).toFixed(1)}" y1="162" x2="${(182-o).toFixed(1)}" y2="162" stroke="${t.proven}" stroke-width="2.6"/><text x="220" y="238" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}">${g(e.fluxLabel||"Equal flux left <-> right (still moving, net = 0)")}</text>`}else if(e.mode==="active"){let o=W(180,260,b);a+=`<rect x="${i-16}" y="132" width="32" height="36" rx="8" fill="${t.moves}" fill-opacity="0.22" stroke="${t.moves}" stroke-width="2"/><circle cx="${o.toFixed(1)}" cy="150" r="6" fill="${t.moves}"/><text x="220" y="124" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.staysText}" style="${I}">ATP -> ADP + Pi</text><text x="220" y="238" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.moves}">${g(e.fluxLabel||"Pump moves ions LOW -> HIGH using ATP")}</text>`}else{let o=W(168,272,b);a+=`<line x1="168" y1="150" x2="272" y2="150" stroke="${t.proven}" stroke-width="2.8"/><circle cx="${o.toFixed(1)}" cy="150" r="5.5" fill="${t.proven}"/><text x="220" y="238" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}">${g(e.fluxLabel||"Net passive flow down gradient (no ATP)")}</text>`}return q(440,264,e.ariaLabel||"Membrane transport diagram",e.banner,e.badges,a)}function _t(e={},c={eased:1}){let b=B(c?.eased??1),a=48,i=276,p=216,n=84,o=a+(e.optFrac??.62)*(i-a),l=`<line x1="${a}" y1="${p}" x2="${i}" y2="${p}" stroke="${t.ink}" stroke-width="1.8"/><line x1="${a}" y1="${p}" x2="${a}" y2="${n}" stroke="${t.ink}" stroke-width="1.8"/><text x="${i}" y="${p+18}" text-anchor="end" font-family="ui-monospace, monospace" font-size="9.5" fill="${t.muted}">${g(e.xLabel||"Temperature (\xB0C)")}</text><text x="${a-6}" y="${n-6}" font-family="ui-monospace, monospace" font-size="9.5" fill="${t.muted}">Rate</text>`,r=[],$=48,h=Math.max(4,Math.round(W(8,$,b)));for(let k=0;k<=h;k++){let d=k/$,w=a+d*(i-a),z=e.optFrac??.62,m=d<=z?Math.pow(d/z,1.45):Math.max(0,1-Math.pow((d-z)/Math.max(.08,.92-z),1.9)),S=p-m*(p-n-14);r.push(`${k===0?"M":"L"} ${w.toFixed(1)} ${S.toFixed(1)}`)}return l+=`<path d="${r.join(" ")}" fill="none" stroke="${t.given}" stroke-width="2.8"/><line x1="${o.toFixed(1)}" y1="${p}" x2="${o.toFixed(1)}" y2="${n+12}" stroke="${t.proven}" stroke-width="1.4" stroke-dasharray="4 3"/><text x="${o.toFixed(1)}" y="${n+8}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.proven}" style="${I}">${g(e.optLabel||"Optimum")}</text>`,l+=`<rect x="296" y="88" width="128" height="58" rx="8" fill="${t.proven}" fill-opacity="0.10" stroke="${t.proven}" stroke-width="1.6"/><path d="M 314 128 A 18 18 0 1 1 348 112 L 334 118 L 348 128 Z" fill="${t.given}" fill-opacity="0.28" stroke="${t.given}" stroke-width="1.8"/><polygon points="348,113 336,118 348,125" fill="${t.proven}"/><text x="360" y="106" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.proven}">${g(e.fitLabel||"Fit: active")}</text><text x="360" y="138" font-family="ui-monospace, monospace" font-size="9" fill="${t.muted}">${g(e.fitSub||"Reused intact")}</text>`,l+=`<rect x="296" y="156" width="128" height="58" rx="8" fill="${t.moves}" fill-opacity="0.10" stroke="${t.moves}" stroke-width="1.6"/><path d="M 308 186 Q 320 172 332 188 T 356 184" fill="none" stroke="${t.moves}" stroke-width="2.6" stroke-linecap="round"/><text x="364" y="182" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.moves}">${g(e.denatLabel||"Unfolded")}</text><text x="364" y="198" font-family="ui-monospace, monospace" font-size="9" fill="${t.muted}">${g(e.denatSub||'Not "dead"')}</text>`,q(440,264,e.ariaLabel||"Enzyme rate and active-site diagram",e.banner,e.badges,l)}function Xt(e={},c={eased:1}){let b=B(c?.eased??1),a="";a+=`<rect x="34" y="104" width="144" height="82" rx="14" fill="${t.proven}" fill-opacity="0.14" stroke="${t.proven}" stroke-width="2.2"/><text x="106" y="134" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.proven}">${g(e.leftTitle||"Chloroplast")}</text><text x="106" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" fill="${t.ink}">${g(e.leftSub||"Light -> glucose + O\u2082")}</text><text x="106" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" fill="${t.muted}">${g(e.leftNote||"Daylight only")}</text>`,a+=`<rect x="262" y="104" width="144" height="82" rx="14" fill="${t.moves}" fill-opacity="0.14" stroke="${t.moves}" stroke-width="2.2"/><text x="334" y="134" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.moves}">${g(e.rightTitle||"Mitochondrion")}</text><text x="334" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" fill="${t.ink}">${g(e.rightSub||"Glucose + O\u2082 -> ATP")}</text><text x="334" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" fill="${t.muted}">${g(e.rightNote||"24/7 day & night")}</text>`;let i=W(186,254,b),p=W(254,186,b);return a+=`<path d="M 178 124 L 262 124" fill="none" stroke="${t.given}" stroke-width="2.4"/><circle cx="${i.toFixed(1)}" cy="124" r="4.5" fill="${t.given}"/><text x="220" y="96" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.given}" style="${I}">${g(e.topFlow||"Glucose + O\u2082 ->")}</text>`,a+=`<path d="M 262 166 L 178 166" fill="none" stroke="${t.staysText}" stroke-width="2.4"/><circle cx="${p.toFixed(1)}" cy="166" r="4.5" fill="${t.staysText}"/><text x="220" y="210" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.staysText}" style="${I}">${g(e.bottomFlow||"<- CO\u2082 + H\u2082O recycled")}</text>`,e.footerLabel&&(a+=`<text x="220" y="240" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.ink}">${g(e.footerLabel)}</text>`),q(440,264,e.ariaLabel||"Coupled metabolic cycle diagram",e.banner,e.badges,a)}function Yt(e={},c={eased:1}){let b=B(c?.eased??1),a="";if(e.mode==="eye"){let i=e.near!==!1,p=i?W(8,15,b):W(14,7,b),n=i?76:44,o=210,l=368,r=152;return a+=`<ellipse cx="290" cy="${r}" rx="84" ry="62" fill="${t.given}" fill-opacity="0.06" stroke="${t.ink}" stroke-width="2"/><ellipse cx="${o}" cy="${r}" rx="${p.toFixed(1)}" ry="34" fill="${t.given}" fill-opacity="0.24" stroke="${t.given}" stroke-width="2.2"/><line x1="${n}" y1="${r}" x2="${o}" y2="${r-24}" stroke="${t.moves}" stroke-width="2"/><line x1="${n}" y1="${r}" x2="${o}" y2="${r+24}" stroke="${t.moves}" stroke-width="2"/><line x1="${o}" y1="${r-24}" x2="${l}" y2="${r}" stroke="${t.proven}" stroke-width="2.2"/><line x1="${o}" y1="${r+24}" x2="${l}" y2="${r}" stroke="${t.proven}" stroke-width="2.2"/><circle cx="${l}" cy="${r}" r="5" fill="${t.proven}"/><text x="${n}" y="${r-12}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.moves}">${g(i?"Near":"Far")}</text><text x="${o}" y="106" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.given}">${g(i?"Thick lens (ciliary contract)":"Thin lens (ciliary relax)")}</text><text x="${l}" y="${r-14}" text-anchor="end" font-family="ui-monospace, monospace" font-size="9.5" font-weight="700" fill="${t.proven}" style="${I}">Retina focus</text><text x="220" y="238" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.ink}">${g(e.footerLabel||"Lens changes curvature so rays meet sharply on retina")}</text>`,q(440,264,e.ariaLabel||"Eye lens accommodation diagram",e.banner,e.badges,a)}if(e.mode==="synapse"){let i=e.nodes||[{label:"Stimulus",sub:"Receptor",role:"given"},{label:"Sensory",sub:"Electrical",role:"given"},{label:"Synapse",sub:"Chemical gap",role:"moves"},{label:"Motor",sub:"Effector",role:"proven"}],p=396/i.length;return i.forEach((n,o)=>{let l=22+o*p+6,r=p-16,$=$e(n.role,t.given),h=b>=o/i.length;a+=`<rect x="${l.toFixed(1)}" y="114" width="${r.toFixed(1)}" height="68" rx="10" fill="${$}" fill-opacity="${h?.2:.07}" stroke="${$}" stroke-width="2"/><text x="${(l+r/2).toFixed(1)}" y="144" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${$}">${g(n.label)}</text><text x="${(l+r/2).toFixed(1)}" y="164" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9" fill="${t.muted}">${g(n.sub)}</text>`,o<i.length-1&&(a+=`<text x="${(l+r+8).toFixed(1)}" y="152" text-anchor="middle" font-family="ui-monospace, monospace" font-size="14" font-weight="700" fill="${t.ink}">\u2192</text>`)}),e.footerLabel&&(a+=`<text x="220" y="226" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}">${g(e.footerLabel)}</text>`),q(440,264,e.ariaLabel||"Neural reflex and synapse relay",e.banner,e.badges,a)}return a+=`<ellipse cx="122" cy="150" rx="76" ry="44" fill="none" stroke="${t.given}" stroke-width="2.6" stroke-dasharray="6 3"/><ellipse cx="318" cy="150" rx="76" ry="44" fill="none" stroke="${t.moves}" stroke-width="3.2"/><rect x="184" y="118" width="72" height="64" rx="12" fill="${t.surf}" stroke="${t.ink}" stroke-width="2.4"/><line x1="220" y1="118" x2="220" y2="182" stroke="${t.ink}" stroke-width="1.6"/><text x="202" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.given}">R</text><text x="238" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.moves}">L</text><text x="96" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.given}" style="${I}">${g(e.leftLoop||"Lungs (low P)")}</text><text x="344" y="154" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.moves}" style="${I}">${g(e.rightLoop||"Body (high P)")}</text><text x="220" y="234" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}">${g(e.footerLabel||"Two pumps in one heart: thin R wall, thick L wall")}</text>`,q(440,264,e.ariaLabel||"Double circulatory flow diagram",e.banner,e.badges,a)}function Ut(e={},c={eased:1}){let b=B(c?.eased??1),a="",i=220,p=152;return a+=`<rect x="${i-64}" y="${p-22}" width="128" height="44" rx="10" fill="${t.proven}" fill-opacity="0.18" stroke="${t.proven}" stroke-width="2.2"/><text x="${i}" y="${p+4}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.proven}">${g(e.setpoint||"Setpoint: 5 mmol/L")}</text>`,a+=`<path d="M 164 130 C 120 76, 320 76, 276 130" fill="none" stroke="${t.moves}" stroke-width="2.4" opacity="${(.35+.65*b).toFixed(2)}"/><text x="220" y="92" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.moves}" style="${I}">${g(e.highBranch||"Too high -> Insulin -> liver stores glycogen")}</text>`,a+=`<path d="M 276 174 C 320 228, 120 228, 164 174" fill="none" stroke="${t.given}" stroke-width="2.4" opacity="${(.35+.65*b).toFixed(2)}"/><text x="220" y="232" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.given}" style="${I}">${g(e.lowBranch||"Too low -> Glucagon -> liver releases glucose")}</text>`,q(440,264,e.ariaLabel||"Negative feedback loop diagram",e.banner,e.badges,a)}function Jt(e={},c={eased:1}){let b=B(c?.eased??1),a="";if(e.mode==="punnett"){let p=e.top||["A","a"],n=e.left||["A","a"],o=e.cells||[[{t:"AA",role:"given"},{t:"Aa",role:"given"}],[{t:"Aa",role:"given"},{t:"aa",role:"moves"}]],l=148,r=98,$=82,h=56;return p.forEach((k,d)=>{a+=`<text x="${l+d*$+$/2}" y="${r-10}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.ink}">${g(k)}</text>`}),n.forEach((k,d)=>{a+=`<text x="${l-16}" y="${r+d*h+h/2+5}" text-anchor="end" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${t.ink}">${g(k)}</text>`;for(let w=0;w<2;w++){let z=o[d][w],m=$e(z.role,t.given),S=b>=(d*2+w)*.2;a+=`<rect x="${l+w*$}" y="${r+d*h}" width="${$}" height="${h}" fill="${m}" fill-opacity="${S?.16:.04}" stroke="${t.ink}" stroke-width="1.6"/><text x="${l+w*$+$/2}" y="${r+d*h+h/2+5}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="${m}" opacity="${S?1:.25}">${g(z.t)}</text>`}}),e.footerLabel&&(a+=`<text x="220" y="238" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.proven}">${g(e.footerLabel)}</text>`),q(440,264,e.ariaLabel||"Punnett inheritance grid",e.banner,e.badges,a)}return(e.rows||[{label:"DNA",items:["T A C","G G A","C T T"],role:"given"},{label:"mRNA",items:["A U G","C C U","G A A"],role:"moves"},{label:"Protein",items:["Met","Pro","Glu"],role:"proven"}]).forEach((p,n)=>{let o=94+n*48,l=$e(p.role,t.given),r=b>=n*.28;a+=`<text x="30" y="${o+22}" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${l}">${g(p.label)}</text>`;let $=306/Math.max(1,p.items.length);p.items.forEach((h,k)=>{let d=104+k*$;a+=`<rect x="${d.toFixed(1)}" y="${o}" width="${($-10).toFixed(1)}" height="34" rx="7" fill="${l}" fill-opacity="${r?.16:.05}" stroke="${l}" stroke-width="1.8"/><text x="${(d+($-10)/2).toFixed(1)}" y="${o+22}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${t.ink}">${g(h)}</text>`})}),e.footerLabel&&(a+=`<text x="220" y="246" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.proven}">${g(e.footerLabel)}</text>`),q(440,264,e.ariaLabel||"Genetics ledger diagram",e.banner,e.badges,a)}function Kt(e={},c={eased:1}){let b=B(c?.eased??1),a="";if(e.mode==="selection"){let o=e.generations||[{label:"Gen 1",pct:10,role:"given"},{label:"Gen 2",pct:45,role:"stays"},{label:"Gen 3",pct:88,role:"moves"}],l=116;return o.forEach((r,$)=>{let h=56+$*l,k=Math.max(12,r.pct/100*110*W(.3,1,b)),d=$e(r.role,t.moves);a+=`<rect x="${h}" y="${(204-k).toFixed(1)}" width="68" height="${k.toFixed(1)}" rx="5" fill="${d}" fill-opacity="0.25" stroke="${d}" stroke-width="2"/><text x="${h+34}" y="${(198-k).toFixed(1)}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${d}">${r.pct}%</text><text x="${h+34}" y="222" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="700" fill="${t.ink}">${g(r.label)}</text>`}),a+=`<text x="220" y="244" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.proven}">${g(e.footerLabel||"Pre-existing resistant allele survives -> dominates")}</text>`,q(440,264,e.ariaLabel||"Natural selection allele frequency shift",e.banner,e.badges,a)}let i=e.tiers||[{label:"Producers",energy:"10,000 kJ",width:320,role:"proven"},{label:"Primary consumers",energy:"1,000 kJ",width:228,role:"given"},{label:"Secondary",energy:"100 kJ",width:152,role:"stays"},{label:"Apex",energy:"10 kJ",width:92,role:"moves"}],p=196,n=30;return i.forEach((o,l)=>{let r=p-l*(n+6),$=o.width*W(.5,1,b),h=$e(o.role,t.proven);a+=`<rect x="${(220-$/2).toFixed(1)}" y="${r}" width="${$.toFixed(1)}" height="${n}" rx="5" fill="${h}" fill-opacity="0.20" stroke="${h}" stroke-width="2"/><text x="220" y="${r+19}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.ink}" style="${I}">${g(`${o.label}: ${o.energy}`)}</text>`}),a+=`<text x="220" y="244" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="${t.moves}">${g(e.footerLabel||"~90% lost as respiration heat at each trophic jump")}</text>`,q(440,264,e.ariaLabel||"Trophic energy pyramid",e.banner,e.badges,a)}export{jt as a,Bt as b,Gt as c,yt as d,wt as e,Rt as f,Vt as g,_t as h,Xt as i,Yt as j,Ut as k,Jt as l,Kt as m};
