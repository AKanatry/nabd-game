import{S as X,a as Sa,R as wa,b as xa,C as ka,O as Ma,B as Ca,W as Ct,c as Ta,d as Ia,e as Ea,f as ts,g as ss,h as as,i as ns,j as za,A as Ms,k as Aa,l as La,D as _a,V as Pt,s as he,m as Pa,n as Be,o as Da,p as Cs,q as Ts,T as Oa,M as Is,K as Es,E as zs,r as Ra,t as Va,u as Na,v as Je,w as Ba,x as Ha,y as Ga,z as Dt,F as ja,G as os,H as Ka,I as Fa,J as Ot,L as Wa,N as As,P as Rt,Q as Vt,U as Ls,X as Ua,Y as Qa,Z as Ya}from"./game-decks-BDBWUgR3.js";import{g as te}from"./vendor-gsap-DdEiTQuA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();function is(e,t){return e.nodeType===t.nodeType&&e.nodeName===t.nodeName&&(e.nodeType!==1||e.id===t.id&&e.getAttribute("data-action")===t.getAttribute("data-action")&&e.getAttribute("data-form")===t.getAttribute("data-form"))}function Xa(e,t){const s=e.getAttribute("value")!==t.getAttribute("value");for(const{name:a}of[...e.attributes])t.hasAttribute(a)||e.removeAttribute(a);for(const{name:a,value:n}of[...t.attributes])e.getAttribute(a)!==n&&e.setAttribute(a,n);e.nodeName==="INPUT"&&(s&&(e.value=t.getAttribute("value")||""),e.checked=t.hasAttribute("checked"))}function rs(e,t){if(e.nodeType!==1){e.nodeValue!==t.nodeValue&&(e.nodeValue=t.nodeValue);return}Xa(e,t),e.nodeName!=="TEXTAREA"&&_s(e,t)}function _s(e,t){const s=[...t.childNodes];for(s.forEach((a,n)=>{const o=e.childNodes[n];if(!o){e.appendChild(a);return}if(is(o,a)){rs(o,a);return}const i=[...e.childNodes].slice(n+1).find(d=>is(d,a));i?(e.insertBefore(i,o),rs(i,a)):e.insertBefore(a,o)});e.childNodes.length>s.length;)e.removeChild(e.lastChild)}let ls="";function Ja(e,t,s){if(s&&s===ls){const a=document.createElement("template");a.innerHTML=t,_s(e,a.content)}else e.innerHTML=t;ls=s}const cs=`${X}muted`;function U(e,t=.04){return e*(1+(Math.random()*2-1)*t)}class Za{constructor(){this.ctx=null,this.masterFilter=null,this.masterComp=null,this.masterGain=null,this.noiseBuf=null,this.muted=localStorage.getItem(cs)==="1",this._urgentStep=0,this._lastUrgentTs=0}ensureBus(t=!1){if(this.muted&&!t)return null;try{if(!this.ctx){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;const a=new s,n=a.createBiquadFilter();n.type="lowpass",n.frequency.value=2200,n.Q.value=.65;const o=a.createDynamicsCompressor();o.threshold.value=-18,o.knee.value=18,o.ratio.value=3.5,o.attack.value=.008,o.release.value=.16;const i=a.createGain();i.gain.value=this.muted?1e-4:1,n.connect(o),o.connect(i),i.connect(a.destination);const d=Math.floor(a.sampleRate*1),p=a.createBuffer(1,d,a.sampleRate),u=p.getChannelData(0);let h=0,v=0,m=0;for(let w=0;w<d;w++){const _=Math.random()*2-1;h=.997*h+_*.029,v=.985*v+_*.032,m=.95*m+_*.048,u[w]=Math.max(-1,Math.min(1,(h+v+m+_*.18)*1.8))}this.ctx=a,this.masterFilter=n,this.masterComp=o,this.masterGain=i,this.noiseBuf=p}return this.ctx.state==="closed"?null:(!this.muted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx)}catch{return null}}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(cs,this.muted?"1":"0")}catch{}try{if(this.ctx&&this.masterGain&&this.ctx.state!=="closed"){const t=this.ctx.currentTime,s=this.masterGain.gain;s.cancelScheduledValues(t),s.setValueAtTime(Math.max(1e-4,s.value),t),s.linearRampToValueAtTime(this.muted?1e-4:1,t+.05)}}catch{}return this.muted||setTimeout(()=>this.tap(1),55),this.muted}_tone({freq:t=440,endFreq:s=null,duration:a=.12,type:n="sine",gain:o=.11,attack:i=.008,delay:d=0,cutoff:p=null}){try{const u=this.ensureBus();if(!u||!this.masterFilter)return;const h=u.currentTime+d,v=u.createOscillator(),m=u.createGain();if(v.type=n,v.frequency.setValueAtTime(Math.max(24,t),h),s!==null&&v.frequency.exponentialRampToValueAtTime(Math.max(24,s),h+a),m.gain.setValueAtTime(1e-4,h),m.gain.linearRampToValueAtTime(Math.max(2e-4,o),h+Math.min(i,a*.4)),m.gain.exponentialRampToValueAtTime(1e-4,h+a),p){const w=u.createBiquadFilter();w.type="lowpass",w.frequency.setValueAtTime(p,h),v.connect(w),w.connect(m)}else v.connect(m);m.connect(this.masterFilter),v.start(h),v.stop(h+a+.025)}catch{}}_noise({duration:t=.03,gain:s=.09,filterType:a="bandpass",freq:n=1200,endFreq:o=null,q:i=1.6,attack:d=.003,delay:p=0}){try{const u=this.ensureBus();if(!u||!this.masterFilter||!this.noiseBuf)return;const h=u.currentTime+p,v=u.createBufferSource();v.buffer=this.noiseBuf;const m=u.createBiquadFilter();m.type=a,m.frequency.setValueAtTime(Math.max(60,n),h),o!==null&&m.frequency.exponentialRampToValueAtTime(Math.max(60,o),h+t),m.Q.value=i;const w=u.createGain();w.gain.setValueAtTime(1e-4,h),w.gain.linearRampToValueAtTime(Math.max(2e-4,s),h+Math.min(d,t*.4)),w.gain.exponentialRampToValueAtTime(1e-4,h+t),v.connect(m),m.connect(w),w.connect(this.masterFilter);const _=Math.random()*Math.max(0,.92-t);v.start(h,_,t+.02)}catch{}}_marimbaNote(t,{gain:s=.22,duration:a=.34,delay:n=0}={}){this._tone({freq:t,duration:a,type:"sine",gain:s,attack:.007,delay:n}),this._tone({freq:t*2,duration:Math.min(.065,a*.25),type:"triangle",gain:s*.24,attack:.003,delay:n})}_whoosh({duration:t=.19,gain:s=.095,startFreq:a=280,endFreq:n=1400,delay:o=0}={}){this._noise({duration:t,gain:s,filterType:"bandpass",freq:a,endFreq:n,q:1.35,attack:t*.45,delay:o})}carouselTick(){this._noise({duration:.024,gain:.085,filterType:"bandpass",freq:U(1180,.04),endFreq:U(760,.04),q:1.9,attack:.002}),this._tone({freq:U(165,.04),endFreq:U(84,.04),duration:.027,type:"sine",gain:.105,attack:.002})}tap(t=0){if(t>0){this._tone({freq:U(255,.04),endFreq:U(335,.04),duration:.056,type:"sine",gain:.12,attack:.004}),this._noise({duration:.016,gain:.06,freq:U(1050,.04),q:1.8});return}if(t<0){this._tone({freq:U(250,.04),endFreq:U(168,.04),duration:.058,type:"sine",gain:.105,attack:.004});return}this._tone({freq:U(275,.04),endFreq:U(145,.04),duration:.048,type:"sine",gain:.115,attack:.003}),this._noise({duration:.015,gain:.065,freq:U(960,.04),q:1.7})}stamp(){this._noise({duration:.022,gain:.085,freq:920,endFreq:540,q:1.5}),this._tone({freq:185,endFreq:95,duration:.038,type:"sine",gain:.11,attack:.003}),this._marimbaNote(880,{gain:.11,duration:.19,delay:.02}),this._marimbaNote(1318.5,{gain:.075,duration:.22,delay:.045})}pop(){this._tone({freq:U(310,.04),endFreq:U(510,.04),duration:.068,type:"sine",gain:.11,attack:.005})}wheelTick(){this.carouselTick()}lockIn(){this._tone({freq:293.66,endFreq:392,duration:.07,type:"sine",gain:.14,attack:.005}),this._marimbaNote(523.25,{gain:.17,duration:.15,delay:.045})}tick(t=!1){if(t){this.heartbeat();return}this._noise({duration:.018,gain:.075,freq:U(1420,.03),q:2.2}),this._tone({freq:U(320,.03),endFreq:190,duration:.03,type:"sine",gain:.08,attack:.002})}heartbeat(){const t=Date.now();this._urgentStep=t-this._lastUrgentTs>2200?0:Math.min(4,this._urgentStep+1),this._lastUrgentTs=t;const s=1+this._urgentStep*.07;this._tone({freq:102*s,endFreq:60,duration:.12,type:"sine",gain:Math.min(.24,.17*s),attack:.008,cutoff:320}),this._noise({duration:.02,gain:Math.min(.12,.085*s),freq:1520,q:2.4,attack:.002}),this._tone({freq:460*s,endFreq:280,duration:.032,type:"triangle",gain:.08,attack:.003})}buzzer(){this._tone({freq:168,endFreq:96,duration:.09,type:"sine",gain:.24,attack:.004}),this._marimbaNote(587.33,{gain:.24,duration:.18,delay:.01}),this._marimbaNote(880,{gain:.22,duration:.26,delay:.06})}lifeline(){[523.25,587.33,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:.17,duration:.24,delay:a*.048})})}match(){[523.25,659.25,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:a===0?.24:.2,duration:.34+a*.04,delay:a*.052})})}mismatch(){this._tone({freq:154,endFreq:92,duration:.15,type:"sine",gain:.25,attack:.008,cutoff:420}),this._tone({freq:118,endFreq:74,duration:.19,type:"sine",gain:.21,attack:.01,delay:.085,cutoff:340}),this._noise({duration:.035,gain:.07,filterType:"lowpass",freq:380,q:.8})}joined(){this._whoosh({duration:.17,gain:.09,startFreq:300,endFreq:1350}),this._marimbaNote(587.33,{gain:.21,duration:.28,delay:.065}),this._marimbaNote(880,{gain:.23,duration:.38,delay:.135})}fanfare(){this._whoosh({duration:.24,gain:.11,startFreq:240,endFreq:1650});const t=[523.25,659.25,783.99,987.77,1174.66];t.forEach((s,a)=>{this._marimbaNote(s,{gain:a===t.length-1?.24:.2,duration:.42+a*.06,delay:.09+a*.068})}),this._tone({freq:261.63,duration:.65,type:"sine",gain:.14,attack:.03,delay:.14})}}const b=new Za,Nt=`${X}group_history_v1`,qa=100;function Bt(){try{const e=JSON.parse(localStorage.getItem(Nt)||"[]");return Array.isArray(e)?e:[]}catch{return[]}}function en(e,t=Date.now()){if(!Array.isArray(e)||e.length<2)return;const s=e.map(i=>({name:String(i.name||"").slice(0,18),score:Number(i.score)||0})),a=Math.max(...s.map(i=>i.score));if(a<=0)return;const n=s.filter(i=>i.score===a).map(i=>i.name),o=[{at:t,scores:s,winners:n},...Bt()].slice(0,qa);try{localStorage.setItem(Nt,JSON.stringify(o))}catch{}}function Ps(){var t;const e=new Map;for(const s of Bt())for(const a of s.scores||[]){const n=e.get(a.name)||{name:a.name,played:0,wins:0,points:0};n.played+=1,n.points+=a.score,(t=s.winners)!=null&&t.includes(a.name)&&(n.wins+=1),e.set(a.name,n)}return[...e.values()].sort((s,a)=>a.wins-s.wins||a.points-s.points)}function tn(){try{localStorage.removeItem(Nt)}catch{}}const Ht=`${X}user_packs_v1`,sn=10,Ds=40,Gt=3,_e=(e,t)=>String(e??"").replace(/[\u0000-\u001F\u007F]/g," ").trim().slice(0,t);function jt(e){const t=_e(e==null?void 0:e.name,30);if(!t)return null;const s=(Array.isArray(e.questions)?e.questions:[]).slice(0,Ds).map(a=>({text:_e(a==null?void 0:a.text,200),answer:_e(a==null?void 0:a.answer,80),wrong:(Array.isArray(a==null?void 0:a.wrong)?a.wrong:[]).map(n=>_e(n,80)).filter(Boolean).slice(0,3)})).filter(a=>a.text&&a.answer&&a.wrong.length&&!a.wrong.includes(a.answer));return{id:_e(e.id,24)||`p${Date.now().toString(36)}${Math.floor(Math.random()*1e4)}`,name:t,questions:s}}function ie(){try{return JSON.parse(localStorage.getItem(Ht)||"[]").map(jt).filter(Boolean)}catch{return[]}}function ot(e){const t=jt(e);if(!t)return null;const s=ie().filter(a=>a.id!==t.id);if(s.length>=sn)return null;try{localStorage.setItem(Ht,JSON.stringify([t,...s]))}catch{return null}return t}function an(e){try{localStorage.setItem(Ht,JSON.stringify(ie().filter(t=>t.id!==e)))}catch{}}function ds(e){const t=[...e];for(let s=t.length-1;s>0;s-=1){const a=Math.floor(Math.random()*(s+1));[t[s],t[a]]=[t[a],t[s]]}return t}function nn(e){const t=ie().find(s=>s.id===e);return t&&t.questions.length>=Gt?t:null}function on(e,t){return ds(e.questions).slice(0,t).map((s,a)=>({id:`pack-${e.id}-${a}`,cat:"social",type:"trivia",diff:"medium",text:s.text,answer:s.answer,options:ds([s.answer,...s.wrong]),wildcard:null}))}function rn(e){const t=new TextEncoder().encode(JSON.stringify({name:e.name,questions:e.questions}));let s="";return t.forEach(a=>{s+=String.fromCharCode(a)}),btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function ln(e){try{if(!e||e.length>6e4)return null;const t=atob(e.replace(/-/g,"+").replace(/_/g,"/")),s=new TextDecoder().decode(Uint8Array.from(t,a=>a.charCodeAt(0)));return jt({...JSON.parse(s),id:""})}catch{return null}}const cn={double:2,lightning:1.5};function Tt(e,t,s){if(s==null||s==="")return"لم يجب";if(t.type==="who"){const a=e.find(n=>n.id===s);return a?a.name:String(s)}return String(s)}function dn(e,t){var C;const s=t.answers||{},a=cn[e.wildcard]||1,n=Math.max(5e3,(t.roundDurationSec||15)*1e3),o=t.gameMode==="survival"&&!t.isVip,i=t.gameMode==="buzzer"&&e.type==="trivia",d=!!(e.isCompat||t.isCompat);let p=null,u="";const h={};let v=!1;if(e.type==="trivia")if(p=e.answer,i&&t.buzzerWinner){const f=t.players.find(l=>l.id===t.buzzerWinner);u=`🔔 ${(f==null?void 0:f.name)||"بطل الجرس"} خطف الإجابة: ${e.answer}`}else u=`الإجابة الصحيحة: ${e.answer}`;else if(e.type==="who"||e.type==="poll"){for(const c of t.players){if(c.eliminated)continue;const D=(C=s[c.id])==null?void 0:C.value;D&&(h[D]=(h[D]||0)+1)}const f=Object.values(h),l=f.length?Math.max(...f):0,S=Object.keys(h).filter(c=>h[c]===l&&l>0);if(p=S,d){const c=Object.values(s).map(D=>D==null?void 0:D.value).filter(Boolean);v=c.length>=2&&new Set(c).size===1,u=v?`✨ تطابقت إجابتكما بالكامل! (${c[0]})`:"اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!"}else S.length===1?u=e.type==="who"?`الأغلبية اختارت: ${Tt(t.players,e,S[0])}`:`إجماع الشلة: ${S[0]}`:S.length>1?u="تعادل في تصويت الشلة!":u="لم يصوّت أحد في الوقت!"}else u="صراحة الشلة — صوّتوا لأقوى إجابة!";const m={},w=t.players.map(f=>{var z,$;if(f.eliminated)return m[f.id]={value:"",label:"مُقصى (مشاهد)",won:!1,earned:0,lostHeart:!1,penalty:0,eliminated:!0},f;const l=s[f.id],S=(l==null?void 0:l.value)??"";let c=!1,D=0,O=f.spotlightCount||0,V=!1;if(e.type==="trivia"){if(i){if(c=t.buzzerWinner===f.id,c){const L=Math.max(0,1-((l==null?void 0:l.timeMs)||n)/n);D=Math.round((220+Math.round(L*80))*a)}}else if(c=S===e.answer,c){const L=Math.max(0,1-(l.timeMs||n)/n),B=Math.round(L*50),W=f.streak+1,q=W>=2?25*(W-1):0;D=Math.round((100+B+q)*a),n-(l.timeMs||0)<=2500&&(V=!0)}}else e.type==="who"||e.type==="poll"?d?(c=v&&!!S,c&&(D=120)):(c=Array.isArray(p)&&p.includes(S),c&&(D=Math.round(100*a)),e.type==="who"&&Array.isArray(p)&&p.includes(f.id)&&(O+=1)):(c=!!S,c&&(D=50));const N=i&&((z=t.buzzerPenalties)==null?void 0:z[f.id])||0,K=($=t.personalDoubles)!=null&&$[f.id]?2:1;D>0&&K>1&&(D*=K);let T=f.hearts??3,A=!1,k=!1;o&&e.type==="trivia"&&!c&&(T=Math.max(0,T-1),A=!0,T===0&&(k=!0));const E=c?f.streak+1:0,x=Math.max(0,(f.score||0)+D-N);return m[f.id]={value:S,label:Tt(t.players,e,S),won:c,earned:D,penalty:N,doubled:K>1&&D>0,lostHeart:A,eliminated:k},{...f,hearts:T,eliminated:k,score:x,streak:E,bestStreak:Math.max(f.bestStreak||0,E),correctCount:(f.correctCount||0)+(e.type==="trivia"&&c?1:0),clutchCount:(f.clutchCount||0)+(V?1:0),totalSpeedMs:(f.totalSpeedMs||0)+(c&&(l!=null&&l.timeMs)?l.timeMs:0),speedSamples:(f.speedSamples||0)+(c&&(l!=null&&l.timeMs)?1:0),spotlightCount:O}});return{result:{question:e.text,type:e.type,cat:e.cat,wildcard:e.wildcard,winningKey:p,tally:h,compatMatched:v,headline:u,perPlayer:m},players:w}}const Os=`${X}daily_challenge_v1`;function ut(){const e=new Date,t=e.getFullYear(),s=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${t}-${s}-${a}`}function pn(){const e=new Date;e.setDate(e.getDate()-1);const t=e.getFullYear(),s=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${t}-${s}-${a}`}function un(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function hn(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function ps(e,t){const s=[...e];for(let a=s.length-1;a>0;a--){const n=Math.floor(t()*(a+1));[s[a],s[n]]=[s[n],s[a]]}return s}function mn(e=ut()){const t=[...Ca.map(i=>({type:"trivia",...i})),...Sa,...wa,...xa,...ka,...Ma].filter(i=>i.type==="trivia"&&Array.isArray(i.options)&&i.options.length===4&&i.answer),s=new Set,a=[];for(const i of t)s.has(i.id)||(s.add(i.id),a.push(i));const n=hn(un(`shillatna-daily-${e}`));return ps(a,n).slice(0,10).map((i,d)=>({...i,id:`daily-${e}-${d}`,options:ps(i.options,n),wildcard:d===9?"double":null,isDaily:!0}))}function Me(){try{const e=JSON.parse(localStorage.getItem(Os)||"null");if(e&&typeof e=="object")return{currentStreak:Number(e.currentStreak||0),bestStreak:Number(e.bestStreak||0),lastCompleted:String(e.lastCompleted||""),results:e.results&&typeof e.results=="object"?e.results:{}}}catch{}return{currentStreak:0,bestStreak:0,lastCompleted:"",results:{}}}function Kt(){const e=Me(),t=ut();return e.results[t]||null}function yn({score:e,correctCount:t,total:s,pattern:a}){const n=Me(),o=ut(),i=pn();if(n.results[o])return{state:n,entry:n.results[o],firstAttempt:!1};n.lastCompleted!==o&&(n.currentStreak=n.lastCompleted===i?n.currentStreak+1:1,n.bestStreak=Math.max(n.bestStreak,n.currentStreak),n.lastCompleted=o);const d={dateKey:o,score:e,correctCount:t,total:s,pattern:a,completedAt:Date.now()};n.results[o]=d;const p=Object.keys(n.results).sort();if(p.length>30)for(const u of p.slice(0,p.length-30))delete n.results[u];try{localStorage.setItem(Os,JSON.stringify(n))}catch{}return{state:n,entry:d,firstAttempt:!0}}function fn(e,t=1){const s=(e.pattern||[]).map(a=>a?"🟩":"🟥").join("");return`🔥 تحدي اليوم في شلتنا (${e.dateKey})
${s}
النتيجة: ${e.correctCount}/${e.total} (${e.score} نقطة)
سلسلة الأيام: ${t} 🔥
تحدّاني الآن: https://akanatry.github.io/nabd-game/`}const it=[{id:"obsidian",name:"أوبسيديان سوداوي",swatch:"#E11D48",bg:"#08080B",desc:"الطابع الليلي القرمزي الفاخر"},{id:"emerald",name:"الزمردي الملكي",swatch:"#10B981",bg:"#06110E",desc:"أخضر زمردي عميق مع لمسات ذهبية"},{id:"neon",name:"النيون الليلي",swatch:"#38BDF8",bg:"#070917",desc:"إضاءة سايبر سماوية وبنفسجية"},{id:"daylight",name:"النهاري الهادئ",swatch:"#D97706",bg:"#F6F4EF",desc:"وضع فاتح مريح للأطفال والنهار"}],Rs=`${X}theme`;function Vs(){try{const e=localStorage.getItem(Rs);if(it.some(t=>t.id===e))return e}catch{}return"obsidian"}function Ns(e){const t=it.some(s=>s.id===e)?e:"obsidian";document.documentElement.dataset.theme=t;try{localStorage.setItem(Rs,t);const s=document.querySelector('meta[name="theme-color"]'),a=it.find(n=>n.id===t);s&&a&&s.setAttribute("content",a.bg)}catch{}return t}function bn(){return Ns(Vs())}const Bs=`${X}player_stats_v1`,be=[{id:"rookie",title:"مبتدئ الشلة",minXp:0,color:"#94A3B8"},{id:"rising",title:"نجم صاعد",minXp:250,color:"#38BDF8"},{id:"pro",title:"محترف التحدي",minXp:700,color:"#10B981"},{id:"expert",title:"خبير السهرات",minXp:1500,color:"#A855F7"},{id:"master",title:"عبقري الشلة",minXp:3e3,color:"#F59E0B"},{id:"legend",title:"أسطورة شلتنا",minXp:5500,color:"#F43F5E"}],It=[{id:"first_win",title:"أول انتصار",desc:"حقق الفوز في أول جلسة لك",icon:"trophy"},{id:"sniper",title:"القنّاص",desc:"أجب بشكل صحيح 100% في جلسة",icon:"target"},{id:"streak_5",title:"سلسلة نارية",desc:"حقق 5 إجابات صحيحة متتالية",icon:"flame"},{id:"buzzer_ace",title:"أسرع جرس",desc:"اكسب جولة في طور الجرس السريع",icon:"bell"},{id:"survival_king",title:"الناجي الأخير",desc:"فُز في طور البقاء (3 قلوب)",icon:"heart"},{id:"daily_hero",title:"بطل اليوم",desc:"أكمل تحدي اليوم العالمي",icon:"calendar"},{id:"spy_hunter",title:"كاشف الجاسوس",desc:"العب جولة في لعبة الجاسوس",icon:"eye"},{id:"veteran",title:"عميد الشلة",desc:"العب 10 جلسات مكتملة",icon:"crown"}];function us(){return{xp:0,matches:0,wins:0,totalCorrect:0,totalQuestions:0,bestStreak:0,bestScore:0,catCorrect:{},unlocked:[],lastUpdated:0}}function Hs(){try{const e=JSON.parse(localStorage.getItem(Bs)||"null");if(e&&typeof e=="object")return{...us(),...e}}catch{}return us()}function gn(e){try{localStorage.setItem(Bs,JSON.stringify({...e,lastUpdated:Date.now()}))}catch{}}function vn(e=0){let t=be[0],s=be[1]||null;for(let n=0;n<be.length;n++)e>=be[n].minXp&&(t=be[n],s=be[n+1]||null);const a=s?Math.min(100,Math.round((e-t.minXp)/(s.minXp-t.minXp)*100)):100;return{current:t,next:s,progress:a}}function $n(e={}){let t=null,s=0;for(const[a,n]of Object.entries(e))n>s&&(s=n,t=a);return t}function Et({won:e=!1,score:t=0,correctCount:s=0,totalQuestions:a=0,bestStreak:n=0,gameMode:o="classic",isDaily:i=!1,isSpy:d=!1,history:p=[],myId:u=""}){var f,l;const h=Hs();h.matches+=1,e&&(h.wins+=1),h.totalCorrect+=Math.max(0,s),h.totalQuestions+=Math.max(0,a),h.bestStreak=Math.max(h.bestStreak,n||0),h.bestScore=Math.max(h.bestScore,t||0);const v=(e?120:50)+s*20+(i?60:0);if(h.xp+=v,Array.isArray(p))for(const S of p)S!=null&&S.cat&&((l=(f=S==null?void 0:S.perPlayer)==null?void 0:f[u])!=null&&l.won)&&(h.catCorrect[S.cat]=(h.catCorrect[S.cat]||0)+1);const m=new Set(h.unlocked||[]),w=[],_=S=>{if(!m.has(S)){m.add(S);const c=It.find(D=>D.id===S);c&&w.push(c)}},C=Array.isArray(p)?p.filter(S=>(S==null?void 0:S.type)==="trivia").length:a;return e&&_("first_win"),C>=5&&s>=C&&_("sniper"),h.bestStreak>=5&&_("streak_5"),o==="buzzer"&&s>=1&&_("buzzer_ace"),o==="survival"&&e&&_("survival_king"),i&&_("daily_hero"),d&&_("spy_hunter"),h.matches>=10&&_("veteran"),h.unlocked=[...m],gn(h),{stats:h,earnedXp:v,newlyUnlocked:w}}const hs=["#F43F5E","#F59E0B","#10B981","#38BDF8","#A855F7","#FB7185","#FACC15","#2DD4BF","#818CF8","#FB923C"],Sn={trivia:15,who:14,poll:15,open:35};function Z(e,t,s,a=!1,n=null){return{id:e,name:(t||(n==null?void 0:n.label)||`لاعب ${s+1}`).trim().slice(0,18),color:(n==null?void 0:n.color)||hs[s%hs.length],isHost:a,team:s%2===0?"red":"gold",hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},vipSlotId:(n==null?void 0:n.id)||null,vipLabel:(n==null?void 0:n.label)||null,score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0}}function wn(e){const t=["أحمد","سارة","خالد","نور","فهد","ريم","عمر","ليان"];try{const s=JSON.parse(localStorage.getItem(`${X}local_names`)||"[]");if(Array.isArray(s)&&s.length)return Array.from({length:e},(a,n)=>s[n]||t[n]||`لاعب ${n+1}`)}catch{}return Array.from({length:e},(s,a)=>t[a]||`لاعب ${a+1}`)}function xn(){return{screen:"home",playMode:"online",role:"host",myId:"host",roomCode:"",connected:!1,connecting:!1,errorMsg:"",myName:localStorage.getItem(`${X}name`)||"",maxPlayers:6,localPlayerCount:3,localNames:wn(8),selectedCats:["all"],gameMode:"classic",difficulty:"all",customTimerSec:0,roundCount:10,isMostLikely:!1,mostLikelyCat:"ml_all",showMostLikelyGate:!1,mlGateMode:"local",isTaboo:!1,tabooCat:"tb_all",tabooDurationSec:60,tabooPlayerCount:4,showTabooGate:!1,tabooGateMode:"local",tabooState:null,isDaily:!1,dailyResult:null,showDailyModal:!1,isSpy:!1,spyCat:"spy_all",spyDurationSec:180,spyPlayerCount:4,showSpyGate:!1,spyGateMode:"local",spyState:null,isKids:!1,kidsCat:"kids_all",kidsPlayerCount:1,showKidsGate:!1,kidsGateMode:"local",isEnglish:!1,engCat:"en_all",showEnglishGate:!1,engGateMode:"local",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,vipWheelState:{spinning:!1,angle:0,targetPlayer:null,segment:null,prompt:"",usedKeys:[]},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",vipVibe:"vip_all",showVipGate:!1,vipGateError:"",vipGateMode:"online",roomLocked:!1,matchId:"",showQr:!1,showInvite:!1,isDisplay:!1,reconnecting:!1,activePackId:"",editingPackId:"",editingQuestion:-1,reportedQuestions:[],isSpectator:!1,spectators:[],players:[],deck:[],currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:0,roundDurationSec:15,timeLeft:15,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,showCustomModal:!1,showSettingsModal:!1,settingsTab:"theme",showThemeModal:!1,showStatsModal:!1,activeTheme:Vs(),canInstallPwa:!1}}class kn{constructor(){this.state=xn(),this.listeners=new Set}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}setState(t){this.state={...this.state,...t};for(const s of this.listeners)s(this.state)}get currentQuestion(){return this.state.deck[this.state.currentIndex]||null}get activePlayerId(){var t;return this.state.playMode==="local"?((t=this.state.players[this.state.localTurnIndex])==null?void 0:t.id)||null:this.state.myId}getQuestionTime(t){var s;return t?this.state.customTimerSec>0?t.type==="open"?Math.max(this.state.customTimerSec,25):this.state.customTimerSec:this.state.gameMode==="buzzer"&&t.type==="trivia"?16:this.state.isKids||t.cat==="kids"?22:this.state.isEnglish||t.cat==="english"?18:t.wildcard&&((s=Ct[t.wildcard])!=null&&s.timeOverride)?Ct[t.wildcard].timeOverride:Sn[t.type]||15:this.state.customTimerSec||15}getOptionsForQuestion(t){return t?t.type==="who"?this.state.players.map(s=>({id:s.id,label:s.name})):(t.options||[]).map(s=>({id:s,label:s})):[]}resolveLabel(t,s){return Tt(this.state.players,t,s)}getRankedPlayers(){const t=this.state.gameMode==="survival"&&!this.state.isVip;return[...this.state.players].sort((s,a)=>t&&!!s.eliminated!=!!a.eliminated?s.eliminated?1:-1:a.score-s.score||(t?(a.hearts||0)-(s.hearts||0):0)||a.bestStreak-s.bestStreak)}getTeamScores(){let t=0,s=0;for(const a of this.state.players)a.team==="gold"?s+=a.score||0:t+=a.score||0;return{red:t,gold:s}}togglePlayerTeam(t){const s=this.state.players.map(a=>a.id===t?{...a,team:a.team==="gold"?"red":"gold"}:a);return this.setState({players:s}),s}getNextAliveLocalIndex(t=0){var s;for(let a=t;a<this.state.players.length;a++)if(!((s=this.state.players[a])!=null&&s.eliminated))return a;return-1}useLifeline(t,s){const a=this.currentQuestion,n=this.state.players.find(i=>i.id===t);if(!a||!n||n.eliminated||this.state.phase!=="question"||!n.lifelines||!n.lifelines[s])return null;const o=()=>this.state.players.map(i=>i.id===t?{...i,lifelines:{...i.lifelines,[s]:!1}}:i);if(s==="fifty"){if(a.type!=="trivia"||!Array.isArray(a.options)||a.options.length<4||this.state.fiftyEliminated.length>0)return null;const p=[...a.options.filter(u=>u!==a.answer)].sort(()=>Math.random()-.5).slice(0,2);return this.setState({players:o(),fiftyEliminated:p}),{kind:"fifty",eliminated:p}}return s==="time"?(this.setState({players:o(),roundDurationSec:this.state.roundDurationSec+10,timeLeft:this.state.timeLeft+10}),{kind:"time",addedSec:10}):s==="double"?this.state.personalDoubles[t]?null:(this.setState({players:o(),personalDoubles:{...this.state.personalDoubles,[t]:!0}}),{kind:"double"}):null}buildDeckForCurrentSettings(){if(this.state.isDaily)return mn();if(this.state.isMostLikely)return Ta(this.state.mostLikelyCat,this.state.roundCount);if(this.state.isVip){let s=this.state.vipMode==="compat"?Ia(this.state.roundCount):Ea(this.state.vipVibe,this.state.roundCount,this.state.players.length);const a=Array.isArray(this.state.vipCustomQuestions)?this.state.vipCustomQuestions:[];if(a.length>0&&this.state.vipMode!=="compat"){const n=[...s];for(const o of a){const i=Math.floor(Math.random()*(n.length+1));n.splice(i,0,{...o,cat:"vip",art:o.art||"candle"})}s=n.slice(0,Math.max(this.state.roundCount,a.length))}return s}if(this.state.isKids)return ts(this.state.kidsCat,this.state.roundCount,this.state.difficulty);if(this.state.isEnglish)return ss(this.state.engCat,this.state.roundCount,this.state.difficulty);const t=this.state.activePackId?nn(this.state.activePackId):null;return t?on(t,this.state.roundCount):this.state.gameMode==="buzzer"?as(this.state.roundCount,this.state.difficulty,ns(),this.state.selectedCats):za(this.state.selectedCats,this.state.roundCount,this.state.difficulty,this.state.players.length)}startMatch(t=null){const s=t||this.buildDeckForCurrentSettings(),a=this.state.players.map((i,d)=>({...i,team:i.team||(d%2===0?"red":"gold"),hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0})),n=s[0],o=this.getQuestionTime(n);return this.setState({screen:"play",players:a,deck:s,currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:Date.now(),roundDurationSec:o,timeLeft:o,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,matchId:"",errorMsg:""}),s}claimBuzzerLocal(t){const s=this.state;return s.phase!=="question"||s.gameMode!=="buzzer"||s.buzzerHolder||(s.buzzerLockedOut||[]).includes(t)||!s.players.find(n=>n.id===t&&!n.eliminated)?!1:(this.setState({buzzerHolder:t,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+7e3}),!0)}submitBuzzerLocal(t,s){const a=this.state,n=this.currentQuestion;if(!n||a.phase!=="question"||a.buzzerHolder!==t)return{resolved:!1,correct:!1};const o=Math.max(250,Date.now()-(a.roundStartedAt||Date.now())),i={...a.answers,[t]:{value:s,timeMs:o}};if(s&&s===n.answer)return this.setState({answers:i,buzzerWinner:t,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0}),{resolved:!0,correct:!0};const d={...a.buzzerPenalties,[t]:(a.buzzerPenalties[t]||0)+50},p=[...new Set([...a.buzzerLockedOut||[],t])],h=a.players.filter(m=>!m.eliminated).map(m=>m.id).every(m=>p.includes(m)),v=a.buzzerPausedAt?Math.max(0,Date.now()-a.buzzerPausedAt):0;return this.setState({answers:i,buzzerPenalties:d,buzzerLockedOut:p,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,roundStartedAt:(a.roundStartedAt||Date.now())+v}),{resolved:h,correct:!1}}recordAnswer(t,s,{silent:a=!1}={}){if(this.state.answers[t]!==void 0)return this.state.answers;const n=Math.max(250,Date.now()-(this.state.roundStartedAt||Date.now())),o={...this.state.answers,[t]:{value:s,timeMs:n}};return a?this.state={...this.state,answers:o}:this.setState({answers:o}),o}allPlayersAnswered(t=this.state.answers){const s=this.state.players.filter(a=>!a.eliminated);return s.length>0&&s.every(a=>t[a.id]!==void 0)}evaluateRound(){const t=this.currentQuestion;if(!t)return null;const s=this.state,{result:a,players:n}=dn(t,{players:s.players,answers:s.answers,roundDurationSec:s.roundDurationSec||this.getQuestionTime(t),gameMode:s.gameMode,isVip:s.isVip,isCompat:s.isVip&&s.vipMode==="compat",buzzerWinner:s.buzzerWinner,buzzerPenalties:s.buzzerPenalties,personalDoubles:s.personalDoubles});return this.setState({phase:"reveal",players:n,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,lastRoundResult:a,history:[...this.state.history,a]}),a}voteBestOpenAnswer(t,s){if(this.state.openVotes[t]||t===s)return!1;const a=this.state.players.map(n=>n.id===s?{...n,score:n.score+60,spotlightCount:n.spotlightCount+1}:n);return this.setState({openVotes:{...this.state.openVotes,[t]:s},players:a}),!0}injectCustomQuestion(t,s){const a=t.trim().slice(0,140);if(!a)return null;const n={id:`custom-${Date.now()}`,cat:"party",type:"open",text:a,placeholder:"اكتب ردك الصريح...",author:s||"",wildcard:null},o=[...this.state.deck],i=Math.min(this.state.currentIndex+1,o.length);return o.splice(i,0,n),this.setState({deck:o}),n}recordMatchCompletion(){var u,h;const t=this.state;if(t.statsRecorded||t.isSpectator)return null;const s=`${X}recorded_match`;if(t.matchId)try{if(sessionStorage.getItem(s)===t.matchId)return null;sessionStorage.setItem(s,t.matchId)}catch{}const a=this.getRankedPlayers(),n=t.playMode==="local"?(u=t.players[0])==null?void 0:u.id:t.myId,o=t.players.find(v=>v.id===n)||a[0];if(!o)return null;let i=null;if(t.isDaily){const v=t.history.map(w=>{var _,C;return!!((C=(_=w==null?void 0:w.perPlayer)==null?void 0:_[n])!=null&&C.won)}),m=yn({score:o.score||0,correctCount:o.correctCount||0,total:t.history.length||10,pattern:v});i={...m.entry,streak:m.state.currentStreak,firstAttempt:m.firstAttempt}}en(t.players);const d=((h=a[0])==null?void 0:h.id)===o.id,p=Et({won:d,score:o.score||0,correctCount:o.correctCount||0,totalQuestions:t.history.length,bestStreak:o.bestStreak||0,gameMode:t.gameMode,isDaily:t.isDaily&&!!(i!=null&&i.firstAttempt),isSpy:t.isSpy,history:t.history,myId:n});return this.state={...this.state,statsRecorded:!0,dailyResult:i||t.dailyResult,lastMatchRewards:p},p}needsTieBreaker(){if(this.state.isVip||this.state.isDaily||this.state.isMostLikely||this.state.players.length<2||this.state.tieBreakersUsed>=2)return!1;if(this.state.gameMode==="teams"){const{red:s,gold:a}=this.getTeamScores();return s===a}const t=this.getRankedPlayers();if(t.length<2)return!1;if(this.state.gameMode==="survival"){const s=t.filter(a=>!a.eliminated);return s.length<=1?!1:s[0].score===s[1].score&&s[0].hearts===s[1].hearts}return t[0].score===t[1].score}buildTieBreakerQuestion(){const s=(this.state.isKids?ts(this.state.kidsCat,1,this.state.difficulty):this.state.isEnglish?ss(this.state.engCat,1,this.state.difficulty):as(1,this.state.difficulty,ns(),this.state.selectedCats))[0];return s?{...s,id:`tb-${Date.now()}-${s.id}`,wildcard:"lightning",isTieBreaker:!0}:null}nextRound(t=null){if(this.state.gameMode==="survival"&&!this.state.isVip&&this.state.players.length>=2&&this.state.players.filter(v=>!v.eliminated).length<=1)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};let a=this.state.deck,n=this.state.tieBreakersUsed,o=null;const i=this.state.currentIndex+1;if(t&&i>=a.length)a=[...a,t],n+=1,o=t;else if(i>=a.length&&this.needsTieBreaker()){const h=this.buildTieBreakerQuestion();h&&(a=[...a,h],n+=1,o=h)}if(i>=a.length)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};const d=a[i],p=this.getQuestionTime(d),u=this.getNextAliveLocalIndex(0);return this.setState({deck:a,tieBreakersUsed:n,currentIndex:i,phase:"question",localTurnIndex:u>=0?u:0,roundStartedAt:Date.now(),roundDurationSec:p,timeLeft:p,answers:{},openVotes:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},lastRoundResult:null}),{continued:!0,tieBreaker:o}}promoteSpectators(){const t=this.state;if(t.playMode!=="online"||t.role!=="host"||!(t.spectators||[]).length)return!1;const s=[...t.players],a=[];for(const n of t.spectators)if(!n.display&&s.length<t.maxPlayers&&!s.some(o=>o.id===n.id)){const o=t.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null;s.push(Z(n.id,n.name,s.length,!1,o))}else a.push(n);return s.length===t.players.length?!1:(this.setState({players:s,spectators:a}),!0)}}const r=new kn;/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const In=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const En=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const An=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ln=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _n=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pn=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dn=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rn=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bn=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hn=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gn=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jn=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wn=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Un=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qn=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yn=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xn=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jn=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qn=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const to=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=[["polygon",{points:"5 4 15 12 5 20 5 4"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const po=[["path",{d:"M7 10v12"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uo=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bo=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const go=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],So={flame:jn,sparkles:lo,trophy:uo,users:mo,smartphone:io,landmark:Wn,moon:Qn,globe:Kn,award:Tn,film:Gn,cpu:Rn,compass:Dn,brain:zn,zap:$o,crown:Vn,copy:On,check:_n,share:so,volumeOn:yo,volumeOff:fo,arrowLeft:Mn,clock:Pn,replay:Zn,plus:Xn,send:eo,wifi:go,wifiOff:bo,lock:Un,eye:Hn,skull:oo,target:co,smile:ro,close:vo,refresh:Jn,heart:Fn,shield:ao,download:Bn,scissors:qn,bell:En,palette:Yn,chart:Ln,calendar:An,wheel:Nn,ban:In,skip:no,thumbsUp:po,userCheck:ho,swap:Cn,settings:to};function y(e,t=18,s=2.1,a=""){const n=So[e];if(!n)return"";const o=n.map(([i,d])=>{const p=Object.entries(d).map(([u,h])=>`${u}="${h}"`).join(" ");return`<${i} ${p} />`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" class="${a}" aria-hidden="true">${o}</svg>`}const Ge=[{id:"fire",label:"نار",icon:"flame",color:"#F43F5E"},{id:"laugh",label:"هههه",icon:"smile",color:"#38BDF8"},{id:"crown",label:"أسطورة",icon:"crown",color:"#FBBF24"},{id:"target",label:"بالصميم",icon:"target",color:"#10B981"},{id:"skull",label:"قوية",icon:"skull",color:"#A855F7"},{id:"clap",label:"كفو",icon:"thumbsUp",color:"#FB923C"}];let Pe=[],We=null;function P(e,t="default"){const s=document.getElementById("toast-root");if(!s)return;const a=document.createElement("div");a.className=`toast ${t==="gold"?"is-gold":""} ${t==="error"?"is-error":""}`,a.innerHTML=`<span>${g(e)}</span>`,s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",a.style.transition="opacity 200ms, transform 200ms",setTimeout(()=>a.remove(),220)},2600)}function Ze(e,t=""){const s=document.getElementById("reactions-layer"),a=Ge.find(o=>o.id===e);if(!s||!a)return;const n=document.createElement("div");n.className="floating-reaction",n.style.left=`${16+Math.random()*68}%`,n.style.borderColor=a.color,n.innerHTML=`
    <span style="color:${a.color};display:grid;place-items:center">${y(a.icon,17,2.3)}</span>
    <span>${g(t?`${t}: ${a.label}`:a.label)}</span>
  `,s.appendChild(n),setTimeout(()=>n.remove(),1850)}function J(e=44){if(document.documentElement.dataset.reducedMotion==="true")return;const t=document.getElementById("fx-canvas");if(!t)return;const s=t.getContext("2d"),a=Math.min(window.devicePixelRatio||1,2);t.width=window.innerWidth*a,t.height=window.innerHeight*a,s.setTransform(a,0,0,a,0,0);const n=["#F43F5E","#FBBF24","#10B981","#F4F4F7","#A855F7"],o=window.innerWidth/2,i=window.innerHeight*.34;for(let d=0;d<e;d++){const p=Math.PI*2*d/e+(Math.random()-.5)*.45,u=2.8+Math.random()*5.6;Pe.push({x:o,y:i,vx:Math.cos(p)*u,vy:Math.sin(p)*u-2.6,size:4+Math.random()*5,color:n[d%n.length],life:1,decay:.015+Math.random()*.012,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*.2})}if(!We){const d=()=>{s.clearRect(0,0,window.innerWidth,window.innerHeight),Pe=Pe.filter(p=>p.life>.02);for(const p of Pe)p.x+=p.vx,p.y+=p.vy,p.vy+=.14,p.rot+=p.vrot,p.life-=p.decay,s.save(),s.globalAlpha=Math.max(0,p.life),s.translate(p.x,p.y),s.rotate(p.rot),s.fillStyle=p.color,s.fillRect(-p.size/2,-p.size/2,p.size,p.size*.6),s.restore();Pe.length>0?We=requestAnimationFrame(d):(s.clearRect(0,0,window.innerWidth,window.innerHeight),We=null)};We=requestAnimationFrame(d)}}function g(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ee(e,t="#F43F5E"){return/^#[0-9a-fA-F]{6}$/.test(String(e||""))?e:t}async function ht(e,t){const s=new AbortController,a=setTimeout(()=>s.abort(),12e3);try{const n=await fetch(`${Ms}${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),signal:s.signal}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"تعذر التحقق من الخادم");return o}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"):n}finally{clearTimeout(a)}}async function wo(e){return ht("/api/vip/auth",{passcode:e})}async function xo(e){return ht("/api/vip/guest-verify",{inviteKey:e})}async function ko(e){return ht("/api/vip/rotate",{token:e})}async function Mo(e){return ht("/api/report",e)}function zt(e){if(!e)return;const t=JSON.stringify({hostToken:e});fetch(`${Ms}/api/vip/revoke`,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0,credentials:"omit"}).catch(()=>{})}async function Gs(e){if(!("serviceWorker"in navigator))return{ok:!1,failed:e.length};const t=await navigator.serviceWorker.ready;return new Promise(s=>{const a=new MessageChannel,n=setTimeout(()=>s({ok:!1,failed:e.length}),12e4);a.port1.onmessage=o=>{clearTimeout(n),s(o.data)},t.active.postMessage({type:"PRECACHE",urls:e.map(o=>new URL(o,location.href).href)},[a.port2])})}function js(){const e=performance.getEntriesByType("resource").map(t=>t.name).filter(t=>t.startsWith(location.origin)&&/\.(js|css)$/.test(new URL(t).pathname));return Gs(["./","./index.html",...e])}function Ks(){return Gs([...Aa.map(La),`./data/english-bank.json?v=${encodeURIComponent(_a)}`,...Object.values(Pt).map(e=>e.src)])}const Fs=`${X}font_size`,rt=[{id:"normal",label:"عادي",scale:"100%"},{id:"large",label:"كبير",scale:"112.5%"},{id:"xlarge",label:"أكبر",scale:"125%"}];function At(){try{const e=localStorage.getItem(Fs);return rt.some(t=>t.id===e)?e:"normal"}catch{return"normal"}}function Ws(e=At()){const t=rt.find(s=>s.id===e)||rt[0];document.documentElement.style.fontSize=t.scale;try{localStorage.setItem(Fs,t.id)}catch{}}const Co=new Set(["toggle-mute","open-settings-modal","close-settings-modal","close-settings-modal-bg","set-settings-tab","open-theme-modal","close-theme-modal","close-theme-modal-bg","select-theme","open-stats-modal","close-stats-modal","close-stats-modal-bg","select-pack","edit-pack","edit-pack-question","set-font-size","delete-pack","remove-pack-question","share-pack","clear-group-history","report-question","offline-download","reset-memory"]);async function To({action:e,btn:t,e:s,s:a},n){var d,p;const{copyText:o,render:i}=n;if(e==="toggle-mute")b.toggleMute(),i();else if(e==="open-settings-modal")b.tap(),r.setState({showSettingsModal:!0,settingsTab:"theme"});else if(e==="close-settings-modal"||e==="close-settings-modal-bg"&&s.target===t)r.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(e==="set-settings-tab")b.tap(),r.setState({settingsTab:["stats","group","packs"].includes(t.dataset.tab)?t.dataset.tab:"theme"});else if(e==="open-theme-modal")b.tap(),r.setState({showSettingsModal:!0,settingsTab:"theme"});else if(e==="close-theme-modal"||e==="close-theme-modal-bg"&&s.target===t)r.setState({showSettingsModal:!1,showThemeModal:!1});else if(e==="select-theme"){b.pop();const u=Ns(t.dataset.theme);r.setState({activeTheme:u}),P("تم تغيير مظهر شلتنا بنجاح","gold")}else if(e==="open-stats-modal")b.tap(),r.setState({showSettingsModal:!0,settingsTab:"stats"});else if(e==="close-stats-modal"||e==="close-stats-modal-bg"&&s.target===t)r.setState({showSettingsModal:!1,showStatsModal:!1});else if(e==="select-pack")b.tap(),r.setState({activePackId:a.activePackId===t.dataset.id?"":t.dataset.id});else if(e==="edit-pack")b.tap(),r.setState({editingPackId:t.dataset.id||"",editingQuestion:-1});else if(e==="delete-pack"){if(!window.confirm("حذف هذه الحزمة نهائياً؟"))return;an(t.dataset.id),r.setState({activePackId:"",editingPackId:""})}else if(e==="edit-pack-question"){b.tap();const u=Number(t.dataset.index),h=(d=ie().find(m=>m.id===a.editingPackId))==null?void 0:d.questions[u];if(!h)return;r.setState({editingQuestion:u});const v={"pack-q-text":h.text,"pack-q-answer":h.answer,"pack-q-w1":h.wrong[0],"pack-q-w2":h.wrong[1],"pack-q-w3":h.wrong[2]};for(const[m,w]of Object.entries(v)){const _=document.getElementById(m);_&&(_.value=w||"")}(p=document.getElementById("pack-q-text"))==null||p.focus()}else if(e==="set-font-size")b.tap(),Ws(t.dataset.size),i();else if(e==="remove-pack-question"){const u=ie().find(h=>h.id===a.editingPackId);if(!u)return;u.questions.splice(Number(t.dataset.index),1),r.state.editingQuestion=-1,ot(u),r.setState({})}else if(e==="share-pack"){const u=ie().find(v=>v.id===t.dataset.id);if(!u)return;const h=new URL(window.location.pathname,window.location.origin);h.hash=`pack=${rn(u)}`,await o(h.toString(),"تم نسخ رابط الحزمة — أرسله للشلة")}else if(e==="clear-group-history"){if(!window.confirm("تصفير سجل الشلة على هذا الجهاز؟"))return;tn(),r.setState({})}else if(e==="report-question"){const u=r.currentQuestion;if(!u||a.reportedQuestions.includes(u.id))return;b.tap();try{await Mo({id:u.id,text:u.text,answer:u.answer||""}),r.setState({reportedQuestions:[...a.reportedQuestions,u.id]}),P("شكراً، وصلنا بلاغك عن السؤال","gold")}catch(h){P(h.message,"error")}}else if(e==="offline-download"){b.tap(),P("جارٍ تحميل الأسئلة للعب بدون إنترنت...","gold");const u=await Ks();await js(),P(u.ok?"جاهز! اللعب على نفس الجهاز يعمل بدون إنترنت":"تعذر تحميل بعض الملفات — حاول مجدداً",u.ok?"gold":"error")}else e==="reset-memory"&&(b.tap(),he.reset(),P("تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!","gold"),i())}const Io=Object.freeze(Object.defineProperty({__proto__:null,actions:Co,handle:To},Symbol.toStringTag,{value:"Module"})),Eo=900,zo=1700,ms=24,Ao=33,ys=new WeakSet;function mt(){var e;return document.documentElement.dataset.reducedMotion!=="true"&&!((e=window.matchMedia)!=null&&e.call(window,"(prefers-reduced-motion: reduce)").matches)}function Us(e,t){(e==null?void 0:e.type)==="trivia"&&mt()?setTimeout(t,Eo):t()}function Lo(e){mt()&&e.querySelectorAll("[data-count-from]").forEach(t=>{if(ys.has(t))return;ys.add(t);const s=Number(t.dataset.countFrom),a=Number(t.dataset.countTo);if(!Number.isFinite(s)||!Number.isFinite(a)||s===a)return;t.textContent=String(s);let n=0;setTimeout(function o(){n+=1,t.textContent=String(Math.round(s+(a-s)*n/ms)),n<ms&&setTimeout(o,Ao)},zo)})}const _o=600,Po=80;function Do(){let e=null,t=null;const s=()=>{clearTimeout(e),t==null||t.classList.remove("rm-holding"),t=null};document.addEventListener("pointerdown",a=>{var o,i;const n=(i=(o=a.target).closest)==null?void 0:i.call(o,"[data-hold]");n&&(s(),t=n,n.classList.add("rm-holding"),e=setTimeout(()=>{s(),n.dataset.held="1",n.click()},_o))}),["pointerup","pointercancel"].forEach(a=>document.addEventListener(a,s)),document.addEventListener("contextmenu",a=>{var n,o;(o=(n=a.target).closest)!=null&&o.call(n,"[data-hold]")&&a.preventDefault()}),window.addEventListener("click",a=>{var o,i;const n=(i=(o=a.target).closest)==null?void 0:i.call(o,"[data-hold]");if(n){if(n.dataset.held==="1"||a.detail===0){delete n.dataset.held;return}a.preventDefault(),a.stopImmediatePropagation()}},!0)}function Qs(e,t,s){const a=document.createElement("div");return a.className=e,a.setAttribute("aria-hidden","true"),a.textContent=t,document.body.appendChild(a),setTimeout(()=>a.remove(),s),a}function Oo(){window.addEventListener("click",s=>{var d,p;const a=(p=(d=s.target).closest)==null?void 0:p.call(d,'[data-action="taboo-act"]');if(!a||!mt())return;if(a.dataset.kind==="fault"){Qs("rm-foul","ممنوع!",900);return}const n=document.querySelector(".taboo-card");if(!n)return;const o=n.getBoundingClientRect(),i=n.cloneNode(!0);i.className=`taboo-card rm-ghost ${a.dataset.kind==="correct"?"is-right":"is-left"}`,Object.assign(i.style,{left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,transform:""}),document.body.appendChild(i),setTimeout(()=>i.remove(),450)},!0);let e=null;const t=()=>{e&&(e.card.style.transform=""),e=null};document.addEventListener("pointerdown",s=>{var n,o;const a=(o=(n=s.target).closest)==null?void 0:o.call(n,".taboo-card:not(.rm-ghost)");a&&document.querySelector('[data-action="taboo-act"][data-kind="correct"]')&&(e={card:a,x:s.clientX,dx:0})}),document.addEventListener("pointermove",s=>{e&&(e.dx=s.clientX-e.x,e.card.style.transform=`translateX(${e.dx}px) rotate(${e.dx*.03}deg)`)}),document.addEventListener("pointerup",()=>{var a;if(!e)return;const{dx:s}=e;t(),Math.abs(s)>Po&&((a=document.querySelector(`[data-action="taboo-act"][data-kind="${s>0?"correct":"skip"}"]`))==null||a.click())}),document.addEventListener("pointercancel",t)}function Ro(){["3","2","1"].forEach((e,t)=>setTimeout(()=>Qs("rm-countdown",e,480),t*500))}function Vo(e,t,s){if(!mt()||e.screen===t)return;e.screen==="play"&&(t==="lobby"||t==="home")&&e.currentIndex===0&&e.phase!=="reveal"&&!e.isSpy&&!e.isTaboo&&Ro(),e.screen==="summary"&&t==="play"&&setTimeout(()=>s(60),1300)}function No(){Do(),Oo()}const Bo=2e4,Ho=1e4,Go=8;function jo(){return typeof crypto<"u"&&crypto.getRandomValues?String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5):String(Math.floor(1e5+Math.random()*9e5))}function Ue(e){const t=typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(6))).map(s=>s.toString(16).padStart(2,"0")).join(""):Math.random().toString(36).slice(2,12);return`${e}-${t}`}function Ko(){return typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(8))).map(e=>e.toString(16).padStart(2,"0")).join(""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}class Fo{constructor(){this.ws=null,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0,this.guests=new Set,this.handlers={onHostGuestJoin:()=>{},onHostGuestLeave:()=>{},onGuestConnected:()=>{},onGuestDisconnected:()=>{},onReconnecting:()=>{},onReconnected:()=>{},onMessage:()=>{},onError:()=>{},onRoleChange:()=>{},onRoomLock:()=>{}},this._pingTimer=null,this._reconnectTimer=null,this._reconnectAttempts=0,this._intentionalClose=!1,this._outbox=[],this._ready=!1,this.hasServerMatch=!1,this.hostStateStored=!1,this._boundWakeup=()=>this._handleWakeup(),typeof document<"u"&&document.addEventListener("visibilitychange",this._boundWakeup),typeof window<"u"&&window.addEventListener("online",this._boundWakeup)}setHandlers(t){this.handlers={...this.handlers,...t}}_clearTimers(){clearInterval(this._pingTimer),clearTimeout(this._reconnectTimer),this._pingTimer=null,this._reconnectTimer=null}_startHeartbeat(){clearInterval(this._pingTimer),this._pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send("PING")}catch{}},Bo)}_stampEnvelope(t){return t._sys==="CLOSE_ROOM"||t._sys==="LEAVE"||t._sys==="LEAVE_KEEP_ROOM"?JSON.stringify(t):(this._seq+=1,JSON.stringify({...t,_seq:this._seq,_nonce:Ko()}))}_flushOutbox(){if(!this._ready||!this.ws||this.ws.readyState!==WebSocket.OPEN||!this._outbox.length)return;const t=this._outbox.splice(0,this._outbox.length);for(let s=0;s<t.length;s++)try{this.ws.send(this._stampEnvelope(t[s]))}catch{this._outbox.unshift(...t.slice(s));break}}_handleWakeup(){if(!(typeof document<"u"&&document.visibilityState==="hidden")&&!(this._intentionalClose||!this.roomKey||!this.role)){if(this.ws&&this.ws.readyState===WebSocket.OPEN){try{this.ws.send("PING")}catch{}return}(!this.ws||this.ws.readyState===WebSocket.CLOSED)&&(clearTimeout(this._reconnectTimer),this._reconnectTimer=null,this._attemptReconnect())}}_buildUrl(t){const s=new URLSearchParams({roomKey:this.roomKey,role:this.role,peerId:this.myPeerId,create:t?"1":"0",isVip:this.isVip?"1":"0",auth:"msg"});return`${Pa}?${s.toString()}`}_openSocket(t){return new Promise((s,a)=>{let n=!1,o=null;const i=new WebSocket(this._buildUrl(t));this.ws=i,this._ready=!1,o=setTimeout(()=>{if(!n){n=!0;try{i.close(1e3,"TIMEOUT")}catch{}a(new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"))}},Ho),i.addEventListener("open",()=>{this._seq=0,i.send(JSON.stringify({_sys:"AUTH",sessionKey:t?"":this._sessionKey,hostToken:this.isVip&&this.role==="host"?this.vipHostToken:""})),this._startHeartbeat()}),i.addEventListener("message",d=>{if(typeof d.data!="string"||d.data==="PONG")return;let p;try{p=JSON.parse(d.data)}catch{return}if(!(!p||typeof p!="object")){if(p._sys==="HOST_READY"){const u=this.role!=="host";this.role="host",this._ready=!0,this.hasServerMatch=!!p.hasMatch,this.serverAuthority=!!p.serverAuthority,this.supportsHostBackup=!!p.hostBackup,p.sessionKey&&(this._sessionKey=String(p.sessionKey)),n||(n=!0,clearTimeout(o),s({peerId:this.myPeerId})),Array.isArray(p.guestIds)&&(this.guests=new Set(p.guestIds)),u&&this.handlers.onRoleChange("host"),this.handlers.onRoomLock(!!p.locked),this._flushOutbox();return}if(p._sys==="GUEST_READY"){this.role==="host"&&(this.role="guest",this.handlers.onRoleChange("guest")),this._ready=!0,this.serverAuthority=!!p.serverAuthority,this.supportsHostBackup=!!p.hostBackup,p.sessionKey&&(this._sessionKey=String(p.sessionKey));const u=p.peerId||this.myPeerId;n||(n=!0,clearTimeout(o),s({peerId:u})),this._flushOutbox(),this.handlers.onGuestConnected(u);return}if(p._sys==="ROOM_LOCK"){this.handlers.onRoomLock(!!p.locked);return}if(p._sys==="GUEST_JOIN"&&p.peerId){this.guests.add(p.peerId),this.handlers.onHostGuestJoin(p.peerId);return}if(p._sys==="GUEST_LEAVE"&&p.peerId){const u=p.intentional!==!1;u&&this.guests.delete(p.peerId),this.handlers.onHostGuestLeave(p.peerId,u);return}p.type&&this.handlers.onMessage({type:p.type,data:p.data},p.from||"host")}}),i.addEventListener("close",d=>{if(clearTimeout(o),this.ws===i&&(this._ready=!1,clearInterval(this._pingTimer),this._pingTimer=null),!n){if(n=!0,d.code===4009){const p=new Error("CODE_IN_USE");p.code=4009,a(p);return}if(d.code===4010){a(new Error("الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة"));return}if(d.code===4011){a(new Error("الغرفة مقفلة من قِبل القائد"));return}if(d.code===4008){a(new Error("محاولات كثيرة جداً — انتظر بضع دقائق وحاول مجدداً"));return}if(d.code===4004){a(new Error(this.isVip?"رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة":"الغرفة غير موجودة أو أُغلقت — تأكد من الكود"));return}a(new Error("تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً"));return}if(!(this._intentionalClose||this.ws!==i)){if(d.code===4e3||d.code===4003||d.code===4004||d.code===4002){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&d.code!==4003?this.handlers.onGuestDisconnected("أُغلقت الغرفة من قِبل قائد الغرفة"):this.role==="host"&&this.handlers.onError(new Error(d.code===4002?"تم فتح الغرفة من جلسة أخرى":"انتهت جلسة الغرفة على الخادم"));return}this._scheduleReconnect()}}),i.addEventListener("error",()=>{})})}_scheduleReconnect(){if(this._intentionalClose||!this.roomKey||!this.role||this._reconnectTimer)return;if(this._reconnectAttempts>=Go){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected("انقطع الاتصال بالغرفة — تحقق من الإنترنت"):this.handlers.onError(new Error("انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت"));return}const t=Math.min(5e3,600*Math.pow(1.6,this._reconnectAttempts));this._reconnectAttempts+=1,this._reconnectAttempts===1&&this.handlers.onReconnecting(),this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=null,this._attemptReconnect()},t)}async _attemptReconnect(){var t,s;if(!(this._intentionalClose||!this.roomKey||!this.role))try{await this._openSocket(!1),this._reconnectAttempts=0,this.handlers.onReconnected()}catch(a){if((t=a==null?void 0:a.message)!=null&&t.includes("غير موجودة")||(s=a==null?void 0:a.message)!=null&&s.includes("أغلق")){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected(a.message):this.handlers.onError(a);return}this._scheduleReconnect()}}getSession(){return!this.role||!this.roomKey||!this._sessionKey?null:{role:this.role,roomKey:this.roomKey,roomCode:this.roomCode,isVip:this.isVip,vipHostToken:this.vipHostToken,myPeerId:this.myPeerId,sessionKey:this._sessionKey}}async resume(t){this.destroy(!1),this._intentionalClose=!1,this.role=t.role,this.roomKey=t.roomKey,this.roomCode=t.roomCode,this.isVip=!!t.isVip,this.vipHostToken=t.vipHostToken||"",this.myPeerId=t.myPeerId,this._sessionKey=t.sessionKey;try{await this._openSocket(!1)}catch(s){throw this.destroy(!1),s}}setRoomLock(t){this._sendRaw({_sys:"LOCK_ROOM",locked:!!t})}endMatch(){this.hasServerMatch=!1,this.hostStateStored=!1,this._sendRaw({_sys:"END_MATCH"})}destroy(t=!0,s=!1){if(this._intentionalClose=!0,this._clearTimers(),this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.role==="host"&&s&&!this.isVip?this.ws.send(JSON.stringify({_sys:"LEAVE_KEEP_ROOM"})):this.role==="host"&&t?this.ws.send(JSON.stringify({_sys:"CLOSE_ROOM"})):this.role==="guest"&&this.ws.send(JSON.stringify({_sys:"LEAVE"}))}catch{}if(this.ws){try{this.ws.close(1e3,"CLIENT_LEAVE")}catch{}this.ws=null}this.guests.clear(),this._outbox=[],this._reconnectAttempts=0,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0,this._ready=!1,this.hasServerMatch=!1,this.hostStateStored=!1}async createRoom(t=5){this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!1,this.myPeerId=Ue("host");for(let s=0;s<=t;s++){const a=jo();this.roomCode=a,this.roomKey=`pub-${a}`;try{return await this._openSocket(!0),{code:a,peerId:this.myPeerId}}catch(n){if((n==null?void 0:n.code)===4009&&s<t)continue;throw this.destroy(!1),n}}throw this.destroy(!1),new Error("تعذر إنشاء غرفة جديدة — حاول مجدداً")}async joinRoom(t){const a=String(t||"").replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[۰-۹]/g,n=>String(n.charCodeAt(0)-1776)).replace(/\D/g,"").slice(0,6);if(a.length!==6&&a.length!==4)throw new Error("أدخل كود الغرفة المكون من 6 أرقام");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!1,this.roomCode=a,this.roomKey=`pub-${a}`,this.myPeerId=Ue("g");try{return await this._openSocket(!1),{code:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async createVipRoomWithKey(t,s=""){const a=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!a)throw new Error("مفتاح غرفة كبار الشخصيات غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!0,this.vipHostToken=String(s||""),this.roomCode="VIP",this.roomKey=`vip-${a}`,this.myPeerId=Ue("vhost");try{return await this._openSocket(!0),{inviteKey:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async joinVipRoomByInvite(t){const s=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!s)throw new Error("رابط الدعوة غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!0,this.roomCode="VIP",this.roomKey=`vip-${s}`,this.myPeerId=Ue("vg");try{return await this._openSocket(!1),{inviteKey:s,peerId:this.myPeerId}}catch(a){throw this.destroy(!1),a}}_sendRaw(t){if(this._ready&&this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(this._stampEnvelope(t)),!0}catch{}return!this._intentionalClose&&this.roomKey&&this._outbox.length<30?(this._outbox.push(t),!0):!1}sendToServer(t,s={}){return this._sendRaw({type:t,data:s})}sendToHost(t,s={}){return this._sendRaw({type:t,data:s})}sendToGuest(t,s,a={}){return this._sendRaw({to:t,type:s,data:a})}broadcast(t,s={},a=null){const n=a?{exclude:a,type:t,data:s}:{type:t,data:s};return this._sendRaw(n)}kickGuest(t,s="الغرفة ممتلئة حالياً"){this.guests.delete(t),this._sendRaw({_sys:"KICK",to:t,reason:s})}}const M=new Fo,Ft=`${X}room_session_v1`,Wo=10800*1e3;function Uo(e){try{sessionStorage.setItem(Ft,JSON.stringify({...e,savedAt:Date.now()}))}catch{}}function Qo(){try{const e=JSON.parse(sessionStorage.getItem(Ft)||"null");if(e!=null&&e.peer&&(e!=null&&e.state)&&Date.now()-e.savedAt<Wo)return e}catch{}return null}function $e(){try{sessionStorage.removeItem(Ft)}catch{}}const De=new Map,Yo=/^#[0-9a-fA-F]{6}$/,Ys=new Set(["trivia","who","poll","open"]),Xo=new Set(["candle","key","rain","silhouettes","flame","mask"]);function I(e,t){return String(e??"").replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,t)}function R(e,t=0,s=0,a=1e6){const n=Number(e);return Number.isFinite(n)?Math.max(s,Math.min(a,Math.round(n))):t}function oe(e,t=[]){return Array.isArray(e)?e.slice(0,12).map((s,a)=>{var n,o,i;return{id:I((s==null?void 0:s.id)||`p-${a}`,48),name:I((s==null?void 0:s.name)||`لاعب ${a+1}`,18)||`لاعب ${a+1}`,color:Yo.test(String((s==null?void 0:s.color)||""))?s.color:"#F43F5E",isHost:!!(s!=null&&s.isHost),team:(s==null?void 0:s.team)==="gold"?"gold":"red",hearts:R(s==null?void 0:s.hearts,3,0,5),eliminated:!!(s!=null&&s.eliminated),lifelines:{fifty:((n=s==null?void 0:s.lifelines)==null?void 0:n.fifty)!==!1,time:((o=s==null?void 0:s.lifelines)==null?void 0:o.time)!==!1,double:((i=s==null?void 0:s.lifelines)==null?void 0:i.double)!==!1},vipSlotId:s!=null&&s.vipSlotId?I(s.vipSlotId,24):null,vipLabel:s!=null&&s.vipLabel?I(s.vipLabel,28):null,score:R(s==null?void 0:s.score,0,0,1e6),streak:R(s==null?void 0:s.streak,0,0,200),bestStreak:R(s==null?void 0:s.bestStreak,0,0,200),correctCount:R(s==null?void 0:s.correctCount,0,0,200),clutchCount:R(s==null?void 0:s.clutchCount,0,0,200),totalSpeedMs:R(s==null?void 0:s.totalSpeedMs,0,0,1e7),speedSamples:R(s==null?void 0:s.speedSamples,0,0,200),spotlightCount:R(s==null?void 0:s.spotlightCount,0,0,200)}}):t}function Xs(e,t=0){return{id:I((e==null?void 0:e.id)||`q-${t}`,48),cat:I((e==null?void 0:e.cat)||"general",24),kidsCat:e!=null&&e.kidsCat?I(e.kidsCat,24):void 0,engCat:e!=null&&e.engCat?I(e.engCat,24):void 0,mlCat:e!=null&&e.mlCat?I(e.mlCat,24):void 0,vibe:e!=null&&e.vibe?I(e.vibe,24):void 0,diff:["easy","medium","hard"].includes(e==null?void 0:e.diff)?e.diff:void 0,type:Ys.has(e==null?void 0:e.type)?e.type:"trivia",text:I((e==null?void 0:e.text)||"",260),answer:(e==null?void 0:e.answer)!==void 0?I(e.answer,140):void 0,options:Array.isArray(e==null?void 0:e.options)?e.options.slice(0,8).map(s=>I(s,140)):void 0,placeholder:e!=null&&e.placeholder?I(e.placeholder,80):void 0,author:e!=null&&e.author?I(e.author,24):void 0,art:Xo.has(e==null?void 0:e.art)?e.art:void 0,artDesc:e!=null&&e.artDesc?I(e.artDesc,160):void 0,wildcard:(e==null?void 0:e.wildcard)==="double"||(e==null?void 0:e.wildcard)==="lightning"?e.wildcard:null,isTieBreaker:!!(e!=null&&e.isTieBreaker),isCompat:!!(e!=null&&e.isCompat)}}function St(e){return Array.isArray(e)?e.slice(0,40).map((t,s)=>Xs(t,s)):[]}function Qe(e){if(!e||typeof e!="object")return null;const t={};if(e.perPlayer&&typeof e.perPlayer=="object")for(const[a,n]of Object.entries(e.perPlayer).slice(0,16))t[I(a,48)]={value:I((n==null?void 0:n.value)??"",140),label:I((n==null?void 0:n.label)??"لم يجب",140),won:!!(n!=null&&n.won),earned:R(n==null?void 0:n.earned,0,0,1e4),penalty:R(n==null?void 0:n.penalty,0,0,1e4),doubled:!!(n!=null&&n.doubled),lostHeart:!!(n!=null&&n.lostHeart),eliminated:!!(n!=null&&n.eliminated)};const s={};if(e.tally&&typeof e.tally=="object")for(const[a,n]of Object.entries(e.tally).slice(0,16))s[I(a,140)]=R(n,0,0,50);return{question:I(e.question||"",260),type:Ys.has(e.type)?e.type:"trivia",cat:I(e.cat||"",24),wildcard:e.wildcard==="double"||e.wildcard==="lightning"?e.wildcard:null,tally:s,compatMatched:!!e.compatMatched,winningKey:Array.isArray(e.winningKey)?e.winningKey.slice(0,16).map(a=>I(a,140)):I(e.winningKey??"",140),headline:I(e.headline||"",180),perPlayer:t}}function G(){const e=r.state;e.role==="host"&&e.screen==="lobby"&&(M.hasServerMatch||M.hostStateStored)&&M.endMatch(),M.broadcast("LOBBY_SYNC",{players:e.players,spectators:e.spectators||[],selectedCats:e.selectedCats,gameMode:e.gameMode,difficulty:e.difficulty,customTimerSec:e.customTimerSec,vipVibe:e.vipVibe,vipMode:e.vipMode,isVip:e.isVip,isKids:e.isKids,kidsCat:e.kidsCat,isEnglish:e.isEnglish,engCat:e.engCat,isMostLikely:e.isMostLikely,mostLikelyCat:e.mostLikelyCat,isTaboo:e.isTaboo,tabooCat:e.tabooCat,tabooDurationSec:e.tabooDurationSec,isSpy:e.isSpy,spyCat:e.spyCat,spyDurationSec:e.spyDurationSec,roundCount:e.roundCount,maxPlayers:e.maxPlayers})}function Jo({startTimer:e,stopTimer:t,triggerHostReveal:s,patchAnswerProgress:a,onHostSpyVote:n,onHostSpyGuess:o,onHostSpyLeave:i,onGuestSpyTimerStart:d,onSpyTimerStop:p,onHostTabooAction:u,onHostTabooSyncGuest:h,onHostTabooLeave:v,onGuestTabooTimerStart:m,onTabooTimerStop:w,onSpyResult:_,onHostStateRestore:C}){M.setHandlers({onRoleChange(f){r.setState({role:f})},onRoomLock(f){r.state.roomLocked!==f&&r.setState({roomLocked:f})},onHostGuestJoin(f){b.joined()},onHostGuestLeave(f,l=!0){const S=r.state;if((S.spectators||[]).some(V=>V.id===f)){const V=(S.spectators||[]).filter(N=>N.id!==f);r.setState({spectators:V}),S.screen==="lobby"&&G();return}const D=S.players.find(V=>V.id===f);if(S.screen!=="lobby"&&!l){D&&P(`انقطع اتصال ${D.name} مؤقتاً — بانتظار عودته تلقائياً...`,"gold");return}De.delete(f);const O=S.players.filter(V=>V.id!==f);if(r.setState({players:O}),S.screen==="lobby"&&G(),D&&P(`خرج ${D.name} من الغرفة`,"error"),S.isSpy&&S.screen==="play"){typeof i=="function"&&i(f);return}if(S.isTaboo&&S.screen==="play"){typeof v=="function"&&v(f);return}!M.serverAuthority&&S.screen==="play"&&S.phase==="question"&&O.length>0&&r.allPlayersAnswered()&&s()},onGuestConnected(f){b.joined();const l=r.state;r.setState({role:"guest",myId:f,connected:!0,connecting:!1,errorMsg:""}),l.isDisplay&&M.sendToServer("DISPLAY_MODE",{}),M.sendToHost("JOIN_HELLO",{id:f,display:!!l.isDisplay,name:l.isDisplay?"شاشة العرض":I(l.myName||"ضيف",18),inviteKey:l.isVip?l.vipInviteKey:""}),l.screen==="home"&&P(l.isVip?"تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!":"تم الاتصال بغرفة شلتنا!","gold")},onGuestDisconnected(f){t(),$e(),r.state.playMode==="online"&&r.state.screen!=="home"&&(r.setState({connected:!1,reconnecting:!1}),P(f||"انقطع الاتصال بالغرفة","error"))},onReconnecting(){r.state.playMode==="online"&&r.state.screen!=="home"&&r.setState({connected:!1,reconnecting:!0})},onReconnected(){const f=r.state;f.playMode==="online"&&f.screen!=="home"&&(r.setState({connected:!0,reconnecting:!1}),f.role==="host"&&f.screen==="lobby"&&!M.hasServerMatch&&G(),P("تمت إعادة الاتصال بالغرفة بنجاح!","gold"))},onMessage({type:f,data:l},S){var D,O,V,N,K;if(!l||typeof l!="object")return;const c=r.state;if(c.role==="host"&&S!=="server"){if(f==="JOIN_HELLO"){const k=c.players.some($=>$.id===S);if(c.screen!=="lobby"){const $=M.serverAuthority&&!c.isSpy&&!c.isTaboo;if(k){if($)return;if(c.isSpy&&c.spyState){const j=c.spyState,es=(j.spyIds||[]).includes(S),va=j.phase==="discuss"?Math.floor((Date.now()-(j.startedAt||Date.now()))/1e3):0,$a=Math.max(0,(j.durationSec||180)-va);M.sendToGuest(S,"SPY_ROLE",{isSpy:es,isSpectator:!1,word:es?"":j.secretWord,categoryLabel:j.categoryLabel,starterQuestion:j.starterQuestion,durationSec:$a,players:c.players}),j.phase!=="discuss"&&M.sendToGuest(S,"SPY_STATE",{phase:j.phase,votes:j.votes||{},spyIds:j.phase==="spy_guess"||j.phase==="result"?j.spyIds:[],guessOptions:j.phase==="spy_guess"?j.guessOptions:[],secretWord:j.phase==="result"?j.secretWord:"",winner:j.winner,resultHeadline:j.resultHeadline});return}if(c.isTaboo&&c.tabooState){typeof h=="function"&&h(S,!1);return}const H=c.buzzerHolder&&c.buzzerPausedAt?c.buzzerPausedAt:Date.now(),Ae=Math.floor((H-(c.roundStartedAt||H))/1e3),Le=Math.max(0,(c.roundDurationSec||15)-Ae),Fe=c.buzzerHolder&&c.buzzerDeadline?Math.max(0,c.buzzerDeadline-Date.now()):0;M.sendToGuest(S,"REJOIN_SYNC",{screen:c.screen,phase:c.phase,gameMode:c.gameMode,isVip:c.isVip,vipMode:c.vipMode,isKids:c.isKids,kidsCat:c.kidsCat,isEnglish:c.isEnglish,engCat:c.engCat,isMostLikely:c.isMostLikely,mostLikelyCat:c.mostLikelyCat,isSpy:c.isSpy,spyCat:c.spyCat,difficulty:c.difficulty,customTimerSec:c.customTimerSec,players:c.players,deck:c.deck,currentIndex:c.currentIndex,answers:c.phase==="reveal"?c.answers:Object.fromEntries(Object.keys(c.answers).map(j=>[j,{value:j===S?c.answers[j].value:"__locked__",timeMs:0}])),openVotes:c.openVotes,buzzerHolder:c.buzzerHolder,buzzerLockedOut:c.buzzerLockedOut,buzzerDeadline:c.buzzerDeadline,buzzerRemainingMs:Fe,buzzerPenalties:c.buzzerPenalties,lastRoundResult:c.lastRoundResult,remainingSec:Le,roundDurationSec:c.roundDurationSec});return}if(c.isVip&&!!!(c.vipInviteKey&&l.inviteKey===c.vipInviteKey)){M.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const L=I(l.name||"متفرّج",18)||"متفرّج",B=[...(c.spectators||[]).filter(H=>H.id!==S),{id:S,name:L,display:!!l.display}];if(r.setState({spectators:B}),c.isTaboo&&c.tabooState){typeof h=="function"&&h(S,!0),P(`انضم ${L} كمتفرّج في الجمهور 👁️`,"gold");return}if(c.isSpy&&c.spyState){const H=c.spyState,Ae=H.phase==="discuss"?Math.max(0,(H.durationSec||180)-Math.floor((Date.now()-(H.startedAt||Date.now()))/1e3)):H.timeLeft||0;M.sendToGuest(S,"SPY_ROLE",{isSpectator:!0,isSpy:!1,word:"",categoryLabel:H.categoryLabel||"",starterQuestion:H.starterQuestion||"",durationSec:Ae,players:c.players}),H.phase!=="discuss"&&M.sendToGuest(S,"SPY_STATE",{phase:H.phase,votes:H.votes||{},spyIds:H.phase==="spy_guess"||H.phase==="result"?H.spyIds:[],guessOptions:H.phase==="spy_guess"?H.guessOptions:[],secretWord:H.phase==="result"?H.secretWord:"",winner:H.winner,resultHeadline:H.resultHeadline}),P(`انضم ${L} كمتفرّج في الجمهور 👁️`,"gold");return}if($){P(`انضم ${L} كمتفرّج في الجمهور 👁️`,"gold");return}const W=c.buzzerHolder&&c.buzzerPausedAt?c.buzzerPausedAt:Date.now(),q=Math.floor((W-(c.roundStartedAt||W))/1e3),fe=Math.max(0,(c.roundDurationSec||15)-q),ze=c.buzzerHolder&&c.buzzerDeadline?Math.max(0,c.buzzerDeadline-Date.now()):0;M.sendToGuest(S,"REJOIN_SYNC",{isSpectator:!0,spectators:B,screen:c.screen,phase:c.phase,gameMode:c.gameMode,isVip:c.isVip,vipMode:c.vipMode,isKids:c.isKids,kidsCat:c.kidsCat,isEnglish:c.isEnglish,engCat:c.engCat,isMostLikely:c.isMostLikely,mostLikelyCat:c.mostLikelyCat,isSpy:c.isSpy,spyCat:c.spyCat,difficulty:c.difficulty,customTimerSec:c.customTimerSec,players:c.players,deck:c.deck,currentIndex:c.currentIndex,answers:c.phase==="reveal"?c.answers:{},openVotes:c.openVotes,buzzerHolder:c.buzzerHolder,buzzerLockedOut:c.buzzerLockedOut,buzzerDeadline:c.buzzerDeadline,buzzerRemainingMs:ze,buzzerPenalties:c.buzzerPenalties,lastRoundResult:c.lastRoundResult,remainingSec:fe,roundDurationSec:c.roundDurationSec}),P(`انضم ${L} كمتفرّج في الجمهور 👁️`,"gold");return}if(c.isVip&&!!!(c.vipInviteKey&&l.inviteKey===c.vipInviteKey)){M.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const E=I(l.name||"ضيف",18)||"ضيف";if(l.display&&!k){const $=[...(c.spectators||[]).filter(L=>L.id!==S),{id:S,name:E,display:!0}];r.setState({spectators:$}),M.sendToGuest(S,"SPECTATOR_MODE",{isSpectator:!0}),G(),P("اتصلت شاشة العرض","gold");return}if(!k&&c.players.length>=c.maxPlayers){const $=[...(c.spectators||[]).filter(L=>L.id!==S),{id:S,name:E}];r.setState({spectators:$}),M.sendToGuest(S,"SPECTATOR_MODE",{isSpectator:!0}),G(),P(`الغرفة ممتلئة — انضم ${E} كمتفرّج 👁️`,"gold");return}const x=c.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null,z=k?c.players.map($=>$.id===S?{...$,name:E}:$):[...c.players,Z(S,E,c.players.length,!1,x)];r.setState({players:z,connected:z.length>1}),G(),k||P(`انضم ${E} (${z.length}/${c.maxPlayers})`,"gold");return}const T=(c.spectators||[]).find(k=>k.id===S);if(f==="REACTION"&&T){const k=Date.now();if(k-(De.get(S)||0)<700)return;De.set(S,k);const E=String(l.reactionId||"");b.pop(),Ze(E,`${T.name} (جمهور)`),M.broadcast("REACTION",{reactionId:E,senderName:`${T.name} (جمهور)`},S);return}const A=c.players.find(k=>k.id===S);if(!A)return;if(f==="TABOO_ACTION"&&c.isTaboo&&c.screen==="play"&&c.tabooState){const k=I(l.kind||"",16),E=c.tabooState,x=S===E.describerId,z=A.team!==E.activeTeam;(k==="fault"&&(x||z)||(k==="correct"||k==="skip")&&x)&&typeof u=="function"&&u(k);return}if(f==="SUBMIT_ANSWER"&&c.screen==="play"&&c.phase==="question"){if(typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex||c.answers[S]!==void 0)return;const k=r.currentQuestion;if(!k)return;let E="";if(k.type==="open")E=I(l.value,90);else{const z=String(l.value??""),$=new Set(r.getOptionsForQuestion(k).map(L=>L.id));E=z===""?"":$.has(z)?z:""}const x=r.recordAnswer(S,E,{silent:!0});b.tap(),M.broadcast("ANSWER_COUNT",{roundIndex:c.currentIndex,answeredIds:Object.keys(x)}),r.allPlayersAnswered(x)?s():typeof a=="function"&&a();return}if(f==="OPEN_VOTE"&&c.screen==="play"&&c.phase==="reveal"){const k=String(l.targetId||"");if(!c.players.some(x=>x.id===k&&x.id!==S))return;r.voteBestOpenAnswer(S,k)&&(b.match(),M.broadcast("OPEN_VOTE_SYNC",{openVotes:r.state.openVotes,players:r.state.players}));return}if(f==="CUSTOM_Q"&&c.screen==="play"){const k=c.customCountByPlayer[S]||0;if(k>=3)return;const E=I(l.text,140);if(!E)return;r.setState({customCountByPlayer:{...c.customCountByPlayer,[S]:k+1}}),r.injectCustomQuestion(E,A.name),M.broadcast("CUSTOM_Q",{text:E,author:A.name},S),b.pop(),P(`${A.name} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}if(f==="USE_LIFELINE"&&c.screen==="play"&&c.phase==="question"){if(typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex)return;const k=l.kind;if(!["fifty","time","double"].includes(k)||A.eliminated||!((D=A.lifelines)!=null&&D[k]))return;const E=c.players.map(x=>x.id===S?{...x,lifelines:{...x.lifelines,[k]:!1}}:x);if(k==="double")r.state={...r.state,players:E,personalDoubles:{...c.personalDoubles,[S]:!0}},P(`${A.name} فعّل بطاقة التدبيل ×2!`,"gold");else if(k==="time"){const z=(c.roundDurationSec||15)+10,$=(c.timeLeft||0)+10;r.state={...r.state,players:E,roundDurationSec:z,timeLeft:$};const L=document.getElementById("hud-timer-value");L&&(L.textContent=`${$}ث`),M.broadcast("EXTEND_TIME",{roundIndex:c.currentIndex,addedSec:10,byName:A.name},S),P(`${A.name} مدّد وقت الجولة +10ث!`,"gold")}else r.state={...r.state,players:E};return}if(f==="SPY_VOTE"&&c.isSpy&&c.screen==="play"){typeof n=="function"&&n(S,I(l.targetId||"",48));return}if(f==="SPY_GUESS"&&c.isSpy&&c.screen==="play"){typeof o=="function"&&o(S,I(l.word||"",80));return}if(f==="REACTION"){const k=Date.now();if(k-(De.get(S)||0)<700)return;De.set(S,k);const E=String(l.reactionId||"");b.pop(),Ze(E,A.name),M.broadcast("REACTION",{reactionId:E,senderName:A.name},S);return}return}if(f==="KICKED"){M.destroy(),$e(),r.setState({screen:"home",isVip:!1,vipInviteKey:"",connected:!1,connecting:!1,errorMsg:I(l.reason,120)||"تعذر الدخول للغرفة"});return}if(f==="SPECTATOR_MODE"){r.setState({isSpectator:!!l.isSpectator}),l.isSpectator&&P("انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)","gold");return}if(f==="HOST_STATE_RESTORE"&&S==="server"){typeof C=="function"&&C(l);return}if(f==="HOST_MIGRATED"){const T=I(l.newHostId||"",48),A=I(l.removedPlayerId||"",48);if(!T)return;const k=T===c.myId||T===M.myPeerId;k?M.role="host":c.role==="host"&&(M.role="guest");const E=c.players.filter(z=>!A||z.id!==A).map(z=>({...z,isHost:z.id===T})),x=((O=E.find(z=>z.id===T))==null?void 0:O.name)||"قائد جديد";r.setState({role:k?"host":"guest",players:E}),b.joined(),P(k?"أصبحت أنت قائد الغرفة الآن! 👑":`انتقلت قيادة الغرفة إلى ${x} 👑`,"gold");return}if(f==="BUZZ_LOCKED"){if(c.screen!=="play"||c.phase!=="question"||typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex)return;const T=I(l.holderId||"",48),A=I(l.holderName||"",18),k=Array.isArray(l.lockedOut)?l.lockedOut.map(x=>I(x,48)):c.buzzerLockedOut,E=typeof l.remainingMs=="number"?Math.max(1e3,Math.min(15e3,l.remainingMs)):Math.max(1e3,Math.min(15e3,(Number(l.deadline)||Date.now()+7e3)-Date.now()));b.buzzer(),r.setState({buzzerHolder:T,buzzerLockedOut:k,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+E}),P(T===c.myId?"🔔 الجرس لك! أجب خلال 7 ثوانٍ!":`🔔 ${A} ضغط الجرس أولاً!`,"gold");return}if(f==="BUZZ_REOPEN"){if(c.screen!=="play"||c.phase!=="question"||typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex)return;const T=Array.isArray(l.lockedOut)?l.lockedOut.map(k=>I(k,48)):[],A=c.buzzerPausedAt?Math.max(0,Date.now()-c.buzzerPausedAt):0;b.mismatch(),r.setState({buzzerHolder:null,buzzerDeadline:0,buzzerPausedAt:0,roundStartedAt:(c.roundStartedAt||Date.now())+A,buzzerLockedOut:T,buzzerPenalties:l.penalties&&typeof l.penalties=="object"?l.penalties:c.buzzerPenalties}),P("إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔","error");return}if(f==="TABOO_SYNC"){const T=R(l.turnDurationSec,60,20,180),A=R(l.timeLeft,T,0,T),k=["ready","turn","turn_end","done"].includes(l.phase)?l.phase:"ready";k!=="turn"&&typeof w=="function"&&w();const E=l.card&&typeof l.card=="object"?{word:I(l.card.word||"",60),forbidden:Array.isArray(l.card.forbidden)?l.card.forbidden.slice(0,8).map(x=>I(x,40)):[]}:null;r.setState({screen:"play",isTaboo:!0,isSpectator:typeof l.isSpectator=="boolean"?l.isSpectator:c.isSpectator,players:oe(l.players,c.players),tabooState:{phase:k,roundNum:R(l.roundNum,1,1,20),totalRounds:R(l.totalRounds,4,1,20),activeTeam:l.activeTeam==="gold"?"gold":"red",describerId:I(l.describerId||"",48),describerName:I(l.describerName||"",18),redScore:R(l.redScore,0,0,500),goldScore:R(l.goldScore,0,0,500),turnHits:R(l.turnHits,0,0,100),turnFaults:R(l.turnFaults,0,0,100),turnSkips:R(l.turnSkips,0,0,100),turnDurationSec:T,turnStartedAt:Date.now()-(T-A)*1e3,timeLeft:A,cards:E?[E]:[],cardIndex:0,canSeeCard:!!l.canSeeCard,isDescriber:!!l.isDescriber}}),k==="turn"&&typeof m=="function"&&m(),k==="done"&&(b.fanfare(),J(55));return}if(f==="VIP_WHEEL_SPIN"){b.wheelTick();const T=Number((V=c.vipWheelState)==null?void 0:V.angle)||0,A=Number(l.angle)||0,k=!!l.spinning;if(r.setState({showVipWheel:!0,vipWheelState:{...c.vipWheelState,spinning:k,angle:A,targetPlayer:l.targetPlayer?I(l.targetPlayer,18):null,segment:l.segment||null,prompt:I(l.prompt||"",240)}}),k){const E=document.querySelector(".wheel-spinner");E&&te.fromTo(E,{rotation:T},{rotation:A,duration:3.35,ease:"power3.out"})}return}if(f==="LOBBY_SYNC"){typeof p=="function"&&p(),typeof w=="function"&&w(),t();const T=oe(l.players,c.players),A=T.some(k=>k.id===c.myId);r.setState({screen:c.screen==="summary"||c.screen==="play"?"lobby":c.screen,players:T,spectators:Array.isArray(l.spectators)?l.spectators.slice(0,15).map(k=>({id:I((k==null?void 0:k.id)||"",48),name:I((k==null?void 0:k.name)||"متفرّج",18),display:!!(k!=null&&k.display)})):c.spectators,isSpectator:A?!1:c.isSpectator,selectedCats:Array.isArray(l.selectedCats)?l.selectedCats.slice(0,15).map(k=>I(k,24)):c.selectedCats,gameMode:["classic","teams","survival","buzzer"].includes(l.gameMode)?l.gameMode:c.gameMode,difficulty:["all","easy","medium","hard"].includes(l.difficulty)?l.difficulty:c.difficulty,customTimerSec:R(l.customTimerSec,c.customTimerSec,0,60),vipVibe:I(l.vipVibe||c.vipVibe,24),vipMode:l.vipMode==="compat"?"compat":"classic",isVip:typeof l.isVip=="boolean"?l.isVip:c.isVip,isKids:typeof l.isKids=="boolean"?l.isKids:c.isKids,kidsCat:I(l.kidsCat||c.kidsCat,24),isEnglish:typeof l.isEnglish=="boolean"?l.isEnglish:c.isEnglish,engCat:I(l.engCat||c.engCat,24),isMostLikely:typeof l.isMostLikely=="boolean"?l.isMostLikely:c.isMostLikely,mostLikelyCat:I(l.mostLikelyCat||c.mostLikelyCat,24),isTaboo:typeof l.isTaboo=="boolean"?l.isTaboo:c.isTaboo,tabooCat:I(l.tabooCat||c.tabooCat,24),tabooDurationSec:R(l.tabooDurationSec,c.tabooDurationSec,30,120),isSpy:typeof l.isSpy=="boolean"?l.isSpy:c.isSpy,spyCat:I(l.spyCat||c.spyCat,24),spyDurationSec:R(l.spyDurationSec,c.spyDurationSec,60,600),roundCount:R(l.roundCount,c.roundCount,5,25),maxPlayers:R(l.maxPlayers,c.maxPlayers,1,10),connected:!0});return}if(f==="REJOIN_SYNC"){const T=["lobby","play","summary"].includes(l.screen)?l.screen:"play",A=["question","reveal"].includes(l.phase)?l.phase:"question",k=R(l.roundDurationSec,15,5,60),E=R(l.remainingSec,k,0,k);r.setState({isSpectator:!!l.isSpectator,spectators:Array.isArray(l.spectators)?l.spectators.slice(0,15).map(x=>({id:I((x==null?void 0:x.id)||"",48),name:I((x==null?void 0:x.name)||"متفرّج",18),display:!!(x!=null&&x.display)})):c.spectators,screen:T,phase:A,gameMode:["classic","teams","survival","buzzer"].includes(l.gameMode)?l.gameMode:c.gameMode,isVip:typeof l.isVip=="boolean"?l.isVip:c.isVip,vipMode:l.vipMode==="compat"?"compat":"classic",isKids:typeof l.isKids=="boolean"?l.isKids:c.isKids,kidsCat:I(l.kidsCat||c.kidsCat,24),isEnglish:typeof l.isEnglish=="boolean"?l.isEnglish:c.isEnglish,engCat:I(l.engCat||c.engCat,24),isMostLikely:typeof l.isMostLikely=="boolean"?l.isMostLikely:c.isMostLikely,mostLikelyCat:I(l.mostLikelyCat||c.mostLikelyCat,24),isSpy:typeof l.isSpy=="boolean"?l.isSpy:c.isSpy,spyCat:I(l.spyCat||c.spyCat,24),difficulty:["all","easy","medium","hard"].includes(l.difficulty)?l.difficulty:c.difficulty,customTimerSec:R(l.customTimerSec,c.customTimerSec,0,60),players:oe(l.players,c.players),deck:Array.isArray(l.deck)?St(l.deck):c.deck,currentIndex:R(l.currentIndex,c.currentIndex,0,40),answers:l.answers&&typeof l.answers=="object"?l.answers:{},openVotes:l.openVotes&&typeof l.openVotes=="object"?l.openVotes:{},buzzerHolder:l.buzzerHolder?I(l.buzzerHolder,48):null,buzzerLockedOut:Array.isArray(l.buzzerLockedOut)?l.buzzerLockedOut.map(x=>I(x,48)):[],buzzerPausedAt:l.buzzerHolder?Date.now():0,buzzerDeadline:typeof l.buzzerRemainingMs=="number"&&l.buzzerHolder?Date.now()+Math.max(1e3,Math.min(15e3,l.buzzerRemainingMs)):Number(l.buzzerDeadline)||0,buzzerPenalties:l.buzzerPenalties&&typeof l.buzzerPenalties=="object"?l.buzzerPenalties:{},lastRoundResult:Qe(l.lastRoundResult),roundStartedAt:Date.now()-(k-E)*1e3,roundDurationSec:k,timeLeft:E,connected:!0}),l.isSpectator&&P("انضممت في وضع الجمهور — مشاهدة وتفاعل حي 👁️","gold"),T==="play"&&A==="question"?e():t();return}if(f==="MATCH_SNAPSHOT"&&S==="server"){const T=R(l.roundDurationSec,15,5,120),A=R(l.remainingSec,T,0,T),k=oe(l.players,c.players),E=St(l.deck),x=I(l.matchId||"",32),z=x===c.matchId,$=l.buzzerHolder?I(l.buzzerHolder,48):null,L=q=>Array.isArray(q)?q.slice(0,12).map(fe=>I(fe,140)):[],B=q=>q&&typeof q=="object"?q:{},W={matchId:x,players:k,deck:E,isSpectator:!!l.isSpectator,gameMode:["classic","teams","survival","buzzer"].includes(l.gameMode)?l.gameMode:c.gameMode,customTimerSec:R(l.customTimerSec,0,0,60),isVip:!!l.isVip,vipMode:l.isCompat?"compat":"classic",isKids:!!l.isKids,isEnglish:!!l.isEnglish,isMostLikely:!!l.isMostLikely,isSpy:!1,isTaboo:!1,currentIndex:R(l.currentIndex,0,0,40),phase:l.phase==="reveal"?"reveal":"question",roundStartedAt:Date.now()-(T-A)*1e3,roundDurationSec:T,timeLeft:A,answers:B(l.answers),openVotes:B(l.openVotes),personalDoubles:B(l.personalDoubles),fiftyEliminated:L(l.fiftyEliminated),customCountByPlayer:{...c.customCountByPlayer,[c.myId]:R(l.customUsed,0,0,3)},buzzerHolder:$,buzzerLockedOut:L(l.buzzerLockedOut),buzzerPenalties:B(l.buzzerPenalties),buzzerPausedAt:$?Date.now():0,buzzerDeadline:$?Date.now()+R(l.buzzerRemainingMs,1e3,0,15e3):0,lastRoundResult:Qe(l.lastRoundResult),history:(Array.isArray(l.history)?l.history.slice(-40):[]).map(Qe).filter(Boolean),statsRecorded:z?c.statsRecorded:!1,lastMatchRewards:z?c.lastMatchRewards:null,connected:!0};if(M.hasServerMatch=!0,l.finished){t(),r.state={...r.state,...W},r.recordMatchCompletion(),r.setState({screen:"summary"});return}r.setState({...W,screen:"play"}),W.phase==="question"?e():t();return}if(f==="SPY_ROLE"){b.joined();const T=R(l.durationSec,180,5,600),A=oe(l.players,c.players),k=typeof l.isSpectator=="boolean"?l.isSpectator:!A.some(E=>E.id===c.myId);r.setState({screen:"play",isSpy:!0,isSpectator:k,players:A,spyState:{phase:"discuss",categoryLabel:I(l.categoryLabel||"",40),starterQuestion:I(l.starterQuestion||"",160),myIsSpy:!!l.isSpy,myWord:l.isSpy?"":I(l.word||"",60),cardVisible:!1,durationSec:T,startedAt:Date.now(),timeLeft:T,votes:{},spyIds:[],guessOptions:[],secretWord:"",winner:null,resultHeadline:""}}),typeof d=="function"&&d();return}if(f==="SPY_STATE"){const T=c.spyState||{},A=["discuss","vote","spy_guess","result"].includes(l.phase)?l.phase:T.phase;A==="result"&&T.phase&&T.phase!=="result"&&typeof _=="function"&&_(l.winner==="spy"?"spy":"crew",T),A!=="discuss"&&typeof p=="function"&&p();const k={};if(l.votes&&typeof l.votes=="object")for(const[E,x]of Object.entries(l.votes).slice(0,14))k[I(E,48)]=I(x,48);r.setState({spyState:{...T,phase:A,votes:k,spyIds:Array.isArray(l.spyIds)?l.spyIds.slice(0,4).map(E=>I(E,48)):T.spyIds||[],guessOptions:Array.isArray(l.guessOptions)?l.guessOptions.slice(0,8).map(E=>I(E,60)):T.guessOptions||[],secretWord:A==="result"?I(l.secretWord||"",60):"",winner:["crew","spy"].includes(l.winner)?l.winner:null,resultHeadline:I(l.resultHeadline||"",160)}}),A==="result"?(b.match(),J(50)):(A==="vote"||A==="spy_guess")&&b.pop();return}if(f==="START_MATCH"){b.joined();const T=oe(l.players,c.players),A=!T.some(k=>k.id===c.myId);r.setState({players:T,isSpectator:A,gameMode:["classic","teams","survival","buzzer"].includes(l.gameMode)?l.gameMode:c.gameMode,customTimerSec:R(l.customTimerSec,c.customTimerSec,0,60)}),r.startMatch(St(l.deck)),r.state.matchId=I(l.matchId||"",32),M.hasServerMatch=!0,e();return}if(f==="LIFELINE_RESULT"){if(c.screen!=="play"||c.phase!=="question"||typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex)return;const T=String(l.kind||""),A=I(l.playerId||"",48),k=c.players.map(E=>E.id===A?{...E,lifelines:{...E.lifelines,[T]:!1}}:E);if(T==="fifty"&&A===c.myId&&Array.isArray(l.eliminated)){const E=l.eliminated.slice(0,2).map(x=>I(x,140));r.setState({players:k,fiftyEliminated:E}),b.pop(),P("50:50 — تم حذف إجابتين خاطئتين!","gold")}else if(T==="double"){const E={...c.personalDoubles,[A]:!0};if(A===c.myId)r.setState({players:k,personalDoubles:E}),b.pop(),P("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold");else{r.state={...r.state,players:k,personalDoubles:E};const x=I(l.byName||"",18);x&&P(`${x} فعّل بطاقة التدبيل ×2!`,"gold")}}return}if(f==="EXTEND_TIME"){if(c.screen!=="play"||c.phase!=="question"||typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex)return;const T=R(l.addedSec,10,1,15),A=I(l.playerId||"",48),k=A?c.players.map($=>$.id===A?{...$,lifelines:{...$.lifelines,time:!1}}:$):c.players,E=(c.roundDurationSec||15)+T,x=(c.timeLeft||0)+T;if(A===c.myId)r.setState({players:k,roundDurationSec:E,timeLeft:x});else{r.state={...r.state,players:k,roundDurationSec:E,timeLeft:x};const $=document.getElementById("hud-timer-value");$&&($.textContent=`${x}ث`)}b.pop();const z=I(l.byName||"",18);P(z?`${z} مدّد وقت الجولة +${T}ث!`:`تم تمديد وقت الجولة +${T}ث!`,"gold");return}if(f==="ANSWER_COUNT"){if(typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex)return;const T={...c.answers};for(const A of Array.isArray(l.answeredIds)?l.answeredIds.slice(0,12):[]){const k=I(A,48);k&&!T[k]&&(T[k]={value:"__locked__",timeMs:0})}r.state={...r.state,answers:T},typeof a=="function"&&a();return}if(f==="REVEAL_SYNC"){if(c.screen!=="play"||c.phase!=="question"||typeof l.roundIndex=="number"&&l.roundIndex!==c.currentIndex)return;t();const T=Qe(l.result);r.setState({phase:"reveal",players:oe(l.players,c.players),answers:l.answers&&typeof l.answers=="object"?l.answers:{},buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,lastRoundResult:T,history:T?[...c.history,T]:c.history});const A=!!((K=(N=T==null?void 0:T.perPlayer)==null?void 0:N[c.myId])!=null&&K.won);Us(r.currentQuestion,()=>{A?(b.match(),J(34)):b.mismatch()});return}if(f==="OPEN_VOTE_SYNC"){b.pop(),r.setState({openVotes:l.openVotes&&typeof l.openVotes=="object"?l.openVotes:c.openVotes,players:oe(l.players,c.players)});return}if(f==="NEXT_ROUND"){if(l.finished){t(),l.players&&(r.state={...r.state,players:oe(l.players,c.players)}),r.recordMatchCompletion(),r.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),b.fanfare(),J(60);return}if(typeof l.currentIndex=="number"&&l.currentIndex<=c.currentIndex)return;const T=l.tieBreakerQuestion?Xs(l.tieBreakerQuestion,c.deck.length):null,{continued:A}=r.nextRound(T);A?(b.tap(),T&&P("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),e()):(t(),b.match(),J(60));return}if(f==="CUSTOM_Q"){r.injectCustomQuestion(l.text,l.author),b.pop(),P(`${l.author} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}f==="REACTION"&&(b.pop(),Ze(l.reactionId,l.senderName))},onError(f){$e(),r.setState({reconnecting:!1,connecting:!1,errorMsg:f.message}),P(f.message,"error")}})}const Zo=new Set(["open-ml-gate","close-ml-gate","close-ml-gate-bg","set-ml-gate-mode","select-ml-cat","start-ml-local","create-ml-online","open-kids-gate","close-kids-gate","close-kids-gate-bg","set-kids-gate-mode","select-kids-cat","select-kids-count","start-kids-local","create-kids-room","open-eng-gate","close-eng-gate","close-eng-gate-bg","set-eng-gate-mode","select-eng-cat","start-eng-local","create-eng-room"]);async function qo({action:e,btn:t,e:s,s:a},n){const{RESET_MODE_FLAGS:o,createOnlineRoom:i,lock:d,startTimer:p}=n;if(e==="open-ml-gate")b.tap(),r.setState({showMostLikelyGate:!0,errorMsg:""});else if(e==="close-ml-gate"||e==="close-ml-gate-bg"&&s.target===t)r.setState({showMostLikelyGate:!1});else if(e==="set-ml-gate-mode")b.tap(),r.setState({mlGateMode:t.dataset.mode});else if(e==="select-ml-cat")b.tap(),r.setState({mostLikelyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="start-ml-local"){b.joined();const u=Math.max(2,a.localPlayerCount||3),h=Array.from({length:u},(v,m)=>Z(`local-${m}`,a.localNames[m]||`لاعب ${m+1}`,m,m===0));r.setState({isMostLikely:!0,isDaily:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showMostLikelyGate:!1,players:h,playMode:"local",role:"host",myId:h[0].id}),r.startMatch(),p()}else if(e==="create-ml-online")await i({isMostLikely:!0});else if(e==="open-kids-gate")b.tap(),r.setState({showKidsGate:!0,difficulty:"all",customTimerSec:0,errorMsg:""});else if(e==="close-kids-gate"||e==="close-kids-gate-bg"&&s.target===t)r.setState({showKidsGate:!1});else if(e==="set-kids-gate-mode")b.tap(),r.setState({kidsGateMode:t.dataset.mode});else if(e==="select-kids-cat")b.tap(),r.setState({kidsCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="select-kids-count")b.tap(),r.setState({kidsPlayerCount:Math.min(4,Math.max(1,Number(t.dataset.count)||1))});else if(e==="start-kids-local"){b.joined();const u=Math.min(4,Math.max(1,a.kidsPlayerCount||1)),h=Array.from({length:u},(v,m)=>Z(`local-${m}`,a.localNames[m]||`بطل ${m+1}`,m,m===0));r.setState({...o,isKids:!0,gameMode:"classic",showKidsGate:!1,players:h,playMode:"local",role:"host",myId:h[0].id}),r.startMatch(),p()}else if(e==="create-kids-room")await i({isKids:!0});else if(e==="open-eng-gate")b.tap(),Be(),r.setState({showEnglishGate:!0,errorMsg:""});else if(e==="close-eng-gate"||e==="close-eng-gate-bg"&&s.target===t)r.setState({showEnglishGate:!1});else if(e==="set-eng-gate-mode")b.tap(),r.setState({engGateMode:t.dataset.mode});else if(e==="select-eng-cat")b.tap(),r.setState({engCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="start-eng-local"){if(d.busy)return;d.busy=!0,b.joined();try{await Be();const u=r.state;if(u.screen!=="home"||!u.showEnglishGate)return;const h=Math.min(4,Math.max(1,u.localPlayerCount||1)),v=Array.from({length:h},(m,w)=>Z(`local-${w}`,u.localNames[w]||`Player ${w+1}`,w,w===0));r.setState({...o,isEnglish:!0,gameMode:"classic",showEnglishGate:!1,players:v,playMode:"local",role:"host",myId:v[0].id}),r.startMatch(),p()}finally{d.busy=!1}}else e==="create-eng-room"&&(Be(),await i({isEnglish:!0}))}const ei=Object.freeze(Object.defineProperty({__proto__:null,actions:Zo,handle:qo},Symbol.toStringTag,{value:"Module"}));let qe=null;function re(){qe&&(clearInterval(qe),qe=null)}function yt(){re(),qe=setInterval(()=>{const e=r.state,t=e.tabooState;if(!e.isTaboo||e.screen!=="play"||!t||t.phase!=="turn"){re();return}const s=Math.floor((Date.now()-(t.turnStartedAt||Date.now()))/1e3),a=Math.max(0,(t.turnDurationSec||60)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("taboo-timer-value"),o=document.getElementById("taboo-timer-pill");n&&(n.textContent=`${a}ث`),o&&o.classList.toggle("is-urgent",a<=8),a>0&&a<=5&&b.tick(!0),a===0&&(re(),(e.playMode==="local"||e.role==="host")&&Zs())},250)}function lt(e,t=!1){const s=r.state;if(s.playMode!=="online"||s.role!=="host"||!s.tabooState)return;const a=s.tabooState,n=a.cards[a.cardIndex]||null,o=a.describerId,i=s.players.find(m=>m.id===e),d=!t&&e===o,p=i?i.team===a.activeTeam:!1,u=t?!1:d||!p,h=a.phase==="turn"?Math.floor((Date.now()-(a.turnStartedAt||Date.now()))/1e3):0,v=a.phase==="turn"?Math.max(0,(a.turnDurationSec||60)-h):a.timeLeft;M.sendToGuest(e,"TABOO_SYNC",{phase:a.phase,roundNum:a.roundNum,totalRounds:a.totalRounds,activeTeam:a.activeTeam,describerId:o,describerName:a.describerName,redScore:a.redScore,goldScore:a.goldScore,turnHits:a.turnHits,turnFaults:a.turnFaults,turnSkips:a.turnSkips,turnDurationSec:a.turnDurationSec,turnStartedAt:a.turnStartedAt,timeLeft:v,card:u?n:null,canSeeCard:u,isDescriber:d,isSpectator:t,players:s.players})}function pe(){const e=r.state;if(!(e.playMode!=="online"||e.role!=="host"||!e.tabooState)){for(const t of e.players)t.id!==e.myId&&lt(t.id,!1);for(const t of e.spectators||[])lt(t.id,!0)}}function fs(){r.state.playMode==="online"&&r.state.role==="host"&&r.promoteSpectators();const e=r.state,t=Da(e.tabooCat||"tb_all",60);let s=e.players.map((o,i)=>({...o,team:o.team==="gold"?"gold":o.team==="red"||i%2===0?"red":"gold",score:0}));if(s.length>=2){const o=s.some(d=>d.team==="red"),i=s.some(d=>d.team==="gold");(!o||!i)&&(s=s.map((d,p)=>({...d,team:p%2===0?"red":"gold"})))}const a=s.find(o=>o.team==="red")||s[0],n={phase:"ready",cards:t,cardIndex:0,roundNum:1,totalRounds:Math.max(4,Math.min(8,s.length*2)),activeTeam:(a==null?void 0:a.team)||"red",describerId:(a==null?void 0:a.id)||"",describerName:(a==null?void 0:a.name)||"لاعب 1",redIdx:(a==null?void 0:a.team)==="red"?1:0,goldIdx:(a==null?void 0:a.team)==="gold"?1:0,redScore:0,goldScore:0,turnHits:0,turnFaults:0,turnSkips:0,turnDurationSec:e.tabooDurationSec||60,turnStartedAt:0,timeLeft:e.tabooDurationSec||60};r.setState({screen:"play",isTaboo:!0,players:s,tabooState:n,errorMsg:""}),b.joined(),pe()}function ti(){const t=r.state.tabooState;if(!t||t.phase!=="ready")return;const s={...t,phase:"turn",turnHits:0,turnFaults:0,turnSkips:0,turnStartedAt:Date.now(),timeLeft:t.turnDurationSec};r.setState({tabooState:s}),b.buzzer(),yt(),pe()}function Js(e){const t=r.state,s=t.tabooState;if(!s||s.phase!=="turn")return;if(t.playMode==="online"&&t.role!=="host"){M.sendToHost("TABOO_ACTION",{kind:e});return}let{redScore:a,goldScore:n,turnHits:o,turnFaults:i,turnSkips:d,cardIndex:p}=s;e==="correct"?(s.activeTeam==="gold"?n+=1:a+=1,o+=1,b.match()):e==="fault"?(s.activeTeam==="gold"?n=Math.max(0,n-1):a=Math.max(0,a-1),i+=1,b.mismatch(),P("كلمة ممنوعة! (-1 نقطة)","error")):e==="skip"&&(d+=1,b.tap()),p=s.cards.length?(p+1)%s.cards.length:0,r.setState({tabooState:{...s,redScore:a,goldScore:n,turnHits:o,turnFaults:i,turnSkips:d,cardIndex:p}}),pe()}function Zs(e=!1){re();const s=r.state.tabooState;if(!s||!e&&s.phase!=="turn"||e&&s.phase!=="turn"&&s.phase!=="ready")return;const a=s.roundNum>=s.totalRounds,n={...s,phase:a?"done":"turn_end",timeLeft:0};r.setState({tabooState:n}),a?(b.fanfare(),J(55)):b.pop(),pe()}function si(){const e=r.state,t=e.tabooState;if(!t||t.phase!=="turn_end")return;const s=t.activeTeam==="red"?"gold":"red",a=e.players.filter(u=>u.team!=="gold"),n=e.players.filter(u=>u.team==="gold");let o=t.redIdx,i=t.goldIdx,d;s==="gold"&&n.length?(d=n[i%n.length],i+=1):a.length?(d=a[o%a.length],o+=1):d=e.players[t.roundNum%e.players.length];const p={...t,phase:"ready",roundNum:t.roundNum+1,activeTeam:s,describerId:(d==null?void 0:d.id)||"",describerName:(d==null?void 0:d.name)||"لاعب",redIdx:o,goldIdx:i,cardIndex:t.cards.length?(t.cardIndex+1)%t.cards.length:0,timeLeft:t.turnDurationSec};r.setState({tabooState:p}),b.tap(),pe()}function qs(e){const t=r.state,s=t.tabooState;if(!(!t.isTaboo||t.screen!=="play"||!s||s.phase==="done")){if(t.players.length<2){re(),r.setState({tabooState:{...s,phase:"done",timeLeft:0}}),pe();return}s.describerId===e&&(s.phase==="ready"||s.phase==="turn")?(re(),P("غادر الواصف الحالي — تم إنهاء الدور للانتقال للاعب التالي","gold"),Zs(!0)):pe()}}const ai=new Set(["open-taboo-gate","close-taboo-gate","close-taboo-gate-bg","set-taboo-gate-mode","select-taboo-cat","select-taboo-duration","select-taboo-count","start-taboo-local","create-taboo-online","start-taboo-online","taboo-replay","taboo-begin-turn","taboo-act","taboo-next-turn"]);async function ni({action:e,btn:t,e:s,s:a},n){const{createOnlineRoom:o}=n;if(e==="open-taboo-gate")b.tap(),r.setState({showTabooGate:!0,errorMsg:""});else if(e==="close-taboo-gate"||e==="close-taboo-gate-bg"&&s.target===t)r.setState({showTabooGate:!1});else if(e==="set-taboo-gate-mode")b.tap(),r.setState({tabooGateMode:t.dataset.mode});else if(e==="select-taboo-cat")b.tap(),r.setState({tabooCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="select-taboo-duration")b.tap(),r.setState({tabooDurationSec:Number(t.dataset.seconds)||60}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="select-taboo-count"){b.tap();const i=Number(t.dataset.count)||4,d=[2,4,6,8].includes(i)?i:4;r.setState({tabooPlayerCount:d})}else if(e==="start-taboo-local"){const i=a.tabooPlayerCount||4,d=[2,4,6,8].includes(i)?i:4,p=Array.from({length:d},(u,h)=>Z(`local-${h}`,a.localNames[h]||`لاعب ${h+1}`,h,h===0));r.setState({isTaboo:!0,isMostLikely:!1,isDaily:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,showTabooGate:!1,players:p,playMode:"local",role:"host",myId:p[0].id}),fs()}else e==="create-taboo-online"?await o({isTaboo:!0}):e==="start-taboo-online"||e==="taboo-replay"?fs():e==="taboo-begin-turn"?ti():e==="taboo-act"?Js(t.dataset.kind):e==="taboo-next-turn"&&si()}const oi=Object.freeze(Object.defineProperty({__proto__:null,actions:ai,handle:ni},Symbol.toStringTag,{value:"Module"})),ii=new Set(["select-vip-mode","remove-vip-custom-q","open-vip-wheel","close-vip-wheel","close-vip-wheel-bg","spin-vip-wheel","open-vip-gate","close-vip-gate","close-vip-gate-bg","close-vip-invite","close-vip-invite-bg","set-vip-gate-mode","select-vip-vibe","copy-vip-link","share-vip-whatsapp"]);async function ri({action:e,btn:t,e:s,s:a},n){const{clearVipWheelTimers:o,copyText:i,getVipGuestInviteUrl:d,handleSpinVipWheel:p}=n;if(e==="select-vip-mode"){b.tap();const u=t.dataset.mode==="compat"?"compat":"classic";r.setState({vipMode:u}),a.screen==="lobby"&&a.role==="host"&&G()}else if(e==="remove-vip-custom-q"){const u=Number(t.dataset.index),h=(a.vipCustomQuestions||[]).filter((v,m)=>m!==u);r.setState({vipCustomQuestions:h}),b.tap()}else if(e==="open-vip-wheel")b.tap(),r.setState({showVipWheel:!0});else if(e==="close-vip-wheel"||e==="close-vip-wheel-bg"&&s.target===t)o(),r.setState({showVipWheel:!1,vipWheelState:{...a.vipWheelState||{},spinning:!1}});else if(e==="spin-vip-wheel")p();else if(e==="open-vip-gate")b.tap(),r.setState({showVipGate:!0,vipGateError:""});else if(e==="close-vip-gate"||e==="close-vip-gate-bg"&&s.target===t)r.setState({showVipGate:!1,vipGateError:""});else if(e==="close-vip-invite"||e==="close-vip-invite-bg"&&s.target===t){try{window.history.replaceState({},"",window.location.pathname)}catch{}r.setState({pendingVipInvite:"",vipGateError:""})}else if(e==="set-vip-gate-mode")b.tap(),r.setState({vipGateMode:t.dataset.mode,vipGateError:""});else if(e==="select-vip-vibe")b.tap(),r.setState({vipVibe:t.dataset.vibe}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="copy-vip-link")b.stamp(),await i(d(a.vipInviteKey),"تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!");else if(e==="share-vip-whatsapp"){b.tap();const u=`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:
${d(a.vipInviteKey)}`;window.open(`https://wa.me/?text=${encodeURIComponent(u)}`,"_blank","noopener")}}const li=Object.freeze(Object.defineProperty({__proto__:null,actions:ii,handle:ri},Symbol.toStringTag,{value:"Module"}));let et=null;function ft(e,t){const s=r.state;if(s.isSpectator||!t)return;if(s.playMode==="local"){Et({won:e==="crew",isSpy:!0});return}const a=!!(t.myIsSpy||(t.spyIds||[]).includes(s.myId));Et({won:e==="spy"===a,isSpy:!0})}function se(){et&&(clearInterval(et),et=null)}function je(){se(),et=setInterval(()=>{const e=r.state,t=e.spyState;if(!e.isSpy||e.screen!=="play"||!t||t.phase!=="discuss"){se();return}const s=Math.floor((Date.now()-(t.startedAt||Date.now()))/1e3),a=Math.max(0,(t.durationSec||180)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("spy-timer-val"),o=document.getElementById("spy-timer-pill");if(n){const i=Math.floor(a/60),d=String(a%60).padStart(2,"0");n.textContent=`${i}:${d}`}o&&o.classList.toggle("is-urgent",a<=20),a>0&&a<=5&&b.tick(!0),a===0&&(se(),(e.playMode==="local"||e.role==="host")&&(P("انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!","gold"),ea()))},250)}function bs(){se();const e=r.state,t=e.players.length>=7?2:1,s=Cs(e.players,e.spyCat,t);r.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"reveal_roles",revealIdx:0,cardVisible:!1,durationSec:e.spyDurationSec||180,startedAt:0,timeLeft:e.spyDurationSec||180,votes:{},winner:null,resultHeadline:""}})}function gs(){se(),r.promoteSpectators();const e=r.state;if(e.players.length<3){P("يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس","error");return}const t=e.players.length>=7?2:1,s=Cs(e.players,e.spyCat,t),a=e.spyDurationSec||180;for(const o of e.players){if(o.id===e.myId)continue;const i=s.spyIds.includes(o.id);M.sendToGuest(o.id,"SPY_ROLE",{isSpy:i,isSpectator:!1,word:i?"":s.secretWord,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players})}for(const o of e.spectators||[])M.sendToGuest(o.id,"SPY_ROLE",{isSpy:!1,word:"",isSpectator:!0,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players});const n=s.spyIds.includes(e.myId);r.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"discuss",myIsSpy:n,myWord:n?"":s.secretWord,cardVisible:!1,durationSec:a,startedAt:Date.now(),timeLeft:a,votes:{},winner:null,resultHeadline:""}}),je()}function ea(){se();const e=r.state,t=e.spyState;if(!t)return;const s={...t,phase:"vote",votes:{}};r.setState({spyState:s}),e.playMode==="online"&&e.role==="host"&&M.broadcast("SPY_STATE",{phase:"vote",votes:{}})}function ta(e){const t=r.state,s=t.spyState;if(!s)return;if(e&&s.spyIds.includes(e)){const d={...s,phase:"spy_guess"};r.setState({spyState:d}),b.pop(),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"spy_guess",spyIds:s.spyIds,guessOptions:s.guessOptions,votes:s.votes});return}const n=t.players.find(d=>d.id===e),o=n?`الشلة اتهمت ${n.name} وهو بريء! الجاسوس أفلت بالفوز!`:"تعادل في التصويت! الجاسوس أفلت بالفوز!",i={...s,phase:"result",winner:"spy",resultHeadline:o};r.setState({spyState:i}),ft("spy",s),b.match(),J(50),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"spy",resultHeadline:o,votes:s.votes})}function sa(e,t){const s=r.state,a=s.spyState;if(!a||a.phase!=="vote"||!s.players.some(o=>o.id===t))return;if(s.playMode==="local"){b.lockIn(),ta(t);return}if(s.role==="guest"){if(a.votes[s.myId]||t===s.myId)return;b.lockIn(),M.sendToHost("SPY_VOTE",{targetId:t}),r.setState({spyState:{...a,votes:{...a.votes,[s.myId]:t}}});return}if(a.votes[e]||t===e)return;const n={...a.votes,[e]:t};r.setState({spyState:{...a,votes:n}}),b.tap(),M.broadcast("SPY_STATE",{phase:"vote",votes:n}),Object.keys(n).length>=s.players.length&&Wt()}function Wt(){const t=r.state.spyState;if(!t||t.phase!=="vote")return;const s={};for(const d of Object.values(t.votes||{}))s[d]=(s[d]||0)+1;const a=Object.entries(s),n=a.length?Math.max(...a.map(([,d])=>d)):0,o=a.filter(([,d])=>d===n&&n>0).map(([d])=>d),i=o.length===1?o[0]:null;ta(i)}function aa(e){const t=r.state,s=t.spyState;if(!t.isSpy||t.screen!=="play"||!s||s.phase==="result")return;const a=new Set(t.players.map(o=>o.id));if((s.spyIds||[]).filter(o=>a.has(o)).length===0){se();const o="غادر الجاسوس الغرفة! فازت الشلة!";r.setState({spyState:{...s,phase:"result",winner:"crew",resultHeadline:o}}),ft("crew",s),b.fanfare(),J(50),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"crew",resultHeadline:o,votes:s.votes||{}});return}if(s.phase==="vote"){const o={...s.votes||{}};delete o[e];for(const[i,d]of Object.entries(o))d===e&&delete o[i];r.setState({spyState:{...s,votes:o}}),t.playMode==="online"&&t.role==="host"&&(M.broadcast("SPY_STATE",{phase:"vote",votes:o}),t.players.length>0&&Object.keys(o).length>=t.players.length&&Wt())}}function na(e,t){const s=r.state,a=s.spyState;if(!a||a.phase!=="spy_guess")return;if(s.playMode==="online"&&s.role==="guest"){if(!a.myIsSpy)return;b.lockIn(),M.sendToHost("SPY_GUESS",{word:t});return}if(s.playMode==="online"&&!a.spyIds.includes(e))return;const n=t===a.secretWord,o=n?"spy":"crew",i=n?"كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!":`كفو يا شلة! الجاسوس خمّن «${t}» وطلعت غلط — فازت الشلة!`;oa(o,i)}function ci(){var t;const e=r.state;((t=e.spyState)==null?void 0:t.phase)!=="spy_guess"||e.role!=="host"||oa("crew","الجاسوس ما خمّن الكلمة — فازت الشلة!")}function oa(e,t){const s=r.state,a=s.spyState;r.setState({spyState:{...a,phase:"result",winner:e,resultHeadline:t}}),ft(e,a),b.fanfare(),J(60),s.playMode==="online"&&s.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:a.spyIds,secretWord:a.secretWord,winner:e,resultHeadline:t,votes:a.votes})}const di=new Set(["open-spy-gate","close-spy-gate","close-spy-gate-bg","set-spy-gate-mode","select-spy-cat","select-spy-duration","select-spy-count","start-spy-local","create-spy-room","start-spy-online","spy-show-card","spy-next-card","spy-toggle-my-card","spy-start-vote","spy-cast-vote","spy-finish-vote","spy-guess-word","spy-skip-guess","spy-rematch"]);async function pi({action:e,btn:t,e:s,s:a},n){const{RESET_MODE_FLAGS:o,createOnlineRoom:i}=n;if(e==="open-spy-gate")b.tap(),r.setState({showSpyGate:!0,errorMsg:""});else if(e==="close-spy-gate"||e==="close-spy-gate-bg"&&s.target===t)r.setState({showSpyGate:!1});else if(e==="set-spy-gate-mode")b.tap(),r.setState({spyGateMode:t.dataset.mode});else if(e==="select-spy-cat")b.tap(),r.setState({spyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="select-spy-duration")b.tap(),r.setState({spyDurationSec:Number(t.dataset.seconds)||180}),a.screen==="lobby"&&a.role==="host"&&G();else if(e==="select-spy-count")b.tap(),r.setState({spyPlayerCount:Number(t.dataset.count)||4});else if(e==="start-spy-local"){b.joined();const d=Math.min(8,Math.max(3,a.spyPlayerCount||4)),p=Array.from({length:d},(u,h)=>Z(`local-${h}`,a.localNames[h]||`لاعب ${h+1}`,h,h===0));r.setState({...o,isSpy:!0,gameMode:"classic",showSpyGate:!1,players:p,playMode:"local",role:"host",myId:p[0].id}),bs()}else if(e==="create-spy-room")await i({isSpy:!0});else if(e==="start-spy-online")b.joined(),gs();else if(e==="spy-show-card")b.tap(),a.spyState&&r.setState({spyState:{...a.spyState,cardVisible:!0}});else if(e==="spy-next-card"){b.tap();const d=a.spyState;if(!d)return;d.revealIdx+1<a.players.length?r.setState({spyState:{...d,revealIdx:d.revealIdx+1,cardVisible:!1}}):(r.setState({spyState:{...d,phase:"discuss",cardVisible:!1,startedAt:Date.now(),timeLeft:d.durationSec||180}}),je())}else e==="spy-toggle-my-card"?(b.tap(),a.spyState&&r.setState({spyState:{...a.spyState,cardVisible:!a.spyState.cardVisible}})):e==="spy-start-vote"?(b.pop(),ea()):e==="spy-cast-vote"?sa(a.myId,t.dataset.target):e==="spy-finish-vote"?(b.pop(),Wt()):e==="spy-guess-word"?na(a.myId,t.dataset.word):e==="spy-skip-guess"?ci():e==="spy-rematch"&&(b.joined(),a.playMode==="local"?bs():gs())}const ui=Object.freeze(Object.defineProperty({__proto__:null,actions:di,handle:pi},Symbol.toStringTag,{value:"Module"})),hi=new Set(["timeLeft","startedAt","turnStartedAt","cardVisible","myIsSpy","myWord"]);let wt="";function mi(e){if(e.playMode!=="online"||e.role!=="host"||e.screen!=="play"||!M.serverAuthority||!M.supportsHostBackup){e.screen!=="play"&&(wt="");return}const t=e.isSpy&&e.spyState?"spy":e.isTaboo&&e.tabooState?"taboo":"";if(!t)return;const s=t==="spy"?e.spyState:e.tabooState,a=JSON.stringify(s,(i,d)=>hi.has(i)?void 0:d);if(a===wt)return;const n=t==="spy"?s.startedAt:s.turnStartedAt;M.sendToServer("HOST_STATE",{kind:t,state:s,elapsedMs:n?Math.max(0,Date.now()-n):0})&&(wt=a,M.hostStateStored=!0)}function yi(){r.subscribe(mi)}const Ye=[10,16,26,18,24,16,18,22,22,26],ge=[1,1,1,2,2,4,4,4,5,5],vs=[26,44,70,100,134,172,196,242,292,346],fi=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];function xt(e,t){let s=0;for(let a=7;a>=0;a-=1)s=s<<1^(s>>>7)*285,s^=(t>>>a&1)*e;return s}function bi(e,t){const s=new Array(t).fill(0);s[t-1]=1;let a=1;for(let o=0;o<t;o+=1){for(let i=0;i<t;i+=1)s[i]=xt(s[i],a)^(i+1<t?s[i+1]:0);a=xt(a,2)}const n=new Array(t).fill(0);for(const o of e){const i=o^n.shift();n.push(0),s.forEach((d,p)=>{n[p]^=xt(d,i)})}return n}function gi(e){const t=vs.findIndex((m,w)=>{const _=(m-Ye[w]*ge[w])*8;return 4+(w<9?8:16)+e.length*8<=_})+1;if(!t)return null;const s=t-1,a=vs[s]-Ye[s]*ge[s],n=[],o=(m,w)=>{for(let _=w-1;_>=0;_-=1)n.push(m>>>_&1)};o(4,4),o(e.length,t<10?8:16),e.forEach(m=>o(m,8)),o(0,Math.min(4,a*8-n.length)),o(0,(8-n.length%8)%8);const i=[];for(let m=0;m<n.length;m+=8)i.push(parseInt(n.slice(m,m+8).join(""),2));for(let m=236;i.length<a;m^=253)i.push(m);const d=Math.floor(a/ge[s]),p=a%ge[s],u=[];let h=0;for(let m=0;m<ge[s];m+=1){const w=d+(m>=ge[s]-p?1:0),_=i.slice(h,h+w);h+=w,u.push({data:_,ec:bi(_,Ye[s])})}const v=[];for(let m=0;m<=d;m+=1)u.forEach(w=>{m<w.data.length&&v.push(w.data[m])});for(let m=0;m<Ye[s];m+=1)u.forEach(w=>v.push(w.ec[m]));return{version:t,codewords:v}}function vi(e){const t=gi(Array.from(new TextEncoder().encode(e)));if(!t)return null;const{version:s,codewords:a}=t,n=s*4+17,o=Array.from({length:n},()=>new Array(n).fill(!1)),i=Array.from({length:n},()=>new Array(n).fill(!1)),d=(C,f,l)=>{C<0||f<0||C>=n||f>=n||(o[f][C]=!!l,i[f][C]=!0)};for(let C=0;C<n;C+=1)d(6,C,C%2===0),d(C,6,C%2===0);[[3,3],[n-4,3],[3,n-4]].forEach(([C,f])=>{for(let l=-4;l<=4;l+=1)for(let S=-4;S<=4;S+=1){const c=Math.max(Math.abs(S),Math.abs(l));d(C+S,f+l,c!==2&&c!==4)}});const p=fi[s-1],u=p.length-1;p.forEach((C,f)=>p.forEach((l,S)=>{if(!(f===0&&S===0||f===0&&S===u||f===u&&S===0))for(let c=-2;c<=2;c+=1)for(let D=-2;D<=2;D+=1)d(C+D,l+c,Math.max(Math.abs(D),Math.abs(c))!==1)}));const h=0;let v=h;for(let C=0;C<10;C+=1)v=v<<1^(v>>>9)*1335;const m=(h<<10|v)^21522,w=(C,f)=>C>>>f&1;for(let C=0;C<=5;C+=1)d(8,C,w(m,C));d(8,7,w(m,6)),d(8,8,w(m,7)),d(7,8,w(m,8));for(let C=9;C<15;C+=1)d(14-C,8,w(m,C));for(let C=0;C<8;C+=1)d(n-1-C,8,w(m,C));for(let C=8;C<15;C+=1)d(8,n-15+C,w(m,C));if(d(8,n-8,!0),s>=7){let C=s;for(let l=0;l<12;l+=1)C=C<<1^(C>>>11)*7973;const f=s<<12|C;for(let l=0;l<18;l+=1){const S=n-11+l%3,c=Math.floor(l/3);d(S,c,w(f,l)),d(c,S,w(f,l))}}let _=0;for(let C=n-1;C>=1;C-=2){C===6&&(C=5);for(let f=0;f<n;f+=1)for(let l=0;l<2;l+=1){const S=C-l,c=(C+1&2)===0?n-1-f:f;if(i[c][S])continue;const D=_<a.length*8?a[_>>>3]>>>7-(_&7)&1:0;_+=1,o[c][S]=!!(D^((S+c)%2===0?1:0))}}return o}function ia(e,t="رمز QR للانضمام"){const s=vi(e);if(!s)return"";const a=4,n=s.length+a*2;let o="";return s.forEach((i,d)=>i.forEach((p,u)=>{p&&(o+=`M${u+a} ${d+a}h1v1h-1z`)})),`<svg class="bc-qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="${t}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${o}" fill="#000"/></svg>`}function ra(e,t,s){const a=new URL(window.location.href);return["vip","vipRoom","room"].forEach(n=>a.searchParams.delete(n)),t?a.searchParams.set("vipRoom",s):a.searchParams.set("room",e),a.toString()}const $s=new Map;function Ce({modeCode:e="MODE // 00",modeLabel:t="غرفة شلتنا",modeIcon:s="sparkles",pillClass:a="is-live",countText:n="",seenCount:o=0,isHost:i=!1,leaveAction:d="leave-room",leaveLabel:p="خروج"}={}){return`
    <div class="bc-lobby-head">
      <div class="bc-lobby-head-meta">
        <span class="bc-tech-label">
          <span class="bc-tech-dot" aria-hidden="true"></span>
          <span>${g(e)}</span>
        </span>
        <span class="pill ${a}">
          ${y(s,13)}
          <span>${g(t)}</span>
        </span>
        ${n?`<span class="pill is-live tabular"><span class="live-dot"></span><span dir="ltr">${g(n)}</span></span>`:""}
      </div>
      <div class="bc-lobby-head-actions">
        ${i&&o>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory" title="تصفير سجل الأسئلة المستخدمة">
            ${y("refresh",13)}
            <span>تصفير السجل</span>
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" data-action="${g(d)}">
          ${y("arrowLeft",14)}
          <span>${g(p)}</span>
        </button>
      </div>
    </div>
  `}function Te({code:e="",techLabel:t="LOBBY // ACCESS CODE",caption:s="أرسل الكود أو الرابط للشلة",isVip:a=!1,copyLinkAction:n="copy-link",copyLinkLabel:o="نسخ رابط الدعوة",copyCodeAction:i="copy-code",whatsappAction:d="share-whatsapp",whatsappLabel:p="إرسال واتساب"}={}){const u=String(e||"").slice(0,6).split(""),h=r.state,v=!a&&h.playMode==="online"&&h.role==="host";return`
    <div class="bc-boarding-pass">
      <div class="bc-bp-header">
        <span class="bc-tech-label">${g(t)}</span>
        <span class="bc-bp-caption">${g(s)}</span>
      </div>

      ${!a&&u.length?`
        <div class="bc-code-tiles" data-code-tiles="1" aria-label="كود الغرفة ${g(e)}">
          ${u.map((m,w)=>`<span class="bc-code-tile tabular" style="--digit-i:${w}">${g(m)}</span>`).join("")}
        </div>
      `:""}

      <button type="button" class="btn btn-gold bc-invite-toggle" data-action="toggle-invite" aria-expanded="${!!h.showInvite}">
        ${y("share",16)}
        <span>${h.showInvite?"إخفاء خيارات الدعوة":"ادعُ الشلة"}</span>
      </button>

      ${h.showInvite?`
      <div class="bc-invite-panel">
      ${(a?h.vipInviteKey:u.length)?`
        <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-qr" aria-expanded="${!!h.showQr}">
          <span>${h.showQr?"إخفاء رمز QR":"عرض رمز QR للمسح بالكاميرا"}</span>
        </button>
        ${h.showQr?ia(ra(e,a,h.vipInviteKey)):""}
      `:""}

      <div class="bc-bp-tear" aria-hidden="true"></div>

      ${v?`
        <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-room-lock" aria-pressed="${!!h.roomLocked}">
          <span>${h.roomLocked?"🔒 الغرفة مقفلة — اضغط للفتح":"🔓 قفل الغرفة أمام لاعبين جدد"}</span>
        </button>
      `:""}

      <div class="bc-invite-actions ${a?"is-two-col":""}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="${g(n)}">
          ${y("copy",14)}
          <span>${g(o)}</span>
        </button>
        ${a?"":`
          <button type="button" class="btn btn-ghost btn-sm" data-action="${g(i)}">
            ${y("check",14)}
            <span>نسخ الكود</span>
          </button>
        `}
        <button type="button" class="btn bc-btn-whatsapp btn-sm" data-action="${g(d)}">
          ${y("share",14)}
          <span>${g(p)}</span>
        </button>
      </div>
      </div>
      `:""}
    </div>
  `}function Ie({players:e=[],maxPlayers:t=6,myId:s="",isHost:a=!1,showCapacity:n=!0,capacityValues:o=[2,4,6,8,10],gameMode:i="classic",spectators:d=[],title:p="الشلة المتصلة",emptyText:u="بانتظار لاعب...",roleLabelFn:h=null,teamPillFn:v=null,allowTransferHost:m=!0}={}){const w=e.length,_=Math.max(w,Math.min(10,Number(t)||4)),C=Math.max(0,_-w);return`
    <div class="bc-roster-card">
      <div class="bc-roster-head">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="field-label" style="color:var(--text-primary)">${g(p)} (${w}/${t})</span>
          <span class="bc-tech-label" style="font-size:0.6rem">ROSTER</span>
        </div>
        ${a&&n?`
          <div class="bc-capacity-bar">
            <span class="bc-capacity-label">السعة:</span>
            <div class="bc-seg-track is-sand-thumb" data-seg-id="room-capacity" style="min-width:152px">
              <span class="bc-seg-thumb" aria-hidden="true"></span>
              ${o.map(f=>`
                <button
                  type="button"
                  class="bc-seg-opt tabular ${t===f?"is-active":""}"
                 
                  data-action="select-max-players"
                  data-count="${f}"
                  title="الحد الأقصى للأجهزة"
                >${f}</button>
              `).join("")}
            </div>
          </div>
        `:""}
      </div>

      <div class="roster-grid">
        ${e.map((f,l)=>{const S=typeof h=="function"?h(f):{text:f.isHost?"قائد الغرفة":f.id===s?"أنت — متصل":"متصل",color:f.isHost?"var(--accent-gold-bright)":"var(--status-success)"};return`
            <div class="roster-card ${f.isHost?"is-host":""}">
              <span class="player-dot" style="background:${ee(f.color)}">${l+1}</span>
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${g(f.name)}
                </div>
                <div style="font-size:0.71rem;color:${S.color}">
                  ${g(S.text)}
                </div>
              </div>
              ${typeof v=="function"?v(f):""}
              ${m&&a&&!f.isHost?`
                <button
                  type="button"
                  class="icon-btn"
                 
                  data-action="transfer-host"
                  data-player="${g(f.id)}"
                  title="نقل القيادة إلى ${g(f.name)}"
                  aria-label="نقل القيادة"
                >${y("crown",13)}</button>
              `:""}
            </div>
          `}).join("")}

        ${Array.from({length:C},(f,l)=>`
            <div class="roster-slot-empty" aria-hidden="true">
              <span class="roster-slot-idx">${String(w+l+1).padStart(2,"0")}</span>
              <span class="roster-slot-label">${g(u)}</span>
            </div>
          `).join("")}
      </div>

      ${d.length?`
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
          <span class="pill is-violet" style="padding:2px 8px;font-size:0.72rem">${y("eye",12)} <span>الجمهور (${d.length})</span></span>
          <span style="font-size:0.75rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${d.map(f=>g(f.name)).join(" • ")}
          </span>
        </div>
      `:""}
      ${i==="teams"&&a?'<span style="font-size:0.71rem;color:var(--text-muted)">اضغط شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>':""}
    </div>
  `}function Y({id:e="seg",label:t="",options:s=[],activeValue:a,action:n="",dataAttr:o="value",editable:i=!0,sandThumb:d=!1}={}){return`
    <div class="bc-seg-block">
      ${t?`<span class="field-label">${g(t)}</span>`:""}
      <div class="bc-seg-track ${d?"is-sand-thumb":""}" data-seg-id="${g(e)}" role="radiogroup" aria-label="${g(t)}">
        <span class="bc-seg-thumb" aria-hidden="true"></span>
        ${s.map(p=>{const u=String(p.value)===String(a);return`
            <button
              type="button"
              role="radio"
              aria-checked="${u}"
              class="bc-seg-opt tabular ${u?"is-active":""}"
              data-action="${g(n)}"
              data-${g(o)}="${g(p.value)}"
              ${i?"":"disabled"}
            >
              ${p.icon?y(p.icon,13):""}
              <span>${g(p.label)}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function F({ctaHtml:e="",helperText:t="",screenLevel:s=!1}={}){return`
    <div class="bc-sticky-footer ${s?"is-screen-level":""}">
      <div class="bc-sticky-cta-row">
        ${e}
      </div>
      ${t?`<p class="bc-sticky-helper">${g(t)}</p>`:""}
    </div>
  `}function la(e=document){const t=document.documentElement.dataset.reducedMotion==="true";e.querySelectorAll(".bc-seg-track").forEach(a=>{const n=a.querySelector(".bc-seg-thumb"),o=a.querySelector(".bc-seg-opt.is-active");if(!n||!o){n&&(n.style.opacity="0");return}const i=a.dataset.segId||"",d=o.offsetLeft,p=o.offsetWidth;if(!p)return;const u=i?$s.get(i):null;if(i&&$s.set(i,{x:d,w:p}),n.style.opacity="1",!u||t||Math.abs(u.x-d)<1&&Math.abs(u.w-p)<1){te.set(n,{x:d,width:p});return}te.killTweensOf(n),te.fromTo(n,{x:u.x,width:u.w},{x:d,width:p,duration:.38,ease:"back.out(1.45)",overwrite:"auto"})})}function Ss(){const e=document.querySelector('[data-code-tiles="1"]');e&&(e.classList.remove("is-copied"),e.offsetWidth,e.classList.add("is-copied"))}if(typeof window<"u"){let e=null;window.addEventListener("resize",()=>{clearTimeout(e),e=setTimeout(()=>la(document),90)},{passive:!0})}function $i(e){const t=e.spyGateMode!=="online",s=Math.min(8,Math.max(3,e.spyPlayerCount||4));return`
    <div class="modal-backdrop" data-action="close-spy-gate-bg">
      <div class="modal-card mode-spy" role="dialog" aria-modal="true" aria-labelledby="spy-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="spy-badge-box" style="width:40px;height:40px;border-radius:12px">${y("eye",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 04 • SPY</span>
              <h3 id="spy-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fda4af">
                لعبة الجاسوس — الدخيل بالشلة
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-spy-gate" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-spy-gate-mode"
            data-mode="local"
          >
            ${y("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-spy-gate-mode"
            data-mode="online"
          >
            ${y("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الكلمة السرية</span>
          <div class="bc-cat-grid is-compact-3">
            ${Ts.map(a=>{const n=e.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#fda4af":"var(--text-muted)"}">${y(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <div class="bc-settings-pair">
            ${Y({id:"spy-duration",label:"مدة النقاش",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
            ${Y({id:"spy-player-count",label:"اللاعبون (3–8)",activeValue:s,action:"select-spy-count",dataAttr:"count",sandThumb:!0,options:[3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
          </div>

          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="spy-p-${n}">لاعب ${n+1}</label>
                <input
                  id="spy-p-${n}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${g(e.localNames[n]||`لاعب ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-local">
            ${y("eye",18)}
            <span>وزّع البطاقات (${s}) ←</span>
          </button>
        `:`
          ${Y({id:"spy-duration",label:"مدة النقاش والأسئلة",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
          <div class="field">
            <label class="field-label" for="spy-host-name">اسمك داخل غرفة الجاسوس</label>
            <input
              id="spy-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اسمك باللعبة"
              value="${g(e.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-spy-room" ${e.connecting?"disabled":""}>
            ${y("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة الجاسوس ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Si(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-spy" aria-label="غرفة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md">
        ${Ce({modeCode:"MODE // 04",modeLabel:"لعبة الجاسوس",modeIcon:"eye",pillClass:"is-crimson",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Te({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"يلزم 3 لاعبين على الأقل للبدء"})}

        ${Ie({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[4,6,8,10],title:"المتواجدون الآن",emptyText:"بانتظار محقق...",allowTransferHost:!1})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">مجال الكلمة السرية ${t?"":"— يتحكم به القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">SPY DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Ts.map(a=>{const n=e.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#fda4af":"var(--text-muted)"}">${y(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${F(t?{ctaHtml:`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-online" ${s<3?"disabled":""}>
              ${y("eye",18)}
              <span>${s>=3?`توزيع البطاقات (${s}) ←`:`بانتظار ${3-s} لاعبين إضافيين`}</span>
            </button>
          `,helperText:s<3?"الحد الأدنى لبدء الجاسوس 3 لاعبين":""}:{ctaHtml:`
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${y("eye",16)}
              <span>بانتظار قائد الغرفة يوزّع البطاقات السرية...</span>
            </div>
          `})}
      </div>
    </section>
  `}function ws(e,t){return`
    <div class="rm-lineup" style="--n:${e.length}">
      ${e.map((s,a)=>`
        <span class="rm-spot ${t.includes(s.id)?"is-spy":""}" style="--i:${a}">${g(s.name)}</span>
      `).join("")}
    </div>
  `}function wi(e){var o;const t=e.spyState;if(!t)return"";const s=e.playMode==="local"||e.role==="host";if(t.phase==="reveal_roles"){const i=e.players[t.revealIdx],d=t.spyIds.includes(i==null?void 0:i.id);return t.cardVisible?`
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md rm-secret" style="text-align:center;border-color:${d?"var(--accent-crimson-border)":"var(--status-success-border)"}">
          <span class="pill ${d?"is-crimson":"is-live"}" style="margin:0 auto">
            ${y(d?"skull":"check",15)}
            <span>${d?"أنت الجاسوس الدخيل!":"أنت من الشلة"}</span>
          </span>
          <div class="field-label">التصنيف: ${g(t.categoryLabel)}</div>
          ${d?`
            <h2 class="hero-title" style="font-size:1.85rem"><span>أنت الجاسوس!</span></h2>
            <p class="hero-sub">ما عندك الكلمة السرية! استمع لأسئلة الشلة وحاول تتصرف طبيعي وتخمن الكلمة بدون ما تنكشف.</p>
          `:`
            <div style="font-size:0.86rem;color:var(--text-muted)">الكلمة السرية هي:</div>
            <h2 class="hero-title" style="font-size:2.2rem;color:#6ee7b7">${g(t.secretWord)}</h2>
            <p class="hero-sub">اسأل أسئلة ذكية تكشف فيها الجاسوس بدون ما تفضح الكلمة السرية!</p>
          `}
          <button type="button" class="btn btn-primary" data-action="spy-next-card">
            <span>${t.revealIdx+1<e.players.length?"أخفيت البطاقة — سلم للجهاز التالي":"الكل جاهز — ابدأ النقاش!"}</span>
          </button>
        </div>
      </section>
    `:`
        <section class="screen" aria-label="كشف البطاقة السرية">
          <div class="row-between" style="margin-bottom:-4px">
            <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
              ${y("arrowLeft",13)} <span>خروج</span>
            </button>
            <span class="pill is-crimson tabular">${t.revealIdx+1} / ${e.players.length}</span>
          </div>
          <div class="privacy-shield">
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${ee(i==null?void 0:i.color)}">
              ${t.revealIdx+1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${g((i==null?void 0:i.name)||"")}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold rm-hold" data-action="spy-show-card" data-hold>
              ${y("eye",19)}
              <span>اضغط مطوّلاً لكشف بطاقتي</span>
            </button>
          </div>
        </section>
      `}if(t.phase==="discuss"){const i=Math.floor((t.timeLeft||0)/60),d=String((t.timeLeft||0)%60).padStart(2,"0"),p=e.playMode==="online"?t.myIsSpy:!1;return`
      <section class="screen mode-spy" aria-label="مرحلة النقاش">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
                ${y("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${y("eye",14)} <span>التصنيف: ${g(t.categoryLabel)}</span></span>
            </div>
            <span id="spy-timer-pill" class="pill timer-pill tabular ${t.timeLeft<=20?"is-urgent":""}">
              ${y("clock",14)}
              <span id="spy-timer-val">${i}:${d}</span>
            </span>
          </div>

          ${e.playMode==="online"&&!e.isSpectator?`
            <div class="room-code-box" style="border-color:${p?"var(--accent-crimson-border)":"var(--status-success-border)"}">
              <span class="field-label">بطاقتك السرية (تظهر لك وحدك!)</span>
              ${t.cardVisible?`
                ${p?`
                  <strong style="font-size:1.35rem;color:#fda4af">أنت الجاسوس الدخيل!</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">حاول تندمج وتخمن الكلمة من كلام الشلة</span>
                `:`
                  <strong style="font-size:1.55rem;color:#6ee7b7">${g(t.myWord||"")}</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">أنت من الشلة — اكشف الجاسوس!</span>
                `}
                <button type="button" class="btn btn-ghost btn-sm" data-action="spy-toggle-my-card">إخفاء البطاقة</button>
              `:`
                <button type="button" class="btn btn-gold btn-sm" data-action="spy-toggle-my-card">
                  ${y("eye",15)}
                  <span>اضغط لرؤية بطاقتك السرية</span>
                </button>
              `}
            </div>
          `:e.isSpectator?`
            <div class="pill is-gold" style="justify-content:center;padding:10px 14px;border-radius:12px">
              <span>أنت في وضع الجمهور — تتابع النقاش بدون كشف الكلمة السرية 👁️</span>
            </div>
          `:""}

          <div class="wildcard-strip" style="text-align:center;flex-direction:column;gap:4px">
            <span style="font-size:0.74rem;opacity:0.85">سؤال مقترح لبداية النقاش:</span>
            <span>«${g(t.starterQuestion)}»</span>
          </div>

          <p class="hero-sub" style="text-align:center">كل لاعب يسأل غيره سؤالاً سريعاً — ولما تشكون بأحد ابدؤوا التصويت!</p>

          ${s?`
            <button type="button" class="btn btn-primary" data-action="spy-start-vote">
              ${y("target",19)}
              <span>ابدأ التصويت لكشف الجاسوس</span>
            </button>
          `:`
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ التصويت</span><span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
          `}
        </div>
      </section>
    `}if(t.phase==="vote"){const i=(o=t.votes)==null?void 0:o[e.myId],d=Object.keys(t.votes||{}).length,p=e.playMode==="local";return`
      <section class="screen mode-spy" aria-label="التصويت لكشف الجاسوس">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
                ${y("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${y("target",14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${p?"":`<span class="pill tabular">${d}/${e.players.length}</span>`}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${e.isSpectator?"أنت في وضع الجمهور — تتابع التصويت مباشرة 👁️":p?"اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:":i?"تم تثبيت صوتك — بانتظار البقية...":"اختر اللاعب اللي تشك إنه الجاسوس:"}
          </p>

          <div class="options-grid">
            ${e.players.map(u=>{var m;const h=e.isSpectator||!p&&(!!i||u.id===e.myId);return`
                <button
                  type="button"
                  class="option-btn ${i===u.id?"is-picked":""}"
                  data-action="spy-cast-vote"
                  data-target="${g(u.id)}"
                  ${h?"disabled":""}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${ee(u.color)}">?</span>
                  <span>${g(u.name)}</span>
                  ${!p&&((m=t.votes)!=null&&m[u.id])?'<span class="pill is-live bc-voted">صوّت</span>':""}
                </button>
              `}).join("")}
          </div>

          ${!p&&e.role==="host"?`
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-finish-vote">
              ${y("eye",15)}
              <span>إعلان نتيجة التصويت الآن</span>
            </button>
          `:""}
        </div>
      </section>
    `}if(t.phase==="spy_guess"){const i=e.players.filter(p=>t.spyIds.includes(p.id)).map(p=>p.name).join(" و "),d=e.playMode==="local"||t.myIsSpy;return`
      <section class="screen mode-spy" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel bc-console-panel stack-md">
          ${ws(e.players,t.spyIds)}
          <span class="pill is-gold rm-after-spot" style="margin:0 auto;--n:${e.players.length}">
            ${y("crown",15)}
            <span>تم كشف الجاسوس: ${g(i)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${d?"إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!":`بانتظار ${g(i)} يخمن الكلمة السرية`}
            ${d?"":'<span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span>'}
          </p>
          <div class="options-grid">
            ${(t.guessOptions||[]).map(p=>`
              <button
                type="button"
                class="option-btn"
                data-action="spy-guess-word"
                data-word="${g(p)}"
                ${d?"":"disabled"}
              >
                <span>${g(p)}</span>
              </button>
            `).join("")}
          </div>
          ${!d&&e.role==="host"?`
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-skip-guess">تخطّي التخمين (الجاسوس غير متصل)</button>
          `:""}
        </div>
      </section>
    `}const a=e.players.filter(i=>t.spyIds.includes(i.id)).map(i=>i.name).join(" و "),n=t.winner==="crew";return`
    <section class="screen mode-spy" aria-label="نتيجة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md" style="text-align:center">
        <span class="bc-tech-label" style="margin:0 auto">SCOREBOARD // SPY RESULT</span>
        <span class="pill ${n?"is-live":"is-crimson"}" style="margin:0 auto">
          ${y(n?"trophy":"skull",16)}
          <span>${n?"فازت الشلة!":"انتصر الجاسوس!"}</span>
        </span>
        ${n?"":ws(e.players,t.spyIds)}
        <h2 class="hero-title" style="font-size:1.55rem">${g(t.resultHeadline||"")}</h2>
        <div class="bc-ticket-card stack-xs" style="align-items:center">
          <span class="bc-tech-label">SECRET // REVEAL</span>
          <span class="field-label">الكلمة السرية كانت</span>
          <strong style="font-size:1.7rem;color:#6ee7b7">${g(t.secretWord)}</strong>
          <span style="font-size:0.86rem;color:var(--accent-gold-bright)">الجاسوس: ${g(a)}</span>
        </div>

        ${F({ctaHtml:s?`<button type="button" class="btn btn-primary bc-sticky-cta" data-action="spy-rematch">${y("replay",18)} <span>جولة جديدة ←</span></button>
               <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room"><span>الرئيسية</span></button>`:'<button type="button" class="btn btn-ghost bc-sticky-cta" data-action="leave-room"><span>العودة للرئيسية</span></button>',helperText:s?"":"بانتظار قائد الغرفة يبدأ جولة جديدة..."})}
      </div>
    </section>
  `}function xi(e){const t=e.tabooGateMode!=="online",s=e.tabooPlayerCount||4,a=[2,4,6,8].includes(s)?s:4;return`
    <div class="modal-backdrop" data-action="close-taboo-gate-bg">
      <div class="modal-card mode-taboo" role="dialog" aria-modal="true" aria-labelledby="taboo-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="taboo-badge-box" style="width:40px;height:40px;border-radius:12px">${y("ban",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 03 • TABOO</span>
              <h3 id="taboo-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fdba74">
                الكلمة الممنوعة (بدون كلام)
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-taboo-gate" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t?"is-active":""}" data-action="set-taboo-gate-mode" data-mode="local">
            ${y("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${t?"":"is-active"}" data-action="set-taboo-gate-mode" data-mode="online">
            ${y("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر تصنيف البطاقات (100 بطاقة)</span>
          <div class="bc-cat-grid is-compact-3">
            ${Oa.map(n=>{const o=e.tabooCat===n.id;return`
                <button type="button" class="cat-chip ${o?"is-selected":""}" data-action="select-taboo-cat" data-cat="${n.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${o?"#fb923c":"var(--text-muted)"}">${y(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <div class="bc-settings-pair">
            ${Y({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
            ${Y({id:"taboo-count",label:"اللاعبون (فريقين)",activeValue:a,action:"select-taboo-count",dataAttr:"count",sandThumb:!0,options:[2,4,6,8].map(n=>({value:n,label:`${n}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:a},(n,o)=>`
              <div class="field">
                <label class="field-label" for="tb-p-${o}">${o%2===0?"قرمزي":"ذهبي"} — لاعب ${o+1}</label>
                <input id="tb-p-${o}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${g(e.localNames[o]||`لاعب ${o+1}`)}" data-input="localName" data-index="${o}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-local">
            ${y("ban",18)}
            <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${Y({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
          <div class="field">
            <label class="field-label" for="tb-host-name">اسمك داخل الغرفة</label>
            <input id="tb-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: خالد" value="${g(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="create-taboo-online" ${e.connecting?"disabled":""}>
            ${y("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة الكلمة الممنوعة ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function ki(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-taboo" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel bc-console-panel stack-md">
        ${Ce({modeCode:"MODE // 03",modeLabel:"الكلمة الممنوعة",modeIcon:"ban",pillClass:"is-gold",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Te({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"فريقين — يلزم لاعبين على الأقل"})}

        ${Ie({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[2,4,6,8],gameMode:"teams",title:"اللاعبون والفرق",emptyText:"بانتظار عضو فريق...",allowTransferHost:!1,teamPillFn:a=>t?`<button type="button" class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}" data-action="toggle-player-team" data-player="${g(a.id)}">${a.team==="gold"?"ذهبي":"قرمزي"}</button>`:`<span class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}">${a.team==="gold"?"ذهبي":"قرمزي"}</span>`})}

        ${F(t?{ctaHtml:`
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-online" ${s<2?"disabled":""}>
              ${y("flame",18)}
              <span>${s>=2?`ابدأ التحدي (${s}) ←`:"بانتظار لاعب آخر للبدء"}</span>
            </button>
          `,helperText:s<2?"الحد الأدنى لبدء الكلمة الممنوعة لاعبان":""}:{ctaHtml:`
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              <span>جاهز! بانتظار قائد الغرفة يضغط ابدأ...</span>
            </div>
          `})}
      </div>
    </section>
  `}function Mi(e){var p,u;const t=e.tabooState;if(!t)return"";const s=e.playMode==="local",a=e.role==="host",n=((p=t.cards)==null?void 0:p[t.cardIndex])||null,o=t.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي",i=s||(a?t.describerId===e.myId||((u=e.players.find(h=>h.id===e.myId))==null?void 0:u.team)!==t.activeTeam:t.canSeeCard),d=s||t.isDescriber||a&&i;if(t.phase==="done"){const h=t.redScore>t.goldScore?"فوز الفريق القرمزي! 🏆":t.goldScore>t.redScore?"فوز الفريق الذهبي! 🏆":"تعادل مثير بين الفريقين!";return`
      <section class="screen mode-taboo" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel bc-console-panel stack-md" style="text-align:center">
          <div class="bc-ticket-card stack-xs" style="align-items:center">
            <span class="bc-tech-label">SCOREBOARD // TABOO FINAL</span>
            <span class="pill is-gold" style="margin:0 auto">${y("crown",15)} <span>نهاية الكلمة الممنوعة</span></span>
            <h1 class="hero-title" style="font-size:1.65rem"><span>${h}</span></h1>
          </div>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${t.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">VS</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${t.goldScore}</strong></div>
          </div>
          ${F({ctaHtml:`
              ${s||a?`<button type="button" class="btn btn-gold bc-sticky-cta" data-action="taboo-replay">${y("replay",18)} <span>جولة جديدة ←</span></button>`:""}
              <button type="button" class="btn ${s||a?"btn-ghost btn-sm":"btn-gold bc-sticky-cta"}" data-action="back-home"><span>الرئيسية</span></button>
            `})}
        </div>
      </section>
    `}return`
    <section class="screen mode-taboo" aria-label="ساحة الكلمة الممنوعة">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من الجولة">
            ${y("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-gold tabular">الدور ${t.roundNum} / ${t.totalRounds}</span>
        </div>
        <span class="pill ${t.activeTeam==="gold"?"is-gold":"is-crimson"}">${o}</span>
        <div id="taboo-timer-pill" class="pill timer-pill tabular ${t.phase==="turn"&&t.timeLeft<=8?"is-urgent":""}">
          ${y("clock",14)}
          <span id="taboo-timer-value">${t.timeLeft}ث</span>
        </div>
      </div>

      <div class="team-scoreboard">
        <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${t.redScore}</strong></div>
        <span style="font-weight:900;color:var(--text-muted)">VS</span>
        <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${t.goldScore}</strong></div>
      </div>

      ${t.phase==="ready"?`
        <div class="privacy-shield">
          <span class="pill is-gold">${y("ban",15)} <span>استعد للشرح!</span></span>
          <span class="bc-turn-badge" aria-hidden="true">${g(Array.from(t.describerName||"?")[0])}</span>
          <h2 class="hero-title" style="font-size:1.55rem">دور <span>${g(t.describerName)}</span></h2>
          <p class="hero-sub">اشرح الكلمة لفريقك (${o}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
          ${s||a?`
            <button type="button" class="btn btn-gold" data-action="taboo-begin-turn">
              ${y("flame",19)}
              <span>جاهز — ابدأ العدّ التنازلي (${t.turnDurationSec}ث)</span>
            </button>
          `:'<span class="pill is-violet">بانتظار بدء الدور <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>'}
        </div>
      `:t.phase==="turn_end"?`
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-crimson" style="margin:0 auto">${y("clock",15)} <span>انتهى الوقت!</span></span>
          <h2 style="margin:0;font-family:var(--font-display)">ملخص دور ${g(t.describerName)}</h2>
          <div class="grid-3">
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">صحيحة</span><strong style="color:var(--status-success);font-size:1.3rem">+${t.turnHits}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">ممنوعة</span><strong style="color:var(--status-error);font-size:1.3rem">-${t.turnFaults}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">تخطي</span><strong style="font-size:1.3rem">${t.turnSkips}</strong></div>
          </div>
          ${s||a?`
            <button type="button" class="btn btn-primary" data-action="taboo-next-turn">
              <span>الدور التالي</span>
              ${y("arrowLeft",18)}
            </button>
          `:'<span class="pill is-gold" style="margin:0 auto">بانتظار الدور التالي <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>'}
        </div>
      `:`
        <div class="panel stack-md">
          ${i&&n?`
            <div class="taboo-card">
              <span class="field-label" style="color:var(--accent-gold-bright)">الكلمة المطلوب شرحها</span>
              <div class="taboo-target-word">${g(n.word)}</div>
              <div class="taboo-forbidden-box">
                <span class="field-label" style="color:#fda4af;display:flex;align-items:center;justify-content:center;gap:5px">
                  ${y("ban",14)} <span>كلمات ممنوع نطقها!</span>
                </span>
                <div class="taboo-forbidden-list">
                  ${n.forbidden.map(h=>`<span class="taboo-forbidden-chip">${g(h)}</span>`).join("")}
                </div>
              </div>
            </div>
          `:`
            <div class="privacy-shield" style="min-height:220px">
              <span class="pill is-live">${y("users",15)} <span>فريقك يشرح الآن!</span></span>
              <h2 style="margin:0;font-family:var(--font-display)">استمع إلى ${g(t.describerName)} وخمّن الكلمة بسرعة!</h2>
            </div>
          `}

          ${d&&i?'<p class="hero-sub" style="margin:0;text-align:center">اسحب البطاقة: يمين «عرفوها»، يسار «تخطي»</p>':""}
          <div class="taboo-actions-grid">
            ${d?`
              <button type="button" class="btn btn-kids" data-action="taboo-act" data-kind="correct">
                ${y("check",18)} <span>عرفوها! (+1)</span>
              </button>
              <button type="button" class="btn btn-ghost" data-action="taboo-act" data-kind="skip">
                ${y("skip",18)} <span>تخطي</span>
              </button>
            `:""}
            ${i?`
              <button type="button" class="btn btn-primary" style="grid-column:1 / -1" data-action="taboo-act" data-kind="fault">
                ${y("ban",18)} <span>نطق كلمة ممنوعة! (-1)</span>
              </button>
            `:""}
          </div>
        </div>
      `}
    </section>
  `}function Ci(e){const t=Me(),s=Kt(),a=ut();return`
    <div class="modal-backdrop" data-action="close-daily-modal-bg">
      <div class="modal-card mode-daily" role="dialog" aria-modal="true" aria-labelledby="daily-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="daily-badge-box" style="width:40px;height:40px;border-radius:12px">${y("calendar",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 01 • ${a}</span>
              <h3 id="daily-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#34d399">
                تحدي اليوم العالمي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-daily-modal" aria-label="إغلاق">${y("close",18)}</button>
        </div>

        <div class="grid-2">
          <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center">
            <span class="bc-tech-label" style="font-size:0.58rem">STREAK</span>
            <strong class="tabular" style="font-size:1.28rem;color:var(--accent-gold-bright)">🔥 ${t.currentStreak} يوم</strong>
            <span class="field-label" style="font-size:0.7rem">سلسلتك اليومية</span>
          </div>
          <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center">
            <span class="bc-tech-label" style="font-size:0.58rem">RECORD</span>
            <strong class="tabular" style="font-size:1.28rem;color:#34d399">🏆 ${t.bestStreak} يوم</strong>
            <span class="field-label" style="font-size:0.7rem">أطول سلسلة</span>
          </div>
        </div>

        ${s?`
          <div class="bc-ticket-card stack-sm" style="text-align:center;border-color:var(--status-success-border)">
            <span class="pill is-live" style="margin:0 auto">${y("check",14)} <span>أنهيت تحدي اليوم!</span></span>
            <div style="font-size:1.35rem;letter-spacing:2px">${(s.pattern||[]).map(n=>n?"🟩":"🟥").join("")}</div>
            <strong class="tabular" style="font-size:1.05rem">${s.correctCount} / ${s.total} صح • ${s.score} نقطة</strong>
            <span style="font-size:0.78rem;color:#a7f3d0">هذه نتيجتك المسجّلة لليوم — الإعادة للتمرين فقط</span>
            <div class="row-between" style="gap:8px;margin-top:4px">
              <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-daily-result">
                ${y("copy",15)} <span>نسخ النتيجة</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="start-daily-challenge">
                ${y("replay",15)} <span>إعادة</span>
              </button>
            </div>
          </div>
        `:`
          <p class="hero-sub" style="margin:0;text-align:center">
            نفس الـ 10 أسئلة لكل اللاعبين اليوم! أجب بسرعة ودقة لترفع سلسلتك اليومية.
          </p>
          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-daily-challenge">
            ${y("flame",18)}
            <span>ابدأ التحدي (10 أسئلة) ←</span>
          </button>
        `}
      </div>
    </div>
  `}function Ti(e){const t=e.mlGateMode!=="online",s=Math.min(8,Math.max(2,e.localPlayerCount||3));return`
    <div class="modal-backdrop" data-action="close-ml-gate-bg">
      <div class="modal-card mode-ml" role="dialog" aria-modal="true" aria-labelledby="ml-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="ml-badge-box" style="width:40px;height:40px;border-radius:12px">${y("users",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 02 • VOTE</span>
              <h3 id="ml-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#d8b4fe">
                مين فينا؟ — التصويت الجماعي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-ml-gate" aria-label="إغلاق">${y("close",18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t?"is-active":""}" data-action="set-ml-gate-mode" data-mode="local">
            ${y("smartphone",15)} <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${t?"":"is-active"}" data-action="set-ml-gate-mode" data-mode="online">
            ${y("wifi",15)} <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر جو الأسئلة</span>
          <div class="bc-cat-grid is-compact-3">
            ${Is.map(a=>{const n=e.mostLikelyCat===a.id;return`
                <button type="button" class="cat-chip ${n?"is-selected":""}" data-action="select-ml-cat" data-cat="${a.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#d8b4fe":"var(--text-muted)"}">${y(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <div class="bc-settings-pair">
            ${Y({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
            ${Y({id:"ml-local-count",label:"عدد الشلة",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="ml-p-${n}">لاعب ${n+1}</label>
                <input id="ml-p-${n}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${g(e.localNames[n]||`لاعب ${n+1}`)}" data-input="localName" data-index="${n}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-ml-local">
            ${y("users",18)} <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${Y({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",sandThumb:!0,options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
          <div class="field">
            <label class="field-label" for="ml-host-name">اسمك داخل الغرفة</label>
            <input id="ml-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: أحمد" value="${g(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-ml-online" ${e.connecting?"disabled":""}>
            ${y("wifi",18)} <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة «مين فينا؟» ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}const Ii=[{id:"daily",indexLabel:"01",statusBadge:"01 // LIVE",metaStrip:"10 أسئلة يومية • 1+ لاعب",title:"تحدي اليوم العالمي",subtitle:"10 أسئلة يومية موحّدة لكل اللاعبين",cta:"ابدأ تحدي اليوم",action:"open-daily-modal",themeClass:"kc-emerald",tag:"يومي",patternSvg:`
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-daily" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" stroke-width="0.65" opacity="0.34" />
            <circle cx="0" cy="0" r="1.2" fill="currentColor" opacity="0.48" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-daily)" />
        <g fill="none" stroke="currentColor" opacity="0.28">
          <circle cx="140" cy="128" r="68" stroke-width="0.9" stroke-dasharray="4 6" />
          <circle cx="140" cy="128" r="108" stroke-width="0.7" />
          <line x1="140" y1="0" x2="140" y2="340" stroke-width="0.6" stroke-dasharray="3 9" />
        </g>
      </svg>
    `,svg:`
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g stroke="currentColor" stroke-linecap="square" fill="none">
          <!-- Outer slowly rotating concentric orbital ring + pulsing spark ticks -->
          <g class="kc-orbit-outer">
            <circle cx="90" cy="56" r="44" stroke-width="1.25" stroke-dasharray="6 6" opacity="0.58" />
            <polygon class="kc-orbit-spark s1" points="90,8 93,12 90,16 87,12" fill="currentColor" stroke="none" />
            <polygon class="kc-orbit-spark s2" points="134,53 138,56 134,59 130,56" fill="currentColor" stroke="none" />
            <polygon class="kc-orbit-spark s3" points="90,96 93,100 90,104 87,100" fill="currentColor" stroke="none" />
            <polygon class="kc-orbit-spark s4" points="46,53 50,56 46,59 42,56" fill="currentColor" stroke="none" />
          </g>
          <!-- Inner counter-rotating concentric orbital ring + spark ticks -->
          <g class="kc-orbit-inner">
            <circle cx="90" cy="56" r="32" stroke-width="1.4" stroke-dasharray="14 6 3 6" opacity="0.82" />
            <rect class="kc-orbit-spark s2" x="111" y="31" width="4" height="4" transform="rotate(45 113 33)" fill="currentColor" stroke="none" />
            <rect class="kc-orbit-spark s4" x="65" y="77" width="4" height="4" transform="rotate(45 67 79)" fill="currentColor" stroke="none" />
          </g>
          <!-- Minimalist geometric sun / planet center -->
          <circle cx="90" cy="56" r="18" stroke-width="2.1" fill="currentColor" fill-opacity="0.14" />
          <ellipse cx="90" cy="56" rx="18" ry="7" stroke-width="1.2" opacity="0.65" />
          <circle cx="90" cy="56" r="6.5" fill="currentColor" stroke="none" />
          <line x1="90" y1="28" x2="90" y2="34" stroke-width="2" opacity="0.9" />
          <line x1="90" y1="78" x2="90" y2="84" stroke-width="2" opacity="0.9" />
          <line x1="62" y1="56" x2="68" y2="56" stroke-width="2" opacity="0.9" />
          <line x1="112" y1="56" x2="118" y2="56" stroke-width="2" opacity="0.9" />
        </g>
      </svg>
    `},{id:"mostLikely",indexLabel:"02",statusBadge:"02 // VOTE",metaStrip:"100 موقف شلة • 3–12 لاعب",title:"مين فينا؟ - التصويت الجماعي",subtitle:"100 موقف شلة — صوّتوا على الشخص الأنسب",cta:"افتح التصويت",action:"open-ml-gate",themeClass:"kc-violet",tag:"جماعي",patternSvg:`
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-ml" width="32" height="28" patternUnits="userSpaceOnUse">
            <path d="M 0 28 L 16 0 L 32 28 Z" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-ml)" />
        <g fill="none" stroke="currentColor" opacity="0.26">
          <line x1="20" y1="128" x2="260" y2="128" stroke-width="0.8" stroke-dasharray="6 6" />
          <rect x="44" y="48" width="192" height="160" rx="4" stroke-width="0.7" />
        </g>
      </svg>
    `,svg:`
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <!-- Cycling live-voting highlight bracket & top chevron cursor -->
          <g class="kc-vote-cursor">
            <rect x="68" y="10" width="44" height="62" rx="6" stroke-width="1.4" stroke-dasharray="4 4" fill="currentColor" fill-opacity="0.1" />
            <polygon points="90,5 85,11 95,11" fill="currentColor" stroke="none" />
          </g>
          <!-- Figure 1 (Left) -->
          <g class="kc-vote-fig v1">
            <circle cx="52" cy="34" r="9.5" stroke-width="2" fill="currentColor" fill-opacity="0.12" />
            <path d="M 37 66 C 37 52 67 52 67 66" stroke-width="2" />
          </g>
          <!-- Figure 2 (Center) -->
          <g class="kc-vote-fig v2">
            <circle cx="90" cy="30" r="11" stroke-width="2.2" fill="currentColor" fill-opacity="0.18" />
            <path d="M 72 66 C 72 49 108 49 108 66" stroke-width="2.2" />
          </g>
          <!-- Figure 3 (Right) -->
          <g class="kc-vote-fig v3">
            <circle cx="128" cy="34" r="9.5" stroke-width="2" fill="currentColor" fill-opacity="0.12" />
            <path d="M 113 66 C 113 52 143 52 143 66" stroke-width="2" />
          </g>
          <!-- Live voting tally meter bars synced with highlight cycle -->
          <rect class="kc-vote-bar v1" x="38" y="76" width="28" height="9" rx="2" fill="currentColor" stroke="none" />
          <rect class="kc-vote-bar v2" x="76" y="76" width="28" height="9" rx="2" fill="currentColor" stroke="none" />
          <rect class="kc-vote-bar v3" x="114" y="76" width="28" height="9" rx="2" fill="currentColor" stroke="none" />
          <line x1="24" y1="94" x2="156" y2="94" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.45" />
        </g>
      </svg>
    `},{id:"taboo",indexLabel:"03",statusBadge:"03 // AUDIO",metaStrip:"100 بطاقة • فريقين (2–8)",title:"الكلمة الممنوعة - بدون كلام",subtitle:"100 بطاقة — اشرح بدون الكلمات الممنوعة",cta:"ابدأ الشرح",action:"open-taboo-gate",themeClass:"kc-terracotta",tag:"فريقين",patternSvg:`
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-taboo" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <line x1="0" y1="0" x2="0" y2="20" stroke="currentColor" stroke-width="0.7" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-taboo)" />
        <g fill="none" stroke="currentColor" opacity="0.26">
          <line x1="0" y1="96" x2="280" y2="96" stroke-width="0.8" />
          <line x1="0" y1="164" x2="280" y2="164" stroke-width="0.8" />
          <line x1="24" y1="24" x2="256" y2="256" stroke-width="0.7" stroke-dasharray="5 8" />
        </g>
      </svg>
    `,svg:`
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <!-- Broadcast audio meter baseline & dB guide rails -->
        <line x1="18" y1="56" x2="162" y2="56" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.34" />
        <line x1="22" y1="94" x2="158" y2="94" stroke="currentColor" stroke-width="1.1" opacity="0.42" />
        <g fill="currentColor">
          <rect class="kc-wave-bar b1"  x="24"  y="40" width="6.5" height="32" rx="2.5" />
          <rect class="kc-wave-bar b2"  x="36"  y="26" width="6.5" height="60" rx="2.5" />
          <rect class="kc-wave-bar b3"  x="48"  y="16" width="6.5" height="80" rx="2.5" />
          <rect class="kc-wave-bar b4"  x="60"  y="32" width="6.5" height="48" rx="2.5" />
          <rect class="kc-wave-bar b5"  x="72"  y="20" width="6.5" height="72" rx="2.5" />
          <rect class="kc-wave-bar b6"  x="84"  y="12" width="6.5" height="88" rx="2.5" />
          <rect class="kc-wave-bar b7"  x="96"  y="24" width="6.5" height="64" rx="2.5" />
          <rect class="kc-wave-bar b8"  x="108" y="34" width="6.5" height="44" rx="2.5" />
          <rect class="kc-wave-bar b9"  x="120" y="18" width="6.5" height="76" rx="2.5" />
          <rect class="kc-wave-bar b10" x="132" y="28" width="6.5" height="56" rx="2.5" />
          <rect class="kc-wave-bar b11" x="144" y="42" width="6.5" height="28" rx="2.5" />
        </g>
        <!-- Crisp broadcast mute/forbidden slash -->
        <line x1="30" y1="96" x2="150" y2="16" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" opacity="0.92" />
      </svg>
    `},{id:"spy",indexLabel:"04",statusBadge:"04 // SPY",metaStrip:"60+ كلمة سرية • 3–10 لاعبين",title:"لعبة الجاسوس - الدخيل بالشلة",subtitle:"اكشفوا الجاسوس قبل أن يكشف الكلمة السرية",cta:"ابدأ الجاسوس",action:"open-spy-gate",themeClass:"kc-crimson",tag:"تحقيق",patternSvg:`
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-spy" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-width="0.55" opacity="0.28" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-spy)" />
        <g fill="none" stroke="currentColor" opacity="0.3">
          <circle cx="140" cy="126" r="56" stroke-width="0.8" />
          <circle cx="140" cy="126" r="96" stroke-width="0.8" stroke-dasharray="6 5" />
          <line x1="0" y1="126" x2="280" y2="126" stroke-width="0.7" />
          <line x1="140" y1="0" x2="140" y2="340" stroke-width="0.7" />
        </g>
      </svg>
    `,svg:`
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <!-- Expanding sonar pulse rings (scale 0.6 -> 1.4, opacity 0.7 -> 0) -->
          <circle class="kc-radar-pulse p1" cx="90" cy="56" r="34" stroke-width="1.8" />
          <circle class="kc-radar-pulse p2" cx="90" cy="56" r="34" stroke-width="1.4" />
          <!-- Static concentric radar target rings -->
          <circle cx="90" cy="56" r="42" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.62" />
          <circle cx="90" cy="56" r="27" stroke-width="1.7" opacity="0.82" />
          <circle cx="90" cy="56" r="12" stroke-width="1.9" />
          <circle cx="90" cy="56" r="3.5" fill="currentColor" stroke="none" />
          <!-- Slowly sweeping radar scan beam + trailing wedge -->
          <g class="kc-radar-sweep">
            <path d="M 90 56 L 90 14 A 42 42 0 0 1 128 38 Z" fill="currentColor" fill-opacity="0.24" stroke="none" />
            <line x1="90" y1="56" x2="90" y2="14" stroke-width="2.2" stroke-linecap="square" />
          </g>
          <!-- Subtle blinking target blip -->
          <circle class="kc-radar-blip" cx="111" cy="39" r="3" fill="currentColor" stroke="none" />
          <!-- Tactical crosshair ticks -->
          <line x1="34" y1="56" x2="52" y2="56" stroke-width="2" />
          <line x1="128" y1="56" x2="146" y2="56" stroke-width="2" />
          <line x1="90" y1="5" x2="90" y2="19" stroke-width="2" />
          <line x1="90" y1="93" x2="90" y2="107" stroke-width="2" />
        </g>
      </svg>
    `},{id:"kids",indexLabel:"05",statusBadge:"05 // KIDS",metaStrip:"120+ لغز تعليمي • 1–4 أبطال",title:"قسم الأطفال",subtitle:"أسئلة تعليمية ممتعة وألغاز ذكاء للصغار",cta:"ابدأ المغامرة",action:"open-kids-gate",themeClass:"kc-ochre",tag:"تعليمي",patternSvg:`
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-kids" width="36" height="36" patternUnits="userSpaceOnUse">
            <rect width="36" height="36" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.28" />
            <path d="M 0 36 A 36 36 0 0 1 36 0" fill="none" stroke="currentColor" stroke-width="0.55" opacity="0.24" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-kids)" />
        <g fill="none" stroke="currentColor" opacity="0.26">
          <rect x="36" y="36" width="208" height="180" stroke-width="0.8" />
        </g>
      </svg>
    `,svg:`
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g stroke="currentColor" stroke-width="2.1" fill="none">
          <!-- Bauhaus architectural drafting track & fulcrum baseline -->
          <line x1="28" y1="92" x2="152" y2="92" stroke-width="2.2" opacity="0.88" />
          <line x1="36" y1="54" x2="144" y2="54" stroke-width="1" stroke-dasharray="4 6" opacity="0.34" />
          <!-- Refined Bauhaus Circle with gentle mechanical orbital arc -->
          <g class="kc-bauhaus-circle">
            <circle cx="52" cy="54" r="19" fill="currentColor" fill-opacity="0.16" />
            <circle cx="52" cy="54" r="5" fill="currentColor" stroke="none" />
          </g>
          <!-- Refined Bauhaus Triangle pivoting smoothly around its centroid -->
          <g class="kc-bauhaus-tri">
            <polygon points="92,24 118,76 66,76" fill="currentColor" fill-opacity="0.14" stroke-linejoin="miter" />
            <circle cx="92" cy="58" r="2.6" fill="currentColor" stroke="none" />
          </g>
          <!-- Refined Bauhaus Square with crisp mechanical quarter-turn spring snaps -->
          <g class="kc-bauhaus-sq">
            <rect x="118" y="37" width="30" height="30" rx="2" fill="currentColor" fill-opacity="0.12" />
            <line x1="125" y1="52" x2="141" y2="52" stroke-width="1.6" opacity="0.8" />
          </g>
        </g>
      </svg>
    `},{id:"english",indexLabel:"06",statusBadge:"06 // EN",metaStrip:"15,000+ Qs • 1–8 Players",title:"English Trivia - تحدي الإنجليزي",subtitle:"15,000+ Movies, Sports, Music & Science",cta:"Play Trivia",action:"open-eng-gate",themeClass:"kc-royal",tag:"GLOBAL",patternSvg:`
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-eng" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.32" />
            <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="currentColor" stroke-width="0.3" opacity="0.16" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-eng)" />
        <g fill="none" stroke="currentColor" opacity="0.28">
          <line x1="20" y1="310" x2="260" y2="30" stroke-width="0.8" stroke-dasharray="4 6" />
          <rect x="28" y="32" width="224" height="276" stroke-width="0.7" />
        </g>
      </svg>
    `,svg:`
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <defs>
          <clipPath id="kcEtTickerClip">
            <rect x="22" y="86" width="136" height="14" />
          </clipPath>
        </defs>
        <!-- Parallax Back Typography Layer (moves slightly against cursor tilt) -->
        <g class="kc-et-back" stroke="currentColor" fill="none">
          <rect x="22" y="12" width="136" height="68" rx="5" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.46" />
          <text x="58" y="65" stroke="currentColor" stroke-width="1.2" fill="none" opacity="0.34" font-family="Rubik, Cairo, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">E</text>
          <text x="124" y="65" stroke="currentColor" stroke-width="1.2" fill="none" opacity="0.34" font-family="Rubik, Cairo, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">T</text>
        </g>
        <!-- Bold Kinetic Front Typography Layer -->
        <g class="kc-et-front">
          <line x1="99" y1="18" x2="79" y2="74" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" opacity="0.92" />
          <text x="54" y="62" fill="currentColor" font-family="Rubik, Cairo, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">E</text>
          <text x="120" y="62" fill="currentColor" font-family="Rubik, Cairo, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">T</text>
        </g>
        <!-- Subtle Horizontal Broadcast Ticker / Grid Line Accent -->
        <line x1="22" y1="86" x2="158" y2="86" stroke="currentColor" stroke-width="1" opacity="0.45" />
        <g clip-path="url(#kcEtTickerClip)">
          <g class="kc-et-ticker" fill="currentColor" opacity="0.72">
            <rect x="22"  y="91" width="16" height="3" rx="1" />
            <rect x="44"  y="91" width="6"  height="3" rx="1" opacity="0.55" />
            <rect x="56"  y="91" width="22" height="3" rx="1" />
            <rect x="84"  y="91" width="8"  height="3" rx="1" opacity="0.55" />
            <rect x="98"  y="91" width="18" height="3" rx="1" />
            <rect x="122" y="91" width="12" height="3" rx="1" opacity="0.6" />
            <rect x="140" y="91" width="16" height="3" rx="1" />
            <rect x="162" y="91" width="6"  height="3" rx="1" opacity="0.55" />
            <rect x="174" y="91" width="22" height="3" rx="1" />
            <rect x="202" y="91" width="8"  height="3" rx="1" opacity="0.55" />
            <rect x="216" y="91" width="18" height="3" rx="1" />
          </g>
        </g>
        <line x1="22" y1="99" x2="158" y2="99" stroke="currentColor" stroke-width="0.9" stroke-dasharray="3 5" opacity="0.38" />
      </svg>
    `},{id:"vip",indexLabel:"07",statusBadge:"VIP ACCESS",metaStrip:"غرفة مشفّرة • كلمة سر خاصة",title:"غرفة كبار الشخصيات VIP",subtitle:"غرفة خاصة بكلمة مرور • توافق وعجلة أحكام",cta:"دخول VIP",action:"open-vip-gate",themeClass:"kc-vip",tag:"خاص",patternSvg:`
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-vip" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 32 16 L 16 32 L 0 16 Z" fill="none" stroke="currentColor" stroke-width="0.65" opacity="0.34" />
            <circle cx="16" cy="16" r="1.2" fill="currentColor" opacity="0.42" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-vip)" />
        <g fill="none" stroke="currentColor" opacity="0.3">
          <polygon points="140,28 242,130 140,232 38,130" stroke-width="0.9" />
          <polygon points="140,52 218,130 140,208 62,130" stroke-width="0.6" stroke-dasharray="4 6" />
        </g>
      </svg>
    `,svg:`
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <!-- Minimalist Geometric Crest Diamond Frame -->
          <polygon class="kc-vip-diamond" points="90,12 136,56 90,100 44,56" stroke-width="2.1" fill="currentColor" fill-opacity="0.1" />
          <polygon points="90,23 125,56 90,89 55,56" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.72" />
          <!-- Geometric Crown Emblem -->
          <g class="kc-vip-crown">
            <path d="M 69 62 L 74 43 L 84 53 L 90 38 L 96 53 L 106 43 L 111 62 Z" stroke-width="2" fill="currentColor" fill-opacity="0.28" stroke-linejoin="miter" />
            <circle cx="90" cy="34" r="2.2" fill="currentColor" stroke="none" />
            <line x1="69" y1="68" x2="111" y2="68" stroke-width="2.2" stroke-linecap="square" />
          </g>
          <!-- Precision Crest Side Ticks -->
          <line x1="20" y1="56" x2="38" y2="56" stroke-width="1.5" opacity="0.65" />
          <line x1="142" y1="56" x2="160" y2="56" stroke-width="1.5" opacity="0.65" />
          <circle cx="38" cy="56" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="142" cy="56" r="1.8" fill="currentColor" stroke="none" />
        </g>
      </svg>
    `}],Ei=8,zi=40;let Oe=0,ce=!1,Ne=null;const Se=()=>document.documentElement.dataset.reducedMotion==="true",Ai=`
  <span class="ct-eye"><span class="ct-pupil"></span></span>`;function Li(e){return e.id==="spy"?Ai:e.id==="taboo"?`${e.svg}<span class="ct-stamp">ممنوع</span>`:e.svg}function _i(){const e=Me(),t=!!Kt();return`
    <section class="ct-section" aria-label="أوراق التحديات">
      <div class="ct-head">
        <h2 class="ct-title">اختاروا ورقة</h2>
        <p class="ct-hint">اضغط الورقة لتقرأ القواعد، واسحبها لأعلى لتبدأ</p>
      </div>

      <div class="ct-hand" id="ct-hand">
        ${Ii.map((s,a)=>`
          <div class="ct-card ${s.themeClass} ct-${s.id}" data-ct-index="${a}" role="button" tabindex="0" aria-label="${g(s.title)}">
            <div class="ct-flip">
              <div class="ct-face ct-front">
                <span class="ct-num tabular">${s.indexLabel}</span>
                <div class="ct-art">${Li(s)}</div>
                <h3 class="ct-name">${g(s.title)}</h3>
                ${s.id==="vip"?'<span class="ct-shine" aria-hidden="true"></span>':""}
              </div>
              <div class="ct-face ct-back">
                <h3 class="ct-name">${g(s.title)}</h3>
                <p class="ct-rules">${g(s.id==="daily"&&t?`مكتمل اليوم — سلسلتك ${e.currentStreak} يوم`:s.subtitle)}</p>
                <span class="ct-meta">${g(s.metaStrip)}</span>
                <button type="button" class="ct-play" data-action="${s.action}">العب ←</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="ct-actions">
        <button type="button" class="ct-btn" data-ct="prev" aria-label="الورقة السابقة">→</button>
        <button type="button" class="ct-btn ct-random" data-ct="random">اختاروا لنا</button>
        <button type="button" class="ct-btn" data-ct="next" aria-label="الورقة التالية">←</button>
      </div>
    </section>
  `}function Pi(){ca();const e=document.getElementById("ct-hand");if(!e)return;const t=Array.from(e.querySelectorAll(".ct-card")),s=t.length,a=e.closest(".ct-section"),n=[],o=[],i={pos:Oe};let d=0,p=0,u=null,h=!1,v=!1,m=Oe;const w=(x,z,$,L)=>{x.addEventListener(z,$,L),n.push(()=>x.removeEventListener(z,$,L))},_=x=>(x%s+s)%s,C=x=>{let z=_(x-i.pos);return z>s/2&&(z-=s),z},f=x=>{const z=C(x),$=Math.abs(z),L=Math.max(0,1-$);return{d:z,x:-z*p,y:$*$*3-26*L,rotate:-z*6,scale:1+.08*L}},l=({x,y:z,rotate:$,scale:L})=>`translate3d(${x}px, ${z}px, 0) rotate(${$}deg) scale(${L})`;function S(){d=t[0].offsetWidth||160,p=Math.min(d*.62,Math.max(30,(e.clientWidth-d)/6.4))}function c(){const x=_(Math.round(i.pos));t.forEach((z,$)=>{const L=f($),B=Math.abs(L.d);z.style.transform=l(L),z.style.zIndex=String(100-Math.round(B*10)),z.style.opacity=String(Math.min(1,Math.max(0,(s/2-B)*2))),z.style.setProperty("--dim",String(Math.min(.34,B*.34))),z.classList.toggle("is-selected",$===x),z.classList.toggle("is-flipped",$===x&&ce)})}function D(x,{duration:z=.55,ease:$="power3.out",onDone:L}={}){if(te.killTweensOf(i),Oe=_(x),m=x,Se()){i.pos=x,c(),L==null||L();return}let B=Math.round(i.pos);te.to(i,{pos:x,duration:z,ease:$,onUpdate(){const W=Math.round(i.pos);W!==B&&(B=W,b.carouselTick()),c()},onComplete:L})}function O(x){v||(ce=!1,D((te.getTweensOf(i).length?m:Math.round(i.pos))+x),c())}function V(x){O(Math.round(C(x)))}function N(){ce=!ce,b.tap(),c()}function K(x,z){const $=()=>{var L;return(L=x.querySelector(".ct-play"))==null?void 0:L.click()};if(h=!0,b.stamp(),Se()){h=!1,$();return}x.classList.add("is-tossed"),x.style.zIndex="200",x.style.transform=l({x:0,y:-120,rotate:0,scale:1.9}),x.style.opacity="0",o.push(setTimeout(()=>{var L,B;h=!1,x.classList.remove("is-tossed"),c(),$(),(B=(L=document.querySelector(".modal-card"))==null?void 0:L.animate)==null||B.call(L,[{transform:"scale(.6)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.3,1.3,.5,1)"})},340))}function T(){if(v||h)return;v=!0,ce=!1;const x=Math.round(i.pos),z=s+Math.floor(Math.random()*s);D(x+z,{duration:1.9,ease:"power3.inOut",onDone(){v=!1,ce=!0,b.lockIn(),c()}})}function A(x){x.classList.remove("is-dragging"),x.classList.add("is-returning"),o.push(setTimeout(()=>x.classList.remove("is-returning"),380)),c()}t.forEach((x,z)=>{w(x,"pointerdown",$=>{if(!($.target.closest(".ct-play")||$.button>0||h||v)){te.killTweensOf(i),u={card:x,i:z,x:$.clientX,y:$.clientY,dx:0,dy:0,axis:"",pos:i.pos,samples:[{x:$.clientX,t:performance.now()}]};try{x.setPointerCapture($.pointerId)}catch{}}}),w(x,"pointermove",$=>{if(!(!u||u.card!==x)){if(u.dx=$.clientX-u.x,u.dy=$.clientY-u.y,!u.axis){if(Math.max(Math.abs(u.dx),Math.abs(u.dy))<=Ei)return;const L=z===_(Math.round(i.pos));u.axis=L&&u.dy<0&&-u.dy>Math.abs(u.dx)?"lift":"swipe",u.axis==="swipe"&&(ce=!1)}if(u.axis==="lift"){const L=f(z);x.classList.add("is-dragging"),x.style.transform=l({x:L.x+u.dx*.6,y:L.y+Math.min(0,u.dy),rotate:L.rotate+u.dx*.06,scale:L.scale})}else{const L=performance.now();for(u.samples.push({x:$.clientX,t:L});u.samples.length>2&&L-u.samples[0].t>100;)u.samples.shift();i.pos=u.pos+u.dx/Math.max(p,60),c()}}}),w(x,"pointerup",()=>{if(!u||u.card!==x)return;const{dx:$,dy:L,axis:B,samples:W,pos:q}=u;if(u=null,!B)z===_(Math.round(i.pos))?(D(Math.round(i.pos)),N()):V(z);else if(B==="lift")L<-70?K(x):A(x);else{const fe=W[0],ze=W[W.length-1],H=performance.now()-ze.t>80?0:(ze.x-fe.x)/Math.max(1,ze.t-fe.t),Ae=Math.max(-3,Math.min(3,H*100/Math.max(p,60)));let Le=Math.round(i.pos+Ae);const Fe=Math.round(q);Le===Fe&&Math.abs($)>zi&&(Le=Fe+($>0?1:-1)),D(Le)}}),w(x,"pointercancel",()=>{u&&(u=null,A(x),D(Math.round(i.pos)))}),w(x,"keydown",$=>{$.target===x&&($.key==="Enter"||$.key===" "?($.preventDefault(),z===Oe?N():V(z)):($.key==="ArrowLeft"||$.key==="ArrowRight")&&($.preventDefault(),O($.key==="ArrowLeft"?1:-1),t[Oe].focus({preventScroll:!0})))})}),w(a,"click",x=>{var $;const z=($=x.target.closest("[data-ct]"))==null?void 0:$.dataset.ct;z==="prev"?O(-1):z==="next"?O(1):z==="random"&&T()});const k=e.querySelector(".ct-eye"),E=e.querySelector(".ct-pupil");k&&!Se()&&w(document,"pointermove",x=>{const z=k.getBoundingClientRect(),$=Math.atan2(x.clientY-z.top-z.height/2,x.clientX-z.left-z.width/2);E.style.transform=`translate(${Math.cos($)*18}px, ${Math.sin($)*8}px)`},{passive:!0}),w(window,"resize",()=>{S(),c()}),S(),c(),Ne=()=>{te.killTweensOf(i),o.forEach(clearTimeout),n.forEach(x=>x())}}function ca(){Ne==null||Ne(),Ne=null}function Di(){const e=document.getElementById("app-splash");!e||e.dataset.leaving||(e.dataset.leaving="1",setTimeout(()=>e.classList.add("is-leaving"),Se()?0:700),setTimeout(()=>e.classList.add("is-hidden"),Se()?50:1100))}function Oi(){if(Se())return;[[".bc-topbar",{opacity:0,y:-16},0],[".screen > .panel",{opacity:0,y:-32},.14],[".screen > .reaction-bar",{opacity:0,y:24},.28]].forEach(([t,s,a])=>{const n=document.querySelector(t);n&&te.fromTo(n,s,{opacity:1,y:0,duration:.5,delay:a,ease:"power3.out",clearProps:"transform,opacity"})})}function bt(e="classic",t=!0){return Y({id:"game-mode",label:"نظام اللعب",activeValue:e,action:"select-game-mode",dataAttr:"mode",editable:t,options:[{value:"classic",label:"فردي",icon:"trophy"},{value:"teams",label:"فرق",icon:"shield"},{value:"survival",label:"البقاء",icon:"heart"},{value:"buzzer",label:"الجرس",icon:"bell"}]})}function Ee(e="all",t=!0,s=""){return Y({id:`${s}difficulty`,label:"مستوى الأسئلة",activeValue:e,action:"select-difficulty",dataAttr:"difficulty",editable:t,options:Va.map(a=>({value:a.id,label:a.title}))})}function me(e=0,t=!0,s=""){return Y({id:`${s}timer`,label:"وقت السؤال",activeValue:e,action:"select-timer",dataAttr:"seconds",editable:t,options:[{value:0,label:"تلقائي"},...Na.map(a=>({value:a,label:`${a}ث`}))]})}function ye(e=10,t=!0,s=[8,10,15,20],a=""){return Y({id:`${a}rounds`,label:"عدد الأسئلة",activeValue:e,action:"select-rounds",dataAttr:"rounds",editable:t,sandThumb:!0,options:s.map(n=>({value:n,label:`${n}`}))})}function Ri(e,t=""){const s=e.playMode==="online",a=he.getSeenCount();return`
    <section class="screen" aria-label="الصفحة الرئيسية">
      <div class="bc-hero bc-stagger">
        <div class="bc-echo-wrap">
          <span class="bc-echo-layer bc-echo-2" aria-hidden="true">تحدي شلتنا</span>
          <span class="bc-echo-layer bc-echo-1" aria-hidden="true">تحدي شلتنا</span>
          <h1 class="bc-hero-main">تحدي <span>شلتنا</span></h1>
        </div>
        <p class="bc-hero-sub">منصة التحدي الجماعي أونلاين وعلى نفس الجهاز — جولات جديدة بلا تكرار.</p>
      </div>

      <div class="bc-console-wrap bc-stagger">
        <div class="bc-ticket">
          <div class="bc-ticket-bar">
            <div class="bc-ticket-tag">
              <span>إنشاء وانضمام</span>
              <small>LIVE // CONSOLE</small>
            </div>
            <div class="bc-mode-switch" role="tablist" aria-label="وضع اللعب">
              <button
                type="button"
                role="tab"
                aria-selected="${s}"
                class="bc-mode-opt ${s?"is-active":""}"
                data-action="set-play-mode"
                data-mode="online"
              >أونلاين</button>
              <button
                type="button"
                role="tab"
                aria-selected="${!s}"
                class="bc-mode-opt ${s?"":"is-active"}"
                data-action="set-play-mode"
                data-mode="local"
              >نفس الجهاز</button>
            </div>
          </div>

          ${e.errorMsg?`
            <div style="padding:10px 18px 0">
              <div class="pill" style="width:100%;background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:9px 14px;border-radius:10px;justify-content:center;">
                <span>${g(e.errorMsg)}</span>
              </div>
            </div>
          `:""}

          ${s?Gi(e,t):`<div style="padding:18px 20px">${ji(e,a)}</div>`}
        </div>
      </div>

      <div class="bc-stagger">
        ${_i()}
      </div>

      ${e.showDailyModal?Ci():""}
      ${e.showMostLikelyGate?Ti(e):""}
      ${e.showTabooGate?xi(e):""}
      ${e.showSpyGate?$i(e):""}
      ${e.showKidsGate?Ni(e):""}
      ${e.showEnglishGate?Vi(e):""}
      ${e.pendingVipInvite?Bi(e):""}
      ${e.showVipGate?Hi(e):""}
    </section>
  `}function Vi(e){const t=e.engGateMode!=="online",s=Math.min(4,Math.max(1,e.localPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-eng-gate-bg">
      <div class="modal-card mode-eng" role="dialog" aria-modal="true" aria-labelledby="eng-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="eng-badge-box" style="width:40px;height:40px;border-radius:12px">${y("globe",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 06 • GLOBAL</span>
              <h3 id="eng-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#93c5fd">
                English Trivia — تحدي الإنجليزي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-eng-gate" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-eng-gate-mode"
            data-mode="local"
          >
            ${y("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-eng-gate-mode"
            data-mode="online"
          >
            ${y("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">اختر التصنيف — Choose Category</span>
            <span class="bc-tech-label" style="font-size:0.6rem">10 DECKS</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${zs.map(a=>{const n=e.engCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#93c5fd":"var(--text-muted)"};flex-shrink:0">${y(a.icon,14)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${Ee(e.difficulty,!0,"eng-")}

        <div class="bc-settings-pair">
          ${me(e.customTimerSec,!0,"eng-")}
          ${ye(e.roundCount,!0,[8,10,15,20],"eng-")}
        </div>

        ${t?`
          ${Y({id:"eng-local-count",label:"عدد اللاعبين",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"Solo":`${a}`}))})}

          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="eng-p-${n}">لاعب ${n+1}</label>
                <input
                  id="eng-p-${n}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${g(e.localNames[n]||`لاعب ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-eng bc-sticky-cta" data-action="start-eng-local">
            ${y("zap",18)}
            <span>ابدأ التحدي ←</span>
          </button>
        `:`
          <div class="field">
            <label class="field-label" for="eng-host-name">اسمك داخل الغرفة</label>
            <input
              id="eng-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="Your Name"
              value="${g(e.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-eng bc-sticky-cta" data-action="create-eng-room" ${e.connecting?"disabled":""}>
            ${y("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة الإنجليزي ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Ni(e){const t=e.kidsGateMode!=="online",s=Math.min(4,Math.max(1,e.kidsPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-kids-gate-bg">
      <div class="modal-card mode-kids" role="dialog" aria-modal="true" aria-labelledby="kids-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="kids-badge-box" style="width:40px;height:40px;border-radius:12px">${y("smile",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 05 • KIDS</span>
              <h3 id="kids-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fde047">
                قسم الأطفال — تعلم والعب!
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-kids-gate" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-kids-gate-mode"
            data-mode="local"
          >
            ${y("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-kids-gate-mode"
            data-mode="online"
          >
            ${y("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الأسئلة للأطفال</span>
          <div class="bc-cat-grid is-compact-3">
            ${Es.map(a=>{const n=e.kidsCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#facc15":"var(--text-muted)"};flex-shrink:0">${y(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${Ee(e.difficulty,!0,"kids-")}

        <div class="bc-settings-pair">
          ${me(e.customTimerSec,!0,"kids-")}
          ${ye(e.roundCount,!0,[8,10,15],"kids-")}
        </div>

        ${t?`
          ${Y({id:"kids-local-count",label:"عدد الأطفال اللاعبين",activeValue:s,action:"select-kids-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"لاعب 1":`${a}`}))})}

          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="kids-p-${n}">بطل ${n+1}</label>
                <input
                  id="kids-p-${n}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${g(e.localNames[n]||`بطل ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-kids-local">
            ${y("sparkles",18)}
            <span>ابدأ المغامرة ←</span>
          </button>
        `:`
          <div class="field">
            <label class="field-label" for="kids-host-name">اسمك داخل غرفة الأطفال</label>
            <input
              id="kids-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اكتب اسم البطل"
              value="${g(e.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="create-kids-room" ${e.connecting?"disabled":""}>
            ${y("wifi",18)}
            <span>${e.connecting?"جاري فتح غرفة الأطفال...":"افتح غرفة الأطفال ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Bi(e){return`
    <div class="modal-backdrop" data-action="close-vip-invite-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-invite-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${y("crown",19)}</span>
            <div>
              <h3 id="vip-invite-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                دعوة خاصة إلى غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--status-success)">تمت دعوتك — لا تحتاج كلمة مرور</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-invite" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>

        ${e.vipGateError?`
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${g(e.vipGateError)}</span>
          </div>
        `:""}

        <form class="stack-sm" data-form="vip-guest-join">
          <div class="field">
            <label class="field-label" for="vip-guest-name-input">اكتب اسمك للانضمام فوراً</label>
            <input
              id="vip-guest-name-input"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اسمك باللعبة"
              value="${g(e.myName)}"
              required
            />
          </div>

          <button type="submit" class="btn btn-gold" ${e.connecting?"disabled":""}>
            ${y("wifi",18)}
            <span>${e.connecting?"جاري الدخول لغرفة VIP...":"دخول غرفة VIP بالدعوة الآن"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Hi(e){const t=e.vipGateMode==="online";return`
    <div class="modal-backdrop" data-action="close-vip-gate-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${y("crown",19)}</span>
            <div>
              <h3 id="vip-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">أدخل كلمة المرور الخاصة بك لفتح غرفتك</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-gate" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-vip-gate-mode"
            data-mode="online"
          >
            ${y("wifi",15)}
            <span>افتح غرفتك أونلاين</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-vip-gate-mode"
            data-mode="local"
          >
            ${y("smartphone",15)}
            <span>VIP على نفس الجهاز</span>
          </button>
        </div>

        ${t?"":`
          <div class="segmented" role="tablist">
            <button type="button" class="segmented-btn ${e.vipMode!=="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="classic">
              ${y("flame",15)} <span>أسئلة VIP</span>
            </button>
            <button type="button" class="segmented-btn ${e.vipMode==="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="compat">
              ${y("heart",15)} <span>مقياس التوافق %</span>
            </button>
          </div>
        `}

        ${e.vipGateError?`
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${g(e.vipGateError)}</span>
          </div>
        `:""}

        <form class="stack-sm" data-form="vip-enter">
          <div class="field">
            <label class="field-label" for="vip-name-input">اسمك داخل الغرفة</label>
            <input
              id="vip-name-input"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اكتب اسمك أو لقبك"
              value="${g(e.myName)}"
              required
            />
          </div>

          <div class="field">
            <label class="field-label" for="vip-pass-input">كلمة مرور VIP الخاصة بك</label>
            <input
              id="vip-pass-input"
              class="input code-input"
              style="letter-spacing:0.14em;font-size:1.05rem"
              type="password"
              autocomplete="off"
              placeholder="SH-VIP-••••"
              required
            />
          </div>

          <button type="submit" class="btn btn-gold" ${e.connecting?"disabled":""}>
            ${y("lock",17)}
            <span>${e.connecting?"جاري التحقق وفتح غرفتك...":t?"افتح غرفة VIP الخاصة بك":"فتح جلسة VIP على الجهاز"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Gi(e,t){var u;const s=String(e.roomCode||t||"").replace(/\D/g,"").slice(0,6),a=[0,1,2,3,4,5].map(h=>s[h]||""),n=[{val:1,label:"1"},{val:2,label:"2"},{val:3,label:"3"},{val:4,label:"4"},{val:8,label:"5+"}],o=e.maxPlayers>=5?8:e.maxPlayers||4,i=Bt().length+1,d=(u=Ps().find(h=>h.wins>0))==null?void 0:u.name,p=e.connecting&&e.role==="host";return`
    <div class="ct-name-row">
        <div class="field">
          <label class="field-label" for="my-name-input">اسمك على التذكرة</label>
          <input
            id="my-name-input"
            class="bc-input"
            type="text"
            maxlength="18"
            placeholder="مثلاً: أبو فهد أو سارة"
            value="${g(e.myName)}"
            data-input="myName"
          />
        </div>
    </div>
    <div class="bc-console-grid">
      <div class="bc-pane bc-pane-create ${p?"is-tearing":""}">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">إنشاء غرفة</h2>
        </div>

        <div class="ct-stub">
          <span>تذكرة سهرة · الليلة <b class="tabular">${i}</b></span>
          ${d?`<span>حامل اللقب: <b>${g(d)}</b></span>`:"<span>اللقب ما زال شاغراً</span>"}
        </div>

        <div class="bc-pills-row">
          <span class="field-label">عدد اللاعبين</span>
          <div class="bc-count-group" role="group" aria-label="عدد اللاعبين">
            ${n.map(h=>`
              <button
                type="button"
                class="bc-count-pill tabular ${o===h.val?"is-active":""}"
                data-action="select-max-players"
                data-count="${h.val}"
              >${h.label}</button>
            `).join("")}
          </div>
        </div>

        <button
          type="button"
          class="bc-cta-primary"
          data-action="create-room"
          ${e.connecting?"disabled":""}
        >
          <span>${p?"جاري فتح الغرفة...":"مزّق التذكرة وأنشئ الغرفة ←"}</span>
        </button>
      </div>

      <div class="bc-pane bc-pane-join">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">انضم بكود</h2>
          <button type="button" class="bc-tv-link" data-action="join-display">شاشة تلفزيون</button>
        </div>

        <div class="field">
          <span class="field-label" id="otp-label">أدخل كود الغرفة المكون من 6 أرقام</span>
          <div class="bc-otp-row" role="group" aria-labelledby="otp-label">
            ${a.map((h,v)=>`
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${h?"is-filled":""}"
                placeholder="0"
                value="${g(h)}"
                data-otp-idx="${v}"
                aria-label="الرقم ${v+1} من كود الغرفة"
              />
            `).join("")}
          </div>
        </div>

        <button
          type="button"
          class="bc-cta-secondary"
          data-action="join-room"
          ${e.connecting?"disabled":""}
        >
          <span>${e.connecting?"جاري الاتصال...":"انضم للغرفة الآن ←"}</span>
        </button>
      </div>
    </div>
  `}function ji(e,t){const s=Math.max(2,e.localPlayerCount||2);return`
    <div class="stack-md mode-main">
      <div class="row-between">
        <span class="field-label">عدد الأشخاص على الجهاز</span>
        ${t>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory">
            ${y("refresh",12)}
            <span>تصفير السجل</span>
          </button>
        `:""}
      </div>
      ${Y({id:"local-player-count",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}

      <div class="grid-2">
        ${Array.from({length:s},(a,n)=>`
          <div class="field">
            <div class="row-between">
              <label class="field-label" for="local-p-${n}">لاعب ${n+1}</label>
              ${e.gameMode==="teams"?`
                <span class="team-badge ${n%2===1?"is-gold-team":"is-red-team"}" style="font-size:0.68rem;padding:1px 7px">
                  ${n%2===1?"ذهبي":"قرمزي"}
                </span>
              `:""}
            </div>
            <input
              id="local-p-${n}"
              class="input"
              style="min-height:40px;padding:7px 10px"
              type="text"
              maxlength="16"
              value="${g(e.localNames[n]||`لاعب ${n+1}`)}"
              data-input="localName"
              data-index="${n}"
            />
          </div>
        `).join("")}
      </div>

      ${da(e.selectedCats,!0)}
      ${bt(e.gameMode,!0)}
      ${Ee(e.difficulty,!0)}

      <div class="bc-settings-pair">
        ${me(e.customTimerSec,!0)}
        ${ye(e.roundCount,!0,[8,10,15,20])}
      </div>

      ${F({screenLevel:!0,ctaHtml:`
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-local">
            ${y("zap",18)}
            <span>ابدأ التحدي (${s} لاعبين) ←</span>
          </button>
        `})}
    </div>
  `}function Ki(e){const t=ie().filter(a=>a.questions.length>=Gt);if(!e||!t.length)return"";const s=r.state.activePackId;return`
    <div class="bc-cat-grid" style="margin-top:8px" aria-label="حزم أسئلتي">
      ${t.map(a=>`
        <button type="button" class="cat-chip ${s===a.id?"is-selected":""}" data-action="select-pack" data-id="${g(a.id)}">
          <span class="bc-cat-check" aria-hidden="true"></span>
          <span class="cat-title">حزمة: ${g(a.name)}</span>
        </button>
      `).join("")}
    </div>
  `}function da(e,t=!0){const s=e.includes("all");return`
    <div class="field">
      <div class="bc-cat-head">
        <span class="field-label">التصنيفات ${t?"":"— يتحكم بها القائد"}</span>
        <div class="bc-cat-tools">
          <span class="pill tabular" style="padding:3px 9px;font-size:0.7rem">${s?"كل المجالات":`${e.length} مختارة`}</span>
          ${t?`
            <button
              type="button"
              class="bc-mini-toggle"
              data-action="toggle-cat"
              data-cat="${s?"sports":"all"}"
            >${s?"تخصيص":"الكل"}</button>
          `:""}
        </div>
      </div>
      <div class="bc-cat-grid">
        ${Ra.map(a=>{const n=e.includes(a.id);return`
            <button
              type="button"
              class="cat-chip ${n?"is-selected":""}"
              data-action="toggle-cat"
              data-cat="${a.id}"
              ${t?"":"disabled"}
            >
              <span class="bc-cat-check" aria-hidden="true"></span>
              <span style="color:${n?"var(--mode-accent-hi, var(--accent-crimson-hover))":"var(--text-muted)"};flex-shrink:0">
                ${y(a.icon,15)}
              </span>
              <span class="cat-title">${a.title}</span>
            </button>
          `}).join("")}
      </div>
      ${Ki(t)}
    </div>
  `}function Fi(e=0){const t=Je,s=360/t.length,a=120,n=120,o=112,i=t.map((d,p)=>{const u=p*s-90,h=u+s,v=u+s/2,m=D=>D*Math.PI/180,w=a+o*Math.cos(m(u)),_=n+o*Math.sin(m(u)),C=a+o*Math.cos(m(h)),f=n+o*Math.sin(m(h)),l=a+o*.61*Math.cos(m(v)),S=n+o*.61*Math.sin(m(v)),c=v>0&&v<180?v-90:v+90;return`
      <path d="M ${a} ${n} L ${w.toFixed(1)} ${_.toFixed(1)} A ${o} ${o} 0 0 1 ${C.toFixed(1)} ${f.toFixed(1)} Z"
        fill="${d.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${l.toFixed(1)}" y="${S.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${c.toFixed(1)} ${l.toFixed(1)} ${S.toFixed(1)})">
        ${g(d.short)}
      </text>
    `}).join("");return`
    <div class="wheel-stage">
      <div class="wheel-pointer" aria-hidden="true">▼</div>
      <div class="wheel-spinner" style="transform:rotate(${e}deg)">
        <svg viewBox="0 0 240 240" width="240" height="240" aria-label="عجلة الأحكام السوداوية">
          ${i}
          <circle cx="${a}" cy="${n}" r="22" fill="#0d0e13" stroke="#fbbf24" stroke-width="3" />
          <text x="${a}" y="${n+1}" fill="#fbbf24" font-size="11" font-weight="900" text-anchor="middle" dominant-baseline="middle">VIP</text>
        </svg>
      </div>
    </div>
  `}function Ut(e){const t=e.vipWheelState||{},s=e.playMode==="local"||e.role==="host";return`
    <div class="modal-backdrop" data-action="close-vip-wheel-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-wheel-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:12px">${y("wheel",20,2.2)}</span>
            <div>
              <h3 id="vip-wheel-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                عجلة الجرأة والأحكام (VIP)
              </h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">تختار لاعباً عشوائياً مع حكم أو سؤال صراحة فوري</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-wheel" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>

        ${Fi(t.angle||0)}

        ${t.prompt&&!t.spinning?`
          <div class="wheel-result-card">
            <div class="row-between">
              <span class="pill is-gold">${y("crown",13)} <span>الدور على: ${g(t.targetPlayer||"اللاعب")}</span></span>
              ${t.segment?`<span class="pill is-crimson">${g(t.segment.label)}</span>`:""}
            </div>
            <p style="margin:8px 0 0;font-weight:700;font-size:1rem;line-height:1.55">${g(t.prompt)}</p>
          </div>
        `:`
          <p class="hero-sub" style="text-align:center;margin:0">
            ${t.spinning?"جاري تدوير العجلة...":"اضغط تدوير العجلة لبدء المفاجأة!"}
          </p>
        `}

        ${s?`
          <button type="button" class="btn btn-gold" data-action="spin-vip-wheel" ${t.spinning?"disabled":""}>
            ${y("wheel",18)}
            <span>${t.spinning?"تدور الآن...":"دوّر عجلة الأحكام!"}</span>
          </button>
        `:`
          <span class="pill is-gold" style="justify-content:center;padding:10px">قائد الغرفة يدير عجلة الأحكام مباشرة...</span>
        `}
      </div>
    </div>
  `}function Wi(e){const t=e.vipCustomQuestions||[];return`
    <div class="panel stack-sm" style="padding:14px;border-color:rgba(251,191,36,0.28);background:rgba(245,158,11,0.04)">
      <div class="row-between">
        <span class="field-label" style="color:var(--accent-gold-bright)">أسئلة خاصة بجلستك (${t.length}/10)</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">تختلط سراً داخل الجلسة</span>
      </div>
      <form style="display:flex;gap:8px" data-form="vip-custom-q">
        <input id="vip-custom-q-input" class="input" style="flex:1;min-height:42px;padding:8px 12px" type="text" maxlength="140" placeholder="أضف سؤالاً خاصاً للشريك أو الجلسة..." ${t.length>=10?"disabled":""} />
        <button type="submit" class="btn btn-gold btn-sm" style="min-height:42px" ${t.length>=10?"disabled":""}>
          ${y("plus",16)}
          <span>إضافة</span>
        </button>
      </form>
      ${t.length>0?`
        <div class="stack-xs" style="max-height:140px;overflow-y:auto">
          ${t.map((s,a)=>`
            <div class="row-between" style="padding:6px 10px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
              <span style="font-size:0.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${g(s.text)}</span>
              <button type="button" class="icon-btn" data-action="remove-vip-custom-q" data-index="${a}" aria-label="حذف">
                ${y("close",14)}
              </button>
            </div>
          `).join("")}
        </div>
      `:""}
    </div>
  `}function Qt(e,t){const s=e.team==="gold",a=s?"ذهبي":"قرمزي";return t?`
      <button
        type="button"
        class="team-badge ${s?"is-gold-team":"is-red-team"}"
        data-action="toggle-player-team"
        data-player="${g(e.id)}"
        title="اضغط لتبديل الفريق"
      >${a}</button>
    `:`<span class="team-badge ${s?"is-gold-team":"is-red-team"}">${a}</span>`}function pa(e,t="إرسال تفاعل للشلة"){return e<2?"":`
    <div class="reaction-bar" aria-label="${g(t)}">
      ${Ge.map(s=>`
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${s.id}"
          aria-label="${s.label}"
          title="${s.label}"
          style="color:${s.color}"
        >${y(s.icon,19,2.2)}</button>
      `).join("")}
    </div>
  `}function Ui(e){if(e.isSpy)return Si(e);if(e.isTaboo)return ki(e);if(e.isVip)return Xi(e);if(e.isKids)return Yi(e);if(e.isEnglish)return Qi(e);const t=e.role==="host",s=e.players.length,a=he.getSeenCount(),n=!!e.isMostLikely;return`
    <section class="screen ${n?"mode-ml":"mode-main"}" aria-label="غرفة شلتنا">
      <div class="panel bc-console-panel stack-md">
        ${Ce({modeCode:n?"MODE // 02":"STATUS // LIVE",modeLabel:n?"مين فينا؟":"غرفة شلتنا",modeIcon:n?"users":"flame",pillClass:n?"is-violet":"is-crimson",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Te({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود أو رابط الدعوة مع الشلة"})}

        ${Ie({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,teamPillFn:e.gameMode==="teams"?i=>Qt(i,t):null})}

        ${n?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">تصنيف «مين فينا؟»</span>
              <span class="bc-tech-label" style="font-size:0.6rem">VOTE DECK</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${Is.map(i=>{const d=e.mostLikelyCat===i.id;return`
                  <button type="button" class="cat-chip ${d?"is-selected":""}" data-action="select-ml-cat" data-cat="${i.id}" ${t?"":"disabled"}>
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${d?"#d8b4fe":"var(--text-muted)"}">${y(i.icon,15)}</span>
                    <span class="cat-title">${i.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `:`
          ${da(e.selectedCats,t)}
          ${bt(e.gameMode,t)}
          ${Ee(e.difficulty,t)}
        `}

        <div class="bc-settings-pair">
          ${me(e.customTimerSec,t)}
          ${ye(e.roundCount,t,[8,10,15,20])}
        </div>

        ${F(t?{ctaHtml:`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-online">
              ${y("flame",18)}
              <span>${s>=2?`ابدأ التحدي (${s} أجهزة) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو انتظر انضمام الشلة عبر الكود أعلاه":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-gold"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${y(e.isSpectator?"eye":"sparkles",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>

      ${pa(s,"إرسال تفاعل للشلة")}
      ${e.showVipWheel?Ut(e):""}
    </section>
  `}function Qi(e){const t=e.role==="host",s=e.players.length,a=he.getSeenCount();return`
    <section class="screen mode-eng" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel bc-console-panel is-eng stack-md">
        ${Ce({modeCode:"MODE // 06",modeLabel:"English Trivia",modeIcon:"globe",pillClass:"is-eng",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Te({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"Share code or invite link"})}

        ${Ie({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"اللاعبون المتصلون",emptyText:"Waiting for player...",roleLabelFn:n=>({text:n.isHost?"Host":n.id===e.myId?"You — Ready":"Ready",color:n.isHost?"#93c5fd":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Qt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">Categories — التصنيفات ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">GLOBAL BANK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${zs.map(n=>{const o=e.engCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${o?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${o?"#93c5fd":"var(--text-muted)"}">${y(n.icon,14)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${bt(e.gameMode,t)}
        ${Ee(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${me(e.customTimerSec,t)}
          ${ye(e.roundCount,t,[8,10,15,20])}
        </div>

        ${F(t?{ctaHtml:`
            <button type="button" class="btn btn-eng bc-sticky-cta" data-action="start-online">
              ${y("zap",18)}
              <span>${s>=2?`Start Match (${s}) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو انتظر انضمام بقية اللاعبين":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-eng"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${y(e.isSpectator?"eye":"globe",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>
    </section>
  `}function Yi(e){const t=e.role==="host",s=e.players.length,a=he.getSeenCount();return`
    <section class="screen mode-kids" aria-label="غرفة الأطفال التعليمية">
      <div class="panel bc-console-panel is-kids stack-md">
        ${Ce({modeCode:"MODE // 05",modeLabel:"قسم الأطفال",modeIcon:"smile",pillClass:"is-kids",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Te({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود مع الإخوة والأصدقاء"})}

        ${Ie({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"الأبطال المتصلون",emptyText:"بانتظار بطل...",roleLabelFn:n=>({text:n.isHost?"قائد المغامرة":n.id===e.myId?"أنت — جاهز":"جاهز",color:n.isHost?"#fde047":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Qt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">أقسام الأطفال التعليمية ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">KIDS DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Es.map(n=>{const o=e.kidsCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${o?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${o?"#facc15":"var(--text-muted)"}">${y(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${bt(e.gameMode,t)}
        ${Ee(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${me(e.customTimerSec,t)}
          ${ye(e.roundCount,t,[8,10,15])}
        </div>

        ${F(t?{ctaHtml:`
            <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-online">
              ${y("sparkles",18)}
              <span>${s>=2?`ابدأ المغامرة (${s} أبطال) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو انتظر انضمام بقية الأبطال":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-kids"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${y(e.isSpectator?"eye":"sparkles",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد المغامرة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>
    </section>
  `}function Xi(e){const t=e.role==="host",s=e.players.length,a=he.getSeenCount();return`
    <section class="screen mode-vip" aria-label="غرفة VIP الخاصة">
      <div class="panel bc-console-panel is-vip stack-md">
        ${Ce({modeCode:"ACCESS // VIP",modeLabel:"غرفة كبار الشخصيات",modeIcon:"crown",pillClass:"is-gold",countText:`${s} / 8`,seenCount:a,isHost:t,leaveLabel:"مغادرة"})}

        ${t?Te({isVip:!0,techLabel:"VIP // PRIVATE INVITE",caption:"يدخل ضيفك مباشرة بدون كلمة مرور VIP",copyLinkAction:"copy-vip-link",copyLinkLabel:"نسخ رابط دعوة الضيف",whatsappAction:"share-vip-whatsapp",whatsappLabel:"إرسال الدعوة واتساب"}):""}

        ${Ie({players:e.players,maxPlayers:8,myId:e.myId,isHost:t,showCapacity:!1,spectators:e.spectators,title:"أعضاء VIP المتواجدون",emptyText:"بانتظار ضيف VIP...",allowTransferHost:!1,roleLabelFn:n=>({text:n.vipLabel||"عضو VIP",color:"var(--accent-gold-bright)"})})}

        <div class="segmented" role="tablist" aria-label="نمط جلسة VIP">
          <button
            type="button"
            class="segmented-btn ${e.vipMode!=="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="classic"
            ${t?"":"disabled"}
          >
            ${y("flame",15)}
            <span>أسئلة كبار الشخصيات</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${e.vipMode==="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="compat"
            ${t?"":"disabled"}
          >
            ${y("heart",15)}
            <span>مقياس توافق الشريكين %</span>
          </button>
        </div>

        ${e.vipMode!=="compat"?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">أقسام غرفة كبار الشخصيات</span>
              <span class="bc-tech-label" style="font-size:0.6rem">VIP DECKS</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${Ba.map(n=>{const o=e.vipVibe===n.id;return`
                  <button
                    type="button"
                    class="cat-chip ${o?"is-selected":""}"
                    data-action="select-vip-vibe"
                    data-vibe="${n.id}"
                    ${t?"":"disabled"}
                  >
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${o?"var(--accent-gold-bright)":"var(--text-muted)"}">${y(n.icon,16)}</span>
                    <span class="cat-title">${n.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
          ${t?Wi(e):""}
        `:`
          <div class="bc-ticket-card" style="text-align:center">
            <span class="bc-tech-label" style="margin-bottom:4px">COMPATIBILITY // SYNC</span>
            <div style="color:var(--accent-gold-bright);font-weight:800;font-size:0.94rem">مقياس توافق الشريكين 💘</div>
            <p style="margin:4px 0 0;font-size:0.78rem;color:var(--text-secondary)">يجيب كل شريك بسرّية عن نفس الأسئلة وتنكشف نسبة التوافق الحقيقية بينكما في النهاية!</p>
          </div>
        `}

        <button type="button" class="btn btn-secondary btn-sm" style="width:100%" data-action="open-vip-wheel">
          ${y("wheel",17)}
          <span>عجلة الجرأة والأحكام (VIP)</span>
        </button>

        <div class="bc-settings-pair">
          ${me(e.customTimerSec,t)}
          ${ye(e.roundCount,t,[8,10,15,20])}
        </div>

        ${F(t?{ctaHtml:`
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-online">
              ${y("flame",18)}
              <span>${s>=2?`ابدأ جلسة VIP (${s}) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو أرسل رابط الضيف ليدخل مباشرة":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-gold"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${y(e.isSpectator?"eye":"crown",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت داخل غرفة VIP — بانتظار بدء الجلسة"}</span>
            </div>
          `})}
      </div>

      ${pa(s,"تفاعلات غرفة VIP")}
      ${e.showVipWheel?Ut(e):""}
    </section>
  `}function Re(){return`
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${Ge.map(e=>`
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${e.id}"
          aria-label="${e.label}"
          title="${e.label}"
          style="color:${e.color}"
        >${y(e.icon,17,2.2)}</button>
      `).join("")}
    </div>
  `}function Ji(e=3){const t=Math.max(0,Math.min(3,e));return`<span class="hearts-strip" aria-label="${t} قلوب">${Array.from({length:3},(s,a)=>`<span class="heart-pip ${a<t?"is-full":"is-empty"}">${y("heart",12,2.4)}</span>`).join("")}</span>`}function He(e){const t=e.roundDurationSec||15;return Math.max(0,Math.min(100,Math.round(e.timeLeft/t*100)))}function ua(e){return e<=4?"is-low":e<=7?"is-mid":""}function Zi(e,t,s,a){if(s.type!=="trivia")return"";const n=t.getOptionsForQuestion(s);if(!n.length)return"";const o=s.cat==="english"||e.isEnglish;return`
    <div class="rm-options ${n.length>4||n.some(d=>String(d.label||"").length>36)?"is-single-col":""}" ${o?'dir="ltr"':""}>
      ${n.map(d=>{const p=e.players.filter(h=>{var v,m;return((m=(v=a.perPlayer)==null?void 0:v[h.id])==null?void 0:m.value)===d.id});return`
          <div class="rm-option ${d.id===a.winningKey?"is-right":p.length?"is-wrong":"is-idle"}">
            <span>${g(d.label)}</span>
            <span class="rm-pickers">
              ${p.map((h,v)=>`<span class="rm-picker" style="--i:${v};background:${ee(h.color)}" title="${g(h.name)}">${g(Array.from(h.name||"?")[0])}</span>`).join("")}
            </span>
          </div>
        `}).join("")}
    </div>
  `}function qi(e,t){if(e.isSpy)return wi(e);if(e.isTaboo)return Mi(e);const s=t.currentQuestion;if(!s)return"";const a=e.deck.length,n=e.currentIndex+1,o=Math.round(n/Math.max(1,a)*100),i=e.players.filter(C=>!C.eliminated),d=Object.keys(e.answers).length,p=i.length||e.players.length,u=e.playMode==="local"&&e.phase==="reveal"?t.getRankedPlayers()[0]:e.players.find(C=>C.id===t.activePlayerId),h=s.wildcard?Ct[s.wildcard]:null,v=e.gameMode==="teams"&&!e.isVip,m=e.gameMode==="survival"&&!e.isVip,w=v?t.getTeamScores():null;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="ساحة التحدي">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من الجولة">
            ${y("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-crimson tabular">${n} / ${a}</span>
          <span class="pill tabular">
            ${y("users",13)}
            <span id="hud-answered-count">${d}/${p}</span>
          </span>
        </div>

        <div style="display:flex;align-items:center;gap:6px">
          ${m&&u?Ji(u.hearts):""}
          ${u&&u.streak>=2?`
            <span class="pill is-gold tabular">${y("flame",13)} ${u.streak}×</span>
          `:""}
          ${u?`
            <span class="pill tabular">${y("trophy",13)} ${u.score}</span>
          `:""}
        </div>

        <div
          id="hud-timer"
          class="pill timer-pill tabular ${e.phase==="question"&&e.timeLeft<=4?"is-urgent":""}"
        >
          <svg class="rm-ring ${ua(e.timeLeft)}" id="hud-ring" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="rm-ring-track" cx="12" cy="12" r="9" />
            <circle class="rm-ring-arc" cx="12" cy="12" r="9" pathLength="100" style="stroke-dashoffset:${e.phase==="reveal"?0:100-He(e)}" />
          </svg>
          <span id="hud-timer-value">${e.phase==="reveal"?"كشف":`${e.timeLeft}ث`}</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${o}%"></div>
      </div>

      ${e.phase==="question"?`
        <div class="bc-timebar ${e.timeLeft<=4?"is-urgent":""}" id="hud-timebar" aria-hidden="true">
          <span style="width:${He(e)}%"></span>
        </div>
      `:""}

      ${v&&w?`
        <div class="team-scoreboard">
          <div class="team-score-pill is-red-team">
            <span>الفريق القرمزي</span>
            <strong class="tabular">${w.red}</strong>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:800">VS</span>
          <div class="team-score-pill is-gold-team">
            <span>الفريق الذهبي</span>
            <strong class="tabular">${w.gold}</strong>
          </div>
        </div>
      `:""}

      ${s.isTieBreaker?`
        <div class="wildcard-strip" style="background:linear-gradient(90deg,rgba(225,29,72,0.28),rgba(245,158,11,0.28));border-color:var(--accent-gold-bright)">
          ${y("crown",17)}
          <span>جولة فاصلة لحسم الصدارة — أسرع إجابة صحيحة تحسم اللقب!</span>
        </div>
      `:h?`
        <div class="wildcard-strip">
          ${y(h.id==="double"?"crown":"zap",17)}
          <span>${h.label}</span>
        </div>
      `:""}

      ${e.phase==="pass"?er(e):tr(e,t,s)}

      ${e.showCustomModal?ir():""}
    </section>
  `}function er(e){const t=e.players[e.localTurnIndex];return`
    <div class="privacy-shield">
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${ee(t==null?void 0:t.color)}">
        ${e.localTurnIndex+1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${g((t==null?void 0:t.name)||"")}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${e.localTurnIndex+1} من ${e.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${y("eye",19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `}function tr(e,t,s){const a=e.phase==="reveal",n=s.cat==="english"||e.isEnglish,o=s.cat==="vip"?{title:"كبار الشخصيات",icon:"crown"}:s.cat==="kids"?Ha[s.kidsCat]||{title:"قسم الأطفال",icon:"smile"}:n?Ga[s.engCat]||{title:"English Trivia",icon:"globe"}:Dt[s.cat]||{title:"عام",icon:"sparkles"},i=s.author?`سؤال من ${s.author}`:s.cat==="kids"?"قسم الأطفال":n?"English Trivia":ja[s.type]||"تحدي سريع",d=e.players.find(h=>h.id===t.activePlayerId),p=s.art?Pt[s.art]:null,u=s.artDesc||(p==null?void 0:p.mood)||"";return`
    <article class="question-card ${a?"":"rm-enter"} ${e.isVip?"is-vip":e.isKids||s.cat==="kids"?"is-kids":n?"is-eng":""}">
      ${p?`
        <div class="vip-art-wrap">
          <img class="vip-art-img" src="${p.src}" alt="${g(u)}" loading="eager" />
          <div class="vip-art-scrim"></div>
          <div class="vip-art-overlay-top">
            <span class="pill is-gold" style="background:rgba(12,10,14,0.82)">
              ${y("crown",13)}
              <span>كبار الشخصيات • ${g(p.mood)}</span>
            </span>
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${g(i)}</span>
          </div>
          ${s.artDesc?`<div class="vip-art-caption">${g(s.artDesc)}</div>`:""}
        </div>
        <div class="vip-question-body">
          ${e.playMode==="local"&&!a&&d?`
            <div style="display:flex"><span class="pill is-gold">دور: ${g(d.name)}</span></div>
          `:""}
          <h2 class="question-text">${g(s.text)}</h2>
        </div>
      `:`
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="pill ${s.cat==="kids"?"is-kids":n?"is-eng":"is-crimson"}">
              ${y(o.icon,13)}
              <span>${o.title}</span>
            </span>
            <span class="pill is-violet">${g(i)}</span>
            ${s.diff&&os[s.diff]?`
              <span class="pill is-diff-${s.diff}">${os[s.diff]}</span>
            `:""}
          </div>
          ${e.playMode==="local"&&!a&&e.gameMode!=="buzzer"&&d?`
            <span class="pill is-gold">دور: ${g(d.name)}</span>
          `:""}
        </div>
        <h2 class="question-text ${n?"is-ltr":""}" ${n?'dir="ltr"':""}>${g(s.text)}</h2>
      `}
    </article>

    ${a?or(e,t,s):sr(e,t,s)}
  `}function sr(e,t,s){var C;const a=t.activePlayerId,n=e.players.find(f=>f.id===a),o=e.playMode==="online"&&e.answers[a]!==void 0;if(e.isSpectator)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${y("eye",15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${Re()}
    `;if(n!=null&&n.eliminated)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${y("skull",15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${Re()}
    `;if(e.gameMode==="buzzer"&&s.type==="trivia"){const f=e.buzzerHolder,l=e.buzzerLockedOut||[],S=t.getOptionsForQuestion(s),c=s.cat==="english"||e.isEnglish,D=S.length>4||S.some(N=>String(N.label||"").length>36);if(!f){if(e.playMode==="local")return`
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${y("bell",15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${e.players.map(K=>{const T=l.includes(K.id);return`
                  <button
                    type="button"
                    class="buzzer-player-btn ${T?"is-locked":""}"
                    style="--buzz-color:${ee(K.color)}"
                    data-action="buzz-claim"
                    data-player="${g(K.id)}"
                    ${T?"disabled":""}
                  >
                    ${y("bell",18)}
                    <span>${g(K.name)}${T?" (مُقفل)":""}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;const N=l.includes(e.myId);return`
        <div class="panel stack-sm" style="text-align:center">
          <button
            type="button"
            class="buzzer-slam-btn ${N?"is-locked":""}"
            data-action="buzz-claim"
            data-player="${g(e.myId)}"
            ${N?"disabled":""}
          >
            ${y("bell",30,2.4)}
            <span>${N?"أخطأت (-50) — بانتظار البقية":"اضغط الجرس الآن!"}</span>
            <small>${N?"لا يمكنك الضغط مجدداً هذه الجولة":"أسرع ضغطة تخطف نقاط ×2 — الخطأ بخصم -50"}</small>
          </button>
        </div>
        ${Re()}
      `}const O=e.players.find(N=>N.id===f);return e.playMode==="local"||f===e.myId?`
      <div class="wildcard-strip rm-buzz" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${y("bell",17)}
        <span>الجرس لك يا ${g((O==null?void 0:O.name)||"")}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${D?"is-single-col":""}" ${c?'dir="ltr"':""}>
        ${S.map(N=>`
          <button type="button" class="option-btn" data-action="buzz-answer" data-value="${g(N.id)}">
            <span>${g(N.label)}</span>
          </button>
        `).join("")}
      </div>
    `:`
        <div class="panel stack-sm rm-buzz" style="text-align:center;border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">${y("bell",15)} <span>${g((O==null?void 0:O.name)||"لاعب")} خطف الجرس!</span></span>
          <p class="hero-sub" style="margin:0">بانتظار إجابته خلال ثوانٍ — لو أخطأ سيُفتح الجرس لك فوراً!</p>
        </div>
        ${Re()}
      `}if(o)return`
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${y("check",14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${e.players.map((f,l)=>{const S=e.answers[f.id]!==void 0;return`
              <div class="roster-card ${S?"is-answered":""}" data-wait-id="${g(f.id)}">
                <span class="player-dot" style="background:${ee(f.color)}">${l+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${g(f.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${S?"var(--status-success)":"var(--text-muted)"}">${S?"جاوب!":"يفكر..."}</div>
                </div>
              </div>
            `}).join("")}
        </div>
        ${e.role==="host"&&e.players.length>1?`
          <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="force-reveal">
            ${y("eye",15)}
            <span>كشف الإجابات الآن</span>
          </button>
        `:""}
      </div>
    `;const i=(n==null?void 0:n.lifelines)||{fifty:!1,time:!1,double:!1},d=i.fifty&&s.type==="trivia"&&Array.isArray(s.options)&&s.options.length>=4&&e.fiftyEliminated.length===0,p=i.time,u=!!((C=e.personalDoubles)!=null&&C[a]),h=i.double&&!u,v=e.isVip?"":`
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${d?"":"disabled"}>
        ${y("scissors",14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${p?"":"disabled"}>
        ${y("clock",14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${u?"is-armed":""}" data-action="use-lifeline" data-kind="double" ${h?"":"disabled"}>
        ${y("zap",14)}
        <span>${u?"×2 مُفعّل":"×2 نقاط"}</span>
      </button>
    </div>
  `;if(s.type==="open")return`
      ${v}
      <form class="panel stack-sm" data-form="open-answer" novalidate>
        <label class="field-label" for="open-answer-input">اكتب ردك السريع (حتى 90 حرف)</label>
        <input
          id="open-answer-input"
          class="input"
          type="text"
          maxlength="90"
          autocomplete="off"
          enterkeyhint="send"
          placeholder="${g(s.placeholder||"اكتب إجابتك هنا...")}"
        />
        <button type="submit" class="btn btn-primary">
          ${y("send",18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;const m=t.getOptionsForQuestion(s),w=m.length>4||m.some(f=>String(f.label||"").length>36),_=s.cat==="english"||e.isEnglish;return`
    ${v}
    <div class="options-grid ${w?"is-single-col":""}" ${_?'dir="ltr"':""}>
      ${m.map(f=>{const l=e.fiftyEliminated.includes(f.id);return`
          <button
            type="button"
            class="option-btn ${l?"is-eliminated":""}"
            data-action="pick-answer"
            data-value="${g(f.id)}"
            ${l?"disabled":""}
          >
            <span>${g(f.label)}</span>
          </button>
        `}).join("")}
    </div>
    ${e.playMode==="online"?Re():""}
  `}function ar(e,t,s){if(e.type!=="who"&&e.type!=="poll"||!(t!=null&&t.tally))return"";const a=Object.entries(t.tally).sort((o,i)=>i[1]-o[1]),n=a.reduce((o,[,i])=>o+i,0);return n===0?"":`
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${n})</span>
      ${a.map(([o,i],d)=>{const p=Math.round(i/n*100),u=s.resolveLabel(e,o);return`
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${g(u)}</strong>
              <span class="tabular" style="color:${d===0?"var(--accent-gold-bright)":"var(--text-secondary)"}">${p}% (${i})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${d===0?"is-top":""}" style="width:${p}%"></div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function nr(e,t){const s=e.map((n,o)=>{var i,d,p,u;return{id:n.id,i:o,score:n.score-(((d=(i=t.perPlayer)==null?void 0:i[n.id])==null?void 0:d.earned)||0)+(((u=(p=t.perPlayer)==null?void 0:p[n.id])==null?void 0:u.penalty)||0)}}).sort((n,o)=>o.score-n.score||n.i-o.i),a={};return e.forEach((n,o)=>{const i=s.findIndex(d=>d.id===n.id);s.some(d=>d.score>0)&&(a[n.id]=i-o)}),a}function or(e,t,s){const a=e.lastRoundResult;if(!a)return"";const n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),o=e.currentIndex>=e.deck.length-1,i=e.playMode==="local"?"local-group":e.myId,d=e.openVotes[i],p=t.getRankedPlayers(),u=p.slice(0,5),h=nr(p,a);return`
    <div class="stack-md rm-reveal ${s.type==="trivia"?"has-suspense":""}">
      ${Zi(e,t,s,a)}

      <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center;border-color:var(--status-success-border)">
        <span class="bc-tech-label" style="color:#6ee7b7">ROUND // REVEAL</span>
        <div style="display:flex;align-items:center;gap:7px;font-weight:800;font-size:0.96rem;color:#ecfdf5">
          ${y(s.type==="trivia"?"target":"sparkles",17)}
          <span>${g(a.headline)}</span>
        </div>
      </div>

      ${ar(s,a,t)}

      <div class="answer-pill-grid">
        ${e.players.map(v=>{var _;const m=((_=a.perPlayer)==null?void 0:_[v.id])||{label:"لم يجب",won:!1,earned:0,penalty:0},w=!e.isSpectator&&s.type==="open"&&!d&&v.id!==i&&m.label!=="لم يجب";return`
            <div class="reveal-player-card ${m.won?"is-win":s.type==="trivia"?"is-lose":""}">
              <div class="row-between">
                <div style="display:flex;align-items:center;gap:6px;min-width:0">
                  ${s.type==="trivia"?`<span class="bc-verdict ${m.won?"is-right":"is-wrong"}" aria-label="${m.won?"إجابة صحيحة":"إجابة خاطئة"}">${y(m.won?"check":"close",13,3)}</span>`:""}
                  <strong style="font-size:0.84rem;color:${ee(v.color)}">${g(v.name)}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px">
                  ${m.lostHeart?'<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>':""}
                  ${m.penalty>0?`<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${m.penalty}</span>`:""}
                  ${m.earned>0?`<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${m.earned}${m.doubled?" (×2)":""}</span>`:""}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${g(m.label)}</div>
              ${w?`
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${g(v.id)}">
                  ${y("crown",14)}
                  <span>أقوى إجابة (+60)</span>
                </button>
              `:""}
            </div>
          `}).join("")}
      </div>

      <div class="panel stack-xs" style="padding:14px">
        <div class="row-between" style="margin-bottom:4px">
          <span class="field-label">الترتيب المباشر</span>
          <span class="pill tabular" style="font-size:0.72rem">أفضل ${u.length}</span>
        </div>
        ${u.map((v,m)=>{var w,_,C,f;return`
          <div class="leaderboard-row ${m===0?"is-first":""}" style="--move:${h[v.id]||0}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${ee(v.color)}">${m+1}</span>
              <strong style="font-size:0.9rem">${g(v.name)}</strong>
              ${v.streak>=2?`<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${v.streak}×</span>`:""}
              ${h[v.id]?`<span class="bc-rank-move ${h[v.id]>0?"is-up":"is-down"}" aria-label="${h[v.id]>0?"صعد":"نزل"}">${h[v.id]>0?"▲":"▼"}${Math.abs(h[v.id])}</span>`:""}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)" data-count-from="${v.score-(((_=(w=a.perPlayer)==null?void 0:w[v.id])==null?void 0:_.earned)||0)+(((f=(C=a.perPlayer)==null?void 0:C[v.id])==null?void 0:f.penalty)||0)}" data-count-to="${v.score}">${v.score}</strong>
          </div>
        `}).join("")}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${Ge.map(v=>`
          <button
            type="button"
            class="reaction-btn"
            data-action="send-reaction"
            data-reaction="${v.id}"
            aria-label="${v.label}"
            title="${v.label}"
            style="color:${v.color}"
          >${y(v.icon,19,2.2)}</button>
        `).join("")}
      </div>

      ${F({screenLevel:!0,ctaHtml:`
          ${!e.isSpectator&&!e.isKids&&!e.isEnglish&&!e.isDaily&&!(e.isVip&&e.vipMode==="compat")?`
            <button type="button" class="btn btn-ghost btn-sm" data-action="open-custom-modal" title="سؤال من عندي">
              ${y("plus",15)}
              <span>سؤال</span>
            </button>
          `:""}
          ${s.type==="trivia"&&!e.isVip&&!e.isDaily&&!String(s.id).startsWith("pack-")&&!String(s.id).startsWith("custom-")?`
            <button type="button" class="btn btn-ghost btn-sm" data-action="report-question" ${e.reportedQuestions.includes(s.id)?"disabled":""}>
              <span>${e.reportedQuestions.includes(s.id)?"تم البلاغ":"بلّغ عن خطأ"}</span>
            </button>
          `:""}
          ${e.isVip?`
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-vip-wheel">
              ${y("wheel",15)}
              <span>الأحكام</span>
            </button>
          `:""}
          ${n?`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="next-round">
              <span>${o?"عرض النتائج ←":"التالي ←"}</span>
            </button>
          `:`
            <div class="pill is-gold" style="flex:1;justify-content:center;min-height:46px;border-radius:12px">
              <span>بانتظار قائد الغرفة ينتقل للتالي...</span>
            </div>
          `}
        `})}
    </div>
  `}function ir(){return`
    <div class="modal-backdrop" data-action="close-custom-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="custom-q-title">
        <div class="row-between">
          <h3 id="custom-q-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem">
            أضف سؤالاً من عندك للجولة القادمة
          </h3>
          <button type="button" class="icon-btn" data-action="close-custom-modal" aria-label="إغلاق">
            ${y("close",18)}
          </button>
        </div>
        <form class="stack-sm" data-form="custom-question">
          <label class="field-label" for="custom-q-input">اكتب سؤالاً للشلة</label>
          <textarea
            id="custom-q-input"
            class="textarea"
            rows="3"
            maxlength="140"
            placeholder="مثلاً: شو أطرف موقف صار للشلة بآخر طلعة؟"
            required
          ></textarea>
          <button type="submit" class="btn btn-primary">
            ${y("sparkles",18)}
            <span>أضفه للسؤال الجاي</span>
          </button>
        </form>
      </div>
    </div>
  `}const rr=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;function ue(e){return`
    <section class="screen bc-tv" aria-label="شاشة العرض">
      ${e}
      <button type="button" class="btn btn-ghost btn-sm bc-tv-exit" data-action="brand-home">
        ${y("arrowLeft",14)} <span>إغلاق شاشة العرض</span>
      </button>
    </section>
  `}function Yt(e,t=()=>""){return`
    <div class="bc-tv-players">
      ${e.map(s=>`
        <div class="bc-tv-player">
          <span class="player-dot" style="background:${ee(s.color)}">${g(Array.from(s.name||"?")[0])}</span>
          <strong>${g(s.name)}</strong>
          ${t(s)}
        </div>
      `).join("")}
    </div>
  `}function ha(e,t=null){const s=[...e].sort((o,i)=>i.score-o.score),a=o=>{var i,d,p,u;return o.score-(((d=(i=t==null?void 0:t.perPlayer)==null?void 0:i[o.id])==null?void 0:d.earned)||0)+(((u=(p=t==null?void 0:t.perPlayer)==null?void 0:p[o.id])==null?void 0:u.penalty)||0)},n=[...s].sort((o,i)=>a(i)-a(o)).map(o=>o.id);return`
    <div class="bc-tv-board">
      ${s.slice(0,8).map((o,i)=>`
        <div class="leaderboard-row ${i===0?"is-first":""}" style="--move:${n.indexOf(o.id)-i}">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="player-dot" style="background:${ee(o.color)}">${i+1}</span>
            <strong>${g(o.name)}</strong>
          </div>
          <strong class="tabular" style="color:var(--accent-gold-bright)" data-count-from="${a(o)}" data-count-to="${o.score}">${o.score}</strong>
        </div>
      `).join("")}
    </div>
  `}function Xt(e){return ue(`
    <h1 class="bc-tv-title">انضموا من جوالاتكم</h1>
    <div class="bc-tv-join">
      ${ia(ra(e.roomCode,!1,""),"رمز الانضمام")}
      <div>
        <span class="field-label">أو أدخلوا الكود</span>
        <div class="bc-tv-code tabular" dir="ltr">${g(e.roomCode)}</div>
      </div>
    </div>
    ${Yt(e.players)}
    <p class="hero-sub">بانتظار قائد الغرفة يبدأ <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></p>
  `)}function lr(e,t){var u;const s=t.currentQuestion;if(!s)return ue('<h1 class="bc-tv-title">بانتظار السؤال</h1>');const a=e.phase==="reveal",n=e.lastRoundResult,o=!a&&s.type!=="open"?t.getOptionsForQuestion(s):[],i=Object.keys(e.answers).length,d=e.players.filter(h=>!h.eliminated),p=e.players.find(h=>h.id===e.buzzerHolder);return ue(`
    <div class="row-between">
      <span class="pill is-crimson tabular">سؤال ${e.currentIndex+1} / ${e.deck.length}</span>
      <span class="pill">${g(((u=Dt[s.cat])==null?void 0:u.title)||"تحدي شلتنا")}</span>
      <div id="hud-timer" class="pill timer-pill tabular ${!a&&e.timeLeft<=4?"is-urgent":""}">
        ${y("clock",18)} <span id="hud-timer-value">${a?"كشف":`${e.timeLeft}ث`}</span>
      </div>
    </div>
    ${a?"":`
      <div class="bc-timebar ${e.timeLeft<=4?"is-urgent":""}" id="hud-timebar" aria-hidden="true">
        <span style="width:${He(e)}%"></span>
      </div>
    `}
    <h1 class="bc-tv-title" ${e.isEnglish?'dir="ltr"':""}>${g(s.text)}</h1>
    ${a&&n?`
      <div class="bc-tv-answer">${g(n.headline)}</div>
      ${ha(e.players,n)}
    `:`
      ${o.length?`
        <div class="bc-tv-options" ${e.isEnglish?'dir="ltr"':""}>
          ${o.map(h=>`<div class="bc-tv-option">${g(h.label)}</div>`).join("")}
        </div>
      `:""}
      ${p?`<div class="bc-tv-answer">${g(p.name)} خطف الجرس!</div>`:""}
      <p class="hero-sub tabular">أجاب <span id="hud-answered-count">${i}/${d.length}</span></p>
      <div id="waiting-roster">
        ${Yt(e.players,h=>`<span data-wait-id="${g(h.id)}" class="${e.answers[h.id]!==void 0?"is-answered":""}">${e.answers[h.id]!==void 0?'<span class="pill is-live">جاوب</span>':""}</span>`)}
      </div>
    `}
  `)}function cr(e){const t=e.spyState;if(!t)return Xt(e);if(t.phase==="result")return ue(`
      <h1 class="bc-tv-title">${g(t.resultHeadline||"انتهت الجولة")}</h1>
      <div class="bc-tv-answer">الكلمة السرية: ${g(t.secretWord||"")}</div>
    `);const s=t.phase==="vote"?"صوّتوا: مين الجاسوس؟":t.phase==="spy_guess"?"الفرصة الأخيرة للجاسوس":"ناقشوا واكشفوا الجاسوس";return ue(`
    <span class="pill is-crimson" style="align-self:center">${g(t.categoryLabel||"الجاسوس")}</span>
    <h1 class="bc-tv-title">${s}</h1>
    ${t.phase==="discuss"?`
      <div id="spy-timer-pill" class="pill timer-pill tabular bc-tv-clock"><span id="spy-timer-val">${rr(t.timeLeft||0)}</span></div>
      <p class="hero-sub">${g(t.starterQuestion||"")}</p>
    `:""}
    ${Yt(e.players,a=>{var n;return(n=t.votes)!=null&&n[a.id]?'<span class="pill is-live">صوّت</span>':""})}
  `)}function dr(e){const t=e.tabooState;if(!t)return Xt(e);const s=t.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي";return ue(`
    <div class="team-scoreboard">
      <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${t.redScore}</strong></div>
      <span style="font-weight:900;color:var(--text-muted)">VS</span>
      <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${t.goldScore}</strong></div>
    </div>
    <h1 class="bc-tv-title">${t.phase==="turn_end"?"انتهى الوقت!":`${g(t.describerName||"")} يشرح لـ${s}`}</h1>
    <div id="taboo-timer-pill" class="pill timer-pill tabular bc-tv-clock"><span id="taboo-timer-value">${t.timeLeft}ث</span></div>
    <p class="hero-sub">الدور ${t.roundNum} من ${t.totalRounds}</p>
  `)}function pr(e){const t=Math.max(0,...e.players.map(a=>a.score)),s=e.players.filter(a=>t>0&&a.score===t).map(a=>a.name).join(" و ");return ue(`
    <h1 class="bc-tv-title">${s?`${y("crown",40)} ${g(s)}`:"انتهت الجولة"}</h1>
    ${ha(e.players)}
  `)}function ur(e,t){return e.screen==="summary"?pr(e):e.screen==="lobby"?Xt(e):e.isSpy?cr(e):e.isTaboo?dr(e):lr(e,t)}function hr(e){return e>=85?{label:"توأم روح حقيقي 💘",desc:"تطابق استثنائي في الذوق والمشاعر والتفاصيل!"}:e>=65?{label:"كيمياء نارية 🔥",desc:"انسجام قوي جداً وتفاهم واضح بينكما!"}:e>=45?{label:"انسجام جميل ✨",desc:"نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!"}:{label:"عالم من المفاجآت 🌙",desc:"اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!"}}function mr(e,t){var z;const s=t.getRankedPlayers(),a=s[0],n=s.filter($=>a&&a.score>0&&$.score===a.score&&!!$.eliminated==!!a.eliminated),o=n.length>1,i=o?n.map($=>$.name).join(" و "):(a==null?void 0:a.name)||"بطل الشلة",d=$=>n.includes($)?1:s.indexOf($)+1,p=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),u=e.gameMode==="teams"&&!e.isVip,h=e.gameMode==="survival"&&!e.isVip,v=e.gameMode==="buzzer"&&!e.isVip,m=e.isVip&&e.vipMode==="compat",w=u?t.getTeamScores():null,_=u?w.red>w.gold?"الفريق القرمزي":w.gold>w.red?"الفريق الذهبي":"تعادل الفريقين!":"",C=Math.max(1,e.history.length),f=Math.max(1,e.history.filter($=>($==null?void 0:$.type)==="trivia").length),l=e.history.some($=>($==null?void 0:$.type)==="trivia"),S=m?e.history.filter($=>$.compatMatched).length:0,c=m?Math.round(S/C*100):0,D=m?hr(c):null,O=m?"نتيجة مقياس التوافق (VIP)":e.isDaily?"تحدي اليوم العالمي":e.isMostLikely?"نتائج «مين فينا؟»":v?"بطل الجرس السريع":u?"بطل تحدي الفرق":h?"الناجي الأخير في طور البقاء":e.isKids?"بطل مغامرة الأطفال":e.isEnglish?"English Trivia Champion":"زعيم الشلة لهذه الجلسة",V=[...s].filter($=>$.speedSamples>0).sort(($,L)=>$.totalSpeedMs/$.speedSamples-L.totalSpeedMs/L.speedSamples)[0],N=[...s].filter($=>$.correctCount>0).sort(($,L)=>L.correctCount-$.correctCount)[0],K=[...s].sort(($,L)=>L.bestStreak-$.bestStreak)[0],T=[...s].sort(($,L)=>(L.clutchCount||0)-($.clutchCount||0))[0],A=[...s].sort(($,L)=>(L.spotlightCount||0)-($.spotlightCount||0))[0],k=[s[1]||null,s[0]||null,s[2]||null],E=e.lastMatchRewards;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="نتائج شلتنا">
      <div class="panel bc-console-panel stack-md">
        <div class="bc-ticket-card hero-header">
          <span class="bc-tech-label">SCOREBOARD // FINAL RESULTS</span>
          <span class="pill ${e.isDaily?"is-live":e.isKids?"is-kids":e.isEnglish?"is-eng":"is-gold"}">
            ${y(m?"heart":e.isDaily?"calendar":v?"bell":u?"shield":h?"heart":e.isKids?"smile":e.isEnglish?"globe":"crown",15)}
            <span>${o&&!u&&!m?"تعادل على الصدارة":O}</span>
          </span>
          <h1 class="hero-title">
            <span>${g(m?`${c}% توافق!`:u?_:i)}</span>
          </h1>
          <p class="hero-sub tabular">
            ${m?`${D.label} — تطابقت إجابتكما في ${S} من أصل ${C} أسئلة!`:u?`القرمزي ${w.red} نقطة — الذهبي ${w.gold} نقطة`:`${o?"لكل منهم":"جمع"} ${(a==null?void 0:a.score)||0} نقطة في ${e.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${m?`
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${c}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${c}%</strong>
                <span>${S}/${C} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${D.desc}</p>
          </div>
        `:""}

        ${e.isDaily&&e.dailyResult?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(e.dailyResult.pattern||[]).map($=>$?"🟩":"🟥").join("")}</div>
            <strong class="tabular">نتيجتك المسجّلة اليوم: ${e.dailyResult.correctCount}/${e.dailyResult.total} 🔥 سلسلتك: ${e.dailyResult.streak||1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${y("copy",15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        `:""}

        ${E?`
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${y("sparkles",14)} <span>+${E.earnedXp} XP لملفك</span></span>
            ${(z=E.newlyUnlocked)!=null&&z.length?`
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${E.newlyUnlocked.map($=>$.title).join("، ")} 🏆
              </span>
            `:`
              <button type="button" class="btn btn-ghost btn-sm" data-action="open-stats-modal">
                <span>عرض ملفك ورتبتك</span>
              </button>
            `}
          </div>
        `:""}

        ${u&&w?`
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>الفريق القرمزي</span><strong class="tabular">${w.red}</strong></div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">VS</span>
            <div class="team-score-pill is-gold-team"><span>الفريق الذهبي</span><strong class="tabular">${w.gold}</strong></div>
          </div>
        `:""}

        ${!m&&s.length>=2?`
          <div class="podium-grid">
            ${k.map(($,L)=>{if(!$)return"<div></div>";const B=d($);return`
                <div class="podium-col rank-${B}">
                  <span style="color:${B===1?"var(--accent-gold-bright)":"var(--text-muted)"}">
                    ${y(B===1?"crown":"award",B===1?26:20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${g($.name)}</strong>
                  <span class="pill ${B===1?"is-gold":""} tabular">${$.score} نقطة</span>
                </div>
              `}).join("")}
          </div>
        `:""}

        ${m?"":`
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${y("zap",18)}</span>
              <span class="field-label" style="font-size:0.74rem">⚡ البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${g((V==null?void 0:V.name)||"—")}</strong>
              ${V?`<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(V.totalSpeedMs/V.speedSamples/1e3).toFixed(1)}ث</span>`:""}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${y("target",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🎯 القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${g((N==null?void 0:N.name)||(a==null?void 0:a.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${N?`${Math.min(100,Math.round(N.correctCount/f*100))}% دقة`:`${(a==null?void 0:a.score)||0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${y("flame",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🔥 ملك السلسلة</span>
              <strong style="font-size:0.86rem">${g((K==null?void 0:K.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(K==null?void 0:K.bestStreak)||0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${y("sparkles",18)}</span>
              <span class="field-label" style="font-size:0.74rem">${T!=null&&T.clutchCount?"🍀 المحظوظ (آخر ثانية)":"😈 نجم الأضواء"}</span>
              <strong style="font-size:0.86rem">${g((T!=null&&T.clutchCount?T.name:A!=null&&A.spotlightCount?A.name:a==null?void 0:a.name)||"—")}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${T!=null&&T.clutchCount?`${T.clutchCount} حاسمة`:"الأكثر حضوراً"}</span>
            </div>
          </div>
        `}

        <div class="stack-xs">
          ${s.map(($,L)=>`
            <div class="leaderboard-row ${L===0||n.includes($)?"is-first":""}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${ee($.color)}">${L+1}</span>
                <strong>${g($.name)}</strong>
                ${u?`<span class="team-badge ${$.team==="gold"?"is-gold-team":"is-red-team"}">${$.team==="gold"?"ذهبي":"قرمزي"}</span>`:""}
                ${h?`<span class="pill ${$.eliminated?"is-crimson":"is-live"}" style="padding:1px 6px;font-size:0.7rem">${$.eliminated?"مُقصى":`❤ ${$.hearts}`}</span>`:""}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${l?`<span class="pill tabular" style="font-size:0.74rem">صح: ${$.correctCount}</span>`:""}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${$.score}</strong>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="reaction-bar" aria-label="احتفال الشلة">
          ${Ge.map($=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${$.id}"
              aria-label="${$.label}"
              title="${$.label}"
              style="color:${$.color}"
            >${y($.icon,19,2.2)}</button>
          `).join("")}
        </div>

        <div class="row-between" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-winner-card">
            ${y("download",16)}
            <span>بطاقة الفوز (صورة)</span>
          </button>
          ${e.playMode==="online"&&e.role==="host"?`
            <button type="button" class="btn btn-secondary btn-sm" style="flex:1" data-action="back-lobby">
              <span>تغيير الإعدادات</span>
            </button>
          `:""}
        </div>

        ${F({ctaHtml:`
            ${p&&!e.isDaily?`
              <button type="button" class="btn btn-primary bc-sticky-cta" data-action="rematch">
                ${y("replay",18)}
                <span>تحدي الثأر ←</span>
              </button>
            `:""}
            <button type="button" class="btn ${p&&!e.isDaily?"btn-ghost btn-sm":"btn-primary bc-sticky-cta"}" data-action="back-home">
              <span>الرئيسية</span>
            </button>
          `,helperText:!p&&!e.isDaily?"بانتظار قائد الغرفة يبدأ جولة الثأر...":""})}
      </div>
    </section>
  `}function yr(){const e=Ps();return e.length?`
    <div class="stack-xs">
      ${e.slice(0,15).map((t,s)=>`
        <div class="row-between" style="padding:8px 12px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
          <strong>${s+1}. ${g(t.name)}</strong>
          <span class="tabular" style="font-size:0.8rem;color:var(--text-muted)">فاز ${t.wins} من ${t.played} • ${t.points} نقطة</span>
        </div>
      `).join("")}
      <button type="button" class="btn btn-ghost btn-sm" data-action="clear-group-history">تصفير سجل الشلة</button>
    </div>
  `:'<p class="hero-sub" style="text-align:center;margin:0">العبوا جولة بلاعبين أو أكثر ليظهر ترتيب الشلة هنا.</p>'}function fr(e){const t=ie(),s=t.find(a=>a.id===e.editingPackId);return s?`
      <div class="stack-sm">
        <div class="row-between">
          <strong>${g(s.name)} (${s.questions.length}/${Ds})</strong>
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit-pack" data-id="">رجوع</button>
        </div>
        ${s.questions.map((a,n)=>`
          <div class="row-between" style="gap:8px">
            <span style="font-size:0.82rem;flex:1">${g(a.text)} — <b>${g(a.answer)}</b></span>
            <button type="button" class="btn btn-ghost btn-sm" data-action="edit-pack-question" data-index="${n}">تعديل</button>
            <button type="button" class="icon-btn" data-action="remove-pack-question" data-index="${n}" aria-label="حذف السؤال">${y("close",14)}</button>
          </div>
        `).join("")}
        <form class="stack-xs" data-form="pack-question">
          <span class="field-label">${e.editingQuestion>=0?`تعديل السؤال ${e.editingQuestion+1}`:"سؤال جديد"}</span>
          <input id="pack-q-text" class="input" maxlength="200" placeholder="السؤال" required />
          <input id="pack-q-answer" class="input" maxlength="80" placeholder="الإجابة الصحيحة" required />
          <div class="bc-pack-wrongs">
          <input id="pack-q-w1" class="input" maxlength="80" placeholder="إجابة خاطئة" required />
          <input id="pack-q-w2" class="input" maxlength="80" placeholder="خاطئة 2 (اختياري)" />
          <input id="pack-q-w3" class="input" maxlength="80" placeholder="خاطئة 3 (اختياري)" />
          </div>
          <button type="submit" class="btn btn-primary btn-sm">${e.editingQuestion>=0?"احفظ التعديل":"أضف السؤال"}</button>
        </form>
      </div>
    `:`
    <div class="stack-sm">
      <p class="hero-sub" style="margin:0">اكتبوا أسئلة عن أصحابكم. تظهر الحزمة تحت التصنيفات عندما يكون فيها ${Gt} أسئلة على الأقل.</p>
      ${t.map(a=>`
        <div class="row-between" style="gap:6px">
          <strong style="flex:1;font-size:0.9rem">${g(a.name)} <span class="tabular" style="color:var(--text-muted)">(${a.questions.length})</span></strong>
          <button type="button" class="btn btn-secondary btn-sm" data-action="edit-pack" data-id="${g(a.id)}">تعديل</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="share-pack" data-id="${g(a.id)}">مشاركة</button>
          <button type="button" class="icon-btn" data-action="delete-pack" data-id="${g(a.id)}" aria-label="حذف الحزمة">${y("close",14)}</button>
        </div>
      `).join("")}
      <form style="display:flex;gap:8px" data-form="new-pack">
        <input id="pack-name" class="input" style="flex:1" maxlength="30" placeholder="اسم حزمة جديدة" required />
        <button type="submit" class="btn btn-gold btn-sm">إنشاء</button>
      </form>
    </div>
  `}function br(e){var v;const t=["stats","group","packs"].includes(e.settingsTab)?e.settingsTab:"theme",s=e.activeTheme||"obsidian",a=Hs(),n=Me(),o=vn(a.xp),i=a.totalQuestions>0?Math.round(a.totalCorrect/a.totalQuestions*100):0,d=$n(a.catCorrect),p=d?((v=Dt[d])==null?void 0:v.title)||d:"لم تتحدد بعد",u=new Set(a.unlocked||[]),h=he.getSeenCount();return`
    <div class="modal-backdrop" data-action="close-settings-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="bc-icon-btn" style="pointer-events:none">${y("settings",18)}</span>
            <div>
              <h3 id="settings-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem">الإعدادات والملف</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">${g(e.myName||"لاعب شلتنا")}</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-settings-modal" aria-label="إغلاق">${y("close",18)}</button>
        </div>

        <div class="segmented bc-settings-tabs" role="tablist">
          <button type="button" class="segmented-btn ${t==="theme"?"is-active":""}" data-action="set-settings-tab" data-tab="theme">
            ${y("palette",15)} <span>المظهر</span>
          </button>
          <button type="button" class="segmented-btn ${t==="stats"?"is-active":""}" data-action="set-settings-tab" data-tab="stats">
            ${y("chart",15)} <span>إحصائياتي</span>
          </button>
          <button type="button" class="segmented-btn ${t==="group"?"is-active":""}" data-action="set-settings-tab" data-tab="group"><span>الشلة</span></button>
          <button type="button" class="segmented-btn ${t==="packs"?"is-active":""}" data-action="set-settings-tab" data-tab="packs"><span>حزمي</span></button>
        </div>

        ${t==="group"?yr():t==="packs"?fr(e):t==="theme"?`
          <div class="stack-sm">
            <div class="row-between" style="gap:8px">
              <span class="field-label">حجم الخط</span>
              <div style="display:flex;gap:6px">
                ${rt.map(m=>`
                  <button type="button" class="btn btn-sm ${At()===m.id?"btn-gold":"btn-ghost"}" data-action="set-font-size" data-size="${m.id}" aria-pressed="${At()===m.id}">${m.label}</button>
                `).join("")}
              </div>
            </div>
            ${it.map(m=>{const w=s===m.id;return`
                <button type="button" class="theme-card ${w?"is-selected":""}" data-action="select-theme" data-theme="${m.id}">
                  <span class="theme-swatch" style="background:${m.bg};border-color:${m.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${m.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${g(m.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${g(m.desc)}</span>
                  </div>
                  ${w?`<span class="pill is-live">${y("check",13)} <span>مُفعّل</span></span>`:""}
                </button>
              `}).join("")}
          </div>

          <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border-subtle)">
            <button type="button" class="btn btn-ghost btn-sm" data-action="offline-download">
              <span>تحميل للعب بدون إنترنت</span>
            </button>
            ${h>0?`
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${y("refresh",14)} <span>تصفير سجل الأسئلة (${h})</span>
              </button>
            `:'<span style="font-size:0.76rem;color:var(--text-muted)">سجل منع التكرار جاهز</span>'}
            ${e.canInstallPwa?`
              <button type="button" class="btn btn-gold btn-sm" data-action="install-pwa">
                ${y("download",14)} <span>تثبيت التطبيق</span>
              </button>
            `:""}
          </div>
        `:`
          <div class="rank-banner">
            <div class="row-between">
              <span class="pill is-gold" style="border-color:${o.current.color};color:${o.current.color}">
                ${y("crown",14)} <span>${o.current.title}</span>
              </span>
              <strong class="tabular" style="font-size:0.86rem;color:var(--accent-gold-bright)">${a.xp} XP</strong>
            </div>
            <div class="progress-track" style="height:8px;margin-top:8px">
              <div class="progress-fill" style="width:${o.progress}%"></div>
            </div>
            <span style="font-size:0.73rem;color:var(--text-muted);margin-top:4px;display:block">
              ${o.next?`متبقي ${Math.max(0,o.next.minXp-a.xp)} XP للترقية إلى «${o.next.title}»`:"وصلت لأعلى رتبة في شلتنا!"}
            </span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
            <div class="reveal-player-card" style="align-items:center;text-align:center;padding:10px 6px">
              <span class="field-label" style="font-size:0.7rem">الانتصارات</span>
              <strong class="tabular" style="font-size:1.18rem;color:var(--accent-gold-bright)">${a.wins}</strong>
              <span style="font-size:0.68rem;color:var(--text-muted)">من ${a.matches}</span>
            </div>
            <div class="reveal-player-card" style="align-items:center;text-align:center;padding:10px 6px">
              <span class="field-label" style="font-size:0.7rem">دقة الإجابة</span>
              <strong class="tabular" style="font-size:1.18rem;color:var(--status-success)">${i}%</strong>
              <span style="font-size:0.68rem;color:var(--text-muted)">${a.totalCorrect} صح</span>
            </div>
            <div class="reveal-player-card" style="align-items:center;text-align:center;padding:10px 6px">
              <span class="field-label" style="font-size:0.7rem">أفضل سلسلة</span>
              <strong class="tabular" style="font-size:1.18rem;color:var(--accent-crimson-hover)">${a.bestStreak}×</strong>
              <span style="font-size:0.68rem;color:var(--text-muted)">يومي: ${n.currentStreak}</span>
            </div>
          </div>

          <div class="row-between" style="padding:8px 12px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
            <span class="field-label">أقوى مجال لديك</span>
            <strong style="font-size:0.88rem;color:var(--accent-gold-bright)">${g(p)}</strong>
          </div>

          <div class="field">
            <span class="field-label">الأوسمة والإنجازات (${u.size} / ${It.length})</span>
            <div class="grid-2">
              ${It.map(m=>{const w=u.has(m.id);return`
                  <div class="badge-tile ${w?"is-unlocked":"is-locked"}">
                    <span style="color:${w?"var(--accent-gold-bright)":"var(--text-muted)"}">${y(m.icon,18)}</span>
                    <div style="min-width:0">
                      <strong style="display:block;font-size:0.82rem">${g(m.title)}</strong>
                      <span style="font-size:0.7rem;color:var(--text-muted);display:block">${g(m.desc)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>
        `}
      </div>
    </div>
  `}function kt(e,t,s,a,n,o){e.beginPath(),e.moveTo(t+o,s),e.lineTo(t+a-o,s),e.quadraticCurveTo(t+a,s,t+a,s+o),e.lineTo(t+a,s+n-o),e.quadraticCurveTo(t+a,s+n,t+a-o,s+n),e.lineTo(t+o,s+n),e.quadraticCurveTo(t,s+n,t,s+n-o),e.lineTo(t,s+o),e.quadraticCurveTo(t,s,t+o,s),e.closePath()}async function gr(e,t,s=null){var D;if(typeof document<"u"&&((D=document.fonts)!=null&&D.ready))try{await Promise.race([document.fonts.ready,new Promise(O=>setTimeout(O,1200))])}catch{}const a=document.createElement("canvas");a.width=1080,a.height=1350;const n=a.getContext("2d");if(!n)return!1;const o=n.createLinearGradient(0,0,1080,1350);o.addColorStop(0,"#09090F"),o.addColorStop(.5,"#13101B"),o.addColorStop(1,"#08080C"),n.fillStyle=o,n.fillRect(0,0,1080,1350);const i=n.createRadialGradient(220,220,10,220,220,420);i.addColorStop(0,"rgba(225, 29, 72, 0.28)"),i.addColorStop(1,"rgba(225, 29, 72, 0)"),n.fillStyle=i,n.fillRect(0,0,1080,1350);const d=n.createRadialGradient(860,1080,10,860,1080,460);d.addColorStop(0,"rgba(245, 158, 11, 0.24)"),d.addColorStop(1,"rgba(245, 158, 11, 0)"),n.fillStyle=d,n.fillRect(0,0,1080,1350),kt(n,56,56,968,1238,42),n.fillStyle="rgba(18, 19, 28, 0.88)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(251, 191, 36, 0.45)",n.stroke(),n.textAlign="center",n.direction="rtl",kt(n,370,112,340,62,31),n.fillStyle="rgba(225, 29, 72, 0.22)",n.fill(),n.strokeStyle="rgba(244, 63, 94, 0.55)",n.lineWidth=2,n.stroke(),n.fillStyle="#FDA4AF",n.font="800 30px Cairo, sans-serif",n.fillText("تحدي شلتنا أونلاين",540,153);const p=t[0];let u="زعيم الشلة لهذه الجلسة",h=(p==null?void 0:p.name)||"بطل الشلة",v=`${(p==null?void 0:p.score)||0} نقطة  •  ${e.history.length} جولات`;if(e.isVip&&e.vipMode==="compat"){const O=Math.max(1,e.history.length),V=e.history.filter(K=>K.compatMatched).length,N=Math.round(V/O*100);u="مقياس توافق الشريكين (VIP)",h=`${N}% توافق!`,v=`تطابق في ${V} من ${O} جولات`}else e.isDaily&&e.dailyResult?(u="تحدي اليوم العالمي — شلتنا",h=`${e.dailyResult.correctCount} / ${e.dailyResult.total} صح`,v=`${(p==null?void 0:p.score)||0} نقطة  •  سلسلة ${e.dailyResult.streak||1} يوم`):e.gameMode==="teams"&&s?(u="بطل تحدي الفرق",s.red>s.gold?h="الفريق القرمزي":s.gold>s.red?h="الفريق الذهبي":h="تعادل تاريخي بين الفريقين!",v=`القرمزي ${s.red}  VS  الذهبي ${s.gold}`):e.gameMode==="buzzer"?u="بطل الجرس السريع":e.gameMode==="survival"?u="الناجي الأخير في طور البقاء":e.isMostLikely?u="بطل «مين فينا؟»":e.isKids?u="بطل مغامرة الأطفال":e.isEnglish&&(u="English Trivia Champion");n.fillStyle="#FBBF24",n.font="700 36px Cairo, sans-serif",n.fillText(u,540,260),n.fillStyle="#FFFFFF",n.font="900 78px Cairo, sans-serif",n.fillText(h.slice(0,22),540,368),n.fillStyle="#CBD5E1",n.font="700 34px Cairo, sans-serif",n.fillText(v,540,440);const m=t.slice(0,5);let w=520;m.forEach((O,V)=>{kt(n,110,w,860,108,22),n.fillStyle=V===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.04)",n.fill(),n.strokeStyle=V===0?"rgba(251, 191, 36, 0.5)":"rgba(255, 255, 255, 0.1)",n.lineWidth=2,n.stroke(),n.fillStyle=V===0?"#FBBF24":"#94A3B8",n.font="900 36px Cairo, sans-serif",n.textAlign="right",n.fillText(`#${V+1}  ${O.name}`,925,w+66),n.fillStyle="#FBBF24",n.font="800 36px Cairo, sans-serif",n.textAlign="left",n.fillText(`${O.score} نقطة`,155,w+66),w+=126});const _=[...t].filter(O=>O.speedSamples>0).sort((O,V)=>O.totalSpeedMs/O.speedSamples-V.totalSpeedMs/V.speedSamples)[0],C=[...t].sort((O,V)=>(V.bestStreak||0)-(O.bestStreak||0))[0];if(_||C){n.textAlign="center",n.fillStyle="#94A3B8",n.font="700 28px Cairo, sans-serif";const O=[];_&&O.push(`⚡ البرق: ${_.name}`),C&&C.bestStreak>=2&&O.push(`🔥 السلسلة: ${C.name} (${C.bestStreak}×)`),O.length&&n.fillText(O.join("   •   "),540,1175)}n.textAlign="center",n.fillStyle="#64748B",n.font="600 26px Cairo, sans-serif",n.fillText("akanatry.github.io/nabd-game",540,1230);const f=await new Promise(O=>a.toBlob(O,"image/png"));if(!f)return!1;const l=new File([f],"shillatna-winner.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[l]}))try{return await navigator.share({title:"نتيجة تحدي شلتنا",text:`${u}: ${h} (${v})`,files:[l]}),"shared"}catch{}const S=URL.createObjectURL(f),c=document.createElement("a");return c.href=S,c.download="shillatna-winner.png",document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(S),5e3),"downloaded"}bn();const Q=document.getElementById("app"),Jt=new URLSearchParams(window.location.search);let ne=(Jt.get("room")||"").replace(/\D/g,"").slice(0,6),tt=null,st=null,we=null,at=null,xe="",xs=0,Xe=0;const de={busy:!1};let ve=null;const ct={isVip:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,isDisplay:!1,spectators:[],spyState:null,tabooState:null};function ke(){we&&(clearInterval(we),we=null),at&&(clearTimeout(at),at=null)}function Lt(){st&&(clearInterval(st),st=null)}function Zt(e=!1){Lt();const t=async()=>{const s=r.state;if(!s.isVip||s.playMode!=="online"){Lt();return}const a=s.role==="host"?s.vipHostToken:xe;if(a)try{const n=await ko(a);n!=null&&n.ok&&n.token&&(s.role==="host"?(r.state.vipHostToken=n.token,M.vipHostToken=n.token):xe=n.token,qt())}catch{}};st=setInterval(t,720*1e3),e&&t()}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>{e.update().catch(()=>{}),js(),window.matchMedia("(display-mode: standalone)").matches&&setTimeout(Ks,8e3)}).catch(()=>{})});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ve=e,r.state.canInstallPwa=!0,r.state.showSettingsModal&&Ke()});window.addEventListener("appinstalled",()=>{ve=null,r.state.canInstallPwa=!1,r.state.showSettingsModal&&Ke(),P("تم تثبيت شلتنا كتطبيق على جهازك!","gold")});function ae(){tt&&(clearInterval(tt),tt=null)}function le(){ae(),tt=setInterval(()=>{const e=r.state;if(e.screen!=="play"||e.phase!=="question"){ae();return}if(e.gameMode==="buzzer"&&e.buzzerHolder&&e.buzzerDeadline){Date.now()>=e.buzzerDeadline&&(e.playMode==="local"?r.submitBuzzerLocal(e.buzzerHolder,"").resolved?gt():(b.mismatch(),P("انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔","error")):e.buzzerHolder===e.myId&&Xe!==e.buzzerDeadline?(Xe=e.buzzerDeadline,M.sendToServer("BUZZ_ANSWER",{value:"",roundIndex:e.currentIndex})):e.role==="host"&&Date.now()>=e.buzzerDeadline+1200&&Xe!==e.buzzerDeadline&&(Xe=e.buzzerDeadline,M.sendToServer("BUZZ_TIMEOUT",{roundIndex:e.currentIndex})));return}const t=Math.floor((Date.now()-(e.roundStartedAt||Date.now()))/1e3),s=Math.max(0,(e.roundDurationSec||15)-t);if(s===e.timeLeft&&s>0)return;r.state.timeLeft=s;const a=document.getElementById("hud-timer-value"),n=document.getElementById("hud-timer");a&&(a.textContent=`${s}ث`),n&&n.classList.toggle("is-urgent",s<=4);const o=document.getElementById("hud-ring");o&&(o.setAttribute("class",`rm-ring ${ua(s)}`),o.lastElementChild.style.strokeDashoffset=String(100-He(r.state)));const i=document.getElementById("hud-timebar");i&&(i.classList.toggle("is-urgent",s<=4),i.firstElementChild.style.width=`${He(r.state)}%`),s>0&&s<=5&&b.tick(!0),s===0&&(ae(),vr())},250)}function vr(){var a;const e=r.state,t=(((a=document.getElementById("open-answer-input"))==null?void 0:a.value)||"").trim().slice(0,90);if(e.playMode==="local"){if(e.gameMode==="buzzer"){gt();return}const n=r.activePlayerId;n&&e.answers[n]===void 0&&r.recordAnswer(n,t),ba();return}const s=e.players.find(n=>n.id===e.myId);if(s&&!s.eliminated&&e.answers[e.myId]===void 0&&(r.recordAnswer(e.myId,t),(M.serverAuthority||e.role==="guest")&&M.sendToServer("SUBMIT_ANSWER",{value:t,roundIndex:e.currentIndex})),e.role==="host"){const n=e.currentIndex;setTimeout(()=>{const o=r.state;o.screen==="play"&&o.phase==="question"&&o.currentIndex===n&&(M.serverAuthority?M.sendToServer("FORCE_REVEAL",{roundIndex:n}):vt())},450)}}function $r(e){Us(r.currentQuestion,()=>{e?(b.match(),J(34)):b.mismatch()})}function gt(){var s,a,n;ae();const e=r.evaluateRound();if(!e)return;const t=r.state.playMode==="local"?(s=r.state.players[0])==null?void 0:s.id:r.state.myId;$r(!!((n=(a=e.perPlayer)==null?void 0:a[t])!=null&&n.won))}function vt(){var s,a;if(r.state.phase!=="question")return;ae();const e=r.state.currentIndex,t=r.evaluateRound();t&&(M.broadcast("REVEAL_SYNC",{roundIndex:e,players:r.state.players,answers:r.state.answers,result:t}),(a=(s=t.perPlayer)==null?void 0:s[r.state.myId])!=null&&a.won?(b.match(),J(34)):b.mismatch())}function Ve(e){const t=new URL(window.location.href);return t.searchParams.delete("vip"),t.searchParams.delete("vipRoom"),t.searchParams.set("room",e),t.toString()}function Sr(e){const t=new URL(window.location.href);return t.searchParams.delete("room"),t.searchParams.delete("vip"),t.searchParams.set("vipRoom",e),t.toString()}function ma(){for(const e of Object.values(Pt)){const t=new Image;t.src=e.src}}function wr(){const e=r.state,t=document.getElementById("hud-answered-count");if(t){const a=e.players.filter(n=>!n.eliminated).length||e.players.length;t.textContent=`${Object.keys(e.answers).length}/${a}`}const s=document.getElementById("waiting-roster");if(s)for(const a of e.players){const n=e.answers[a.id]!==void 0,o=s.querySelector(`[data-wait-id="${CSS.escape(a.id)}"]`);if(!o)continue;o.classList.toggle("is-answered",n);const i=o.querySelector(".wait-status");i&&(i.textContent=n?"جاوب!":"يفكر...",i.style.color=n?"var(--status-success)":"var(--text-muted)")}}Jo({startTimer:le,stopTimer:ae,triggerHostReveal:vt,patchAnswerProgress:wr,onHostSpyVote:sa,onHostSpyGuess:na,onHostSpyLeave:aa,onSpyResult:ft,onHostStateRestore:xr,onGuestSpyTimerStart:je,onSpyTimerStop:se,onHostTabooAction:Js,onHostTabooSyncGuest:lt,onHostTabooLeave:qs,onGuestTabooTimerStart:yt,onTabooTimerStop:re});let Mt="";No();function Ke(){var d,p,u,h,v;const e=["open-answer-input","custom-q-input","vip-custom-q-input","pack-name","pack-q-text","pack-q-answer","pack-q-w1","pack-q-w2","pack-q-w3"].map(m=>document.getElementById(m)).filter(Boolean).map(m=>({id:m.id,value:m.value,focused:document.activeElement===m,caret:document.activeElement===m?m.selectionStart:null})),t=r.state,s=b.muted;Q.classList.toggle("is-home-shell",t.screen==="home");const a=!!t.isDisplay&&t.playMode==="online";Q.classList.toggle("is-display-shell",a&&t.screen!=="home");let n="";t.screen==="home"?n=Ri(t,ne):a?n=ur(t,r):t.screen==="lobby"?n=Ui(t):t.screen==="play"?n=qi(t,r):t.screen==="summary"&&(n=mr(t,r));const o=t.showSettingsModal||t.showThemeModal||t.showStatsModal,i=t.screen==="home"?"":[t.screen,t.playMode,t.currentIndex,t.phase,t.localTurnIndex,(d=t.spyState)==null?void 0:d.phase,(p=t.spyState)==null?void 0:p.revealIdx,(u=t.spyState)==null?void 0:u.cardVisible,(h=t.tabooState)==null?void 0:h.phase,(v=t.tabooState)==null?void 0:v.cardIndex].join("|");Ja(Q,`
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${Fa?`
          <span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة">
            <span>${Ka}</span>
          </span>
        `:""}
        ${t.isSpy&&t.screen!=="home"?`
          <span class="pill is-crimson tabular">
            ${y("eye",13)}
            <span>${t.playMode==="online"&&t.roomCode?`الجاسوس #${t.roomCode}`:"لعبة الجاسوس"}</span>
          </span>
        `:t.isVip&&t.screen!=="home"?`
          <span class="pill is-gold tabular">
            ${y("crown",13)}
            <span>VIP • ${t.players.length}/8</span>
          </span>
        `:t.isKids&&t.screen!=="home"?`
          <span class="pill is-kids tabular">
            ${y("smile",13)}
            <span>${t.playMode==="online"&&t.roomCode?`أطفال #${t.roomCode}`:"قسم الأطفال"}</span>
          </span>
        `:t.isEnglish&&t.screen!=="home"?`
          <span class="pill is-eng tabular">
            ${y("globe",13)}
            <span>${t.playMode==="online"&&t.roomCode?`EN #${t.roomCode}`:"English Trivia"}</span>
          </span>
        `:t.playMode==="online"&&t.roomCode&&t.screen!=="home"?`
          <span class="pill ${t.connected?"is-live":""} tabular">
            ${y(t.connected?"wifi":"wifiOff",13)}
            <span>#${t.roomCode} • ${t.players.length}/${t.maxPlayers}</span>
          </span>
        `:""}
        <button
          type="button"
          class="bc-icon-btn"
          data-action="toggle-mute"
          aria-label="${s?"تشغيل الصوت":"كتم الصوت"}"
          title="${s?"تشغيل الصوت":"كتم الصوت"}"
        >
          <svg class="soundwave-svg ${s?"is-muted":""}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect class="sw-bar sw-1" x="3" y="8" width="2.6" height="8" rx="1.3" />
            <rect class="sw-bar sw-2" x="8.2" y="4" width="2.6" height="16" rx="1.3" />
            <rect class="sw-bar sw-3" x="13.4" y="6" width="2.6" height="12" rx="1.3" />
            <rect class="sw-bar sw-4" x="18.6" y="9" width="2.6" height="6" rx="1.3" />
            ${s?'<line x1="3.5" y1="3.5" x2="20.5" y2="20.5" stroke="var(--accent-crimson-hover)" stroke-width="2.4" stroke-linecap="round" />':""}
          </svg>
        </button>
        <button
          type="button"
          class="bc-icon-btn"
          data-action="open-settings-modal"
          aria-label="الإعدادات والملف"
          title="الإعدادات والملف"
        >${y("settings",19)}</button>
      </div>
    </header>
    ${t.reconnecting&&t.playMode==="online"&&t.screen!=="home"?`
      <div class="bc-reconnect-banner" role="alert">
        ${y("wifiOff",16)}
        <span>انقطع الاتصال — جارٍ إعادة الاتصال...</span>
      </div>
    `:""}
    ${n}
    ${o?br(t):""}
    ${t.showVipWheel&&t.screen==="play"?Ut(t):""}
  `,i),t.screen==="home"?Pi():(ca(),t.screen==="lobby"&&Mt!=="lobby"&&Oi()),Vo(t,Mt,J),Mt=t.screen,Lo(Q),Di(),requestAnimationFrame(()=>la(Q)),e.forEach(m=>{const w=document.getElementById(m.id);if(w&&(w.value=m.value,m.focused&&(w.focus(),typeof m.caret=="number")))try{w.setSelectionRange(m.caret,m.caret)}catch{}})}r.subscribe(Ke);yi();Ws();function xr({kind:e,state:t,elapsedMs:s,removedPlayerId:a}){var i,d;const n=r.state;if(n.role!=="host"||!t)return;const o=Date.now()-(Number(s)||0);if(e==="spy"){const p=(t.spyIds||[]).includes(n.myId);r.setState({screen:"play",isSpy:!0,spyState:{...t,startedAt:o,myIsSpy:p,myWord:p?"":t.secretWord,cardVisible:!1}}),a&&aa(a),((i=r.state.spyState)==null?void 0:i.phase)==="discuss"&&je();return}r.setState({screen:"play",isTaboo:!0,tabooState:{...t,turnStartedAt:o}}),a&&qs(a),((d=r.state.tabooState)==null?void 0:d.phase)==="turn"&&yt();for(const p of r.state.players)p.id!==n.myId&&lt(p.id,!1)}const kr=["screen","playMode","role","myId","myName","roomCode","players","spectators","isSpectator","isDisplay","maxPlayers","isVip","vipMode","vipVibe","vipSlot","vipHostToken","vipInviteKey","vipCustomQuestions","isKids","isEnglish","isSpy","isMostLikely","isTaboo","spyState","tabooState","gameMode","selectedCats","difficulty","customTimerSec","roundCount","kidsCat","engCat","mostLikelyCat","tabooCat","tabooDurationSec","spyCat","spyDurationSec","matchId","statsRecorded","roomLocked"];function qt(){const e=r.state;if(e.playMode!=="online"||e.screen==="home")return;const t=M.getSession();if(!t)return;const s=Object.fromEntries(kr.map(n=>[n,e[n]])),a=e.isVip?{deck:Ya(),compat:Qa(),wheel:Ua(),guestToken:xe}:null;Uo({peer:t,state:s,vip:a})}r.subscribe(qt);async function Mr(){var a,n;const e=Qo();if(!e)return;if(ne&&ne!==e.state.roomCode||pt&&pt!==e.state.vipInviteKey){$e();return}e.vip&&(As(e.vip.deck),Rt(e.vip.compat),Vt(e.vip.wheel),xe=e.vip.guestToken||""),r.setState({...e.state,pendingVipInvite:"",showVipGate:!1,connected:!1}),e.state.isEnglish&&Be();try{await M.resume(e.peer)}catch(o){$e(),_t(),P(o.message||"انتهت الغرفة السابقة","error");return}const s=r.state;r.setState({connected:!0}),s.isVip&&Zt(!0),s.role==="host"&&(!M.hasServerMatch&&!s.isSpy&&!s.isTaboo&&s.screen!=="lobby"&&r.setState({screen:"lobby"}),r.state.screen==="lobby"&&!M.hasServerMatch&&G()),s.isSpy&&s.screen==="play"&&((a=s.spyState)==null?void 0:a.phase)==="discuss"&&je(),s.isTaboo&&s.screen==="play"&&((n=s.tabooState)==null?void 0:n.phase)==="turn"&&yt(),P("عدت إلى غرفتك 👋","gold")}function dt(e){return String(e||"").replace(/[٠-٩]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[۰-۹]/g,t=>String(t.charCodeAt(0)-1776)).replace(/\D/g,"")}function $t(){const e=Array.from(Q.querySelectorAll(".bc-otp-box"));e.length&&(ne=e.map(t=>dt(t.value).slice(0,1)).join("").slice(0,6),r.state.screen==="home"&&(r.state.roomCode=ne),e.forEach(t=>t.classList.toggle("is-filled",!!t.value)))}Q.addEventListener("input",e=>{var s,a;if((s=e.target.classList)!=null&&s.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=dt(e.target.value),i=Array.from(Q.querySelectorAll(".bc-otp-box"));if(o.length>1){o.slice(0,6).split("").forEach((p,u)=>{i[u]&&(i[u].value=p)});const d=Math.min(5,o.length);(a=i[d])==null||a.focus()}else e.target.value=o.slice(0,1),e.target.value&&(b.tap(1),i[n+1]&&i[n+1].focus());$t();return}const t=e.target.dataset.input;if(t){if(t==="myName")r.state.myName=e.target.value,localStorage.setItem(`${X}name`,e.target.value);else if(t==="joinCode"){const n=dt(e.target.value).slice(0,6);e.target.value=n,ne=n}else if(t==="localName"){const n=Number(e.target.dataset.index),o=[...r.state.localNames];o[n]=e.target.value,r.state.localNames=o,localStorage.setItem(`${X}local_names`,JSON.stringify(o))}}});Q.addEventListener("paste",e=>{var a,n,o;if(!((a=e.target.classList)!=null&&a.contains("bc-otp-box")))return;const t=dt(((n=e.clipboardData)==null?void 0:n.getData("text"))||"").slice(0,6);if(!t)return;e.preventDefault();const s=Array.from(Q.querySelectorAll(".bc-otp-box"));s.forEach((i,d)=>{i.value=t[d]||""}),$t(),(o=s[Math.min(5,t.length-1)])==null||o.focus()});Q.addEventListener("keydown",e=>{var t,s,a;if((t=e.target.classList)!=null&&t.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=Array.from(Q.querySelectorAll(".bc-otp-box"));e.key==="Backspace"&&!e.target.value&&o[n-1]?(b.tap(-1),o[n-1].value="",o[n-1].focus(),$t()):e.key==="ArrowLeft"&&o[n-1]?(e.preventDefault(),o[n-1].focus()):e.key==="ArrowRight"&&o[n+1]?(e.preventDefault(),o[n+1].focus()):e.key==="Enter"&&(e.preventDefault(),(s=Q.querySelector('[data-action="join-room"]'))==null||s.click());return}e.key==="Enter"&&e.target.dataset.input==="joinCode"&&(e.preventDefault(),(a=Q.querySelector('[data-action="join-room"]'))==null||a.click())});document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const t=r.state;if(t.showSettingsModal||t.showThemeModal||t.showStatsModal)r.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(t.showDailyModal)r.setState({showDailyModal:!1});else if(t.showMostLikelyGate)r.setState({showMostLikelyGate:!1});else if(t.showTabooGate)r.setState({showTabooGate:!1});else if(t.showVipWheel)ke(),r.setState({showVipWheel:!1,vipWheelState:{...t.vipWheelState||{},spinning:!1}});else if(t.showSpyGate)r.setState({showSpyGate:!1});else if(t.showKidsGate)r.setState({showKidsGate:!1});else if(t.showEnglishGate)r.setState({showEnglishGate:!1});else if(t.showVipGate)r.setState({showVipGate:!1,vipGateError:""});else if(t.pendingVipInvite){try{window.history.replaceState({},"",window.location.pathname)}catch{}r.setState({pendingVipInvite:"",vipGateError:""})}else t.showCustomModal&&r.setState({showCustomModal:!1})});Q.addEventListener("submit",e=>{var s,a,n,o,i;const t=e.target.closest("form");if(t){if(e.preventDefault(),t.dataset.form==="open-answer"){const d=t.querySelector("#open-answer-input"),p=((d==null?void 0:d.value)||"").trim();if(!p){P("اكتب إجابتك أولاً","error"),d==null||d.focus();return}fa(p);return}if(t.dataset.form==="vip-enter"){const d=(((s=t.querySelector("#vip-name-input"))==null?void 0:s.value)||"").trim(),p=(((a=t.querySelector("#vip-pass-input"))==null?void 0:a.value)||"").trim();Er(d,p);return}if(t.dataset.form==="vip-guest-join"){const d=(((n=t.querySelector("#vip-guest-name-input"))==null?void 0:n.value)||"").trim();zr(d);return}if(t.dataset.form==="new-pack"){const d=ot({name:(o=t.querySelector("#pack-name"))==null?void 0:o.value,questions:[]});if(!d){P("وصلت للحد الأقصى من الحزم","error");return}r.setState({editingPackId:d.id});return}if(t.dataset.form==="pack-question"){const d=ie().find(w=>w.id===r.state.editingPackId);if(!d)return;const p=w=>{var _;return(((_=t.querySelector(w))==null?void 0:_.value)||"").trim()},u={text:p("#pack-q-text"),answer:p("#pack-q-answer"),wrong:["#pack-q-w1","#pack-q-w2","#pack-q-w3"].map(p).filter(Boolean)},h=r.state.editingQuestion,v=[...d.questions];h>=0&&h<v.length?v[h]=u:v.push(u);const m=ot({...d,questions:v});if(!m||m.questions.length!==v.length){P("تأكد أن الإجابة الصحيحة مختلفة عن الخاطئة، وأن الحزمة غير ممتلئة","error");return}t.reset(),r.setState({editingQuestion:-1});return}if(t.dataset.form==="vip-custom-q"){const d=t.querySelector("#vip-custom-q-input"),p=((d==null?void 0:d.value)||"").trim().slice(0,140);if(!p)return;const u=r.state.vipCustomQuestions||[];if(u.length>=10)return;const h=[...u,{id:`vip-cust-${Date.now()}`,type:"open",text:p,placeholder:"اكتب إجابتك بصراحة...",art:"candle"}];d.value="",r.setState({vipCustomQuestions:h}),b.pop(),P(`تمت إضافة سؤالك الخاص للجلسة (${h.length}/10)`,"gold");return}if(t.dataset.form==="custom-question"){const d=(((i=t.querySelector("#custom-q-input"))==null?void 0:i.value)||"").trim();if(!d)return;const p=r.state,u=p.playMode==="online"?p.myId:"local-host",h=p.customCountByPlayer[u]||0;if(h>=3){P("وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)","error"),r.setState({showCustomModal:!1});return}const v=p.players.find(w=>w.id===p.myId),m=p.playMode==="online"?(v==null?void 0:v.name)||"عضو":"";if(r.setState({customCountByPlayer:{...p.customCountByPlayer,[u]:h+1},showCustomModal:!1}),p.playMode==="online"&&M.serverAuthority){M.sendToServer("CUSTOM_Q",{text:d,author:m});return}r.injectCustomQuestion(d,m),p.playMode==="online"&&(p.role==="host"?M.broadcast("CUSTOM_Q",{text:d,author:m}):M.sendToHost("CUSTOM_Q",{text:d,author:m})),b.pop(),P("تمت إضافة سؤالك للجولة الجاية!","gold")}}});const Cr=[Io,ei,oi,li,ui],Tr={RESET_MODE_FLAGS:ct,clearVipWheelTimers:ke,copyText:nt,createOnlineRoom:ya,getVipGuestInviteUrl:Sr,handleSpinVipWheel:Ir,lock:de,render:Ke,startTimer:le};Q.addEventListener("click",async e=>{const t=e.target.closest("[data-action]");if(!t)return;const s=t.dataset.action,a=r.state,n=Cr.find(o=>o.actions.has(s));if(n){await n.handle({action:s,btn:t,e,s:a},Tr);return}if(s==="open-daily-modal")b.tap(),r.setState({showDailyModal:!0,errorMsg:""});else if(s==="close-daily-modal"||s==="close-daily-modal-bg"&&e.target===t)r.setState({showDailyModal:!1});else if(s==="start-daily-challenge"){b.joined();const o=Z("local-0",a.myName||"بطل اليوم",0,!0);r.setState({isDaily:!0,isMostLikely:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showDailyModal:!1,playMode:"local",role:"host",myId:o.id,players:[o]}),r.startMatch(),le()}else if(s==="share-daily-result"){b.stamp();const o=a.dailyResult||Kt();if(o){const i=Me();await nt(fn(o,i.currentStreak||1),"تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥")}}else if(s==="buzz-claim"){const o=t.dataset.player||a.myId;a.playMode==="online"?M.sendToServer("BUZZ_CLAIM",{roundIndex:a.currentIndex}):r.claimBuzzerLocal(o)&&b.buzzer()}else if(s==="buzz-answer"){const o=t.dataset.value;a.playMode==="online"?(b.lockIn(),M.sendToServer("BUZZ_ANSWER",{value:o,roundIndex:a.currentIndex})):(b.lockIn(),r.submitBuzzerLocal(a.buzzerHolder,o).resolved?gt():(b.mismatch(),P("إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔","error")))}else if(s==="toggle-invite")b.tap(),r.setState({showInvite:!a.showInvite});else if(s==="toggle-qr")b.tap(),r.setState({showQr:!a.showQr});else if(s==="toggle-room-lock"){if(a.role!=="host"||a.playMode!=="online")return;b.tap(),M.setRoomLock(!a.roomLocked),P(a.roomLocked?"فُتحت الغرفة للانضمام":"قُفلت الغرفة — لن يدخل لاعبون جدد","gold")}else if(s==="transfer-host"){if(a.role!=="host"||a.playMode!=="online")return;const o=t.dataset.player;if(!o)return;b.pop(),M.sendToServer("TRANSFER_HOST",{targetId:o})}else if(s==="install-pwa"){if(ve){ve.prompt();try{await ve.userChoice}catch{}ve=null,r.setState({canInstallPwa:!1})}}else if(s==="brand-home"&&a.screen!=="home"){if(a.screen==="play"&&!window.confirm("هل تريد الخروج من الجولة الحالية؟"))return;_t()}else if(s==="set-play-mode")b.tap(),r.setState({playMode:t.dataset.mode,errorMsg:""});else if(s==="select-max-players"){b.tap();const o=Number(t.dataset.count);r.setState({maxPlayers:o}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-local-count")b.tap(),r.setState({localPlayerCount:Number(t.dataset.count)});else if(s==="toggle-cat"){const o=t.dataset.cat,i=a.selectedCats.includes(o);b.tap(o==="all"?1:i?-1:1);let d=[...a.selectedCats];o==="all"?d=["all"]:(d=d.filter(p=>p!=="all"),d.includes(o)?d=d.filter(p=>p!==o):d.push(o),d.length===0&&(d=["all"])),r.setState({selectedCats:d,activePackId:""}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-game-mode"){b.tap();const o=["classic","teams","survival","buzzer"].includes(t.dataset.mode)?t.dataset.mode:"classic";r.setState({gameMode:o}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="toggle-player-team"){if(a.role!=="host")return;b.tap(),r.togglePlayerTeam(t.dataset.player),a.screen==="lobby"&&G()}else if(s==="use-lifeline"){const o=t.dataset.kind;if(a.playMode==="online"&&M.serverAuthority){b.tap(),M.sendToServer("USE_LIFELINE",{kind:o,roundIndex:a.currentIndex});return}const i=r.activePlayerId;if(!r.useLifeline(i,o))return;if(b.lifeline(),a.playMode==="online"){if(a.role==="guest")M.sendToHost("USE_LIFELINE",{kind:o,roundIndex:a.currentIndex});else if(o==="time"){const p=a.players.find(u=>u.id===a.myId);M.broadcast("EXTEND_TIME",{roundIndex:a.currentIndex,addedSec:10,byName:(p==null?void 0:p.name)||"القائد"})}}o==="fifty"?P("50:50 — تم حذف إجابتين خاطئتين!","gold"):o==="time"?P("+10 ثوانٍ إضافية للتفكير!","gold"):o==="double"&&P("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold")}else if(s==="share-winner-card"){b.pop();const o=r.getRankedPlayers(),i=a.gameMode==="teams"&&!a.isVip?r.getTeamScores():null,d=await gr(a,o,i);d==="downloaded"?P("تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!","gold"):d==="shared"&&P("تمت مشاركة بطاقة الفوز بنجاح!","gold")}else if(s==="select-difficulty"){b.tap();const o=["all","easy","medium","hard"].includes(t.dataset.difficulty)?t.dataset.difficulty:"all";r.setState({difficulty:o}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-timer"){b.tap();const o=Number(t.dataset.seconds),i=o===0||[10,15,20,30,45].includes(o)?o:0;r.setState({customTimerSec:i}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-rounds")b.tap(),r.setState({roundCount:Number(t.dataset.rounds)}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="create-room")await ya();else if(s==="join-display")await ks({display:!0});else if(s==="join-room")await ks();else if(s==="copy-link")b.stamp(),Ss(),await nt(Ve(a.roomCode),"تم نسخ رابط دعوة شلتنا!");else if(s==="copy-code")b.stamp(),Ss(),await nt(a.roomCode,`تم نسخ الكود ${a.roomCode}`);else if(s==="share-whatsapp"){b.tap();const o=a.isSpy?`تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة: ${a.roomCode}
${Ve(a.roomCode)}`:a.isKids?`تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة: ${a.roomCode}
${Ve(a.roomCode)}`:a.isEnglish?`Join our English Trivia challenge on Shillatna! Room code: ${a.roomCode}
${Ve(a.roomCode)}`:`تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة: ${a.roomCode}
${Ve(a.roomCode)}`;window.open(`https://wa.me/?text=${encodeURIComponent(o)}`,"_blank","noopener")}else if(s==="start-local"){b.joined(),await Promise.race([Ot(a.selectedCats),new Promise(d=>setTimeout(d,5e3))]);const o=Math.max(2,a.localPlayerCount||2),i=Array.from({length:o},(d,p)=>Z(`local-${p}`,a.localNames[p]||`لاعب ${p+1}`,p,p===0));r.setState({isKids:!1,isEnglish:!1,isVip:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,localPlayerCount:o,players:i,playMode:"local",role:"host",myId:i[0].id}),r.startMatch(),le()}else if(s==="start-online"||s==="rematch"){if(de.busy)return;de.busy=!0,b.joined();try{a.isEnglish&&await Be(),await Lr();const o=r.state;if(o.screen==="home")return;o.playMode==="online"&&o.role==="host"&&r.promoteSpectators();const i=r.state;if(i.playMode==="online"&&M.serverAuthority){const p=r.buildDeckForCurrentSettings();M.sendToServer("START_MATCH",{deck:p,players:i.players,gameMode:i.gameMode,customTimerSec:i.customTimerSec,isVip:i.isVip,isCompat:i.isVip&&i.vipMode==="compat",isKids:i.isKids,isEnglish:i.isEnglish,isMostLikely:i.isMostLikely});return}const d=r.startMatch();i.playMode==="online"&&M.broadcast("START_MATCH",{deck:d,players:r.state.players}),le()}finally{de.busy=!1}}else if(s==="pick-answer")fa(t.dataset.value);else if(s==="force-reveal")a.playMode==="online"&&a.role==="host"&&a.phase==="question"&&(b.tap(),M.serverAuthority?M.sendToServer("FORCE_REVEAL",{roundIndex:a.currentIndex}):vt());else if(s==="unlock-pass"){b.tap();const o=r.currentQuestion,i=r.getQuestionTime(o);r.setState({phase:"question",roundStartedAt:Date.now(),roundDurationSec:i,timeLeft:i}),le()}else if(s==="vote-open"){const o=t.dataset.target,i=a.playMode==="local"?"local-group":a.myId;if(a.playMode==="online"&&M.serverAuthority){M.sendToServer("OPEN_VOTE",{targetId:o});return}a.playMode==="online"&&a.role==="guest"?M.sendToHost("OPEN_VOTE",{targetId:o}):r.voteBestOpenAnswer(i,o)&&(b.match(),J(22),a.playMode==="online"&&M.broadcast("OPEN_VOTE_SYNC",{openVotes:r.state.openVotes,players:r.state.players}))}else if(s==="next-round"){if(a.phase!=="reveal"||de.busy)return;if(de.busy=!0,setTimeout(()=>{de.busy=!1},350),b.tap(),a.playMode==="online"&&M.serverAuthority){const p=a.currentIndex+1>=a.deck.length&&r.needsTieBreaker()?r.buildTieBreakerQuestion():null;M.sendToServer("NEXT_ROUND",{tieBreakerQuestion:p});return}const{continued:o,tieBreaker:i}=r.nextRound();a.playMode==="online"&&M.broadcast("NEXT_ROUND",{tieBreakerQuestion:i||null}),o?(i&&P("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),le()):(ae(),b.fanfare(),J(60))}else if(s==="send-reaction"){const o=Date.now();if(o-xs<650)return;xs=o;const i=t.dataset.reaction,d=a.players.find(u=>u.id===a.myId),p=a.playMode==="online"&&(d==null?void 0:d.name)||"";b.pop(),Ze(i,p),a.playMode==="online"&&(a.role==="host"?M.broadcast("REACTION",{reactionId:i,senderName:p}):M.sendToHost("REACTION",{reactionId:i,senderName:p}))}else s==="open-custom-modal"?(b.tap(),r.setState({showCustomModal:!0})):s==="close-custom-modal"||s==="close-custom-modal-bg"&&e.target===t?r.setState({showCustomModal:!1}):s==="back-lobby"?(ae(),se(),re(),ke(),r.promoteSpectators(),r.setState({screen:"lobby",showVipWheel:!1}),G()):(s==="leave-room"||s==="back-home")&&_t()});async function ya({isKids:e=!1,isEnglish:t=!1,isSpy:s=!1,isMostLikely:a=!1,isTaboo:n=!1}={}){if(r.state.connecting)return;b.tap();const o=(r.state.myName||"").trim()||(e?"البطل":t?"Host":"القائد"),i=Z("host",o,0,!0),d=r.state.maxPlayers||6,p=s||n?Math.max(4,d):d;r.setState({playMode:"online",role:"host",myId:"host",myName:o,maxPlayers:p,gameMode:a||s||n?"classic":r.state.gameMode,isKids:e,isEnglish:t,isSpy:s,isMostLikely:a,isTaboo:n,isDaily:!1,isVip:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,spyState:null,tabooState:null,players:[i],connecting:!0,errorMsg:""});try{const{code:u}=await M.createRoom();r.setState({screen:"lobby",roomCode:u,connected:!0,connecting:!1}),P(s?`غرفة الجاسوس مفتوحة بالكود #${u}`:n?`غرفة الكلمة الممنوعة مفتوحة بالكود #${u}`:a?`غرفة «مين فينا؟» مفتوحة بالكود #${u}`:e?`غرفة الأطفال مفتوحة بالكود #${u}`:t?`غرفة English Trivia مفتوحة بالكود #${u}`:`غرفة شلتنا مفتوحة بالكود #${u}`,"gold")}catch(u){r.setState({isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,connecting:!1,errorMsg:u.message})}}function Ir(){const e=r.state,t=e.vipWheelState||{};if(t.spinning)return;const s=Math.floor(Math.random()*Je.length),a=Je[s],n=360/Je.length,o=360-(s*n+n/2),d=Math.ceil((t.angle||0)/360)*360+1440+o+(Math.random()*16-8),p=new Set(t.usedKeys||[]),u=Wa(a.id,p);p.add(u.key);const h=e.players.length?e.players:[{name:e.myName||"أنت"}],v=h[Math.floor(Math.random()*h.length)].name,m=Number(t.angle)||0,w={spinning:!0,angle:d,targetPlayer:v,segment:a,prompt:u.text,usedKeys:[...p]};r.setState({vipWheelState:w});const _=document.querySelector(".wheel-spinner");_&&te.fromTo(_,{rotation:m},{rotation:d,duration:3.35,ease:"power3.out"}),e.playMode==="online"&&e.role==="host"&&M.broadcast("VIP_WHEEL_SPIN",w),ke();let C=0;we=setInterval(()=>{b.wheelTick(),C+=1,C>=12&&(clearInterval(we),we=null)},240),at=setTimeout(()=>{if(ke(),!r.state.showVipWheel||!r.state.isVip)return;const f={...w,spinning:!1};r.setState({vipWheelState:f}),r.state.playMode==="online"&&r.state.role==="host"&&M.broadcast("VIP_WHEEL_SPIN",f),b.match(),J(30)},3450)}async function ks({display:e=!1}={}){if(r.state.connecting)return;$t(),b.tap();const t=(r.state.myName||"").trim()||"صديق";r.setState({...ct,playMode:"online",role:"guest",gameMode:"classic",isDisplay:e,myName:t,connecting:!0,errorMsg:""});try{const{code:s,peerId:a}=await M.joinRoom(ne.trim());r.setState({screen:"lobby",myId:a,roomCode:s,connected:!0,connecting:!1})}catch(s){r.setState({role:"host",isDisplay:!1,connecting:!1,errorMsg:s.message})}}function fa(e){const t=r.state;if(t.phase==="question"){if(b.lockIn(),t.playMode==="local"){const s=r.activePlayerId;r.recordAnswer(s,e),ba();return}if(t.answers[t.myId]===void 0){if(M.serverAuthority){if(!M.sendToServer("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){P("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}r.recordAnswer(t.myId,e);return}if(t.role==="guest"){if(!M.sendToHost("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){P("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}r.recordAnswer(t.myId,e)}else{const s=r.recordAnswer(t.myId,e);M.broadcast("ANSWER_COUNT",{roundIndex:t.currentIndex,answeredIds:Object.keys(s)}),r.allPlayersAnswered(s)&&vt()}}}}function ba(){const e=r.state,t=r.getNextAliveLocalIndex(e.localTurnIndex+1);t>=0&&t<e.players.length?(ae(),r.setState({phase:"pass",localTurnIndex:t,fiftyEliminated:[]})):gt()}async function Er(e,t){if(r.state.connecting)return;b.tap(),e&&(r.state.myName=e,localStorage.setItem(`${X}name`,e)),r.setState({connecting:!0,vipGateError:""});let s;try{s=await wo(t)}catch(o){b.mismatch(),r.setState({connecting:!1,vipGateError:o.message});return}As(s.questions),Rt(s.compat),Vt(s.wheelPrompts),ma();const a=e||s.slot.label;if(localStorage.setItem(`${X}name`,a),r.state.vipGateMode==="local"){zt(s.hostToken),b.joined();const o=Z("local-0",a,0,!0,s.slot),i=Z("local-1",r.state.localNames[1]||"الشريك",1,!1);r.setState({...ct,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:"",vipInviteKey:"",myName:a,playMode:"local",role:"host",myId:o.id,players:[o,i],connecting:!1,showVipGate:!1,vipGateError:""}),r.startMatch(),le();return}const n=Z("host",a,0,!0,s.slot);r.setState({...ct,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:s.hostToken,vipInviteKey:s.inviteKey,myName:a,playMode:"online",role:"host",myId:"host",players:[n],maxPlayers:8,connecting:!0,vipGateError:""});try{await M.createVipRoomWithKey(s.inviteKey,s.hostToken),Zt(),r.setState({screen:"lobby",roomCode:"VIP",connected:!0,connecting:!1,showVipGate:!1}),P("غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!","gold")}catch(o){zt(s.hostToken),Ls(),r.setState({isVip:!1,vipHostToken:"",vipInviteKey:"",connecting:!1,vipGateError:o.message})}}async function zr(e){if(r.state.connecting)return;b.tap();const t=e||"ضيف",s=r.state.pendingVipInvite;localStorage.setItem(`${X}name`,t),r.setState({isVip:!0,vipInviteKey:s,myName:t,playMode:"online",role:"guest",connecting:!0,vipGateError:""});try{const a=await xo(s);xe=(a==null?void 0:a.guestToken)||"",ma();const n=await M.joinVipRoomByInvite(s);Zt(),r.setState({screen:"lobby",myId:n.peerId,roomCode:"VIP",connected:!0,connecting:!1,pendingVipInvite:""})}catch(a){r.setState({isVip:!1,vipInviteKey:"",connecting:!1,vipGateError:a.message})}}function _t(){ae(),se(),re(),Lt(),ke(),xe="";const e=r.state,t=e.playMode==="online"&&e.role==="host"&&!e.isVip&&e.players.length>1;e.isVip&&e.role==="host"&&e.vipHostToken&&zt(e.vipHostToken),Ls(),Rt([]),Vt({}),$e(),M.destroy(!t,t),ne="";try{window.history.replaceState({},"",window.location.pathname)}catch{}r.setState({screen:"home",roomCode:"",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,showDailyModal:!1,spyState:null,tabooState:null,fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",roomLocked:!1,matchId:"",showQr:!1,showInvite:!1,isDisplay:!1,reconnecting:!1,players:[],connected:!1,connecting:!1,errorMsg:"",showCustomModal:!1,showVipGate:!1,vipGateError:""})}window.addEventListener("pagehide",qt);async function nt(e,t){try{await navigator.clipboard.writeText(e),P(t,"gold")}catch{P("انسخ الكود يدوياً: "+e)}}ne&&(r.state.roomCode=ne);const pt=(Jt.get("vipRoom")||"").trim();pt?r.state.pendingVipInvite=pt:Jt.get("vip")==="1"&&(r.state.showVipGate=!0);Ke();Mr();Ar();function Ar(){const e=window.location.hash.match(/^#pack=([A-Za-z0-9_-]+)$/);if(!e)return;window.history.replaceState({},"",window.location.pathname+window.location.search);const t=ln(e[1]);if(!t){P("رابط الحزمة غير صالح","error");return}window.confirm(`إضافة حزمة «${t.name}» (${t.questions.length} سؤال) إلى جهازك؟`)&&(ot(t)?P("أُضيفت الحزمة — تجدها تحت التصنيفات","gold"):P("تعذر حفظ الحزمة (الحد الأقصى 10 حزم)","error"))}function ga(e){return!(e.isSpy||e.isTaboo||e.isKids||e.isEnglish||e.isMostLikely||e.isVip||e.isDaily)}function Lr(){const e=r.state;return ga(e)?Promise.race([Ot(e.selectedCats),new Promise(t=>setTimeout(t,5e3))]):Promise.resolve()}r.subscribe(e=>{e.screen==="lobby"&&e.role==="host"&&ga(e)&&Ot(e.selectedCats)});
