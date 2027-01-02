import{S as F,s as Wt,a as Cn,R as En,b as In,C as An,O as Ln,B as _n,c as zn,d as Pn,e as Rn,f as zs,g as Ps,h as On,i as Rs,j as Os,k as Dn,W as Nn,l as Vn,m as Bn,D as Hn,V as ns,I as Gn,n as ma,o as Ft,p as ha,T as Fn,q as jn,K as Kn,E as Wn,r as is,M as Un,t as Ds,u as Qn,v as Yn,A as ya,w as qn,x as Bt,y as Xn,z as ba,F as fa,G as ga,H as Jn,J as Zn,L as ti,N as lt,P as ei,Q as si,U as va,X as $a,Y as Sa,Z as ai,_ as ni,$ as ii,a0 as oi}from"./game-decks--lTQqioU.js";import{g as J}from"./vendor-gsap-DdEiTQuA.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=e(n);fetch(n.href,i)}})();const os=`${F}group_history_v1`,ri=100;function rs(){try{const t=JSON.parse(localStorage.getItem(os)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function li(t,s=Date.now()){if(!Array.isArray(t)||t.length<2)return;const e=t.map(o=>({name:String(o.name||"").slice(0,18),score:Number(o.score)||0})),a=Math.max(...e.map(o=>o.score));if(a<=0)return;const n=e.filter(o=>o.score===a).map(o=>o.name),i=[{at:s,scores:e,winners:n},...rs()].slice(0,ri);try{localStorage.setItem(os,JSON.stringify(i))}catch{}}function wa(){var s;const t=new Map;for(const e of rs())for(const a of e.scores||[]){const n=t.get(a.name)||{name:a.name,played:0,wins:0,points:0};n.played+=1,n.points+=a.score,(s=e.winners)!=null&&s.includes(a.name)&&(n.wins+=1),t.set(a.name,n)}return[...t.values()].sort((e,a)=>a.wins-e.wins||a.points-e.points)}function ci(){try{localStorage.removeItem(os)}catch{}}const ls=`${F}user_packs_v1`,di=10,ka=40,cs=3,zt=(t,s)=>String(t??"").replace(/[\u0000-\u001F\u007F]/g," ").trim().slice(0,s);function ds(t){const s=zt(t==null?void 0:t.name,30);if(!s)return null;const e=(Array.isArray(t.questions)?t.questions:[]).slice(0,ka).map(a=>({text:zt(a==null?void 0:a.text,200),answer:zt(a==null?void 0:a.answer,80),wrong:(Array.isArray(a==null?void 0:a.wrong)?a.wrong:[]).map(n=>zt(n,80)).filter(Boolean).slice(0,3)})).filter(a=>a.text&&a.answer&&a.wrong.length&&!a.wrong.includes(a.answer));return{id:zt(t.id,24)||`p${Date.now().toString(36)}${Math.floor(Math.random()*1e4)}`,name:s,questions:e}}function Z(){try{return JSON.parse(localStorage.getItem(ls)||"[]").map(ds).filter(Boolean)}catch{return[]}}function ye(t){const s=ds(t);if(!s)return null;const e=Z().filter(a=>a.id!==s.id);if(e.length>=di)return null;try{localStorage.setItem(ls,JSON.stringify([s,...e]))}catch{return null}return s}function pi(t){try{localStorage.setItem(ls,JSON.stringify(Z().filter(s=>s.id!==t)))}catch{}}function ui(t){const s=Z().find(e=>e.id===t);return s&&s.questions.length>=cs?s:null}function mi(t,s){return Wt(t.questions).slice(0,s).map((e,a)=>({id:`pack-${t.id}-${a}`,cat:"social",type:"trivia",diff:"medium",text:e.text,answer:e.answer,options:Wt([e.answer,...e.wrong]),wildcard:null}))}function hi(t){const s=new TextEncoder().encode(JSON.stringify({name:t.name,questions:t.questions}));let e="";return s.forEach(a=>{e+=String.fromCharCode(a)}),btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function yi(t){try{if(!t||t.length>6e4)return null;const s=atob(t.replace(/-/g,"+").replace(/_/g,"/")),e=new TextDecoder().decode(Uint8Array.from(s,a=>a.charCodeAt(0)));return ds({...JSON.parse(e),id:""})}catch{return null}}const bi={double:2,lightning:1.5};function ps(t){const s=String(t??"").replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)).replace(/[۰-۹]/g,e=>String(e.charCodeAt(0)-1776)).replace(/٫/g,".").replace(/[\s,٬]/g,"");return/^-?\d{1,12}(\.\d{1,4})?$/.test(s)?Number(s):null}function it(t,s){const e=ps(s);return e===null?1/0:Math.round(Math.abs(e-Number(t.answer))*1e4)/1e4}function Fe(t,s,e){if(e==null||e==="")return"لم يجب";if(s.type==="who"){const a=t.find(n=>n.id===e);return a?a.name:String(e)}return String(e)}function fi(t,s){var v;const e=s.answers||{},a=bi[t.wildcard]||1,n=Math.max(5e3,(s.roundDurationSec||15)*1e3),i=s.gameMode==="survival"&&!s.isVip,o=s.gameMode==="buzzer"&&t.type==="trivia",r=!!(t.isCompat||s.isCompat);let l=null,c="";const p={};let y=!1,m=[];if(t.type==="number"){l=t.answer;const k=s.players.filter(S=>!S.eliminated).map(S=>{var A;return it(t,(A=e[S.id])==null?void 0:A.value)});m=[...new Set(k.filter(Number.isFinite))].sort((S,A)=>S-A);const w=s.players.filter(S=>{var A;return!S.eliminated&&it(t,(A=e[S.id])==null?void 0:A.value)===m[0]}),C=`الجواب: ${t.answer}${t.unit?` ${t.unit}`:""}`;c=m.length?`${C} — ${m[0]===0?"أصابها بالضبط":"الأقرب"}: ${w.map(S=>S.name).join(" و ")}`:`${C} — لم يجب أحد!`}else if(t.type==="trivia")if(l=t.answer,o&&s.buzzerWinner){const k=s.players.find(w=>w.id===s.buzzerWinner);c=`🔔 ${(k==null?void 0:k.name)||"بطل الجرس"} خطف الإجابة: ${t.answer}`}else c=`الإجابة الصحيحة: ${t.answer}`;else if(t.type==="who"||t.type==="poll"){for(const S of s.players){if(S.eliminated)continue;const A=(v=e[S.id])==null?void 0:v.value;A&&(p[A]=(p[A]||0)+1)}const k=Object.values(p),w=k.length?Math.max(...k):0,C=Object.keys(p).filter(S=>p[S]===w&&w>0);if(l=C,r){const S=Object.values(e).map(A=>A==null?void 0:A.value).filter(Boolean);y=S.length>=2&&new Set(S).size===1,c=y?`✨ تطابقت إجابتكما بالكامل! (${S[0]})`:"اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!"}else C.length===1?c=t.type==="who"?`الأغلبية اختارت: ${Fe(s.players,t,C[0])}`:`إجماع الشلة: ${C[0]}`:C.length>1?c="تعادل في تصويت الشلة!":c="لم يصوّت أحد في الوقت!"}else c="صراحة الشلة — صوّتوا لأقوى إجابة!";const f={},M=s.players.map(k=>{var g,L;if(k.eliminated)return f[k.id]={value:"",label:"مُقصى (مشاهد)",won:!1,earned:0,lostHeart:!1,penalty:0,eliminated:!0},k;const w=e[k.id],C=(w==null?void 0:w.value)??"";let S=!1,A=0,H=k.spotlightCount||0,P=!1;if(t.type==="number"){const O=it(t,C);S=Number.isFinite(O)&&O===m[0],S?A=Math.round((150+(O===0?50:0))*a):m.length>=3&&O===m[1]&&(A=Math.round(60*a))}else if(t.type==="trivia"){if(o){if(S=s.buzzerWinner===k.id,S){const O=Math.max(0,1-((w==null?void 0:w.timeMs)||n)/n);A=Math.round((220+Math.round(O*80))*a)}}else if(S=C===t.answer,S){const O=Math.max(0,1-(w.timeMs||n)/n),at=Math.round(O*50),se=k.streak+1,ae=se>=2?25*(se-1):0;A=Math.round((100+at+ae)*a),n-(w.timeMs||0)<=2500&&(P=!0)}}else t.type==="who"||t.type==="poll"?r?(S=y&&!!C,S&&(A=120)):(S=Array.isArray(l)&&l.includes(C),S&&(A=Math.round(100*a)),t.type==="who"&&Array.isArray(l)&&l.includes(k.id)&&(H+=1)):(S=!!C,S&&(A=50));const N=o&&((g=s.buzzerPenalties)==null?void 0:g[k.id])||0,R=(L=s.personalDoubles)!=null&&L[k.id]?2:1;A>0&&R>1&&(A*=R);let W=k.hearts??3,pt=!1,Y=!1;i&&t.type==="trivia"&&!S&&(W=Math.max(0,W-1),pt=!0,W===0&&(Y=!0));const T=S?k.streak+1:0,_=Math.max(0,(k.score||0)+A-N);return f[k.id]={value:C,label:Fe(s.players,t,C),won:S,earned:A,penalty:N,doubled:R>1&&A>0,lostHeart:pt,eliminated:Y},{...k,hearts:W,eliminated:Y,score:_,streak:T,bestStreak:Math.max(k.bestStreak||0,T),correctCount:(k.correctCount||0)+(t.type==="trivia"&&S?1:0),clutchCount:(k.clutchCount||0)+(P?1:0),totalSpeedMs:(k.totalSpeedMs||0)+(S&&(w!=null&&w.timeMs)?w.timeMs:0),speedSamples:(k.speedSamples||0)+(S&&(w!=null&&w.timeMs)?1:0),spotlightCount:H}});return{result:{question:t.text,type:t.type,cat:t.cat,wildcard:t.wildcard,winningKey:l,tally:p,compatMatched:y,headline:c,perPlayer:f},players:M}}const pe=["classic","teams","survival","buzzer","closest"],xa=["all","easy","medium","hard"],Ma=["trivia","who","poll","open","number"],gi=["candle","key","rain","silhouettes","flame","mask"],K=(t,s,e)=>t.includes(s)?s:e;function x(t,s=140){return String(t??"").replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,s)}function Ta(t,s=0){const e=(a,n)=>t!=null&&t[a]?x(t[a],n):void 0;return{id:x((t==null?void 0:t.id)||`q-${s}`,48),cat:x((t==null?void 0:t.cat)||"general",24),kidsCat:e("kidsCat",24),engCat:e("engCat",24),mlCat:e("mlCat",24),vibe:e("vibe",24),diff:K(["easy","medium","hard"],t==null?void 0:t.diff,void 0),type:K(Ma,t==null?void 0:t.type,"trivia"),text:x(t==null?void 0:t.text,260),answer:(t==null?void 0:t.answer)!==void 0?x(t.answer,140):void 0,options:Array.isArray(t==null?void 0:t.options)?t.options.slice(0,8).map(a=>x(a,140)):void 0,unit:e("unit",24),placeholder:e("placeholder",80),author:e("author",24),art:K(gi,t==null?void 0:t.art,void 0),artDesc:e("artDesc",160),wildcard:K(["double","lightning"],t==null?void 0:t.wildcard,null),isTieBreaker:!!(t!=null&&t.isTieBreaker),isCompat:!!(t!=null&&t.isCompat)}}const vi=9,$i={trivia:15,who:14,poll:15,open:35,number:20};function Si(t,s){const e=t.customTimerSec;return s?e>0?s.type==="open"?Math.max(e,25):e:t.gameMode==="buzzer"&&s.type==="trivia"?16:t.isKids||s.cat==="kids"?22:t.isEnglish||s.cat==="english"?18:s.wildcard==="lightning"?vi:$i[s.type]||15:e||15}const Ca=`${F}daily_challenge_v1`;function us(){const t=new Date,s=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0");return`${s}-${e}-${a}`}function wi(){const t=new Date;t.setDate(t.getDate()-1);const s=t.getFullYear(),e=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0");return`${s}-${e}-${a}`}function ki(t){let s=2166136261;for(let e=0;e<t.length;e++)s^=t.charCodeAt(e),s=Math.imul(s,16777619);return s>>>0}function xi(t){let s=t>>>0;return function(){s=s+1831565813>>>0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Mi(t=us()){const s=[..._n.map(o=>({type:"trivia",...o})),...Cn,...En,...In,...An,...Ln].filter(o=>o.type==="trivia"&&Array.isArray(o.options)&&o.options.length===4&&o.answer),e=new Set,a=[];for(const o of s)e.has(o.id)||(e.add(o.id),a.push(o));const n=xi(ki(`shillatna-daily-${t}`));return Wt(a,n).slice(0,10).map((o,r)=>({...o,id:`daily-${t}-${r}`,options:Wt(o.options,n),wildcard:r===9?"double":null,isDaily:!0}))}function Et(){try{const t=JSON.parse(localStorage.getItem(Ca)||"null");if(t&&typeof t=="object")return{currentStreak:Number(t.currentStreak||0),bestStreak:Number(t.bestStreak||0),lastCompleted:String(t.lastCompleted||""),results:t.results&&typeof t.results=="object"?t.results:{}}}catch{}return{currentStreak:0,bestStreak:0,lastCompleted:"",results:{}}}function ms(){const t=Et(),s=us();return t.results[s]||null}function Ti({score:t,correctCount:s,total:e,pattern:a}){const n=Et(),i=us(),o=wi();if(n.results[i])return{state:n,entry:n.results[i],firstAttempt:!1};n.lastCompleted!==i&&(n.currentStreak=n.lastCompleted===o?n.currentStreak+1:1,n.bestStreak=Math.max(n.bestStreak,n.currentStreak),n.lastCompleted=i);const r={dateKey:i,score:t,correctCount:s,total:e,pattern:a,completedAt:Date.now()};n.results[i]=r;const l=Object.keys(n.results).sort();if(l.length>30)for(const c of l.slice(0,l.length-30))delete n.results[c];try{localStorage.setItem(Ca,JSON.stringify(n))}catch{}return{state:n,entry:r,firstAttempt:!0}}function Ci(t,s=1){const e=(t.pattern||[]).map(a=>a?"🟩":"🟥").join("");return`🔥 تحدي اليوم في شلتنا (${t.dateKey})
${e}
النتيجة: ${t.correctCount}/${t.total} (${t.score} نقطة)
سلسلة الأيام: ${s} 🔥
تحدّاني الآن: https://akanatry.github.io/nabd-game/`}const be=[{id:"obsidian",name:"أوبسيديان سوداوي",swatch:"#E11D48",bg:"#08080B",desc:"الطابع الليلي القرمزي الفاخر"},{id:"emerald",name:"الزمردي الملكي",swatch:"#10B981",bg:"#06110E",desc:"أخضر زمردي عميق مع لمسات ذهبية"},{id:"neon",name:"النيون الليلي",swatch:"#38BDF8",bg:"#070917",desc:"إضاءة سايبر سماوية وبنفسجية"},{id:"daylight",name:"النهاري الهادئ",swatch:"#D97706",bg:"#F6F4EF",desc:"وضع فاتح مريح للأطفال والنهار"}],Ea=`${F}theme`;function Ia(){try{const t=localStorage.getItem(Ea);if(be.some(s=>s.id===t))return t}catch{}return"obsidian"}function Aa(t){const s=be.some(e=>e.id===t)?t:"obsidian";document.documentElement.dataset.theme=s;try{localStorage.setItem(Ea,s);const e=document.querySelector('meta[name="theme-color"]'),a=be.find(n=>n.id===s);e&&a&&e.setAttribute("content",a.bg)}catch{}return s}function Ei(){return Aa(Ia())}const La=`${F}player_stats_v1`,$t=[{id:"rookie",title:"مبتدئ الشلة",minXp:0,color:"#94A3B8"},{id:"rising",title:"نجم صاعد",minXp:250,color:"#38BDF8"},{id:"pro",title:"محترف التحدي",minXp:700,color:"#10B981"},{id:"expert",title:"خبير السهرات",minXp:1500,color:"#A855F7"},{id:"master",title:"عبقري الشلة",minXp:3e3,color:"#F59E0B"},{id:"legend",title:"أسطورة شلتنا",minXp:5500,color:"#F43F5E"}],je=[{id:"first_win",title:"أول انتصار",desc:"حقق الفوز في أول جلسة لك",icon:"trophy"},{id:"sniper",title:"القنّاص",desc:"أجب بشكل صحيح 100% في جلسة",icon:"target"},{id:"streak_5",title:"سلسلة نارية",desc:"حقق 5 إجابات صحيحة متتالية",icon:"flame"},{id:"buzzer_ace",title:"أسرع جرس",desc:"اكسب جولة في طور الجرس السريع",icon:"bell"},{id:"survival_king",title:"الناجي الأخير",desc:"فُز في طور البقاء (3 قلوب)",icon:"heart"},{id:"daily_hero",title:"بطل اليوم",desc:"أكمل تحدي اليوم العالمي",icon:"calendar"},{id:"spy_hunter",title:"كاشف الجاسوس",desc:"العب جولة في لعبة الجاسوس",icon:"eye"},{id:"veteran",title:"عميد الشلة",desc:"العب 10 جلسات مكتملة",icon:"crown"}];function Ns(){return{xp:0,matches:0,wins:0,totalCorrect:0,totalQuestions:0,bestStreak:0,bestScore:0,catCorrect:{},unlocked:[],lastUpdated:0}}function _a(){try{const t=JSON.parse(localStorage.getItem(La)||"null");if(t&&typeof t=="object")return{...Ns(),...t}}catch{}return Ns()}function Ii(t){try{localStorage.setItem(La,JSON.stringify({...t,lastUpdated:Date.now()}))}catch{}}function Ai(t=0){let s=$t[0],e=$t[1]||null;for(let n=0;n<$t.length;n++)t>=$t[n].minXp&&(s=$t[n],e=$t[n+1]||null);const a=e?Math.min(100,Math.round((t-s.minXp)/(e.minXp-s.minXp)*100)):100;return{current:s,next:e,progress:a}}function Li(t={}){let s=null,e=0;for(const[a,n]of Object.entries(t))n>e&&(e=n,s=a);return s}function Ke({won:t=!1,score:s=0,correctCount:e=0,totalQuestions:a=0,bestStreak:n=0,gameMode:i="classic",isDaily:o=!1,isSpy:r=!1,history:l=[],myId:c=""}){var v,k;const p=_a();p.matches+=1,t&&(p.wins+=1),p.totalCorrect+=Math.max(0,e),p.totalQuestions+=Math.max(0,a),p.bestStreak=Math.max(p.bestStreak,n||0),p.bestScore=Math.max(p.bestScore,s||0);const y=(t?120:50)+e*20+(o?60:0);if(p.xp+=y,Array.isArray(l))for(const w of l)w!=null&&w.cat&&((k=(v=w==null?void 0:w.perPlayer)==null?void 0:v[c])!=null&&k.won)&&(p.catCorrect[w.cat]=(p.catCorrect[w.cat]||0)+1);const m=new Set(p.unlocked||[]),f=[],M=w=>{if(!m.has(w)){m.add(w);const C=je.find(S=>S.id===w);C&&f.push(C)}},$=Array.isArray(l)?l.filter(w=>(w==null?void 0:w.type)==="trivia").length:a;return t&&M("first_win"),$>=5&&e>=$&&M("sniper"),p.bestStreak>=5&&M("streak_5"),i==="buzzer"&&e>=1&&M("buzzer_ace"),i==="survival"&&t&&M("survival_king"),o&&M("daily_hero"),r&&M("spy_hunter"),p.matches>=10&&M("veteran"),p.unlocked=[...m],Ii(p),{stats:p,earnedXp:y,newlyUnlocked:f}}const Vs=["#F43F5E","#F59E0B","#10B981","#38BDF8","#A855F7","#FB7185","#FACC15","#2DD4BF","#818CF8","#FB923C"];function ct(t,s,e,a=!1,n=null){return{id:t,name:(s||(n==null?void 0:n.label)||`لاعب ${e+1}`).trim().slice(0,18),color:(n==null?void 0:n.color)||Vs[e%Vs.length],isHost:a,team:e%2===0?"red":"gold",hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},vipSlotId:(n==null?void 0:n.id)||null,vipLabel:(n==null?void 0:n.label)||null,score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0}}function _i(t){const s=["أحمد","سارة","خالد","نور","فهد","ريم","عمر","ليان"];try{const e=JSON.parse(localStorage.getItem(`${F}local_names`)||"[]");if(Array.isArray(e)&&e.length)return Array.from({length:t},(a,n)=>e[n]||s[n]||`لاعب ${n+1}`)}catch{}return Array.from({length:t},(e,a)=>s[a]||`لاعب ${a+1}`)}function zi(){return{screen:"home",playMode:"online",role:"host",myId:"host",roomCode:"",connected:!1,connecting:!1,errorMsg:"",myName:localStorage.getItem(`${F}name`)||"",maxPlayers:6,localPlayerCount:3,localNames:_i(8),selectedCats:["all"],gameMode:"classic",tournament:null,difficulty:"all",customTimerSec:0,roundCount:10,isMostLikely:!1,mostLikelyCat:"ml_all",showMostLikelyGate:!1,mlGateMode:"local",isTaboo:!1,tabooCat:"tb_all",tabooDurationSec:60,tabooPlayerCount:4,showTabooGate:!1,tabooGateMode:"local",tabooState:null,isDaily:!1,dailyResult:null,showDailyModal:!1,isSpy:!1,spyCat:"spy_all",spyDurationSec:180,spyPlayerCount:4,showSpyGate:!1,spyGateMode:"local",spyState:null,isKids:!1,kidsCat:"kids_all",kidsPlayerCount:1,showKidsGate:!1,kidsGateMode:"local",isEnglish:!1,engCat:"en_all",showEnglishGate:!1,engGateMode:"local",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,vipWheelState:{spinning:!1,angle:0,targetPlayer:null,segment:null,prompt:"",usedKeys:[]},vipSlot:null,vipHostToken:"",vipGuestToken:"",vipInviteKey:"",pendingVipInvite:"",vipVibe:"vip_all",showVipGate:!1,vipGateError:"",vipGateMode:"online",roomLocked:!1,matchId:"",showQr:!1,showInvite:!1,isDisplay:!1,reconnecting:!1,activePackId:"",editingPackId:"",editingQuestion:-1,reportedQuestions:[],isSpectator:!1,spectators:[],players:[],deck:[],currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:0,roundDurationSec:15,timeLeft:15,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,showCustomModal:!1,showSettingsModal:!1,settingsTab:"theme",activeTheme:Ia(),canInstallPwa:!1}}const st={isVip:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,isDisplay:!1,spectators:[],spyState:null,tabooState:null},Xt={showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,showDailyModal:!1};class Pi{constructor(){this.state=zi(),this.listeners=new Set}subscribe(s){return this.listeners.add(s),()=>this.listeners.delete(s)}setState(s){this.state={...this.state,...s};for(const e of this.listeners)e(this.state)}seatLocalPlayers(s,{label:e="لاعب",...a}={}){const n=Array.from({length:s},(i,o)=>ct(`local-${o}`,this.state.localNames[o]||`${e} ${o+1}`,o,o===0));this.setState({...st,...Xt,gameMode:"classic",...a,players:n,playMode:"local",role:"host",myId:n[0].id})}get currentQuestion(){return this.state.deck[this.state.currentIndex]||null}get activePlayerId(){var s;return this.state.playMode==="local"?((s=this.state.players[this.state.localTurnIndex])==null?void 0:s.id)||null:this.state.myId}getQuestionTime(s){return Si(this.state,s)}getOptionsForQuestion(s){return s?s.type==="who"?this.state.players.map(e=>({id:e.id,label:e.name})):(s.options||[]).map(e=>({id:e,label:e})):[]}resolveLabel(s,e){return Fe(this.state.players,s,e)}getRankedPlayers(){const s=this.state.gameMode==="survival"&&!this.state.isVip;return[...this.state.players].sort((e,a)=>s&&!!e.eliminated!=!!a.eliminated?e.eliminated?1:-1:a.score-e.score||(s?(a.hearts||0)-(e.hearts||0):0)||a.bestStreak-e.bestStreak)}getTeamScores(){let s=0,e=0;for(const a of this.state.players)a.team==="gold"?e+=a.score||0:s+=a.score||0;return{red:s,gold:e}}togglePlayerTeam(s){const e=this.state.players.map(a=>a.id===s?{...a,team:a.team==="gold"?"red":"gold"}:a);return this.setState({players:e}),e}getNextAliveLocalIndex(s=0){var e;for(let a=s;a<this.state.players.length;a++)if(!((e=this.state.players[a])!=null&&e.eliminated))return a;return-1}useLifeline(s,e){const a=this.currentQuestion,n=this.state.players.find(o=>o.id===s);if(!a||!n||n.eliminated||this.state.phase!=="question"||!n.lifelines||!n.lifelines[e])return null;const i=()=>this.state.players.map(o=>o.id===s?{...o,lifelines:{...o.lifelines,[e]:!1}}:o);if(e==="fifty"){if(a.type!=="trivia"||!Array.isArray(a.options)||a.options.length<4||this.state.fiftyEliminated.length>0)return null;const o=a.options.filter(l=>l!==a.answer),r=Wt(o).slice(0,2);return this.setState({players:i(),fiftyEliminated:r}),{kind:"fifty",eliminated:r}}return e==="time"?(this.setState({players:i(),roundDurationSec:this.state.roundDurationSec+10,timeLeft:this.state.timeLeft+10}),{kind:"time",addedSec:10}):e==="double"?this.state.personalDoubles[s]?null:(this.setState({players:i(),personalDoubles:{...this.state.personalDoubles,[s]:!0}}),{kind:"double"}):null}buildDeckForCurrentSettings(){if(this.state.isDaily)return Mi();if(this.state.isMostLikely)return zn(this.state.mostLikelyCat,this.state.roundCount);if(this.state.isVip){let e=this.state.vipMode==="compat"?Pn(this.state.roundCount):Rn(this.state.vipVibe,this.state.roundCount,this.state.players.length);const a=Array.isArray(this.state.vipCustomQuestions)?this.state.vipCustomQuestions:[];if(a.length>0&&this.state.vipMode!=="compat"){const n=[...e];for(const i of a){const o=Math.floor(Math.random()*(n.length+1));n.splice(o,0,{...i,cat:"vip",art:i.art||"candle"})}e=n.slice(0,Math.max(this.state.roundCount,a.length))}return e}if(this.state.isKids)return zs(this.state.kidsCat,this.state.roundCount,this.state.difficulty);if(this.state.isEnglish)return Ps(this.state.engCat,this.state.roundCount,this.state.difficulty);if(this.state.gameMode==="closest")return On(this.state.roundCount);const s=this.state.activePackId?ui(this.state.activePackId):null;return s?mi(s,this.state.roundCount):this.state.gameMode==="buzzer"?Rs(this.state.roundCount,this.state.difficulty,Os(),this.state.selectedCats):Dn(this.state.selectedCats,this.state.roundCount,this.state.difficulty,this.state.players.length)}startMatch(s=null,e=""){const a=s||this.buildDeckForCurrentSettings();if(!a.length)return a;const n=this.state.players.map((r,l)=>({...r,team:r.team||(l%2===0?"red":"gold"),hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0})),i=a[0],o=this.getQuestionTime(i);return this.setState({screen:"play",players:n,deck:a,currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:Date.now(),roundDurationSec:o,timeLeft:o,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,matchId:e,errorMsg:""}),a}claimBuzzerLocal(s){const e=this.state;return e.phase!=="question"||e.gameMode!=="buzzer"||e.buzzerHolder||(e.buzzerLockedOut||[]).includes(s)||!e.players.find(n=>n.id===s&&!n.eliminated)?!1:(this.setState({buzzerHolder:s,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+7e3}),!0)}submitBuzzerLocal(s,e){const a=this.state,n=this.currentQuestion;if(!n||a.phase!=="question"||a.buzzerHolder!==s)return{resolved:!1,correct:!1};const i=Math.max(250,Date.now()-(a.roundStartedAt||Date.now())),o={...a.answers,[s]:{value:e,timeMs:i}};if(e&&e===n.answer)return this.setState({answers:o,buzzerWinner:s,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0}),{resolved:!0,correct:!0};const r={...a.buzzerPenalties,[s]:(a.buzzerPenalties[s]||0)+50},l=[...new Set([...a.buzzerLockedOut||[],s])],p=a.players.filter(m=>!m.eliminated).map(m=>m.id).every(m=>l.includes(m)),y=a.buzzerPausedAt?Math.max(0,Date.now()-a.buzzerPausedAt):0;return this.setState({answers:o,buzzerPenalties:r,buzzerLockedOut:l,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,roundStartedAt:(a.roundStartedAt||Date.now())+y}),{resolved:p,correct:!1}}recordAnswer(s,e){if(this.state.answers[s]!==void 0)return this.state.answers;const a=Math.max(250,Date.now()-(this.state.roundStartedAt||Date.now())),n={...this.state.answers,[s]:{value:e,timeMs:a}};return this.setState({answers:n}),n}evaluateRound(){const s=this.currentQuestion;if(!s)return null;const e=this.state,{result:a,players:n}=fi(s,{players:e.players,answers:e.answers,roundDurationSec:e.roundDurationSec||this.getQuestionTime(s),gameMode:e.gameMode,isVip:e.isVip,isCompat:e.isVip&&e.vipMode==="compat",buzzerWinner:e.buzzerWinner,buzzerPenalties:e.buzzerPenalties,personalDoubles:e.personalDoubles});return this.setState({phase:"reveal",players:n,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,lastRoundResult:a,history:[...this.state.history,a]}),a}voteBestOpenAnswer(s,e){if(this.state.openVotes[s]||s===e)return!1;const a=this.state.players.map(n=>n.id===e?{...n,score:n.score+60,spotlightCount:n.spotlightCount+1}:n);return this.setState({openVotes:{...this.state.openVotes,[s]:e},players:a}),!0}injectCustomQuestion(s,e){const a=s.trim().slice(0,140);if(!a)return null;const n={id:`custom-${Date.now()}`,cat:"party",type:"open",text:a,placeholder:"اكتب ردك الصريح...",author:e||"",wildcard:null},i=[...this.state.deck],o=Math.min(this.state.currentIndex+1,i.length);return i.splice(o,0,n),this.setState({deck:i}),n}didWin(s,e=this.getRankedPlayers()){var a;if(this.state.gameMode==="teams"&&!this.state.isVip){const{red:n,gold:i}=this.getTeamScores();return s.team==="gold"?i>n:n>i}return((a=e[0])==null?void 0:a.id)===s.id&&s.score>0}recordMatchCompletion(){var c;const s=this.state;if(s.statsRecorded||s.isSpectator)return null;const e=`${F}recorded_match`;if(s.matchId)try{if(sessionStorage.getItem(e)===s.matchId)return null;sessionStorage.setItem(e,s.matchId)}catch{}const a=this.getRankedPlayers(),n=s.playMode==="local"?(c=s.players[0])==null?void 0:c.id:s.myId,i=s.players.find(p=>p.id===n)||a[0];if(!i)return null;let o=null;if(s.isDaily){const p=s.history.map(m=>{var f,M;return!!((M=(f=m==null?void 0:m.perPlayer)==null?void 0:f[n])!=null&&M.won)}),y=Ti({score:i.score||0,correctCount:i.correctCount||0,total:s.history.length||10,pattern:p});o={...y.entry,streak:y.state.currentStreak,firstAttempt:y.firstAttempt}}li(s.players);const r=this.didWin(i,a),l=Ke({won:r,score:i.score||0,correctCount:i.correctCount||0,totalQuestions:s.history.length,bestStreak:i.bestStreak||0,gameMode:s.gameMode,isDaily:s.isDaily&&!!(o!=null&&o.firstAttempt),isSpy:s.isSpy,history:s.history,myId:n});return this.state={...this.state,statsRecorded:!0,dailyResult:o||s.dailyResult,lastMatchRewards:l},l}needsTieBreaker(){if(this.state.isVip||this.state.isDaily||this.state.isMostLikely||this.state.players.length<2||this.state.tieBreakersUsed>=2)return!1;if(this.state.gameMode==="teams"){const{red:e,gold:a}=this.getTeamScores();return e===a}const s=this.getRankedPlayers();if(s.length<2)return!1;if(this.state.gameMode==="survival"){const e=s.filter(a=>!a.eliminated);return e.length<=1?!1:e[0].score===e[1].score&&e[0].hearts===e[1].hearts}return s[0].score===s[1].score}buildTieBreakerQuestion(){const e=(this.state.isKids?zs(this.state.kidsCat,1,this.state.difficulty):this.state.isEnglish?Ps(this.state.engCat,1,this.state.difficulty):Rs(1,this.state.difficulty,Os(),this.state.selectedCats))[0];return e?{...e,id:`tb-${Date.now()}-${e.id}`,wildcard:"lightning",isTieBreaker:!0}:null}finishMatch(){return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null}}nextRound(s=null){if(this.state.gameMode==="survival"&&!this.state.isVip){const c=this.state.players.filter(p=>!p.eliminated).length;if(c===0||c===1&&this.state.players.length>=2)return this.finishMatch()}let e=this.state.deck,a=this.state.tieBreakersUsed,n=null;const i=this.state.currentIndex+1;if(s&&i>=e.length)e=[...e,s],a+=1,n=s;else if(i>=e.length&&this.needsTieBreaker()){const c=this.buildTieBreakerQuestion();c&&(e=[...e,c],a+=1,n=c)}if(i>=e.length)return this.finishMatch();const o=e[i],r=this.getQuestionTime(o),l=this.getNextAliveLocalIndex(0);return this.setState({deck:e,tieBreakersUsed:a,currentIndex:i,phase:"question",localTurnIndex:l>=0?l:0,roundStartedAt:Date.now(),roundDurationSec:r,timeLeft:r,answers:{},openVotes:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},lastRoundResult:null}),{continued:!0,tieBreaker:n}}promoteSpectators(){const s=this.state;if(s.playMode!=="online"||s.role!=="host"||!(s.spectators||[]).length)return!1;const e=[...s.players],a=[];for(const n of s.spectators)if(!n.display&&e.length<s.maxPlayers&&!e.some(i=>i.id===n.id)){const i=s.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null;e.push(ct(n.id,n.name,e.length,!1,i))}else a.push(n);return e.length===s.players.length?!1:(this.setState({players:e,spectators:a}),!0)}}const d=new Pi,Ri=2e4,Oi=1e4,Di=8;function Ni(){return typeof crypto<"u"&&crypto.getRandomValues?String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5):String(Math.floor(1e5+Math.random()*9e5))}function ne(t){const s=typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(6))).map(e=>e.toString(16).padStart(2,"0")).join(""):Math.random().toString(36).slice(2,12);return`${t}-${s}`}function Vi(){return typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(8))).map(t=>t.toString(16).padStart(2,"0")).join(""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}class Bi{constructor(){this.ws=null,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this._seq=0,this.guests=new Set,this.handlers={onHostGuestJoin:()=>{},onHostGuestLeave:()=>{},onGuestConnected:()=>{},onGuestDisconnected:()=>{},onReconnecting:()=>{},onReconnected:()=>{},onMessage:()=>{},onError:()=>{},onRoleChange:()=>{},onRoomLock:()=>{},onTransferFailed:()=>{}},this._pingTimer=null,this._reconnectTimer=null,this._reconnectAttempts=0,this._intentionalClose=!1,this._outbox=[],this._ready=!1,this.hasServerMatch=!1,this.hostStateStored=!1,this._boundWakeup=()=>this._handleWakeup(),typeof document<"u"&&document.addEventListener("visibilitychange",this._boundWakeup),typeof window<"u"&&window.addEventListener("online",this._boundWakeup)}setHandlers(s){this.handlers={...this.handlers,...s}}_clearTimers(){clearInterval(this._pingTimer),clearTimeout(this._reconnectTimer),this._pingTimer=null,this._reconnectTimer=null}_startHeartbeat(){clearInterval(this._pingTimer),this._pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send("PING")}catch{}},Ri)}_stampEnvelope(s){return s._sys==="CLOSE_ROOM"||s._sys==="LEAVE"||s._sys==="LEAVE_KEEP_ROOM"?JSON.stringify(s):(this._seq+=1,JSON.stringify({...s,_seq:this._seq,_nonce:Vi()}))}_flushOutbox(){if(!this._ready||!this.ws||this.ws.readyState!==WebSocket.OPEN||!this._outbox.length)return;const s=this._outbox.splice(0,this._outbox.length);for(let e=0;e<s.length;e++)try{this.ws.send(this._stampEnvelope(s[e]))}catch{this._outbox.unshift(...s.slice(e));break}}_handleWakeup(){if(!(typeof document<"u"&&document.visibilityState==="hidden")&&!(this._intentionalClose||!this.roomKey||!this.role)){if(this.ws&&this.ws.readyState===WebSocket.OPEN){try{this.ws.send("PING")}catch{}return}(!this.ws||this.ws.readyState===WebSocket.CLOSED)&&(clearTimeout(this._reconnectTimer),this._reconnectTimer=null,this._attemptReconnect())}}_buildUrl(s){const e=new URLSearchParams({roomKey:this.roomKey,role:this.role,peerId:this.myPeerId,create:s?"1":"0",isVip:this.isVip?"1":"0",auth:"msg"});return`${Nn}?${e.toString()}`}_openSocket(s){return new Promise((e,a)=>{let n=!1,i=null;const o=new WebSocket(this._buildUrl(s));this.ws=o,this._ready=!1,i=setTimeout(()=>{if(!n){n=!0;try{o.close(1e3,"TIMEOUT")}catch{}a(new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"))}},Oi),o.addEventListener("open",()=>{this._seq=0,o.send(JSON.stringify({_sys:"AUTH",sessionKey:s?"":this._sessionKey,hostToken:this.isVip&&this.role==="host"?this.vipHostToken:""})),this._startHeartbeat()}),o.addEventListener("message",r=>{if(typeof r.data!="string"||r.data==="PONG")return;let l;try{l=JSON.parse(r.data)}catch{return}if(!(!l||typeof l!="object")){if(l._sys==="HOST_READY"){const c=this.role!=="host";this.role="host",this._ready=!0,this.hasServerMatch=!!l.hasMatch,this.supportsHostBackup=!!l.hostBackup,l.sessionKey&&(this._sessionKey=String(l.sessionKey)),n||(n=!0,clearTimeout(i),e({peerId:this.myPeerId})),Array.isArray(l.guestIds)&&(this.guests=new Set(l.guestIds)),c&&this.handlers.onRoleChange("host"),this.handlers.onRoomLock(!!l.locked),this._flushOutbox();return}if(l._sys==="GUEST_READY"){this.role==="host"&&(this.role="guest",this.handlers.onRoleChange("guest")),this._ready=!0,this.supportsHostBackup=!!l.hostBackup,l.sessionKey&&(this._sessionKey=String(l.sessionKey));const c=l.peerId||this.myPeerId;n||(n=!0,clearTimeout(i),e({peerId:c})),this._flushOutbox(),this.handlers.onGuestConnected(c);return}if(l._sys==="ROOM_LOCK"){this.handlers.onRoomLock(!!l.locked);return}if(l._sys==="TRANSFER_FAILED"){this.handlers.onTransferFailed();return}if(l._sys==="GUEST_JOIN"&&l.peerId){this.guests.add(l.peerId),this.handlers.onHostGuestJoin(l.peerId);return}if(l._sys==="GUEST_LEAVE"&&l.peerId){const c=l.intentional!==!1;c&&this.guests.delete(l.peerId),this.handlers.onHostGuestLeave(l.peerId,c);return}l.type&&this.handlers.onMessage({type:l.type,data:l.data},l.from||"host")}}),o.addEventListener("close",r=>{if(clearTimeout(i),this.ws===o&&(this._ready=!1,clearInterval(this._pingTimer),this._pingTimer=null),!n){if(n=!0,r.code===4009){const l=new Error("CODE_IN_USE");l.code=4009,a(l);return}if(r.code===4010){a(new Error("الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة"));return}if(r.code===4011){a(new Error("الغرفة مقفلة من قِبل القائد"));return}if(r.code===4008){a(new Error("محاولات كثيرة جداً — انتظر بضع دقائق وحاول مجدداً"));return}if(r.code===4004){a(new Error(this.isVip?"رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة":"الغرفة غير موجودة أو أُغلقت — تأكد من الكود"));return}a(new Error("تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً"));return}if(!(this._intentionalClose||this.ws!==o)){if(r.code===4e3||r.code===4003||r.code===4004||r.code===4002){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&r.code!==4003?this.handlers.onGuestDisconnected("أُغلقت الغرفة من قِبل قائد الغرفة"):this.role==="host"&&this.handlers.onError(new Error(r.code===4002?"تم فتح الغرفة من جلسة أخرى":"انتهت جلسة الغرفة على الخادم"));return}this._scheduleReconnect()}}),o.addEventListener("error",()=>{})})}_scheduleReconnect(){if(this._intentionalClose||!this.roomKey||!this.role||this._reconnectTimer)return;if(this._reconnectAttempts>=Di){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected("انقطع الاتصال بالغرفة — تحقق من الإنترنت"):this.handlers.onError(new Error("انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت"));return}const s=Math.min(5e3,600*Math.pow(1.6,this._reconnectAttempts));this._reconnectAttempts+=1,this._reconnectAttempts===1&&this.handlers.onReconnecting(),this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=null,this._attemptReconnect()},s)}async _attemptReconnect(){var s,e;if(!(this._intentionalClose||!this.roomKey||!this.role))try{await this._openSocket(!1),this._reconnectAttempts=0,this.handlers.onReconnected()}catch(a){if((s=a==null?void 0:a.message)!=null&&s.includes("غير موجودة")||(e=a==null?void 0:a.message)!=null&&e.includes("أغلق")){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected(a.message):this.handlers.onError(a);return}this._scheduleReconnect()}}getSession(){return!this.role||!this.roomKey||!this._sessionKey?null:{role:this.role,roomKey:this.roomKey,roomCode:this.roomCode,isVip:this.isVip,vipHostToken:this.vipHostToken,myPeerId:this.myPeerId,sessionKey:this._sessionKey}}async resume(s){this.destroy(!1),this._intentionalClose=!1,this.role=s.role,this.roomKey=s.roomKey,this.roomCode=s.roomCode,this.isVip=!!s.isVip,this.vipHostToken=s.vipHostToken||"",this.myPeerId=s.myPeerId,this._sessionKey=s.sessionKey;try{await this._openSocket(!1)}catch(e){throw this.destroy(!1),e}}setRoomLock(s){this._sendRaw({_sys:"LOCK_ROOM",locked:!!s})}endMatch(){this.hasServerMatch=!1,this.hostStateStored=!1,this._sendRaw({_sys:"END_MATCH"})}destroy(s=!0,e=!1){if(this._intentionalClose=!0,this._clearTimers(),this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.role==="host"&&e&&!this.isVip?this.ws.send(JSON.stringify({_sys:"LEAVE_KEEP_ROOM"})):this.role==="host"&&s?this.ws.send(JSON.stringify({_sys:"CLOSE_ROOM"})):this.role==="guest"&&this.ws.send(JSON.stringify({_sys:"LEAVE"}))}catch{}if(this.ws){try{this.ws.close(1e3,"CLIENT_LEAVE")}catch{}this.ws=null}this.guests.clear(),this._outbox=[],this._reconnectAttempts=0,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this._seq=0,this._ready=!1,this.hasServerMatch=!1,this.hostStateStored=!1}async createRoom(s=5){this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!1,this.myPeerId=ne("host");for(let e=0;e<=s;e++){const a=Ni();this.roomCode=a,this.roomKey=`pub-${a}`;try{return await this._openSocket(!0),{code:a,peerId:this.myPeerId}}catch(n){if((n==null?void 0:n.code)===4009&&e<s)continue;throw this.destroy(!1),n}}throw this.destroy(!1),new Error("تعذر إنشاء غرفة جديدة — حاول مجدداً")}async joinRoom(s){const a=String(s||"").replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[۰-۹]/g,n=>String(n.charCodeAt(0)-1776)).replace(/\D/g,"").slice(0,6);if(a.length!==6&&a.length!==4)throw new Error("أدخل كود الغرفة المكون من 6 أرقام");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!1,this.roomCode=a,this.roomKey=`pub-${a}`,this.myPeerId=ne("g");try{return await this._openSocket(!1),{code:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async createVipRoomWithKey(s,e=""){const a=String(s||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!a)throw new Error("مفتاح غرفة كبار الشخصيات غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!0,this.vipHostToken=String(e||""),this.roomCode="VIP",this.roomKey=`vip-${a}`,this.myPeerId=ne("vhost");try{return await this._openSocket(!0),{inviteKey:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async joinVipRoomByInvite(s){const e=String(s||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!e)throw new Error("رابط الدعوة غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!0,this.roomCode="VIP",this.roomKey=`vip-${e}`,this.myPeerId=ne("vg");try{return await this._openSocket(!1),{inviteKey:e,peerId:this.myPeerId}}catch(a){throw this.destroy(!1),a}}_sendRaw(s){if(this._ready&&this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(this._stampEnvelope(s)),!0}catch{}return!this._intentionalClose&&this.roomKey&&this._outbox.length<30?(this._outbox.push(s),!0):!1}sendToServer(s,e={}){return this._sendRaw({type:s,data:e})}sendToHost(s,e={}){return this._sendRaw({type:s,data:e})}sendToGuest(s,e,a={}){return this._sendRaw({to:s,type:e,data:a})}broadcast(s,e={},a=null){const n=a?{exclude:a,type:s,data:e}:{type:s,data:e};return this._sendRaw(n)}kickGuest(s,e="الغرفة ممتلئة حالياً"){var a,n;this.guests.delete(s),this._sendRaw({_sys:"KICK",to:s,reason:e}),(n=(a=this.handlers).onHostGuestLeave)==null||n.call(a,s,!0)}}const I=new Bi,Bs=`${F}muted`;function V(t,s=.04){return t*(1+(Math.random()*2-1)*s)}class Hi{constructor(){this.ctx=null,this.masterFilter=null,this.masterComp=null,this.masterGain=null,this.noiseBuf=null,this.muted=localStorage.getItem(Bs)==="1",this._urgentStep=0,this._lastUrgentTs=0}ensureBus(s=!1){if(this.muted&&!s)return null;try{if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;const a=new e,n=a.createBiquadFilter();n.type="lowpass",n.frequency.value=2200,n.Q.value=.65;const i=a.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=18,i.ratio.value=3.5,i.attack.value=.008,i.release.value=.16;const o=a.createGain();o.gain.value=this.muted?1e-4:1,n.connect(i),i.connect(o),o.connect(a.destination);const r=Math.floor(a.sampleRate*1),l=a.createBuffer(1,r,a.sampleRate),c=l.getChannelData(0);let p=0,y=0,m=0;for(let f=0;f<r;f++){const M=Math.random()*2-1;p=.997*p+M*.029,y=.985*y+M*.032,m=.95*m+M*.048,c[f]=Math.max(-1,Math.min(1,(p+y+m+M*.18)*1.8))}this.ctx=a,this.masterFilter=n,this.masterComp=i,this.masterGain=o,this.noiseBuf=l}return this.ctx.state==="closed"?null:(!this.muted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx)}catch{return null}}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(Bs,this.muted?"1":"0")}catch{}try{if(this.ctx&&this.masterGain&&this.ctx.state!=="closed"){const s=this.ctx.currentTime,e=this.masterGain.gain;e.cancelScheduledValues(s),e.setValueAtTime(Math.max(1e-4,e.value),s),e.linearRampToValueAtTime(this.muted?1e-4:1,s+.05)}}catch{}return this.muted||setTimeout(()=>this.tap(1),55),this.muted}_tone({freq:s=440,endFreq:e=null,duration:a=.12,type:n="sine",gain:i=.11,attack:o=.008,delay:r=0,cutoff:l=null}){try{const c=this.ensureBus();if(!c||!this.masterFilter)return;const p=c.currentTime+r,y=c.createOscillator(),m=c.createGain();if(y.type=n,y.frequency.setValueAtTime(Math.max(24,s),p),e!==null&&y.frequency.exponentialRampToValueAtTime(Math.max(24,e),p+a),m.gain.setValueAtTime(1e-4,p),m.gain.linearRampToValueAtTime(Math.max(2e-4,i),p+Math.min(o,a*.4)),m.gain.exponentialRampToValueAtTime(1e-4,p+a),l){const f=c.createBiquadFilter();f.type="lowpass",f.frequency.setValueAtTime(l,p),y.connect(f),f.connect(m)}else y.connect(m);m.connect(this.masterFilter),y.start(p),y.stop(p+a+.025)}catch{}}_noise({duration:s=.03,gain:e=.09,filterType:a="bandpass",freq:n=1200,endFreq:i=null,q:o=1.6,attack:r=.003,delay:l=0}){try{const c=this.ensureBus();if(!c||!this.masterFilter||!this.noiseBuf)return;const p=c.currentTime+l,y=c.createBufferSource();y.buffer=this.noiseBuf;const m=c.createBiquadFilter();m.type=a,m.frequency.setValueAtTime(Math.max(60,n),p),i!==null&&m.frequency.exponentialRampToValueAtTime(Math.max(60,i),p+s),m.Q.value=o;const f=c.createGain();f.gain.setValueAtTime(1e-4,p),f.gain.linearRampToValueAtTime(Math.max(2e-4,e),p+Math.min(r,s*.4)),f.gain.exponentialRampToValueAtTime(1e-4,p+s),y.connect(m),m.connect(f),f.connect(this.masterFilter);const M=Math.random()*Math.max(0,.92-s);y.start(p,M,s+.02)}catch{}}_marimbaNote(s,{gain:e=.22,duration:a=.34,delay:n=0}={}){this._tone({freq:s,duration:a,type:"sine",gain:e,attack:.007,delay:n}),this._tone({freq:s*2,duration:Math.min(.065,a*.25),type:"triangle",gain:e*.24,attack:.003,delay:n})}_whoosh({duration:s=.19,gain:e=.095,startFreq:a=280,endFreq:n=1400,delay:i=0}={}){this._noise({duration:s,gain:e,filterType:"bandpass",freq:a,endFreq:n,q:1.35,attack:s*.45,delay:i})}carouselTick(){this._noise({duration:.024,gain:.085,filterType:"bandpass",freq:V(1180,.04),endFreq:V(760,.04),q:1.9,attack:.002}),this._tone({freq:V(165,.04),endFreq:V(84,.04),duration:.027,type:"sine",gain:.105,attack:.002})}tap(s=0){if(s>0){this._tone({freq:V(255,.04),endFreq:V(335,.04),duration:.056,type:"sine",gain:.12,attack:.004}),this._noise({duration:.016,gain:.06,freq:V(1050,.04),q:1.8});return}if(s<0){this._tone({freq:V(250,.04),endFreq:V(168,.04),duration:.058,type:"sine",gain:.105,attack:.004});return}this._tone({freq:V(275,.04),endFreq:V(145,.04),duration:.048,type:"sine",gain:.115,attack:.003}),this._noise({duration:.015,gain:.065,freq:V(960,.04),q:1.7})}stamp(){this._noise({duration:.022,gain:.085,freq:920,endFreq:540,q:1.5}),this._tone({freq:185,endFreq:95,duration:.038,type:"sine",gain:.11,attack:.003}),this._marimbaNote(880,{gain:.11,duration:.19,delay:.02}),this._marimbaNote(1318.5,{gain:.075,duration:.22,delay:.045})}pop(){this._tone({freq:V(310,.04),endFreq:V(510,.04),duration:.068,type:"sine",gain:.11,attack:.005})}wheelTick(){this.carouselTick()}lockIn(){this._tone({freq:293.66,endFreq:392,duration:.07,type:"sine",gain:.14,attack:.005}),this._marimbaNote(523.25,{gain:.17,duration:.15,delay:.045})}tick(s=!1){if(s){this.heartbeat();return}this._noise({duration:.018,gain:.075,freq:V(1420,.03),q:2.2}),this._tone({freq:V(320,.03),endFreq:190,duration:.03,type:"sine",gain:.08,attack:.002})}heartbeat(){const s=Date.now();this._urgentStep=s-this._lastUrgentTs>2200?0:Math.min(4,this._urgentStep+1),this._lastUrgentTs=s;const e=1+this._urgentStep*.07;this._tone({freq:102*e,endFreq:60,duration:.12,type:"sine",gain:Math.min(.24,.17*e),attack:.008,cutoff:320}),this._noise({duration:.02,gain:Math.min(.12,.085*e),freq:1520,q:2.4,attack:.002}),this._tone({freq:460*e,endFreq:280,duration:.032,type:"triangle",gain:.08,attack:.003})}buzzer(){this._tone({freq:168,endFreq:96,duration:.09,type:"sine",gain:.24,attack:.004}),this._marimbaNote(587.33,{gain:.24,duration:.18,delay:.01}),this._marimbaNote(880,{gain:.22,duration:.26,delay:.06})}lifeline(){[523.25,587.33,783.99,1046.5].forEach((e,a)=>{this._marimbaNote(e,{gain:.17,duration:.24,delay:a*.048})})}match(){[523.25,659.25,783.99,1046.5].forEach((e,a)=>{this._marimbaNote(e,{gain:a===0?.24:.2,duration:.34+a*.04,delay:a*.052})})}mismatch(){this._tone({freq:154,endFreq:92,duration:.15,type:"sine",gain:.25,attack:.008,cutoff:420}),this._tone({freq:118,endFreq:74,duration:.19,type:"sine",gain:.21,attack:.01,delay:.085,cutoff:340}),this._noise({duration:.035,gain:.07,filterType:"lowpass",freq:380,q:.8})}joined(){this._whoosh({duration:.17,gain:.09,startFreq:300,endFreq:1350}),this._marimbaNote(587.33,{gain:.21,duration:.28,delay:.065}),this._marimbaNote(880,{gain:.23,duration:.38,delay:.135})}fanfare(){this._whoosh({duration:.24,gain:.11,startFreq:240,endFreq:1650});const s=[523.25,659.25,783.99,987.77,1174.66];s.forEach((e,a)=>{this._marimbaNote(e,{gain:a===s.length-1?.24:.2,duration:.42+a*.06,delay:.09+a*.068})}),this._tone({freq:261.63,duration:.65,type:"sine",gain:.14,attack:.03,delay:.14})}}const b=new Hi,hs=`${F}room_session_v1`,Gi=10800*1e3;function Fi(t){try{sessionStorage.setItem(hs,JSON.stringify({...t,savedAt:Date.now()}))}catch{}}function ji(){try{const t=JSON.parse(sessionStorage.getItem(hs)||"null");if(t!=null&&t.peer&&(t!=null&&t.state)&&Date.now()-t.savedAt<Gi)return t}catch{}return null}function fe(){try{sessionStorage.removeItem(hs)}catch{}}const Ki=/^#[0-9a-fA-F]{6}$/,ut=(t,s)=>typeof t=="boolean"?t:s,mt=(t,s={})=>t&&typeof t=="object"&&!Array.isArray(t)?t:s,ie=(t,s=[])=>Array.isArray(t)?t.slice(0,12).map(e=>x(e,140)):s;function Wi(t,s=[]){return Array.isArray(t)?t.slice(0,15).map(e=>({id:x(e==null?void 0:e.id,48),name:x((e==null?void 0:e.name)||"متفرّج",18),display:!!(e!=null&&e.display)})):s}function z(t,s=0,e=0,a=1e6){const n=Number(t);return Number.isFinite(n)?Math.max(e,Math.min(a,Math.round(n))):s}function nt(t,s=[]){return Array.isArray(t)?t.slice(0,12).map((e,a)=>{var n,i,o;return{id:x((e==null?void 0:e.id)||`p-${a}`,48),name:x((e==null?void 0:e.name)||`لاعب ${a+1}`,18)||`لاعب ${a+1}`,color:Ki.test(String((e==null?void 0:e.color)||""))?e.color:"#F43F5E",isHost:!!(e!=null&&e.isHost),team:(e==null?void 0:e.team)==="gold"?"gold":"red",hearts:z(e==null?void 0:e.hearts,3,0,5),eliminated:!!(e!=null&&e.eliminated),lifelines:{fifty:((n=e==null?void 0:e.lifelines)==null?void 0:n.fifty)!==!1,time:((i=e==null?void 0:e.lifelines)==null?void 0:i.time)!==!1,double:((o=e==null?void 0:e.lifelines)==null?void 0:o.double)!==!1},vipSlotId:e!=null&&e.vipSlotId?x(e.vipSlotId,24):null,vipLabel:e!=null&&e.vipLabel?x(e.vipLabel,28):null,score:z(e==null?void 0:e.score,0,0,1e6),streak:z(e==null?void 0:e.streak,0,0,200),bestStreak:z(e==null?void 0:e.bestStreak,0,0,200),correctCount:z(e==null?void 0:e.correctCount,0,0,200),clutchCount:z(e==null?void 0:e.clutchCount,0,0,200),totalSpeedMs:z(e==null?void 0:e.totalSpeedMs,0,0,1e7),speedSamples:z(e==null?void 0:e.speedSamples,0,0,200),spotlightCount:z(e==null?void 0:e.spotlightCount,0,0,200)}}):s}function Hs(t){return Array.isArray(t)?t.slice(0,40).map((s,e)=>Ta(s,e)):[]}function Ie(t){if(!t||typeof t!="object")return null;const s={};if(t.perPlayer&&typeof t.perPlayer=="object")for(const[a,n]of Object.entries(t.perPlayer).slice(0,16))s[x(a,48)]={value:x((n==null?void 0:n.value)??"",140),label:x((n==null?void 0:n.label)??"لم يجب",140),won:!!(n!=null&&n.won),earned:z(n==null?void 0:n.earned,0,0,1e4),penalty:z(n==null?void 0:n.penalty,0,0,1e4),doubled:!!(n!=null&&n.doubled),lostHeart:!!(n!=null&&n.lostHeart),eliminated:!!(n!=null&&n.eliminated)};const e={};if(t.tally&&typeof t.tally=="object")for(const[a,n]of Object.entries(t.tally).slice(0,16))e[x(a,140)]=z(n,0,0,50);return{question:x(t.question||"",260),type:K(Ma,t.type,"trivia"),cat:x(t.cat||"",24),wildcard:K(["double","lightning"],t.wildcard,null),tally:e,compatMatched:!!t.compatMatched,winningKey:Array.isArray(t.winningKey)?t.winningKey.slice(0,16).map(a=>x(a,140)):x(t.winningKey??"",140),headline:x(t.headline||"",180),perPlayer:s}}const Ui=[10,7,5],Qi=3;function za(t){var s,e;return t.screen==="summary"?!0:t.screen!=="play"?!1:!!(t.isSpy&&((s=t.spyState)==null?void 0:s.phase)==="result"||t.isTaboo&&((e=t.tabooState)==null?void 0:e.phase)==="done")}const Gs=(t,s,e)=>t.map(a=>{const n=a.team==="gold"?e:s,i=a.team==="gold"?s:e;return[a,n>i?7:n<i?3:5]});function Yi(t){var a,n,i,o;const s=t.players;if(t.isSpy){const r=new Set(((a=t.spyState)==null?void 0:a.spyIds)||[]),l=((n=t.spyState)==null?void 0:n.winner)==="spy";return s.map(c=>[c,r.has(c.id)===l?l?10:7:2])}if(t.isTaboo)return Gs(s,((i=t.tabooState)==null?void 0:i.redScore)||0,((o=t.tabooState)==null?void 0:o.goldScore)||0);if(t.gameMode==="teams"){const r=l=>s.filter(c=>c.team==="gold"==(l==="gold")).reduce((c,p)=>c+(p.score||0),0);return Gs(s,r("red"),r("gold"))}const e=r=>(t.gameMode==="survival"&&r.eliminated?0:1e9)+(r.score||0);return s.map(r=>{const l=s.filter(c=>e(c)>e(r)).length;return[r,r.score>0?Ui[l]??Qi:0]})}const qi=()=>({games:0,scores:{},pending:!1,over:!1});function Xi(t){var e;const s=t.tournament;if(!s||s.over)return null;if(za(t)){if(!s.pending)return null;const a={...s.scores};for(const[n,i]of Yi(t))a[n.id]={name:n.name,points:(((e=a[n.id])==null?void 0:e.points)||0)+i,last:i};return{...s,games:s.games+1,scores:a,pending:!1}}return t.screen==="play"&&!s.pending?{...s,pending:!0}:null}function Ji(t){return Object.values((t==null?void 0:t.scores)||{}).sort((s,e)=>e.points-s.points)}function Zi(t){if(!t||typeof t!="object")return null;const s=a=>Math.max(0,Math.min(1e5,Math.round(Number(a)||0))),e={};for(const[a,n]of Object.entries(t.scores||{}).slice(0,24))e[String(a).slice(0,48)]={name:String((n==null?void 0:n.name)||"").slice(0,18),points:s(n==null?void 0:n.points),last:s(n==null?void 0:n.last)};return{games:s(t.games),scores:e,pending:!!t.pending,over:!!t.over}}/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const to=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const po=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uo=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bo=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const go=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const So=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wo=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ko=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xo=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mo=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const To=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Co=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eo=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Io=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ao=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lo=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _o=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zo=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=[["polygon",{points:"5 4 15 12 5 20 5 4"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ro=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oo=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Do=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const No=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vo=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bo=[["path",{d:"M7 10v12"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ho=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Go=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fo=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ko=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wo=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uo=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qo=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yo=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],qo={flame:vo,sparkles:No,trophy:Ho,users:Fo,smartphone:Oo,landmark:wo,moon:xo,globe:$o,award:so,film:go,cpu:mo,compass:po,brain:io,zap:Yo,crown:ho,copy:uo,check:lo,share:_o,volumeOn:jo,volumeOff:Ko,arrowLeft:to,clock:co,replay:Eo,plus:To,send:Ao,wifi:Uo,wifiOff:Wo,lock:ko,eye:fo,skull:Ro,target:Vo,smile:Do,close:Qo,refresh:Co,heart:So,shield:zo,download:bo,scissors:Io,bell:no,palette:Mo,chart:ro,calendar:oo,wheel:yo,ban:ao,skip:Po,thumbsUp:Bo,userCheck:Go,swap:eo,settings:Lo};function u(t,s=18,e=2.1,a=""){const n=qo[t];if(!n)return"";const i=n.map(([o,r])=>{const l=Object.entries(r).map(([c,p])=>`${c}="${p}"`).join(" ");return`<${o} ${l} />`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" class="${a}" aria-hidden="true">${i}</svg>`}const Jt=[{id:"fire",label:"نار",icon:"flame",color:"#F43F5E"},{id:"laugh",label:"هههه",icon:"smile",color:"#38BDF8"},{id:"crown",label:"أسطورة",icon:"crown",color:"#FBBF24"},{id:"target",label:"بالصميم",icon:"target",color:"#10B981"},{id:"skull",label:"قوية",icon:"skull",color:"#A855F7"},{id:"clap",label:"كفو",icon:"thumbsUp",color:"#FB923C"}];let Pt=[],oe=null;function E(t,s="default"){const e=document.getElementById("toast-root");if(!e)return;e.replaceChildren();const a=document.createElement("div");a.className=`toast ${s==="gold"?"is-gold":""} ${s==="error"?"is-error":""}`,a.textContent=t,e.appendChild(a),setTimeout(()=>{a.classList.add("is-leaving"),setTimeout(()=>a.remove(),220)},Math.min(6e3,2200+String(t).length*35))}function ys(t,s=""){const e=document.getElementById("reactions-layer"),a=Jt.find(i=>i.id===t);if(!e||!a)return;const n=document.createElement("div");n.className="floating-reaction",n.style.left=`${16+Math.random()*68}%`,n.style.borderColor=a.color,n.innerHTML=`
    <span style="color:${a.color};display:grid;place-items:center">${u(a.icon,17,2.3)}</span>
    <span>${h(s?`${s}: ${a.label}`:a.label)}</span>
  `,e.appendChild(n),setTimeout(()=>n.remove(),1850)}function j(t=44){if(document.documentElement.dataset.reducedMotion==="true")return;const s=document.getElementById("fx-canvas");if(!s)return;const e=s.getContext("2d"),a=Math.min(window.devicePixelRatio||1,2);s.width=window.innerWidth*a,s.height=window.innerHeight*a,e.setTransform(a,0,0,a,0,0);const n=["#F43F5E","#FBBF24","#10B981","#F4F4F7","#A855F7"],i=window.innerWidth/2,o=window.innerHeight*.34;for(let r=0;r<t;r++){const l=Math.PI*2*r/t+(Math.random()-.5)*.45,c=2.8+Math.random()*5.6;Pt.push({x:i,y:o,vx:Math.cos(l)*c,vy:Math.sin(l)*c-2.6,size:4+Math.random()*5,color:n[r%n.length],life:1,decay:.015+Math.random()*.012,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*.2})}if(!oe){const r=()=>{e.clearRect(0,0,window.innerWidth,window.innerHeight),Pt=Pt.filter(l=>l.life>.02);for(const l of Pt)l.x+=l.vx,l.y+=l.vy,l.vy+=.14,l.rot+=l.vrot,l.life-=l.decay,e.save(),e.globalAlpha=Math.max(0,l.life),e.translate(l.x,l.y),e.rotate(l.rot),e.fillStyle=l.color,e.fillRect(-l.size/2,-l.size/2,l.size,l.size*.6),e.restore();Pt.length>0?oe=requestAnimationFrame(r):(e.clearRect(0,0,window.innerWidth,window.innerHeight),oe=null)};oe=requestAnimationFrame(r)}}function Pa(t,s){var e;document.documentElement.dataset.reducedMotion!=="true"&&((e=document.querySelector(".wheel-spinner"))==null||e.animate([{transform:`rotate(${t}deg)`},{transform:`rotate(${s}deg)`}],{duration:3350,easing:"cubic-bezier(0.14, 0.82, 0.2, 1)"}))}function h(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Q(t,s="#F43F5E"){return/^#[0-9a-fA-F]{6}$/.test(String(t||""))?t:s}const Xo=new Set(["START_MATCH","NEXT_ROUND","REVEAL_SYNC","ANSWER_COUNT","BUZZ_LOCKED","BUZZ_REOPEN","LIFELINE_RESULT","EXTEND_TIME","OPEN_VOTE_SYNC","CUSTOM_Q","MATCH_SNAPSHOT","HOST_STATE_RESTORE","HOST_MIGRATED"]),Ra=(t,s)=>typeof t.roundIndex=="number"&&t.roundIndex!==s.currentIndex,Rt=(t,s)=>s.screen==="play"&&s.phase==="question"&&!Ra(t,s);function Jo(t){const s={KICKED(e){t.onKicked(x(e.reason,120)||"تعذر الدخول للغرفة")},SPECTATOR_MODE(e){d.setState({isSpectator:!!e.isSpectator}),e.isSpectator&&E("انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)","gold")},HOST_STATE_RESTORE(e){t.onHostStateRestore(e)},HOST_MIGRATED(e,a){var c;const n=x(e.newHostId,48),i=x(e.removedPlayerId,48);if(!n)return;const o=n===a.myId||n===I.myPeerId;o?I.role="host":a.role==="host"&&(I.role="guest");const r=a.players.filter(p=>!i||p.id!==i).map(p=>({...p,isHost:p.id===n})),l=((c=r.find(p=>p.id===n))==null?void 0:c.name)||"قائد جديد";d.setState({role:o?"host":"guest",players:r}),b.joined(),E(o?"أصبحت أنت قائد الغرفة الآن! 👑":`انتقلت قيادة الغرفة إلى ${l} 👑`,"gold")},BUZZ_LOCKED(e,a){if(!Rt(e,a))return;const n=x(e.holderId,48),i=x(e.holderName,18),o=ie(e.lockedOut,a.buzzerLockedOut),r=z(e.remainingMs,7e3,1e3,15e3);b.buzzer(),d.setState({buzzerHolder:n,buzzerLockedOut:o,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+r}),E(n===a.myId?"🔔 الجرس لك! أجب خلال 7 ثوانٍ!":`🔔 ${i} ضغط الجرس أولاً!`,"gold")},BUZZ_REOPEN(e,a){if(!Rt(e,a))return;const n=ie(e.lockedOut),i=a.buzzerPausedAt?Math.max(0,Date.now()-a.buzzerPausedAt):0;b.mismatch(),d.setState({buzzerHolder:null,buzzerDeadline:0,buzzerPausedAt:0,roundStartedAt:(a.roundStartedAt||Date.now())+i,buzzerLockedOut:n,buzzerPenalties:mt(e.penalties,a.buzzerPenalties)}),E(e.left?"خرج حامل الجرس — الجرس مفتوح للبقية الآن 🔔":"إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔",e.left?"gold":"error")},TABOO_SYNC(e,a){const n=z(e.turnDurationSec,60,20,180),i=z(e.timeLeft,n,0,n),o=["ready","turn","turn_end","done"].includes(e.phase)?e.phase:"ready";o!=="turn"&&t.onTabooTimerStop();const r=e.card&&typeof e.card=="object"?{word:x(e.card.word||"",60),forbidden:Array.isArray(e.card.forbidden)?e.card.forbidden.slice(0,8).map(l=>x(l,40)):[]}:null;d.setState({screen:"play",isTaboo:!0,isSpectator:ut(e.isSpectator,a.isSpectator),players:nt(e.players,a.players),tabooState:{phase:o,roundNum:z(e.roundNum,1,1,20),totalRounds:z(e.totalRounds,4,1,20),activeTeam:e.activeTeam==="gold"?"gold":"red",describerId:x(e.describerId,48),describerName:x(e.describerName,18),redScore:z(e.redScore,0,0,500),goldScore:z(e.goldScore,0,0,500),turnHits:z(e.turnHits,0,0,100),turnFaults:z(e.turnFaults,0,0,100),turnSkips:z(e.turnSkips,0,0,100),turnDurationSec:n,turnStartedAt:Date.now()-(n-i)*1e3,timeLeft:i,cards:r?[r]:[],cardIndex:0,canSeeCard:!!e.canSeeCard,isDescriber:!!e.isDescriber}}),o==="turn"&&t.onGuestTabooTimerStart(),o==="done"&&(b.fanfare(),j(55))},VIP_WHEEL_SPIN(e,a){var r;b.wheelTick();const n=Number((r=a.vipWheelState)==null?void 0:r.angle)||0,i=z(e.angle,0,0,1e9),o=!!e.spinning;d.setState({showVipWheel:!0,vipWheelState:{...a.vipWheelState,spinning:o,angle:i,targetPlayer:e.targetPlayer?x(e.targetPlayer,18):null,segment:e.segment||null,prompt:x(e.prompt,240)}}),o&&Pa(n,i)},TOURNEY(e,a){var i,o;const n=!!((i=e.tournament)!=null&&i.over)&&!((o=a.tournament)!=null&&o.over);d.setState({tournament:Zi(e.tournament)}),n&&(b.fanfare(),j(90))},LOBBY_SYNC(e,a){t.onSpyTimerStop(),t.onTabooTimerStop(),t.stopTimer();const n=nt(e.players,a.players),i=n.some(o=>o.id===a.myId);d.setState({screen:a.screen==="summary"||a.screen==="play"?"lobby":a.screen,players:n,spectators:Wi(e.spectators,a.spectators),isSpectator:i?!1:a.isSpectator,selectedCats:Array.isArray(e.selectedCats)?e.selectedCats.slice(0,15).map(o=>x(o,24)):a.selectedCats,gameMode:K(pe,e.gameMode,a.gameMode),difficulty:K(xa,e.difficulty,a.difficulty),customTimerSec:z(e.customTimerSec,a.customTimerSec,0,60),vipVibe:x(e.vipVibe||a.vipVibe,24),vipMode:e.vipMode==="compat"?"compat":"classic",isVip:ut(e.isVip,a.isVip),isKids:ut(e.isKids,a.isKids),kidsCat:x(e.kidsCat||a.kidsCat,24),isEnglish:ut(e.isEnglish,a.isEnglish),engCat:x(e.engCat||a.engCat,24),isMostLikely:ut(e.isMostLikely,a.isMostLikely),mostLikelyCat:x(e.mostLikelyCat||a.mostLikelyCat,24),isTaboo:ut(e.isTaboo,a.isTaboo),tabooCat:x(e.tabooCat||a.tabooCat,24),tabooDurationSec:z(e.tabooDurationSec,a.tabooDurationSec,30,120),isSpy:ut(e.isSpy,a.isSpy),spyCat:x(e.spyCat||a.spyCat,24),spyDurationSec:z(e.spyDurationSec,a.spyDurationSec,60,600),roundCount:z(e.roundCount,a.roundCount,5,25),maxPlayers:z(e.maxPlayers,a.maxPlayers,1,10),connected:!0})},MATCH_SNAPSHOT(e,a){const n=z(e.roundDurationSec,15,5,120),i=z(e.remainingSec,n,0,n),o=nt(e.players,a.players),r=Hs(e.deck),l=x(e.matchId,32),c=l===a.matchId,p=e.buzzerHolder?x(e.buzzerHolder,48):null,y={matchId:l,players:o,deck:r,isSpectator:!!e.isSpectator,gameMode:K(pe,e.gameMode,a.gameMode),customTimerSec:z(e.customTimerSec,0,0,60),isVip:!!e.isVip,vipMode:e.isCompat?"compat":"classic",isKids:!!e.isKids,isEnglish:!!e.isEnglish,isMostLikely:!!e.isMostLikely,isSpy:!1,isTaboo:!1,currentIndex:z(e.currentIndex,0,0,40),phase:e.phase==="reveal"?"reveal":"question",roundStartedAt:Date.now()-(n-i)*1e3,roundDurationSec:n,timeLeft:i,answers:mt(e.answers),openVotes:mt(e.openVotes),personalDoubles:mt(e.personalDoubles),fiftyEliminated:ie(e.fiftyEliminated),customCountByPlayer:{...a.customCountByPlayer,[a.myId]:z(e.customUsed,0,0,3)},buzzerHolder:p,buzzerLockedOut:ie(e.buzzerLockedOut),buzzerPenalties:mt(e.buzzerPenalties),buzzerPausedAt:p?Date.now():0,buzzerDeadline:p?Date.now()+z(e.buzzerRemainingMs,1e3,0,15e3):0,lastRoundResult:Ie(e.lastRoundResult),history:(Array.isArray(e.history)?e.history.slice(-40):[]).map(Ie).filter(Boolean),statsRecorded:c?a.statsRecorded:!1,lastMatchRewards:c?a.lastMatchRewards:null,connected:!0};if(I.hasServerMatch=!0,e.finished){t.stopTimer(),d.state={...d.state,...y},d.recordMatchCompletion(),d.setState({screen:"summary"});return}d.setState({...y,screen:"play"}),y.phase==="question"?t.startTimer():t.stopTimer()},SPY_ROLE(e,a){b.joined();const n=z(e.durationSec,180,5,600),i=nt(e.players,a.players),o=typeof e.isSpectator=="boolean"?e.isSpectator:!i.some(r=>r.id===a.myId);d.setState({screen:"play",isSpy:!0,isSpectator:o,players:i,spyState:{phase:"discuss",categoryLabel:x(e.categoryLabel,40),starterQuestion:x(e.starterQuestion,160),myIsSpy:!!e.isSpy,myWord:e.isSpy?"":x(e.word,60),cardVisible:!1,durationSec:n,startedAt:Date.now(),timeLeft:n,votes:{},spyIds:[],guessOptions:[],secretWord:"",winner:null,resultHeadline:""}}),t.onGuestSpyTimerStart()},SPY_STATE(e,a){const n=a.spyState||{},i=["discuss","vote","spy_guess","result"].includes(e.phase)?e.phase:n.phase;i==="result"&&n.phase&&n.phase!=="result"&&t.onSpyResult(e.winner==="spy"?"spy":"crew",n),i!=="discuss"&&t.onSpyTimerStop();const o={};if(e.votes&&typeof e.votes=="object")for(const[r,l]of Object.entries(e.votes).slice(0,14))o[x(r,48)]=x(l,48);d.setState({spyState:{...n,phase:i,votes:o,spyIds:Array.isArray(e.spyIds)?e.spyIds.slice(0,4).map(r=>x(r,48)):n.spyIds||[],guessOptions:Array.isArray(e.guessOptions)?e.guessOptions.slice(0,8).map(r=>x(r,60)):n.guessOptions||[],secretWord:i==="result"?x(e.secretWord,60):"",winner:["crew","spy"].includes(e.winner)?e.winner:null,resultHeadline:x(e.resultHeadline,160)}}),i==="result"?(b.match(),j(50)):(i==="vote"||i==="spy_guess")&&b.pop()},START_MATCH(e,a){b.joined();const n=nt(e.players,a.players),i=!n.some(o=>o.id===a.myId);d.setState({players:n,isSpectator:i,gameMode:K(pe,e.gameMode,a.gameMode),customTimerSec:z(e.customTimerSec,a.customTimerSec,0,60)}),d.startMatch(Hs(e.deck),x(e.matchId,32)),I.hasServerMatch=!0,t.startTimer()},LIFELINE_RESULT(e,a){if(!Rt(e,a))return;const n=String(e.kind||""),i=x(e.playerId,48),o=a.players.map(r=>r.id===i?{...r,lifelines:{...r.lifelines,[n]:!1}}:r);if(n==="fifty"&&i===a.myId&&Array.isArray(e.eliminated)){const r=e.eliminated.slice(0,2).map(l=>x(l,140));d.setState({players:o,fiftyEliminated:r}),b.pop(),E("50:50 — تم حذف إجابتين خاطئتين!","gold")}else if(n==="double"){const r={...a.personalDoubles,[i]:!0};if(i===a.myId)d.setState({players:o,personalDoubles:r}),b.pop(),E("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold");else{d.state={...d.state,players:o,personalDoubles:r};const l=x(e.byName,18);l&&E(`${l} فعّل بطاقة التدبيل ×2!`,"gold")}}},EXTEND_TIME(e,a){if(!Rt(e,a))return;const n=z(e.addedSec,10,1,15),i=x(e.playerId,48),o=i?a.players.map(p=>p.id===i?{...p,lifelines:{...p.lifelines,time:!1}}:p):a.players,r=(a.roundDurationSec||15)+n,l=(a.timeLeft||0)+n;if(i===a.myId)d.setState({players:o,roundDurationSec:r,timeLeft:l});else{d.state={...d.state,players:o,roundDurationSec:r,timeLeft:l};const p=document.getElementById("hud-timer-value");p&&(p.textContent=`${l}ث`)}b.pop();const c=x(e.byName,18);E(c?`${c} مدّد وقت الجولة +${n}ث!`:`تم تمديد وقت الجولة +${n}ث!`,"gold")},ANSWER_COUNT(e,a){if(Ra(e,a))return;const n={...a.answers};for(const i of Array.isArray(e.answeredIds)?e.answeredIds.slice(0,12):[]){const o=x(i,48);o&&!n[o]&&(n[o]={value:"__locked__",timeMs:0})}d.state={...d.state,answers:n},t.patchAnswerProgress()},REVEAL_SYNC(e,a){var i,o;if(!Rt(e,a))return;t.stopTimer();const n=Ie(e.result);d.setState({phase:"reveal",players:nt(e.players,a.players),answers:mt(e.answers),buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,lastRoundResult:n,history:n?[...a.history,n]:a.history}),t.celebrateReveal(!!((o=(i=n==null?void 0:n.perPlayer)==null?void 0:i[a.myId])!=null&&o.won))},OPEN_VOTE_SYNC(e,a){b.pop(),d.setState({openVotes:mt(e.openVotes,a.openVotes),players:nt(e.players,a.players)})},NEXT_ROUND(e,a){if(e.finished){t.stopTimer(),e.players&&(d.state={...d.state,players:nt(e.players,a.players)}),d.finishMatch(),b.fanfare(),j(60);return}if(typeof e.currentIndex=="number"&&e.currentIndex<=a.currentIndex)return;const n=e.tieBreakerQuestion?Ta(e.tieBreakerQuestion,a.deck.length):null,{continued:i}=d.nextRound(n);i?(b.tap(),n&&E("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),t.startTimer()):(t.stopTimer(),b.match(),j(60))},CUSTOM_Q(e){const a=x(e.author,18);d.injectCustomQuestion(x(e.text,140),a),b.pop(),E(`${a} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold")},REACTION(e){b.pop(),ys(e.reactionId,e.senderName)}};return(e,a,n)=>{Xo.has(e)&&n!=="server"||Object.hasOwn(s,e)&&s[e](a,d.state)}}const Zo=["players","spectators","selectedCats","gameMode","difficulty","customTimerSec","roundCount","maxPlayers","isVip","vipVibe","vipMode","isKids","kidsCat","isEnglish","engCat","isMostLikely","mostLikelyCat","isTaboo","tabooCat","tabooDurationSec","isSpy","spyCat","spyDurationSec"];function bs(){I.broadcast("TOURNEY",{tournament:d.state.tournament})}function tt(){const t=d.state;bs(),t.role==="host"&&t.screen==="lobby"&&(I.hasServerMatch||I.hostStateStored)&&I.endMatch(),I.broadcast("LOBBY_SYNC",Object.fromEntries(Zo.map(s=>[s,t[s]])))}function fs(){const t=d.state;t.screen==="lobby"&&t.role==="host"&&tt()}const tr=700;function er(t){const s=new Map;function e(r,l,c){const p=Date.now();if(p-(s.get(l)||0)<tr)return;s.set(l,p);const y=x(r.reactionId,24);b.pop(),ys(y,c),I.broadcast("REACTION",{reactionId:y,senderName:c},l)}function a(r,l){d.setState({spectators:[...(l.spectators||[]).filter(c=>c.id!==r.id),r]})}function n(r,l,c){c.isTaboo&&c.tabooState?t.onHostTabooSyncGuest(r,l):c.isSpy&&c.spyState&&t.onHostSpySyncGuest(r,l)}function i(r,l,c){const p=c.players.some(v=>v.id===l),y=c.screen!=="lobby";if(y&&p){n(l,!1,c);return}if(c.isVip&&!(c.vipInviteKey&&r.inviteKey===c.vipInviteKey)){I.kickGuest(l,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const m=!!r.display;if(y){const v=x(r.name,18)||"متفرّج";a({id:l,name:v,display:m},c),n(l,!0,c),E(`انضم ${v} كمتفرّج في الجمهور 👁️`,"gold");return}const f=x(r.name,18)||"ضيف";if(!p&&(m||c.players.length>=c.maxPlayers)){a({id:l,name:f,display:m},c),I.sendToGuest(l,"SPECTATOR_MODE",{isSpectator:!0}),tt(),E(m?"اتصلت شاشة العرض":`الغرفة ممتلئة — انضم ${f} كمتفرّج 👁️`,"gold");return}const M=c.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null,$=p?c.players.map(v=>v.id===l?{...v,name:f}:v):[...c.players,ct(l,f,c.players.length,!1,M)];d.setState({players:$,connected:$.length>1}),tt(),p||E(`انضم ${f} (${$.length}/${c.maxPlayers})`,"gold")}function o(r,l,c){const p=c.tabooState;if(!c.isTaboo||!p)return;const y=l.id===p.describerId,m=l.team!==p.activeTeam,f=x(r.kind,16);(f==="fault"?y||m:["correct","skip"].includes(f)&&y)&&t.onHostTabooAction(f)}return{forget:r=>s.delete(r),receive(r,l,c){const p=d.state;if(r==="JOIN_HELLO")return i(l,c,p);const y=p.players.find(f=>f.id===c),m=y?null:(p.spectators||[]).find(f=>f.id===c);if(r==="REACTION"&&(y||m))return e(l,c,y?y.name:`${m.name} (جمهور)`);!y||p.screen!=="play"||(r==="TABOO_ACTION"?o(l,y,p):r==="SPY_VOTE"&&p.isSpy?t.onHostSpyVote(c,x(l.targetId,48)):r==="SPY_GUESS"&&p.isSpy&&t.onHostSpyGuess(c,x(l.word,80)))}}}function sr(t){const s=Jo(t),e=er(t),a=n=>n.playMode==="online"&&n.screen!=="home";I.setHandlers({onRoleChange(n){d.setState({role:n})},onRoomLock(n){d.state.roomLocked!==n&&d.setState({roomLocked:n})},onTransferFailed(){E("هذا اللاعب غير متصل الآن — القيادة بقيت معك","error")},onHostGuestJoin(){b.joined()},onHostGuestLeave(n,i=!0){const o=d.state;if((o.spectators||[]).some(l=>l.id===n)){d.setState({spectators:o.spectators.filter(l=>l.id!==n)}),o.screen==="lobby"&&tt();return}const r=o.players.find(l=>l.id===n);if(r){if(o.screen!=="lobby"&&!i){E(`انقطع اتصال ${r.name} مؤقتاً — بانتظار عودته تلقائياً...`,"gold");return}e.forget(n),d.setState({players:o.players.filter(l=>l.id!==n)}),o.screen==="lobby"&&tt(),E(`خرج ${r.name} من الغرفة`,"error"),o.screen==="play"&&(o.isSpy?t.onHostSpyLeave(n):o.isTaboo&&t.onHostTabooLeave(n))}},onGuestConnected(n){b.joined();const i=d.state;d.setState({role:"guest",myId:n,connected:!0,connecting:!1,errorMsg:""}),i.isDisplay&&I.sendToServer("DISPLAY_MODE",{}),I.sendToHost("JOIN_HELLO",{id:n,display:!!i.isDisplay,name:i.isDisplay?"شاشة العرض":x(i.myName||"ضيف",18),inviteKey:i.isVip?i.vipInviteKey:""}),i.screen==="home"&&E(i.isVip?"تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!":"تم الاتصال بغرفة شلتنا!","gold")},onGuestDisconnected(n){t.stopTimer(),fe(),a(d.state)&&(d.setState({connected:!1,reconnecting:!1}),E(n||"انقطع الاتصال بالغرفة","error"))},onReconnecting(){a(d.state)&&d.setState({connected:!1,reconnecting:!0})},onReconnected(){const n=d.state;a(n)&&(d.setState({connected:!0,reconnecting:!1}),n.role==="host"&&n.screen==="lobby"&&!I.hasServerMatch&&tt(),E("تمت إعادة الاتصال بالغرفة بنجاح!","gold"))},onMessage({type:n,data:i},o){!i||typeof i!="object"||(d.state.role==="host"&&o!=="server"?e.receive(n,i,o):s(n,i,o))},onError(n){fe(),d.setState({reconnecting:!1,connecting:!1,errorMsg:n.message}),E(n.message,"error")}})}const ar=new Set(["timeLeft","startedAt","turnStartedAt","cardVisible","myIsSpy","myWord"]);let Ae="";function nr(t){if(t.playMode!=="online"||t.role!=="host"||t.screen!=="play"||!I.supportsHostBackup){t.screen!=="play"&&(Ae="");return}const s=t.isSpy&&t.spyState?"spy":t.isTaboo&&t.tabooState?"taboo":"";if(!s)return;const e=s==="spy"?t.spyState:t.tabooState,a=JSON.stringify(e,(o,r)=>ar.has(o)?void 0:r);if(a===Ae)return;const n=s==="spy"?e.startedAt:e.turnStartedAt;I.sendToServer("HOST_STATE",{kind:s,state:e,elapsedMs:n?Math.max(0,Date.now()-n):0})&&(Ae=a,I.hostStateStored=!0)}function ir(){d.subscribe(nr)}async function Oa(t,s=!1){if(!("serviceWorker"in navigator))return{ok:!1,failed:t.length};const e=await navigator.serviceWorker.ready;return new Promise(a=>{const n=new MessageChannel,i=setTimeout(()=>a({ok:!1,failed:t.length}),12e4);n.port1.onmessage=o=>{clearTimeout(i),a(o.data)},e.active.postMessage({type:"PRECACHE",current:s,urls:t.map(o=>new URL(o,location.href).href)},[n.port2])})}async function Da(){try{const t=await fetch("./build-files.json",{cache:"no-cache"});return t.ok?await Oa(["./","./index.html",...await t.json()],!0):{ok:!1,failed:1}}catch{return{ok:!1,failed:1}}}function Na(){return Oa([...Vn.map(Bn),`./data/english-bank.json?v=${encodeURIComponent(Hn)}`,...Object.values(ns).map(t=>t.src)])}let wt=null;function We(t){d.state.canInstallPwa=t,d.state.showSettingsModal&&d.setState({})}async function or(){if(wt){wt.prompt();try{await wt.userChoice}catch{}wt=null,We(!1)}}function rr(){if(window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),wt=t,We(!0)}),window.addEventListener("appinstalled",()=>{wt=null,We(!1),E("تم تثبيت شلتنا كتطبيق على جهازك!","gold")}),"serviceWorker"in navigator){if(Gn){navigator.serviceWorker.getRegistrations().then(t=>t.forEach(s=>s.unregister()));return}window.addEventListener("load",async()=>{try{(await navigator.serviceWorker.register("./sw.js")).update().catch(()=>{}),Da(),window.matchMedia("(display-mode: standalone)").matches&&setTimeout(Na,8e3)}catch{}})}}const Va=`${F}vibration`,lr={turn:25,lock:15,win:[30,50,60],miss:90},Ba=typeof navigator.vibrate=="function"&&window.matchMedia("(pointer: coarse)").matches;let kt=!0;try{kt=localStorage.getItem(Va)!=="0"}catch{}const Le=()=>kt;function Tt(t){if(!(!Ba||!kt))try{navigator.vibrate(lr[t])}catch{}}function cr(){kt=!kt;try{localStorage.setItem(Va,kt?"1":"0")}catch{}Tt("win")}let X=null,_e=!1,ge=!1;async function Ue(){if(!(!("wakeLock"in navigator)||_e)){if(!ge){X==null||X.release().catch(()=>{}),X=null;return}if(!(X||document.visibilityState!=="visible")){_e=!0;try{X=await navigator.wakeLock.request("screen"),X.addEventListener("release",()=>{X=null})}catch{}_e=!1,X&&!ge&&Ue()}}}function dr(){d.subscribe(t=>{const s=t.screen==="play"||t.screen==="lobby"&&t.playMode==="online";s!==ge&&(ge=s,Ue())}),document.addEventListener("visibilitychange",Ue)}const Ha=`${F}font_size`,ve=[{id:"normal",label:"عادي",scale:"100%"},{id:"large",label:"كبير",scale:"112.5%"},{id:"xlarge",label:"أكبر",scale:"125%"}];function Qe(){try{const t=localStorage.getItem(Ha);return ve.some(s=>s.id===t)?t:"normal"}catch{return"normal"}}function Ga(t=Qe()){const s=ve.find(e=>e.id===t)||ve[0];document.documentElement.style.fontSize=s.scale;try{localStorage.setItem(Ha,s.id)}catch{}}const pr=5e3;function Fa(t){return!(t.isSpy||t.isTaboo||t.isKids||t.isEnglish||t.isMostLikely||t.isVip||t.isDaily)}function ja(){return Promise.race([ma(d.state.selectedCats),new Promise(t=>setTimeout(t,pr))])}async function ur(){const t=d.state;t.isEnglish?await Ft():Fa(t)&&await ja()}function mr(){d.subscribe(t=>{t.screen==="lobby"&&t.role==="host"&&Fa(t)&&ma(t.selectedCats)})}function Ct(t,s=!1,e=""){const a=new URL(window.location.href);return["vip","vipRoom","room"].forEach(n=>a.searchParams.delete(n)),s?a.searchParams.set("vipRoom",e):a.searchParams.set("room",t),a.toString()}async function Ut(t,s){try{await navigator.clipboard.writeText(t),E(s,"gold")}catch{E(`انسخه يدوياً: ${t}`)}}function Ka(t){window.open(`https://wa.me/?text=${encodeURIComponent(t)}`,"_blank","noopener")}function gs(){try{window.history.replaceState({},"",window.location.pathname)}catch{}}const hr=900,yr=1700,Fs=24,br=33,js=new WeakSet;function we(){var t;return document.documentElement.dataset.reducedMotion!=="true"&&!((t=window.matchMedia)!=null&&t.call(window,"(prefers-reduced-motion: reduce)").matches)}function fr(t,s){(t==null?void 0:t.type)==="trivia"&&we()?setTimeout(s,hr):s()}function gr(t){we()&&t.querySelectorAll("[data-count-from]").forEach(s=>{if(js.has(s))return;js.add(s);const e=Number(s.dataset.countFrom),a=Number(s.dataset.countTo);if(!Number.isFinite(e)||!Number.isFinite(a)||e===a)return;s.textContent=String(e);let n=0;setTimeout(function i(){n+=1,s.textContent=String(Math.round(e+(a-e)*n/Fs)),n<Fs&&setTimeout(i,br)},yr)})}const vr=600,$r=80;function Sr(){let t=null,s=null;const e=()=>{clearTimeout(t),s==null||s.classList.remove("rm-holding"),s=null};document.addEventListener("pointerdown",a=>{var i,o;const n=(o=(i=a.target).closest)==null?void 0:o.call(i,"[data-hold]");n&&(e(),s=n,n.classList.add("rm-holding"),t=setTimeout(()=>{e(),n.dataset.held="1",n.click()},vr))}),["pointerup","pointercancel"].forEach(a=>document.addEventListener(a,e)),document.addEventListener("contextmenu",a=>{var n,i;(i=(n=a.target).closest)!=null&&i.call(n,"[data-hold]")&&a.preventDefault()}),window.addEventListener("click",a=>{var i,o;const n=(o=(i=a.target).closest)==null?void 0:o.call(i,"[data-hold]");if(n){if(n.dataset.held==="1"||a.detail===0){delete n.dataset.held;return}a.preventDefault(),a.stopImmediatePropagation()}},!0)}function Wa(t,s,e){const a=document.createElement("div");return a.className=t,a.setAttribute("aria-hidden","true"),a.textContent=s,document.body.appendChild(a),setTimeout(()=>a.remove(),e),a}function wr(){window.addEventListener("click",e=>{var r,l;const a=(l=(r=e.target).closest)==null?void 0:l.call(r,'[data-action="taboo-act"]');if(!a||!we())return;if(a.dataset.kind==="fault"){Wa("rm-foul","ممنوع!",900);return}const n=document.querySelector(".taboo-card");if(!n)return;const i=n.getBoundingClientRect(),o=n.cloneNode(!0);o.className=`taboo-card rm-ghost ${a.dataset.kind==="correct"?"is-right":"is-left"}`,Object.assign(o.style,{left:`${i.left}px`,top:`${i.top}px`,width:`${i.width}px`,transform:""}),document.body.appendChild(o),setTimeout(()=>o.remove(),450)},!0);let t=null;const s=()=>{t&&(t.card.style.transform=""),t=null};document.addEventListener("pointerdown",e=>{var n,i;const a=(i=(n=e.target).closest)==null?void 0:i.call(n,".taboo-card:not(.rm-ghost)");a&&document.querySelector('[data-action="taboo-act"][data-kind="correct"]')&&(t={card:a,x:e.clientX,dx:0})}),document.addEventListener("pointermove",e=>{t&&(t.dx=e.clientX-t.x,t.card.style.transform=`translateX(${t.dx}px) rotate(${t.dx*.03}deg)`)}),document.addEventListener("pointerup",()=>{var a;if(!t)return;const{dx:e}=t;s(),Math.abs(e)>$r&&((a=document.querySelector(`[data-action="taboo-act"][data-kind="${e>0?"correct":"skip"}"]`))==null||a.click())}),document.addEventListener("pointercancel",s)}function kr(){["3","2","1"].forEach((t,s)=>setTimeout(()=>Wa("rm-countdown",t,480),s*500))}function xr(t,s,e){if(!we()||t.screen===s)return;t.screen==="play"&&(s==="lobby"||s==="home")&&t.currentIndex===0&&t.phase!=="reveal"&&!t.isSpy&&!t.isTaboo&&kr(),t.screen==="summary"&&s==="play"&&setTimeout(()=>e(60),1300)}function Mr(){Sr(),wr()}const re=[10,16,26,18,24,16,18,22,22,26],St=[1,1,1,2,2,4,4,4,5,5],Ks=[26,44,70,100,134,172,196,242,292,346],Tr=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];function ze(t,s){let e=0;for(let a=7;a>=0;a-=1)e=e<<1^(e>>>7)*285,e^=(s>>>a&1)*t;return e}function Cr(t,s){const e=new Array(s).fill(0);e[s-1]=1;let a=1;for(let i=0;i<s;i+=1){for(let o=0;o<s;o+=1)e[o]=ze(e[o],a)^(o+1<s?e[o+1]:0);a=ze(a,2)}const n=new Array(s).fill(0);for(const i of t){const o=i^n.shift();n.push(0),e.forEach((r,l)=>{n[l]^=ze(r,o)})}return n}function Er(t){const s=Ks.findIndex((m,f)=>{const M=(m-re[f]*St[f])*8;return 4+(f<9?8:16)+t.length*8<=M})+1;if(!s)return null;const e=s-1,a=Ks[e]-re[e]*St[e],n=[],i=(m,f)=>{for(let M=f-1;M>=0;M-=1)n.push(m>>>M&1)};i(4,4),i(t.length,s<10?8:16),t.forEach(m=>i(m,8)),i(0,Math.min(4,a*8-n.length)),i(0,(8-n.length%8)%8);const o=[];for(let m=0;m<n.length;m+=8)o.push(parseInt(n.slice(m,m+8).join(""),2));for(let m=236;o.length<a;m^=253)o.push(m);const r=Math.floor(a/St[e]),l=a%St[e],c=[];let p=0;for(let m=0;m<St[e];m+=1){const f=r+(m>=St[e]-l?1:0),M=o.slice(p,p+f);p+=f,c.push({data:M,ec:Cr(M,re[e])})}const y=[];for(let m=0;m<=r;m+=1)c.forEach(f=>{m<f.data.length&&y.push(f.data[m])});for(let m=0;m<re[e];m+=1)c.forEach(f=>y.push(f.ec[m]));return{version:s,codewords:y}}function Ir(t){const s=Er(Array.from(new TextEncoder().encode(t)));if(!s)return null;const{version:e,codewords:a}=s,n=e*4+17,i=Array.from({length:n},()=>new Array(n).fill(!1)),o=Array.from({length:n},()=>new Array(n).fill(!1)),r=($,v,k)=>{$<0||v<0||$>=n||v>=n||(i[v][$]=!!k,o[v][$]=!0)};for(let $=0;$<n;$+=1)r(6,$,$%2===0),r($,6,$%2===0);[[3,3],[n-4,3],[3,n-4]].forEach(([$,v])=>{for(let k=-4;k<=4;k+=1)for(let w=-4;w<=4;w+=1){const C=Math.max(Math.abs(w),Math.abs(k));r($+w,v+k,C!==2&&C!==4)}});const l=Tr[e-1],c=l.length-1;l.forEach(($,v)=>l.forEach((k,w)=>{if(!(v===0&&w===0||v===0&&w===c||v===c&&w===0))for(let C=-2;C<=2;C+=1)for(let S=-2;S<=2;S+=1)r($+S,k+C,Math.max(Math.abs(S),Math.abs(C))!==1)}));const p=0;let y=p;for(let $=0;$<10;$+=1)y=y<<1^(y>>>9)*1335;const m=(p<<10|y)^21522,f=($,v)=>$>>>v&1;for(let $=0;$<=5;$+=1)r(8,$,f(m,$));r(8,7,f(m,6)),r(8,8,f(m,7)),r(7,8,f(m,8));for(let $=9;$<15;$+=1)r(14-$,8,f(m,$));for(let $=0;$<8;$+=1)r(n-1-$,8,f(m,$));for(let $=8;$<15;$+=1)r(8,n-15+$,f(m,$));if(r(8,n-8,!0),e>=7){let $=e;for(let k=0;k<12;k+=1)$=$<<1^($>>>11)*7973;const v=e<<12|$;for(let k=0;k<18;k+=1){const w=n-11+k%3,C=Math.floor(k/3);r(w,C,f(v,k)),r(C,w,f(v,k))}}let M=0;for(let $=n-1;$>=1;$-=2){$===6&&($=5);for(let v=0;v<n;v+=1)for(let k=0;k<2;k+=1){const w=$-k,C=($+1&2)===0?n-1-v:v;if(o[C][w])continue;const S=M<a.length*8?a[M>>>3]>>>7-(M&7)&1:0;M+=1,i[C][w]=!!(S^((w+C)%2===0?1:0))}}return i}function Ua(t,s="رمز QR للانضمام"){const e=Ir(t);if(!e)return"";const a=4,n=e.length+a*2;let i="";return e.forEach((o,r)=>o.forEach((l,c)=>{l&&(i+=`M${c+a} ${r+a}h1v1h-1z`)})),`<svg class="bc-qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="${s}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${i}" fill="#000"/></svg>`}const Ws=new Map;function It({modeLabel:t="غرفة شلتنا",modeIcon:s="sparkles",pillClass:e="is-live",countText:a="",seenCount:n=0,isHost:i=!1,leaveAction:o="leave-room",leaveLabel:r="خروج"}={}){return`
    <div class="bc-lobby-head">
      <div class="bc-lobby-head-meta">
        <span class="pill ${e}">
          ${u(s,13)}
          <span>${h(t)}</span>
        </span>
        ${a?`<span class="pill is-live tabular"><span class="live-dot"></span><span dir="ltr">${h(a)}</span></span>`:""}
      </div>
      <div class="bc-lobby-head-actions">
        ${i&&n>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory" title="تصفير سجل الأسئلة المستخدمة">
            ${u("refresh",13)}
            <span>تصفير السجل</span>
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" data-action="${h(o)}">
          ${u("arrowLeft",14)}
          <span>${h(r)}</span>
        </button>
      </div>
    </div>
  `}function At({code:t="",techLabel:s="كود الغرفة",caption:e="أرسل الكود أو الرابط للشلة",isVip:a=!1,copyLinkAction:n="copy-link",copyLinkLabel:i="نسخ رابط الدعوة",copyCodeAction:o="copy-code",whatsappAction:r="share-whatsapp",whatsappLabel:l="إرسال واتساب"}={}){const c=String(t||"").slice(0,6).split(""),p=d.state,y=!a&&p.playMode==="online"&&p.role==="host";return`
    <div class="bc-boarding-pass">
      <div class="bc-bp-header">
        <span class="bc-tech-label">${h(s)}</span>
        <span class="bc-bp-caption">${h(e)}</span>
      </div>

      ${!a&&c.length?`
        <div class="bc-code-tiles" data-code-tiles="1" aria-label="كود الغرفة ${h(t)}">
          ${c.map((m,f)=>`<span class="bc-code-tile tabular" style="--digit-i:${f}">${h(m)}</span>`).join("")}
        </div>
      `:""}

      <button type="button" class="btn btn-gold bc-invite-toggle" data-action="toggle-invite" aria-expanded="${!!p.showInvite}">
        ${u("share",16)}
        <span>${p.showInvite?"إخفاء خيارات الدعوة":"ادعُ الشلة"}</span>
      </button>

      ${p.showInvite?`
      <div class="bc-invite-panel">
      ${(a?p.vipInviteKey:c.length)?`
        <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-qr" aria-expanded="${!!p.showQr}">
          <span>${p.showQr?"إخفاء رمز QR":"عرض رمز QR للمسح بالكاميرا"}</span>
        </button>
        ${p.showQr?Ua(Ct(t,a,p.vipInviteKey)):""}
      `:""}

      <div class="bc-bp-tear" aria-hidden="true"></div>

      ${y?`
        <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-room-lock" aria-pressed="${!!p.roomLocked}">
          <span>${p.roomLocked?"🔒 الغرفة مقفلة — اضغط للفتح":"🔓 قفل الغرفة أمام لاعبين جدد"}</span>
        </button>
      `:""}

      <div class="bc-invite-actions ${a?"is-two-col":""}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="${h(n)}">
          ${u("copy",14)}
          <span>${h(i)}</span>
        </button>
        ${a?"":`
          <button type="button" class="btn btn-ghost btn-sm" data-action="${h(o)}">
            ${u("check",14)}
            <span>نسخ الكود</span>
          </button>
        `}
        <button type="button" class="btn bc-btn-whatsapp btn-sm" data-action="${h(r)}">
          ${u("share",14)}
          <span>${h(l)}</span>
        </button>
      </div>
      </div>
      `:""}
    </div>
  `}function Lt({players:t=[],maxPlayers:s=6,myId:e="",isHost:a=!1,showCapacity:n=!0,capacityValues:i=[2,4,6,8,10],gameMode:o="classic",spectators:r=[],title:l="الشلة المتصلة",emptyText:c="بانتظار لاعب...",roleLabelFn:p=null,teamPillFn:y=null,allowTransferHost:m=!0}={}){const f=t.length,M=Math.max(f,Math.min(10,Number(s)||4)),$=Math.max(0,M-f);return`
    <div class="bc-roster-card">
      <div class="bc-roster-head">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="field-label" style="color:var(--text-primary)">${h(l)} (${f}/${s})</span>
        </div>
        ${a&&n?`
          <div class="bc-capacity-bar">
            <span class="bc-capacity-label">السعة:</span>
            <div class="bc-seg-track is-sand-thumb" data-seg-id="room-capacity" style="min-width:152px">
              <span class="bc-seg-thumb" aria-hidden="true"></span>
              ${i.map(v=>`
                <button
                  type="button"
                  class="bc-seg-opt tabular ${s===v?"is-active":""}"
                  data-action="select-max-players"
                  data-count="${v}"
                  title="الحد الأقصى للأجهزة"
                >${v}</button>
              `).join("")}
            </div>
          </div>
        `:""}
      </div>

      <div class="roster-grid">
        ${t.map((v,k)=>{const w=typeof p=="function"?p(v):{text:v.isHost?"قائد الغرفة":v.id===e?"أنت — متصل":"متصل",color:v.isHost?"var(--accent-gold-bright)":"var(--tint-green)"};return`
            <div class="roster-card ${v.isHost?"is-host":""}">
              <span class="player-dot" style="background:${Q(v.color)}">${k+1}</span>
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${h(v.name)}
                </div>
                <div style="font-size:0.71rem;color:${w.color}">
                  ${h(w.text)}
                </div>
              </div>
              ${typeof y=="function"?y(v):""}
              ${m&&a&&!v.isHost?`
                <button
                  type="button"
                  class="icon-btn"
                  data-action="transfer-host"
                  data-player="${h(v.id)}"
                  title="نقل القيادة إلى ${h(v.name)}"
                  aria-label="نقل القيادة إلى ${h(v.name)}"
                >${u("crown",13)}</button>
                <button
                  type="button"
                  class="icon-btn"
                  data-action="remove-player"
                  data-player="${h(v.id)}"
                  title="إخراج ${h(v.name)}"
                  aria-label="إخراج ${h(v.name)} من الغرفة"
                >${u("close",13)}</button>
              `:""}
            </div>
          `}).join("")}

        ${Array.from({length:$},(v,k)=>`
            <div class="roster-slot-empty" aria-hidden="true">
              <span class="roster-slot-idx">${String(f+k+1).padStart(2,"0")}</span>
              <span class="roster-slot-label">${h(c)}</span>
            </div>
          `).join("")}
      </div>

      ${r.length?`
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
          <span class="pill is-violet" style="padding:2px 8px;font-size:0.72rem">${u("eye",12)} <span>الجمهور (${r.length})</span></span>
          <span style="font-size:0.75rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${r.map(v=>h(v.name)).join(" • ")}
          </span>
        </div>
      `:""}
      ${o==="teams"&&a?'<span style="font-size:0.71rem;color:var(--text-muted)">اضغط شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>':""}
    </div>
  `}function B({id:t="seg",label:s="",options:e=[],activeValue:a,action:n="",dataAttr:i="value",editable:o=!0,sandThumb:r=!1}={}){return`
    <div class="bc-seg-block">
      ${s?`<span class="field-label">${h(s)}</span>`:""}
      <div class="bc-seg-track ${r?"is-sand-thumb":""}" data-seg-id="${h(t)}" role="radiogroup" aria-label="${h(s)}">
        <span class="bc-seg-thumb" aria-hidden="true"></span>
        ${e.map(l=>{const c=String(l.value)===String(a);return`
            <button
              type="button"
              role="radio"
              aria-checked="${c}"
              class="bc-seg-opt tabular ${c?"is-active":""}"
              data-action="${h(n)}"
              data-${h(i)}="${h(l.value)}"
              ${o?"":"disabled"}
            >
              ${l.icon?u(l.icon,13):""}
              <span>${h(l.label)}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function D({ctaHtml:t="",helperText:s="",screenLevel:e=!1}={}){return`
    <div class="bc-sticky-footer ${e?"is-screen-level":""}">
      <div class="bc-sticky-cta-row">
        ${t}
      </div>
      ${s?`<p class="bc-sticky-helper">${h(s)}</p>`:""}
    </div>
  `}function Qa(t=document){const s=document.documentElement.dataset.reducedMotion==="true";t.querySelectorAll(".bc-seg-track").forEach(a=>{const n=a.querySelector(".bc-seg-thumb"),i=a.querySelector(".bc-seg-opt.is-active");if(!n||!i){n&&(n.style.opacity="0");return}const o=a.dataset.segId||"",r=i.offsetLeft,l=i.offsetWidth;if(!l)return;const c=o?Ws.get(o):null;if(o&&Ws.set(o,{x:r,w:l}),n.style.opacity="1",!c||s||Math.abs(c.x-r)<1&&Math.abs(c.w-l)<1){J.set(n,{x:r,width:l});return}J.killTweensOf(n),J.fromTo(n,{x:c.x,width:c.w},{x:r,width:l,duration:.38,ease:"back.out(1.45)",overwrite:"auto"})})}function Us(){const t=document.querySelector('[data-code-tiles="1"]');t&&(t.classList.remove("is-copied"),t.offsetWidth,t.classList.add("is-copied"))}if(typeof window<"u"){let t=null;window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>Qa(document),90)},{passive:!0})}function Ar(t){const s=t.spyGateMode!=="online",e=Math.min(8,Math.max(3,t.spyPlayerCount||4));return`
    <div class="modal-backdrop" data-action="close-spy-gate-bg">
      <div class="modal-card mode-spy" role="dialog" aria-modal="true" aria-labelledby="spy-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="spy-badge-box" style="width:40px;height:40px;border-radius:12px">${u("eye",20,2.2)}</span>
            <div>
              <h3 id="spy-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:var(--tint-rose)">
                لعبة الجاسوس — الدخيل بالشلة
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-spy-gate" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${s?"is-active":""}"
            data-action="set-spy-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${s?"":"is-active"}"
            data-action="set-spy-gate-mode"
            data-mode="online"
          >
            ${u("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الكلمة السرية</span>
          <div class="bc-cat-grid is-compact-3">
            ${ha.map(a=>{const n=t.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"var(--tint-rose)":"var(--text-muted)"}">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${s?`
          <div class="bc-settings-pair">
            ${B({id:"spy-duration",label:"مدة النقاش",activeValue:t.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
            ${B({id:"spy-player-count",label:"اللاعبون (3–8)",activeValue:e,action:"select-spy-count",dataAttr:"count",sandThumb:!0,options:[3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
          </div>

          <div class="grid-2">
            ${Array.from({length:e},(a,n)=>`
              <div class="field">
                <label class="field-label" for="spy-p-${n}">لاعب ${n+1}</label>
                <input
                  id="spy-p-${n}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${h(t.localNames[n]||`لاعب ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-local">
            ${u("eye",18)}
            <span>وزّع البطاقات (${e}) ←</span>
          </button>
        `:`
          ${B({id:"spy-duration",label:"مدة النقاش والأسئلة",activeValue:t.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
          <div class="field">
            <label class="field-label" for="spy-host-name">اسمك داخل غرفة الجاسوس</label>
            <input
              id="spy-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اسمك باللعبة"
              value="${h(t.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-spy-room" ${t.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${t.connecting?"جاري فتح الغرفة...":"افتح غرفة الجاسوس ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Lr(t){const s=t.role==="host",e=t.players.length;return`
    <section class="screen mode-spy" aria-label="غرفة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md">
        ${It({modeLabel:"لعبة الجاسوس",modeIcon:"eye",pillClass:"is-crimson",countText:`${e} / ${t.maxPlayers}`,isHost:s})}

        ${At({code:t.roomCode,techLabel:"كود الغرفة",caption:"يلزم 3 لاعبين على الأقل للبدء"})}

        ${Lt({players:t.players,maxPlayers:t.maxPlayers,myId:t.myId,isHost:s,showCapacity:!0,capacityValues:[4,6,8,10],title:"المتواجدون الآن",emptyText:"بانتظار محقق...",allowTransferHost:!1})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">مجال الكلمة السرية ${s?"":"— يتحكم به القائد"}</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${ha.map(a=>{const n=t.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                  ${s?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"var(--tint-rose)":"var(--text-muted)"}">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${D(s?{ctaHtml:`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-online" ${e<3?"disabled":""}>
              ${u("eye",18)}
              <span>${e>=3?`توزيع البطاقات (${e}) ←`:`بانتظار ${3-e} لاعبين إضافيين`}</span>
            </button>
          `,helperText:e<3?"الحد الأدنى لبدء الجاسوس 3 لاعبين":""}:{ctaHtml:`
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u("eye",16)}
              <span>بانتظار قائد الغرفة يوزّع البطاقات السرية...</span>
            </div>
          `})}
      </div>
    </section>
  `}function Qs(t,s){return`
    <div class="rm-lineup" style="--n:${t.length}">
      ${t.map((e,a)=>`
        <span class="rm-spot ${s.includes(e.id)?"is-spy":""}" style="--i:${a}">${h(e.name)}</span>
      `).join("")}
    </div>
  `}function _r(t){var i;const s=t.spyState;if(!s)return"";const e=t.playMode==="local"||t.role==="host";if(s.phase==="reveal_roles"){const o=t.players[s.revealIdx],r=s.spyIds.includes(o==null?void 0:o.id);return s.cardVisible?`
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md rm-secret" style="text-align:center;border-color:${r?"var(--accent-crimson-border)":"var(--status-success-border)"}">
          <span class="pill ${r?"is-crimson":"is-live"}" style="margin:0 auto">
            ${u(r?"skull":"check",15)}
            <span>${r?"أنت الجاسوس الدخيل!":"أنت من الشلة"}</span>
          </span>
          <div class="field-label">التصنيف: ${h(s.categoryLabel)}</div>
          ${r?`
            <h2 class="hero-title" style="font-size:1.85rem"><span>أنت الجاسوس!</span></h2>
            <p class="hero-sub">ما عندك الكلمة السرية! استمع لأسئلة الشلة وحاول تتصرف طبيعي وتخمن الكلمة بدون ما تنكشف.</p>
          `:`
            <div style="font-size:0.86rem;color:var(--text-muted)">الكلمة السرية هي:</div>
            <h2 class="hero-title" style="font-size:2.2rem;color:var(--tint-green)">${h(s.secretWord)}</h2>
            <p class="hero-sub">اسأل أسئلة ذكية تكشف فيها الجاسوس بدون ما تفضح الكلمة السرية!</p>
          `}
          <button type="button" class="btn btn-primary" data-action="spy-next-card">
            <span>${s.revealIdx+1<t.players.length?"أخفيت البطاقة — سلم للجهاز التالي":"الكل جاهز — ابدأ النقاش!"}</span>
          </button>
        </div>
      </section>
    `:`
        <section class="screen" aria-label="كشف البطاقة السرية">
          <div class="row-between" style="margin-bottom:-4px">
            <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
              ${u("arrowLeft",13)} <span>خروج</span>
            </button>
            <span class="pill is-crimson tabular">${s.revealIdx+1} / ${t.players.length}</span>
          </div>
          <div class="privacy-shield">
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${Q(o==null?void 0:o.color)}">
              ${s.revealIdx+1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${h((o==null?void 0:o.name)||"")}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold rm-hold" data-action="spy-show-card" data-hold>
              ${u("eye",19)}
              <span>اضغط مطوّلاً لكشف بطاقتي</span>
            </button>
          </div>
        </section>
      `}if(s.phase==="discuss"){const o=Math.floor((s.timeLeft||0)/60),r=String((s.timeLeft||0)%60).padStart(2,"0"),l=t.playMode==="online"?s.myIsSpy:!1;return`
      <section class="screen mode-spy" aria-label="مرحلة النقاش">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
                ${u("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${u("eye",14)} <span>التصنيف: ${h(s.categoryLabel)}</span></span>
            </div>
            <span id="spy-timer-pill" class="pill timer-pill tabular ${s.timeLeft<=20?"is-urgent":""}">
              ${u("clock",14)}
              <span id="spy-timer-val">${o}:${r}</span>
            </span>
          </div>

          ${t.playMode==="online"&&!t.isSpectator?`
            <div class="room-code-box" style="border-color:${l?"var(--accent-crimson-border)":"var(--status-success-border)"}">
              <span class="field-label">بطاقتك السرية (تظهر لك وحدك!)</span>
              ${s.cardVisible?`
                ${l?`
                  <strong style="font-size:1.35rem;color:var(--tint-rose)">أنت الجاسوس الدخيل!</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">حاول تندمج وتخمن الكلمة من كلام الشلة</span>
                `:`
                  <strong style="font-size:1.55rem;color:var(--tint-green)">${h(s.myWord||"")}</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">أنت من الشلة — اكشف الجاسوس!</span>
                `}
                <button type="button" class="btn btn-ghost btn-sm" data-action="spy-toggle-my-card">إخفاء البطاقة</button>
              `:`
                <button type="button" class="btn btn-gold btn-sm" data-action="spy-toggle-my-card">
                  ${u("eye",15)}
                  <span>اضغط لرؤية بطاقتك السرية</span>
                </button>
              `}
            </div>
          `:t.isSpectator?`
            <div class="pill is-gold" style="justify-content:center;padding:10px 14px;border-radius:12px">
              <span>أنت في وضع الجمهور — تتابع النقاش بدون كشف الكلمة السرية 👁️</span>
            </div>
          `:""}

          <div class="wildcard-strip" style="text-align:center;flex-direction:column;gap:4px">
            <span style="font-size:0.74rem;opacity:0.85">سؤال مقترح لبداية النقاش:</span>
            <span>«${h(s.starterQuestion)}»</span>
          </div>

          <p class="hero-sub" style="text-align:center">كل لاعب يسأل غيره سؤالاً سريعاً — ولما تشكون بأحد ابدؤوا التصويت!</p>

          ${e?`
            <button type="button" class="btn btn-primary" data-action="spy-start-vote">
              ${u("target",19)}
              <span>ابدأ التصويت لكشف الجاسوس</span>
            </button>
          `:`
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ التصويت</span><span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>
          `}
        </div>
      </section>
    `}if(s.phase==="vote"){const o=(i=s.votes)==null?void 0:i[t.myId],r=Object.keys(s.votes||{}).length,l=t.playMode==="local";return`
      <section class="screen mode-spy" aria-label="التصويت لكشف الجاسوس">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
                ${u("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${u("target",14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${l?"":`<span class="pill tabular">${r}/${t.players.length}</span>`}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${t.isSpectator?"أنت في وضع الجمهور — تتابع التصويت مباشرة 👁️":l?"اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:":o?"تم تثبيت صوتك — بانتظار البقية...":"اختر اللاعب اللي تشك إنه الجاسوس:"}
          </p>

          <div class="options-grid">
            ${t.players.map(c=>{var m;const p=t.isSpectator||!l&&(!!o||c.id===t.myId);return`
                <button
                  type="button"
                  class="option-btn ${o===c.id?"is-picked":""}"
                  data-action="spy-cast-vote"
                  data-target="${h(c.id)}"
                  ${p?"disabled":""}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${Q(c.color)}">?</span>
                  <span>${h(c.name)}</span>
                  ${!l&&((m=s.votes)!=null&&m[c.id])?'<span class="pill is-live bc-voted">صوّت</span>':""}
                </button>
              `}).join("")}
          </div>

          ${!l&&t.role==="host"?`
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-finish-vote">
              ${u("eye",15)}
              <span>إعلان نتيجة التصويت الآن</span>
            </button>
          `:""}
        </div>
      </section>
    `}if(s.phase==="spy_guess"){const o=t.players.filter(l=>s.spyIds.includes(l.id)).map(l=>l.name).join(" و "),r=t.playMode==="local"||s.myIsSpy;return`
      <section class="screen mode-spy" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel bc-console-panel stack-md">
          ${Qs(t.players,s.spyIds)}
          <span class="pill is-gold rm-after-spot" style="margin:0 auto;--n:${t.players.length}">
            ${u("crown",15)}
            <span>تم كشف الجاسوس: ${h(o)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${r?"إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!":`بانتظار ${h(o)} يخمن الكلمة السرية`}
            ${r?"":'<span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span>'}
          </p>
          <div class="options-grid">
            ${(s.guessOptions||[]).map(l=>`
              <button
                type="button"
                class="option-btn"
                data-action="spy-guess-word"
                data-word="${h(l)}"
                ${r?"":"disabled"}
              >
                <span>${h(l)}</span>
              </button>
            `).join("")}
          </div>
          ${!r&&t.role==="host"?`
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-skip-guess">تخطّي التخمين (الجاسوس غير متصل)</button>
          `:""}
        </div>
      </section>
    `}const a=t.players.filter(o=>s.spyIds.includes(o.id)).map(o=>o.name).join(" و "),n=s.winner==="crew";return`
    <section class="screen mode-spy" aria-label="نتيجة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md" style="text-align:center">
        <span class="bc-tech-label" style="margin:0 auto">نتيجة الجولة</span>
        <span class="pill ${n?"is-live":"is-crimson"}" style="margin:0 auto">
          ${u(n?"trophy":"skull",16)}
          <span>${n?"فازت الشلة!":"انتصر الجاسوس!"}</span>
        </span>
        ${n?"":Qs(t.players,s.spyIds)}
        <h2 class="hero-title" style="font-size:1.55rem">${h(s.resultHeadline||"")}</h2>
        <div class="bc-ticket-card stack-xs" style="align-items:center">
          <span class="bc-tech-label">الكلمة السرية</span>
          <span class="field-label">الكلمة السرية كانت</span>
          <strong style="font-size:1.7rem;color:var(--tint-green)">${h(s.secretWord)}</strong>
          <span style="font-size:0.86rem;color:var(--accent-gold-bright)">الجاسوس: ${h(a)}</span>
        </div>

        ${D({ctaHtml:e?`<button type="button" class="btn btn-primary bc-sticky-cta" data-action="spy-rematch">${u("replay",18)} <span>جولة جديدة ←</span></button>
               ${t.playMode==="online"?'<button type="button" class="btn btn-ghost btn-sm" data-action="back-lobby"><span>الردهة</span></button>':""}
               <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room"><span>الرئيسية</span></button>`:'<button type="button" class="btn btn-ghost bc-sticky-cta" data-action="leave-room"><span>العودة للرئيسية</span></button>',helperText:e?"":"بانتظار قائد الغرفة يبدأ جولة جديدة..."})}
      </div>
    </section>
  `}function zr(t){const s=t.tabooGateMode!=="online",e=t.tabooPlayerCount||4,a=[2,4,6,8].includes(e)?e:4;return`
    <div class="modal-backdrop" data-action="close-taboo-gate-bg">
      <div class="modal-card mode-taboo" role="dialog" aria-modal="true" aria-labelledby="taboo-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="taboo-badge-box" style="width:40px;height:40px;border-radius:12px">${u("ban",20,2.2)}</span>
            <div>
              <h3 id="taboo-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:var(--tint-orange)">
                الكلمة الممنوعة (بدون كلام)
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-taboo-gate" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${s?"is-active":""}" data-action="set-taboo-gate-mode" data-mode="local">
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${s?"":"is-active"}" data-action="set-taboo-gate-mode" data-mode="online">
            ${u("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر تصنيف البطاقات (100 بطاقة)</span>
          <div class="bc-cat-grid is-compact-3">
            ${Fn.map(n=>{const i=t.tabooCat===n.id;return`
                <button type="button" class="cat-chip ${i?"is-selected":""}" data-action="select-taboo-cat" data-cat="${n.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${i?"var(--tint-orange)":"var(--text-muted)"}">${u(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${s?`
          <div class="bc-settings-pair">
            ${B({id:"taboo-duration",label:"وقت كل دور",activeValue:t.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
            ${B({id:"taboo-count",label:"اللاعبون (فريقين)",activeValue:a,action:"select-taboo-count",dataAttr:"count",sandThumb:!0,options:[2,4,6,8].map(n=>({value:n,label:`${n}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:a},(n,i)=>`
              <div class="field">
                <label class="field-label" for="tb-p-${i}">${i%2===0?"قرمزي":"ذهبي"} — لاعب ${i+1}</label>
                <input id="tb-p-${i}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${h(t.localNames[i]||`لاعب ${i+1}`)}" data-input="localName" data-index="${i}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-local">
            ${u("ban",18)}
            <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${B({id:"taboo-duration",label:"وقت كل دور",activeValue:t.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
          <div class="field">
            <label class="field-label" for="tb-host-name">اسمك داخل الغرفة</label>
            <input id="tb-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: خالد" value="${h(t.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="create-taboo-online" ${t.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${t.connecting?"جاري فتح الغرفة...":"افتح غرفة الكلمة الممنوعة ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Pr(t){const s=t.role==="host",e=t.players.length;return`
    <section class="screen mode-taboo" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel bc-console-panel stack-md">
        ${It({modeLabel:"الكلمة الممنوعة",modeIcon:"ban",pillClass:"is-gold",countText:`${e} / ${t.maxPlayers}`,isHost:s})}

        ${At({code:t.roomCode,techLabel:"كود الغرفة",caption:"فريقين — يلزم لاعبين على الأقل"})}

        ${Lt({players:t.players,maxPlayers:t.maxPlayers,myId:t.myId,isHost:s,showCapacity:!0,capacityValues:[2,4,6,8],gameMode:"teams",title:"اللاعبون والفرق",emptyText:"بانتظار عضو فريق...",allowTransferHost:!1,teamPillFn:a=>s?`<button type="button" class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}" data-action="toggle-player-team" data-player="${h(a.id)}">${a.team==="gold"?"ذهبي":"قرمزي"}</button>`:`<span class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}">${a.team==="gold"?"ذهبي":"قرمزي"}</span>`})}

        ${D(s?{ctaHtml:`
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-online" ${e<2?"disabled":""}>
              ${u("flame",18)}
              <span>${e>=2?`ابدأ التحدي (${e}) ←`:"بانتظار لاعب آخر للبدء"}</span>
            </button>
          `,helperText:e<2?"الحد الأدنى لبدء الكلمة الممنوعة لاعبان":""}:{ctaHtml:`
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              <span>جاهز! بانتظار قائد الغرفة يضغط ابدأ...</span>
            </div>
          `})}
      </div>
    </section>
  `}function Rr(t){var l,c;const s=t.tabooState;if(!s)return"";const e=t.playMode==="local",a=t.role==="host",n=((l=s.cards)==null?void 0:l[s.cardIndex])||null,i=s.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي",o=e||(a?s.describerId===t.myId||((c=t.players.find(p=>p.id===t.myId))==null?void 0:c.team)!==s.activeTeam:s.canSeeCard),r=e||s.isDescriber||a&&o;if(s.phase==="done"){const p=s.redScore>s.goldScore?"فوز الفريق القرمزي! 🏆":s.goldScore>s.redScore?"فوز الفريق الذهبي! 🏆":"تعادل مثير بين الفريقين!";return`
      <section class="screen mode-taboo" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel bc-console-panel stack-md" style="text-align:center">
          <div class="bc-ticket-card stack-xs" style="align-items:center">
            <span class="bc-tech-label">النتيجة النهائية</span>
            <span class="pill is-gold" style="margin:0 auto">${u("crown",15)} <span>نهاية الكلمة الممنوعة</span></span>
            <h1 class="hero-title" style="font-size:1.65rem"><span>${p}</span></h1>
          </div>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${s.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">ضد</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${s.goldScore}</strong></div>
          </div>
          ${D({ctaHtml:`
              ${e||a?`<button type="button" class="btn btn-gold bc-sticky-cta" data-action="taboo-replay">${u("replay",18)} <span>جولة جديدة ←</span></button>`:""}
              ${!e&&a?'<button type="button" class="btn btn-ghost btn-sm" data-action="back-lobby"><span>الردهة</span></button>':""}
              <button type="button" class="btn ${e||a?"btn-ghost btn-sm":"btn-gold bc-sticky-cta"}" data-action="back-home"><span>الرئيسية</span></button>
            `})}
        </div>
      </section>
    `}return`
    <section class="screen mode-taboo" aria-label="ساحة الكلمة الممنوعة">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من الجولة">
            ${u("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-gold tabular">الدور ${s.roundNum} / ${s.totalRounds}</span>
        </div>
        <span class="pill ${s.activeTeam==="gold"?"is-gold":"is-crimson"}">${i}</span>
        <div id="taboo-timer-pill" class="pill timer-pill tabular ${s.phase==="turn"&&s.timeLeft<=8?"is-urgent":""}">
          ${u("clock",14)}
          <span id="taboo-timer-value">${s.timeLeft}ث</span>
        </div>
      </div>

      <div class="team-scoreboard">
        <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${s.redScore}</strong></div>
        <span style="font-weight:900;color:var(--text-muted)">ضد</span>
        <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${s.goldScore}</strong></div>
      </div>

      ${s.phase==="ready"?`
        <div class="privacy-shield">
          <span class="pill is-gold">${u("ban",15)} <span>استعد للشرح!</span></span>
          <span class="bc-turn-badge" aria-hidden="true">${h(Array.from(s.describerName||"?")[0])}</span>
          <h2 class="hero-title" style="font-size:1.55rem">دور <span>${h(s.describerName)}</span></h2>
          <p class="hero-sub">اشرح الكلمة لفريقك (${i}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
          ${e||a?`
            <button type="button" class="btn btn-gold" data-action="taboo-begin-turn">
              ${u("flame",19)}
              <span>جاهز — ابدأ العدّ التنازلي (${s.turnDurationSec}ث)</span>
            </button>
          `:'<span class="pill is-violet">بانتظار بدء الدور <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>'}
        </div>
      `:s.phase==="turn_end"?`
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-crimson" style="margin:0 auto">${u("clock",15)} <span>انتهى الوقت!</span></span>
          <h2 style="margin:0;font-family:var(--font-display)">ملخص دور ${h(s.describerName)}</h2>
          <div class="grid-3">
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">صحيحة</span><strong style="color:var(--tint-green);font-size:1.3rem">+${s.turnHits}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">ممنوعة</span><strong style="color:var(--tint-red);font-size:1.3rem">-${s.turnFaults}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">تخطي</span><strong style="font-size:1.3rem">${s.turnSkips}</strong></div>
          </div>
          ${e||a?`
            <button type="button" class="btn btn-primary" data-action="taboo-next-turn">
              <span>الدور التالي</span>
              ${u("arrowLeft",18)}
            </button>
          `:'<span class="pill is-gold" style="margin:0 auto">بانتظار الدور التالي <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>'}
        </div>
      `:`
        <div class="panel stack-md">
          ${o&&n?`
            <div class="taboo-card">
              <span class="field-label" style="color:var(--accent-gold-bright)">الكلمة المطلوب شرحها</span>
              <div class="taboo-target-word">${h(n.word)}</div>
              <div class="taboo-forbidden-box">
                <span class="field-label" style="color:var(--tint-rose);display:flex;align-items:center;justify-content:center;gap:5px">
                  ${u("ban",14)} <span>كلمات ممنوع نطقها!</span>
                </span>
                <div class="taboo-forbidden-list">
                  ${n.forbidden.map(p=>`<span class="taboo-forbidden-chip">${h(p)}</span>`).join("")}
                </div>
              </div>
            </div>
          `:`
            <div class="privacy-shield" style="min-height:220px">
              <span class="pill is-live">${u("users",15)} <span>فريقك يشرح الآن!</span></span>
              <h2 style="margin:0;font-family:var(--font-display)">استمع إلى ${h(s.describerName)} وخمّن الكلمة بسرعة!</h2>
            </div>
          `}

          ${r&&o?'<p class="hero-sub" style="margin:0;text-align:center">اسحب البطاقة: يمين «عرفوها»، يسار «تخطي»</p>':""}
          <div class="taboo-actions-grid">
            ${r?`
              <button type="button" class="btn btn-kids" data-action="taboo-act" data-kind="correct">
                ${u("check",18)} <span>عرفوها! (+1)</span>
              </button>
              <button type="button" class="btn btn-ghost" data-action="taboo-act" data-kind="skip">
                ${u("skip",18)} <span>تخطي</span>
              </button>
            `:""}
            ${o?`
              <button type="button" class="btn btn-primary" style="grid-column:1 / -1" data-action="taboo-act" data-kind="fault">
                ${u("ban",18)} <span>نطق كلمة ممنوعة! (-1)</span>
              </button>
            `:""}
          </div>
        </div>
      `}
    </section>
  `}function Ot(){return`
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${Jt.map(t=>`
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${t.id}"
          aria-label="${t.label}"
          title="${t.label}"
          style="color:${t.color}"
        >${u(t.icon,17,2.2)}</button>
      `).join("")}
    </div>
  `}function Or(t=3){const s=Math.max(0,Math.min(3,t));return`<span class="hearts-strip" aria-label="${s} قلوب">${Array.from({length:3},(e,a)=>`<span class="heart-pip ${a<s?"is-full":"is-empty"}">${u("heart",12,2.4)}</span>`).join("")}</span>`}function Qt(t){const s=t.roundDurationSec||15;return Math.max(0,Math.min(100,Math.round(t.timeLeft/s*100)))}function Ya(t){return t<=4?"is-low":t<=7?"is-mid":""}function Dr(t,s,e,a){if(e.type!=="trivia")return"";const n=s.getOptionsForQuestion(e);if(!n.length)return"";const i=e.cat==="english"||t.isEnglish;return`
    <div class="rm-options ${n.length>4||n.some(r=>String(r.label||"").length>36)?"is-single-col":""}" ${i?'dir="ltr"':""}>
      ${n.map(r=>{const l=t.players.filter(p=>{var y,m;return((m=(y=a.perPlayer)==null?void 0:y[p.id])==null?void 0:m.value)===r.id});return`
          <div class="rm-option ${r.id===a.winningKey?"is-right":l.length?"is-wrong":"is-idle"}">
            <span>${h(r.label)}</span>
            <span class="rm-pickers">
              ${l.map((p,y)=>`<span class="rm-picker" style="--i:${y};background:${Q(p.color)}" title="${h(p.name)}">${h(Array.from(p.name||"?")[0])}</span>`).join("")}
            </span>
          </div>
        `}).join("")}
    </div>
  `}function Nr(t,s){if(t.isSpy)return _r(t);if(t.isTaboo)return Rr(t);const e=s.currentQuestion;if(!e)return"";const a=t.deck.length,n=t.currentIndex+1,i=Math.round(n/Math.max(1,a)*100),o=t.players.filter($=>!$.eliminated),r=Object.keys(t.answers).length,l=o.length||t.players.length,c=t.playMode==="local"&&t.phase==="reveal"?s.getRankedPlayers()[0]:t.players.find($=>$.id===s.activePlayerId),p=e.wildcard?jn[e.wildcard]:null,y=t.gameMode==="teams"&&!t.isVip,m=t.gameMode==="survival"&&!t.isVip,f=y?s.getTeamScores():null;return`
    <section class="screen ${t.isVip?"mode-vip":t.isDaily?"mode-daily":t.isMostLikely?"mode-ml":t.isKids?"mode-kids":t.isEnglish?"mode-eng":"mode-main"}" aria-label="ساحة التحدي">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من الجولة">
            ${u("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-crimson tabular">${n} / ${a}</span>
          <span class="pill tabular">
            ${u("users",13)}
            <span id="hud-answered-count">${r}/${l}</span>
          </span>
        </div>

        <div style="display:flex;align-items:center;gap:6px">
          ${m&&c?Or(c.hearts):""}
          ${c&&c.streak>=2?`
            <span class="pill is-gold tabular">${u("flame",13)} ${c.streak}×</span>
          `:""}
          ${c?`
            <span class="pill tabular">${u("trophy",13)} ${c.score}</span>
          `:""}
        </div>

        <div
          id="hud-timer"
          class="pill timer-pill tabular ${t.phase==="question"&&t.timeLeft<=4?"is-urgent":""}"
        >
          <svg class="rm-ring ${Ya(t.timeLeft)}" id="hud-ring" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="rm-ring-track" cx="12" cy="12" r="9" />
            <circle class="rm-ring-arc" cx="12" cy="12" r="9" pathLength="100" style="stroke-dashoffset:${t.phase==="reveal"?0:100-Qt(t)}" />
          </svg>
          <span id="hud-timer-value">${t.phase==="reveal"?"كشف":`${t.timeLeft}ث`}</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${i}%"></div>
      </div>

      ${t.phase==="question"?`
        <div class="bc-timebar ${t.timeLeft<=4?"is-urgent":""}" id="hud-timebar" aria-hidden="true">
          <span style="width:${Qt(t)}%"></span>
        </div>
      `:""}

      ${y&&f?`
        <div class="team-scoreboard">
          <div class="team-score-pill is-red-team">
            <span>الفريق القرمزي</span>
            <strong class="tabular">${f.red}</strong>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:800">ضد</span>
          <div class="team-score-pill is-gold-team">
            <span>الفريق الذهبي</span>
            <strong class="tabular">${f.gold}</strong>
          </div>
        </div>
      `:""}

      ${e.isTieBreaker?`
        <div class="wildcard-strip" style="background:linear-gradient(90deg,rgba(225,29,72,0.28),rgba(245,158,11,0.28));border-color:var(--accent-gold-bright)">
          ${u("crown",17)}
          <span>جولة فاصلة لحسم الصدارة — أسرع إجابة صحيحة تحسم اللقب!</span>
        </div>
      `:p?`
        <div class="wildcard-strip">
          ${u(p.id==="double"?"crown":"zap",17)}
          <span>${p.label}</span>
        </div>
      `:""}

      ${t.phase==="pass"?Vr(t):Br(t,s,e)}

      ${t.showCustomModal?Kr():""}
    </section>
  `}function Vr(t){const s=t.players[t.localTurnIndex];return`
    <div class="privacy-shield">
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${Q(s==null?void 0:s.color)}">
        ${t.localTurnIndex+1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${h((s==null?void 0:s.name)||"")}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${t.localTurnIndex+1} من ${t.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${u("eye",19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `}function Br(t,s,e){const a=t.phase==="reveal",n=e.cat==="english"||t.isEnglish,i=e.cat==="vip"?{title:"كبار الشخصيات",icon:"crown"}:e.cat==="kids"?Kn[e.kidsCat]||{title:"قسم الأطفال",icon:"smile"}:n?Wn[e.engCat]||{title:"English Trivia",icon:"globe"}:is[e.cat]||{title:"عام",icon:"sparkles"},o=e.author?`سؤال من ${e.author}`:e.cat==="kids"?"قسم الأطفال":n?"English Trivia":Un[e.type]||"تحدي سريع",r=t.players.find(p=>p.id===s.activePlayerId),l=e.art?ns[e.art]:null,c=e.artDesc||(l==null?void 0:l.mood)||"";return`
    <article class="question-card ${a?"":"rm-enter"} ${l?"has-art":""} ${t.isVip?"is-vip":t.isKids||e.cat==="kids"?"is-kids":n?"is-eng":""}">
      ${l?`
        <div class="vip-art-wrap">
          <img class="vip-art-img" src="${l.src}" alt="${h(c)}" loading="eager" />
          <div class="vip-art-scrim"></div>
          <div class="vip-art-overlay-top">
            <span class="pill is-gold" style="background:rgba(12,10,14,0.82)">
              ${u("crown",13)}
              <span>كبار الشخصيات • ${h(l.mood)}</span>
            </span>
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${h(o)}</span>
          </div>
          ${e.artDesc?`<div class="vip-art-caption">${h(e.artDesc)}</div>`:""}
        </div>
        <div class="vip-question-body">
          ${t.playMode==="local"&&!a&&r?`
            <div style="display:flex"><span class="pill is-gold">دور: ${h(r.name)}</span></div>
          `:""}
          <h2 class="question-text">${h(e.text)}</h2>
        </div>
      `:`
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="pill ${e.cat==="kids"?"is-kids":n?"is-eng":"is-crimson"}">
              ${u(i.icon,13)}
              <span>${i.title}</span>
            </span>
            <span class="pill is-violet">${h(o)}</span>
            ${e.diff&&Ds[e.diff]?`
              <span class="pill is-diff-${e.diff}">${Ds[e.diff]}</span>
            `:""}
          </div>
          ${t.playMode==="local"&&!a&&t.gameMode!=="buzzer"&&r?`
            <span class="pill is-gold">دور: ${h(r.name)}</span>
          `:""}
        </div>
        <h2 class="question-text ${n?"is-ltr":""}" ${n?'dir="ltr"':""}>${h(e.text)}</h2>
      `}
    </article>

    ${a?jr(t,s,e):Hr(t,s,e)}
  `}function Hr(t,s,e){var $;const a=s.activePlayerId,n=t.players.find(v=>v.id===a),i=t.playMode==="online"&&t.answers[a]!==void 0;if(t.isSpectator)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${u("eye",15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${Ot()}
    `;if(n!=null&&n.eliminated)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${u("skull",15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${Ot()}
    `;if(t.gameMode==="buzzer"&&e.type==="trivia"){const v=t.buzzerHolder,k=t.buzzerLockedOut||[],w=s.getOptionsForQuestion(e),C=e.cat==="english"||t.isEnglish,S=w.length>4||w.some(P=>String(P.label||"").length>36);if(!v){if(t.playMode==="local")return`
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${u("bell",15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${t.players.map(N=>{const R=k.includes(N.id);return`
                  <button
                    type="button"
                    class="buzzer-player-btn ${R?"is-locked":""}"
                    style="--buzz-color:${Q(N.color)}"
                    data-action="buzz-claim"
                    data-player="${h(N.id)}"
                    ${R?"disabled":""}
                  >
                    ${u("bell",18)}
                    <span>${h(N.name)}${R?" (مُقفل)":""}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;const P=k.includes(t.myId);return`
        <div class="panel stack-sm" style="text-align:center">
          <button
            type="button"
            class="buzzer-slam-btn ${P?"is-locked":""}"
            data-action="buzz-claim"
            data-player="${h(t.myId)}"
            ${P?"disabled":""}
          >
            ${u("bell",30,2.4)}
            <span>${P?"أخطأت (-50) — بانتظار البقية":"اضغط الجرس الآن!"}</span>
            <small>${P?"لا يمكنك الضغط مجدداً هذه الجولة":"أسرع ضغطة تخطف نقاط ×2 — الخطأ بخصم -50"}</small>
          </button>
        </div>
        ${Ot()}
      `}const A=t.players.find(P=>P.id===v);return t.playMode==="local"||v===t.myId?`
      <div class="wildcard-strip rm-buzz" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${u("bell",17)}
        <span>الجرس لك يا ${h((A==null?void 0:A.name)||"")}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${S?"is-single-col":""}" ${C?'dir="ltr"':""}>
        ${w.map(P=>`
          <button type="button" class="option-btn" data-action="buzz-answer" data-value="${h(P.id)}">
            <span>${h(P.label)}</span>
          </button>
        `).join("")}
      </div>
    `:`
        <div class="panel stack-sm rm-buzz" style="text-align:center;border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">${u("bell",15)} <span>${h((A==null?void 0:A.name)||"لاعب")} خطف الجرس!</span></span>
          <p class="hero-sub" style="margin:0">بانتظار إجابته خلال ثوانٍ — لو أخطأ سيُفتح الجرس لك فوراً!</p>
        </div>
        ${Ot()}
      `}if(i)return`
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${u("check",14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${t.players.map((v,k)=>{const w=t.answers[v.id]!==void 0;return`
              <div class="roster-card ${w?"is-answered":""}" data-wait-id="${h(v.id)}">
                <span class="player-dot" style="background:${Q(v.color)}">${k+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(v.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${w?"var(--tint-green)":"var(--text-muted)"}">${w?"جاوب!":"يفكر..."}</div>
                </div>
              </div>
            `}).join("")}
        </div>
        ${t.role==="host"&&t.players.length>1?`
          <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="force-reveal">
            ${u("eye",15)}
            <span>كشف الإجابات الآن</span>
          </button>
        `:""}
      </div>
    `;const o=(n==null?void 0:n.lifelines)||{fifty:!1,time:!1,double:!1},r=o.fifty&&e.type==="trivia"&&Array.isArray(e.options)&&e.options.length>=4&&t.fiftyEliminated.length===0,l=o.time,c=!!(($=t.personalDoubles)!=null&&$[a]),p=o.double&&!c,y=t.isVip?"":`
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${r?"":"disabled"}>
        ${u("scissors",14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${l?"":"disabled"}>
        ${u("clock",14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${c?"is-armed":""}" data-action="use-lifeline" data-kind="double" ${p?"":"disabled"}>
        ${u("zap",14)}
        <span>${c?"×2 مُفعّل":"×2 نقاط"}</span>
      </button>
    </div>
  `;if(e.type==="number")return`
      ${y}
      <form class="panel stack-sm" data-form="open-answer" novalidate>
        <label class="field-label" for="open-answer-input">خمّن الرقم${e.unit?` (${h(e.unit)})`:""} — الأقرب يفوز</label>
        <input id="open-answer-input" class="input tabular" type="text" inputmode="decimal" maxlength="12" autocomplete="off" enterkeyhint="send" dir="ltr" style="text-align:center;font-size:1.6rem" placeholder="0" />
        <button type="submit" class="btn btn-primary">
          ${u("send",18)}
          <span>تثبيت الرقم</span>
        </button>
      </form>
    `;if(e.type==="open")return`
      ${y}
      <form class="panel stack-sm" data-form="open-answer" novalidate>
        <label class="field-label" for="open-answer-input">اكتب ردك السريع (حتى 90 حرف)</label>
        <input
          id="open-answer-input"
          class="input"
          type="text"
          maxlength="90"
          autocomplete="off"
          enterkeyhint="send"
          placeholder="${h(e.placeholder||"اكتب إجابتك هنا...")}"
        />
        <button type="submit" class="btn btn-primary">
          ${u("send",18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;const m=s.getOptionsForQuestion(e),f=m.length>4||m.some(v=>String(v.label||"").length>36),M=e.cat==="english"||t.isEnglish;return`
    ${y}
    <div class="options-grid ${f?"is-single-col":""}" ${M?'dir="ltr"':""}>
      ${m.map(v=>{const k=t.fiftyEliminated.includes(v.id);return`
          <button
            type="button"
            class="option-btn ${k?"is-eliminated":""}"
            data-action="pick-answer"
            data-value="${h(v.id)}"
            ${k?"disabled":""}
          >
            <span>${h(v.label)}</span>
          </button>
        `}).join("")}
    </div>
    ${t.playMode==="online"?Ot():""}
  `}function Gr(t,s,e){if(t.type!=="who"&&t.type!=="poll"||!(s!=null&&s.tally))return"";const a=Object.entries(s.tally).sort((i,o)=>o[1]-i[1]),n=a.reduce((i,[,o])=>i+o,0);return n===0?"":`
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${n})</span>
      ${a.map(([i,o],r)=>{const l=Math.round(o/n*100),c=e.resolveLabel(t,i);return`
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${h(c)}</strong>
              <span class="tabular" style="color:${r===0?"var(--accent-gold-bright)":"var(--text-secondary)"}">${l}% (${o})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${r===0?"is-top":""}" style="width:${l}%"></div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function Fr(t,s){const e=t.map((n,i)=>{var o,r,l,c;return{id:n.id,i,score:n.score-(((r=(o=s.perPlayer)==null?void 0:o[n.id])==null?void 0:r.earned)||0)+(((c=(l=s.perPlayer)==null?void 0:l[n.id])==null?void 0:c.penalty)||0)}}).sort((n,i)=>i.score-n.score||n.i-i.i),a={};return t.forEach((n,i)=>{const o=e.findIndex(r=>r.id===n.id);e.some(r=>r.score>0)&&(a[n.id]=o-i)}),a}function jr(t,s,e){const a=t.lastRoundResult;if(!a)return"";const n=!t.isSpectator&&(t.playMode==="local"||t.role==="host"),i=t.currentIndex>=t.deck.length-1,o=t.playMode==="local"?"local-group":t.myId,r=t.openVotes[o],l=s.getRankedPlayers(),c=l.slice(0,5),p=Fr(l,a);return`
    <div class="stack-md rm-reveal ${e.type==="trivia"?"has-suspense":""}">
      ${Dr(t,s,e,a)}

      <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center;border-color:var(--status-success-border)">
        <span class="bc-tech-label" style="color:var(--tint-green)">كشف الإجابة</span>
        <div style="display:flex;align-items:center;gap:7px;font-weight:800;font-size:0.96rem;color:#ecfdf5">
          ${u(e.type==="trivia"?"target":"sparkles",17)}
          <span>${h(a.headline)}</span>
        </div>
      </div>

      ${Gr(e,a,s)}

      <div class="answer-pill-grid">
        ${(e.type==="number"?[...t.players].sort((y,m)=>{var f,M,$,v;return it({answer:a.winningKey},(M=(f=a.perPlayer)==null?void 0:f[y.id])==null?void 0:M.value)-it({answer:a.winningKey},(v=($=a.perPlayer)==null?void 0:$[m.id])==null?void 0:v.value)}):t.players).map(y=>{var M;const m=((M=a.perPlayer)==null?void 0:M[y.id])||{label:"لم يجب",won:!1,earned:0,penalty:0},f=!t.isSpectator&&e.type==="open"&&!r&&y.id!==o&&m.label!=="لم يجب";return`
            <div class="reveal-player-card ${m.won?"is-win":e.type==="trivia"?"is-lose":""}">
              <div class="row-between">
                <div style="display:flex;align-items:center;gap:6px;min-width:0">
                  ${e.type==="trivia"?`<span class="bc-verdict ${m.won?"is-right":"is-wrong"}" aria-label="${m.won?"إجابة صحيحة":"إجابة خاطئة"}">${u(m.won?"check":"close",13,3)}</span>`:""}
                  <strong class="reveal-name" style="--dot:${Q(y.color)}">${h(y.name)}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px">
                  ${m.lostHeart?'<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>':""}
                  ${m.penalty>0?`<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${m.penalty}</span>`:""}
                  ${m.earned>0?`<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${m.earned}${m.doubled?" (×2)":""}</span>`:""}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${h(m.label)}${e.type==="number"&&Number.isFinite(it({answer:a.winningKey},m.value))?` <span class="field-label">${it({answer:a.winningKey},m.value)===0?"بالضبط!":`الفرق ${it({answer:a.winningKey},m.value)}`}</span>`:""}</div>
              ${f?`
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${h(y.id)}">
                  ${u("crown",14)}
                  <span>أقوى إجابة (+60)</span>
                </button>
              `:""}
            </div>
          `}).join("")}
      </div>

      <div class="panel stack-xs" style="padding:14px">
        <div class="row-between" style="margin-bottom:4px">
          <span class="field-label">الترتيب المباشر</span>
          <span class="pill tabular" style="font-size:0.72rem">أفضل ${c.length}</span>
        </div>
        ${c.map((y,m)=>{var f,M,$,v;return`
          <div class="leaderboard-row ${m===0?"is-first":""}" style="--move:${p[y.id]||0}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${Q(y.color)}">${m+1}</span>
              <strong style="font-size:0.9rem">${h(y.name)}</strong>
              ${y.streak>=2?`<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${y.streak}×</span>`:""}
              ${p[y.id]?`<span class="bc-rank-move ${p[y.id]>0?"is-up":"is-down"}" aria-label="${p[y.id]>0?"صعد":"نزل"}">${p[y.id]>0?"▲":"▼"}${Math.abs(p[y.id])}</span>`:""}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)" data-count-from="${y.score-(((M=(f=a.perPlayer)==null?void 0:f[y.id])==null?void 0:M.earned)||0)+(((v=($=a.perPlayer)==null?void 0:$[y.id])==null?void 0:v.penalty)||0)}" data-count-to="${y.score}">${y.score}</strong>
          </div>
        `}).join("")}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${Jt.map(y=>`
          <button
            type="button"
            class="reaction-btn"
            data-action="send-reaction"
            data-reaction="${y.id}"
            aria-label="${y.label}"
            title="${y.label}"
            style="color:${y.color}"
          >${u(y.icon,19,2.2)}</button>
        `).join("")}
      </div>

      ${D({screenLevel:!0,ctaHtml:`
          ${!t.isSpectator&&!t.isKids&&!t.isEnglish&&!t.isDaily&&!(t.isVip&&t.vipMode==="compat")?`
            <button type="button" class="btn btn-ghost btn-sm" data-action="open-custom-modal" title="سؤال من عندي">
              ${u("plus",15)}
              <span>سؤال</span>
            </button>
          `:""}
          ${e.type==="trivia"&&!t.isVip&&!t.isDaily&&!String(e.id).startsWith("pack-")&&!String(e.id).startsWith("custom-")?`
            <button type="button" class="btn btn-ghost btn-sm" data-action="report-question" ${t.reportedQuestions.includes(e.id)?"disabled":""}>
              <span>${t.reportedQuestions.includes(e.id)?"تم البلاغ":"بلّغ عن خطأ"}</span>
            </button>
          `:""}
          ${t.isVip?`
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-vip-wheel">
              ${u("wheel",15)}
              <span>الأحكام</span>
            </button>
          `:""}
          ${n?`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="next-round">
              <span>${i?"عرض النتائج ←":"التالي ←"}</span>
            </button>
          `:`
            <div class="pill is-gold" style="flex:1;justify-content:center;min-height:46px;border-radius:12px">
              <span>بانتظار قائد الغرفة ينتقل للتالي...</span>
            </div>
          `}
        `})}
    </div>
  `}function Kr(){return`
    <div class="modal-backdrop" data-action="close-custom-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="custom-q-title">
        <div class="row-between">
          <h3 id="custom-q-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem">
            أضف سؤالاً من عندك للجولة القادمة
          </h3>
          <button type="button" class="icon-btn" data-action="close-custom-modal" aria-label="إغلاق">
            ${u("close",18)}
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
            ${u("sparkles",18)}
            <span>أضفه للسؤال الجاي</span>
          </button>
        </form>
      </div>
    </div>
  `}function Wr(t){var i;const s=t.timeLeft<=4,e=document.getElementById("hud-timer-value");e&&(e.textContent=`${t.timeLeft}ث`),(i=document.getElementById("hud-timer"))==null||i.classList.toggle("is-urgent",s);const a=document.getElementById("hud-ring");a&&(a.setAttribute("class",`rm-ring ${Ya(t.timeLeft)}`),a.lastElementChild.style.strokeDashoffset=String(100-Qt(t)));const n=document.getElementById("hud-timebar");n&&(n.classList.toggle("is-urgent",s),n.firstElementChild.style.width=`${Qt(t)}%`)}function Ur(t){const s=document.getElementById("hud-answered-count");if(s){const a=t.players.filter(n=>!n.eliminated).length||t.players.length;s.textContent=`${Object.keys(t.answers).length}/${a}`}const e=document.getElementById("waiting-roster");if(e)for(const a of t.players){const n=e.querySelector(`[data-wait-id="${CSS.escape(a.id)}"]`);if(!n)continue;const i=t.answers[a.id]!==void 0;n.classList.toggle("is-answered",i);const o=n.querySelector(".wait-status");o&&(o.textContent=i?"جاوب!":"يفكر...",o.style.color=i?"var(--tint-green)":"var(--text-muted)")}}const Qr=450,Yr=1200;let Ye=null,Pe=0;function dt(){clearInterval(Ye),Ye=null}function ot(){dt(),Tt("turn"),Ye=setInterval(qr,250)}function qr(){const t=d.state;if(t.screen!=="play"||t.phase!=="question"){dt();return}if(t.gameMode==="buzzer"&&t.buzzerHolder&&t.buzzerDeadline){Xr(t);return}const s=Math.floor((Date.now()-(t.roundStartedAt||Date.now()))/1e3),e=Math.max(0,(t.roundDurationSec||15)-s);e===t.timeLeft&&e>0||(t.timeLeft=e,Wr(t),e>0&&e<=5&&b.tick(!0),e===0&&(dt(),Zr()))}function Xr(t){const s=Date.now()-t.buzzerDeadline;if(!(s<0)){if(t.playMode==="local"){qa("","انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔");return}Pe!==t.buzzerDeadline&&(t.buzzerHolder===t.myId?(Pe=t.buzzerDeadline,I.sendToServer("BUZZ_ANSWER",{value:"",roundIndex:t.currentIndex})):t.role==="host"&&s>=Yr&&(Pe=t.buzzerDeadline,I.sendToServer("BUZZ_TIMEOUT",{roundIndex:t.currentIndex})))}}function qa(t,s="إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔"){if(d.submitBuzzerLocal(d.state.buzzerHolder,t).resolved){vs();return}b.mismatch(),E(s,"error")}function Jr(){var e,a;const t=(((e=document.getElementById("open-answer-input"))==null?void 0:e.value)||"").trim().slice(0,90);if(((a=d.currentQuestion)==null?void 0:a.type)!=="number")return t;const s=ps(t);return s===null?"":String(s)}function Zr(){const t=d.state,s=Jr();if(t.playMode==="local"){if(t.gameMode==="buzzer"){vs();return}const n=d.activePlayerId;n&&t.answers[n]===void 0&&d.recordAnswer(n,s),Ja();return}const e=t.currentIndex,a=t.players.find(n=>n.id===t.myId);a&&!a.eliminated&&t.answers[t.myId]===void 0&&(d.recordAnswer(t.myId,s),I.sendToServer("SUBMIT_ANSWER",{value:s,roundIndex:e})),t.role==="host"&&setTimeout(()=>{const n=d.state;n.screen==="play"&&n.phase==="question"&&n.currentIndex===e&&I.sendToServer("FORCE_REVEAL",{roundIndex:e})},Qr)}function Xa(t){const s=d.state;if(s.phase==="question"){if(s.playMode==="local"){b.lockIn(),Tt("lock"),d.recordAnswer(d.activePlayerId,t),Ja();return}if(s.answers[s.myId]===void 0){if(!I.sendToServer("SUBMIT_ANSWER",{value:t,roundIndex:s.currentIndex})){E("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}b.lockIn(),Tt("lock"),d.recordAnswer(s.myId,t)}}}function Ja(){const t=d.state,s=d.getNextAliveLocalIndex(t.localTurnIndex+1);s>=0&&s<t.players.length?(dt(),d.setState({phase:"pass",localTurnIndex:s,fiftyEliminated:[]})):vs()}function tl(){const t=d.getQuestionTime(d.currentQuestion);d.setState({phase:"question",roundStartedAt:Date.now(),roundDurationSec:t,timeLeft:t}),ot()}function vs(){var s,e,a;dt();const t=d.evaluateRound();t&&Za(!!((a=(e=t.perPlayer)==null?void 0:e[(s=d.state.players[0])==null?void 0:s.id])!=null&&a.won))}function Za(t){fr(d.currentQuestion,()=>{t?(b.match(),Tt("win"),j(34)):(b.mismatch(),Tt("miss"))})}function el(){Ur(d.state)}const tn=180,sl=7;let qe=null;const $s=t=>t.playMode==="online"&&t.role==="host";function en(t,s){const e=d.state;if(e.isSpectator||!s)return;if(e.playMode==="local"){Ke({won:t==="crew",isSpy:!0});return}const a=!!(s.myIsSpy||(s.spyIds||[]).includes(e.myId));Ke({won:t==="spy"===a,isSpy:!0})}function et(){clearInterval(qe),qe=null}const sn=t=>Math.max(0,(t.durationSec||tn)-Math.floor((Date.now()-(t.startedAt||Date.now()))/1e3));function Zt(){et(),qe=setInterval(()=>{var n;const t=d.state,s=t.spyState;if(!t.isSpy||t.screen!=="play"||!s||s.phase!=="discuss"){et();return}const e=sn(s);if(e===s.timeLeft&&e>0)return;s.timeLeft=e;const a=document.getElementById("spy-timer-val");a&&(a.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`),(n=document.getElementById("spy-timer-pill"))==null||n.classList.toggle("is-urgent",e<=20),e>0&&e<=5&&b.tick(!0),e===0&&(et(),(t.playMode==="local"||t.role==="host")&&(E("انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!","gold"),on()))},250)}function an(t){const s=t.spyDurationSec||tn;return{...Qn(t.players,t.spyCat,t.players.length>=sl?2:1),cardVisible:!1,durationSec:s,timeLeft:s,votes:{},winner:null,resultHeadline:""}}function Ys(){et();const t=d.state;d.setState({screen:"play",isSpy:!0,spyState:{...an(t),phase:"reveal_roles",revealIdx:0,startedAt:0}})}function al(){et(),d.promoteSpectators();const t=d.state;if(t.players.length<3){E("يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس","error");return}const s=an(t),e=s.spyIds.includes(t.myId);d.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"discuss",myIsSpy:e,myWord:e?"":s.secretWord,startedAt:Date.now()}});for(const a of t.players)a.id!==t.myId&&Xe(a.id,!1);for(const a of t.spectators||[])Xe(a.id,!0);Zt()}function Xe(t,s){const{spyState:e,players:a}=d.state,n=!s&&e.spyIds.includes(t);I.sendToGuest(t,"SPY_ROLE",{isSpy:n,isSpectator:s,word:n||s?"":e.secretWord,categoryLabel:e.categoryLabel,starterQuestion:e.starterQuestion,durationSec:e.phase==="discuss"?sn(e):e.durationSec,players:a})}function nn(t){const s=t.phase==="spy_guess"||t.phase==="result";return{phase:t.phase,votes:t.votes||{},spyIds:s?t.spyIds:[],guessOptions:t.phase==="spy_guess"?t.guessOptions:[],secretWord:t.phase==="result"?t.secretWord:"",winner:t.winner,resultHeadline:t.resultHeadline}}function nl(t,s=!1){const e=d.state;!$s(e)||!e.spyState||(Xe(t,s),e.spyState.phase!=="discuss"&&I.sendToGuest(t,"SPY_STATE",nn(e.spyState)))}function te(t){const s=d.state,e={...s.spyState,...t};d.setState({spyState:e}),$s(s)&&I.broadcast("SPY_STATE",nn(e))}function Yt(t,s){const e=d.state.spyState;et(),te({phase:"result",winner:t,resultHeadline:s}),en(t,e),t==="spy"?b.match():b.fanfare(),j(55)}function on(){et(),d.state.spyState&&te({phase:"vote",votes:{}})}function rn(t){const{spyState:s,players:e}=d.state;if(t&&s.spyIds.includes(t)){te({phase:"spy_guess"}),b.pop();return}const a=e.find(n=>n.id===t);Yt("spy",a?`الشلة اتهمت ${a.name} وهو بريء! الجاسوس أفلت بالفوز!`:"تعادل في التصويت! الجاسوس أفلت بالفوز!")}function ln(t,s){const e=d.state,a=e.spyState;if(!a||a.phase!=="vote"||!e.players.some(i=>i.id===s))return;if(e.playMode==="local"){b.lockIn(),rn(s);return}if(a.votes[t]||s===t)return;const n={...a.votes,[t]:s};if(e.role==="guest"){b.lockIn(),I.sendToHost("SPY_VOTE",{targetId:s}),d.setState({spyState:{...a,votes:n}});return}b.tap(),te({votes:n}),Object.keys(n).length>=e.players.length&&Ss()}function Ss(){const t=d.state.spyState;if(!t||t.phase!=="vote")return;const s={};for(const n of Object.values(t.votes||{}))s[n]=(s[n]||0)+1;const e=Math.max(0,...Object.values(s)),a=Object.keys(s).filter(n=>s[n]===e);rn(a.length===1?a[0]:null)}function cn(t){const s=d.state,e=s.spyState;if(!s.isSpy||s.screen!=="play"||!e||e.phase==="result")return;if(!(e.spyIds||[]).some(n=>s.players.some(i=>i.id===n))){Yt("crew","غادر الجاسوس الغرفة! فازت الشلة!");return}if(e.phase!=="vote")return;const a=Object.fromEntries(Object.entries(e.votes||{}).filter(([n,i])=>n!==t&&i!==t));te({votes:a}),$s(s)&&s.players.length&&Object.keys(a).length>=s.players.length&&Ss()}function dn(t,s){const e=d.state,a=e.spyState;if(!(!a||a.phase!=="spy_guess")){if(e.playMode==="online"){if(e.role==="guest"){if(!a.myIsSpy)return;b.lockIn(),I.sendToHost("SPY_GUESS",{word:s});return}if(!a.spyIds.includes(t))return}s===a.secretWord?Yt("spy","كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!"):Yt("crew",`كفو يا شلة! الجاسوس خمّن «${s}» وطلعت غلط — فازت الشلة!`)}}function il(){var s;const t=d.state;((s=t.spyState)==null?void 0:s.phase)!=="spy_guess"||t.role!=="host"||Yt("crew","الجاسوس ما خمّن الكلمة — فازت الشلة!")}let ue=null;function rt(){ue&&(clearInterval(ue),ue=null)}function ke(){rt(),ue=setInterval(()=>{const t=d.state,s=t.tabooState;if(!t.isTaboo||t.screen!=="play"||!s||s.phase!=="turn"){rt();return}const e=Math.floor((Date.now()-(s.turnStartedAt||Date.now()))/1e3),a=Math.max(0,(s.turnDurationSec||60)-e);if(a===s.timeLeft&&a>0)return;s.timeLeft=a;const n=document.getElementById("taboo-timer-value"),i=document.getElementById("taboo-timer-pill");n&&(n.textContent=`${a}ث`),i&&i.classList.toggle("is-urgent",a<=8),a>0&&a<=5&&b.tick(!0),a===0&&(rt(),(t.playMode==="local"||t.role==="host")&&un())},250)}function $e(t,s=!1){const e=d.state;if(e.playMode!=="online"||e.role!=="host"||!e.tabooState)return;const a=e.tabooState,n=a.cards[a.cardIndex]||null,i=a.describerId,o=e.players.find(m=>m.id===t),r=!s&&t===i,l=o?o.team===a.activeTeam:!1,c=s?!1:r||!l,p=a.phase==="turn"?Math.floor((Date.now()-(a.turnStartedAt||Date.now()))/1e3):0,y=a.phase==="turn"?Math.max(0,(a.turnDurationSec||60)-p):a.timeLeft;I.sendToGuest(t,"TABOO_SYNC",{phase:a.phase,roundNum:a.roundNum,totalRounds:a.totalRounds,activeTeam:a.activeTeam,describerId:i,describerName:a.describerName,redScore:a.redScore,goldScore:a.goldScore,turnHits:a.turnHits,turnFaults:a.turnFaults,turnSkips:a.turnSkips,turnDurationSec:a.turnDurationSec,turnStartedAt:a.turnStartedAt,timeLeft:y,card:c?n:null,canSeeCard:c,isDescriber:r,isSpectator:s,players:e.players})}function bt(){const t=d.state;if(!(t.playMode!=="online"||t.role!=="host"||!t.tabooState)){for(const s of t.players)s.id!==t.myId&&$e(s.id,!1);for(const s of t.spectators||[])$e(s.id,!0)}}function Re(){d.state.playMode==="online"&&d.state.role==="host"&&d.promoteSpectators();const t=d.state,s=Yn(t.tabooCat||"tb_all",60);let e=t.players.map((i,o)=>({...i,team:i.team==="gold"?"gold":i.team==="red"||o%2===0?"red":"gold",score:0}));if(e.length>=2){const i=e.some(r=>r.team==="red"),o=e.some(r=>r.team==="gold");(!i||!o)&&(e=e.map((r,l)=>({...r,team:l%2===0?"red":"gold"})))}const a=e.find(i=>i.team==="red")||e[0],n={phase:"ready",cards:s,cardIndex:0,roundNum:1,totalRounds:Math.max(4,Math.min(8,e.length*2)),activeTeam:(a==null?void 0:a.team)||"red",describerId:(a==null?void 0:a.id)||"",describerName:(a==null?void 0:a.name)||"لاعب 1",redIdx:(a==null?void 0:a.team)==="red"?1:0,goldIdx:(a==null?void 0:a.team)==="gold"?1:0,redScore:0,goldScore:0,turnHits:0,turnFaults:0,turnSkips:0,turnDurationSec:t.tabooDurationSec||60,turnStartedAt:0,timeLeft:t.tabooDurationSec||60};d.setState({screen:"play",isTaboo:!0,players:e,tabooState:n,errorMsg:""}),b.joined(),bt()}function ol(){const s=d.state.tabooState;if(!s||s.phase!=="ready")return;const e={...s,phase:"turn",turnHits:0,turnFaults:0,turnSkips:0,turnStartedAt:Date.now(),timeLeft:s.turnDurationSec};d.setState({tabooState:e}),b.buzzer(),ke(),bt()}function pn(t){const s=d.state,e=s.tabooState;if(!e||e.phase!=="turn")return;if(s.playMode==="online"&&s.role!=="host"){I.sendToHost("TABOO_ACTION",{kind:t});return}let{redScore:a,goldScore:n,turnHits:i,turnFaults:o,turnSkips:r,cardIndex:l}=e;t==="correct"?(e.activeTeam==="gold"?n+=1:a+=1,i+=1,b.match()):t==="fault"?(e.activeTeam==="gold"?n=Math.max(0,n-1):a=Math.max(0,a-1),o+=1,b.mismatch(),E("كلمة ممنوعة! (-1 نقطة)","error")):t==="skip"&&(r+=1,b.tap()),l=e.cards.length?(l+1)%e.cards.length:0,d.setState({tabooState:{...e,redScore:a,goldScore:n,turnHits:i,turnFaults:o,turnSkips:r,cardIndex:l}}),bt()}function un(t=!1){rt();const e=d.state.tabooState;if(!e||!t&&e.phase!=="turn"||t&&e.phase!=="turn"&&e.phase!=="ready")return;const a=e.roundNum>=e.totalRounds,n={...e,phase:a?"done":"turn_end",timeLeft:0};d.setState({tabooState:n}),a?(b.fanfare(),j(55)):b.pop(),bt()}function rl(){const t=d.state,s=t.tabooState;if(!s||s.phase!=="turn_end")return;const e=s.activeTeam==="red"?"gold":"red",a=t.players.filter(c=>c.team!=="gold"),n=t.players.filter(c=>c.team==="gold");let i=s.redIdx,o=s.goldIdx,r;e==="gold"&&n.length?(r=n[o%n.length],o+=1):a.length?(r=a[i%a.length],i+=1):r=t.players[s.roundNum%t.players.length];const l={...s,phase:"ready",roundNum:s.roundNum+1,activeTeam:e,describerId:(r==null?void 0:r.id)||"",describerName:(r==null?void 0:r.name)||"لاعب",redIdx:i,goldIdx:o,cardIndex:s.cards.length?(s.cardIndex+1)%s.cards.length:0,timeLeft:s.turnDurationSec};d.setState({tabooState:l}),b.tap(),bt()}function mn(t){const s=d.state,e=s.tabooState;if(!(!s.isTaboo||s.screen!=="play"||!e||e.phase==="done")){if(s.players.length<2){rt(),d.setState({tabooState:{...e,phase:"done",timeLeft:0}}),bt();return}e.describerId===t&&(e.phase==="ready"||e.phase==="turn")?(rt(),E("غادر الواصف الحالي — تم إنهاء الدور للانتقال للاعب التالي","gold"),un(!0)):bt()}}async function xe(t,s){const e=new AbortController,a=setTimeout(()=>e.abort(),12e3);try{const n=await fetch(`${ya}${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s),signal:e.signal}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.error||"تعذر التحقق من الخادم");return i}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"):n}finally{clearTimeout(a)}}async function ll(t){return xe("/api/vip/auth",{passcode:t})}async function cl(t){return xe("/api/vip/guest-verify",{inviteKey:t})}async function dl(t){return xe("/api/vip/rotate",{token:t})}async function pl(t){return xe("/api/report",t)}function Me(t){if(!t)return;const s=JSON.stringify({hostToken:t});fetch(`${ya}/api/vip/revoke`,{method:"POST",headers:{"Content-Type":"application/json"},body:s,keepalive:!0,credentials:"omit"}).catch(()=>{})}const ul=720*1e3,ml=8,hl=12;let Je=null,Se=null,Ze=null;const yl=()=>({deck:ti(),compat:Zn(),wheel:Jn()});function hn({deck:t,compat:s,wheel:e}){Xn(t),ba(s),fa(e)}function yn(){for(const{src:t}of Object.values(ns))new Image().src=t}function ts(t){try{localStorage.setItem(`${F}name`,t)}catch{}}function ws(){clearInterval(Je),Je=null}async function qs(){const t=d.state;if(!t.isVip||t.playMode!=="online"){ws();return}const s=t.role==="host"?"vipHostToken":"vipGuestToken",e=t[s];if(e)try{const a=await dl(e);if(!(a!=null&&a.token)||d.state[s]!==e)return;s==="vipHostToken"&&(I.vipHostToken=a.token),d.setState({[s]:a.token})}catch{}}function ks(t=!1){ws(),Je=setInterval(qs,ul),t&&qs()}function bl(){const t=d.state;ws(),qt(),t.isVip&&t.role==="host"&&t.vipHostToken&&Me(t.vipHostToken),ga(),ba([]),fa({})}async function fl(t,s){if(d.state.connecting)return;b.tap(),t&&(d.state.myName=t,ts(t)),d.setState({connecting:!0,vipGateError:""});let e;try{e=await ll(s)}catch(o){b.mismatch(),d.setState({connecting:!1,vipGateError:o.message});return}const a=d.state.vipGateMode==="local",n=a&&d.state.vipMode==="compat"?e.compat:e.questions;if(!(n!=null&&n.length)){Me(e.hostToken),d.setState({connecting:!1,vipGateError:"أسئلة VIP غير متاحة الآن، حاول بعد قليل"});return}hn({deck:e.questions,compat:e.compat,wheel:e.wheelPrompts}),yn();const i=t||e.slot.label;ts(i),a?gl(e,i):await vl(e,i)}function gl(t,s){Me(t.hostToken),b.joined();const e=ct("local-0",s,0,!0,t.slot),a=ct("local-1",d.state.localNames[1]||"الشريك",1,!1);d.setState({...st,...Xt,isVip:!0,gameMode:"classic",vipSlot:t.slot,vipHostToken:"",vipInviteKey:"",myName:s,playMode:"local",role:"host",myId:e.id,players:[e,a],connecting:!1,showVipGate:!1}),d.startMatch(),ot()}async function vl(t,s){d.setState({...st,isVip:!0,gameMode:"classic",vipSlot:t.slot,vipHostToken:t.hostToken,vipInviteKey:t.inviteKey,myName:s,playMode:"online",role:"host",myId:"host",players:[ct("host",s,0,!0,t.slot)],maxPlayers:ml});try{await I.createVipRoomWithKey(t.inviteKey,t.hostToken)}catch(e){Me(t.hostToken),ga(),d.setState({isVip:!1,vipHostToken:"",vipInviteKey:"",connecting:!1,vipGateError:e.message});return}ks(),d.setState({screen:"lobby",roomCode:"VIP",connected:!0,connecting:!1,showVipGate:!1}),E("غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!","gold")}async function $l(t){if(d.state.connecting)return;b.tap();const s=t||"ضيف",e=d.state.pendingVipInvite;ts(s),d.setState({...st,isVip:!0,gameMode:"classic",vipInviteKey:e,myName:s,playMode:"online",role:"guest",connecting:!0,vipGateError:""});try{const a=await cl(e);yn();const{peerId:n}=await I.joinVipRoomByInvite(e);ks(),d.setState({screen:"lobby",vipGuestToken:(a==null?void 0:a.guestToken)||"",myId:n,roomCode:"VIP",connected:!0,connecting:!1,pendingVipInvite:""})}catch(a){d.setState({isVip:!1,role:"host",vipInviteKey:"",connecting:!1,vipGateError:a.message})}}function qt(){clearInterval(Se),clearTimeout(Ze),Se=null,Ze=null}function bn(){qt(),d.setState({showVipWheel:!1,vipWheelState:{...d.state.vipWheelState,spinning:!1}})}function Xs(t){d.setState({vipWheelState:t});const s=d.state;s.playMode==="online"&&s.role==="host"&&I.broadcast("VIP_WHEEL_SPIN",t)}function Sl(){const t=d.state,s=t.vipWheelState||{};if(s.spinning)return;const e=Math.floor(Math.random()*Bt.length),a=360/Bt.length,n=Number(s.angle)||0,i=360-(e*a+a/2)+(Math.random()*16-8),o=Math.ceil(n/360)*360+1440+i,r=new Set(s.usedKeys||[]),l=qn(Bt[e].id,r);r.add(l.key);const c=t.players.length?t.players:[{name:t.myName||"أنت"}],p={spinning:!0,angle:o,targetPlayer:c[Math.floor(Math.random()*c.length)].name,segment:Bt[e],prompt:l.text,usedKeys:[...r]};Xs(p),Pa(n,o),qt();let y=0;Se=setInterval(()=>{b.wheelTick(),y+=1,y>=hl&&clearInterval(Se)},240),Ze=setTimeout(()=>{qt(),!(!d.state.showVipWheel||!d.state.isVip)&&(Xs({...p,spinning:!1}),b.match(),j(30))},3450)}const Ht=6;let es="";function me(t){return String(t||"").replace(/[٠-٩]/g,s=>String(s.charCodeAt(0)-1632)).replace(/[۰-۹]/g,s=>String(s.charCodeAt(0)-1776)).replace(/\D/g,"")}const xs=()=>es;function Ms(t){es=me(t).slice(0,Ht),d.state.screen==="home"&&(d.state.roomCode=es)}function wl(t){const s=o=>{var r;return!!((r=o.classList)!=null&&r.contains("bc-otp-box"))},e=()=>Array.from(t.querySelectorAll(".bc-otp-box")),a=()=>{var o;return(o=t.querySelector('[data-action="join-room"]'))==null?void 0:o.click()};function n(){const o=e();Ms(o.map(r=>me(r.value).slice(0,1)).join("")),o.forEach(r=>r.classList.toggle("is-filled",!!r.value))}function i(o,r){var c;const l=e();[...r].forEach((p,y)=>{l[o+y]&&(l[o+y].value=p)}),n(),(c=l[Math.min(Ht-1,o+r.length)])==null||c.focus()}t.addEventListener("input",o=>{if(!s(o.target))return;const r=Number(o.target.dataset.otpIdx),l=me(o.target.value);if(o.target.value=l.slice(0,1),l.length>=Ht){i(0,l.slice(0,Ht));return}l?(b.tap(1),i(r,l)):n()}),t.addEventListener("paste",o=>{var l;if(!s(o.target))return;const r=me((l=o.clipboardData)==null?void 0:l.getData("text")).slice(0,Ht);r&&(o.preventDefault(),e().forEach(c=>{c.value=""}),i(0,r))}),t.addEventListener("keydown",o=>{if(!s(o.target))return;const r=e(),l=Number(o.target.dataset.otpIdx);o.key==="Backspace"&&!o.target.value&&r[l-1]?(b.tap(-1),r[l-1].value="",r[l-1].focus(),n()):o.key==="ArrowLeft"&&r[l-1]?(o.preventDefault(),r[l-1].focus()):o.key==="ArrowRight"&&r[l+1]?(o.preventDefault(),r[l+1].focus()):o.key==="Enter"&&(o.preventDefault(),a())})}const kl={isSpy:4,isTaboo:4},xl=[["isSpy","غرفة الجاسوس"],["isTaboo","غرفة الكلمة الممنوعة"],["isMostLikely","غرفة «مين فينا؟»"],["isKids","غرفة الأطفال"],["isEnglish","غرفة English Trivia"]];async function xt(t=""){var a;const s=d.state;if(s.connecting)return;b.tap();const e=(s.myName||"").trim()||"القائد";d.setState({...st,...Xt,...t?{[t]:!0}:{},playMode:"online",role:"host",myId:"host",myName:e,maxPlayers:Math.max(kl[t]||0,s.maxPlayers||6),gameMode:t&&t!=="isKids"&&t!=="isEnglish"?"classic":s.gameMode,players:[ct("host",e,0,!0)],connecting:!0,errorMsg:""});try{const{code:n}=await I.createRoom();d.setState({screen:"lobby",roomCode:n,connected:!0,connecting:!1});const i=((a=xl.find(([o])=>o===t))==null?void 0:a[1])||"غرفة شلتنا";E(`${i} مفتوحة بالكود #${n}`,"gold")}catch(n){d.setState({...st,connecting:!1,errorMsg:n.message})}}async function Js({display:t=!1}={}){if(d.state.connecting)return;b.tap();const s=xs();d.setState({...st,playMode:"online",role:"guest",gameMode:"classic",isDisplay:t,myName:(d.state.myName||"").trim()||"صديق",connecting:!0,errorMsg:""});try{const e=await I.joinRoom(s);d.setState({screen:"lobby",myId:e.peerId,roomCode:e.code,connected:!0,connecting:!1})}catch(e){d.setState({role:"host",isDisplay:!1,connecting:!1,errorMsg:e.message})}}function fn(){dt(),et(),rt()}function Ml(){fn(),qt(),d.promoteSpectators(),d.setState({screen:"lobby",showVipWheel:!1}),tt()}function jt(t=""){fn();const s=d.state,e=s.playMode==="online"&&s.role==="host"&&!s.isVip&&s.players.length>1;bl(),fe(),I.destroy(!e,e),Ms(""),gs(),d.setState({...st,...Xt,screen:"home",role:"host",roomCode:"",matchId:"",players:[],connected:!1,connecting:!1,reconnecting:!1,roomLocked:!1,showQr:!1,showInvite:!1,showCustomModal:!1,fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerPenalties:{},vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,showVipGate:!1,vipGateError:"",vipSlot:null,vipHostToken:"",vipGuestToken:"",vipInviteKey:"",pendingVipInvite:"",errorMsg:t})}function Tl({kind:t,state:s,elapsedMs:e,removedPlayerId:a}){var o,r;const n=d.state;if(n.role!=="host"||!s)return;const i=Date.now()-(Number(e)||0);if(t==="spy"){const l=(s.spyIds||[]).includes(n.myId);d.setState({screen:"play",isSpy:!0,spyState:{...s,startedAt:i,myIsSpy:l,myWord:l?"":s.secretWord,cardVisible:!1}}),a&&cn(a),((o=d.state.spyState)==null?void 0:o.phase)==="discuss"&&Zt();return}d.setState({screen:"play",isTaboo:!0,tabooState:{...s,turnStartedAt:i}}),a&&mn(a),((r=d.state.tabooState)==null?void 0:r.phase)==="turn"&&ke();for(const l of d.state.players)l.id!==n.myId&&$e(l.id,!1)}const Cl=["screen","playMode","role","myId","myName","roomCode","players","spectators","isSpectator","isDisplay","maxPlayers","isVip","vipMode","vipVibe","vipSlot","vipHostToken","vipGuestToken","vipInviteKey","vipCustomQuestions","isKids","isEnglish","isSpy","isMostLikely","isTaboo","spyState","tabooState","gameMode","selectedCats","difficulty","customTimerSec","roundCount","kidsCat","engCat","mostLikelyCat","tabooCat","tabooDurationSec","spyCat","spyDurationSec","matchId","statsRecorded","roomLocked","tournament"];function Zs(){const t=d.state;if(t.playMode!=="online"||t.screen==="home")return;const s=I.getSession();if(!s)return;const e=Object.fromEntries(Cl.map(a=>[a,t[a]]));Fi({peer:s,state:e,vip:t.isVip?yl():null})}function El(){let t=0;d.subscribe(()=>{clearTimeout(t),t=setTimeout(Zs,150)}),window.addEventListener("pagehide",Zs)}async function Il(){var n,i;const t=ji();if(!t)return;const s=xs(),e=d.state.pendingVipInvite;if(s&&s!==t.state.roomCode||e&&e!==t.state.vipInviteKey){fe();return}t.vip&&hn(t.vip),d.setState({...t.state,pendingVipInvite:"",showVipGate:!1,connected:!1}),t.state.isEnglish&&Ft();try{await I.resume(t.peer)}catch(o){jt(),E(o.message||"انتهت الغرفة السابقة","error");return}d.setState({connected:!0});const a=d.state;a.isVip&&ks(!0),a.role==="host"&&(!I.hasServerMatch&&!a.isSpy&&!a.isTaboo&&a.screen!=="lobby"&&d.setState({screen:"lobby"}),d.state.screen==="lobby"&&!I.hasServerMatch&&tt()),a.isSpy&&a.screen==="play"&&((n=a.spyState)==null?void 0:n.phase)==="discuss"&&Zt(),a.isTaboo&&a.screen==="play"&&((i=a.tabooState)==null?void 0:i.phase)==="turn"&&ke(),E("عدت إلى غرفتك 👋","gold")}function Oe(t,s,e,a,n,i){t.beginPath(),t.moveTo(s+i,e),t.lineTo(s+a-i,e),t.quadraticCurveTo(s+a,e,s+a,e+i),t.lineTo(s+a,e+n-i),t.quadraticCurveTo(s+a,e+n,s+a-i,e+n),t.lineTo(s+i,e+n),t.quadraticCurveTo(s,e+n,s,e+n-i),t.lineTo(s,e+i),t.quadraticCurveTo(s,e,s+i,e),t.closePath()}async function Al(t,s,e=null){try{await Promise.race([document.fonts.load("900 40px Rubik","شلتنا 10"),new Promise(S=>setTimeout(S,1200))])}catch{}const a=document.createElement("canvas");a.width=1080,a.height=1350;const n=a.getContext("2d");if(!n)return!1;const i=n.createLinearGradient(0,0,1080,1350);i.addColorStop(0,"#09090F"),i.addColorStop(.5,"#13101B"),i.addColorStop(1,"#08080C"),n.fillStyle=i,n.fillRect(0,0,1080,1350);const o=n.createRadialGradient(220,220,10,220,220,420);o.addColorStop(0,"rgba(225, 29, 72, 0.28)"),o.addColorStop(1,"rgba(225, 29, 72, 0)"),n.fillStyle=o,n.fillRect(0,0,1080,1350);const r=n.createRadialGradient(860,1080,10,860,1080,460);r.addColorStop(0,"rgba(245, 158, 11, 0.24)"),r.addColorStop(1,"rgba(245, 158, 11, 0)"),n.fillStyle=r,n.fillRect(0,0,1080,1350),Oe(n,56,56,968,1238,42),n.fillStyle="rgba(18, 19, 28, 0.88)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(251, 191, 36, 0.45)",n.stroke(),n.textAlign="center",n.direction="rtl",Oe(n,370,112,340,62,31),n.fillStyle="rgba(225, 29, 72, 0.22)",n.fill(),n.strokeStyle="rgba(244, 63, 94, 0.55)",n.lineWidth=2,n.stroke(),n.fillStyle="#FDA4AF",n.font="800 30px Rubik, sans-serif",n.fillText("تحدي شلتنا أونلاين",540,153);const l=s[0];let c="زعيم الشلة لهذه الجلسة",p=(l==null?void 0:l.name)||"بطل الشلة",y=`${(l==null?void 0:l.score)||0} نقطة  •  ${t.history.length} جولات`;if(t.isVip&&t.vipMode==="compat"){const S=Math.max(1,t.history.length),A=t.history.filter(P=>P.compatMatched).length,H=Math.round(A/S*100);c="مقياس توافق الشريكين (VIP)",p=`${H}% توافق!`,y=`تطابق في ${A} من ${S} جولات`}else t.isDaily&&t.dailyResult?(c="تحدي اليوم العالمي — شلتنا",p=`${t.dailyResult.correctCount} / ${t.dailyResult.total} صح`,y=`${(l==null?void 0:l.score)||0} نقطة  •  سلسلة ${t.dailyResult.streak||1} يوم`):t.gameMode==="teams"&&e?(c="بطل تحدي الفرق",e.red>e.gold?p="الفريق القرمزي":e.gold>e.red?p="الفريق الذهبي":p="تعادل تاريخي بين الفريقين!",y=`القرمزي ${e.red}  VS  الذهبي ${e.gold}`):t.gameMode==="buzzer"?c="بطل الجرس السريع":t.gameMode==="survival"?c="الناجي الأخير في طور البقاء":t.isMostLikely?c="بطل «مين فينا؟»":t.isKids?c="بطل مغامرة الأطفال":t.isEnglish&&(c="English Trivia Champion");n.fillStyle="#FBBF24",n.font="700 36px Rubik, sans-serif",n.fillText(c,540,260),n.fillStyle="#FFFFFF",n.font="900 78px Rubik, sans-serif",n.fillText(p.slice(0,22),540,368),n.fillStyle="#CBD5E1",n.font="700 34px Rubik, sans-serif",n.fillText(y,540,440);const m=s.slice(0,5);let f=520;m.forEach((S,A)=>{Oe(n,110,f,860,108,22),n.fillStyle=A===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.04)",n.fill(),n.strokeStyle=A===0?"rgba(251, 191, 36, 0.5)":"rgba(255, 255, 255, 0.1)",n.lineWidth=2,n.stroke(),n.fillStyle=A===0?"#FBBF24":"#94A3B8",n.font="900 36px Rubik, sans-serif",n.textAlign="right",n.fillText(`#${A+1}  ${S.name}`,925,f+66),n.fillStyle="#FBBF24",n.font="800 36px Rubik, sans-serif",n.textAlign="left",n.fillText(`${S.score} نقطة`,155,f+66),f+=126});const M=[...s].filter(S=>S.speedSamples>0).sort((S,A)=>S.totalSpeedMs/S.speedSamples-A.totalSpeedMs/A.speedSamples)[0],$=[...s].sort((S,A)=>(A.bestStreak||0)-(S.bestStreak||0))[0];if(M||$){n.textAlign="center",n.fillStyle="#94A3B8",n.font="700 28px Rubik, sans-serif";const S=[];M&&S.push(`⚡ البرق: ${M.name}`),$&&$.bestStreak>=2&&S.push(`🔥 السلسلة: ${$.name} (${$.bestStreak}×)`),S.length&&n.fillText(S.join("   •   "),540,1175)}n.textAlign="center",n.fillStyle="#64748B",n.font="600 26px Rubik, sans-serif",n.fillText("akanatry.github.io/nabd-game",540,1230);const v=await new Promise(S=>a.toBlob(S,"image/png"));if(!v)return!1;const k=new File([v],"shillatna-winner.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[k]}))try{return await navigator.share({title:"نتيجة تحدي شلتنا",text:`${c}: ${p} (${y})`,files:[k]}),"shared"}catch{}const w=URL.createObjectURL(v),C=document.createElement("a");return C.href=w,C.download="shillatna-winner.png",document.body.appendChild(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(w),5e3),"downloaded"}const De={busy:!1},Ts=t=>async s=>{if(!De.busy){De.busy=!0;try{await t(s)}finally{De.busy=!1}}},G=(t,s)=>({btn:e})=>{b.tap(),d.setState({[t]:s(e)}),fs()},ee=(t,s)=>({btn:e})=>{b.tap(),d.setState({[t]:s(e)})},yt=(t,s)=>({[`close-${t}`]:s,[`close-${t}-bg`]:e=>{e.e.target===e.btn&&s(e)}}),Kt=(t,s,e,a=()=>({}))=>({[`open-${t}-gate`]:()=>{b.tap(),d.setState({[s]:!0,errorMsg:"",...a()})},...yt(`${t}-gate`,()=>d.setState({[s]:!1})),[`set-${t}-gate-mode`]:ee(e,n=>n.dataset.mode)}),Ll=650,_l=350,zl={fifty:"50:50 — تم حذف إجابتين خاطئتين!",time:"+10 ثوانٍ إضافية للتفكير!",double:"بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!"};let ta=0,ea=0;function Pl(){d.promoteSpectators();const t=d.state,s=d.buildDeckForCurrentSettings();if(!s.length){E("لا توجد أسئلة لهذا الاختيار — جربوا تصنيفاً آخر","error");return}I.sendToServer("START_MATCH",{deck:s,players:t.players,gameMode:t.gameMode,customTimerSec:t.customTimerSec,isVip:t.isVip,isCompat:t.isVip&&t.vipMode==="compat",isKids:t.isKids,isEnglish:t.isEnglish,isMostLikely:t.isMostLikely})}const sa=Ts(async()=>{b.joined(),await ur();const t=d.state;if(t.screen!=="home"){if(t.playMode==="online"){Pl();return}d.startMatch().length?ot():E("لا توجد أسئلة لهذا الاختيار — جربوا تصنيفاً آخر","error")}}),Rl={"open-daily-modal":()=>{b.tap(),d.setState({showDailyModal:!0,errorMsg:""})},...yt("daily-modal",()=>d.setState({showDailyModal:!1})),"start-daily-challenge":({s:t})=>{b.joined();const s=ct("local-0",t.myName||"بطل اليوم",0,!0);d.setState({...st,...Xt,isDaily:!0,gameMode:"classic",playMode:"local",role:"host",myId:s.id,players:[s]}),d.startMatch(),ot()},"share-daily-result":({s:t})=>{b.stamp();const s=t.dailyResult||ms();if(s)return Ut(Ci(s,Et().currentStreak||1),"تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥")},"start-local":Ts(async()=>{b.joined(),await ja();const t=d.state;t.screen!=="home"||t.connecting||(d.seatLocalPlayers(Math.min(8,Math.max(2,t.localPlayerCount||2)),{gameMode:t.gameMode}),d.startMatch(),ot())}),"start-online":sa,rematch:sa,"pick-answer":({btn:t})=>Xa(t.dataset.value),"unlock-pass":()=>{b.tap(),tl()},"buzz-claim":({btn:t,s})=>{s.playMode==="online"?I.sendToServer("BUZZ_CLAIM",{roundIndex:s.currentIndex}):d.claimBuzzerLocal(t.dataset.player||s.myId)&&b.buzzer()},"buzz-answer":({btn:t,s})=>{b.lockIn();const{value:e}=t.dataset;s.playMode==="online"?I.sendToServer("BUZZ_ANSWER",{value:e,roundIndex:s.currentIndex}):qa(e)},"use-lifeline":({btn:t,s})=>{const{kind:e}=t.dataset;if(s.playMode==="online"){b.tap(),I.sendToServer("USE_LIFELINE",{kind:e,roundIndex:s.currentIndex});return}d.useLifeline(d.activePlayerId,e)&&(b.lifeline(),E(zl[e],"gold"))},"force-reveal":({s:t})=>{t.playMode!=="online"||t.role!=="host"||t.phase!=="question"||(b.tap(),I.sendToServer("FORCE_REVEAL",{roundIndex:t.currentIndex}))},"vote-open":({btn:t,s})=>{const e=t.dataset.target;s.playMode==="online"?I.sendToServer("OPEN_VOTE",{targetId:e}):d.voteBestOpenAnswer("local-group",e)&&(b.match(),j(22))},"next-round":({s:t})=>{if(t.phase!=="reveal"||Date.now()-ea<_l)return;if(ea=Date.now(),b.tap(),t.playMode==="online"){const a=t.currentIndex+1>=t.deck.length;I.sendToServer("NEXT_ROUND",{tieBreakerQuestion:a&&d.needsTieBreaker()?d.buildTieBreakerQuestion():null});return}const{continued:s,tieBreaker:e}=d.nextRound();if(!s){dt(),b.fanfare(),j(60);return}e&&E("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),ot()},"send-reaction":({btn:t,s})=>{var i;if(Date.now()-ta<Ll)return;ta=Date.now();const e=t.dataset.reaction,a=s.playMode==="online",n=a&&((i=s.players.find(o=>o.id===s.myId))==null?void 0:i.name)||"";b.pop(),ys(e,n),a&&(s.role==="host"?I.broadcast("REACTION",{reactionId:e,senderName:n}):I.sendToHost("REACTION",{reactionId:e,senderName:n}))},"open-custom-modal":()=>{b.tap(),d.setState({showCustomModal:!0})},...yt("custom-modal",()=>d.setState({showCustomModal:!1})),"share-winner-card":async({s:t})=>{b.pop();const s=t.gameMode==="teams"&&!t.isVip?d.getTeamScores():null,e=await Al(t,d.getRankedPlayers(),s);e==="downloaded"?E("تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!","gold"):e==="shared"&&E("تمت مشاركة بطاقة الفوز بنجاح!","gold")}},le=(t,s,e,a)=>Math.min(e,Math.max(s,Number(t)||a));function Ne(t,s){b.joined(),d.seatLocalPlayers(t,s),d.startMatch(),ot()}const Ol={...Kt("ml","showMostLikelyGate","mlGateMode"),"select-ml-cat":G("mostLikelyCat",t=>t.dataset.cat),"start-ml-local":({s:t})=>Ne(le(t.localPlayerCount,2,8,3),{isMostLikely:!0}),"create-ml-online":()=>xt("isMostLikely"),...Kt("kids","showKidsGate","kidsGateMode",()=>({difficulty:"all",customTimerSec:0})),"select-kids-cat":G("kidsCat",t=>t.dataset.cat),"select-kids-count":ee("kidsPlayerCount",t=>le(t.dataset.count,1,4,1)),"start-kids-local":({s:t})=>Ne(le(t.kidsPlayerCount,1,4,1),{isKids:!0,label:"بطل"}),"create-kids-room":()=>xt("isKids"),...Kt("eng","showEnglishGate","engGateMode",()=>(Ft(),{})),"select-eng-cat":G("engCat",t=>t.dataset.cat),"start-eng-local":Ts(async()=>{await Ft();const t=d.state;t.screen!=="home"||!t.showEnglishGate||Ne(le(t.localPlayerCount,1,4,1),{isEnglish:!0,label:"Player"})}),"create-eng-room":()=>(Ft(),xt("isEnglish"))},ss=[{id:"quiz",label:"أسئلة",flag:null},{id:"ml",label:"مين فينا؟",flag:"isMostLikely"},{id:"spy",label:"الجاسوس",flag:"isSpy"},{id:"taboo",label:"الممنوعة",flag:"isTaboo"}];function Dl(t){const s=ss.find(e=>e.id===t);return s?{isSpy:!1,isTaboo:!1,isMostLikely:!1,isKids:!1,isEnglish:!1,[s.flag||"isSpy"]:!!s.flag}:null}const Dt=(t,s,e,a="")=>`<button type="button" class="btn btn-sm ${e}" data-action="${t}" ${a}><span>${s}</span></button>`;function Nl(t){var l;if(t.playMode!=="online"||t.isVip||t.isDaily)return"";const s=t.screen==="lobby";if(!s&&!za(t))return"";const e=t.tournament,a=t.role==="host"&&!t.isDisplay;if(!e)return s&&a?Dt("tourney-start","ابدأ بطولة السهرة 🏆","btn-gold"):"";const n=Ji(e),i=c=>c.points>0&&c.points===n[0].points,o=n.filter(i).map(c=>c.name),r=((l=ss.find(c=>c.flag&&t[c.flag]))==null?void 0:l.id)||"quiz";return`
    <div class="panel stack-sm rm-tourney">
      <div class="row-between">
        <span class="pill is-gold">${u("trophy",14)} <span>بطولة السهرة</span></span>
        <span class="field-label">لعبنا: ${e.games}</span>
      </div>
      ${e.over&&o.length?`<h2 class="hero-title rm-champion" style="font-size:1.5rem;text-align:center">👑 بطل السهرة: <span>${h(o.join(" و "))}</span></h2>`:""}
      ${n.map((c,p)=>`
        <div class="leaderboard-row ${i(c)?"is-first":""}">
          <strong>${p+1}. ${h(c.name)}</strong>
          <div style="display:flex;align-items:center;gap:8px">
            ${!e.over&&c.last?`<span class="pill tabular">+${c.last}</span>`:""}
            <strong class="tabular" style="color:var(--accent-gold-bright)">${c.points}</strong>
          </div>
        </div>
      `).join("")||'<p class="hero-sub" style="text-align:center">ابدؤوا أول لعبة لتظهر النقاط</p>'}
      ${a&&s&&!e.over?`
        <span class="field-label">اللعبة التالية</span>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${ss.map(c=>Dt("tourney-game",c.label,r===c.id?"btn-primary":"btn-ghost",`data-game="${c.id}" aria-pressed="${r===c.id}"`)).join("")}
        </div>
      `:""}
      ${a?`
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${!s&&!e.over?Dt("back-lobby","اللعبة التالية ←","btn-primary"):""}
          ${!e.over&&e.games>0?Dt("tourney-finish","توّجوا البطل","btn-gold"):""}
          ${Dt("tourney-stop",e.over?"إغلاق البطولة":"إلغاء البطولة","btn-ghost")}
        </div>
      `:""}
    </div>
  `}const Vl=[0,10,15,20,30,45],Bl=[["isSpy","تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة:"],["isTaboo","تعالوا نلعب الكلمة الممنوعة أونلاين في شلتنا! كود الغرفة:"],["isKids","تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة:"],["isEnglish","Join our English Trivia challenge on Shillatna! Room code:"]],Hl=t=>t.role==="host"&&t.playMode==="online",he=t=>s=>Hl(s.s)?t(s):void 0;function Gl({btn:t,s}){const{cat:e}=t.dataset,a=s.selectedCats.filter(o=>o!=="all"),n=!a.includes(e);b.tap(e==="all"||n?1:-1);const i=e==="all"?[]:n?[...a,e]:a.filter(o=>o!==e);d.setState({selectedCats:i.length?i:["all"],activePackId:""}),fs()}const ce=t=>he(s=>{b.tap(),t(s),bs()}),Fl={"set-play-mode":({btn:t})=>{b.tap(),d.setState({playMode:t.dataset.mode,errorMsg:""})},"select-max-players":G("maxPlayers",t=>Number(t.dataset.count)),"select-local-count":ee("localPlayerCount",t=>Number(t.dataset.count)),"select-game-mode":G("gameMode",t=>K(pe,t.dataset.mode,"classic")),"select-difficulty":G("difficulty",t=>K(xa,t.dataset.difficulty,"all")),"select-timer":G("customTimerSec",t=>K(Vl,Number(t.dataset.seconds),0)),"select-rounds":G("roundCount",t=>Number(t.dataset.rounds)),"toggle-cat":Gl,"toggle-player-team":({btn:t,s})=>{s.role==="host"&&(b.tap(),d.togglePlayerTeam(t.dataset.player),fs())},"create-room":()=>xt(),"join-room":()=>Js(),"join-display":()=>Js({display:!0}),"leave-room":()=>jt(),"back-home":()=>jt(),"back-lobby":Ml,"brand-home":({s:t})=>{t.screen!=="home"&&(t.screen==="play"&&!window.confirm("هل تريد الخروج من الجولة الحالية؟")||jt())},"toggle-invite":({s:t})=>{b.tap(),d.setState({showInvite:!t.showInvite})},"toggle-qr":({s:t})=>{b.tap(),d.setState({showQr:!t.showQr})},"toggle-room-lock":he(({s:t})=>{b.tap(),I.setRoomLock(!t.roomLocked),E(t.roomLocked?"فُتحت الغرفة للانضمام":"قُفلت الغرفة — لن يدخل لاعبون جدد","gold")}),"transfer-host":he(({btn:t})=>{t.dataset.player&&(b.pop(),I.sendToServer("TRANSFER_HOST",{targetId:t.dataset.player}))}),"remove-player":he(({btn:t,s})=>{const e=s.players.find(a=>a.id===t.dataset.player);!e||e.id===s.myId||window.confirm(`إخراج «${e.name}» من الغرفة؟`)&&(b.pop(),I.kickGuest(e.id,"أخرجك قائد الغرفة"),E(s.roomLocked?`خرج ${e.name}`:`خرج ${e.name}. اقفل الغرفة إن أردت ألا يعود`,"gold"))}),"copy-link":({s:t})=>(b.stamp(),Us(),Ut(Ct(t.roomCode),"تم نسخ رابط دعوة شلتنا!")),"copy-code":({s:t})=>(b.stamp(),Us(),Ut(t.roomCode,`تم نسخ الكود ${t.roomCode}`)),"share-whatsapp":({s:t})=>{var e;b.tap();const s=((e=Bl.find(([a])=>t[a]))==null?void 0:e[1])||"تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة:";Ka(`${s} ${t.roomCode}
${Ct(t.roomCode)}`)},"tourney-start":ce(()=>d.setState({tournament:qi()})),"tourney-stop":ce(()=>d.setState({tournament:null})),"tourney-finish":ce(({s:t})=>{t.tournament&&(d.setState({tournament:{...t.tournament,over:!0}}),b.fanfare(),j(90))}),"tourney-game":ce(({btn:t,s})=>{const e=s.screen==="lobby"&&Dl(t.dataset.game);e&&(d.setState(e),tt())})},jl=["theme","stats","group","packs"],Nt=()=>d.setState({});function Ve(t){b.tap(),d.setState({showSettingsModal:!0,settingsTab:t})}const Kl={"toggle-mute":()=>{b.toggleMute(),Nt()},"open-settings-modal":()=>Ve("theme"),"open-stats-modal":()=>Ve("stats"),...yt("settings-modal",()=>d.setState({showSettingsModal:!1})),"set-settings-tab":({btn:t})=>Ve(jl.includes(t.dataset.tab)?t.dataset.tab:"theme"),"install-pwa":or,"select-theme":({btn:t})=>{b.pop(),d.setState({activeTheme:Aa(t.dataset.theme)}),E("تم تغيير مظهر شلتنا بنجاح","gold")},"toggle-vibration":()=>{cr(),Nt()},"set-font-size":({btn:t})=>{b.tap(),Ga(t.dataset.size),Nt()},"select-pack":({btn:t,s})=>{b.tap(),d.setState({activePackId:s.activePackId===t.dataset.id?"":t.dataset.id})},"edit-pack":({btn:t})=>{b.tap(),d.setState({editingPackId:t.dataset.id||"",editingQuestion:-1})},"delete-pack":({btn:t})=>{window.confirm("حذف هذه الحزمة نهائياً؟")&&(pi(t.dataset.id),d.setState({activePackId:"",editingPackId:""}))},"edit-pack-question":({btn:t,s})=>{var i,o;b.tap();const e=Number(t.dataset.index),a=(i=Z().find(r=>r.id===s.editingPackId))==null?void 0:i.questions[e];if(!a)return;d.setState({editingQuestion:e});const n={"pack-q-text":a.text,"pack-q-answer":a.answer,"pack-q-w1":a.wrong[0],"pack-q-w2":a.wrong[1],"pack-q-w3":a.wrong[2]};for(const[r,l]of Object.entries(n)){const c=document.getElementById(r);c&&(c.value=l||"")}(o=document.getElementById("pack-q-text"))==null||o.focus()},"remove-pack-question":({btn:t,s})=>{const e=Z().find(a=>a.id===s.editingPackId);e&&(e.questions.splice(Number(t.dataset.index),1),ye(e),d.setState({editingQuestion:-1}))},"share-pack":({btn:t})=>{const s=Z().find(a=>a.id===t.dataset.id);if(!s)return;const e=new URL(window.location.pathname,window.location.origin);return e.hash=`pack=${hi(s)}`,Ut(e.toString(),"تم نسخ رابط الحزمة — أرسله للشلة")},"clear-group-history":()=>{window.confirm("تصفير سجل الشلة على هذا الجهاز؟")&&(ci(),Nt())},"reset-memory":()=>{b.tap(),lt.reset(),E("تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!","gold"),Nt()},"report-question":async({s:t})=>{const s=d.currentQuestion;if(!(!s||t.reportedQuestions.includes(s.id))){b.tap(),lt.markReported(s.id);try{await pl({id:s.id,text:s.text,answer:s.answer||""}),d.setState({reportedQuestions:[...d.state.reportedQuestions,s.id]}),E("شكراً، وصلنا بلاغك ولن يظهر السؤال لك مجدداً","gold")}catch(e){E(e.message,"error")}}},"offline-download":async()=>{b.tap(),E("جارٍ تحميل الأسئلة للعب بدون إنترنت...","gold");const t=await Na();await Da(),E(t.ok?"جاهز! اللعب على نفس الجهاز يعمل بدون إنترنت":"تعذر تحميل بعض الملفات — حاول مجدداً",t.ok?"gold":"error")}},de=t=>{const{spyState:s}=d.state;s&&d.setState({spyState:{...s,...t}})},aa=()=>{b.joined(),al()},Wl={...Kt("spy","showSpyGate","spyGateMode"),"select-spy-cat":G("spyCat",t=>t.dataset.cat),"select-spy-duration":G("spyDurationSec",t=>Number(t.dataset.seconds)||180),"select-spy-count":ee("spyPlayerCount",t=>Number(t.dataset.count)||4),"start-spy-local":({s:t})=>{b.joined(),d.seatLocalPlayers(Math.min(8,Math.max(3,t.spyPlayerCount||4)),{isSpy:!0}),Ys()},"create-spy-room":()=>xt("isSpy"),"start-spy-online":aa,"spy-show-card":()=>{b.tap(),de({cardVisible:!0})},"spy-toggle-my-card":({s:t})=>{var s;b.tap(),de({cardVisible:!((s=t.spyState)!=null&&s.cardVisible)})},"spy-next-card":({s:t})=>{const s=t.spyState;if(s){if(b.tap(),s.revealIdx+1<t.players.length){de({revealIdx:s.revealIdx+1,cardVisible:!1});return}de({phase:"discuss",cardVisible:!1,startedAt:Date.now(),timeLeft:s.durationSec||180}),Zt()}},"spy-start-vote":()=>{b.pop(),on()},"spy-cast-vote":({btn:t,s})=>ln(s.myId,t.dataset.target),"spy-finish-vote":()=>{b.pop(),Ss()},"spy-guess-word":({btn:t,s})=>dn(s.myId,t.dataset.word),"spy-skip-guess":il,"spy-rematch":({s:t})=>{if(t.playMode!=="local"){aa();return}b.joined(),Ys()}},na=t=>[2,4,6,8].includes(Number(t))?Number(t):4,Ul={...Kt("taboo","showTabooGate","tabooGateMode"),"select-taboo-cat":G("tabooCat",t=>t.dataset.cat),"select-taboo-duration":G("tabooDurationSec",t=>Number(t.dataset.seconds)||60),"select-taboo-count":ee("tabooPlayerCount",t=>na(t.dataset.count)),"start-taboo-local":({s:t})=>{d.seatLocalPlayers(na(t.tabooPlayerCount),{isTaboo:!0}),Re()},"create-taboo-online":()=>xt("isTaboo"),"start-taboo-online":()=>Re(),"taboo-replay":()=>Re(),"taboo-begin-turn":()=>ol(),"taboo-act":({btn:t})=>pn(t.dataset.kind),"taboo-next-turn":()=>rl()},Ql={"open-vip-gate":()=>{b.tap(),d.setState({showVipGate:!0,vipGateError:""})},...yt("vip-gate",()=>d.setState({showVipGate:!1,vipGateError:""})),...yt("vip-invite",()=>{gs(),d.setState({pendingVipInvite:"",vipGateError:""})}),"set-vip-gate-mode":({btn:t})=>{b.tap(),d.setState({vipGateMode:t.dataset.mode,vipGateError:""})},"select-vip-mode":G("vipMode",t=>t.dataset.mode==="compat"?"compat":"classic"),"select-vip-vibe":G("vipVibe",t=>t.dataset.vibe),"remove-vip-custom-q":({btn:t,s})=>{b.tap();const e=Number(t.dataset.index);d.setState({vipCustomQuestions:(s.vipCustomQuestions||[]).filter((a,n)=>n!==e)})},"open-vip-wheel":()=>{b.tap(),d.setState({showVipWheel:!0})},...yt("vip-wheel",bn),"spin-vip-wheel":Sl,"copy-vip-link":({s:t})=>(b.stamp(),Ut(Ct("",!0,t.vipInviteKey),"تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!")),"share-vip-whatsapp":({s:t})=>{b.tap(),Ka(`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:
${Ct("",!0,t.vipInviteKey)}`)}},Yl=3,ia=10,q=(t,s)=>{var e;return(((e=t.querySelector(s))==null?void 0:e.value)||"").trim()},oa={"open-answer":t=>{var n;const s=t.querySelector("#open-answer-input");let e=q(t,"#open-answer-input"),a=e?"":"اكتب إجابتك أولاً";if(e&&((n=d.currentQuestion)==null?void 0:n.type)==="number"){const i=ps(e);i===null?a="اكتب رقماً فقط":e=String(i)}if(a){E(a,"error"),s==null||s.focus();return}Xa(e)},"vip-enter":t=>fl(q(t,"#vip-name-input"),q(t,"#vip-pass-input")),"vip-guest-join":t=>$l(q(t,"#vip-guest-name-input")),"vip-custom-q":t=>{const s=q(t,"#vip-custom-q-input").slice(0,140),e=d.state.vipCustomQuestions||[];!s||e.length>=ia||(t.reset(),d.setState({vipCustomQuestions:[...e,{id:`vip-cust-${Date.now()}`,type:"open",text:s,placeholder:"اكتب إجابتك بصراحة...",art:"candle"}]}),b.pop(),E(`تمت إضافة سؤالك الخاص للجلسة (${e.length+1}/${ia})`,"gold"))},"new-pack":t=>{const s=ye({name:q(t,"#pack-name"),questions:[]});s?d.setState({editingPackId:s.id}):E("وصلت للحد الأقصى من الحزم","error")},"pack-question":t=>{const{editingPackId:s,editingQuestion:e}=d.state,a=Z().find(r=>r.id===s);if(!a)return;const n={text:q(t,"#pack-q-text"),answer:q(t,"#pack-q-answer"),wrong:["#pack-q-w1","#pack-q-w2","#pack-q-w3"].map(r=>q(t,r)).filter(Boolean)},i=[...a.questions];e>=0&&e<i.length?i[e]=n:i.push(n);const o=ye({...a,questions:i});if(!o||o.questions.length!==i.length){E("تأكد أن الإجابة الصحيحة مختلفة عن الخاطئة، وأن الحزمة غير ممتلئة","error");return}t.reset(),d.setState({editingQuestion:-1})},"custom-question":t=>{const s=q(t,"#custom-q-input");if(!s)return;const e=d.state,a=e.playMode==="online",n=a?e.myId:"local-host",i=e.customCountByPlayer[n]||0;if(i>=Yl){E("وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)","error"),d.setState({showCustomModal:!1});return}if(d.setState({customCountByPlayer:{...e.customCountByPlayer,[n]:i+1},showCustomModal:!1}),a){I.sendToServer("CUSTOM_Q",{text:s});return}d.injectCustomQuestion(s,""),b.pop(),E("تمت إضافة سؤالك للجولة الجاية!","gold")}};function ql(t){for(const s of t.querySelectorAll('[role="tablist"]'))for(const e of s.querySelectorAll("button"))e.setAttribute("role","tab"),e.setAttribute("aria-selected",String(e.classList.contains("is-active")));for(const s of t.querySelectorAll('button[data-action^="select-"], button[data-action="toggle-cat"]'))s.hasAttribute("role")||s.hasAttribute("aria-pressed")||s.setAttribute("aria-pressed",String(s.matches(".is-active, .is-selected")))}const Xl='button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]',Jl=t=>[...t.querySelectorAll(Xl)].filter(s=>s.getClientRects().length),gn=t=>[...t.querySelectorAll('[role="dialog"]')].pop()||null;function Zl(t){if(!t||t===document.body)return"";if(t.id)return`#${CSS.escape(t.id)}`;const{action:s}=t.dataset;if(!s)return"";const e=["mode","cat","tab","id","player"].filter(a=>t.dataset[a]).map(a=>`[data-${a}="${CSS.escape(t.dataset[a])}"]`);return`[data-action="${s}"]${e.join("")}`}let Be="",He="";function tc(t){const s=document.activeElement,e=t.contains(s),a=e?Zl(s):"";return()=>{var l;const n=gn(t),i=(n==null?void 0:n.getAttribute("aria-labelledby"))||"";if(i!==Be){n?(Be||(He=a),n.tabIndex=-1,n.focus({preventScroll:!0})):He&&((l=t.querySelector(He))==null||l.focus({preventScroll:!0})),Be=i;return}if(!e||t.contains(document.activeElement))return;const o=a&&t.querySelector(a),r=n||t.querySelector(".screen");o&&!o.disabled?o.focus({preventScroll:!0}):r&&(r.tabIndex=-1,r.focus({preventScroll:!0}))}}function ec(t){document.addEventListener("keydown",s=>{if(s.key!=="Tab")return;const e=gn(t);if(!e)return;const a=Jl(e);if(!a.length)return;const n=s.shiftKey?a[0]:a[a.length-1];!(!e.contains(document.activeElement)||s.shiftKey&&document.activeElement===e)&&document.activeElement!==n||(s.preventDefault(),(s.shiftKey?a[a.length-1]:a[0]).focus())})}const sc="٠١٢٣٤٥٦٧٨٩",ac="input, textarea, select, [contenteditable]";function nc(t){document.addEventListener("keydown",s=>{var i,o,r,l;if(s.ctrlKey||s.metaKey||s.altKey||s.repeat||(o=(i=s.target).closest)!=null&&o.call(i,ac)||t.querySelector('[role="dialog"]'))return;if(s.key===" "){if((l=(r=s.target).closest)!=null&&l.call(r,"button"))return;const c=t.querySelectorAll('[data-action="buzz-claim"]:not(:disabled)');if(c.length!==1)return;s.preventDefault(),c[0].click();return}const e=sc.indexOf(s.key),a=s.key.length===1&&e>=0?e:Number.parseInt(s.key,10);if(s.key.length!==1||!(a>0))return;const n=t.querySelectorAll(".options-grid > .option-btn")[a-1];n&&!n.disabled&&n.click()})}function ra(t,s){return t.nodeType===s.nodeType&&t.nodeName===s.nodeName&&(t.nodeType!==1||t.id===s.id&&t.getAttribute("data-action")===s.getAttribute("data-action")&&t.getAttribute("data-form")===s.getAttribute("data-form"))}function ic(t,s){const e=t.getAttribute("value")!==s.getAttribute("value");for(const{name:a}of[...t.attributes])s.hasAttribute(a)||t.removeAttribute(a);for(const{name:a,value:n}of[...s.attributes])t.getAttribute(a)!==n&&t.setAttribute(a,n);t.nodeName==="INPUT"&&(e&&(t.value=s.getAttribute("value")||""),t.checked=s.hasAttribute("checked"))}function la(t,s){if(t.nodeType!==1){t.nodeValue!==s.nodeValue&&(t.nodeValue=s.nodeValue);return}t.dataset.keep&&t.dataset.keep===s.dataset.keep||(ic(t,s),t.nodeName!=="TEXTAREA"&&vn(t,s))}function vn(t,s){const e=[...s.childNodes];for(e.forEach((a,n)=>{const i=t.childNodes[n];if(!i){t.appendChild(a);return}if(ra(i,a)){la(i,a);return}const o=[...t.childNodes].slice(n+1).find(r=>ra(r,a));o?(t.insertBefore(o,i),la(o,a)):t.insertBefore(a,i)});t.childNodes.length>e.length;)t.removeChild(t.lastChild)}let ca="";function oc(t,s,e){const a=document.createElement("template");a.innerHTML=s,ql(a.content),e===ca?vn(t,a.content):t.replaceChildren(a.content),ca=e}const rc=[["isSpy","is-crimson","eye",t=>`الجاسوس #${t.roomCode}`,"لعبة الجاسوس"],["isVip","is-gold","crown",t=>`VIP • ${t.players.length}/8`,"VIP"],["isKids","is-kids","smile",t=>`أطفال #${t.roomCode}`,"قسم الأطفال"],["isEnglish","is-eng","globe",t=>`EN #${t.roomCode}`,"English Trivia"]],da=(t,s,e)=>`
  <span class="pill ${t} tabular">${u(s,13)}<span>${e}</span></span>`;function lc(t){if(t.screen==="home")return"";const s=t.playMode==="online"&&t.roomCode,e=rc.find(([a])=>t[a]);return e?da(e[1],e[2],s?e[3](t):e[4]):s?da(t.connected?"is-live":"",t.connected?"wifi":"wifiOff",`#${t.roomCode} • ${t.players.length}/${t.maxPlayers}`):""}function cc(t){const{muted:s}=b,e=s?"تشغيل الصوت":"كتم الصوت";return`
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${si?`<span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة"><span>${ei}</span></span>`:""}
        ${lc(t)}
        <button type="button" class="bc-icon-btn" data-action="toggle-mute" aria-label="${e}" title="${e}">
          <svg class="soundwave-svg ${s?"is-muted":""}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect class="sw-bar sw-1" x="3" y="8" width="2.6" height="8" rx="1.3" />
            <rect class="sw-bar sw-2" x="8.2" y="4" width="2.6" height="16" rx="1.3" />
            <rect class="sw-bar sw-3" x="13.4" y="6" width="2.6" height="12" rx="1.3" />
            <rect class="sw-bar sw-4" x="18.6" y="9" width="2.6" height="6" rx="1.3" />
            ${s?'<line x1="3.5" y1="3.5" x2="20.5" y2="20.5" stroke="var(--accent-crimson-hover)" stroke-width="2.4" stroke-linecap="round" />':""}
          </svg>
        </button>
        <button type="button" class="bc-icon-btn" data-action="open-settings-modal" aria-label="الإعدادات والملف" title="الإعدادات والملف">${u("settings",19)}</button>
      </div>
    </header>
    ${t.reconnecting&&t.playMode==="online"&&t.screen!=="home"?`
      <div class="bc-reconnect-banner" role="alert">
        ${u("wifiOff",16)}
        <span>انقطع الاتصال — جارٍ إعادة الاتصال...</span>
      </div>
    `:""}`}function dc(){const t=Et(),s=ms();return`
    <div class="modal-backdrop" data-action="close-daily-modal-bg">
      <div class="modal-card mode-daily" role="dialog" aria-modal="true" aria-labelledby="daily-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="daily-badge-box" style="width:40px;height:40px;border-radius:12px">${u("calendar",20,2.2)}</span>
            <div>
              <h3 id="daily-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:var(--tint-green)">
                تحدي اليوم العالمي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-daily-modal" aria-label="إغلاق">${u("close",18)}</button>
        </div>

        <div class="grid-2">
          <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center">
            <strong class="tabular" style="font-size:1.28rem;color:var(--accent-gold-bright)">🔥 ${t.currentStreak} يوم</strong>
            <span class="field-label" style="font-size:0.7rem">سلسلتك اليومية</span>
          </div>
          <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center">
            <strong class="tabular" style="font-size:1.28rem;color:var(--tint-green)">🏆 ${t.bestStreak} يوم</strong>
            <span class="field-label" style="font-size:0.7rem">أطول سلسلة</span>
          </div>
        </div>

        ${s?`
          <div class="bc-ticket-card stack-sm" style="text-align:center;border-color:var(--status-success-border)">
            <span class="pill is-live" style="margin:0 auto">${u("check",14)} <span>أنهيت تحدي اليوم!</span></span>
            <div style="font-size:1.35rem;letter-spacing:2px">${(s.pattern||[]).map(e=>e?"🟩":"🟥").join("")}</div>
            <strong class="tabular" style="font-size:1.05rem">${s.correctCount} / ${s.total} صح • ${s.score} نقطة</strong>
            <span style="font-size:0.78rem;color:var(--tint-green)">هذه نتيجتك المسجّلة لليوم — الإعادة للتمرين فقط</span>
            <div class="row-between" style="gap:8px;margin-top:4px">
              <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-daily-result">
                ${u("copy",15)} <span>نسخ النتيجة</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="start-daily-challenge">
                ${u("replay",15)} <span>إعادة</span>
              </button>
            </div>
          </div>
        `:`
          <p class="hero-sub" style="margin:0;text-align:center">
            نفس الـ 10 أسئلة لكل اللاعبين اليوم! أجب بسرعة ودقة لترفع سلسلتك اليومية.
          </p>
          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-daily-challenge">
            ${u("flame",18)}
            <span>ابدأ التحدي (10 أسئلة) ←</span>
          </button>
        `}
      </div>
    </div>
  `}function pc(t){const s=t.mlGateMode!=="online",e=Math.min(8,Math.max(2,t.localPlayerCount||3));return`
    <div class="modal-backdrop" data-action="close-ml-gate-bg">
      <div class="modal-card mode-ml" role="dialog" aria-modal="true" aria-labelledby="ml-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="ml-badge-box" style="width:40px;height:40px;border-radius:12px">${u("users",20,2.2)}</span>
            <div>
              <h3 id="ml-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:var(--tint-violet)">
                مين فينا؟ — التصويت الجماعي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-ml-gate" aria-label="إغلاق">${u("close",18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${s?"is-active":""}" data-action="set-ml-gate-mode" data-mode="local">
            ${u("smartphone",15)} <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${s?"":"is-active"}" data-action="set-ml-gate-mode" data-mode="online">
            ${u("wifi",15)} <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر جو الأسئلة</span>
          <div class="bc-cat-grid is-compact-3">
            ${va.map(a=>{const n=t.mostLikelyCat===a.id;return`
                <button type="button" class="cat-chip ${n?"is-selected":""}" data-action="select-ml-cat" data-cat="${a.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"var(--tint-violet)":"var(--text-muted)"}">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${s?`
          <div class="bc-settings-pair">
            ${B({id:"ml-rounds",label:"عدد الأسئلة",activeValue:t.roundCount,action:"select-rounds",dataAttr:"rounds",options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
            ${B({id:"ml-local-count",label:"عدد الشلة",activeValue:e,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:e},(a,n)=>`
              <div class="field">
                <label class="field-label" for="ml-p-${n}">لاعب ${n+1}</label>
                <input id="ml-p-${n}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${h(t.localNames[n]||`لاعب ${n+1}`)}" data-input="localName" data-index="${n}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-ml-local">
            ${u("users",18)} <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${B({id:"ml-rounds",label:"عدد الأسئلة",activeValue:t.roundCount,action:"select-rounds",dataAttr:"rounds",sandThumb:!0,options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
          <div class="field">
            <label class="field-label" for="ml-host-name">اسمك داخل الغرفة</label>
            <input id="ml-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: أحمد" value="${h(t.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-ml-online" ${t.connecting?"disabled":""}>
            ${u("wifi",18)} <span>${t.connecting?"جاري فتح الغرفة...":"افتح غرفة «مين فينا؟» ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}const uc=[{id:"daily",indexLabel:"01",statusBadge:"01 // LIVE",metaStrip:"10 أسئلة يومية • 1+ لاعب",title:"تحدي اليوم العالمي",subtitle:"10 أسئلة يومية موحّدة لكل اللاعبين",cta:"ابدأ تحدي اليوم",action:"open-daily-modal",themeClass:"kc-emerald",tag:"يومي",patternSvg:`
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
          <text x="58" y="65" stroke="currentColor" stroke-width="1.2" fill="none" opacity="0.34" font-family="Rubik, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">E</text>
          <text x="124" y="65" stroke="currentColor" stroke-width="1.2" fill="none" opacity="0.34" font-family="Rubik, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">T</text>
        </g>
        <!-- Bold Kinetic Front Typography Layer -->
        <g class="kc-et-front">
          <line x1="99" y1="18" x2="79" y2="74" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" opacity="0.92" />
          <text x="54" y="62" fill="currentColor" font-family="Rubik, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">E</text>
          <text x="120" y="62" fill="currentColor" font-family="Rubik, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">T</text>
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
    `}],mc=8,hc=40;let Vt=0,ht=!1,Gt=null,as=null;const Mt=()=>document.documentElement.dataset.reducedMotion==="true",yc=`
  <span class="ct-eye"><span class="ct-pupil"></span></span>`;function bc(t){return t.id==="spy"?yc:t.id==="taboo"?`${t.svg}<span class="ct-stamp">ممنوع</span>`:t.svg}function fc(){const t=Et(),s=!!ms();return`
    <section class="ct-section" data-keep="cards-${s?t.currentStreak:"open"}" aria-label="أوراق التحديات">
      <div class="ct-head">
        <h2 class="ct-title">اختاروا ورقة</h2>
        <p class="ct-hint">اضغط الورقة لتقرأ القواعد، واسحبها لأعلى لتبدأ</p>
      </div>

      <div class="ct-hand" id="ct-hand">
        ${uc.map((e,a)=>`
          <div class="ct-card ${e.themeClass} ct-${e.id}" data-ct-index="${a}" role="button" tabindex="0" aria-label="${h(e.title)}">
            <div class="ct-flip">
              <div class="ct-face ct-front">
                <span class="ct-num tabular">${e.indexLabel}</span>
                <div class="ct-art">${bc(e)}</div>
                <h3 class="ct-name">${h(e.title)}</h3>
                ${e.id==="vip"?'<span class="ct-shine" aria-hidden="true"></span>':""}
              </div>
              <div class="ct-face ct-back">
                <h3 class="ct-name">${h(e.title)}</h3>
                <p class="ct-rules">${h(e.id==="daily"&&s?`مكتمل اليوم — سلسلتك ${t.currentStreak} يوم`:e.subtitle)}</p>
                <span class="ct-meta">${h(e.metaStrip)}</span>
                <button type="button" class="ct-play" data-action="${e.action}">العب ←</button>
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
  `}function gc(){const t=document.getElementById("ct-hand");if(t&&t===as||($n(),!t))return;as=t;const s=Array.from(t.querySelectorAll(".ct-card")),e=s.length,a=t.closest(".ct-section"),n=[],i=[],o={pos:Vt};let r=0,l=0,c=null,p=!1,y=!1,m=Vt;const f=(T,_,g,L)=>{T.addEventListener(_,g,L),n.push(()=>T.removeEventListener(_,g,L))},M=T=>(T%e+e)%e,$=T=>{let _=M(T-o.pos);return _>e/2&&(_-=e),_},v=T=>{const _=$(T),g=Math.abs(_),L=Math.max(0,1-g);return{d:_,x:-_*l,y:g*g*3-26*L,rotate:-_*6,scale:1+.08*L}},k=({x:T,y:_,rotate:g,scale:L})=>`translate3d(${T}px, ${_}px, 0) rotate(${g}deg) scale(${L})`;function w(){r=s[0].offsetWidth||160,l=Math.min(r*.62,Math.max(30,(t.clientWidth-r)/6.4))}function C(){const T=M(Math.round(o.pos));s.forEach((_,g)=>{const L=v(g),O=Math.abs(L.d);_.style.transform=k(L),_.style.zIndex=String(100-Math.round(O*10)),_.style.opacity=String(Math.min(1,Math.max(0,(e/2-O)*2))),_.style.setProperty("--dim",String(Math.min(.34,O*.34))),_.classList.toggle("is-selected",g===T),_.classList.toggle("is-flipped",g===T&&ht)})}function S(T,{duration:_=.55,ease:g="power3.out",onDone:L}={}){if(J.killTweensOf(o),Vt=M(T),m=T,Mt()){o.pos=T,C(),L==null||L();return}let O=Math.round(o.pos);J.to(o,{pos:T,duration:_,ease:g,onUpdate(){const at=Math.round(o.pos);at!==O&&(O=at,b.carouselTick()),C()},onComplete:L})}function A(T){y||(ht=!1,S((J.getTweensOf(o).length?m:Math.round(o.pos))+T),C())}function H(T){A(Math.round($(T)))}function P(){ht=!ht,b.tap(),C()}function N(T){const _=()=>{var g;return(g=T.querySelector(".ct-play"))==null?void 0:g.click()};if(p=!0,b.stamp(),Mt()){p=!1,_();return}T.classList.add("is-tossed"),T.style.zIndex="200",T.style.transform=k({x:0,y:-120,rotate:0,scale:1.9}),T.style.opacity="0",i.push(setTimeout(()=>{var g,L;p=!1,T.classList.remove("is-tossed"),C(),_(),(L=(g=document.querySelector(".modal-card"))==null?void 0:g.animate)==null||L.call(g,[{transform:"scale(.6)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.3,1.3,.5,1)"})},340))}function R(){if(y||p)return;y=!0,ht=!1;const T=Math.round(o.pos),_=e+Math.floor(Math.random()*e);S(T+_,{duration:1.9,ease:"power3.inOut",onDone(){y=!1,ht=!0,b.lockIn(),C()}})}function W(T){T.classList.remove("is-dragging"),T.classList.add("is-returning"),i.push(setTimeout(()=>T.classList.remove("is-returning"),380)),C()}s.forEach((T,_)=>{f(T,"pointerdown",g=>{if(!(g.target.closest(".ct-play")||g.button>0||p||y)){J.killTweensOf(o),c={card:T,i:_,x:g.clientX,y:g.clientY,dx:0,dy:0,axis:"",pos:o.pos,samples:[{x:g.clientX,t:performance.now()}]};try{T.setPointerCapture(g.pointerId)}catch{}}}),f(T,"pointermove",g=>{if(!(!c||c.card!==T)){if(c.dx=g.clientX-c.x,c.dy=g.clientY-c.y,!c.axis){if(Math.max(Math.abs(c.dx),Math.abs(c.dy))<=mc)return;const L=_===M(Math.round(o.pos));c.axis=L&&c.dy<0&&-c.dy>Math.abs(c.dx)?"lift":"swipe",c.axis==="swipe"&&(ht=!1)}if(c.axis==="lift"){const L=v(_);T.classList.add("is-dragging"),T.style.transform=k({x:L.x+c.dx*.6,y:L.y+Math.min(0,c.dy),rotate:L.rotate+c.dx*.06,scale:L.scale})}else{const L=performance.now();for(c.samples.push({x:g.clientX,t:L});c.samples.length>2&&L-c.samples[0].t>100;)c.samples.shift();o.pos=c.pos+c.dx/Math.max(l,60),C()}}}),f(T,"pointerup",()=>{if(!c||c.card!==T)return;const{dx:g,dy:L,axis:O,samples:at,pos:se}=c;if(c=null,!O)_===M(Math.round(o.pos))?(S(Math.round(o.pos)),P()):H(_);else if(O==="lift")L<-70?N(T):W(T);else{const ae=at[0],Ce=at[at.length-1],Mn=performance.now()-Ce.t>80?0:(Ce.x-ae.x)/Math.max(1,Ce.t-ae.t),Tn=Math.max(-3,Math.min(3,Mn*100/Math.max(l,60)));let Ee=Math.round(o.pos+Tn);const _s=Math.round(se);Ee===_s&&Math.abs(g)>hc&&(Ee=_s+(g>0?1:-1)),S(Ee)}}),f(T,"pointercancel",()=>{c&&(c=null,W(T),S(Math.round(o.pos)))}),f(T,"keydown",g=>{g.target===T&&(g.key==="Enter"||g.key===" "?(g.preventDefault(),_===Vt?P():H(_)):(g.key==="ArrowLeft"||g.key==="ArrowRight")&&(g.preventDefault(),A(g.key==="ArrowLeft"?1:-1),s[Vt].focus({preventScroll:!0})))})}),f(a,"click",T=>{var g;const _=(g=T.target.closest("[data-ct]"))==null?void 0:g.dataset.ct;_==="prev"?A(-1):_==="next"?A(1):_==="random"&&R()});const pt=t.querySelector(".ct-eye"),Y=t.querySelector(".ct-pupil");pt&&!Mt()&&f(document,"pointermove",T=>{const _=pt.getBoundingClientRect(),g=Math.atan2(T.clientY-_.top-_.height/2,T.clientX-_.left-_.width/2);Y.style.transform=`translate(${Math.cos(g)*18}px, ${Math.sin(g)*8}px)`},{passive:!0}),f(window,"resize",()=>{w(),C()}),w(),C(),Gt=()=>{J.killTweensOf(o),i.forEach(clearTimeout),n.forEach(T=>T())}}function $n(){Gt==null||Gt(),Gt=null,as=null}function vc(){const t=document.getElementById("app-splash");!t||t.dataset.leaving||(t.dataset.leaving="1",setTimeout(()=>t.classList.add("is-leaving"),Mt()?0:700),setTimeout(()=>t.classList.add("is-hidden"),Mt()?50:1100))}function $c(){if(Mt())return;[[".bc-topbar",{opacity:0,y:-16},0],[".screen > .panel",{opacity:0,y:-32},.14],[".screen > .reaction-bar",{opacity:0,y:24},.28]].forEach(([s,e,a])=>{const n=document.querySelector(s);n&&J.fromTo(n,e,{opacity:1,y:0,duration:.5,delay:a,ease:"power3.out",clearProps:"transform,opacity"})})}function Te(t="classic",s=!0){return B({id:"game-mode",label:"نظام اللعب",activeValue:t,action:"select-game-mode",dataAttr:"mode",editable:s,options:[{value:"classic",label:"فردي",icon:"trophy"},{value:"teams",label:"فرق",icon:"shield"},{value:"survival",label:"البقاء",icon:"heart"},{value:"buzzer",label:"الجرس",icon:"bell"},{value:"closest",label:"الأقرب",icon:"target"}]})}function _t(t="all",s=!0,e=""){return B({id:`${e}difficulty`,label:"مستوى الأسئلة",activeValue:t,action:"select-difficulty",dataAttr:"difficulty",editable:s,options:ni.map(a=>({value:a.id,label:a.title}))})}function gt(t=0,s=!0,e=""){return B({id:`${e}timer`,label:"وقت السؤال",activeValue:t,action:"select-timer",dataAttr:"seconds",editable:s,options:[{value:0,label:"تلقائي"},...ii.map(a=>({value:a,label:`${a}ث`}))]})}function vt(t=10,s=!0,e=[8,10,15,20],a=""){return B({id:`${a}rounds`,label:"عدد الأسئلة",activeValue:t,action:"select-rounds",dataAttr:"rounds",editable:s,sandThumb:!0,options:e.map(n=>({value:n,label:`${n}`}))})}function Sc(t,s=""){const e=t.playMode==="online",a=lt.getSeenCount();return`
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
            </div>
            <div class="bc-mode-switch" role="tablist" aria-label="وضع اللعب">
              <button
                type="button"
                role="tab"
                aria-selected="${e}"
                class="bc-mode-opt ${e?"is-active":""}"
                data-action="set-play-mode"
                data-mode="online"
              >أونلاين</button>
              <button
                type="button"
                role="tab"
                aria-selected="${!e}"
                class="bc-mode-opt ${e?"":"is-active"}"
                data-action="set-play-mode"
                data-mode="local"
              >نفس الجهاز</button>
            </div>
          </div>

          ${t.errorMsg?`
            <div style="padding:10px 18px 0">
              <div class="pill" role="alert" style="width:100%;background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:var(--tint-red);padding:9px 14px;border-radius:10px;justify-content:center;">
                <span>${h(t.errorMsg)}</span>
              </div>
            </div>
          `:""}

          ${e?Tc(t,s):`<div style="padding:18px 20px">${Cc(t,a)}</div>`}
        </div>
      </div>

      <div class="bc-stagger">
        ${fc()}
      </div>

      ${t.showDailyModal?dc():""}
      ${t.showMostLikelyGate?pc(t):""}
      ${t.showTabooGate?zr(t):""}
      ${t.showSpyGate?Ar(t):""}
      ${t.showKidsGate?kc(t):""}
      ${t.showEnglishGate?wc(t):""}
      ${t.pendingVipInvite?xc(t):""}
      ${t.showVipGate?Mc(t):""}
    </section>
  `}function wc(t){const s=t.engGateMode!=="online",e=Math.min(4,Math.max(1,t.localPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-eng-gate-bg">
      <div class="modal-card mode-eng" role="dialog" aria-modal="true" aria-labelledby="eng-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="eng-badge-box" style="width:40px;height:40px;border-radius:12px">${u("globe",20,2.2)}</span>
            <div>
              <h3 id="eng-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:var(--tint-blue)">
                English Trivia — تحدي الإنجليزي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-eng-gate" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${s?"is-active":""}"
            data-action="set-eng-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${s?"":"is-active"}"
            data-action="set-eng-gate-mode"
            data-mode="online"
          >
            ${u("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">اختر التصنيف — Choose Category</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Sa.map(a=>{const n=t.engCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"var(--tint-blue)":"var(--text-muted)"};flex-shrink:0">${u(a.icon,14)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${_t(t.difficulty,!0,"eng-")}

        <div class="bc-settings-pair">
          ${gt(t.customTimerSec,!0,"eng-")}
          ${vt(t.roundCount,!0,[8,10,15,20],"eng-")}
        </div>

        ${s?`
          ${B({id:"eng-local-count",label:"عدد اللاعبين",activeValue:e,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"Solo":`${a}`}))})}

          <div class="grid-2">
            ${Array.from({length:e},(a,n)=>`
              <div class="field">
                <label class="field-label" for="eng-p-${n}">لاعب ${n+1}</label>
                <input
                  id="eng-p-${n}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${h(t.localNames[n]||`لاعب ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-eng bc-sticky-cta" data-action="start-eng-local">
            ${u("zap",18)}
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
              value="${h(t.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-eng bc-sticky-cta" data-action="create-eng-room" ${t.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${t.connecting?"جاري فتح الغرفة...":"افتح غرفة الإنجليزي ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function kc(t){const s=t.kidsGateMode!=="online",e=Math.min(4,Math.max(1,t.kidsPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-kids-gate-bg">
      <div class="modal-card mode-kids" role="dialog" aria-modal="true" aria-labelledby="kids-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="kids-badge-box" style="width:40px;height:40px;border-radius:12px">${u("smile",20,2.2)}</span>
            <div>
              <h3 id="kids-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:var(--tint-yellow)">
                قسم الأطفال — تعلم والعب!
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-kids-gate" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${s?"is-active":""}"
            data-action="set-kids-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${s?"":"is-active"}"
            data-action="set-kids-gate-mode"
            data-mode="online"
          >
            ${u("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الأسئلة للأطفال</span>
          <div class="bc-cat-grid is-compact-3">
            ${$a.map(a=>{const n=t.kidsCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"var(--tint-yellow)":"var(--text-muted)"};flex-shrink:0">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${_t(t.difficulty,!0,"kids-")}

        <div class="bc-settings-pair">
          ${gt(t.customTimerSec,!0,"kids-")}
          ${vt(t.roundCount,!0,[8,10,15],"kids-")}
        </div>

        ${s?`
          ${B({id:"kids-local-count",label:"عدد الأطفال اللاعبين",activeValue:e,action:"select-kids-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"لاعب 1":`${a}`}))})}

          <div class="grid-2">
            ${Array.from({length:e},(a,n)=>`
              <div class="field">
                <label class="field-label" for="kids-p-${n}">بطل ${n+1}</label>
                <input
                  id="kids-p-${n}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${h(t.localNames[n]||`بطل ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-kids-local">
            ${u("sparkles",18)}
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
              value="${h(t.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="create-kids-room" ${t.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${t.connecting?"جاري فتح غرفة الأطفال...":"افتح غرفة الأطفال ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function xc(t){return`
    <div class="modal-backdrop" data-action="close-vip-invite-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-invite-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${u("crown",19)}</span>
            <div>
              <h3 id="vip-invite-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                دعوة خاصة إلى غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--tint-green)">تمت دعوتك — لا تحتاج كلمة مرور</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-invite" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        ${t.vipGateError?`
          <div class="pill" role="alert" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:var(--tint-red);padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${h(t.vipGateError)}</span>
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
              value="${h(t.myName)}"
              required
            />
          </div>

          <button type="submit" class="btn btn-gold" ${t.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${t.connecting?"جاري الدخول لغرفة VIP...":"دخول غرفة VIP بالدعوة الآن"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Mc(t){const s=t.vipGateMode==="online";return`
    <div class="modal-backdrop" data-action="close-vip-gate-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${u("crown",19)}</span>
            <div>
              <h3 id="vip-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">أدخل كلمة المرور الخاصة بك لفتح غرفتك</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-gate" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${s?"is-active":""}"
            data-action="set-vip-gate-mode"
            data-mode="online"
          >
            ${u("wifi",15)}
            <span>افتح غرفتك أونلاين</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${s?"":"is-active"}"
            data-action="set-vip-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>VIP على نفس الجهاز</span>
          </button>
        </div>

        ${s?"":`
          <div class="segmented" role="tablist">
            <button type="button" class="segmented-btn ${t.vipMode!=="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="classic">
              ${u("flame",15)} <span>أسئلة VIP</span>
            </button>
            <button type="button" class="segmented-btn ${t.vipMode==="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="compat">
              ${u("heart",15)} <span>مقياس التوافق %</span>
            </button>
          </div>
        `}

        ${t.vipGateError?`
          <div class="pill" role="alert" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:var(--tint-red);padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${h(t.vipGateError)}</span>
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
              value="${h(t.myName)}"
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

          <button type="submit" class="btn btn-gold" ${t.connecting?"disabled":""}>
            ${u("lock",17)}
            <span>${t.connecting?"جاري التحقق وفتح غرفتك...":s?"افتح غرفة VIP الخاصة بك":"فتح جلسة VIP على الجهاز"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Tc(t,s){var c;const e=String(t.roomCode||s||"").replace(/\D/g,"").slice(0,6),a=[0,1,2,3,4,5].map(p=>e[p]||""),n=[{val:1,label:"1"},{val:2,label:"2"},{val:3,label:"3"},{val:4,label:"4"},{val:8,label:"5+"}],i=t.maxPlayers>=5?8:t.maxPlayers||4,o=rs().length+1,r=(c=wa().find(p=>p.wins>0))==null?void 0:c.name,l=t.connecting&&t.role==="host";return`
    <div class="ct-name-row">
        <div class="field">
          <label class="field-label" for="my-name-input">اسمك على التذكرة</label>
          <input
            id="my-name-input"
            class="bc-input"
            type="text"
            maxlength="18"
            placeholder="مثلاً: أبو فهد أو سارة"
            value="${h(t.myName)}"
            data-input="myName"
          />
        </div>
    </div>
    <div class="bc-console-grid">
      <div class="bc-pane bc-pane-create ${l?"is-tearing":""}">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">إنشاء غرفة</h2>
        </div>

        <div class="ct-stub">
          <span>تذكرة سهرة · الليلة <b class="tabular">${o}</b></span>
          ${r?`<span>حامل اللقب: <b>${h(r)}</b></span>`:"<span>اللقب ما زال شاغراً</span>"}
        </div>

        <div class="bc-pills-row">
          <span class="field-label">عدد اللاعبين</span>
          <div class="bc-count-group" role="group" aria-label="عدد اللاعبين">
            ${n.map(p=>`
              <button
                type="button"
                class="bc-count-pill tabular ${i===p.val?"is-active":""}"
                data-action="select-max-players"
                data-count="${p.val}"
              >${p.label}</button>
            `).join("")}
          </div>
        </div>

        <button
          type="button"
          class="bc-cta-primary"
          data-action="create-room"
          ${t.connecting?"disabled":""}
        >
          <span>${l?"جاري فتح الغرفة...":"مزّق التذكرة وأنشئ الغرفة ←"}</span>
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
            ${a.map((p,y)=>`
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${p?"is-filled":""}"
                placeholder="0"
                value="${h(p)}"
                data-otp-idx="${y}"
                aria-label="الرقم ${y+1} من كود الغرفة"
              />
            `).join("")}
          </div>
        </div>

        <button
          type="button"
          class="bc-cta-secondary"
          data-action="join-room"
          ${t.connecting?"disabled":""}
        >
          <span>${t.connecting?"جاري الاتصال...":"انضم للغرفة الآن ←"}</span>
        </button>
      </div>
    </div>
  `}function Cc(t,s){const e=Math.max(2,t.localPlayerCount||2);return`
    <div class="stack-md mode-main">
      <div class="row-between">
        <span class="field-label">عدد الأشخاص على الجهاز</span>
        ${s>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory">
            ${u("refresh",12)}
            <span>تصفير السجل</span>
          </button>
        `:""}
      </div>
      ${B({id:"local-player-count",activeValue:e,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}

      <div class="grid-2">
        ${Array.from({length:e},(a,n)=>`
          <div class="field">
            <div class="row-between">
              <label class="field-label" for="local-p-${n}">لاعب ${n+1}</label>
              ${t.gameMode==="teams"?`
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
              value="${h(t.localNames[n]||`لاعب ${n+1}`)}"
              data-input="localName"
              data-index="${n}"
            />
          </div>
        `).join("")}
      </div>

      ${Sn(t.selectedCats,!0)}
      ${Te(t.gameMode,!0)}
      ${_t(t.difficulty,!0)}

      <div class="bc-settings-pair">
        ${gt(t.customTimerSec,!0)}
        ${vt(t.roundCount,!0,[8,10,15,20])}
      </div>

      ${D({screenLevel:!0,ctaHtml:`
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-local">
            ${u("zap",18)}
            <span>ابدأ التحدي (${e} لاعبين) ←</span>
          </button>
        `})}
    </div>
  `}function Ec(t){const s=Z().filter(a=>a.questions.length>=cs);if(!t||!s.length)return"";const e=d.state.activePackId;return`
    <div class="bc-cat-grid" style="margin-top:8px" aria-label="حزم أسئلتي">
      ${s.map(a=>`
        <button type="button" class="cat-chip ${e===a.id?"is-selected":""}" data-action="select-pack" data-id="${h(a.id)}">
          <span class="bc-cat-check" aria-hidden="true"></span>
          <span class="cat-title">حزمة: ${h(a.name)}</span>
        </button>
      `).join("")}
    </div>
  `}function Sn(t,s=!0){const e=t.includes("all");return`
    <div class="field">
      <div class="bc-cat-head">
        <span class="field-label">التصنيفات ${s?"":"— يتحكم بها القائد"}</span>
        <div class="bc-cat-tools">
          <span class="pill tabular" style="padding:3px 9px;font-size:0.7rem">${e?"كل المجالات":`${t.length} مختارة`}</span>
          ${s?`
            <button
              type="button"
              class="bc-mini-toggle"
              data-action="toggle-cat"
              data-cat="${e?"sports":"all"}"
            >${e?"تخصيص":"الكل"}</button>
          `:""}
        </div>
      </div>
      <div class="bc-cat-grid">
        ${ai.map(a=>{const n=t.includes(a.id);return`
            <button
              type="button"
              class="cat-chip ${n?"is-selected":""}"
              data-action="toggle-cat"
              data-cat="${a.id}"
              ${s?"":"disabled"}
            >
              <span class="bc-cat-check" aria-hidden="true"></span>
              <span style="color:${n?"var(--mode-accent-hi, var(--accent-crimson-hover))":"var(--text-muted)"};flex-shrink:0">
                ${u(a.icon,15)}
              </span>
              <span class="cat-title">${a.title}</span>
            </button>
          `}).join("")}
      </div>
      ${Ec(s)}
    </div>
  `}function Ic(t=0){const s=Bt,e=360/s.length,a=120,n=120,i=112,o=s.map((r,l)=>{const c=l*e-90,p=c+e,y=c+e/2,m=S=>S*Math.PI/180,f=a+i*Math.cos(m(c)),M=n+i*Math.sin(m(c)),$=a+i*Math.cos(m(p)),v=n+i*Math.sin(m(p)),k=a+i*.61*Math.cos(m(y)),w=n+i*.61*Math.sin(m(y)),C=y>0&&y<180?y-90:y+90;return`
      <path d="M ${a} ${n} L ${f.toFixed(1)} ${M.toFixed(1)} A ${i} ${i} 0 0 1 ${$.toFixed(1)} ${v.toFixed(1)} Z"
        fill="${r.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${k.toFixed(1)}" y="${w.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${C.toFixed(1)} ${k.toFixed(1)} ${w.toFixed(1)})">
        ${h(r.short)}
      </text>
    `}).join("");return`
    <div class="wheel-stage">
      <div class="wheel-pointer" aria-hidden="true">▼</div>
      <div class="wheel-spinner" style="transform:rotate(${t}deg)">
        <svg viewBox="0 0 240 240" width="240" height="240" aria-label="عجلة الأحكام السوداوية">
          ${o}
          <circle cx="${a}" cy="${n}" r="22" fill="#0d0e13" stroke="#fbbf24" stroke-width="3" />
          <text x="${a}" y="${n+1}" fill="#fbbf24" font-size="11" font-weight="900" text-anchor="middle" dominant-baseline="middle">VIP</text>
        </svg>
      </div>
    </div>
  `}function Cs(t){const s=t.vipWheelState||{},e=t.playMode==="local"||t.role==="host";return`
    <div class="modal-backdrop" data-action="close-vip-wheel-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-wheel-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:12px">${u("wheel",20,2.2)}</span>
            <div>
              <h3 id="vip-wheel-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                عجلة الجرأة والأحكام (VIP)
              </h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">تختار لاعباً عشوائياً مع حكم أو سؤال صراحة فوري</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-wheel" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        ${Ic(s.angle||0)}

        ${s.prompt&&!s.spinning?`
          <div class="wheel-result-card">
            <div class="row-between">
              <span class="pill is-gold">${u("crown",13)} <span>الدور على: ${h(s.targetPlayer||"اللاعب")}</span></span>
              ${s.segment?`<span class="pill is-crimson">${h(s.segment.label)}</span>`:""}
            </div>
            <p style="margin:8px 0 0;font-weight:700;font-size:1rem;line-height:1.55">${h(s.prompt)}</p>
          </div>
        `:`
          <p class="hero-sub" style="text-align:center;margin:0">
            ${s.spinning?"جاري تدوير العجلة...":"اضغط تدوير العجلة لبدء المفاجأة!"}
          </p>
        `}

        ${e?`
          <button type="button" class="btn btn-gold" data-action="spin-vip-wheel" ${s.spinning?"disabled":""}>
            ${u("wheel",18)}
            <span>${s.spinning?"تدور الآن...":"دوّر عجلة الأحكام!"}</span>
          </button>
        `:`
          <span class="pill is-gold" style="justify-content:center;padding:10px">قائد الغرفة يدير عجلة الأحكام مباشرة...</span>
        `}
      </div>
    </div>
  `}function Ac(t){const s=t.vipCustomQuestions||[];return`
    <div class="panel stack-sm" style="padding:14px;border-color:rgba(251,191,36,0.28);background:rgba(245,158,11,0.04)">
      <div class="row-between">
        <span class="field-label" style="color:var(--accent-gold-bright)">أسئلة خاصة بجلستك (${s.length}/10)</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">تختلط سراً داخل الجلسة</span>
      </div>
      <form style="display:flex;gap:8px" data-form="vip-custom-q">
        <input id="vip-custom-q-input" class="input" style="flex:1;min-height:42px;padding:8px 12px" type="text" maxlength="140" placeholder="أضف سؤالاً خاصاً للشريك أو الجلسة..." ${s.length>=10?"disabled":""} />
        <button type="submit" class="btn btn-gold btn-sm" style="min-height:42px" ${s.length>=10?"disabled":""}>
          ${u("plus",16)}
          <span>إضافة</span>
        </button>
      </form>
      ${s.length>0?`
        <div class="stack-xs" style="max-height:140px;overflow-y:auto">
          ${s.map((e,a)=>`
            <div class="row-between" style="padding:6px 10px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
              <span style="font-size:0.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${h(e.text)}</span>
              <button type="button" class="icon-btn" data-action="remove-vip-custom-q" data-index="${a}" aria-label="حذف">
                ${u("close",14)}
              </button>
            </div>
          `).join("")}
        </div>
      `:""}
    </div>
  `}function Es(t,s){const e=t.team==="gold",a=e?"ذهبي":"قرمزي";return s?`
      <button
        type="button"
        class="team-badge ${e?"is-gold-team":"is-red-team"}"
        data-action="toggle-player-team"
        data-player="${h(t.id)}"
        title="اضغط لتبديل الفريق"
      >${a}</button>
    `:`<span class="team-badge ${e?"is-gold-team":"is-red-team"}">${a}</span>`}function wn(t,s="إرسال تفاعل للشلة"){return t<2?"":`
    <div class="reaction-bar" aria-label="${h(s)}">
      ${Jt.map(e=>`
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${e.id}"
          aria-label="${e.label}"
          title="${e.label}"
          style="color:${e.color}"
        >${u(e.icon,19,2.2)}</button>
      `).join("")}
    </div>
  `}function Lc(t){if(t.isSpy)return Lr(t);if(t.isTaboo)return Pr(t);if(t.isVip)return Pc(t);if(t.isKids)return zc(t);if(t.isEnglish)return _c(t);const s=t.role==="host",e=t.players.length,a=lt.getSeenCount(),n=!!t.isMostLikely;return`
    <section class="screen ${n?"mode-ml":"mode-main"}" aria-label="غرفة شلتنا">
      <div class="panel bc-console-panel stack-md">
        ${It({modeLabel:n?"مين فينا؟":"غرفة شلتنا",modeIcon:n?"users":"flame",pillClass:n?"is-violet":"is-crimson",countText:`${e} / ${t.maxPlayers}`,seenCount:a,isHost:s})}

        ${At({code:t.roomCode,techLabel:"كود الغرفة",caption:"شارك الكود أو رابط الدعوة مع الشلة"})}

        ${Lt({players:t.players,maxPlayers:t.maxPlayers,myId:t.myId,isHost:s,showCapacity:!0,gameMode:t.gameMode,spectators:t.spectators,teamPillFn:t.gameMode==="teams"?o=>Es(o,s):null})}

        ${n?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">تصنيف «مين فينا؟»</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${va.map(o=>{const r=t.mostLikelyCat===o.id;return`
                  <button type="button" class="cat-chip ${r?"is-selected":""}" data-action="select-ml-cat" data-cat="${o.id}" ${s?"":"disabled"}>
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${r?"var(--tint-violet)":"var(--text-muted)"}">${u(o.icon,15)}</span>
                    <span class="cat-title">${o.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `:`
          ${Sn(t.selectedCats,s)}
          ${Te(t.gameMode,s)}
          ${_t(t.difficulty,s)}
        `}

        <div class="bc-settings-pair">
          ${gt(t.customTimerSec,s)}
          ${vt(t.roundCount,s,[8,10,15,20])}
        </div>

        ${D(s?{ctaHtml:`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-online">
              ${u("flame",18)}
              <span>${e>=2?`ابدأ التحدي (${e} أجهزة) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:e<2?"أو انتظر انضمام الشلة عبر الكود أعلاه":""}:{ctaHtml:`
            <div class="pill ${t.isSpectator?"is-violet":"is-gold"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(t.isSpectator?"eye":"sparkles",16)}
              <span>${t.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>

      ${wn(e,"إرسال تفاعل للشلة")}
      ${t.showVipWheel?Cs(t):""}
    </section>
  `}function _c(t){const s=t.role==="host",e=t.players.length,a=lt.getSeenCount();return`
    <section class="screen mode-eng" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel bc-console-panel is-eng stack-md">
        ${It({modeLabel:"English Trivia",modeIcon:"globe",pillClass:"is-eng",countText:`${e} / ${t.maxPlayers}`,seenCount:a,isHost:s})}

        ${At({code:t.roomCode,techLabel:"كود الغرفة",caption:"Share code or invite link"})}

        ${Lt({players:t.players,maxPlayers:t.maxPlayers,myId:t.myId,isHost:s,showCapacity:!0,gameMode:t.gameMode,spectators:t.spectators,title:"اللاعبون المتصلون",emptyText:"Waiting for player...",roleLabelFn:n=>({text:n.isHost?"Host":n.id===t.myId?"You — Ready":"Ready",color:n.isHost?"var(--tint-blue)":"var(--tint-green)"}),teamPillFn:t.gameMode==="teams"?n=>Es(n,s):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">Categories — التصنيفات ${s?"":"— يتحكم بها القائد"}</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Sa.map(n=>{const i=t.engCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${i?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${n.id}"
                  ${s?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${i?"var(--tint-blue)":"var(--text-muted)"}">${u(n.icon,14)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${Te(t.gameMode,s)}
        ${_t(t.difficulty,s)}

        <div class="bc-settings-pair">
          ${gt(t.customTimerSec,s)}
          ${vt(t.roundCount,s,[8,10,15,20])}
        </div>

        ${D(s?{ctaHtml:`
            <button type="button" class="btn btn-eng bc-sticky-cta" data-action="start-online">
              ${u("zap",18)}
              <span>${e>=2?`Start Match (${e}) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:e<2?"أو انتظر انضمام بقية اللاعبين":""}:{ctaHtml:`
            <div class="pill ${t.isSpectator?"is-violet":"is-eng"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(t.isSpectator?"eye":"globe",16)}
              <span>${t.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>
    </section>
  `}function zc(t){const s=t.role==="host",e=t.players.length,a=lt.getSeenCount();return`
    <section class="screen mode-kids" aria-label="غرفة الأطفال التعليمية">
      <div class="panel bc-console-panel is-kids stack-md">
        ${It({modeLabel:"قسم الأطفال",modeIcon:"smile",pillClass:"is-kids",countText:`${e} / ${t.maxPlayers}`,seenCount:a,isHost:s})}

        ${At({code:t.roomCode,techLabel:"كود الغرفة",caption:"شارك الكود مع الإخوة والأصدقاء"})}

        ${Lt({players:t.players,maxPlayers:t.maxPlayers,myId:t.myId,isHost:s,showCapacity:!0,gameMode:t.gameMode,spectators:t.spectators,title:"الأبطال المتصلون",emptyText:"بانتظار بطل...",roleLabelFn:n=>({text:n.isHost?"قائد المغامرة":n.id===t.myId?"أنت — جاهز":"جاهز",color:n.isHost?"var(--tint-yellow)":"var(--tint-green)"}),teamPillFn:t.gameMode==="teams"?n=>Es(n,s):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">أقسام الأطفال التعليمية ${s?"":"— يتحكم بها القائد"}</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${$a.map(n=>{const i=t.kidsCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${i?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${n.id}"
                  ${s?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${i?"var(--tint-yellow)":"var(--text-muted)"}">${u(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${Te(t.gameMode,s)}
        ${_t(t.difficulty,s)}

        <div class="bc-settings-pair">
          ${gt(t.customTimerSec,s)}
          ${vt(t.roundCount,s,[8,10,15])}
        </div>

        ${D(s?{ctaHtml:`
            <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-online">
              ${u("sparkles",18)}
              <span>${e>=2?`ابدأ المغامرة (${e} أبطال) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:e<2?"أو انتظر انضمام بقية الأبطال":""}:{ctaHtml:`
            <div class="pill ${t.isSpectator?"is-violet":"is-kids"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(t.isSpectator?"eye":"sparkles",16)}
              <span>${t.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد المغامرة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>
    </section>
  `}function Pc(t){const s=t.role==="host",e=t.players.length,a=lt.getSeenCount();return`
    <section class="screen mode-vip" aria-label="غرفة VIP الخاصة">
      <div class="panel bc-console-panel is-vip stack-md">
        ${It({modeLabel:"غرفة كبار الشخصيات",modeIcon:"crown",pillClass:"is-gold",countText:`${e} / 8`,seenCount:a,isHost:s,leaveLabel:"مغادرة"})}

        ${s?At({isVip:!0,techLabel:"دعوة خاصة",caption:"يدخل ضيفك مباشرة بدون كلمة مرور VIP",copyLinkAction:"copy-vip-link",copyLinkLabel:"نسخ رابط دعوة الضيف",whatsappAction:"share-vip-whatsapp",whatsappLabel:"إرسال الدعوة واتساب"}):""}

        ${Lt({players:t.players,maxPlayers:8,myId:t.myId,isHost:s,showCapacity:!1,spectators:t.spectators,title:"أعضاء VIP المتواجدون",emptyText:"بانتظار ضيف VIP...",allowTransferHost:!1,roleLabelFn:n=>({text:n.vipLabel||"عضو VIP",color:"var(--accent-gold-bright)"})})}

        <div class="segmented" role="tablist" aria-label="نمط جلسة VIP">
          <button
            type="button"
            class="segmented-btn ${t.vipMode!=="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="classic"
            ${s?"":"disabled"}
          >
            ${u("flame",15)}
            <span>أسئلة كبار الشخصيات</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t.vipMode==="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="compat"
            ${s?"":"disabled"}
          >
            ${u("heart",15)}
            <span>مقياس توافق الشريكين %</span>
          </button>
        </div>

        ${t.vipMode!=="compat"?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">أقسام غرفة كبار الشخصيات</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${oi.map(n=>{const i=t.vipVibe===n.id;return`
                  <button
                    type="button"
                    class="cat-chip ${i?"is-selected":""}"
                    data-action="select-vip-vibe"
                    data-vibe="${n.id}"
                    ${s?"":"disabled"}
                  >
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${i?"var(--accent-gold-bright)":"var(--text-muted)"}">${u(n.icon,16)}</span>
                    <span class="cat-title">${n.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
          ${s?Ac(t):""}
        `:`
          <div class="bc-ticket-card" style="text-align:center">
            <span class="bc-tech-label" style="margin-bottom:4px">وضع التوافق</span>
            <div style="color:var(--accent-gold-bright);font-weight:800;font-size:0.94rem">مقياس توافق الشريكين 💘</div>
            <p style="margin:4px 0 0;font-size:0.78rem;color:var(--text-secondary)">يجيب كل شريك بسرّية عن نفس الأسئلة وتنكشف نسبة التوافق الحقيقية بينكما في النهاية!</p>
          </div>
        `}

        <button type="button" class="btn btn-secondary btn-sm" style="width:100%" data-action="open-vip-wheel">
          ${u("wheel",17)}
          <span>عجلة الجرأة والأحكام (VIP)</span>
        </button>

        <div class="bc-settings-pair">
          ${gt(t.customTimerSec,s)}
          ${vt(t.roundCount,s,[8,10,15,20])}
        </div>

        ${D(s?{ctaHtml:`
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-online">
              ${u("flame",18)}
              <span>${e>=2?`ابدأ جلسة VIP (${e}) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:e<2?"أو أرسل رابط الضيف ليدخل مباشرة":""}:{ctaHtml:`
            <div class="pill ${t.isSpectator?"is-violet":"is-gold"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(t.isSpectator?"eye":"crown",16)}
              <span>${t.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت داخل غرفة VIP — بانتظار بدء الجلسة"}</span>
            </div>
          `})}
      </div>

      ${wn(e,"تفاعلات غرفة VIP")}
      ${t.showVipWheel?Cs(t):""}
    </section>
  `}const Rc=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`;function ft(t){return`
    <section class="screen bc-tv" aria-label="شاشة العرض">
      ${t}
      <button type="button" class="btn btn-ghost btn-sm bc-tv-exit" data-action="brand-home">
        ${u("arrowLeft",14)} <span>إغلاق شاشة العرض</span>
      </button>
    </section>
  `}function Is(t,s=()=>""){return`
    <div class="bc-tv-players">
      ${t.map(e=>`
        <div class="bc-tv-player">
          <span class="player-dot" style="background:${Q(e.color)}">${h(Array.from(e.name||"?")[0])}</span>
          <strong>${h(e.name)}</strong>
          ${s(e)}
        </div>
      `).join("")}
    </div>
  `}function kn(t,s=null){const e=[...t].sort((i,o)=>o.score-i.score),a=i=>{var o,r,l,c;return i.score-(((r=(o=s==null?void 0:s.perPlayer)==null?void 0:o[i.id])==null?void 0:r.earned)||0)+(((c=(l=s==null?void 0:s.perPlayer)==null?void 0:l[i.id])==null?void 0:c.penalty)||0)},n=[...e].sort((i,o)=>a(o)-a(i)).map(i=>i.id);return`
    <div class="bc-tv-board">
      ${e.slice(0,8).map((i,o)=>`
        <div class="leaderboard-row ${o===0?"is-first":""}" style="--move:${n.indexOf(i.id)-o}">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="player-dot" style="background:${Q(i.color)}">${o+1}</span>
            <strong>${h(i.name)}</strong>
          </div>
          <strong class="tabular" style="color:var(--accent-gold-bright)" data-count-from="${a(i)}" data-count-to="${i.score}">${i.score}</strong>
        </div>
      `).join("")}
    </div>
  `}function As(t){return ft(`
    <h1 class="bc-tv-title">انضموا من جوالاتكم</h1>
    <div class="bc-tv-join">
      ${Ua(Ct(t.roomCode,!1,""),"رمز الانضمام")}
      <div>
        <span class="field-label">أو أدخلوا الكود</span>
        <div class="bc-tv-code tabular" dir="ltr">${h(t.roomCode)}</div>
      </div>
    </div>
    ${Is(t.players)}
    <p class="hero-sub">بانتظار قائد الغرفة يبدأ <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></p>
  `)}function Oc(t,s){var c;const e=s.currentQuestion;if(!e)return ft('<h1 class="bc-tv-title">بانتظار السؤال</h1>');const a=t.phase==="reveal",n=t.lastRoundResult,i=!a&&e.type!=="open"?s.getOptionsForQuestion(e):[],o=Object.keys(t.answers).length,r=t.players.filter(p=>!p.eliminated),l=t.players.find(p=>p.id===t.buzzerHolder);return ft(`
    <div class="row-between">
      <span class="pill is-crimson tabular">سؤال ${t.currentIndex+1} / ${t.deck.length}</span>
      <span class="pill">${h(((c=is[e.cat])==null?void 0:c.title)||"تحدي شلتنا")}</span>
      <div id="hud-timer" class="pill timer-pill tabular ${!a&&t.timeLeft<=4?"is-urgent":""}">
        ${u("clock",18)} <span id="hud-timer-value">${a?"كشف":`${t.timeLeft}ث`}</span>
      </div>
    </div>
    ${a?"":`
      <div class="bc-timebar ${t.timeLeft<=4?"is-urgent":""}" id="hud-timebar" aria-hidden="true">
        <span style="width:${Qt(t)}%"></span>
      </div>
    `}
    <h1 class="bc-tv-title" ${t.isEnglish?'dir="ltr"':""}>${h(e.text)}</h1>
    ${a&&n?`
      <div class="bc-tv-answer">${h(n.headline)}</div>
      ${kn(t.players,n)}
    `:`
      ${i.length?`
        <div class="bc-tv-options" ${t.isEnglish?'dir="ltr"':""}>
          ${i.map(p=>`<div class="bc-tv-option">${h(p.label)}</div>`).join("")}
        </div>
      `:""}
      ${e.type==="number"?'<p class="hero-sub">اكتبوا تخمينكم في جوالاتكم — الأقرب يفوز</p>':""}
      ${l?`<div class="bc-tv-answer">${h(l.name)} خطف الجرس!</div>`:""}
      <p class="hero-sub tabular">أجاب <span id="hud-answered-count">${o}/${r.length}</span></p>
      <div id="waiting-roster">
        ${Is(t.players,p=>`<span data-wait-id="${h(p.id)}" class="tv-status ${t.answers[p.id]!==void 0?"is-answered":""}"><span class="pill is-live">جاوب</span></span>`)}
      </div>
    `}
  `)}function Dc(t){const s=t.spyState;if(!s)return As(t);if(s.phase==="result")return ft(`
      <h1 class="bc-tv-title">${h(s.resultHeadline||"انتهت الجولة")}</h1>
      <div class="bc-tv-answer">الكلمة السرية: ${h(s.secretWord||"")}</div>
    `);const e=s.phase==="vote"?"صوّتوا: مين الجاسوس؟":s.phase==="spy_guess"?"الفرصة الأخيرة للجاسوس":"ناقشوا واكشفوا الجاسوس";return ft(`
    <span class="pill is-crimson" style="align-self:center">${h(s.categoryLabel||"الجاسوس")}</span>
    <h1 class="bc-tv-title">${e}</h1>
    ${s.phase==="discuss"?`
      <div id="spy-timer-pill" class="pill timer-pill tabular bc-tv-clock"><span id="spy-timer-val">${Rc(s.timeLeft||0)}</span></div>
      <p class="hero-sub">${h(s.starterQuestion||"")}</p>
    `:""}
    ${Is(t.players,a=>{var n;return(n=s.votes)!=null&&n[a.id]?'<span class="pill is-live">صوّت</span>':""})}
  `)}function Nc(t){const s=t.tabooState;if(!s)return As(t);const e=s.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي";return ft(`
    <div class="team-scoreboard">
      <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${s.redScore}</strong></div>
      <span style="font-weight:900;color:var(--text-muted)">VS</span>
      <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${s.goldScore}</strong></div>
    </div>
    <h1 class="bc-tv-title">${s.phase==="turn_end"?"انتهى الوقت!":`${h(s.describerName||"")} يشرح لـ${e}`}</h1>
    <div id="taboo-timer-pill" class="pill timer-pill tabular bc-tv-clock"><span id="taboo-timer-value">${s.timeLeft}ث</span></div>
    <p class="hero-sub">الدور ${s.roundNum} من ${s.totalRounds}</p>
  `)}function Vc(t){const s=Math.max(0,...t.players.map(a=>a.score)),e=t.players.filter(a=>s>0&&a.score===s).map(a=>a.name).join(" و ");return ft(`
    <h1 class="bc-tv-title">${e?`${u("crown",40)} ${h(e)}`:"انتهت الجولة"}</h1>
    ${kn(t.players)}
  `)}function Bc(t,s){return t.screen==="summary"?Vc(t):t.screen==="lobby"?As(t):t.isSpy?Dc(t):t.isTaboo?Nc(t):Oc(t,s)}function Hc(t){return t>=85?{label:"توأم روح حقيقي 💘",desc:"تطابق استثنائي في الذوق والمشاعر والتفاصيل!"}:t>=65?{label:"كيمياء نارية 🔥",desc:"انسجام قوي جداً وتفاهم واضح بينكما!"}:t>=45?{label:"انسجام جميل ✨",desc:"نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!"}:{label:"عالم من المفاجآت 🌙",desc:"اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!"}}function Gc(t){const s=t.history.filter(e=>e==null?void 0:e.question);return s.length?`
    <details class="review" data-keep="review-${s.length}">
      <summary>راجعوا الأسئلة (${s.length})</summary>
      <ol class="review-list">
        ${s.map(e=>{const a=t.players.filter(i=>{var o,r;return(r=(o=e.perPlayer)==null?void 0:o[i.id])==null?void 0:r.won}).map(i=>i.name),n=e.type==="trivia"||e.type==="number";return`
            <li>
              <strong dir="auto">${h(e.question)}</strong>
              <span dir="auto">${h(e.headline||"")}</span>
              ${n?`<small>${a.length?`أصابها: ${h(a.join("، "))}`:"لم يصبها أحد"}</small>`:""}
            </li>
          `}).join("")}
      </ol>
    </details>
  `:""}function Fc(t,s){var _;const e=s.getRankedPlayers(),a=e[0],n=e.filter(g=>a&&a.score>0&&g.score===a.score&&!!g.eliminated==!!a.eliminated),i=n.length>1,o=i?n.map(g=>g.name).join(" و "):(a==null?void 0:a.name)||"بطل الشلة",r=g=>n.includes(g)?1:e.indexOf(g)+1,l=!t.isSpectator&&(t.playMode==="local"||t.role==="host"),c=t.gameMode==="teams"&&!t.isVip,p=t.gameMode==="survival"&&!t.isVip,y=t.gameMode==="buzzer"&&!t.isVip,m=t.isVip&&t.vipMode==="compat",f=c?s.getTeamScores():null,M=c?f.red>f.gold?"الفريق القرمزي":f.gold>f.red?"الفريق الذهبي":"تعادل الفريقين!":"",$=Math.max(1,t.history.length),v=Math.max(1,t.history.filter(g=>(g==null?void 0:g.type)==="trivia").length),k=t.history.some(g=>(g==null?void 0:g.type)==="trivia"),w=m?t.history.filter(g=>g.compatMatched).length:0,C=m?Math.round(w/$*100):0,S=m?Hc(C):null,A=m?"نتيجة مقياس التوافق (VIP)":t.isDaily?"تحدي اليوم العالمي":t.isMostLikely?"نتائج «مين فينا؟»":y?"بطل الجرس السريع":c?"بطل تحدي الفرق":p?"الناجي الأخير في طور البقاء":t.isKids?"بطل مغامرة الأطفال":t.isEnglish?"English Trivia Champion":"زعيم الشلة لهذه الجلسة",H=[...e].filter(g=>g.speedSamples>0).sort((g,L)=>g.totalSpeedMs/g.speedSamples-L.totalSpeedMs/L.speedSamples)[0],P=[...e].filter(g=>g.correctCount>0).sort((g,L)=>L.correctCount-g.correctCount)[0],N=[...e].sort((g,L)=>L.bestStreak-g.bestStreak)[0],R=[...e].sort((g,L)=>(L.clutchCount||0)-(g.clutchCount||0))[0],W=[...e].sort((g,L)=>(L.spotlightCount||0)-(g.spotlightCount||0))[0],pt=[e[1]||null,e[0]||null,e[2]||null],Y=t.lastMatchRewards;return`
    <section class="screen ${t.isVip?"mode-vip":t.isDaily?"mode-daily":t.isMostLikely?"mode-ml":t.isKids?"mode-kids":t.isEnglish?"mode-eng":"mode-main"}" aria-label="نتائج شلتنا">
      <div class="panel bc-console-panel stack-md">
        <div class="bc-ticket-card hero-header">
          <span class="bc-tech-label">النتيجة النهائية</span>
          <span class="pill ${t.isDaily?"is-live":t.isKids?"is-kids":t.isEnglish?"is-eng":"is-gold"}">
            ${u(m?"heart":t.isDaily?"calendar":y?"bell":c?"shield":p?"heart":t.isKids?"smile":t.isEnglish?"globe":"crown",15)}
            <span>${i&&!c&&!m?"تعادل على الصدارة":A}</span>
          </span>
          <h1 class="hero-title">
            <span>${h(m?`${C}% توافق!`:c?M:o)}</span>
          </h1>
          <p class="hero-sub tabular">
            ${m?`${S.label} — تطابقت إجابتكما في ${w} من أصل ${$} أسئلة!`:c?`القرمزي ${f.red} نقطة — الذهبي ${f.gold} نقطة`:`${i?"لكل منهم":"جمع"} ${(a==null?void 0:a.score)||0} نقطة في ${t.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${m?`
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${C}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${C}%</strong>
                <span>${w}/${$} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${S.desc}</p>
          </div>
        `:""}

        ${t.isDaily&&t.dailyResult?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(t.dailyResult.pattern||[]).map(g=>g?"🟩":"🟥").join("")}</div>
            <strong class="tabular">نتيجتك المسجّلة اليوم: ${t.dailyResult.correctCount}/${t.dailyResult.total} 🔥 سلسلتك: ${t.dailyResult.streak||1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${u("copy",15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        `:""}

        ${Y?`
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${u("sparkles",14)} <span>+${Y.earnedXp} XP لملفك</span></span>
            ${(_=Y.newlyUnlocked)!=null&&_.length?`
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${Y.newlyUnlocked.map(g=>g.title).join("، ")} 🏆
              </span>
            `:`
              <button type="button" class="btn btn-ghost btn-sm" data-action="open-stats-modal">
                <span>عرض ملفك ورتبتك</span>
              </button>
            `}
          </div>
        `:""}

        ${c&&f?`
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>الفريق القرمزي</span><strong class="tabular">${f.red}</strong></div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">ضد</span>
            <div class="team-score-pill is-gold-team"><span>الفريق الذهبي</span><strong class="tabular">${f.gold}</strong></div>
          </div>
        `:""}

        ${!m&&e.length>=2?`
          <div class="podium-grid">
            ${pt.map(g=>{if(!g)return"<div></div>";const L=r(g);return`
                <div class="podium-col rank-${L}">
                  <span style="color:${L===1?"var(--accent-gold-bright)":"var(--text-muted)"}">
                    ${u(L===1?"crown":"award",L===1?26:20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${h(g.name)}</strong>
                  <span class="pill ${L===1?"is-gold":""} tabular">${g.score} نقطة</span>
                </div>
              `}).join("")}
          </div>
        `:""}

        ${m?"":`
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${u("zap",18)}</span>
              <span class="field-label" style="font-size:0.74rem">البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${h((H==null?void 0:H.name)||"—")}</strong>
              ${H?`<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(H.totalSpeedMs/H.speedSamples/1e3).toFixed(1)}ث</span>`:""}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${u("target",18)}</span>
              <span class="field-label" style="font-size:0.74rem">القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${h((P==null?void 0:P.name)||(a==null?void 0:a.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${P?`${Math.min(100,Math.round(P.correctCount/v*100))}% دقة`:`${(a==null?void 0:a.score)||0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${u("flame",18)}</span>
              <span class="field-label" style="font-size:0.74rem">ملك السلسلة</span>
              <strong style="font-size:0.86rem">${h((N==null?void 0:N.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(N==null?void 0:N.bestStreak)||0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${u("sparkles",18)}</span>
              <span class="field-label" style="font-size:0.74rem">${R!=null&&R.clutchCount?"المحظوظ (آخر ثانية)":"نجم الأضواء"}</span>
              <strong style="font-size:0.86rem">${h((R!=null&&R.clutchCount?R.name:W!=null&&W.spotlightCount?W.name:a==null?void 0:a.name)||"—")}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${R!=null&&R.clutchCount?`${R.clutchCount} حاسمة`:"الأكثر حضوراً"}</span>
            </div>
          </div>
        `}

        <div class="stack-xs">
          ${e.map((g,L)=>`
            <div class="leaderboard-row ${L===0||n.includes(g)?"is-first":""}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${Q(g.color)}">${L+1}</span>
                <strong>${h(g.name)}</strong>
                ${c?`<span class="team-badge ${g.team==="gold"?"is-gold-team":"is-red-team"}">${g.team==="gold"?"ذهبي":"قرمزي"}</span>`:""}
                ${p?`<span class="pill ${g.eliminated?"is-crimson":"is-live"}" style="padding:1px 6px;font-size:0.7rem">${g.eliminated?"مُقصى":`❤ ${g.hearts}`}</span>`:""}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${k?`<span class="pill tabular" style="font-size:0.74rem">صح: ${g.correctCount}</span>`:""}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${g.score}</strong>
              </div>
            </div>
          `).join("")}
        </div>

        ${Gc(t)}

        <div class="reaction-bar" aria-label="احتفال الشلة">
          ${Jt.map(g=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${g.id}"
              aria-label="${g.label}"
              title="${g.label}"
              style="color:${g.color}"
            >${u(g.icon,19,2.2)}</button>
          `).join("")}
        </div>

        <div class="row-between" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-winner-card">
            ${u("download",16)}
            <span>بطاقة الفوز (صورة)</span>
          </button>
          ${t.playMode==="online"&&t.role==="host"?`
            <button type="button" class="btn btn-secondary btn-sm" style="flex:1" data-action="back-lobby">
              <span>تغيير الإعدادات</span>
            </button>
          `:""}
        </div>

        ${D({ctaHtml:`
            ${l&&!t.isDaily?`
              <button type="button" class="btn btn-primary bc-sticky-cta" data-action="rematch">
                ${u("replay",18)}
                <span>تحدي الثأر ←</span>
              </button>
            `:""}
            <button type="button" class="btn ${l&&!t.isDaily?"btn-ghost btn-sm":"btn-primary bc-sticky-cta"}" data-action="back-home">
              <span>الرئيسية</span>
            </button>
          `,helperText:!l&&!t.isDaily?"بانتظار قائد الغرفة يبدأ جولة الثأر...":""})}
      </div>
    </section>
  `}function jc(){const t=wa();return t.length?`
    <div class="stack-xs">
      ${t.slice(0,15).map((s,e)=>`
        <div class="row-between" style="padding:8px 12px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
          <strong>${e+1}. ${h(s.name)}</strong>
          <span class="tabular" style="font-size:0.8rem;color:var(--text-muted)">فاز ${s.wins} من ${s.played} • ${s.points} نقطة</span>
        </div>
      `).join("")}
      <button type="button" class="btn btn-ghost btn-sm" data-action="clear-group-history">تصفير سجل الشلة</button>
    </div>
  `:'<p class="hero-sub" style="text-align:center;margin:0">العبوا جولة بلاعبين أو أكثر ليظهر ترتيب الشلة هنا.</p>'}function Kc(t){const s=Z(),e=s.find(a=>a.id===t.editingPackId);return e?`
      <div class="stack-sm">
        <div class="row-between">
          <strong>${h(e.name)} (${e.questions.length}/${ka})</strong>
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit-pack" data-id="">رجوع</button>
        </div>
        ${e.questions.map((a,n)=>`
          <div class="row-between" style="gap:8px">
            <span style="font-size:0.82rem;flex:1">${h(a.text)} — <b>${h(a.answer)}</b></span>
            <button type="button" class="btn btn-ghost btn-sm" data-action="edit-pack-question" data-index="${n}">تعديل</button>
            <button type="button" class="icon-btn" data-action="remove-pack-question" data-index="${n}" aria-label="حذف السؤال">${u("close",14)}</button>
          </div>
        `).join("")}
        <form class="stack-xs" data-form="pack-question">
          <span class="field-label">${t.editingQuestion>=0?`تعديل السؤال ${t.editingQuestion+1}`:"سؤال جديد"}</span>
          <input id="pack-q-text" class="input" maxlength="200" placeholder="السؤال" required />
          <input id="pack-q-answer" class="input" maxlength="80" placeholder="الإجابة الصحيحة" required />
          <div class="bc-pack-wrongs">
          <input id="pack-q-w1" class="input" maxlength="80" placeholder="إجابة خاطئة" required />
          <input id="pack-q-w2" class="input" maxlength="80" placeholder="خاطئة 2 (اختياري)" />
          <input id="pack-q-w3" class="input" maxlength="80" placeholder="خاطئة 3 (اختياري)" />
          </div>
          <button type="submit" class="btn btn-primary btn-sm">${t.editingQuestion>=0?"احفظ التعديل":"أضف السؤال"}</button>
        </form>
      </div>
    `:`
    <div class="stack-sm">
      <p class="hero-sub" style="margin:0">اكتبوا أسئلة عن أصحابكم. تظهر الحزمة تحت التصنيفات عندما يكون فيها ${cs} أسئلة على الأقل.</p>
      ${s.map(a=>`
        <div class="row-between" style="gap:6px">
          <strong style="flex:1;font-size:0.9rem">${h(a.name)} <span class="tabular" style="color:var(--text-muted)">(${a.questions.length})</span></strong>
          <button type="button" class="btn btn-secondary btn-sm" data-action="edit-pack" data-id="${h(a.id)}">تعديل</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="share-pack" data-id="${h(a.id)}">مشاركة</button>
          <button type="button" class="icon-btn" data-action="delete-pack" data-id="${h(a.id)}" aria-label="حذف الحزمة">${u("close",14)}</button>
        </div>
      `).join("")}
      <form style="display:flex;gap:8px" data-form="new-pack">
        <input id="pack-name" class="input" style="flex:1" maxlength="30" placeholder="اسم حزمة جديدة" required />
        <button type="submit" class="btn btn-gold btn-sm">إنشاء</button>
      </form>
    </div>
  `}function Wc(t){var y;const s=["stats","group","packs"].includes(t.settingsTab)?t.settingsTab:"theme",e=t.activeTheme||"obsidian",a=_a(),n=Et(),i=Ai(a.xp),o=a.totalQuestions>0?Math.round(a.totalCorrect/a.totalQuestions*100):0,r=Li(a.catCorrect),l=r?((y=is[r])==null?void 0:y.title)||r:"لم تتحدد بعد",c=new Set(a.unlocked||[]),p=lt.getSeenCount();return`
    <div class="modal-backdrop" data-action="close-settings-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="bc-icon-btn" style="pointer-events:none">${u("settings",18)}</span>
            <div>
              <h3 id="settings-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem">الإعدادات والملف</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">${h(t.myName||"لاعب شلتنا")}</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-settings-modal" aria-label="إغلاق">${u("close",18)}</button>
        </div>

        <div class="segmented bc-settings-tabs" role="tablist">
          <button type="button" class="segmented-btn ${s==="theme"?"is-active":""}" data-action="set-settings-tab" data-tab="theme">
            ${u("palette",15)} <span>المظهر</span>
          </button>
          <button type="button" class="segmented-btn ${s==="stats"?"is-active":""}" data-action="set-settings-tab" data-tab="stats">
            ${u("chart",15)} <span>إحصائياتي</span>
          </button>
          <button type="button" class="segmented-btn ${s==="group"?"is-active":""}" data-action="set-settings-tab" data-tab="group"><span>الشلة</span></button>
          <button type="button" class="segmented-btn ${s==="packs"?"is-active":""}" data-action="set-settings-tab" data-tab="packs"><span>حزمي</span></button>
        </div>

        ${s==="group"?jc():s==="packs"?Kc(t):s==="theme"?`
          <div class="stack-sm">
            <div class="row-between" style="gap:8px">
              <span class="field-label">حجم الخط</span>
              <div style="display:flex;gap:6px">
                ${ve.map(m=>`
                  <button type="button" class="btn btn-sm ${Qe()===m.id?"btn-gold":"btn-ghost"}" data-action="set-font-size" data-size="${m.id}" aria-pressed="${Qe()===m.id}">${m.label}</button>
                `).join("")}
              </div>
            </div>
            ${Ba?`
              <div class="row-between" style="gap:8px">
                <span class="field-label">الاهتزاز أثناء اللعب</span>
                <button type="button" class="btn btn-sm ${Le()?"btn-gold":"btn-ghost"}" data-action="toggle-vibration" aria-pressed="${Le()}">${Le()?"مفعّل":"متوقف"}</button>
              </div>
            `:""}
            ${be.map(m=>{const f=e===m.id;return`
                <button type="button" class="theme-card ${f?"is-selected":""}" data-action="select-theme" data-theme="${m.id}">
                  <span class="theme-swatch" style="background:${m.bg};border-color:${m.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${m.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${h(m.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${h(m.desc)}</span>
                  </div>
                  ${f?`<span class="pill is-live">${u("check",13)} <span>مُفعّل</span></span>`:""}
                </button>
              `}).join("")}
          </div>

          <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border-subtle)">
            <button type="button" class="btn btn-ghost btn-sm" data-action="offline-download">
              <span>تحميل للعب بدون إنترنت</span>
            </button>
            ${p>0?`
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${u("refresh",14)} <span>تصفير سجل الأسئلة (${p})</span>
              </button>
            `:'<span style="font-size:0.76rem;color:var(--text-muted)">سجل منع التكرار جاهز</span>'}
            ${t.canInstallPwa?`
              <button type="button" class="btn btn-gold btn-sm" data-action="install-pwa">
                ${u("download",14)} <span>تثبيت التطبيق</span>
              </button>
            `:""}
          </div>
        `:`
          <div class="rank-banner">
            <div class="row-between">
              <span class="pill is-gold" style="border-color:${i.current.color}">
                ${u("crown",14)} <span>${i.current.title}</span>
              </span>
              <strong class="tabular" style="font-size:0.86rem;color:var(--accent-gold-bright)">${a.xp} XP</strong>
            </div>
            <div class="progress-track" style="height:8px;margin-top:8px">
              <div class="progress-fill" style="width:${i.progress}%"></div>
            </div>
            <span style="font-size:0.73rem;color:var(--text-muted);margin-top:4px;display:block">
              ${i.next?`متبقي ${Math.max(0,i.next.minXp-a.xp)} XP للترقية إلى «${i.next.title}»`:"وصلت لأعلى رتبة في شلتنا!"}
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
              <strong class="tabular" style="font-size:1.18rem;color:var(--tint-green)">${o}%</strong>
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
            <strong style="font-size:0.88rem;color:var(--accent-gold-bright)">${h(l)}</strong>
          </div>

          <div class="field">
            <span class="field-label">الأوسمة والإنجازات (${c.size} / ${je.length})</span>
            <div class="grid-2">
              ${je.map(m=>{const f=c.has(m.id);return`
                  <div class="badge-tile ${f?"is-unlocked":"is-locked"}">
                    <span style="color:${f?"var(--accent-gold-bright)":"var(--text-muted)"}">${u(m.icon,18)}</span>
                    <div style="min-width:0">
                      <strong style="display:block;font-size:0.82rem">${h(m.title)}</strong>
                      <span style="font-size:0.7rem;color:var(--text-muted);display:block">${h(m.desc)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>
        `}
      </div>
    </div>
  `}const U=document.getElementById("app"),pa={...Kl,...Fl,...Rl,...Ol,...Ul,...Ql,...Wl},Uc=["open-answer-input","custom-q-input","vip-custom-q-input","pack-name","pack-q-text","pack-q-answer","pack-q-w1","pack-q-w2","pack-q-w3"];let Ge="";function Qc(){return Uc.map(t=>document.getElementById(t)).filter(Boolean).map(t=>{const s=document.activeElement===t;return{id:t.id,value:t.value,focused:s,caret:s?t.selectionStart:null}})}function Yc(t){for(const s of t){const e=document.getElementById(s.id);if(e&&(e.value=s.value,!!s.focused)){e.focus();try{e.setSelectionRange(s.caret,s.caret)}catch{}}}}function qc(t){return t.screen==="home"?Sc(t,xs()):t.isDisplay&&t.playMode==="online"?Bc(t,d):t.screen==="lobby"?Lc(t):t.screen==="play"?Nr(t,d):Fc(t,d)}function Xc(){const t=d.state;if(t.screen==="home"){t.tournament&&(d.state={...t,tournament:null});return}if(t.role!=="host"||t.playMode!=="online")return;const s=Xi(t);s&&(d.state={...t,tournament:s},bs())}function xn(){var r,l,c,p,y;Xc();const t=Qc(),s=tc(U),e=d.state,a=e.screen==="home";U.classList.toggle("is-home-shell",a),U.classList.toggle("is-display-shell",!a&&!!e.isDisplay&&e.playMode==="online");let n=qc(e);const i=a?"":Nl(e);i&&(n=n.replace(/<section\b[^>]*>/,m=>m+i));const o=[e.screen,e.playMode,e.currentIndex,e.phase,e.localTurnIndex,(r=e.spyState)==null?void 0:r.phase,(l=e.spyState)==null?void 0:l.revealIdx,(c=e.spyState)==null?void 0:c.cardVisible,(p=e.tabooState)==null?void 0:p.phase,(y=e.tabooState)==null?void 0:y.cardIndex].join("|");oc(U,`
    ${cc(e)}
    ${n}
    ${e.showSettingsModal?Wc(e):""}
    ${e.showVipWheel&&e.screen==="play"?Cs(e):""}
  `,o),a?gc():($n(),e.screen==="lobby"&&Ge!=="lobby"&&$c()),xr(e,Ge,j),Ge=e.screen,gr(U),vc(),requestAnimationFrame(()=>Qa(U)),Yc(t),s()}U.addEventListener("click",t=>{const s=t.target.closest("[data-action]");!s||!Object.hasOwn(pa,s.dataset.action)||pa[s.dataset.action]({btn:s,e:t,s:d.state})});U.addEventListener("submit",t=>{t.preventDefault();const s=t.target.dataset.form;s&&Object.hasOwn(oa,s)&&oa[s](t.target)});function ua(t,s){try{localStorage.setItem(`${F}${t}`,s)}catch{}}U.addEventListener("input",t=>{const{input:s,index:e}=t.target.dataset;if(s==="myName")d.state.myName=t.target.value,ua("name",t.target.value);else if(s==="localName"){const a=[...d.state.localNames];a[Number(e)]=t.target.value,d.state.localNames=a,ua("local_names",JSON.stringify(a))}});wl(U);ec(U);nc(U);const Jc=[["showSettingsModal",{showSettingsModal:!1}],["showCustomModal",{showCustomModal:!1}],["showVipWheel",bn],["showDailyModal",{showDailyModal:!1}],["showMostLikelyGate",{showMostLikelyGate:!1}],["showTabooGate",{showTabooGate:!1}],["showSpyGate",{showSpyGate:!1}],["showKidsGate",{showKidsGate:!1}],["showEnglishGate",{showEnglishGate:!1}],["showVipGate",{showVipGate:!1,vipGateError:""}],["pendingVipInvite",()=>{gs(),d.setState({pendingVipInvite:"",vipGateError:""})}]];document.addEventListener("keydown",t=>{var e;if(t.key!=="Escape")return;const s=(e=Jc.find(([a])=>d.state[a]))==null?void 0:e[1];typeof s=="function"?s():s&&d.setState(s)});sr({startTimer:ot,stopTimer:dt,celebrateReveal:Za,patchAnswerProgress:el,onKicked:jt,onHostStateRestore:Tl,onHostSpyVote:ln,onHostSpyGuess:dn,onHostSpyLeave:cn,onHostSpySyncGuest:nl,onSpyResult:en,onGuestSpyTimerStart:Zt,onSpyTimerStop:et,onHostTabooAction:pn,onHostTabooSyncGuest:$e,onHostTabooLeave:mn,onGuestTabooTimerStart:ke,onTabooTimerStop:rt});function Zc(){const t=window.location.hash.match(/^#pack=([A-Za-z0-9_-]+)$/);if(!t)return;window.history.replaceState({},"",window.location.pathname+window.location.search);const s=yi(t[1]);if(!s){E("رابط الحزمة غير صالح","error");return}window.confirm(`إضافة حزمة «${s.name}» (${s.questions.length} سؤال) إلى جهازك؟`)&&(ye(s)?E("أُضيفت الحزمة — تجدها تحت التصنيفات","gold"):E("تعذر حفظ الحزمة (الحد الأقصى 10 حزم)","error"))}const Ls=new URLSearchParams(window.location.search);Ms(Ls.get("room"));d.state.pendingVipInvite=(Ls.get("vipRoom")||"").trim();d.state.showVipGate=!d.state.pendingVipInvite&&Ls.get("vip")==="1";Ei();Ga();rr();Mr();d.subscribe(xn);ir();dr();El();mr();xn();Il();Zc();
