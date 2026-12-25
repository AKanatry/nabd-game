import{S as Rs,R as Ns,a as Bs,C as Hs,O as Gs,B as js,b as ae,W as Ke,c as Fs,d as Ks,e as Ws,f as Rt,g as Nt,h as Us,i as Ys,j as Bt,k as Qs,A as ls,l as rs,T as Xs,M as cs,s as Me,K as ds,E as ps,m as Js,D as Zs,n as qs,V as at,o as ea,p as ta,q as sa,r as us,t as aa,u as ys,v as Ht,w as na,x as hs,y as qe,z as oa,F as ia,G as ms,H as la,I as ra,J as ca}from"./game-decks-DC47ZoQS.js";import{g as O}from"./vendor-gsap-DdEiTQuA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();const fs=`${ae}daily_challenge_v1`;function ht(){const e=new Date,t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function da(){const e=new Date(Date.now()-864e5),t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function pa(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function ua(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Gt(e,t){const s=[...e];for(let a=s.length-1;a>0;a--){const n=Math.floor(t()*(a+1));[s[a],s[n]]=[s[n],s[a]]}return s}function ya(e=ht()){const t=[...js.map(i=>({type:"trivia",...i})),...Rs,...Ns,...Bs,...Hs,...Gs].filter(i=>i.type==="trivia"&&Array.isArray(i.options)&&i.options.length===4&&i.answer),s=new Set,a=[];for(const i of t)s.has(i.id)||(s.add(i.id),a.push(i));const n=ua(pa(`shillatna-daily-${e}`));return Gt(a,n).slice(0,10).map((i,p)=>({...i,id:`daily-${e}-${p}`,options:Gt(i.options,n),wildcard:p===9?"double":null,isDaily:!0}))}function Ve(){try{const e=JSON.parse(localStorage.getItem(fs)||"null");if(e&&typeof e=="object")return{currentStreak:Number(e.currentStreak||0),bestStreak:Number(e.bestStreak||0),lastCompleted:String(e.lastCompleted||""),results:e.results&&typeof e.results=="object"?e.results:{}}}catch{}return{currentStreak:0,bestStreak:0,lastCompleted:"",results:{}}}function It(){const e=Ve(),t=ht();return e.results[t]||null}function ha(e,t){return Math.min(99,Math.max(8,Math.round(e/10*78+Math.min(20,t/85))))}function ma({score:e,correctCount:t,total:s,pattern:a}){const n=Ve(),o=ht(),i=da();n.lastCompleted!==o&&(n.currentStreak=n.lastCompleted===i?n.currentStreak+1:1,n.bestStreak=Math.max(n.bestStreak,n.currentStreak),n.lastCompleted=o);const p=ha(t,e),d={dateKey:o,score:e,correctCount:t,total:s,pattern:a,percentile:p,completedAt:Date.now()};n.results[o]=d;const y=Object.keys(n.results).sort();if(y.length>30)for(const m of y.slice(0,y.length-30))delete n.results[m];try{localStorage.setItem(fs,JSON.stringify(n))}catch{}return{state:n,entry:d}}function fa(e,t=1){const s=(e.pattern||[]).map(a=>a?"🟩":"🟥").join("");return`🔥 تحدي اليوم في شلتنا (${e.dateKey})
${s}
النتيجة: ${e.correctCount}/${e.total} (${e.score} نقطة) — أعلى من ${e.percentile}% من اللاعبين!
سلسلة الأيام: ${t} 🔥
تحدّاني الآن: https://akanatry.github.io/nabd-game/`}const dt=[{id:"obsidian",name:"أوبسيديان سوداوي",swatch:"#E11D48",bg:"#08080B",desc:"الطابع الليلي القرمزي الفاخر"},{id:"emerald",name:"الزمردي الملكي",swatch:"#10B981",bg:"#06110E",desc:"أخضر زمردي عميق مع لمسات ذهبية"},{id:"neon",name:"النيون الليلي",swatch:"#38BDF8",bg:"#070917",desc:"إضاءة سايبر سماوية وبنفسجية"},{id:"daylight",name:"النهاري الهادئ",swatch:"#D97706",bg:"#F6F4EF",desc:"وضع فاتح مريح للأطفال والنهار"}],bs=`${ae}theme`;function gs(){try{const e=localStorage.getItem(bs);if(dt.some(t=>t.id===e))return e}catch{}return"obsidian"}function vs(e){const t=dt.some(s=>s.id===e)?e:"obsidian";document.documentElement.dataset.theme=t;try{localStorage.setItem(bs,t);const s=document.querySelector('meta[name="theme-color"]'),a=dt.find(n=>n.id===t);s&&a&&s.setAttribute("content",a.bg)}catch{}return t}function ba(){return vs(gs())}const $s=`${ae}player_stats_v1`,ze=[{id:"rookie",title:"مبتدئ الشلة",minXp:0,color:"#94A3B8"},{id:"rising",title:"نجم صاعد",minXp:250,color:"#38BDF8"},{id:"pro",title:"محترف التحدي",minXp:700,color:"#10B981"},{id:"expert",title:"خبير السهرات",minXp:1500,color:"#A855F7"},{id:"master",title:"عبقري الشلة",minXp:3e3,color:"#F59E0B"},{id:"legend",title:"أسطورة شلتنا",minXp:5500,color:"#F43F5E"}],xt=[{id:"first_win",title:"أول انتصار",desc:"حقق الفوز في أول جلسة لك",icon:"trophy"},{id:"sniper",title:"القنّاص",desc:"أجب بشكل صحيح 100% في جلسة",icon:"target"},{id:"streak_5",title:"سلسلة نارية",desc:"حقق 5 إجابات صحيحة متتالية",icon:"flame"},{id:"buzzer_ace",title:"أسرع جرس",desc:"اكسب جولة في طور الجرس السريع",icon:"bell"},{id:"survival_king",title:"الناجي الأخير",desc:"فُز في طور البقاء (3 قلوب)",icon:"heart"},{id:"daily_hero",title:"بطل اليوم",desc:"أكمل تحدي اليوم العالمي",icon:"calendar"},{id:"spy_hunter",title:"كاشف الجاسوس",desc:"العب جولة في لعبة الجاسوس",icon:"eye"},{id:"veteran",title:"عميد الشلة",desc:"العب 10 جلسات مكتملة",icon:"crown"}];function jt(){return{xp:0,matches:0,wins:0,totalCorrect:0,totalQuestions:0,bestStreak:0,bestScore:0,catCorrect:{},unlocked:[],lastUpdated:0}}function ws(){try{const e=JSON.parse(localStorage.getItem($s)||"null");if(e&&typeof e=="object")return{...jt(),...e}}catch{}return jt()}function ga(e){try{localStorage.setItem($s,JSON.stringify({...e,lastUpdated:Date.now()}))}catch{}}function va(e=0){let t=ze[0],s=ze[1]||null;for(let n=0;n<ze.length;n++)e>=ze[n].minXp&&(t=ze[n],s=ze[n+1]||null);const a=s?Math.min(100,Math.round((e-t.minXp)/(s.minXp-t.minXp)*100)):100;return{current:t,next:s,progress:a}}function $a(e={}){let t=null,s=0;for(const[a,n]of Object.entries(e))n>s&&(s=n,t=a);return t}function zt({won:e=!1,score:t=0,correctCount:s=0,totalQuestions:a=0,bestStreak:n=0,gameMode:o="classic",isDaily:i=!1,isSpy:p=!1,history:d=[],myId:y=""}){var S,l;const m=ws();m.matches+=1,e&&(m.wins+=1),m.totalCorrect+=Math.max(0,s),m.totalQuestions+=Math.max(0,a),m.bestStreak=Math.max(m.bestStreak,n||0),m.bestScore=Math.max(m.bestScore,t||0);const w=(e?120:50)+s*20+(i?60:0);if(m.xp+=w,Array.isArray(d))for(const E of d)E!=null&&E.cat&&((l=(S=E==null?void 0:E.perPlayer)==null?void 0:S[y])!=null&&l.won)&&(m.catCorrect[E.cat]=(m.catCorrect[E.cat]||0)+1);const I=new Set(m.unlocked||[]),g=[],c=E=>{if(!I.has(E)){I.add(E);const A=xt.find(z=>z.id===E);A&&g.push(A)}};return e&&c("first_win"),a>=5&&s===a&&c("sniper"),m.bestStreak>=5&&c("streak_5"),o==="buzzer"&&s>=1&&c("buzzer_ace"),o==="survival"&&e&&c("survival_king"),i&&c("daily_hero"),p&&c("spy_hunter"),m.matches>=10&&c("veteran"),m.unlocked=[...I],ga(m),{stats:m,earnedXp:w,newlyUnlocked:g}}const Ft=["#F43F5E","#F59E0B","#10B981","#38BDF8","#A855F7","#FB7185","#FACC15","#2DD4BF","#818CF8","#FB923C"],wa={trivia:15,who:14,poll:15,open:35};function q(e,t,s,a=!1,n=null){return{id:e,name:(t||(n==null?void 0:n.label)||`لاعب ${s+1}`).trim().slice(0,18),color:(n==null?void 0:n.color)||Ft[s%Ft.length],isHost:a,team:s%2===0?"red":"gold",hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},vipSlotId:(n==null?void 0:n.id)||null,vipLabel:(n==null?void 0:n.label)||null,score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0}}function Sa(e){const t=["أحمد","سارة","خالد","نور","فهد","ريم","عمر","ليان"];try{const s=JSON.parse(localStorage.getItem(`${ae}local_names`)||"[]");if(Array.isArray(s)&&s.length)return Array.from({length:e},(a,n)=>s[n]||t[n]||`لاعب ${n+1}`)}catch{}return Array.from({length:e},(s,a)=>t[a]||`لاعب ${a+1}`)}function ka(){return{screen:"home",playMode:"online",role:"host",myId:"host",roomCode:"",connected:!1,connecting:!1,errorMsg:"",myName:localStorage.getItem(`${ae}name`)||"",maxPlayers:6,localPlayerCount:3,localNames:Sa(8),selectedCats:["all"],gameMode:"classic",difficulty:"all",customTimerSec:0,roundCount:10,isMostLikely:!1,mostLikelyCat:"ml_all",showMostLikelyGate:!1,mlGateMode:"local",isTaboo:!1,tabooCat:"tb_all",tabooDurationSec:60,tabooPlayerCount:4,showTabooGate:!1,tabooGateMode:"local",tabooState:null,isDaily:!1,dailyResult:null,showDailyModal:!1,isSpy:!1,spyCat:"spy_all",spyDurationSec:180,spyPlayerCount:4,showSpyGate:!1,spyGateMode:"local",spyState:null,isKids:!1,kidsCat:"kids_all",kidsPlayerCount:1,showKidsGate:!1,kidsGateMode:"local",isEnglish:!1,engCat:"en_all",showEnglishGate:!1,engGateMode:"local",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,vipWheelState:{spinning:!1,angle:0,targetPlayer:null,segment:null,prompt:"",usedKeys:[]},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",vipVibe:"vip_all",showVipGate:!1,vipGateError:"",vipGateMode:"online",isSpectator:!1,spectators:[],players:[],deck:[],currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:0,roundDurationSec:15,timeLeft:15,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,showCustomModal:!1,showSettingsModal:!1,settingsTab:"theme",showThemeModal:!1,showStatsModal:!1,activeTheme:gs(),canInstallPwa:!1}}class xa{constructor(){this.state=ka(),this.listeners=new Set}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}setState(t){this.state={...this.state,...t};for(const s of this.listeners)s(this.state)}get currentQuestion(){return this.state.deck[this.state.currentIndex]||null}get activePlayerId(){var t;return this.state.playMode==="local"?((t=this.state.players[this.state.localTurnIndex])==null?void 0:t.id)||null:this.state.myId}getQuestionTime(t){var s;return t?this.state.customTimerSec>0?t.type==="open"?Math.max(this.state.customTimerSec,25):this.state.customTimerSec:this.state.gameMode==="buzzer"&&t.type==="trivia"?16:this.state.isKids||t.cat==="kids"?22:this.state.isEnglish||t.cat==="english"?18:t.wildcard&&((s=Ke[t.wildcard])!=null&&s.timeOverride)?Ke[t.wildcard].timeOverride:wa[t.type]||15:this.state.customTimerSec||15}getOptionsForQuestion(t){return t?t.type==="who"?this.state.players.map(s=>({id:s.id,label:s.name})):(t.options||[]).map(s=>({id:s,label:s})):[]}resolveLabel(t,s){if(s==null||s==="")return"لم يجب";if(t.type==="who"){const a=this.state.players.find(n=>n.id===s);return a?a.name:String(s)}return String(s)}getRankedPlayers(){const t=this.state.gameMode==="survival"&&!this.state.isVip;return[...this.state.players].sort((s,a)=>t&&!!s.eliminated!=!!a.eliminated?s.eliminated?1:-1:a.score-s.score||(t?(a.hearts||0)-(s.hearts||0):0)||a.bestStreak-s.bestStreak)}getTeamScores(){let t=0,s=0;for(const a of this.state.players)a.team==="gold"?s+=a.score||0:t+=a.score||0;return{red:t,gold:s}}togglePlayerTeam(t){const s=this.state.players.map(a=>a.id===t?{...a,team:a.team==="gold"?"red":"gold"}:a);return this.setState({players:s}),s}getNextAliveLocalIndex(t=0){var s;for(let a=t;a<this.state.players.length;a++)if(!((s=this.state.players[a])!=null&&s.eliminated))return a;return-1}useLifeline(t,s){const a=this.currentQuestion,n=this.state.players.find(i=>i.id===t);if(!a||!n||n.eliminated||this.state.phase!=="question"||!n.lifelines||!n.lifelines[s])return null;const o=()=>this.state.players.map(i=>i.id===t?{...i,lifelines:{...i.lifelines,[s]:!1}}:i);if(s==="fifty"){if(a.type!=="trivia"||!Array.isArray(a.options)||a.options.length<4||this.state.fiftyEliminated.length>0)return null;const d=[...a.options.filter(y=>y!==a.answer)].sort(()=>Math.random()-.5).slice(0,2);return this.setState({players:o(),fiftyEliminated:d}),{kind:"fifty",eliminated:d}}return s==="time"?(this.setState({players:o(),roundDurationSec:this.state.roundDurationSec+10,timeLeft:this.state.timeLeft+10}),{kind:"time",addedSec:10}):s==="double"?this.state.personalDoubles[t]?null:(this.setState({players:o(),personalDoubles:{...this.state.personalDoubles,[t]:!0}}),{kind:"double"}):null}buildDeckForCurrentSettings(){if(this.state.isDaily)return ya();if(this.state.isMostLikely)return Fs(this.state.mostLikelyCat,this.state.roundCount);if(this.state.isVip){let t=this.state.vipMode==="compat"?Ks(this.state.roundCount):Ws(this.state.vipVibe,this.state.roundCount,this.state.players.length);const s=Array.isArray(this.state.vipCustomQuestions)?this.state.vipCustomQuestions:[];if(s.length>0&&this.state.vipMode!=="compat"){const a=[...t];for(const n of s){const o=Math.floor(Math.random()*(a.length+1));a.splice(o,0,{...n,cat:"vip",art:n.art||"candle"})}t=a.slice(0,Math.max(this.state.roundCount,s.length))}return t}return this.state.isKids?Rt(this.state.kidsCat,this.state.roundCount,this.state.difficulty):this.state.isEnglish?Nt(this.state.engCat,this.state.roundCount,this.state.difficulty):this.state.gameMode==="buzzer"?Us(this.state.roundCount,this.state.difficulty,Ys(),this.state.selectedCats):Bt(this.state.selectedCats,this.state.roundCount,this.state.difficulty,this.state.players.length)}startMatch(t=null){const s=t||this.buildDeckForCurrentSettings(),a=this.state.players.map((i,p)=>({...i,team:i.team||(p%2===0?"red":"gold"),hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0})),n=s[0],o=this.getQuestionTime(n);return this.setState({screen:"play",players:a,deck:s,currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:Date.now(),roundDurationSec:o,timeLeft:o,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,errorMsg:""}),s}claimBuzzerLocal(t){const s=this.state;return s.phase!=="question"||s.gameMode!=="buzzer"||s.buzzerHolder||(s.buzzerLockedOut||[]).includes(t)||!s.players.find(n=>n.id===t&&!n.eliminated)?!1:(this.setState({buzzerHolder:t,buzzerDeadline:Date.now()+7e3}),!0)}submitBuzzerLocal(t,s){const a=this.state,n=this.currentQuestion;if(!n||a.phase!=="question"||a.buzzerHolder!==t)return{resolved:!1,correct:!1};const o=Math.max(250,Date.now()-(a.roundStartedAt||Date.now())),i={...a.answers,[t]:{value:s,timeMs:o}};if(s&&s===n.answer)return this.setState({answers:i,buzzerWinner:t,buzzerHolder:null,buzzerDeadline:0}),{resolved:!0,correct:!0};const p={...a.buzzerPenalties,[t]:(a.buzzerPenalties[t]||0)+50},d=[...new Set([...a.buzzerLockedOut||[],t])],m=a.players.filter(w=>!w.eliminated).map(w=>w.id).every(w=>d.includes(w));return this.setState({answers:i,buzzerPenalties:p,buzzerLockedOut:d,buzzerHolder:null,buzzerDeadline:0}),{resolved:m,correct:!1}}recordAnswer(t,s,{silent:a=!1}={}){if(this.state.answers[t]!==void 0)return this.state.answers;const n=Math.max(250,Date.now()-(this.state.roundStartedAt||Date.now())),o={...this.state.answers,[t]:{value:s,timeMs:n}};return a?this.state={...this.state,answers:o}:this.setState({answers:o}),o}allPlayersAnswered(t=this.state.answers){const s=this.state.players.filter(a=>!a.eliminated);return s.length>0&&s.every(a=>t[a.id]!==void 0)}evaluateRound(){var S;const t=this.currentQuestion;if(!t)return null;const s=this.state.answers,a=t.wildcard&&Ke[t.wildcard]?Ke[t.wildcard].multiplier:1,n=Math.max(5e3,(this.state.roundDurationSec||this.getQuestionTime(t))*1e3),o=this.state.gameMode==="survival"&&!this.state.isVip,i=this.state.gameMode==="buzzer"&&t.type==="trivia",p=!!(t.isCompat||this.state.isVip&&this.state.vipMode==="compat");let d=null,y="";const m={};let w=!1;if(t.type==="trivia")if(d=t.answer,i&&this.state.buzzerWinner){const l=this.state.players.find(E=>E.id===this.state.buzzerWinner);y=`🔔 ${(l==null?void 0:l.name)||"بطل الجرس"} خطف الإجابة: ${t.answer}`}else y=`الإجابة الصحيحة: ${t.answer}`;else if(t.type==="who"||t.type==="poll"){for(const z of this.state.players){if(z.eliminated)continue;const b=(S=s[z.id])==null?void 0:S.value;b&&(m[b]=(m[b]||0)+1)}const l=Object.values(m),E=l.length?Math.max(...l):0,A=Object.keys(m).filter(z=>m[z]===E&&E>0);if(d=A,p){const z=Object.values(s).map(b=>b==null?void 0:b.value).filter(Boolean);w=z.length>=2&&new Set(z).size===1,y=w?`✨ تطابقت إجابتكما بالكامل! (${z[0]})`:"اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!"}else A.length===1?y=t.type==="who"?`الأغلبية اختارت: ${this.resolveLabel(t,A[0])}`:`إجماع الشلة: ${A[0]}`:A.length>1?y="تعادل في تصويت الشلة!":y="لم يصوّت أحد في الوقت!"}else y="صراحة الشلة — صوّتوا لأقوى إجابة!";const I={},g=this.state.players.map(l=>{var ne;if(l.eliminated)return I[l.id]={value:"",label:"مُقصى (مشاهد)",won:!1,earned:0,penalty:0,lostHeart:!1,eliminated:!0},l;const E=s[l.id],A=(E==null?void 0:E.value)??"";let z=!1,b=0,v=l.spotlightCount||0,$=!1;if(t.type==="trivia"){if(i){if(z=this.state.buzzerWinner===l.id,z){const de=Math.max(0,1-((E==null?void 0:E.timeMs)||n)/n);b=Math.round((220+Math.round(de*80))*a)}}else if(z=A===t.answer,z){const de=Math.max(0,1-(E.timeMs||n)/n),H=Math.round(de*50),pe=l.streak+1,Be=pe>=2?25*(pe-1):0;b=Math.round((100+H+Be)*a),n-(E.timeMs||0)<=2500&&($=!0)}}else t.type==="who"||t.type==="poll"?p?(z=w&&!!A,z&&(b=120)):(z=Array.isArray(d)&&d.includes(A),z&&(b=Math.round(100*a)),t.type==="who"&&Array.isArray(d)&&d.includes(l.id)&&(v+=1)):(z=!!A,z&&(b=50));const x=i&&((ne=this.state.buzzerPenalties)==null?void 0:ne[l.id])||0,L=this.state.personalDoubles[l.id]?2:1;b>0&&L>1&&(b*=L);let B=l.hearts??3,C=!1,R=!1;o&&t.type==="trivia"&&!z&&(B=Math.max(0,B-1),C=!0,B===0&&(R=!0));const U=z?l.streak+1:0,fe=Math.max(0,(l.score||0)+b-x);return I[l.id]={value:A,label:this.resolveLabel(t,A),won:z,earned:b,penalty:x,doubled:L>1&&b>0,lostHeart:C,eliminated:R},{...l,hearts:B,eliminated:R,score:fe,streak:U,bestStreak:Math.max(l.bestStreak||0,U),correctCount:(l.correctCount||0)+(t.type==="trivia"&&z?1:0),clutchCount:(l.clutchCount||0)+($?1:0),totalSpeedMs:(l.totalSpeedMs||0)+(z&&(E!=null&&E.timeMs)?E.timeMs:0),speedSamples:(l.speedSamples||0)+(z&&(E!=null&&E.timeMs)?1:0),spotlightCount:v}}),c={question:t.text,type:t.type,cat:t.cat,wildcard:t.wildcard,winningKey:d,tally:m,compatMatched:w,headline:y,perPlayer:I};return this.setState({phase:"reveal",players:g,buzzerHolder:null,buzzerDeadline:0,lastRoundResult:c,history:[...this.state.history,c]}),c}voteBestOpenAnswer(t,s){if(this.state.openVotes[t]||t===s)return!1;const a=this.state.players.map(n=>n.id===s?{...n,score:n.score+60,spotlightCount:n.spotlightCount+1}:n);return this.setState({openVotes:{...this.state.openVotes,[t]:s},players:a}),!0}injectCustomQuestion(t,s){const a=t.trim().slice(0,140);if(!a)return null;const n={id:`custom-${Date.now()}`,cat:"party",type:"open",text:a,placeholder:"اكتب ردك الصريح...",author:s||"",wildcard:null},o=[...this.state.deck],i=Math.min(this.state.currentIndex+1,o.length);return o.splice(i,0,n),this.setState({deck:o,showCustomModal:!1}),n}recordMatchCompletion(){var d,y;const t=this.state;if(t.statsRecorded||t.isSpectator)return null;const s=this.getRankedPlayers(),a=t.playMode==="local"?(d=t.players[0])==null?void 0:d.id:t.myId,n=t.players.find(m=>m.id===a)||s[0];if(!n)return null;let o=null;if(t.isDaily){const m=t.history.map(I=>{var g,c;return!!((c=(g=I==null?void 0:I.perPlayer)==null?void 0:g[a])!=null&&c.won)}),w=ma({score:n.score||0,correctCount:n.correctCount||0,total:t.history.length||10,pattern:m});o={...w.entry,streak:w.state.currentStreak}}const i=((y=s[0])==null?void 0:y.id)===n.id,p=zt({won:i,score:n.score||0,correctCount:n.correctCount||0,totalQuestions:t.history.length,bestStreak:n.bestStreak||0,gameMode:t.gameMode,isDaily:t.isDaily,isSpy:t.isSpy,history:t.history,myId:a});return this.state={...this.state,statsRecorded:!0,dailyResult:o||t.dailyResult,lastMatchRewards:p},p}needsTieBreaker(){if(this.state.isVip||this.state.isDaily||this.state.isMostLikely||this.state.players.length<2||this.state.tieBreakersUsed>=2)return!1;if(this.state.gameMode==="teams"){const{red:s,gold:a}=this.getTeamScores();return s===a}const t=this.getRankedPlayers();if(t.length<2)return!1;if(this.state.gameMode==="survival"){const s=t.filter(a=>!a.eliminated);return s.length<=1?!1:s[0].score===s[1].score&&s[0].hearts===s[1].hearts}return t[0].score===t[1].score}buildTieBreakerQuestion(){const s=(this.state.isKids?Rt(this.state.kidsCat,1,this.state.difficulty):this.state.isEnglish?Nt(this.state.engCat,1,this.state.difficulty):Bt(this.state.selectedCats,1,this.state.difficulty,1))[0];return s?{...s,id:`tb-${Date.now()}-${s.id}`,wildcard:"lightning",isTieBreaker:!0}:null}nextRound(t=null){if(this.state.gameMode==="survival"&&!this.state.isVip&&this.state.players.length>=2&&this.state.players.filter(w=>!w.eliminated).length<=1)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};let a=this.state.deck,n=this.state.tieBreakersUsed,o=null;const i=this.state.currentIndex+1;if(t&&i>=a.length)a=[...a,t],n+=1,o=t;else if(i>=a.length&&this.needsTieBreaker()){const m=this.buildTieBreakerQuestion();m&&(a=[...a,m],n+=1,o=m)}if(i>=a.length)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};const p=a[i],d=this.getQuestionTime(p),y=this.getNextAliveLocalIndex(0);return this.setState({deck:a,tieBreakersUsed:n,currentIndex:i,phase:"question",localTurnIndex:y>=0?y:0,roundStartedAt:Date.now(),roundDurationSec:d,timeLeft:d,answers:{},openVotes:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},lastRoundResult:null}),{continued:!0,tieBreaker:o}}}const r=new xa,Ma=2e4,Ca=1e4,Ta=8;function Ea(){return String(Math.floor(1e3+Math.random()*9e3))}function et(e){const t=typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(6))).map(s=>s.toString(16).padStart(2,"0")).join(""):Math.random().toString(36).slice(2,12);return`${e}-${t}`}function Ia(){return typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(8))).map(e=>e.toString(16).padStart(2,"0")).join(""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}class za{constructor(){this.ws=null,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0,this.guests=new Set,this.handlers={onHostGuestJoin:()=>{},onHostGuestLeave:()=>{},onGuestConnected:()=>{},onGuestDisconnected:()=>{},onReconnecting:()=>{},onReconnected:()=>{},onMessage:()=>{},onError:()=>{}},this._pingTimer=null,this._reconnectTimer=null,this._reconnectAttempts=0,this._intentionalClose=!1,this._outbox=[],this._boundWakeup=()=>this._handleWakeup(),typeof document<"u"&&document.addEventListener("visibilitychange",this._boundWakeup),typeof window<"u"&&window.addEventListener("online",this._boundWakeup)}setHandlers(t){this.handlers={...this.handlers,...t}}_clearTimers(){clearInterval(this._pingTimer),clearTimeout(this._reconnectTimer),this._pingTimer=null,this._reconnectTimer=null}_startHeartbeat(){clearInterval(this._pingTimer),this._pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send("PING")}catch{}},Ma)}_stampEnvelope(t){return t._sys==="CLOSE_ROOM"||t._sys==="LEAVE"||t._sys==="LEAVE_KEEP_ROOM"?JSON.stringify(t):(this._seq+=1,JSON.stringify({...t,_seq:this._seq,_nonce:Ia()}))}_flushOutbox(){if(!this.ws||this.ws.readyState!==WebSocket.OPEN||!this._outbox.length)return;const t=this._outbox.splice(0,this._outbox.length);for(const s of t)try{this.ws.send(this._stampEnvelope(s))}catch{this._outbox.unshift(s);break}}_handleWakeup(){if(!(typeof document<"u"&&document.visibilityState==="hidden")&&!(this._intentionalClose||!this.roomKey||!this.role)){if(this.ws&&this.ws.readyState===WebSocket.OPEN){try{this.ws.send("PING")}catch{}return}(!this.ws||this.ws.readyState===WebSocket.CLOSED)&&(clearTimeout(this._reconnectTimer),this._reconnectTimer=null,this._attemptReconnect())}}_buildUrl(t){const s=new URLSearchParams({roomKey:this.roomKey,role:this.role,peerId:this.myPeerId,create:t?"1":"0",isVip:this.isVip?"1":"0"});return this.isVip&&this.role==="host"&&this.vipHostToken&&s.set("hostToken",this.vipHostToken),!t&&this._sessionKey&&s.set("sessionKey",this._sessionKey),`${Qs}?${s.toString()}`}_openSocket(t){return new Promise((s,a)=>{let n=!1,o=null;const i=new WebSocket(this._buildUrl(t));this.ws=i,o=setTimeout(()=>{if(!n){n=!0;try{i.close(1e3,"TIMEOUT")}catch{}a(new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"))}},Ca),i.addEventListener("open",()=>{this._seq=0,this._startHeartbeat()}),i.addEventListener("message",p=>{if(typeof p.data!="string"||p.data==="PONG")return;let d;try{d=JSON.parse(p.data)}catch{return}if(!(!d||typeof d!="object")){if(d._sys==="HOST_READY"){this.serverAuthority=!!d.serverAuthority,d.sessionKey&&(this._sessionKey=String(d.sessionKey)),n||(n=!0,clearTimeout(o),s({peerId:this.myPeerId})),Array.isArray(d.guestIds)&&(this.guests=new Set(d.guestIds)),this._flushOutbox();return}if(d._sys==="GUEST_READY"){this.serverAuthority=!!d.serverAuthority,d.sessionKey&&(this._sessionKey=String(d.sessionKey)),n||(n=!0,clearTimeout(o),s({peerId:this.myPeerId})),this._flushOutbox(),this.handlers.onGuestConnected(this.myPeerId);return}if(d._sys==="GUEST_JOIN"&&d.peerId){this.guests.add(d.peerId),this.handlers.onHostGuestJoin(d.peerId);return}if(d._sys==="GUEST_LEAVE"&&d.peerId){const y=d.intentional!==!1;y&&this.guests.delete(d.peerId),this.handlers.onHostGuestLeave(d.peerId,y);return}d.type&&this.handlers.onMessage({type:d.type,data:d.data},d.from||"host")}}),i.addEventListener("close",p=>{if(clearTimeout(o),this.ws===i&&(clearInterval(this._pingTimer),this._pingTimer=null),!n){if(n=!0,p.code===4009){const d=new Error("CODE_IN_USE");d.code=4009,a(d);return}if(p.code===4010){a(new Error("الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة"));return}if(p.code===4004){a(new Error(this.isVip?"رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة":"الغرفة غير موجودة أو أُغلقت — تأكد من الكود"));return}a(new Error("تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً"));return}if(!(this._intentionalClose||this.ws!==i)){if(p.code===4e3||p.code===4003||p.code===4004||p.code===4002){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&p.code!==4003?this.handlers.onGuestDisconnected("أُغلقت الغرفة من قِبل قائد الغرفة"):this.role==="host"&&this.handlers.onError(new Error(p.code===4002?"تم فتح الغرفة من جلسة أخرى":"انتهت جلسة الغرفة على الخادم"));return}this._scheduleReconnect()}}),i.addEventListener("error",()=>{})})}_scheduleReconnect(){if(this._intentionalClose||!this.roomKey||!this.role||this._reconnectTimer)return;if(this._reconnectAttempts>=Ta){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected("انقطع الاتصال بالغرفة — تحقق من الإنترنت"):this.handlers.onError(new Error("انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت"));return}const t=Math.min(5e3,600*Math.pow(1.6,this._reconnectAttempts));this._reconnectAttempts+=1,this._reconnectAttempts===1&&this.handlers.onReconnecting(),this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=null,this._attemptReconnect()},t)}async _attemptReconnect(){var t,s;if(!(this._intentionalClose||!this.roomKey||!this.role))try{await this._openSocket(!1),this._reconnectAttempts=0,this.handlers.onReconnected()}catch(a){if((t=a==null?void 0:a.message)!=null&&t.includes("غير موجودة")||(s=a==null?void 0:a.message)!=null&&s.includes("أغلق")){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&this.handlers.onGuestDisconnected(a.message);return}this._scheduleReconnect()}}destroy(t=!0,s=!1){if(this._intentionalClose=!0,this._clearTimers(),this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.role==="host"&&s&&!this.isVip?this.ws.send(JSON.stringify({_sys:"LEAVE_KEEP_ROOM"})):this.role==="host"&&t?this.ws.send(JSON.stringify({_sys:"CLOSE_ROOM"})):this.role==="guest"&&this.ws.send(JSON.stringify({_sys:"LEAVE"}))}catch{}if(this.ws){try{this.ws.close(1e3,"CLIENT_LEAVE")}catch{}this.ws=null}this.guests.clear(),this._outbox=[],this._reconnectAttempts=0,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0}async createRoom(t=5){this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!1,this.myPeerId=et("host");for(let s=0;s<=t;s++){const a=Ea();this.roomCode=a,this.roomKey=`pub-${a}`;try{return await this._openSocket(!0),{code:a,peerId:this.myPeerId}}catch(n){if((n==null?void 0:n.code)===4009&&s<t)continue;throw this.destroy(!1),n}}throw this.destroy(!1),new Error("تعذر إنشاء غرفة جديدة — حاول مجدداً")}async joinRoom(t){const a=String(t||"").replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[۰-۹]/g,n=>String(n.charCodeAt(0)-1776)).replace(/\D/g,"").slice(0,4);if(a.length!==4)throw new Error("أدخل كود الغرفة المكون من 4 أرقام");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!1,this.roomCode=a,this.roomKey=`pub-${a}`,this.myPeerId=et("g");try{return await this._openSocket(!1),{code:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async createVipRoomWithKey(t,s=""){const a=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!a)throw new Error("مفتاح غرفة كبار الشخصيات غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!0,this.vipHostToken=String(s||""),this.roomCode="VIP",this.roomKey=`vip-${a}`,this.myPeerId=et("vhost");try{return await this._openSocket(!0),{inviteKey:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async joinVipRoomByInvite(t){const s=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!s)throw new Error("رابط الدعوة غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!0,this.roomCode="VIP",this.roomKey=`vip-${s}`,this.myPeerId=et("vg");try{return await this._openSocket(!1),{inviteKey:s,peerId:this.myPeerId}}catch(a){throw this.destroy(!1),a}}_sendRaw(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(this._stampEnvelope(t)),!0}catch{}return!this._intentionalClose&&this.roomKey&&this._outbox.length<30?(this._outbox.push(t),!0):!1}sendToServer(t,s={}){return this._sendRaw({type:t,data:s})}sendToHost(t,s={}){return this._sendRaw({type:t,data:s})}sendToGuest(t,s,a={}){return this._sendRaw({to:t,type:s,data:a})}broadcast(t,s={},a=null){const n=a?{exclude:a,type:t,data:s}:{type:t,data:s};return this._sendRaw(n)}kickGuest(t,s="الغرفة ممتلئة حالياً"){this.guests.delete(t),this._sendRaw({_sys:"KICK",to:t,reason:s})}}const M=new za,Kt=`${ae}muted`;class La{constructor(){this.ctx=null,this.muted=localStorage.getItem(Kt)==="1"}ensureCtx(){if(this.muted)return null;try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}catch{return null}}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(Kt,this.muted?"1":"0")}catch{}return this.muted||this.tap(),this.muted}tone({freq:t=440,endFreq:s=null,duration:a=.12,type:n="sine",gain:o=.12,delay:i=0}){try{const p=this.ensureCtx();if(!p||p.state==="closed")return;const d=p.currentTime+i,y=p.createOscillator(),m=p.createGain();y.type=n,y.frequency.setValueAtTime(Math.max(20,t),d),s!==null&&y.frequency.exponentialRampToValueAtTime(Math.max(20,s),d+a),m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(o,d+.014),m.gain.exponentialRampToValueAtTime(1e-4,d+a),y.connect(m),m.connect(p.destination),y.start(d),y.stop(d+a+.02)}catch{}}tap(){this.tone({freq:520,endFreq:380,duration:.06,type:"triangle",gain:.08})}lockIn(){this.tone({freq:440,endFreq:587,duration:.09,type:"sine",gain:.1}),this.tone({freq:587,endFreq:660,duration:.11,type:"sine",gain:.09,delay:.06})}tick(t=!1){if(t){this.heartbeat();return}this.tone({freq:620,duration:.045,type:"sine",gain:.045})}heartbeat(){this.tone({freq:115,endFreq:58,duration:.09,type:"sine",gain:.16}),this.tone({freq:145,endFreq:65,duration:.11,type:"sine",gain:.12,delay:.12}),this.tone({freq:920,duration:.035,type:"triangle",gain:.05})}buzzer(){this.tone({freq:640,endFreq:960,duration:.12,type:"sawtooth",gain:.09}),this.tone({freq:960,endFreq:1280,duration:.16,type:"triangle",gain:.11,delay:.07})}lifeline(){[523.25,659.25,880,1174.66].forEach((t,s)=>{this.tone({freq:t,duration:.14,type:"sine",gain:.08,delay:s*.045})})}wheelTick(){this.tone({freq:760,endFreq:320,duration:.032,type:"triangle",gain:.075})}match(){[523.25,659.25,783.99,1046.5].forEach((s,a)=>{this.tone({freq:s,duration:.24,type:"triangle",gain:.11,delay:a*.065})})}mismatch(){this.tone({freq:370,endFreq:280,duration:.16,type:"sawtooth",gain:.07}),this.tone({freq:280,endFreq:210,duration:.22,type:"sine",gain:.09,delay:.11})}fanfare(){[523.25,659.25,783.99,1046.5,1318.5].forEach((s,a)=>{this.tone({freq:s,duration:.32,type:"triangle",gain:.1,delay:a*.08})}),this.tone({freq:1046.5,duration:.5,type:"sine",gain:.09,delay:.36})}pop(){this.tone({freq:480,endFreq:860,duration:.08,type:"sine",gain:.08})}joined(){this.tone({freq:587.33,duration:.12,type:"sine",gain:.1}),this.tone({freq:880,duration:.22,type:"triangle",gain:.11,delay:.09})}}const h=new La;/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aa=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Da=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _a=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oa=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pa=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ra=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Na=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ba=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ha=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ja=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fa=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ka=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wa=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ua=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ya=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xa=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ja=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qa=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const en=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tn=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sn=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const an=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const on=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ln=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cn=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dn=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pn=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=[["polygon",{points:"5 4 15 12 5 20 5 4"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yn=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hn=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=[["path",{d:"M7 10v12"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vn=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $n=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wn=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],En={flame:Xa,sparkles:fn,trophy:vn,users:wn,smartphone:hn,landmark:qa,moon:tn,globe:Ja,award:_a,film:Qa,cpu:Fa,compass:Ga,brain:Pa,zap:Tn,crown:Ka,copy:ja,check:Ba,share:dn,volumeOn:Sn,volumeOff:kn,arrowLeft:Aa,clock:Ha,replay:on,plus:an,send:rn,wifi:Mn,wifiOff:xn,lock:en,eye:Ya,skull:yn,target:bn,smile:mn,close:Cn,refresh:nn,heart:Za,shield:pn,download:Ua,scissors:ln,bell:Oa,palette:sn,chart:Na,calendar:Ra,wheel:Wa,ban:Va,skip:un,thumbsUp:gn,userCheck:$n,swap:Da,settings:cn};function u(e,t=18,s=2.1,a=""){const n=En[e];if(!n)return"";const o=n.map(([i,p])=>{const d=Object.entries(p).map(([y,m])=>`${y}="${m}"`).join(" ");return`<${i} ${d} />`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" class="${a}" aria-hidden="true">${o}</svg>`}const Ye=[{id:"fire",label:"نار",icon:"flame",color:"#F43F5E"},{id:"laugh",label:"هههه",icon:"smile",color:"#38BDF8"},{id:"crown",label:"أسطورة",icon:"crown",color:"#FBBF24"},{id:"target",label:"بالصميم",icon:"target",color:"#10B981"},{id:"skull",label:"قوية",icon:"skull",color:"#A855F7"},{id:"clap",label:"كفو",icon:"thumbsUp",color:"#FB923C"}];let He=[],tt=null;function D(e,t="default"){const s=document.getElementById("toast-root");if(!s)return;const a=document.createElement("div");a.className=`toast ${t==="gold"?"is-gold":""} ${t==="error"?"is-error":""}`,a.innerHTML=`<span>${f(e)}</span>`,s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",a.style.transition="opacity 200ms, transform 200ms",setTimeout(()=>a.remove(),220)},2600)}function nt(e,t=""){const s=document.getElementById("reactions-layer"),a=Ye.find(o=>o.id===e);if(!s||!a)return;const n=document.createElement("div");n.className="floating-reaction",n.style.left=`${16+Math.random()*68}%`,n.style.borderColor=a.color,n.innerHTML=`
    <span style="color:${a.color};display:grid;place-items:center">${u(a.icon,17,2.3)}</span>
    <span>${f(t?`${t}: ${a.label}`:a.label)}</span>
  `,s.appendChild(n),setTimeout(()=>n.remove(),1850)}function J(e=44){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t=document.getElementById("fx-canvas");if(!t)return;const s=t.getContext("2d"),a=Math.min(window.devicePixelRatio||1,2);t.width=window.innerWidth*a,t.height=window.innerHeight*a,s.setTransform(a,0,0,a,0,0);const n=["#F43F5E","#FBBF24","#10B981","#F4F4F7","#A855F7"],o=window.innerWidth/2,i=window.innerHeight*.34;for(let p=0;p<e;p++){const d=Math.PI*2*p/e+(Math.random()-.5)*.45,y=2.8+Math.random()*5.6;He.push({x:o,y:i,vx:Math.cos(d)*y,vy:Math.sin(d)*y-2.6,size:4+Math.random()*5,color:n[p%n.length],life:1,decay:.015+Math.random()*.012,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*.2})}if(!tt){const p=()=>{s.clearRect(0,0,window.innerWidth,window.innerHeight),He=He.filter(d=>d.life>.02);for(const d of He)d.x+=d.vx,d.y+=d.vy,d.vy+=.14,d.rot+=d.vrot,d.life-=d.decay,s.save(),s.globalAlpha=Math.max(0,d.life),s.translate(d.x,d.y),s.rotate(d.rot),s.fillStyle=d.color,s.fillRect(-d.size/2,-d.size/2,d.size,d.size*.6),s.restore();He.length>0?tt=requestAnimationFrame(p):(s.clearRect(0,0,window.innerWidth,window.innerHeight),tt=null)};tt=requestAnimationFrame(p)}}function f(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ce(e,t="#F43F5E"){return/^#[0-9a-fA-F]{6}$/.test(String(e||""))?e:t}const Ge=new Map,In=/^#[0-9a-fA-F]{6}$/,Ss=new Set(["trivia","who","poll","open"]),zn=new Set(["candle","key","rain","silhouettes","flame","mask"]);function T(e,t){return String(e??"").replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,t)}function N(e,t=0,s=0,a=1e6){const n=Number(e);return Number.isFinite(n)?Math.max(s,Math.min(a,Math.round(n))):t}function me(e,t=[]){return Array.isArray(e)?e.slice(0,12).map((s,a)=>{var n,o,i;return{id:T((s==null?void 0:s.id)||`p-${a}`,48),name:T((s==null?void 0:s.name)||`لاعب ${a+1}`,18)||`لاعب ${a+1}`,color:In.test(String((s==null?void 0:s.color)||""))?s.color:"#F43F5E",isHost:!!(s!=null&&s.isHost),team:(s==null?void 0:s.team)==="gold"?"gold":"red",hearts:N(s==null?void 0:s.hearts,3,0,5),eliminated:!!(s!=null&&s.eliminated),lifelines:{fifty:((n=s==null?void 0:s.lifelines)==null?void 0:n.fifty)!==!1,time:((o=s==null?void 0:s.lifelines)==null?void 0:o.time)!==!1,double:((i=s==null?void 0:s.lifelines)==null?void 0:i.double)!==!1},vipSlotId:s!=null&&s.vipSlotId?T(s.vipSlotId,24):null,vipLabel:s!=null&&s.vipLabel?T(s.vipLabel,28):null,score:N(s==null?void 0:s.score,0,0,1e6),streak:N(s==null?void 0:s.streak,0,0,200),bestStreak:N(s==null?void 0:s.bestStreak,0,0,200),correctCount:N(s==null?void 0:s.correctCount,0,0,200),clutchCount:N(s==null?void 0:s.clutchCount,0,0,200),totalSpeedMs:N(s==null?void 0:s.totalSpeedMs,0,0,1e7),speedSamples:N(s==null?void 0:s.speedSamples,0,0,200),spotlightCount:N(s==null?void 0:s.spotlightCount,0,0,200)}}):t}function ks(e,t=0){return{id:T((e==null?void 0:e.id)||`q-${t}`,48),cat:T((e==null?void 0:e.cat)||"general",24),kidsCat:e!=null&&e.kidsCat?T(e.kidsCat,24):void 0,engCat:e!=null&&e.engCat?T(e.engCat,24):void 0,mlCat:e!=null&&e.mlCat?T(e.mlCat,24):void 0,vibe:e!=null&&e.vibe?T(e.vibe,24):void 0,diff:["easy","medium","hard"].includes(e==null?void 0:e.diff)?e.diff:void 0,type:Ss.has(e==null?void 0:e.type)?e.type:"trivia",text:T((e==null?void 0:e.text)||"",260),answer:(e==null?void 0:e.answer)!==void 0?T(e.answer,140):void 0,options:Array.isArray(e==null?void 0:e.options)?e.options.slice(0,8).map(s=>T(s,140)):void 0,placeholder:e!=null&&e.placeholder?T(e.placeholder,80):void 0,author:e!=null&&e.author?T(e.author,24):void 0,art:zn.has(e==null?void 0:e.art)?e.art:void 0,artDesc:e!=null&&e.artDesc?T(e.artDesc,160):void 0,wildcard:(e==null?void 0:e.wildcard)==="double"||(e==null?void 0:e.wildcard)==="lightning"?e.wildcard:null,isTieBreaker:!!(e!=null&&e.isTieBreaker),isCompat:!!(e!=null&&e.isCompat)}}function Wt(e){return Array.isArray(e)?e.slice(0,32).map((t,s)=>ks(t,s)):[]}function Ut(e){if(!e||typeof e!="object")return null;const t={};if(e.perPlayer&&typeof e.perPlayer=="object")for(const[a,n]of Object.entries(e.perPlayer).slice(0,16))t[T(a,48)]={value:T((n==null?void 0:n.value)??"",140),label:T((n==null?void 0:n.label)??"لم يجب",140),won:!!(n!=null&&n.won),earned:N(n==null?void 0:n.earned,0,0,1e4),penalty:N(n==null?void 0:n.penalty,0,0,1e4),doubled:!!(n!=null&&n.doubled),lostHeart:!!(n!=null&&n.lostHeart),eliminated:!!(n!=null&&n.eliminated)};const s={};if(e.tally&&typeof e.tally=="object")for(const[a,n]of Object.entries(e.tally).slice(0,16))s[T(a,140)]=N(n,0,0,50);return{question:T(e.question||"",260),type:Ss.has(e.type)?e.type:"trivia",cat:T(e.cat||"",24),wildcard:e.wildcard==="double"||e.wildcard==="lightning"?e.wildcard:null,tally:s,compatMatched:!!e.compatMatched,headline:T(e.headline||"",180),perPlayer:t}}function j(){const e=r.state;M.broadcast("LOBBY_SYNC",{players:e.players,spectators:e.spectators||[],selectedCats:e.selectedCats,gameMode:e.gameMode,difficulty:e.difficulty,customTimerSec:e.customTimerSec,vipVibe:e.vipVibe,vipMode:e.vipMode,isVip:e.isVip,isKids:e.isKids,kidsCat:e.kidsCat,isEnglish:e.isEnglish,engCat:e.engCat,isMostLikely:e.isMostLikely,mostLikelyCat:e.mostLikelyCat,isTaboo:e.isTaboo,tabooCat:e.tabooCat,tabooDurationSec:e.tabooDurationSec,isSpy:e.isSpy,spyCat:e.spyCat,spyDurationSec:e.spyDurationSec,roundCount:e.roundCount,maxPlayers:e.maxPlayers})}function Ln({startTimer:e,stopTimer:t,triggerHostReveal:s,patchAnswerProgress:a,onHostSpyVote:n,onHostSpyGuess:o,onHostSpyLeave:i,onGuestSpyTimerStart:p,onSpyTimerStop:d,onHostTabooAction:y,onHostTabooSyncGuest:m,onGuestTabooTimerStart:w,onTabooTimerStop:I}){M.setHandlers({onHostGuestJoin(g){h.joined()},onHostGuestLeave(g,c=!0){const S=r.state;if((S.spectators||[]).some(z=>z.id===g)){const z=(S.spectators||[]).filter(b=>b.id!==g);r.setState({spectators:z}),S.screen==="lobby"&&j();return}const E=S.players.find(z=>z.id===g);if(S.screen!=="lobby"&&!c){E&&D(`انقطع اتصال ${E.name} مؤقتاً — بانتظار عودته تلقائياً...`,"gold");return}Ge.delete(g);const A=S.players.filter(z=>z.id!==g);if(r.setState({players:A}),S.screen==="lobby"&&j(),E&&D(`خرج ${E.name} من الغرفة`,"error"),S.isSpy&&S.screen==="play"){typeof i=="function"&&i(g);return}S.screen==="play"&&S.phase==="question"&&A.length>0&&r.allPlayersAnswered()&&s()},onGuestConnected(g){h.joined();const c=r.state;r.setState({role:"guest",myId:g,connected:!0,connecting:!1,errorMsg:""}),M.sendToHost("JOIN_HELLO",{id:g,name:T(c.myName||"ضيف",18),inviteKey:c.isVip?c.vipInviteKey:""}),c.screen==="home"&&D(c.isVip?"تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!":"تم الاتصال بغرفة شلتنا!","gold")},onGuestDisconnected(g){t(),r.state.playMode==="online"&&r.state.screen!=="home"&&(r.setState({connected:!1}),D(g||"انقطع الاتصال بالغرفة","error"))},onReconnecting(){r.state.playMode==="online"&&r.state.screen!=="home"&&(r.setState({connected:!1}),D("انقطع الإنترنت لحظياً — جاري إعادة الاتصال تلقائياً...","gold"))},onReconnected(){const g=r.state;g.playMode==="online"&&g.screen!=="home"&&(r.setState({connected:!0}),g.role==="host"&&g.screen==="lobby"&&j(),D("تمت إعادة الاتصال بالغرفة بنجاح!","gold"))},onMessage({type:g,data:c},S){var E,A,z;if(!c||typeof c!="object")return;const l=r.state;if(l.role==="host"&&S!=="server"){if(g==="JOIN_HELLO"){const $=l.players.some(C=>C.id===S);if(l.screen!=="lobby"){if($){if(l.isSpy&&l.spyState){const H=l.spyState,pe=(H.spyIds||[]).includes(S),Be=H.phase==="discuss"?Math.floor((Date.now()-(H.startedAt||Date.now()))/1e3):0,Xe=Math.max(0,(H.durationSec||180)-Be);M.sendToGuest(S,"SPY_ROLE",{isSpy:pe,word:pe?"":H.secretWord,categoryLabel:H.categoryLabel,starterQuestion:H.starterQuestion,durationSec:Xe,players:l.players}),H.phase!=="discuss"&&M.sendToGuest(S,"SPY_STATE",{phase:H.phase,votes:H.votes||{},spyIds:H.phase==="spy_guess"||H.phase==="result"?H.spyIds:[],guessOptions:H.phase==="spy_guess"?H.guessOptions:[],secretWord:H.phase==="result"?H.secretWord:"",winner:H.winner,resultHeadline:H.resultHeadline});return}if(l.isTaboo&&l.tabooState){typeof m=="function"&&m(S,!1);return}const ne=Math.floor((Date.now()-(l.roundStartedAt||Date.now()))/1e3),de=Math.max(0,(l.roundDurationSec||15)-ne);M.sendToGuest(S,"REJOIN_SYNC",{screen:l.screen,phase:l.phase,gameMode:l.gameMode,isVip:l.isVip,vipMode:l.vipMode,isKids:l.isKids,kidsCat:l.kidsCat,isEnglish:l.isEnglish,engCat:l.engCat,isMostLikely:l.isMostLikely,mostLikelyCat:l.mostLikelyCat,isSpy:l.isSpy,spyCat:l.spyCat,difficulty:l.difficulty,customTimerSec:l.customTimerSec,players:l.players,deck:l.deck,currentIndex:l.currentIndex,answers:l.phase==="reveal"?l.answers:Object.fromEntries(Object.keys(l.answers).map(H=>[H,{value:H===S?l.answers[H].value:"__locked__",timeMs:0}])),openVotes:l.openVotes,buzzerHolder:l.buzzerHolder,buzzerLockedOut:l.buzzerLockedOut,buzzerDeadline:l.buzzerDeadline,buzzerPenalties:l.buzzerPenalties,lastRoundResult:l.lastRoundResult,remainingSec:de,roundDurationSec:l.roundDurationSec});return}if(l.isVip&&!!!(l.vipInviteKey&&c.inviteKey===l.vipInviteKey)){M.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const C=T(c.name||"متفرّج",18)||"متفرّج",R=[...(l.spectators||[]).filter(ne=>ne.id!==S),{id:S,name:C}];if(r.setState({spectators:R}),l.isTaboo&&l.tabooState){typeof m=="function"&&m(S,!0),D(`انضم ${C} كمتفرّج في الجمهور 👁️`,"gold");return}const U=Math.floor((Date.now()-(l.roundStartedAt||Date.now()))/1e3),fe=Math.max(0,(l.roundDurationSec||15)-U);M.sendToGuest(S,"REJOIN_SYNC",{isSpectator:!0,spectators:R,screen:l.screen,phase:l.phase,gameMode:l.gameMode,isVip:l.isVip,vipMode:l.vipMode,isKids:l.isKids,kidsCat:l.kidsCat,isEnglish:l.isEnglish,engCat:l.engCat,isMostLikely:l.isMostLikely,mostLikelyCat:l.mostLikelyCat,isSpy:l.isSpy,spyCat:l.spyCat,difficulty:l.difficulty,customTimerSec:l.customTimerSec,players:l.players,deck:l.deck,currentIndex:l.currentIndex,answers:l.phase==="reveal"?l.answers:{},openVotes:l.openVotes,buzzerHolder:l.buzzerHolder,buzzerLockedOut:l.buzzerLockedOut,buzzerDeadline:l.buzzerDeadline,buzzerPenalties:l.buzzerPenalties,lastRoundResult:l.lastRoundResult,remainingSec:fe,roundDurationSec:l.roundDurationSec}),D(`انضم ${C} كمتفرّج في الجمهور 👁️`,"gold");return}if(l.isVip&&!!!(l.vipInviteKey&&c.inviteKey===l.vipInviteKey)){M.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const x=T(c.name||"ضيف",18)||"ضيف";if(!$&&l.players.length>=l.maxPlayers){const C=[...(l.spectators||[]).filter(R=>R.id!==S),{id:S,name:x}];r.setState({spectators:C}),M.sendToGuest(S,"SPECTATOR_MODE",{isSpectator:!0}),j(),D(`الغرفة ممتلئة — انضم ${x} كمتفرّج 👁️`,"gold");return}const L=l.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null,B=$?l.players.map(C=>C.id===S?{...C,name:x}:C):[...l.players,q(S,x,l.players.length,!1,L)];r.setState({players:B,connected:B.length>1}),j(),$||D(`انضم ${x} (${B.length}/${l.maxPlayers})`,"gold");return}const b=(l.spectators||[]).find($=>$.id===S);if(g==="REACTION"&&b){const $=Date.now();if($-(Ge.get(S)||0)<700)return;Ge.set(S,$);const x=String(c.reactionId||"");h.pop(),nt(x,`${b.name} (جمهور)`),M.broadcast("REACTION",{reactionId:x,senderName:`${b.name} (جمهور)`},S);return}const v=l.players.find($=>$.id===S);if(!v)return;if(g==="TABOO_ACTION"&&l.isTaboo&&l.screen==="play"&&l.tabooState){const $=T(c.kind||"",16),x=l.tabooState,L=S===x.describerId,B=v.team!==x.activeTeam;($==="fault"&&(L||B)||($==="correct"||$==="skip")&&L)&&typeof y=="function"&&y($);return}if(g==="SUBMIT_ANSWER"&&l.screen==="play"&&l.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex||l.answers[S]!==void 0)return;const $=r.currentQuestion;if(!$)return;let x="";if($.type==="open")x=T(c.value,90);else{const B=String(c.value??""),C=new Set(r.getOptionsForQuestion($).map(R=>R.id));x=B===""?"":C.has(B)?B:""}const L=r.recordAnswer(S,x,{silent:!0});h.tap(),M.broadcast("ANSWER_COUNT",{roundIndex:l.currentIndex,answeredIds:Object.keys(L)}),r.allPlayersAnswered(L)?s():typeof a=="function"&&a();return}if(g==="OPEN_VOTE"&&l.screen==="play"&&l.phase==="reveal"){const $=String(c.targetId||"");if(!l.players.some(L=>L.id===$&&L.id!==S))return;r.voteBestOpenAnswer(S,$)&&(h.match(),M.broadcast("OPEN_VOTE_SYNC",{openVotes:r.state.openVotes,players:r.state.players}));return}if(g==="CUSTOM_Q"&&l.screen==="play"){const $=l.customCountByPlayer[S]||0;if($>=3)return;const x=T(c.text,140);if(!x)return;r.setState({customCountByPlayer:{...l.customCountByPlayer,[S]:$+1}}),r.injectCustomQuestion(x,v.name),M.broadcast("CUSTOM_Q",{text:x,author:v.name},S),h.pop(),D(`${v.name} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}if(g==="USE_LIFELINE"&&l.screen==="play"&&l.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex)return;const $=c.kind;if(!["fifty","time","double"].includes($)||v.eliminated||!((E=v.lifelines)!=null&&E[$]))return;const x=l.players.map(L=>L.id===S?{...L,lifelines:{...L.lifelines,[$]:!1}}:L);if($==="double")r.state={...r.state,players:x,personalDoubles:{...l.personalDoubles,[S]:!0}},D(`${v.name} فعّل بطاقة التدبيل ×2!`,"gold");else if($==="time"){const B=(l.roundDurationSec||15)+10,C=(l.timeLeft||0)+10;r.state={...r.state,players:x,roundDurationSec:B,timeLeft:C};const R=document.getElementById("hud-timer-value");R&&(R.textContent=`${C}ث`),M.broadcast("EXTEND_TIME",{roundIndex:l.currentIndex,addedSec:10,byName:v.name},S),D(`${v.name} مدّد وقت الجولة +10ث!`,"gold")}else r.state={...r.state,players:x};return}if(g==="SPY_VOTE"&&l.isSpy&&l.screen==="play"){typeof n=="function"&&n(S,T(c.targetId||"",48));return}if(g==="SPY_GUESS"&&l.isSpy&&l.screen==="play"){typeof o=="function"&&o(S,T(c.word||"",80));return}if(g==="REACTION"){const $=Date.now();if($-(Ge.get(S)||0)<700)return;Ge.set(S,$);const x=String(c.reactionId||"");h.pop(),nt(x,v.name),M.broadcast("REACTION",{reactionId:x,senderName:v.name},S);return}return}if(g==="KICKED"){M.destroy(),r.setState({screen:"home",isVip:!1,vipInviteKey:"",connected:!1,connecting:!1,errorMsg:T(c.reason,120)||"تعذر الدخول للغرفة"});return}if(g==="SPECTATOR_MODE"){r.setState({isSpectator:!!c.isSpectator}),c.isSpectator&&D("انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)","gold");return}if(g==="HOST_MIGRATED"){const b=T(c.newHostId||"",48);if(!b)return;const v=b===l.myId||b===M.myPeerId;v?M.role="host":l.role==="host"&&(M.role="guest");const $=l.players.map(L=>({...L,isHost:L.id===b})),x=((A=$.find(L=>L.id===b))==null?void 0:A.name)||"قائد جديد";r.setState({role:v?"host":"guest",players:$}),h.joined(),D(v?"أصبحت أنت قائد الغرفة الآن! 👑":`انتقلت قيادة الغرفة إلى ${x} 👑`,"gold");return}if(g==="BUZZ_LOCKED"){if(l.screen!=="play"||l.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex)return;const b=T(c.holderId||"",48),v=T(c.holderName||"",18),$=Array.isArray(c.lockedOut)?c.lockedOut.map(x=>T(x,48)):l.buzzerLockedOut;h.buzzer(),r.setState({buzzerHolder:b,buzzerLockedOut:$,buzzerDeadline:Number(c.deadline)||Date.now()+7e3}),D(b===l.myId?"🔔 الجرس لك! أجب خلال 7 ثوانٍ!":`🔔 ${v} ضغط الجرس أولاً!`,"gold");return}if(g==="BUZZ_REOPEN"){if(l.screen!=="play"||l.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex)return;const b=Array.isArray(c.lockedOut)?c.lockedOut.map(v=>T(v,48)):[];h.mismatch(),r.setState({buzzerHolder:null,buzzerDeadline:0,buzzerLockedOut:b,buzzerPenalties:c.penalties&&typeof c.penalties=="object"?c.penalties:l.buzzerPenalties}),D("إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔","error");return}if(g==="TABOO_SYNC"){const b=N(c.turnDurationSec,60,20,180),v=["ready","turn","turn_end","done"].includes(c.phase)?c.phase:"ready";v!=="turn"&&typeof I=="function"&&I(),r.setState({screen:"play",isTaboo:!0,isSpectator:typeof c.isSpectator=="boolean"?c.isSpectator:l.isSpectator,players:me(c.players,l.players),tabooState:{phase:v,roundNum:N(c.roundNum,1,1,20),totalRounds:N(c.totalRounds,4,1,20),activeTeam:c.activeTeam==="gold"?"gold":"red",describerId:T(c.describerId||"",48),describerName:T(c.describerName||"",18),redScore:N(c.redScore,0,0,500),goldScore:N(c.goldScore,0,0,500),turnHits:N(c.turnHits,0,0,100),turnFaults:N(c.turnFaults,0,0,100),turnSkips:N(c.turnSkips,0,0,100),turnDurationSec:b,turnStartedAt:Number(c.turnStartedAt)||Date.now(),timeLeft:N(c.timeLeft,b,0,b),cards:c.card?[c.card]:[],cardIndex:0,canSeeCard:!!c.canSeeCard,isDescriber:!!c.isDescriber}}),v==="turn"&&typeof w=="function"&&w(),v==="done"&&(h.fanfare(),J(55));return}if(g==="VIP_WHEEL_SPIN"){h.wheelTick(),r.setState({showVipWheel:!0,vipWheelState:{...l.vipWheelState,spinning:!!c.spinning,angle:Number(c.angle)||0,targetPlayer:c.targetPlayer?T(c.targetPlayer,18):null,segment:c.segment||null,prompt:T(c.prompt||"",240)}});return}if(g==="LOBBY_SYNC"){typeof d=="function"&&d(),typeof I=="function"&&I(),t();const b=me(c.players,l.players),v=b.some($=>$.id===l.myId);r.setState({screen:l.screen==="summary"||l.screen==="play"?"lobby":l.screen,players:b,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map($=>({id:T(($==null?void 0:$.id)||"",48),name:T(($==null?void 0:$.name)||"متفرّج",18)})):l.spectators,isSpectator:v?!1:l.isSpectator,selectedCats:Array.isArray(c.selectedCats)?c.selectedCats.slice(0,15).map($=>T($,24)):l.selectedCats,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:l.gameMode,difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:l.difficulty,customTimerSec:N(c.customTimerSec,l.customTimerSec,0,60),vipVibe:T(c.vipVibe||l.vipVibe,24),vipMode:c.vipMode==="compat"?"compat":"classic",isVip:typeof c.isVip=="boolean"?c.isVip:l.isVip,isKids:typeof c.isKids=="boolean"?c.isKids:l.isKids,kidsCat:T(c.kidsCat||l.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:l.isEnglish,engCat:T(c.engCat||l.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:l.isMostLikely,mostLikelyCat:T(c.mostLikelyCat||l.mostLikelyCat,24),isTaboo:typeof c.isTaboo=="boolean"?c.isTaboo:l.isTaboo,tabooCat:T(c.tabooCat||l.tabooCat,24),tabooDurationSec:N(c.tabooDurationSec,l.tabooDurationSec,30,120),isSpy:typeof c.isSpy=="boolean"?c.isSpy:l.isSpy,spyCat:T(c.spyCat||l.spyCat,24),spyDurationSec:N(c.spyDurationSec,l.spyDurationSec,60,600),roundCount:N(c.roundCount,l.roundCount,5,25),maxPlayers:N(c.maxPlayers,l.maxPlayers,1,10),connected:!0});return}if(g==="REJOIN_SYNC"){const b=["lobby","play","summary"].includes(c.screen)?c.screen:"play",v=["question","reveal"].includes(c.phase)?c.phase:"question",$=N(c.roundDurationSec,15,5,60),x=N(c.remainingSec,$,0,$);r.setState({isSpectator:!!c.isSpectator,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map(L=>({id:T((L==null?void 0:L.id)||"",48),name:T((L==null?void 0:L.name)||"متفرّج",18)})):l.spectators,screen:b,phase:v,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:l.gameMode,isVip:typeof c.isVip=="boolean"?c.isVip:l.isVip,vipMode:c.vipMode==="compat"?"compat":"classic",isKids:typeof c.isKids=="boolean"?c.isKids:l.isKids,kidsCat:T(c.kidsCat||l.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:l.isEnglish,engCat:T(c.engCat||l.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:l.isMostLikely,mostLikelyCat:T(c.mostLikelyCat||l.mostLikelyCat,24),isSpy:typeof c.isSpy=="boolean"?c.isSpy:l.isSpy,spyCat:T(c.spyCat||l.spyCat,24),difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:l.difficulty,customTimerSec:N(c.customTimerSec,l.customTimerSec,0,60),players:me(c.players,l.players),deck:Array.isArray(c.deck)?Wt(c.deck):l.deck,currentIndex:N(c.currentIndex,l.currentIndex,0,32),answers:c.answers&&typeof c.answers=="object"?c.answers:{},openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:{},buzzerHolder:c.buzzerHolder?T(c.buzzerHolder,48):null,buzzerLockedOut:Array.isArray(c.buzzerLockedOut)?c.buzzerLockedOut.map(L=>T(L,48)):[],buzzerDeadline:Number(c.buzzerDeadline)||0,buzzerPenalties:c.buzzerPenalties&&typeof c.buzzerPenalties=="object"?c.buzzerPenalties:{},lastRoundResult:Ut(c.lastRoundResult),roundStartedAt:Date.now()-($-x)*1e3,roundDurationSec:$,timeLeft:x,connected:!0}),c.isSpectator&&D("انضممت في وضع الجمهور — مشاهدة وتفاعل حي 👁️","gold"),b==="play"&&v==="question"?e():t();return}if(g==="SPY_ROLE"){h.joined();const b=N(c.durationSec,180,5,600);r.setState({screen:"play",isSpy:!0,isSpectator:typeof c.isSpectator=="boolean"?c.isSpectator:l.isSpectator,players:me(c.players,l.players),spyState:{phase:"discuss",categoryLabel:T(c.categoryLabel||"",40),starterQuestion:T(c.starterQuestion||"",160),myIsSpy:!!c.isSpy,myWord:c.isSpy?"":T(c.word||"",60),cardVisible:!1,durationSec:b,startedAt:Date.now(),timeLeft:b,votes:{},spyIds:[],guessOptions:[],secretWord:"",winner:null,resultHeadline:""}}),typeof p=="function"&&p();return}if(g==="SPY_STATE"){const b=l.spyState||{},v=["discuss","vote","spy_guess","result"].includes(c.phase)?c.phase:b.phase;v!=="discuss"&&typeof d=="function"&&d();const $={};if(c.votes&&typeof c.votes=="object")for(const[x,L]of Object.entries(c.votes).slice(0,14))$[T(x,48)]=T(L,48);r.setState({spyState:{...b,phase:v,votes:$,spyIds:Array.isArray(c.spyIds)?c.spyIds.slice(0,4).map(x=>T(x,48)):b.spyIds||[],guessOptions:Array.isArray(c.guessOptions)?c.guessOptions.slice(0,8).map(x=>T(x,60)):b.guessOptions||[],secretWord:v==="result"?T(c.secretWord||"",60):"",winner:["crew","spy"].includes(c.winner)?c.winner:null,resultHeadline:T(c.resultHeadline||"",160)}}),v==="result"?(h.match(),J(50)):(v==="vote"||v==="spy_guess")&&h.pop();return}if(g==="START_MATCH"){h.joined();const b=me(c.players,l.players),v=!b.some($=>$.id===l.myId);r.setState({players:b,isSpectator:v,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:l.gameMode,customTimerSec:N(c.customTimerSec,l.customTimerSec,0,60)}),r.startMatch(Wt(c.deck)),e();return}if(g==="LIFELINE_RESULT"){if(l.screen!=="play"||l.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex)return;const b=String(c.kind||""),v=T(c.playerId||"",48),$=l.players.map(x=>x.id===v?{...x,lifelines:{...x.lifelines,[b]:!1}}:x);if(b==="fifty"&&v===l.myId&&Array.isArray(c.eliminated)){const x=c.eliminated.slice(0,2).map(L=>T(L,140));r.setState({players:$,fiftyEliminated:x}),h.pop(),D("50:50 — تم حذف إجابتين خاطئتين!","gold")}else if(b==="double"){const x={...l.personalDoubles,[v]:!0};if(v===l.myId)r.setState({players:$,personalDoubles:x}),h.pop(),D("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold");else{r.state={...r.state,players:$,personalDoubles:x};const L=T(c.byName||"",18);L&&D(`${L} فعّل بطاقة التدبيل ×2!`,"gold")}}return}if(g==="EXTEND_TIME"){if(l.screen!=="play"||l.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex)return;const b=N(c.addedSec,10,1,15),v=T(c.playerId||"",48),$=v?l.players.map(C=>C.id===v?{...C,lifelines:{...C.lifelines,time:!1}}:C):l.players,x=(l.roundDurationSec||15)+b,L=(l.timeLeft||0)+b;if(v===l.myId)r.setState({players:$,roundDurationSec:x,timeLeft:L});else{r.state={...r.state,players:$,roundDurationSec:x,timeLeft:L};const C=document.getElementById("hud-timer-value");C&&(C.textContent=`${L}ث`)}h.pop();const B=T(c.byName||"",18);D(B?`${B} مدّد وقت الجولة +${b}ث!`:`تم تمديد وقت الجولة +${b}ث!`,"gold");return}if(g==="ANSWER_COUNT"){if(typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex)return;const b={...l.answers};for(const v of Array.isArray(c.answeredIds)?c.answeredIds.slice(0,12):[]){const $=T(v,48);$&&!b[$]&&(b[$]={value:"__locked__",timeMs:0})}r.state={...r.state,answers:b},typeof a=="function"&&a();return}if(g==="REVEAL_SYNC"){if(typeof c.roundIndex=="number"&&c.roundIndex!==l.currentIndex)return;t();const b=Ut(c.result);r.setState({phase:"reveal",players:me(c.players,l.players),answers:c.answers&&typeof c.answers=="object"?c.answers:{},lastRoundResult:b,history:b?[...l.history,b]:l.history});const v=(z=b==null?void 0:b.perPlayer)==null?void 0:z[l.myId];v!=null&&v.won?(h.match(),J(34)):h.mismatch();return}if(g==="OPEN_VOTE_SYNC"){h.pop(),r.setState({openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:l.openVotes,players:me(c.players,l.players)});return}if(g==="NEXT_ROUND"){if(c.finished){t(),c.players&&(r.state={...r.state,players:me(c.players,l.players)}),r.recordMatchCompletion(),r.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),h.fanfare(),J(60);return}const b=c.tieBreakerQuestion?ks(c.tieBreakerQuestion,l.deck.length):null,{continued:v}=r.nextRound(b);v?(h.tap(),b&&D("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),e()):(t(),h.match(),J(60));return}if(g==="CUSTOM_Q"){r.injectCustomQuestion(c.text,c.author),h.pop(),D(`${c.author} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}g==="REACTION"&&(h.pop(),nt(c.reactionId,c.senderName))},onError(g){r.setState({connecting:!1,errorMsg:g.message}),D(g.message,"error")}})}async function Lt(e,t){const s=new AbortController,a=setTimeout(()=>s.abort(),12e3);try{const n=await fetch(`${ls}${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),signal:s.signal}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"تعذر التحقق من الخادم");return o}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"):n}finally{clearTimeout(a)}}async function An(e){return Lt("/api/vip/auth",{passcode:e})}async function Dn(e){return Lt("/api/vip/guest-verify",{inviteKey:e})}async function _n(e){return Lt("/api/vip/rotate",{token:e})}function Mt(e){if(!e)return;const t=JSON.stringify({hostToken:e});fetch(`${ls}/api/vip/revoke`,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0,credentials:"omit"}).catch(()=>{})}const Yt=new Map;function Oe({modeCode:e="MODE // 00",modeLabel:t="غرفة شلتنا",modeIcon:s="sparkles",pillClass:a="is-live",countText:n="",seenCount:o=0,isHost:i=!1,leaveAction:p="leave-room",leaveLabel:d="خروج"}={}){return`
    <div class="bc-lobby-head">
      <div class="bc-lobby-head-meta">
        <span class="bc-tech-label">
          <span class="bc-tech-dot" aria-hidden="true"></span>
          <span>${f(e)}</span>
        </span>
        <span class="pill ${a}">
          ${u(s,13)}
          <span>${f(t)}</span>
        </span>
        ${n?`<span class="pill is-live tabular"><span class="live-dot"></span><span>${f(n)}</span></span>`:""}
      </div>
      <div class="bc-lobby-head-actions">
        ${i&&o>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory" title="تصفير سجل الأسئلة المستخدمة">
            ${u("refresh",13)}
            <span>تصفير السجل</span>
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" style="min-height:32px;padding:4px 10px;font-size:0.76rem" data-action="${f(p)}">
          ${u("arrowLeft",14)}
          <span>${f(d)}</span>
        </button>
      </div>
    </div>
  `}function Pe({code:e="",techLabel:t="LOBBY // ACCESS CODE",caption:s="أرسل الكود أو الرابط للشلة",isVip:a=!1,copyLinkAction:n="copy-link",copyLinkLabel:o="نسخ رابط الدعوة",copyCodeAction:i="copy-code",whatsappAction:p="share-whatsapp",whatsappLabel:d="إرسال واتساب"}={}){const y=String(e||"").slice(0,6).split("");return`
    <div class="bc-boarding-pass">
      <div class="bc-bp-header">
        <span class="bc-tech-label">${f(t)}</span>
        <span class="bc-bp-caption">${f(s)}</span>
      </div>

      ${!a&&y.length?`
        <div class="bc-code-tiles" data-code-tiles="1" aria-label="كود الغرفة ${f(e)}">
          ${y.map((m,w)=>`<span class="bc-code-tile tabular" style="--digit-i:${w}">${f(m)}</span>`).join("")}
        </div>
      `:""}

      <div class="bc-bp-tear" aria-hidden="true"></div>

      <div class="bc-invite-actions ${a?"is-two-col":""}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="${f(n)}">
          ${u("copy",14)}
          <span>${f(o)}</span>
        </button>
        ${a?"":`
          <button type="button" class="btn btn-ghost btn-sm" data-action="${f(i)}">
            ${u("check",14)}
            <span>نسخ الكود</span>
          </button>
        `}
        <button type="button" class="btn bc-btn-whatsapp btn-sm" data-action="${f(p)}">
          ${u("share",14)}
          <span>${f(d)}</span>
        </button>
      </div>
    </div>
  `}function Re({players:e=[],maxPlayers:t=6,myId:s="",isHost:a=!1,showCapacity:n=!0,capacityValues:o=[2,4,6,8,10],gameMode:i="classic",spectators:p=[],title:d="الشلة المتصلة",emptyText:y="بانتظار لاعب...",roleLabelFn:m=null,teamPillFn:w=null,allowTransferHost:I=!0}={}){const g=e.length,c=Math.max(g,Math.min(10,Number(t)||4)),S=Math.max(0,c-g);return`
    <div class="bc-roster-card">
      <div class="bc-roster-head">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="field-label" style="color:var(--text-primary)">${f(d)} (${g}/${t})</span>
          <span class="bc-tech-label" style="font-size:0.6rem">ROSTER</span>
        </div>
        ${a&&n?`
          <div class="bc-capacity-bar">
            <span class="bc-capacity-label">السعة:</span>
            <div class="bc-seg-track is-sand-thumb" data-seg-id="room-capacity" style="min-width:152px">
              <span class="bc-seg-thumb" aria-hidden="true"></span>
              ${o.map(l=>`
                <button
                  type="button"
                  class="bc-seg-opt tabular ${t===l?"is-active":""}"
                  style="min-height:28px;padding:2px 6px;font-size:0.72rem"
                  data-action="select-max-players"
                  data-count="${l}"
                  title="الحد الأقصى للأجهزة"
                >${l}</button>
              `).join("")}
            </div>
          </div>
        `:""}
      </div>

      <div class="roster-grid">
        ${e.map((l,E)=>{const A=typeof m=="function"?m(l):{text:l.isHost?"قائد الغرفة":l.id===s?"أنت — متصل":"متصل",color:l.isHost?"var(--accent-gold-bright)":"var(--status-success)"};return`
            <div class="roster-card ${l.isHost?"is-host":""}">
              <span class="player-dot" style="background:${ce(l.color)}">${E+1}</span>
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${f(l.name)}
                </div>
                <div style="font-size:0.71rem;color:${A.color}">
                  ${f(A.text)}
                </div>
              </div>
              ${typeof w=="function"?w(l):""}
              ${I&&a&&!l.isHost?`
                <button
                  type="button"
                  class="icon-btn"
                  style="width:28px;height:28px;border-radius:8px"
                  data-action="transfer-host"
                  data-player="${f(l.id)}"
                  title="نقل القيادة إلى ${f(l.name)}"
                  aria-label="نقل القيادة"
                >${u("crown",13)}</button>
              `:""}
            </div>
          `}).join("")}

        ${Array.from({length:S},(l,E)=>`
            <div class="roster-slot-empty" aria-hidden="true">
              <span class="roster-slot-idx">${String(g+E+1).padStart(2,"0")}</span>
              <span class="roster-slot-label">${f(y)}</span>
            </div>
          `).join("")}
      </div>

      ${p.length?`
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
          <span class="pill is-violet" style="padding:2px 8px;font-size:0.72rem">${u("eye",12)} <span>الجمهور (${p.length})</span></span>
          <span style="font-size:0.75rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${p.map(l=>f(l.name)).join(" • ")}
          </span>
        </div>
      `:""}
      ${i==="teams"&&a?'<span style="font-size:0.71rem;color:var(--text-muted)">اضغط شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>':""}
    </div>
  `}function W({id:e="seg",label:t="",options:s=[],activeValue:a,action:n="",dataAttr:o="value",editable:i=!0,sandThumb:p=!1}={}){return`
    <div class="bc-seg-block">
      ${t?`<span class="field-label">${f(t)}</span>`:""}
      <div class="bc-seg-track ${p?"is-sand-thumb":""}" data-seg-id="${f(e)}" role="radiogroup" aria-label="${f(t)}">
        <span class="bc-seg-thumb" aria-hidden="true"></span>
        ${s.map(d=>{const y=String(d.value)===String(a);return`
            <button
              type="button"
              role="radio"
              aria-checked="${y}"
              class="bc-seg-opt tabular ${y?"is-active":""}"
              data-action="${f(n)}"
              data-${f(o)}="${f(d.value)}"
              ${i?"":"disabled"}
            >
              ${d.icon?u(d.icon,13):""}
              <span>${f(d.label)}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function K({ctaHtml:e="",helperText:t="",screenLevel:s=!1}={}){return`
    <div class="bc-sticky-footer ${s?"is-screen-level":""}">
      <div class="bc-sticky-cta-row">
        ${e}
      </div>
      ${t?`<p class="bc-sticky-helper">${f(t)}</p>`:""}
    </div>
  `}function xs(e=document){const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;e.querySelectorAll(".bc-seg-track").forEach(a=>{const n=a.querySelector(".bc-seg-thumb"),o=a.querySelector(".bc-seg-opt.is-active");if(!n||!o){n&&(n.style.opacity="0");return}const i=a.dataset.segId||"",p=o.offsetLeft,d=o.offsetWidth;if(!d)return;const y=i?Yt.get(i):null;if(i&&Yt.set(i,{x:p,w:d}),n.style.opacity="1",!y||t||Math.abs(y.x-p)<1&&Math.abs(y.w-d)<1){O.set(n,{x:p,width:d});return}O.killTweensOf(n),O.fromTo(n,{x:y.x,width:y.w},{x:p,width:d,duration:.38,ease:"back.out(1.45)",overwrite:"auto"})})}function Qt(){const e=document.querySelector('[data-code-tiles="1"]');e&&(e.classList.remove("is-copied"),e.offsetWidth,e.classList.add("is-copied"))}if(typeof window<"u"){let e=null;window.addEventListener("resize",()=>{clearTimeout(e),e=setTimeout(()=>xs(document),90)},{passive:!0})}function Vn(e){const t=e.spyGateMode!=="online",s=Math.min(8,Math.max(3,e.spyPlayerCount||4));return`
    <div class="modal-backdrop" data-action="close-spy-gate-bg">
      <div class="modal-card mode-spy" role="dialog" aria-modal="true" aria-labelledby="spy-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="spy-badge-box" style="width:40px;height:40px;border-radius:12px">${u("eye",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 04 • SPY</span>
              <h3 id="spy-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fda4af">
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
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-spy-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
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
            ${rs.map(a=>{const n=e.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#fda4af":"var(--text-muted)"}">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <div class="bc-settings-pair">
            ${W({id:"spy-duration",label:"مدة النقاش",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
            ${W({id:"spy-player-count",label:"اللاعبون (3–8)",activeValue:s,action:"select-spy-count",dataAttr:"count",sandThumb:!0,options:[3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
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
                  value="${f(e.localNames[n]||`لاعب ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-local">
            ${u("eye",18)}
            <span>وزّع البطاقات (${s}) ←</span>
          </button>
        `:`
          ${W({id:"spy-duration",label:"مدة النقاش والأسئلة",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
          <div class="field">
            <label class="field-label" for="spy-host-name">اسمك داخل غرفة الجاسوس</label>
            <input
              id="spy-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اسمك باللعبة"
              value="${f(e.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-spy-room" ${e.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة الجاسوس ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function On(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-spy" aria-label="غرفة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md">
        ${Oe({modeCode:"MODE // 04",modeLabel:"لعبة الجاسوس",modeIcon:"eye",pillClass:"is-crimson",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Pe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"يلزم 3 لاعبين على الأقل للبدء"})}

        ${Re({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[4,6,8,10],title:"المتواجدون الآن",emptyText:"بانتظار محقق...",allowTransferHost:!1})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">مجال الكلمة السرية ${t?"":"— يتحكم به القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">SPY DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${rs.map(a=>{const n=e.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#fda4af":"var(--text-muted)"}">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${K(t?{ctaHtml:`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-online" ${s<3?"disabled":""}>
              ${u("eye",18)}
              <span>${s>=3?`توزيع البطاقات (${s}) ←`:`بانتظار ${3-s} لاعبين إضافيين`}</span>
            </button>
          `,helperText:s<3?"الحد الأدنى لبدء الجاسوس 3 لاعبين":""}:{ctaHtml:`
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u("eye",16)}
              <span>بانتظار قائد الغرفة يوزّع البطاقات السرية...</span>
            </div>
          `})}
      </div>
    </section>
  `}function Pn(e){var o;const t=e.spyState;if(!t)return"";const s=e.playMode==="local"||e.role==="host";if(t.phase==="reveal_roles"){const i=e.players[t.revealIdx],p=t.spyIds.includes(i==null?void 0:i.id);return t.cardVisible?`
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md" style="text-align:center;border-color:${p?"var(--accent-crimson-border)":"var(--status-success-border)"}">
          <span class="pill ${p?"is-crimson":"is-live"}" style="margin:0 auto">
            ${u(p?"skull":"check",15)}
            <span>${p?"أنت الجاسوس الدخيل!":"أنت من الشلة"}</span>
          </span>
          <div class="field-label">التصنيف: ${f(t.categoryLabel)}</div>
          ${p?`
            <h2 class="hero-title" style="font-size:1.85rem"><span>أنت الجاسوس!</span></h2>
            <p class="hero-sub">ما عندك الكلمة السرية! استمع لأسئلة الشلة وحاول تتصرف طبيعي وتخمن الكلمة بدون ما تنكشف.</p>
          `:`
            <div style="font-size:0.86rem;color:var(--text-muted)">الكلمة السرية هي:</div>
            <h2 class="hero-title" style="font-size:2.2rem;color:#6ee7b7">${f(t.secretWord)}</h2>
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
            <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
              ${u("arrowLeft",13)} <span>خروج</span>
            </button>
            <span class="pill is-crimson tabular">${t.revealIdx+1} / ${e.players.length}</span>
          </div>
          <div class="privacy-shield">
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${ce(i==null?void 0:i.color)}">
              ${t.revealIdx+1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((i==null?void 0:i.name)||"")}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold" data-action="spy-show-card">
              ${u("eye",19)}
              <span>اكشف بطاقتي سراً</span>
            </button>
          </div>
        </section>
      `}if(t.phase==="discuss"){const i=Math.floor((t.timeLeft||0)/60),p=String((t.timeLeft||0)%60).padStart(2,"0"),d=e.playMode==="online"?t.myIsSpy:!1;return`
      <section class="screen mode-spy" aria-label="مرحلة النقاش">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${u("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${u("eye",14)} <span>التصنيف: ${f(t.categoryLabel)}</span></span>
            </div>
            <span id="spy-timer-pill" class="pill timer-pill tabular ${t.timeLeft<=20?"is-urgent":""}">
              ${u("clock",14)}
              <span id="spy-timer-val">${i}:${p}</span>
            </span>
          </div>

          ${e.playMode==="online"?`
            <div class="room-code-box" style="border-color:${d?"var(--accent-crimson-border)":"var(--status-success-border)"}">
              <span class="field-label">بطاقتك السرية (تظهر لك وحدك!)</span>
              ${t.cardVisible?`
                ${d?`
                  <strong style="font-size:1.35rem;color:#fda4af">أنت الجاسوس الدخيل!</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">حاول تندمج وتخمن الكلمة من كلام الشلة</span>
                `:`
                  <strong style="font-size:1.55rem;color:#6ee7b7">${f(t.myWord||"")}</strong>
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
          `:""}

          <div class="wildcard-strip" style="text-align:center;flex-direction:column;gap:4px">
            <span style="font-size:0.74rem;opacity:0.85">سؤال مقترح لبداية النقاش:</span>
            <span>«${f(t.starterQuestion)}»</span>
          </div>

          <p class="hero-sub" style="text-align:center">كل لاعب يسأل غيره سؤالاً سريعاً — ولما تشكون بأحد ابدؤوا التصويت!</p>

          ${s?`
            <button type="button" class="btn btn-primary" data-action="spy-start-vote">
              ${u("target",19)}
              <span>ابدأ التصويت لكشف الجاسوس</span>
            </button>
          `:`
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ التصويت...</span>
            </div>
          `}
        </div>
      </section>
    `}if(t.phase==="vote"){const i=(o=t.votes)==null?void 0:o[e.myId],p=Object.keys(t.votes||{}).length,d=e.playMode==="local";return`
      <section class="screen mode-spy" aria-label="التصويت لكشف الجاسوس">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${u("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${u("target",14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${d?"":`<span class="pill tabular">${p}/${e.players.length}</span>`}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${d?"اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:":i?"تم تثبيت صوتك — بانتظار البقية...":"اختر اللاعب اللي تشك إنه الجاسوس:"}
          </p>

          <div class="options-grid">
            ${e.players.map(y=>{const m=!d&&(!!i||y.id===e.myId);return`
                <button
                  type="button"
                  class="option-btn ${i===y.id?"is-picked":""}"
                  data-action="spy-cast-vote"
                  data-target="${f(y.id)}"
                  ${m?"disabled":""}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${ce(y.color)}">?</span>
                  <span>${f(y.name)}</span>
                </button>
              `}).join("")}
          </div>

          ${!d&&e.role==="host"?`
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-finish-vote">
              ${u("eye",15)}
              <span>إعلان نتيجة التصويت الآن</span>
            </button>
          `:""}
        </div>
      </section>
    `}if(t.phase==="spy_guess"){const i=e.players.filter(d=>t.spyIds.includes(d.id)).map(d=>d.name).join(" و "),p=e.playMode==="local"||t.myIsSpy;return`
      <section class="screen mode-spy" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel bc-console-panel stack-md">
          <span class="pill is-gold" style="margin:0 auto">
            ${u("crown",15)}
            <span>تم كشف الجاسوس: ${f(i)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${p?"إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!":`بانتظار ${f(i)} يخمن الكلمة السرية...`}
          </p>
          <div class="options-grid">
            ${(t.guessOptions||[]).map(d=>`
              <button
                type="button"
                class="option-btn"
                data-action="spy-guess-word"
                data-word="${f(d)}"
                ${p?"":"disabled"}
              >
                <span>${f(d)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </section>
    `}const a=e.players.filter(i=>t.spyIds.includes(i.id)).map(i=>i.name).join(" و "),n=t.winner==="crew";return`
    <section class="screen mode-spy" aria-label="نتيجة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md" style="text-align:center">
        <span class="bc-tech-label" style="margin:0 auto">SCOREBOARD // SPY RESULT</span>
        <span class="pill ${n?"is-live":"is-crimson"}" style="margin:0 auto">
          ${u(n?"trophy":"skull",16)}
          <span>${n?"فازت الشلة!":"انتصر الجاسوس!"}</span>
        </span>
        <h2 class="hero-title" style="font-size:1.55rem">${f(t.resultHeadline||"")}</h2>
        <div class="bc-ticket-card stack-xs" style="align-items:center">
          <span class="bc-tech-label">SECRET // REVEAL</span>
          <span class="field-label">الكلمة السرية كانت</span>
          <strong style="font-size:1.7rem;color:#6ee7b7">${f(t.secretWord)}</strong>
          <span style="font-size:0.86rem;color:var(--accent-gold-bright)">الجاسوس: ${f(a)}</span>
        </div>

        ${K({ctaHtml:s?`<button type="button" class="btn btn-primary bc-sticky-cta" data-action="spy-rematch">${u("replay",18)} <span>جولة جديدة ←</span></button>
               <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room"><span>الرئيسية</span></button>`:'<button type="button" class="btn btn-ghost bc-sticky-cta" data-action="leave-room"><span>العودة للرئيسية</span></button>',helperText:s?"":"بانتظار قائد الغرفة يبدأ جولة جديدة..."})}
      </div>
    </section>
  `}function Rn(e){const t=e.tabooGateMode!=="online",s=e.tabooPlayerCount||4,a=[2,4,6,8].includes(s)?s:4;return`
    <div class="modal-backdrop" data-action="close-taboo-gate-bg">
      <div class="modal-card mode-taboo" role="dialog" aria-modal="true" aria-labelledby="taboo-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="taboo-badge-box" style="width:40px;height:40px;border-radius:12px">${u("ban",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 03 • TABOO</span>
              <h3 id="taboo-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fdba74">
                الكلمة الممنوعة (بدون كلام)
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-taboo-gate" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t?"is-active":""}" data-action="set-taboo-gate-mode" data-mode="local">
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${t?"":"is-active"}" data-action="set-taboo-gate-mode" data-mode="online">
            ${u("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر تصنيف البطاقات (100 بطاقة)</span>
          <div class="bc-cat-grid is-compact-3">
            ${Xs.map(n=>{const o=e.tabooCat===n.id;return`
                <button type="button" class="cat-chip ${o?"is-selected":""}" data-action="select-taboo-cat" data-cat="${n.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${o?"#fb923c":"var(--text-muted)"}">${u(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <div class="bc-settings-pair">
            ${W({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
            ${W({id:"taboo-count",label:"اللاعبون (فريقين)",activeValue:a,action:"select-taboo-count",dataAttr:"count",sandThumb:!0,options:[2,4,6,8].map(n=>({value:n,label:`${n}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:a},(n,o)=>`
              <div class="field">
                <label class="field-label" for="tb-p-${o}">${o%2===0?"قرمزي":"ذهبي"} — لاعب ${o+1}</label>
                <input id="tb-p-${o}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${f(e.localNames[o]||`لاعب ${o+1}`)}" data-input="localName" data-index="${o}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-local">
            ${u("ban",18)}
            <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${W({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
          <div class="field">
            <label class="field-label" for="tb-host-name">اسمك داخل الغرفة</label>
            <input id="tb-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: خالد" value="${f(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="create-taboo-online" ${e.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة الكلمة الممنوعة ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Nn(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-taboo" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel bc-console-panel stack-md">
        ${Oe({modeCode:"MODE // 03",modeLabel:"الكلمة الممنوعة",modeIcon:"ban",pillClass:"is-gold",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Pe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"فريقين — يلزم لاعبين على الأقل"})}

        ${Re({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[2,4,6,8],gameMode:"teams",title:"اللاعبون والفرق",emptyText:"بانتظار عضو فريق...",allowTransferHost:!1,teamPillFn:a=>t?`<button type="button" class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}" data-action="toggle-player-team" data-player="${f(a.id)}">${a.team==="gold"?"ذهبي":"قرمزي"}</button>`:`<span class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}">${a.team==="gold"?"ذهبي":"قرمزي"}</span>`})}

        ${K(t?{ctaHtml:`
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-online" ${s<2?"disabled":""}>
              ${u("flame",18)}
              <span>${s>=2?`ابدأ التحدي (${s}) ←`:"بانتظار لاعب آخر للبدء"}</span>
            </button>
          `,helperText:s<2?"الحد الأدنى لبدء الكلمة الممنوعة لاعبان":""}:{ctaHtml:`
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              <span>جاهز! بانتظار قائد الغرفة يضغط ابدأ...</span>
            </div>
          `})}
      </div>
    </section>
  `}function Bn(e){var d,y;const t=e.tabooState;if(!t)return"";const s=e.playMode==="local",a=e.role==="host",n=((d=t.cards)==null?void 0:d[t.cardIndex])||null,o=t.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي",i=s||a||t.isDescriber,p=s||(a?t.describerId===e.myId||((y=e.players.find(m=>m.id===e.myId))==null?void 0:y.team)!==t.activeTeam:t.canSeeCard);if(t.phase==="done"){const m=t.redScore>t.goldScore?"فوز الفريق القرمزي! 🏆":t.goldScore>t.redScore?"فوز الفريق الذهبي! 🏆":"تعادل مثير بين الفريقين!";return`
      <section class="screen mode-taboo" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel bc-console-panel stack-md" style="text-align:center">
          <div class="bc-ticket-card stack-xs" style="align-items:center">
            <span class="bc-tech-label">SCOREBOARD // TABOO FINAL</span>
            <span class="pill is-gold" style="margin:0 auto">${u("crown",15)} <span>نهاية الكلمة الممنوعة</span></span>
            <h1 class="hero-title" style="font-size:1.65rem"><span>${m}</span></h1>
          </div>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${t.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">VS</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${t.goldScore}</strong></div>
          </div>
          ${K({ctaHtml:`
              ${s||a?`<button type="button" class="btn btn-gold bc-sticky-cta" data-action="taboo-replay">${u("replay",18)} <span>جولة جديدة ←</span></button>`:""}
              <button type="button" class="btn ${s||a?"btn-ghost btn-sm":"btn-gold bc-sticky-cta"}" data-action="back-home"><span>الرئيسية</span></button>
            `})}
        </div>
      </section>
    `}return`
    <section class="screen mode-taboo" aria-label="ساحة الكلمة الممنوعة">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من الجولة">
            ${u("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-gold tabular">الدور ${t.roundNum} / ${t.totalRounds}</span>
        </div>
        <span class="pill ${t.activeTeam==="gold"?"is-gold":"is-crimson"}">${o}</span>
        <div id="taboo-timer-pill" class="pill timer-pill tabular ${t.phase==="turn"&&t.timeLeft<=8?"is-urgent":""}">
          ${u("clock",14)}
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
          <span class="pill is-gold">${u("ban",15)} <span>استعد للشرح!</span></span>
          <h2 class="hero-title" style="font-size:1.55rem">دور <span>${f(t.describerName)}</span></h2>
          <p class="hero-sub">اشرح الكلمة لفريقك (${o}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
          ${s||a?`
            <button type="button" class="btn btn-gold" data-action="taboo-begin-turn">
              ${u("flame",19)}
              <span>جاهز — ابدأ العدّ التنازلي (${t.turnDurationSec}ث)</span>
            </button>
          `:'<span class="pill is-violet">بانتظار بدء الدور...</span>'}
        </div>
      `:t.phase==="turn_end"?`
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-crimson" style="margin:0 auto">${u("clock",15)} <span>انتهى الوقت!</span></span>
          <h2 style="margin:0;font-family:var(--font-display)">ملخص دور ${f(t.describerName)}</h2>
          <div class="grid-3">
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">صحيحة</span><strong style="color:var(--status-success);font-size:1.3rem">+${t.turnHits}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">ممنوعة</span><strong style="color:var(--status-error);font-size:1.3rem">-${t.turnFaults}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">تخطي</span><strong style="font-size:1.3rem">${t.turnSkips}</strong></div>
          </div>
          ${s||a?`
            <button type="button" class="btn btn-primary" data-action="taboo-next-turn">
              <span>الدور التالي</span>
              ${u("arrowLeft",18)}
            </button>
          `:'<span class="pill is-gold" style="margin:0 auto">بانتظار الدور التالي...</span>'}
        </div>
      `:`
        <div class="panel stack-md">
          ${p&&n?`
            <div class="taboo-card">
              <span class="field-label" style="color:var(--accent-gold-bright)">الكلمة المطلوب شرحها</span>
              <div class="taboo-target-word">${f(n.word)}</div>
              <div class="taboo-forbidden-box">
                <span class="field-label" style="color:#fda4af;display:flex;align-items:center;justify-content:center;gap:5px">
                  ${u("ban",14)} <span>كلمات ممنوع نطقها!</span>
                </span>
                <div class="taboo-forbidden-list">
                  ${n.forbidden.map(m=>`<span class="taboo-forbidden-chip">${f(m)}</span>`).join("")}
                </div>
              </div>
            </div>
          `:`
            <div class="privacy-shield" style="min-height:220px">
              <span class="pill is-live">${u("users",15)} <span>فريقك يشرح الآن!</span></span>
              <h2 style="margin:0;font-family:var(--font-display)">استمع إلى ${f(t.describerName)} وخمّن الكلمة بسرعة!</h2>
            </div>
          `}

          <div class="taboo-actions-grid">
            ${i?`
              <button type="button" class="btn btn-kids" data-action="taboo-act" data-kind="correct">
                ${u("check",18)} <span>عرفوها! (+1)</span>
              </button>
              <button type="button" class="btn btn-ghost" data-action="taboo-act" data-kind="skip">
                ${u("skip",18)} <span>تخطي</span>
              </button>
            `:""}
            ${p?`
              <button type="button" class="btn btn-primary" style="grid-column:1 / -1" data-action="taboo-act" data-kind="fault">
                ${u("ban",18)} <span>نطق كلمة ممنوعة! (-1)</span>
              </button>
            `:""}
          </div>
        </div>
      `}
    </section>
  `}function Hn(e){const t=Ve(),s=It(),a=ht();return`
    <div class="modal-backdrop" data-action="close-daily-modal-bg">
      <div class="modal-card mode-daily" role="dialog" aria-modal="true" aria-labelledby="daily-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="daily-badge-box" style="width:40px;height:40px;border-radius:12px">${u("calendar",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 01 • ${a}</span>
              <h3 id="daily-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#34d399">
                تحدي اليوم العالمي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-daily-modal" aria-label="إغلاق">${u("close",18)}</button>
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
            <span class="pill is-live" style="margin:0 auto">${u("check",14)} <span>أنهيت تحدي اليوم!</span></span>
            <div style="font-size:1.35rem;letter-spacing:2px">${(s.pattern||[]).map(n=>n?"🟩":"🟥").join("")}</div>
            <strong class="tabular" style="font-size:1.05rem">${s.correctCount} / ${s.total} صح • ${s.score} نقطة</strong>
            <span style="font-size:0.78rem;color:#a7f3d0">أداؤك أعلى من ${s.percentile}% من لاعبي اليوم!</span>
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
  `}function Gn(e){const t=e.mlGateMode!=="online",s=Math.min(8,Math.max(2,e.localPlayerCount||3));return`
    <div class="modal-backdrop" data-action="close-ml-gate-bg">
      <div class="modal-card mode-ml" role="dialog" aria-modal="true" aria-labelledby="ml-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="ml-badge-box" style="width:40px;height:40px;border-radius:12px">${u("users",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 02 • VOTE</span>
              <h3 id="ml-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#d8b4fe">
                مين فينا؟ — التصويت الجماعي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-ml-gate" aria-label="إغلاق">${u("close",18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t?"is-active":""}" data-action="set-ml-gate-mode" data-mode="local">
            ${u("smartphone",15)} <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${t?"":"is-active"}" data-action="set-ml-gate-mode" data-mode="online">
            ${u("wifi",15)} <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر جو الأسئلة</span>
          <div class="bc-cat-grid is-compact-3">
            ${cs.map(a=>{const n=e.mostLikelyCat===a.id;return`
                <button type="button" class="cat-chip ${n?"is-selected":""}" data-action="select-ml-cat" data-cat="${a.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#d8b4fe":"var(--text-muted)"}">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <div class="bc-settings-pair">
            ${W({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
            ${W({id:"ml-local-count",label:"عدد الشلة",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="ml-p-${n}">لاعب ${n+1}</label>
                <input id="ml-p-${n}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${f(e.localNames[n]||`لاعب ${n+1}`)}" data-input="localName" data-index="${n}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-ml-local">
            ${u("users",18)} <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${W({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",sandThumb:!0,options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
          <div class="field">
            <label class="field-label" for="ml-host-name">اسمك داخل الغرفة</label>
            <input id="ml-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: أحمد" value="${f(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-ml-online" ${e.connecting?"disabled":""}>
            ${u("wifi",18)} <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة «مين فينا؟» ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}const Xt=[{id:"daily",indexLabel:"01",statusBadge:"01 // LIVE",metaStrip:"10 أسئلة يومية • 1+ لاعب",title:"تحدي اليوم العالمي",subtitle:"10 أسئلة يومية موحّدة لكل اللاعبين",cta:"ابدأ تحدي اليوم",action:"open-daily-modal",themeClass:"kc-emerald",tag:"يومي",patternSvg:`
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
    `}];let Ct=0,Se=null,Jt=!1;function We(){const e=document.getElementById("app-splash");e&&(e.classList.add("is-hidden"),O.set(e,{clearProps:"all"}))}function jn(){We(),Se&&(Se(),Se=null)}function Fn(){if(We(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelector(".bc-topbar"),t=document.querySelector(".screen > .panel"),s=document.querySelector(".screen > .reaction-bar"),a=O.timeline();e&&a.fromTo(e,{opacity:0,y:-16,scale:.96},{opacity:1,y:0,scale:1,duration:.35,ease:"power3.out",clearProps:"transform,opacity"},0),t&&a.fromTo(t,{opacity:0,y:-32},{opacity:1,y:0,duration:.68,ease:"elastic.out(1, 0.65)",clearProps:"transform,opacity"},.14),s&&a.fromTo(s,{opacity:0,y:24,scale:.94},{opacity:1,y:0,scale:1,duration:.52,ease:"elastic.out(1, 0.62)",clearProps:"transform,opacity"},.28)}function Kn(){const e=Ve(),t=!!It();return`
    <section class="kc-section" aria-label="عجلة التحديات">
      <div class="kc-header">
        <div class="kc-title-group">
          <span class="kc-kicker">BROADCAST DECK // 07 MODES</span>
          <h2 class="kc-heading">عجلة التحديات</h2>
        </div>
        <div class="kc-controls">
          <button type="button" class="kc-arrow-btn" data-kc-dir="prev" aria-label="التحدي السابق">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
          <button type="button" class="kc-arrow-btn" data-kc-dir="next" aria-label="التحدي التالي">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
        </div>
      </div>

      <div class="kc-stage" id="kc-stage" tabindex="0" role="region" aria-roledescription="carousel" aria-label="اختر تحدي اللعب">
        <svg class="kc-arc-track" viewBox="0 0 960 260" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id="kcArrowR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" opacity="0.55" />
            </marker>
            <marker id="kcArrowL" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 10 1 L 1 5 L 10 9 z" fill="currentColor" opacity="0.55" />
            </marker>
          </defs>
          <!-- Outer sweeping orbital guide with directional spin arrows -->
          <path d="M 48 214 Q 480 20 912 214" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="8 8" opacity="0.32" marker-start="url(#kcArrowL)" marker-end="url(#kcArrowR)" />
          <!-- Inner concentric orbital track -->
          <path d="M 110 242 Q 480 64 850 242" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 10" opacity="0.2" />
          <!-- Subtle center calibration tick -->
          <line x1="480" y1="6" x2="480" y2="26" stroke="#f4b942" stroke-width="2" opacity="0.6" />
          <polygon points="480,32 474,23 486,23" fill="#f4b942" opacity="0.65" />
        </svg>

        <!-- Glowing Circular Vortex Ring visible during Stage 3 card spin & ejection -->
        <svg class="kc-vortex-ring" id="kc-vortex-ring" viewBox="0 0 240 170" aria-hidden="true">
          <ellipse cx="120" cy="85" rx="104" ry="66" fill="none" stroke="#f4b942" stroke-width="2.2" stroke-dasharray="18 10" opacity="0.85" />
          <ellipse cx="120" cy="85" rx="86" ry="54" fill="none" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="8 12" opacity="0.7" />
        </svg>

        <div class="kc-track" id="kc-track">
          ${Xt.map((s,a)=>{const n=s.id==="daily"&&t?`مكتمل اليوم — سلسلتك ${e.currentStreak} يوم`:s.subtitle,o=s.id==="daily"||s.id==="spy"||s.id==="vip"?"is-icon-spin":"is-icon-slide";return`
              <article
                class="kc-card ${s.themeClass} ${o}"
                data-kc-index="${a}"
                data-kc-action="${s.action}"
                role="group"
                aria-label="${f(s.title)}"
              >
                <div class="kc-card-scene">
                  <div class="kc-card-inner">
                    <!-- Bottom / Back Plate: Contrasting Rich Colored Mechanical Sliding Drawer -->
                    <div class="kc-mech-drawer">
                      <div class="kc-drawer-rail" aria-hidden="true">
                        <span class="kc-drawer-grip"></span>
                        <span class="kc-drawer-meta">${f(s.metaStrip)}</span>
                      </div>
                      <p class="kc-card-sub">${f(n)}</p>
                      <button
                        type="button"
                        class="kc-card-cta"
                        data-action="${s.action}"
                      >
                        <span>ابدأ التحدي</span>
                        <span aria-hidden="true">←</span>
                      </button>
                    </div>

                    <!-- Top / Front Plate: Clean Matte Dark Architectural Cover (Title + Icon) -->
                    <div class="kc-mech-cover">
                      <div class="kc-layer-back" aria-hidden="true">
                        <div class="kc-back-pattern">${s.patternSvg}</div>
                        <div class="kc-back-vignette"></div>
                      </div>

                      <div class="kc-layer-frame" aria-hidden="true">
                        <span class="kc-border-shimmer"></span>
                        ${s.id==="vip"?'<span class="kc-vip-foil"></span>':""}
                        <span class="kc-frame-corner tl"></span>
                        <span class="kc-frame-corner tr"></span>
                        <span class="kc-frame-corner bl"></span>
                        <span class="kc-frame-corner br"></span>
                        <div class="kc-frame-sheen"></div>
                      </div>

                      <div class="kc-layer-front">
                        <div class="kc-card-top">
                          <span class="kc-status-badge tabular">
                            <span class="kc-status-dot" aria-hidden="true"></span>
                            <span>${f(s.statusBadge)}</span>
                          </span>
                          <span class="kc-accent-rail kc-float-breathe-line" style="--float-delay:${(a*.42).toFixed(2)}s" aria-hidden="true"></span>
                          <span class="kc-card-tag">${f(s.id==="daily"&&t?"مكتمل ✓":s.tag)}</span>
                        </div>

                        <div class="kc-art-frame">
                          <div class="kc-icon-parallax">
                            <div class="kc-icon-mech">
                              <div class="kc-float-breathe" style="--float-delay:${(a*.37).toFixed(2)}s">
                                ${s.svg}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div class="kc-card-body">
                          <h3 class="kc-card-title">${f(s.title)}</h3>
                          <div class="kc-cover-latch" aria-hidden="true">
                            <span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            `}).join("")}
        </div>
      </div>

      <div class="kc-dots" id="kc-dots" role="tablist" aria-label="اختيار سريع للتحدي">
        ${Xt.map((s,a)=>`
          <button
            type="button"
            class="kc-dot ${a===Ct?"is-active":""}"
            data-kc-dot="${a}"
            aria-label="${f(s.title)}"
          ></button>
        `).join("")}
      </div>
    </section>
  `}function Wn({onLaunchAction:e}={}){Se&&(Se(),Se=null);const t=document.getElementById("kc-stage"),s=document.getElementById("kc-track");if(!t||!s){We();return}const a=Array.from(s.querySelectorAll(".kc-card")),n=Array.from(document.querySelectorAll("#kc-dots .kc-dot")),o=document.querySelector('[data-kc-dir="prev"]'),i=document.querySelector('[data-kc-dir="next"]'),p=document.getElementById("kc-vortex-ring"),d=a.length,y=window.matchMedia("(prefers-reduced-motion: reduce)").matches,m={pos:Ct};let w=null,I=!1;function g(k){return(Math.round(k)%d+d)%d}function c(k,V){let _=k-V;for(;_>d/2;)_-=d;for(;_<-d/2;)_+=d;return _}function S(k,V){const _=t.clientWidth||360,P=_<520?Math.min(218,_*.62):Math.min(258,_*.32),G=_<520?28:38,X=c(k,V),Y=Math.abs(X);return{d:X,absD:Y,x:-X*P,y:Y*Y*G,rotation:-X*9.5,rotationY:X*15,scale:Math.max(.74,1.04-Y*.11),opacity:Y>2.35?0:Math.max(.24,1-Math.max(0,Y-.9)*.38),zIndex:30-Math.round(Y*6),isCenter:Y<.36}}function l(){if(I)return;const k=g(m.pos);Ct=k,a.forEach((V,_)=>{const P=S(_,m.pos);O.set(V,{x:P.x,y:P.y,rotation:P.rotation,rotationY:P.rotationY,scale:P.scale,opacity:P.opacity,zIndex:P.zIndex,force3D:!0}),V.classList.toggle("is-centered",P.isCenter),V.style.pointerEvents=P.absD>2.1?"none":"auto"}),n.forEach((V,_)=>{V.classList.toggle("is-active",_===k)})}function E(k){w&&w.kill();const V=Math.round(k);if(y){m.pos=V,l();return}w=O.to(m,{pos:V,duration:.62,ease:"back.out(1.25)",onUpdate:l,onComplete:()=>{m.pos=g(m.pos),l()}})}function A(k){E(Math.round(m.pos)+k)}let z=!1,b=0,v=0,$=0,x=0,L=0,B=0;const C=k=>{if(!I&&!k.target.closest("button.kc-card-cta")){w&&w.kill(),Ps(),z=!0,b=0,v=k.clientX,x=k.clientX,L=performance.now(),$=m.pos,B=0,t.classList.add("is-dragging");try{t.setPointerCapture(k.pointerId)}catch{}}},R=k=>{if(!z)return;const V=k.clientX-v;b=Math.max(b,Math.abs(V));const _=t.clientWidth||360,P=_<520?Math.min(224,_*.64):Math.min(266,_*.34),G=performance.now(),X=Math.max(8,G-L);B=(k.clientX-x)/X,x=k.clientX,L=G,m.pos=$+V/P,l()},U=k=>{if(!z)return;z=!1,t.classList.remove("is-dragging");try{t.releasePointerCapture(k.pointerId)}catch{}if(b<8){const _=k.target.closest(".kc-card");if(_){const P=Number(_.dataset.kcIndex),G=c(P,m.pos);Math.abs(G)>.35?E(m.pos+G):typeof e=="function"&&e(_.dataset.kcAction)}return}const V=Math.max(-2,Math.min(2,B*1.45));E(m.pos+V)};let fe=null;const ne=k=>{if(I)return;const V=Math.abs(k.deltaX),_=Math.abs(k.deltaY);if(V<4&&!k.shiftKey)return;k.preventDefault(),w&&w.kill();const P=V>=_?k.deltaX:k.deltaY;m.pos-=P/260,l(),clearTimeout(fe),fe=setTimeout(()=>E(m.pos),120)},de=k=>{if(k.key==="ArrowLeft")k.preventDefault(),A(1);else if(k.key==="ArrowRight")k.preventDefault(),A(-1);else if(k.key==="Enter"||k.key===" "){const V=a[g(m.pos)];V&&typeof e=="function"&&(k.preventDefault(),e(V.dataset.kcAction))}},H=()=>A(-1),pe=()=>A(1),Be=n.map((k,V)=>{const _=()=>{const P=c(V,m.pos);E(m.pos+P)};return k.addEventListener("click",_),{dot:k,fn:_}}),Xe=()=>l(),vt=[],Ps=()=>{vt.forEach(({reset:k})=>k())};y||a.forEach(k=>{const V=k.querySelector(".kc-card-inner"),_=k.querySelector(".kc-back-pattern"),P=k.querySelector(".kc-icon-parallax"),G=k.querySelector(".kc-et-back");if(!V)return;const X=O.quickTo(V,"rotationX",{duration:.42,ease:"power3.out"}),Y=O.quickTo(V,"rotationY",{duration:.42,ease:"power3.out"}),be=_?O.quickTo(_,"x",{duration:.46,ease:"power3.out"}):null,ge=_?O.quickTo(_,"y",{duration:.46,ease:"power3.out"}):null,ve=P?O.quickTo(P,"x",{duration:.36,ease:"power3.out"}):null,$e=P?O.quickTo(P,"y",{duration:.36,ease:"power3.out"}):null,Ee=G?O.quickTo(G,"x",{duration:.42,ease:"power3.out"}):null,Je=G?O.quickTo(G,"y",{duration:.42,ease:"power3.out"}):null;let Ie=!1;const Ze=(ye=!1)=>{if(!(!Ie&&!ye)){if(Ie=!1,k.classList.remove("is-tilting"),O.killTweensOf([V,_,P,G].filter(Boolean)),ye){O.set(V,{rotationX:0,rotationY:0}),_&&O.set(_,{x:0,y:0}),P&&O.set(P,{x:0,y:0}),G&&O.set(G,{x:0,y:0});return}O.to(V,{rotationX:0,rotationY:0,duration:.72,ease:"elastic.out(1, 0.58)"}),_&&O.to(_,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),P&&O.to(P,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),G&&O.to(G,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"})}},ue=ye=>{if(ye.pointerType==="touch"||z||I)return;const oe=k.getBoundingClientRect();if(!oe.width||!oe.height)return;const ee=Math.max(0,Math.min(1,(ye.clientX-oe.left)/oe.width)),Z=Math.max(0,Math.min(1,(ye.clientY-oe.top)/oe.height)),te=ee*2-1,he=Z*2-1;Ie||(Ie=!0,k.classList.add("is-tilting")),X(-he*7.5),Y(te*7.5),V.style.setProperty("--mx",`${(ee*100).toFixed(1)}%`),V.style.setProperty("--my",`${(Z*100).toFixed(1)}%`),be&&ge&&(be(-te*13),ge(-he*11)),ve&&$e&&(ve(te*10),$e(he*8)),Ee&&Je&&(Ee(-te*9),Je(-he*7))},we=()=>Ze(!1);k.addEventListener("pointermove",ue),k.addEventListener("pointerleave",we),k.addEventListener("pointercancel",we),vt.push({reset:Ze,destroy:()=>{k.removeEventListener("pointermove",ue),k.removeEventListener("pointerleave",we),k.removeEventListener("pointercancel",we),O.killTweensOf([V,_,P,G].filter(Boolean))}})}),t.addEventListener("pointerdown",C),t.addEventListener("pointermove",R),t.addEventListener("pointerup",U),t.addEventListener("pointercancel",U),t.addEventListener("wheel",ne,{passive:!1}),t.addEventListener("keydown",de),o==null||o.addEventListener("click",H),i==null||i.addEventListener("click",pe),window.addEventListener("resize",Xe);let F=null,$t=null;const Pt=[];if(!Jt&&!y){Jt=!0,I=!0;const k=document.getElementById("app-splash"),V=k==null?void 0:k.querySelector(".sh-splash-crest"),_=k==null?void 0:k.querySelector(".sh-splash-word"),P=k==null?void 0:k.querySelector(".sh-splash-sub"),G=k==null?void 0:k.querySelector(".sh-splash-bar span"),X=document.querySelector(".bc-topbar"),Y=document.querySelector(".bc-hero"),be=document.querySelector(".bc-console-wrap"),ge=document.querySelector(".kc-header"),ve=document.querySelector(".kc-dots"),$e=t.querySelector(".kc-arc-track"),Ee=t.clientWidth||360,Je=Ee<520?84:118,Ie=Ee<520?52:70,Ze=Ee<520?58:66,ue={angle:0,alpha:0,scale:.25},we=new Set,ye=a.map((ee,Z)=>({card:ee,idx:Z,d:c(Z,m.pos)})).sort((ee,Z)=>Math.abs(ee.d)-Math.abs(Z.d)),oe=()=>{a.forEach((ee,Z)=>{if(we.has(Z))return;const te=ue.angle+Z/d*Math.PI*2,he=Math.cos(te)*Je,se=Ze+Math.sin(te)*Ie,wt=te*180/Math.PI+90;O.set(ee,{x:he,y:se,rotation:wt,rotationY:0,scale:ue.scale,opacity:ue.alpha,zIndex:25+Math.round(Math.sin(te)*6),force3D:!0})})};X&&O.set(X,{opacity:0,y:-16}),Y&&O.set(Y,{opacity:0,y:-18,scale:.94}),be&&O.set(be,{opacity:0,scale:.18,rotation:-720,y:-24,transformOrigin:"center center"}),ge&&O.set(ge,{opacity:0,y:14}),ve&&O.set(ve,{opacity:0,y:10}),$e&&O.set($e,{opacity:0}),p&&O.set(p,{opacity:0,scale:.4,rotation:0}),oe(),k&&(k.classList.remove("is-hidden"),V&&O.set(V,{opacity:0,scale:.4,rotation:-45}),_&&O.set(_,{opacity:0,scale:.68,y:20}),P&&O.set(P,{opacity:0,y:14}),G&&O.set(G,{scaleX:0})),$t=requestAnimationFrame(()=>{F=O.timeline(),k&&(V&&F.to(V,{opacity:1,scale:1,rotation:0,duration:.45,ease:"back.out(1.8)"},.04),_&&F.to(_,{opacity:1,scale:1,y:0,duration:.52,ease:"back.out(1.45)"},.1),P&&F.to(P,{opacity:1,y:0,duration:.36,ease:"power2.out"},.28),G&&F.to(G,{scaleX:1,duration:.78,ease:"power2.inOut"},.18),F.to(k,{opacity:0,scale:1.14,duration:.34,ease:"power3.in",onComplete:()=>We()},1)),X&&F.to(X,{opacity:1,y:0,duration:.34,ease:"power3.out",clearProps:"transform,opacity"},1.16),Y&&F.to(Y,{opacity:1,y:0,scale:1,duration:.42,ease:"power3.out",clearProps:"transform,opacity"},1.2),be&&F.to(be,{opacity:1,scale:1,rotation:0,y:0,duration:.94,ease:"power3.out",clearProps:"transform,opacity"},1.32),ge&&F.to(ge,{opacity:1,y:0,duration:.32,ease:"power2.out",clearProps:"transform,opacity"},2.04),p&&(F.to(p,{opacity:.85,scale:1,duration:.35,ease:"power2.out"},2.08),F.to(p,{rotation:540,duration:1.65,ease:"none"},2.08)),F.to(ue,{alpha:1,scale:.48,duration:.32,ease:"back.out(1.6)",onUpdate:oe},2.08),F.to(ue,{angle:Math.PI*6.4,duration:1.68,ease:"power1.inOut",onUpdate:oe},2.1),$e&&F.to($e,{opacity:1,duration:.45,ease:"power2.out",clearProps:"opacity"},2.78),ye.forEach(({card:ee,idx:Z},te)=>{const he=2.8+te*.105;F.call(()=>{we.add(Z);const se=S(Z,m.pos);ee.classList.toggle("is-centered",se.isCenter),ee.style.pointerEvents=se.absD>2.1?"none":"auto";const wt=O.to(ee,{x:se.x,y:se.y,rotation:se.rotation,rotationY:se.rotationY,scale:se.scale,opacity:se.opacity,zIndex:se.zIndex,duration:.64,ease:"back.out(1.38)",force3D:!0});Pt.push(wt)},null,he)}),p&&F.to(p,{opacity:0,scale:1.35,duration:.35,ease:"power2.in"},3.5),ve&&F.to(ve,{opacity:1,y:0,duration:.32,ease:"power2.out",clearProps:"transform,opacity"},3.58),F.call(()=>{I=!1,l()},null,4.12)})}else We(),l();Se=()=>{I=!1,$t&&cancelAnimationFrame($t),F&&F.kill(),Pt.forEach(k=>k.kill()),w&&w.kill(),clearTimeout(fe),t.removeEventListener("pointerdown",C),t.removeEventListener("pointermove",R),t.removeEventListener("pointerup",U),t.removeEventListener("pointercancel",U),t.removeEventListener("wheel",ne),t.removeEventListener("keydown",de),o==null||o.removeEventListener("click",H),i==null||i.removeEventListener("click",pe),window.removeEventListener("resize",Xe),Be.forEach(({dot:k,fn:V})=>k.removeEventListener("click",V)),vt.forEach(({destroy:k})=>k())}}function mt(e="classic",t=!0){return W({id:"game-mode",label:"نظام اللعب",activeValue:e,action:"select-game-mode",dataAttr:"mode",editable:t,options:[{value:"classic",label:"فردي",icon:"trophy"},{value:"teams",label:"فرق",icon:"shield"},{value:"survival",label:"البقاء",icon:"heart"},{value:"buzzer",label:"الجرس",icon:"bell"}]})}function Ne(e="all",t=!0){return W({id:"difficulty",label:"مستوى الأسئلة",activeValue:e,action:"select-difficulty",dataAttr:"difficulty",editable:t,options:Zs.map(s=>({value:s.id,label:s.title}))})}function Ce(e=0,t=!0){return W({id:"timer",label:"وقت السؤال",activeValue:e,action:"select-timer",dataAttr:"seconds",editable:t,options:[{value:0,label:"تلقائي"},...qs.map(s=>({value:s,label:`${s}ث`}))]})}function Te(e=10,t=!0,s=[8,10,15,20]){return W({id:"rounds",label:"عدد الأسئلة",activeValue:e,action:"select-rounds",dataAttr:"rounds",editable:t,sandThumb:!0,options:s.map(a=>({value:a,label:`${a}`}))})}function Un(e,t=""){const s=e.playMode==="online",a=Me.getSeenCount();return`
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
                <span>${f(e.errorMsg)}</span>
              </div>
            </div>
          `:""}

          ${s?Zn(e,t):`<div style="padding:18px 20px">${qn(e,a)}</div>`}
        </div>
      </div>

      <div class="bc-stagger">
        ${Kn()}
      </div>

      ${e.showDailyModal?Hn():""}
      ${e.showMostLikelyGate?Gn(e):""}
      ${e.showTabooGate?Rn(e):""}
      ${e.showSpyGate?Vn(e):""}
      ${e.showKidsGate?Qn(e):""}
      ${e.showEnglishGate?Yn(e):""}
      ${e.pendingVipInvite?Xn(e):""}
      ${e.showVipGate?Jn(e):""}
    </section>
  `}function Yn(e){const t=e.engGateMode!=="online",s=Math.min(6,Math.max(1,e.localPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-eng-gate-bg">
      <div class="modal-card mode-eng" role="dialog" aria-modal="true" aria-labelledby="eng-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="eng-badge-box" style="width:40px;height:40px;border-radius:12px">${u("globe",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 06 • GLOBAL</span>
              <h3 id="eng-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#93c5fd">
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
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-eng-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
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
            <span class="bc-tech-label" style="font-size:0.6rem">10 DECKS</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${ps.map(a=>{const n=e.engCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#93c5fd":"var(--text-muted)"};flex-shrink:0">${u(a.icon,14)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${Ne(e.difficulty,!0)}

        <div class="bc-settings-pair">
          ${Ce(e.customTimerSec,!0)}
          ${Te(e.roundCount,!0,[8,10,15,20])}
        </div>

        ${t?`
          ${W({id:"eng-local-count",label:"عدد اللاعبين",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"Solo":`${a}`}))})}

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
                  value="${f(e.localNames[n]||`لاعب ${n+1}`)}"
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
              value="${f(e.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-eng bc-sticky-cta" data-action="create-eng-room" ${e.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة الإنجليزي ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Qn(e){const t=e.kidsGateMode!=="online",s=Math.min(4,Math.max(1,e.kidsPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-kids-gate-bg">
      <div class="modal-card mode-kids" role="dialog" aria-modal="true" aria-labelledby="kids-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="kids-badge-box" style="width:40px;height:40px;border-radius:12px">${u("smile",20,2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 05 • KIDS</span>
              <h3 id="kids-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fde047">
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
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-kids-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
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
            ${ds.map(a=>{const n=e.kidsCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${a.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${n?"#facc15":"var(--text-muted)"};flex-shrink:0">${u(a.icon,15)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${Ne(e.difficulty,!0)}

        <div class="bc-settings-pair">
          ${Ce(e.customTimerSec,!0)}
          ${Te(e.roundCount,!0,[8,10,15])}
        </div>

        ${t?`
          ${W({id:"kids-local-count",label:"عدد الأطفال اللاعبين",activeValue:s,action:"select-kids-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"لاعب 1":`${a}`}))})}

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
                  value="${f(e.localNames[n]||`بطل ${n+1}`)}"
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
              value="${f(e.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="create-kids-room" ${e.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${e.connecting?"جاري فتح غرفة الأطفال...":"افتح غرفة الأطفال ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Xn(e){return`
    <div class="modal-backdrop" data-action="close-vip-invite-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-invite-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${u("crown",19)}</span>
            <div>
              <h3 id="vip-invite-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                دعوة خاصة إلى غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--status-success)">تمت دعوتك — لا تحتاج كلمة مرور</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-invite" aria-label="إغلاق">
            ${u("close",18)}
          </button>
        </div>

        ${e.vipGateError?`
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${f(e.vipGateError)}</span>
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
              value="${f(e.myName)}"
              required
            />
          </div>

          <button type="submit" class="btn btn-gold" ${e.connecting?"disabled":""}>
            ${u("wifi",18)}
            <span>${e.connecting?"جاري الدخول لغرفة VIP...":"دخول غرفة VIP بالدعوة الآن"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Jn(e){const t=e.vipGateMode==="online";return`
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
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-vip-gate-mode"
            data-mode="online"
          >
            ${u("wifi",15)}
            <span>افتح غرفتك أونلاين</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-vip-gate-mode"
            data-mode="local"
          >
            ${u("smartphone",15)}
            <span>VIP على نفس الجهاز</span>
          </button>
        </div>

        ${t?"":`
          <div class="segmented" role="tablist">
            <button type="button" class="segmented-btn ${e.vipMode!=="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="classic">
              ${u("flame",15)} <span>أسئلة VIP</span>
            </button>
            <button type="button" class="segmented-btn ${e.vipMode==="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="compat">
              ${u("heart",15)} <span>مقياس التوافق %</span>
            </button>
          </div>
        `}

        ${e.vipGateError?`
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${f(e.vipGateError)}</span>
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
              value="${f(e.myName)}"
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
            ${u("lock",17)}
            <span>${e.connecting?"جاري التحقق وفتح غرفتك...":t?"افتح غرفة VIP الخاصة بك":"فتح جلسة VIP على الجهاز"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Zn(e,t){const s=String(e.roomCode||t||"").replace(/\D/g,"").slice(0,4),a=[0,1,2,3].map(i=>s[i]||""),n=[{val:1,label:"1"},{val:2,label:"2"},{val:3,label:"3"},{val:4,label:"4"},{val:8,label:"5+"}],o=e.maxPlayers>=5?8:e.maxPlayers||4;return`
    <div class="bc-console-grid">
      <div class="bc-pane bc-pane-create">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">إنشاء غرفة</h2>
          <span class="bc-pane-code">HOST // 01</span>
        </div>

        <div class="field">
          <label class="field-label" for="my-name-input">اسمك في اللعبة (مثلاً: أبو فهد أو سارة)</label>
          <input
            id="my-name-input"
            class="bc-input"
            type="text"
            maxlength="18"
            placeholder="مثلاً: أبو فهد أو سارة"
            value="${f(e.myName)}"
            data-input="myName"
          />
        </div>

        <div class="bc-pills-row">
          <span class="field-label">عدد اللاعبين</span>
          <div class="bc-count-group" role="group" aria-label="عدد اللاعبين">
            ${n.map(i=>`
              <button
                type="button"
                class="bc-count-pill tabular ${o===i.val?"is-active":""}"
                data-action="select-max-players"
                data-count="${i.val}"
              >${i.label}</button>
            `).join("")}
          </div>
        </div>

        <button
          type="button"
          class="bc-cta-primary"
          data-action="create-room"
          ${e.connecting?"disabled":""}
        >
          <span>${e.connecting?"جاري فتح الغرفة...":"أنشئ غرفة شلتنا والعبوا! ←"}</span>
        </button>
      </div>

      <div class="bc-pane bc-pane-join">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">انضم بكود</h2>
          <span class="bc-pane-code">JOIN // 02</span>
        </div>

        <div class="field">
          <span class="field-label" id="otp-label">أدخل كود الغرفة المكون من 4 أرقام</span>
          <div class="bc-otp-row" role="group" aria-labelledby="otp-label">
            ${a.map((i,p)=>`
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${i?"is-filled":""}"
                placeholder="0"
                value="${f(i)}"
                data-otp-idx="${p}"
                aria-label="الرقم ${p+1} من كود الغرفة"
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
          <span>${e.connecting?"جاري الاتصال...":"انضم للغرفة الآن ↳"}</span>
        </button>
      </div>
    </div>
  `}function qn(e,t){const s=Math.max(2,e.localPlayerCount||2);return`
    <div class="stack-md mode-main">
      <div class="row-between">
        <span class="field-label">عدد الأشخاص على الجهاز</span>
        ${t>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory">
            ${u("refresh",12)}
            <span>تصفير السجل</span>
          </button>
        `:""}
      </div>
      ${W({id:"local-player-count",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}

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
              value="${f(e.localNames[n]||`لاعب ${n+1}`)}"
              data-input="localName"
              data-index="${n}"
            />
          </div>
        `).join("")}
      </div>

      ${Ms(e.selectedCats,!0)}
      ${mt(e.gameMode,!0)}
      ${Ne(e.difficulty,!0)}

      <div class="bc-settings-pair">
        ${Ce(e.customTimerSec,!0)}
        ${Te(e.roundCount,!0,[8,10,15,20])}
      </div>

      ${K({screenLevel:!0,ctaHtml:`
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-local">
            ${u("zap",18)}
            <span>ابدأ التحدي (${s} لاعبين) ←</span>
          </button>
        `})}
    </div>
  `}function Ms(e,t=!0){const s=e.includes("all");return`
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
              data-cat="${s?"general":"all"}"
            >${s?"تخصيص":"الكل"}</button>
          `:""}
        </div>
      </div>
      <div class="bc-cat-grid">
        ${Js.map(a=>{const n=e.includes(a.id);return`
            <button
              type="button"
              class="cat-chip ${n?"is-selected":""}"
              data-action="toggle-cat"
              data-cat="${a.id}"
              ${t?"":"disabled"}
            >
              <span class="bc-cat-check" aria-hidden="true"></span>
              <span style="color:${n?"var(--mode-accent-hi, var(--accent-crimson-hover))":"var(--text-muted)"};flex-shrink:0">
                ${u(a.icon,15)}
              </span>
              <span class="cat-title">${a.title}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function eo(e=0){const t=at,s=360/t.length,a=120,n=120,o=112,i=t.map((p,d)=>{const y=d*s-90,m=y+s,w=y+s/2,I=b=>b*Math.PI/180,g=a+o*Math.cos(I(y)),c=n+o*Math.sin(I(y)),S=a+o*Math.cos(I(m)),l=n+o*Math.sin(I(m)),E=a+o*.61*Math.cos(I(w)),A=n+o*.61*Math.sin(I(w)),z=w>0&&w<180?w-90:w+90;return`
      <path d="M ${a} ${n} L ${g.toFixed(1)} ${c.toFixed(1)} A ${o} ${o} 0 0 1 ${S.toFixed(1)} ${l.toFixed(1)} Z"
        fill="${p.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${E.toFixed(1)}" y="${A.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${z.toFixed(1)} ${E.toFixed(1)} ${A.toFixed(1)})">
        ${f(p.short)}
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
  `}function At(e){const t=e.vipWheelState||{},s=e.playMode==="local"||e.role==="host";return`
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

        ${eo(t.angle||0)}

        ${t.prompt&&!t.spinning?`
          <div class="wheel-result-card">
            <div class="row-between">
              <span class="pill is-gold">${u("crown",13)} <span>الدور على: ${f(t.targetPlayer||"اللاعب")}</span></span>
              ${t.segment?`<span class="pill is-crimson">${f(t.segment.label)}</span>`:""}
            </div>
            <p style="margin:8px 0 0;font-weight:700;font-size:1rem;line-height:1.55">${f(t.prompt)}</p>
          </div>
        `:`
          <p class="hero-sub" style="text-align:center;margin:0">
            ${t.spinning?"جاري تدوير العجلة...":"اضغط تدوير العجلة لبدء المفاجأة!"}
          </p>
        `}

        ${s?`
          <button type="button" class="btn btn-gold" data-action="spin-vip-wheel" ${t.spinning?"disabled":""}>
            ${u("wheel",18)}
            <span>${t.spinning?"تدور الآن...":"دوّر عجلة الأحكام!"}</span>
          </button>
        `:`
          <span class="pill is-gold" style="justify-content:center;padding:10px">قائد الغرفة يدير عجلة الأحكام مباشرة...</span>
        `}
      </div>
    </div>
  `}function to(e){const t=e.vipCustomQuestions||[];return`
    <div class="panel stack-sm" style="padding:14px;border-color:rgba(251,191,36,0.28);background:rgba(245,158,11,0.04)">
      <div class="row-between">
        <span class="field-label" style="color:var(--accent-gold-bright)">أسئلة خاصة بجلستك (${t.length}/10)</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">تختلط سراً داخل الجلسة</span>
      </div>
      <form style="display:flex;gap:8px" data-form="vip-custom-q">
        <input id="vip-custom-q-input" class="input" style="flex:1;min-height:42px;padding:8px 12px" type="text" maxlength="140" placeholder="أضف سؤالاً خاصاً للشريك أو الجلسة..." ${t.length>=10?"disabled":""} />
        <button type="submit" class="btn btn-gold btn-sm" style="min-height:42px" ${t.length>=10?"disabled":""}>
          ${u("plus",16)}
          <span>إضافة</span>
        </button>
      </form>
      ${t.length>0?`
        <div class="stack-xs" style="max-height:140px;overflow-y:auto">
          ${t.map((s,a)=>`
            <div class="row-between" style="padding:6px 10px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
              <span style="font-size:0.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${f(s.text)}</span>
              <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="remove-vip-custom-q" data-index="${a}" aria-label="حذف">
                ${u("close",14)}
              </button>
            </div>
          `).join("")}
        </div>
      `:""}
    </div>
  `}function Dt(e,t){const s=e.team==="gold",a=s?"ذهبي":"قرمزي";return t?`
      <button
        type="button"
        class="team-badge ${s?"is-gold-team":"is-red-team"}"
        data-action="toggle-player-team"
        data-player="${f(e.id)}"
        title="اضغط لتبديل الفريق"
      >${a}</button>
    `:`<span class="team-badge ${s?"is-gold-team":"is-red-team"}">${a}</span>`}function Cs(e,t="إرسال تفاعل للشلة"){return e<2?"":`
    <div class="reaction-bar" aria-label="${f(t)}">
      ${Ye.map(s=>`
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${s.id}"
          aria-label="${s.label}"
          title="${s.label}"
          style="color:${s.color}"
        >${u(s.icon,19,2.2)}</button>
      `).join("")}
    </div>
  `}function so(e){if(e.isSpy)return On(e);if(e.isTaboo)return Nn(e);if(e.isVip)return oo(e);if(e.isKids)return no(e);if(e.isEnglish)return ao(e);const t=e.role==="host",s=e.players.length,a=Me.getSeenCount(),n=!!e.isMostLikely;return`
    <section class="screen ${n?"mode-ml":"mode-main"}" aria-label="غرفة شلتنا">
      <div class="panel bc-console-panel stack-md">
        ${Oe({modeCode:n?"MODE // 02":"STATUS // LIVE",modeLabel:n?"مين فينا؟":"غرفة شلتنا",modeIcon:n?"users":"flame",pillClass:n?"is-violet":"is-crimson",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Pe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود أو رابط الدعوة مع الشلة"})}

        ${Re({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,teamPillFn:e.gameMode==="teams"?i=>Dt(i,t):null})}

        ${n?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">تصنيف «مين فينا؟»</span>
              <span class="bc-tech-label" style="font-size:0.6rem">VOTE DECK</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${cs.map(i=>{const p=e.mostLikelyCat===i.id;return`
                  <button type="button" class="cat-chip ${p?"is-selected":""}" data-action="select-ml-cat" data-cat="${i.id}" ${t?"":"disabled"}>
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${p?"#d8b4fe":"var(--text-muted)"}">${u(i.icon,15)}</span>
                    <span class="cat-title">${i.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `:`
          ${Ms(e.selectedCats,t)}
          ${mt(e.gameMode,t)}
          ${Ne(e.difficulty,t)}
        `}

        <div class="bc-settings-pair">
          ${Ce(e.customTimerSec,t)}
          ${Te(e.roundCount,t,[8,10,15,20])}
        </div>

        ${K(t?{ctaHtml:`
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-online">
              ${u("flame",18)}
              <span>${s>=2?`ابدأ التحدي (${s} أجهزة) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو انتظر انضمام الشلة عبر الكود أعلاه":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-gold"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(e.isSpectator?"eye":"sparkles",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>

      ${Cs(s,"إرسال تفاعل للشلة")}
      ${e.showVipWheel?At(e):""}
    </section>
  `}function ao(e){const t=e.role==="host",s=e.players.length,a=Me.getSeenCount();return`
    <section class="screen mode-eng" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel bc-console-panel is-eng stack-md">
        ${Oe({modeCode:"MODE // 06",modeLabel:"English Trivia",modeIcon:"globe",pillClass:"is-eng",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Pe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"Share code or invite link"})}

        ${Re({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"اللاعبون المتصلون",emptyText:"Waiting for player...",roleLabelFn:n=>({text:n.isHost?"Host":n.id===e.myId?"You — Ready":"Ready",color:n.isHost?"#93c5fd":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Dt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">Categories — التصنيفات ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">GLOBAL BANK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${ps.map(n=>{const o=e.engCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${o?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${o?"#93c5fd":"var(--text-muted)"}">${u(n.icon,14)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${mt(e.gameMode,t)}
        ${Ne(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Ce(e.customTimerSec,t)}
          ${Te(e.roundCount,t,[8,10,15,20])}
        </div>

        ${K(t?{ctaHtml:`
            <button type="button" class="btn btn-eng bc-sticky-cta" data-action="start-online">
              ${u("zap",18)}
              <span>${s>=2?`Start Match (${s}) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو انتظر انضمام بقية اللاعبين":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-eng"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(e.isSpectator?"eye":"globe",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>
    </section>
  `}function no(e){const t=e.role==="host",s=e.players.length,a=Me.getSeenCount();return`
    <section class="screen mode-kids" aria-label="غرفة الأطفال التعليمية">
      <div class="panel bc-console-panel is-kids stack-md">
        ${Oe({modeCode:"MODE // 05",modeLabel:"قسم الأطفال",modeIcon:"smile",pillClass:"is-kids",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Pe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود مع الإخوة والأصدقاء"})}

        ${Re({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"الأبطال المتصلون",emptyText:"بانتظار بطل...",roleLabelFn:n=>({text:n.isHost?"قائد المغامرة":n.id===e.myId?"أنت — جاهز":"جاهز",color:n.isHost?"#fde047":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Dt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">أقسام الأطفال التعليمية ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">KIDS DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${ds.map(n=>{const o=e.kidsCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${o?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${o?"#facc15":"var(--text-muted)"}">${u(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${mt(e.gameMode,t)}
        ${Ne(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Ce(e.customTimerSec,t)}
          ${Te(e.roundCount,t,[8,10,15])}
        </div>

        ${K(t?{ctaHtml:`
            <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-online">
              ${u("sparkles",18)}
              <span>${s>=2?`ابدأ المغامرة (${s} أبطال) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو انتظر انضمام بقية الأبطال":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-kids"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(e.isSpectator?"eye":"sparkles",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد المغامرة يضغط ابدأ"}</span>
            </div>
          `})}
      </div>
    </section>
  `}function oo(e){const t=e.role==="host",s=e.players.length,a=Me.getSeenCount();return`
    <section class="screen mode-vip" aria-label="غرفة VIP الخاصة">
      <div class="panel bc-console-panel is-vip stack-md">
        ${Oe({modeCode:"ACCESS // VIP",modeLabel:"غرفة كبار الشخصيات",modeIcon:"crown",pillClass:"is-gold",countText:`${s} / 8`,seenCount:a,isHost:t,leaveLabel:"مغادرة"})}

        ${t?Pe({isVip:!0,techLabel:"VIP // PRIVATE INVITE",caption:"يدخل ضيفك مباشرة بدون كلمة مرور VIP",copyLinkAction:"copy-vip-link",copyLinkLabel:"نسخ رابط دعوة الضيف",whatsappAction:"share-vip-whatsapp",whatsappLabel:"إرسال الدعوة واتساب"}):""}

        ${Re({players:e.players,maxPlayers:8,myId:e.myId,isHost:t,showCapacity:!1,spectators:e.spectators,title:"أعضاء VIP المتواجدون",emptyText:"بانتظار ضيف VIP...",allowTransferHost:!1,roleLabelFn:n=>({text:n.vipLabel||"عضو VIP",color:"var(--accent-gold-bright)"})})}

        <div class="segmented" role="tablist" aria-label="نمط جلسة VIP">
          <button
            type="button"
            class="segmented-btn ${e.vipMode!=="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="classic"
            ${t?"":"disabled"}
          >
            ${u("flame",15)}
            <span>أسئلة كبار الشخصيات</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${e.vipMode==="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="compat"
            ${t?"":"disabled"}
          >
            ${u("heart",15)}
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
              ${ea.map(n=>{const o=e.vipVibe===n.id;return`
                  <button
                    type="button"
                    class="cat-chip ${o?"is-selected":""}"
                    data-action="select-vip-vibe"
                    data-vibe="${n.id}"
                    ${t?"":"disabled"}
                  >
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${o?"var(--accent-gold-bright)":"var(--text-muted)"}">${u(n.icon,16)}</span>
                    <span class="cat-title">${n.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
          ${t?to(e):""}
        `:`
          <div class="bc-ticket-card" style="text-align:center">
            <span class="bc-tech-label" style="margin-bottom:4px">COMPATIBILITY // SYNC</span>
            <div style="color:var(--accent-gold-bright);font-weight:800;font-size:0.94rem">مقياس توافق الشريكين 💘</div>
            <p style="margin:4px 0 0;font-size:0.78rem;color:var(--text-secondary)">يجيب كل شريك بسرّية عن نفس الأسئلة وتنكشف نسبة التوافق الحقيقية بينكما في النهاية!</p>
          </div>
        `}

        <button type="button" class="btn btn-secondary btn-sm" style="width:100%" data-action="open-vip-wheel">
          ${u("wheel",17)}
          <span>عجلة الجرأة والأحكام (VIP)</span>
        </button>

        <div class="bc-settings-pair">
          ${Ce(e.customTimerSec,t)}
          ${Te(e.roundCount,t,[8,10,15,20])}
        </div>

        ${K(t?{ctaHtml:`
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-online">
              ${u("flame",18)}
              <span>${s>=2?`ابدأ جلسة VIP (${s}) ←`:"ابدأ التحدي ←"}</span>
            </button>
          `,helperText:s<2?"أو أرسل رابط الضيف ليدخل مباشرة":""}:{ctaHtml:`
            <div class="pill ${e.isSpectator?"is-violet":"is-gold"}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${u(e.isSpectator?"eye":"crown",16)}
              <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت داخل غرفة VIP — بانتظار بدء الجلسة"}</span>
            </div>
          `})}
      </div>

      ${Cs(s,"تفاعلات غرفة VIP")}
      ${e.showVipWheel?At(e):""}
    </section>
  `}function je(){return`
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${Ye.map(e=>`
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${e.id}"
          aria-label="${e.label}"
          title="${e.label}"
          style="color:${e.color}"
        >${u(e.icon,17,2.2)}</button>
      `).join("")}
    </div>
  `}function io(e=3){const t=Math.max(0,Math.min(3,e));return`<span class="hearts-strip" aria-label="${t} قلوب">${Array.from({length:3},(s,a)=>`<span class="heart-pip ${a<t?"is-full":"is-empty"}">${u("heart",12,2.4)}</span>`).join("")}</span>`}function lo(e,t){if(e.isSpy)return Pn(e);if(e.isTaboo)return Bn(e);const s=t.currentQuestion;if(!s)return"";const a=e.deck.length,n=e.currentIndex+1,o=Math.round(n/Math.max(1,a)*100),i=e.players.filter(S=>!S.eliminated),p=Object.keys(e.answers).length,d=i.length||e.players.length,y=e.playMode==="local"&&e.phase==="reveal"?t.getRankedPlayers()[0]:e.players.find(S=>S.id===t.activePlayerId),m=s.wildcard?Ke[s.wildcard]:null,w=e.gameMode==="teams"&&!e.isVip,I=e.gameMode==="survival"&&!e.isVip,g=w?t.getTeamScores():null;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="ساحة التحدي">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من الجولة">
            ${u("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-crimson tabular">${n} / ${a}</span>
          <span class="pill tabular">
            ${u("users",13)}
            <span id="hud-answered-count">${p}/${d}</span>
          </span>
        </div>

        <div style="display:flex;align-items:center;gap:6px">
          ${I&&y?io(y.hearts):""}
          ${y&&y.streak>=2?`
            <span class="pill is-gold tabular">${u("flame",13)} ${y.streak}×</span>
          `:""}
          ${y?`
            <span class="pill tabular">${u("trophy",13)} ${y.score}</span>
          `:""}
        </div>

        <div
          id="hud-timer"
          class="pill timer-pill tabular ${e.phase==="question"&&e.timeLeft<=4?"is-urgent":""}"
        >
          ${u("clock",14)}
          <span id="hud-timer-value">${e.phase==="reveal"?"كشف":`${e.timeLeft}ث`}</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${o}%"></div>
      </div>

      ${w&&g?`
        <div class="team-scoreboard">
          <div class="team-score-pill is-red-team">
            <span>الفريق القرمزي</span>
            <strong class="tabular">${g.red}</strong>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:800">VS</span>
          <div class="team-score-pill is-gold-team">
            <span>الفريق الذهبي</span>
            <strong class="tabular">${g.gold}</strong>
          </div>
        </div>
      `:""}

      ${s.isTieBreaker?`
        <div class="wildcard-strip" style="background:linear-gradient(90deg,rgba(225,29,72,0.28),rgba(245,158,11,0.28));border-color:var(--accent-gold-bright)">
          ${u("crown",17)}
          <span>جولة فاصلة لحسم الصدارة — أسرع إجابة صحيحة تحسم اللقب!</span>
        </div>
      `:m?`
        <div class="wildcard-strip">
          ${u(m.id==="double"?"crown":"zap",17)}
          <span>${m.label}</span>
        </div>
      `:""}

      ${e.phase==="pass"?ro(e):co(e,t,s)}

      ${e.showCustomModal?ho():""}
    </section>
  `}function ro(e){const t=e.players[e.localTurnIndex];return`
    <div class="privacy-shield">
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${ce(t==null?void 0:t.color)}">
        ${e.localTurnIndex+1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((t==null?void 0:t.name)||"")}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${e.localTurnIndex+1} من ${e.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${u("eye",19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `}function co(e,t,s){const a=e.phase==="reveal",n=s.cat==="english"||e.isEnglish,o=s.cat==="vip"?{title:"كبار الشخصيات",icon:"crown"}:s.cat==="kids"?ta[s.kidsCat]||{title:"قسم الأطفال",icon:"smile"}:n?sa[s.engCat]||{title:"English Trivia",icon:"globe"}:us[s.cat]||{title:"عام",icon:"sparkles"},i=s.author?`سؤال من ${s.author}`:s.cat==="kids"?"قسم الأطفال":n?"English Trivia":aa[s.type]||"تحدي سريع",p=e.players.find(m=>m.id===t.activePlayerId),d=s.art?ys[s.art]:null,y=s.artDesc||(d==null?void 0:d.mood)||"";return`
    <article class="question-card ${e.isVip?"is-vip":e.isKids||s.cat==="kids"?"is-kids":n?"is-eng":""}">
      ${d?`
        <div class="vip-art-wrap">
          <img class="vip-art-img" src="${d.src}" alt="${f(y)}" loading="eager" />
          <div class="vip-art-scrim"></div>
          <div class="vip-art-overlay-top">
            <span class="pill is-gold" style="background:rgba(12,10,14,0.82)">
              ${u("crown",13)}
              <span>كبار الشخصيات • ${f(d.mood)}</span>
            </span>
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${f(i)}</span>
          </div>
          ${s.artDesc?`<div class="vip-art-caption">${f(s.artDesc)}</div>`:""}
        </div>
        <div class="vip-question-body">
          ${e.playMode==="local"&&!a&&p?`
            <div style="display:flex"><span class="pill is-gold">دور: ${f(p.name)}</span></div>
          `:""}
          <h2 class="question-text">${f(s.text)}</h2>
        </div>
      `:`
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="pill ${s.cat==="kids"?"is-kids":n?"is-eng":"is-crimson"}">
              ${u(o.icon,13)}
              <span>${o.title}</span>
            </span>
            <span class="pill is-violet">${f(i)}</span>
            ${s.diff&&Ht[s.diff]?`
              <span class="pill is-diff-${s.diff}">${Ht[s.diff]}</span>
            `:""}
          </div>
          ${e.playMode==="local"&&!a&&e.gameMode!=="buzzer"&&p?`
            <span class="pill is-gold">دور: ${f(p.name)}</span>
          `:""}
        </div>
        <h2 class="question-text ${n?"is-ltr":""}" ${n?'dir="ltr"':""}>${f(s.text)}</h2>
      `}
    </article>

    ${a?yo(e,t,s):po(e,t,s)}
  `}function po(e,t,s){var S;const a=t.activePlayerId,n=e.players.find(l=>l.id===a),o=e.playMode==="online"&&e.answers[a]!==void 0;if(e.isSpectator)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${u("eye",15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${je()}
    `;if(n!=null&&n.eliminated)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${u("skull",15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${je()}
    `;if(e.gameMode==="buzzer"&&s.type==="trivia"){const l=e.buzzerHolder,E=e.buzzerLockedOut||[],A=t.getOptionsForQuestion(s),z=s.cat==="english"||e.isEnglish,b=A.length>4||A.some(x=>String(x.label||"").length>36);if(!l){if(e.playMode==="local")return`
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${u("bell",15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${e.players.map(L=>{const B=E.includes(L.id);return`
                  <button
                    type="button"
                    class="buzzer-player-btn ${B?"is-locked":""}"
                    style="--buzz-color:${ce(L.color)}"
                    data-action="buzz-claim"
                    data-player="${f(L.id)}"
                    ${B?"disabled":""}
                  >
                    ${u("bell",18)}
                    <span>${f(L.name)}${B?" (مُقفل)":""}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;const x=E.includes(e.myId);return`
        <div class="panel stack-sm" style="text-align:center">
          <button
            type="button"
            class="buzzer-slam-btn ${x?"is-locked":""}"
            data-action="buzz-claim"
            data-player="${f(e.myId)}"
            ${x?"disabled":""}
          >
            ${u("bell",30,2.4)}
            <span>${x?"أخطأت (-50) — بانتظار البقية":"اضغط الجرس الآن!"}</span>
            <small>${x?"لا يمكنك الضغط مجدداً هذه الجولة":"أسرع ضغطة تخطف نقاط ×2 — الخطأ بخصم -50"}</small>
          </button>
        </div>
        ${je()}
      `}const v=e.players.find(x=>x.id===l);return e.playMode==="local"||l===e.myId?`
      <div class="wildcard-strip" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${u("bell",17)}
        <span>الجرس لك يا ${f((v==null?void 0:v.name)||"")}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${b?"is-single-col":""}" ${z?'dir="ltr"':""}>
        ${A.map(x=>`
          <button type="button" class="option-btn" data-action="buzz-answer" data-value="${f(x.id)}">
            <span>${f(x.label)}</span>
          </button>
        `).join("")}
      </div>
    `:`
        <div class="panel stack-sm" style="text-align:center;border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">${u("bell",15)} <span>${f((v==null?void 0:v.name)||"لاعب")} خطف الجرس!</span></span>
          <p class="hero-sub" style="margin:0">بانتظار إجابته خلال ثوانٍ — لو أخطأ سيُفتح الجرس لك فوراً!</p>
        </div>
        ${je()}
      `}if(o)return`
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${u("check",14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${e.players.map((l,E)=>{const A=e.answers[l.id]!==void 0;return`
              <div class="roster-card ${A?"is-answered":""}" data-wait-id="${f(l.id)}">
                <span class="player-dot" style="background:${ce(l.color)}">${E+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(l.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${A?"var(--status-success)":"var(--text-muted)"}">${A?"جاوب!":"يفكر..."}</div>
                </div>
              </div>
            `}).join("")}
        </div>
        ${e.role==="host"&&e.players.length>1?`
          <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="force-reveal">
            ${u("eye",15)}
            <span>كشف الإجابات الآن</span>
          </button>
        `:""}
      </div>
    `;const i=(n==null?void 0:n.lifelines)||{fifty:!1,time:!1,double:!1},p=i.fifty&&s.type==="trivia"&&Array.isArray(s.options)&&s.options.length>=4&&e.fiftyEliminated.length===0,d=i.time,y=!!((S=e.personalDoubles)!=null&&S[a]),m=i.double&&!y,w=e.isVip?"":`
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${p?"":"disabled"}>
        ${u("scissors",14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${d?"":"disabled"}>
        ${u("clock",14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${y?"is-armed":""}" data-action="use-lifeline" data-kind="double" ${m?"":"disabled"}>
        ${u("zap",14)}
        <span>${y?"×2 مُفعّل":"×2 نقاط"}</span>
      </button>
    </div>
  `;if(s.type==="open")return`
      ${w}
      <form class="panel stack-sm" data-form="open-answer" novalidate>
        <label class="field-label" for="open-answer-input">اكتب ردك السريع (حتى 90 حرف)</label>
        <input
          id="open-answer-input"
          class="input"
          type="text"
          maxlength="90"
          autocomplete="off"
          enterkeyhint="send"
          placeholder="${f(s.placeholder||"اكتب إجابتك هنا...")}"
        />
        <button type="submit" class="btn btn-primary">
          ${u("send",18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;const I=t.getOptionsForQuestion(s),g=I.length>4||I.some(l=>String(l.label||"").length>36),c=s.cat==="english"||e.isEnglish;return`
    ${w}
    <div class="options-grid ${g?"is-single-col":""}" ${c?'dir="ltr"':""}>
      ${I.map(l=>{const E=e.fiftyEliminated.includes(l.id);return`
          <button
            type="button"
            class="option-btn ${E?"is-eliminated":""}"
            data-action="pick-answer"
            data-value="${f(l.id)}"
            ${E?"disabled":""}
          >
            <span>${f(l.label)}</span>
          </button>
        `}).join("")}
    </div>
    ${e.playMode==="online"?je():""}
  `}function uo(e,t,s){if(e.type!=="who"&&e.type!=="poll"||!(t!=null&&t.tally))return"";const a=Object.entries(t.tally).sort((o,i)=>i[1]-o[1]),n=a.reduce((o,[,i])=>o+i,0);return n===0?"":`
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${n})</span>
      ${a.map(([o,i],p)=>{const d=Math.round(i/n*100),y=s.resolveLabel(e,o);return`
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${f(y)}</strong>
              <span class="tabular" style="color:${p===0?"var(--accent-gold-bright)":"var(--text-secondary)"}">${d}% (${i})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${p===0?"is-top":""}" style="width:${d}%"></div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function yo(e,t,s){var y;const a=e.lastRoundResult;if(!a)return"";const n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),o=e.currentIndex>=e.deck.length-1,i=e.playMode==="local"?(y=e.players[0])==null?void 0:y.id:e.myId,p=e.openVotes[i],d=t.getRankedPlayers().slice(0,5);return`
    <div class="stack-md">
      <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center;border-color:var(--status-success-border)">
        <span class="bc-tech-label" style="color:#6ee7b7">ROUND // REVEAL</span>
        <div style="display:flex;align-items:center;gap:7px;font-weight:800;font-size:0.96rem;color:#ecfdf5">
          ${u(s.type==="trivia"?"target":"sparkles",17)}
          <span>${f(a.headline)}</span>
        </div>
      </div>

      ${uo(s,a,t)}

      <div class="answer-pill-grid">
        ${e.players.map(m=>{var g;const w=((g=a.perPlayer)==null?void 0:g[m.id])||{label:"لم يجب",won:!1,earned:0,penalty:0},I=!e.isSpectator&&s.type==="open"&&!p&&m.id!==i&&w.label!=="لم يجب";return`
            <div class="reveal-player-card ${w.won?"is-win":""}">
              <div class="row-between">
                <strong style="font-size:0.84rem;color:${ce(m.color)}">${f(m.name)}</strong>
                <div style="display:flex;align-items:center;gap:4px">
                  ${w.lostHeart?'<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>':""}
                  ${w.penalty>0?`<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${w.penalty}</span>`:""}
                  ${w.earned>0?`<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${w.earned}${w.doubled?" (×2)":""}</span>`:""}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${f(w.label)}</div>
              ${I?`
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${f(m.id)}">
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
          <span class="pill tabular" style="font-size:0.72rem">أفضل ${d.length}</span>
        </div>
        ${d.map((m,w)=>`
          <div class="leaderboard-row ${w===0?"is-first":""}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${ce(m.color)}">${w+1}</span>
              <strong style="font-size:0.9rem">${f(m.name)}</strong>
              ${m.streak>=2?`<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${m.streak}×</span>`:""}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)">${m.score}</strong>
          </div>
        `).join("")}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${Ye.map(m=>`
          <button
            type="button"
            class="reaction-btn"
            data-action="send-reaction"
            data-reaction="${m.id}"
            aria-label="${m.label}"
            title="${m.label}"
            style="color:${m.color}"
          >${u(m.icon,19,2.2)}</button>
        `).join("")}
      </div>

      ${K({screenLevel:!0,ctaHtml:`
          ${!e.isSpectator&&!e.isKids&&!e.isEnglish&&!e.isDaily?`
            <button type="button" class="btn btn-ghost btn-sm" data-action="open-custom-modal" title="سؤال من عندي">
              ${u("plus",15)}
              <span>سؤال</span>
            </button>
          `:""}
          ${e.isVip?`
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-vip-wheel">
              ${u("wheel",15)}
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
  `}function ho(){return`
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
  `}function mo(e){return e>=85?{label:"توأم روح حقيقي 💘",desc:"تطابق استثنائي في الذوق والمشاعر والتفاصيل!"}:e>=65?{label:"كيمياء نارية 🔥",desc:"انسجام قوي جداً وتفاهم واضح بينكما!"}:e>=45?{label:"انسجام جميل ✨",desc:"نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!"}:{label:"عالم من المفاجآت 🌙",desc:"اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!"}}function fo(e,t){var B;const s=t.getRankedPlayers(),a=s[0],n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),o=e.gameMode==="teams"&&!e.isVip,i=e.gameMode==="survival"&&!e.isVip,p=e.gameMode==="buzzer"&&!e.isVip,d=e.isVip&&e.vipMode==="compat",y=o?t.getTeamScores():null,m=o?y.red>y.gold?"الفريق القرمزي":y.gold>y.red?"الفريق الذهبي":"تعادل الفريقين!":"",w=Math.max(1,e.history.length),I=e.history.some(C=>(C==null?void 0:C.type)==="trivia"),g=d?e.history.filter(C=>C.compatMatched).length:0,c=d?Math.round(g/w*100):0,S=d?mo(c):null,l=d?"نتيجة مقياس التوافق (VIP)":e.isDaily?"تحدي اليوم العالمي":e.isMostLikely?"نتائج «مين فينا؟»":p?"بطل الجرس السريع":o?"بطل تحدي الفرق":i?"الناجي الأخير في طور البقاء":e.isKids?"بطل مغامرة الأطفال":e.isEnglish?"English Trivia Champion":"زعيم الشلة لهذه الجلسة",E=[...s].filter(C=>C.speedSamples>0).sort((C,R)=>C.totalSpeedMs/C.speedSamples-R.totalSpeedMs/R.speedSamples)[0],A=[...s].filter(C=>C.correctCount>0).sort((C,R)=>R.correctCount-C.correctCount)[0],z=[...s].sort((C,R)=>R.bestStreak-C.bestStreak)[0],b=[...s].sort((C,R)=>(R.clutchCount||0)-(C.clutchCount||0))[0],v=[...s].sort((C,R)=>(R.spotlightCount||0)-(C.spotlightCount||0))[0],$=[s[1]||null,s[0]||null,s[2]||null],x=e.lastMatchRewards;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="نتائج شلتنا">
      <div class="panel bc-console-panel stack-md">
        <div class="bc-ticket-card hero-header">
          <span class="bc-tech-label">SCOREBOARD // FINAL RESULTS</span>
          <span class="pill ${e.isDaily?"is-live":e.isKids?"is-kids":e.isEnglish?"is-eng":"is-gold"}">
            ${u(d?"heart":e.isDaily?"calendar":p?"bell":o?"shield":i?"heart":e.isKids?"smile":e.isEnglish?"globe":"crown",15)}
            <span>${l}</span>
          </span>
          <h1 class="hero-title">
            <span>${f(d?`${c}% توافق!`:o?m:(a==null?void 0:a.name)||"بطل الشلة")}</span>
          </h1>
          <p class="hero-sub tabular">
            ${d?`${S.label} — تطابقت إجابتكما في ${g} من أصل ${w} أسئلة!`:o?`القرمزي ${y.red} نقطة — الذهبي ${y.gold} نقطة`:`جمع ${(a==null?void 0:a.score)||0} نقطة في ${e.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${d?`
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${c}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${c}%</strong>
                <span>${g}/${w} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${S.desc}</p>
          </div>
        `:""}

        ${e.isDaily&&e.dailyResult?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(e.dailyResult.pattern||[]).map(C=>C?"🟩":"🟥").join("")}</div>
            <strong class="tabular">نتيجتك أعلى من ${e.dailyResult.percentile}% من لاعبي اليوم! 🔥 سلسلتك: ${e.dailyResult.streak||1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${u("copy",15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        `:""}

        ${x?`
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${u("sparkles",14)} <span>+${x.earnedXp} XP لملفك</span></span>
            ${(B=x.newlyUnlocked)!=null&&B.length?`
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${x.newlyUnlocked.map(C=>C.title).join("، ")} 🏆
              </span>
            `:`
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:4px 10px" data-action="open-stats-modal">
                <span>عرض ملفك ورتبتك</span>
              </button>
            `}
          </div>
        `:""}

        ${o&&y?`
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>الفريق القرمزي</span><strong class="tabular">${y.red}</strong></div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">VS</span>
            <div class="team-score-pill is-gold-team"><span>الفريق الذهبي</span><strong class="tabular">${y.gold}</strong></div>
          </div>
        `:""}

        ${!d&&s.length>=2?`
          <div class="podium-grid">
            ${$.map((C,R)=>{const U=R===1?1:R===0?2:3;return C?`
                <div class="podium-col rank-${U}">
                  <span style="color:${U===1?"var(--accent-gold-bright)":"var(--text-muted)"}">
                    ${u(U===1?"crown":"award",U===1?26:20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${f(C.name)}</strong>
                  <span class="pill ${U===1?"is-gold":""} tabular">${C.score} نقطة</span>
                </div>
              `:"<div></div>"}).join("")}
          </div>
        `:""}

        ${d?"":`
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${u("zap",18)}</span>
              <span class="field-label" style="font-size:0.74rem">⚡ البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${f((E==null?void 0:E.name)||"—")}</strong>
              ${E?`<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(E.totalSpeedMs/E.speedSamples/1e3).toFixed(1)}ث</span>`:""}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${u("target",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🎯 القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${f((A==null?void 0:A.name)||(a==null?void 0:a.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${A?`${Math.round(A.correctCount/w*100)}% دقة`:`${(a==null?void 0:a.score)||0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${u("flame",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🔥 ملك السلسلة</span>
              <strong style="font-size:0.86rem">${f((z==null?void 0:z.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(z==null?void 0:z.bestStreak)||0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${u("sparkles",18)}</span>
              <span class="field-label" style="font-size:0.74rem">${b!=null&&b.clutchCount?"🍀 المحظوظ (آخر ثانية)":"😈 نجم الأضواء"}</span>
              <strong style="font-size:0.86rem">${f((b!=null&&b.clutchCount?b.name:v!=null&&v.spotlightCount?v.name:a==null?void 0:a.name)||"—")}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${b!=null&&b.clutchCount?`${b.clutchCount} حاسمة`:"الأكثر حضوراً"}</span>
            </div>
          </div>
        `}

        <div class="stack-xs">
          ${s.map((C,R)=>`
            <div class="leaderboard-row ${R===0?"is-first":""}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${ce(C.color)}">${R+1}</span>
                <strong>${f(C.name)}</strong>
                ${o?`<span class="team-badge ${C.team==="gold"?"is-gold-team":"is-red-team"}">${C.team==="gold"?"ذهبي":"قرمزي"}</span>`:""}
                ${i?`<span class="pill ${C.eliminated?"is-crimson":"is-live"}" style="padding:1px 6px;font-size:0.7rem">${C.eliminated?"مُقصى":`❤ ${C.hearts}`}</span>`:""}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${I?`<span class="pill tabular" style="font-size:0.74rem">صح: ${C.correctCount}</span>`:""}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${C.score}</strong>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="reaction-bar" aria-label="احتفال الشلة">
          ${Ye.map(C=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${C.id}"
              aria-label="${C.label}"
              title="${C.label}"
              style="color:${C.color}"
            >${u(C.icon,19,2.2)}</button>
          `).join("")}
        </div>

        <div class="row-between" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-winner-card">
            ${u("download",16)}
            <span>بطاقة الفوز (صورة)</span>
          </button>
          ${e.playMode==="online"&&e.role==="host"?`
            <button type="button" class="btn btn-secondary btn-sm" style="flex:1" data-action="back-lobby">
              <span>تغيير الإعدادات</span>
            </button>
          `:""}
        </div>

        ${K({ctaHtml:`
            ${n&&!e.isDaily?`
              <button type="button" class="btn btn-primary bc-sticky-cta" data-action="rematch">
                ${u("replay",18)}
                <span>تحدي الثأر ←</span>
              </button>
            `:""}
            <button type="button" class="btn ${n&&!e.isDaily?"btn-ghost btn-sm":"btn-primary bc-sticky-cta"}" data-action="back-home">
              <span>الرئيسية</span>
            </button>
          `,helperText:!n&&!e.isDaily?"بانتظار قائد الغرفة يبدأ جولة الثأر...":""})}
      </div>
    </section>
  `}function bo(e){var w;const t=e.settingsTab==="stats"?"stats":"theme",s=e.activeTheme||"obsidian",a=ws(),n=Ve(),o=va(a.xp),i=a.totalQuestions>0?Math.round(a.totalCorrect/a.totalQuestions*100):0,p=$a(a.catCorrect),d=p?((w=us[p])==null?void 0:w.title)||p:"لم تتحدد بعد",y=new Set(a.unlocked||[]),m=Me.getSeenCount();return`
    <div class="modal-backdrop" data-action="close-settings-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="bc-icon-btn" style="pointer-events:none">${u("settings",18)}</span>
            <div>
              <h3 id="settings-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem">الإعدادات والملف</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">${f(e.myName||"لاعب شلتنا")}</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-settings-modal" aria-label="إغلاق">${u("close",18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t==="theme"?"is-active":""}" data-action="set-settings-tab" data-tab="theme">
            ${u("palette",15)} <span>المظهر والثيم</span>
          </button>
          <button type="button" class="segmented-btn ${t==="stats"?"is-active":""}" data-action="set-settings-tab" data-tab="stats">
            ${u("chart",15)} <span>إحصائياتك ورتبتك</span>
          </button>
        </div>

        ${t==="theme"?`
          <div class="stack-sm">
            ${dt.map(I=>{const g=s===I.id;return`
                <button type="button" class="theme-card ${g?"is-selected":""}" data-action="select-theme" data-theme="${I.id}">
                  <span class="theme-swatch" style="background:${I.bg};border-color:${I.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${I.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${f(I.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${f(I.desc)}</span>
                  </div>
                  ${g?`<span class="pill is-live">${u("check",13)} <span>مُفعّل</span></span>`:""}
                </button>
              `}).join("")}
          </div>

          <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border-subtle)">
            ${m>0?`
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${u("refresh",14)} <span>تصفير سجل الأسئلة (${m})</span>
              </button>
            `:'<span style="font-size:0.76rem;color:var(--text-muted)">سجل منع التكرار جاهز</span>'}
            ${e.canInstallPwa?`
              <button type="button" class="btn btn-gold btn-sm" data-action="install-pwa">
                ${u("download",14)} <span>تثبيت التطبيق</span>
              </button>
            `:""}
          </div>
        `:`
          <div class="rank-banner">
            <div class="row-between">
              <span class="pill is-gold" style="border-color:${o.current.color};color:${o.current.color}">
                ${u("crown",14)} <span>${o.current.title}</span>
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
            <strong style="font-size:0.88rem;color:var(--accent-gold-bright)">${f(d)}</strong>
          </div>

          <div class="field">
            <span class="field-label">الأوسمة والإنجازات (${y.size} / ${xt.length})</span>
            <div class="grid-2">
              ${xt.map(I=>{const g=y.has(I.id);return`
                  <div class="badge-tile ${g?"is-unlocked":"is-locked"}">
                    <span style="color:${g?"var(--accent-gold-bright)":"var(--text-muted)"}">${u(I.icon,18)}</span>
                    <div style="min-width:0">
                      <strong style="display:block;font-size:0.82rem">${f(I.title)}</strong>
                      <span style="font-size:0.7rem;color:var(--text-muted);display:block">${f(I.desc)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>
        `}
      </div>
    </div>
  `}function St(e,t,s,a,n,o){e.beginPath(),e.moveTo(t+o,s),e.lineTo(t+a-o,s),e.quadraticCurveTo(t+a,s,t+a,s+o),e.lineTo(t+a,s+n-o),e.quadraticCurveTo(t+a,s+n,t+a-o,s+n),e.lineTo(t+o,s+n),e.quadraticCurveTo(t,s+n,t,s+n-o),e.lineTo(t,s+o),e.quadraticCurveTo(t,s,t+o,s),e.closePath()}async function go(e,t,s=null){var b;if(typeof document<"u"&&((b=document.fonts)!=null&&b.ready))try{await Promise.race([document.fonts.ready,new Promise(v=>setTimeout(v,1200))])}catch{}const a=document.createElement("canvas");a.width=1080,a.height=1350;const n=a.getContext("2d");if(!n)return!1;const o=n.createLinearGradient(0,0,1080,1350);o.addColorStop(0,"#09090F"),o.addColorStop(.5,"#13101B"),o.addColorStop(1,"#08080C"),n.fillStyle=o,n.fillRect(0,0,1080,1350);const i=n.createRadialGradient(220,220,10,220,220,420);i.addColorStop(0,"rgba(225, 29, 72, 0.28)"),i.addColorStop(1,"rgba(225, 29, 72, 0)"),n.fillStyle=i,n.fillRect(0,0,1080,1350);const p=n.createRadialGradient(860,1080,10,860,1080,460);p.addColorStop(0,"rgba(245, 158, 11, 0.24)"),p.addColorStop(1,"rgba(245, 158, 11, 0)"),n.fillStyle=p,n.fillRect(0,0,1080,1350),St(n,56,56,968,1238,42),n.fillStyle="rgba(18, 19, 28, 0.88)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(251, 191, 36, 0.45)",n.stroke(),n.textAlign="center",n.direction="rtl",St(n,370,112,340,62,31),n.fillStyle="rgba(225, 29, 72, 0.22)",n.fill(),n.strokeStyle="rgba(244, 63, 94, 0.55)",n.lineWidth=2,n.stroke(),n.fillStyle="#FDA4AF",n.font="800 30px Cairo, sans-serif",n.fillText("تحدي شلتنا أونلاين",540,153);const d=t[0];let y="زعيم الشلة لهذه الجلسة",m=(d==null?void 0:d.name)||"بطل الشلة",w=`${(d==null?void 0:d.score)||0} نقطة  •  ${e.history.length} جولات`;if(e.isVip&&e.vipMode==="compat"){const v=Math.max(1,e.history.length),$=e.history.filter(L=>L.compatMatched).length,x=Math.round($/v*100);y="مقياس توافق الشريكين (VIP)",m=`${x}% توافق!`,w=`تطابق في ${$} من ${v} جولات`}else e.isDaily&&e.dailyResult?(y="تحدي اليوم العالمي — شلتنا",m=`${e.dailyResult.correctCount} / ${e.dailyResult.total} صح`,w=`${(d==null?void 0:d.score)||0} نقطة  •  أعلى من ${e.dailyResult.percentile}%`):e.gameMode==="teams"&&s?(y="بطل تحدي الفرق",s.red>s.gold?m="الفريق القرمزي":s.gold>s.red?m="الفريق الذهبي":m="تعادل تاريخي بين الفريقين!",w=`القرمزي ${s.red}  VS  الذهبي ${s.gold}`):e.gameMode==="buzzer"?y="بطل الجرس السريع":e.gameMode==="survival"?y="الناجي الأخير في طور البقاء":e.isMostLikely?y="بطل «مين فينا؟»":e.isKids?y="بطل مغامرة الأطفال":e.isEnglish&&(y="English Trivia Champion");n.fillStyle="#FBBF24",n.font="700 36px Cairo, sans-serif",n.fillText(y,540,260),n.fillStyle="#FFFFFF",n.font="900 78px Cairo, sans-serif",n.fillText(m.slice(0,22),540,368),n.fillStyle="#CBD5E1",n.font="700 34px Cairo, sans-serif",n.fillText(w,540,440);const I=t.slice(0,5);let g=520;I.forEach((v,$)=>{St(n,110,g,860,108,22),n.fillStyle=$===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.04)",n.fill(),n.strokeStyle=$===0?"rgba(251, 191, 36, 0.5)":"rgba(255, 255, 255, 0.1)",n.lineWidth=2,n.stroke(),n.fillStyle=$===0?"#FBBF24":"#94A3B8",n.font="900 36px Cairo, sans-serif",n.textAlign="right",n.fillText(`#${$+1}  ${v.name}`,925,g+66),n.fillStyle="#FBBF24",n.font="800 36px Cairo, sans-serif",n.textAlign="left",n.fillText(`${v.score} نقطة`,155,g+66),g+=126});const c=[...t].filter(v=>v.speedSamples>0).sort((v,$)=>v.totalSpeedMs/v.speedSamples-$.totalSpeedMs/$.speedSamples)[0],S=[...t].sort((v,$)=>($.bestStreak||0)-(v.bestStreak||0))[0];if(c||S){n.textAlign="center",n.fillStyle="#94A3B8",n.font="700 28px Cairo, sans-serif";const v=[];c&&v.push(`⚡ البرق: ${c.name}`),S&&S.bestStreak>=2&&v.push(`🔥 السلسلة: ${S.name} (${S.bestStreak}×)`),v.length&&n.fillText(v.join("   •   "),540,1175)}n.textAlign="center",n.fillStyle="#64748B",n.font="600 26px Cairo, sans-serif",n.fillText("akanatry.github.io/nabd-game",540,1230);const l=await new Promise(v=>a.toBlob(v,"image/png"));if(!l)return!1;const E=new File([l],"shillatna-winner.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[E]}))try{return await navigator.share({title:"نتيجة تحدي شلتنا",text:`${y}: ${m} (${w})`,files:[E]}),"shared"}catch{}const A=URL.createObjectURL(l),z=document.createElement("a");return z.href=A,z.download="shillatna-winner.png",document.body.appendChild(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(A),5e3),"downloaded"}let ot=null;function ke(){ot&&(clearInterval(ot),ot=null)}function Ts(){ke(),ot=setInterval(()=>{const e=r.state,t=e.tabooState;if(!e.isTaboo||e.screen!=="play"||!t||t.phase!=="turn"){ke();return}const s=Math.floor((Date.now()-(t.turnStartedAt||Date.now()))/1e3),a=Math.max(0,(t.turnDurationSec||60)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("taboo-timer-value"),o=document.getElementById("taboo-timer-pill");n&&(n.textContent=`${a}ث`),o&&o.classList.toggle("is-urgent",a<=8),a>0&&a<=5&&h.tick(!0),a===0&&(ke(),(e.playMode==="local"||e.role==="host")&&$o())},250)}function Tt(e,t=!1){const s=r.state;if(s.playMode!=="online"||s.role!=="host"||!s.tabooState)return;const a=s.tabooState,n=a.cards[a.cardIndex]||null,o=a.describerId,i=s.players.find(I=>I.id===e),p=!t&&e===o,d=i?i.team===a.activeTeam:!1,y=t?!1:p||!d,m=a.phase==="turn"?Math.floor((Date.now()-(a.turnStartedAt||Date.now()))/1e3):0,w=a.phase==="turn"?Math.max(0,(a.turnDurationSec||60)-m):a.timeLeft;M.sendToGuest(e,"TABOO_SYNC",{phase:a.phase,roundNum:a.roundNum,totalRounds:a.totalRounds,activeTeam:a.activeTeam,describerId:o,describerName:a.describerName,redScore:a.redScore,goldScore:a.goldScore,turnHits:a.turnHits,turnFaults:a.turnFaults,turnSkips:a.turnSkips,turnDurationSec:a.turnDurationSec,turnStartedAt:a.turnStartedAt,timeLeft:w,card:y?n:null,canSeeCard:y,isDescriber:p,isSpectator:t,players:s.players})}function Qe(){const e=r.state;if(!(e.playMode!=="online"||e.role!=="host"||!e.tabooState)){for(const t of e.players)t.id!==e.myId&&Tt(t.id,!1);for(const t of e.spectators||[])Tt(t.id,!0)}}function Zt(){const e=r.state,t=na(e.tabooCat||"tb_all",60),s=e.players.map((o,i)=>({...o,team:o.team||(i%2===0?"red":"gold"),score:0})),a=s.find(o=>o.team==="red")||s[0],n={phase:"ready",cards:t,cardIndex:0,roundNum:1,totalRounds:Math.max(4,Math.min(8,s.length*2)),activeTeam:(a==null?void 0:a.team)||"red",describerId:(a==null?void 0:a.id)||"",describerName:(a==null?void 0:a.name)||"لاعب 1",redIdx:0,goldIdx:0,redScore:0,goldScore:0,turnHits:0,turnFaults:0,turnSkips:0,turnDurationSec:e.tabooDurationSec||60,turnStartedAt:0,timeLeft:e.tabooDurationSec||60};r.setState({screen:"play",isTaboo:!0,players:s,tabooState:n,errorMsg:""}),h.joined(),Qe()}function vo(){const t=r.state.tabooState;if(!t||t.phase!=="ready")return;const s={...t,phase:"turn",turnHits:0,turnFaults:0,turnSkips:0,turnStartedAt:Date.now(),timeLeft:t.turnDurationSec};r.setState({tabooState:s}),h.buzzer(),Ts(),Qe()}function Es(e){const t=r.state,s=t.tabooState;if(!s||s.phase!=="turn")return;if(t.playMode==="online"&&t.role!=="host"){M.sendToHost("TABOO_ACTION",{kind:e});return}let{redScore:a,goldScore:n,turnHits:o,turnFaults:i,turnSkips:p,cardIndex:d}=s;e==="correct"?(s.activeTeam==="gold"?n+=1:a+=1,o+=1,h.match()):e==="fault"?(s.activeTeam==="gold"?n=Math.max(0,n-1):a=Math.max(0,a-1),i+=1,h.mismatch(),D("كلمة ممنوعة! (-1 نقطة)","error")):e==="skip"&&(p+=1,h.tap()),d=s.cards.length?(d+1)%s.cards.length:0,r.setState({tabooState:{...s,redScore:a,goldScore:n,turnHits:o,turnFaults:i,turnSkips:p,cardIndex:d}}),Qe()}function $o(){ke();const t=r.state.tabooState;if(!t||t.phase!=="turn")return;const s=t.roundNum>=t.totalRounds,a={...t,phase:s?"done":"turn_end",timeLeft:0};r.setState({tabooState:a}),s?(h.fanfare(),J(55)):h.pop(),Qe()}function wo(){const e=r.state,t=e.tabooState;if(!t||t.phase!=="turn_end")return;const s=t.activeTeam==="red"?"gold":"red",a=e.players.filter(y=>y.team!=="gold"),n=e.players.filter(y=>y.team==="gold");let o=t.redIdx,i=t.goldIdx,p;s==="gold"&&n.length?(p=n[i%n.length],i+=1):a.length?(p=a[o%a.length],o+=1):p=e.players[t.roundNum%e.players.length];const d={...t,phase:"ready",roundNum:t.roundNum+1,activeTeam:s,describerId:(p==null?void 0:p.id)||"",describerName:(p==null?void 0:p.name)||"لاعب",redIdx:o,goldIdx:i,cardIndex:t.cards.length?(t.cardIndex+1)%t.cards.length:0,timeLeft:t.turnDurationSec};r.setState({tabooState:d}),h.tap(),Qe()}let it=null;function le(){it&&(clearInterval(it),it=null)}function _t(){le(),it=setInterval(()=>{const e=r.state,t=e.spyState;if(!e.isSpy||e.screen!=="play"||!t||t.phase!=="discuss"){le();return}const s=Math.floor((Date.now()-(t.startedAt||Date.now()))/1e3),a=Math.max(0,(t.durationSec||180)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("spy-timer-val"),o=document.getElementById("spy-timer-pill");if(n){const i=Math.floor(a/60),p=String(a%60).padStart(2,"0");n.textContent=`${i}:${p}`}o&&o.classList.toggle("is-urgent",a<=20),a>0&&a<=5&&h.tick(!0),a===0&&(le(),(e.playMode==="local"||e.role==="host")&&(D("انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!","gold"),Is()))},250)}function qt(){le();const e=r.state,t=e.players.length>=7?2:1,s=hs(e.players,e.spyCat,t);r.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"reveal_roles",revealIdx:0,cardVisible:!1,durationSec:e.spyDurationSec||180,startedAt:0,timeLeft:e.spyDurationSec||180,votes:{},winner:null,resultHeadline:""}})}function es(){le();const e=r.state;if(e.players.length<3){D("يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس","error");return}const t=e.players.length>=7?2:1,s=hs(e.players,e.spyCat,t),a=e.spyDurationSec||180;for(const o of e.players){if(o.id===e.myId)continue;const i=s.spyIds.includes(o.id);M.sendToGuest(o.id,"SPY_ROLE",{isSpy:i,word:i?"":s.secretWord,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players})}for(const o of e.spectators||[])M.sendToGuest(o.id,"SPY_ROLE",{isSpy:!1,word:"",isSpectator:!0,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players});const n=s.spyIds.includes(e.myId);r.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"discuss",myIsSpy:n,myWord:n?"":s.secretWord,cardVisible:!1,durationSec:a,startedAt:Date.now(),timeLeft:a,votes:{},winner:null,resultHeadline:""}}),_t()}function Is(){le();const e=r.state,t=e.spyState;if(!t)return;const s={...t,phase:"vote",votes:{}};r.setState({spyState:s}),e.playMode==="online"&&e.role==="host"&&M.broadcast("SPY_STATE",{phase:"vote",votes:{}})}function zs(e){const t=r.state,s=t.spyState;if(!s)return;if(e&&s.spyIds.includes(e)){const p={...s,phase:"spy_guess"};r.setState({spyState:p}),h.pop(),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"spy_guess",spyIds:s.spyIds,guessOptions:s.guessOptions,votes:s.votes});return}const n=t.players.find(p=>p.id===e),o=n?`الشلة اتهمت ${n.name} وهو بريء! الجاسوس أفلت بالفوز!`:"تعادل في التصويت! الجاسوس أفلت بالفوز!",i={...s,phase:"result",winner:"spy",resultHeadline:o};r.setState({spyState:i}),zt({won:!1,isSpy:!0}),h.match(),J(50),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"spy",resultHeadline:o,votes:s.votes})}function Ls(e,t){const s=r.state,a=s.spyState;if(!a||a.phase!=="vote"||!s.players.some(o=>o.id===t))return;if(s.playMode==="local"){h.lockIn(),zs(t);return}if(s.role==="guest"){if(a.votes[s.myId]||t===s.myId)return;h.lockIn(),M.sendToHost("SPY_VOTE",{targetId:t}),r.setState({spyState:{...a,votes:{...a.votes,[s.myId]:t}}});return}if(a.votes[e]||t===e)return;const n={...a.votes,[e]:t};r.setState({spyState:{...a,votes:n}}),h.tap(),M.broadcast("SPY_STATE",{phase:"vote",votes:n}),Object.keys(n).length>=s.players.length&&Vt()}function Vt(){const t=r.state.spyState;if(!t||t.phase!=="vote")return;const s={};for(const p of Object.values(t.votes||{}))s[p]=(s[p]||0)+1;const a=Object.entries(s),n=a.length?Math.max(...a.map(([,p])=>p)):0,o=a.filter(([,p])=>p===n&&n>0).map(([p])=>p),i=o.length===1?o[0]:null;zs(i)}function So(e){const t=r.state,s=t.spyState;if(!t.isSpy||t.screen!=="play"||!s||s.phase==="result")return;const a=new Set(t.players.map(o=>o.id));if((s.spyIds||[]).filter(o=>a.has(o)).length===0){le();const o="غادر الجاسوس الغرفة! فازت الشلة!";r.setState({spyState:{...s,phase:"result",winner:"crew",resultHeadline:o}}),h.match(),J(50),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"crew",resultHeadline:o,votes:s.votes||{}});return}if(s.phase==="vote"){const o={...s.votes||{}};delete o[e];for(const[i,p]of Object.entries(o))p===e&&delete o[i];r.setState({spyState:{...s,votes:o}}),t.playMode==="online"&&t.role==="host"&&(M.broadcast("SPY_STATE",{phase:"vote",votes:o}),t.players.length>0&&Object.keys(o).length>=t.players.length&&Vt())}}function As(e,t){const s=r.state,a=s.spyState;if(!a||a.phase!=="spy_guess")return;if(s.playMode==="online"&&s.role==="guest"){if(!a.myIsSpy)return;h.lockIn(),M.sendToHost("SPY_GUESS",{word:t});return}if(s.playMode==="online"&&!a.spyIds.includes(e))return;const n=t===a.secretWord,o=n?"spy":"crew",i=n?"كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!":`كفو يا شلة! الجاسوس خمّن «${t}» وطلعت غلط — فازت الشلة!`;r.setState({spyState:{...a,phase:"result",winner:o,resultHeadline:i}}),zt({won:o==="crew",isSpy:!0}),h.match(),J(60),s.playMode==="online"&&s.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:a.spyIds,secretWord:a.secretWord,winner:o,resultHeadline:i,votes:a.votes})}ba();const Q=document.getElementById("app"),Ot=new URLSearchParams(window.location.search);let xe=(Ot.get("room")||"").replace(/\D/g,"").slice(0,4),lt=null,rt=null,De=null,ct=null,pt="",ts=0,ss=0,kt=!1,Ae=null;const _e={isVip:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],spyState:null,tabooState:null};function Ue(){De&&(clearInterval(De),De=null),ct&&(clearTimeout(ct),ct=null)}function Et(){rt&&(clearInterval(rt),rt=null)}function Ds(){Et(),rt=setInterval(async()=>{const e=r.state;if(!e.isVip||e.playMode!=="online"){Et();return}const t=e.role==="host"?e.vipHostToken:pt;if(t)try{const s=await _n(t);s!=null&&s.ok&&s.token&&(e.role==="host"?(r.state.vipHostToken=s.token,M.vipHostToken=s.token):pt=s.token)}catch{}},720*1e3)}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Ae=e,r.setState({canInstallPwa:!0})});window.addEventListener("appinstalled",()=>{Ae=null,r.setState({canInstallPwa:!1}),D("تم تثبيت شلتنا كتطبيق على جهازك!","gold")});function re(){lt&&(clearInterval(lt),lt=null)}function ie(){re(),lt=setInterval(()=>{const e=r.state;if(e.screen!=="play"||e.phase!=="question"){re();return}if(e.gameMode==="buzzer"&&e.buzzerHolder&&e.buzzerDeadline){Date.now()>=e.buzzerDeadline&&(e.playMode==="local"?r.submitBuzzerLocal(e.buzzerHolder,"").resolved?ft():(h.mismatch(),D("انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔","error")):e.buzzerHolder===e.myId?M.sendToServer("BUZZ_ANSWER",{value:"",roundIndex:e.currentIndex}):e.role==="host"&&Date.now()>=e.buzzerDeadline+1200&&ss!==e.buzzerDeadline&&(ss=e.buzzerDeadline,M.sendToServer("BUZZ_TIMEOUT",{roundIndex:e.currentIndex})));return}const t=Math.floor((Date.now()-(e.roundStartedAt||Date.now()))/1e3),s=Math.max(0,(e.roundDurationSec||15)-t);if(s===e.timeLeft&&s>0)return;r.state.timeLeft=s;const a=document.getElementById("hud-timer-value"),n=document.getElementById("hud-timer");a&&(a.textContent=`${s}ث`),n&&n.classList.toggle("is-urgent",s<=4),s>0&&s<=5&&h.tick(!0),s===0&&(re(),ko())},250)}function ko(){var a;const e=r.state,t=(((a=document.getElementById("open-answer-input"))==null?void 0:a.value)||"").trim().slice(0,90);if(e.playMode==="local"){if(e.gameMode==="buzzer"){ft();return}const n=r.activePlayerId;n&&e.answers[n]===void 0&&r.recordAnswer(n,t),Os();return}const s=e.players.find(n=>n.id===e.myId);s&&!s.eliminated&&e.answers[e.myId]===void 0&&(r.recordAnswer(e.myId,t),(M.serverAuthority||e.role==="guest")&&M.sendToServer("SUBMIT_ANSWER",{value:t,roundIndex:e.currentIndex})),e.role==="host"&&setTimeout(()=>{r.state.phase==="question"&&(M.serverAuthority?M.sendToServer("FORCE_REVEAL",{}):bt())},450)}function ft(){var s,a,n;re();const e=r.evaluateRound();if(!e)return;const t=r.state.playMode==="local"?(s=r.state.players[0])==null?void 0:s.id:r.state.myId;(n=(a=e.perPlayer)==null?void 0:a[t])!=null&&n.won?(h.match(),J(34)):h.mismatch()}function bt(){var s,a;if(r.state.phase!=="question")return;re();const e=r.state.currentIndex,t=r.evaluateRound();t&&(M.broadcast("REVEAL_SYNC",{roundIndex:e,players:r.state.players,answers:r.state.answers,result:t}),(a=(s=t.perPlayer)==null?void 0:s[r.state.myId])!=null&&a.won?(h.match(),J(34)):h.mismatch())}function Fe(e){const t=new URL(window.location.href);return t.searchParams.delete("vip"),t.searchParams.delete("vipRoom"),t.searchParams.set("room",e),t.toString()}function as(e){const t=new URL(window.location.href);return t.searchParams.delete("room"),t.searchParams.delete("vip"),t.searchParams.set("vipRoom",e),t.toString()}function _s(){for(const e of Object.values(ys)){const t=new Image;t.src=e.src}}function xo(){const e=r.state,t=document.getElementById("hud-answered-count");if(t){const a=e.players.filter(n=>!n.eliminated).length||e.players.length;t.textContent=`${Object.keys(e.answers).length}/${a}`}const s=document.getElementById("waiting-roster");if(s)for(const a of e.players){const n=e.answers[a.id]!==void 0,o=s.querySelector(`[data-wait-id="${CSS.escape(a.id)}"]`);if(!o)continue;o.classList.toggle("is-answered",n);const i=o.querySelector(".wait-status");i&&(i.textContent=n?"جاوب!":"يفكر...",i.style.color=n?"var(--status-success)":"var(--text-muted)")}}Ln({startTimer:ie,stopTimer:re,triggerHostReveal:bt,patchAnswerProgress:xo,onHostSpyVote:Ls,onHostSpyGuess:As,onHostSpyLeave:So,onGuestSpyTimerStart:_t,onSpyTimerStop:le,onHostTabooAction:Es,onHostTabooSyncGuest:Tt,onGuestTabooTimerStart:Ts,onTabooTimerStop:ke});let ns="";function ut(){const e=document.getElementById("open-answer-input"),t=e?e.value:null,s=e&&document.activeElement===e,a=s?e.selectionStart:null,n=r.state,o=h.muted;Q.classList.toggle("is-home-shell",n.screen==="home");let i="";n.screen==="home"?i=Un(n,xe):n.screen==="lobby"?i=so(n):n.screen==="play"?i=lo(n,r):n.screen==="summary"&&(i=fo(n,r));const p=n.showSettingsModal||n.showThemeModal||n.showStatsModal;if(Q.innerHTML=`
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${ca?`
          <span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة">
            <span>${ra}</span>
          </span>
        `:""}
        ${n.isSpy&&n.screen!=="home"?`
          <span class="pill is-crimson tabular">
            ${u("eye",13)}
            <span>${n.playMode==="online"&&n.roomCode?`الجاسوس #${n.roomCode}`:"لعبة الجاسوس"}</span>
          </span>
        `:n.isVip&&n.screen!=="home"?`
          <span class="pill is-gold tabular">
            ${u("crown",13)}
            <span>VIP • ${n.players.length}/8</span>
          </span>
        `:n.isKids&&n.screen!=="home"?`
          <span class="pill is-kids tabular">
            ${u("smile",13)}
            <span>${n.playMode==="online"&&n.roomCode?`أطفال #${n.roomCode}`:"قسم الأطفال"}</span>
          </span>
        `:n.isEnglish&&n.screen!=="home"?`
          <span class="pill is-eng tabular">
            ${u("globe",13)}
            <span>${n.playMode==="online"&&n.roomCode?`EN #${n.roomCode}`:"English Trivia"}</span>
          </span>
        `:n.playMode==="online"&&n.roomCode&&n.screen!=="home"?`
          <span class="pill ${n.connected?"is-live":""} tabular">
            ${u(n.connected?"wifi":"wifiOff",13)}
            <span>#${n.roomCode} • ${n.players.length}/${n.maxPlayers}</span>
          </span>
        `:""}
        <button
          type="button"
          class="bc-icon-btn"
          data-action="toggle-mute"
          aria-label="${o?"تشغيل الصوت":"كتم الصوت"}"
          title="${o?"تشغيل الصوت":"كتم الصوت"}"
        >
          <svg class="soundwave-svg ${o?"is-muted":""}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect class="sw-bar sw-1" x="3" y="8" width="2.6" height="8" rx="1.3" />
            <rect class="sw-bar sw-2" x="8.2" y="4" width="2.6" height="16" rx="1.3" />
            <rect class="sw-bar sw-3" x="13.4" y="6" width="2.6" height="12" rx="1.3" />
            <rect class="sw-bar sw-4" x="18.6" y="9" width="2.6" height="6" rx="1.3" />
            ${o?'<line x1="3.5" y1="3.5" x2="20.5" y2="20.5" stroke="var(--accent-crimson-hover)" stroke-width="2.4" stroke-linecap="round" />':""}
          </svg>
        </button>
        <button
          type="button"
          class="bc-icon-btn"
          data-action="open-settings-modal"
          aria-label="الإعدادات والملف"
          title="الإعدادات والملف"
        >${u("settings",19)}</button>
      </div>
    </header>
    ${i}
    ${p?bo(n):""}
    ${n.showVipWheel&&n.screen==="play"?At(n):""}
  `,n.screen==="home"?Wn({onLaunchAction(d){if(!d)return;const y=Q.querySelector(`.kc-card-cta[data-action="${CSS.escape(d)}"]`);y&&y.click()}}):(jn(),n.screen==="lobby"&&ns!=="lobby"&&Fn()),ns=n.screen,requestAnimationFrame(()=>xs(Q)),t!==null){const d=document.getElementById("open-answer-input");if(d&&(d.value=t,s&&(d.focus(),typeof a=="number")))try{d.setSelectionRange(a,a)}catch{}}}r.subscribe(ut);function yt(e){return String(e||"").replace(/[٠-٩]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[۰-۹]/g,t=>String(t.charCodeAt(0)-1776)).replace(/\D/g,"")}function gt(){const e=Array.from(Q.querySelectorAll(".bc-otp-box"));e.length&&(xe=e.map(t=>yt(t.value).slice(0,1)).join("").slice(0,4),e.forEach(t=>t.classList.toggle("is-filled",!!t.value)))}Q.addEventListener("input",e=>{var s,a;if((s=e.target.classList)!=null&&s.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=yt(e.target.value),i=Array.from(Q.querySelectorAll(".bc-otp-box"));if(o.length>1){o.slice(0,4).split("").forEach((d,y)=>{i[y]&&(i[y].value=d)});const p=Math.min(3,o.length);(a=i[p])==null||a.focus()}else e.target.value=o.slice(0,1),e.target.value&&i[n+1]&&i[n+1].focus();gt();return}const t=e.target.dataset.input;if(t){if(t==="myName")r.state.myName=e.target.value,localStorage.setItem(`${ae}name`,e.target.value);else if(t==="joinCode"){const n=yt(e.target.value).slice(0,4);e.target.value=n,xe=n}else if(t==="localName"){const n=Number(e.target.dataset.index),o=[...r.state.localNames];o[n]=e.target.value,r.state.localNames=o,localStorage.setItem(`${ae}local_names`,JSON.stringify(o))}}});Q.addEventListener("paste",e=>{var a,n,o;if(!((a=e.target.classList)!=null&&a.contains("bc-otp-box")))return;const t=yt(((n=e.clipboardData)==null?void 0:n.getData("text"))||"").slice(0,4);if(!t)return;e.preventDefault();const s=Array.from(Q.querySelectorAll(".bc-otp-box"));s.forEach((i,p)=>{i.value=t[p]||""}),gt(),(o=s[Math.min(3,t.length-1)])==null||o.focus()});Q.addEventListener("keydown",e=>{var t,s,a;if((t=e.target.classList)!=null&&t.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=Array.from(Q.querySelectorAll(".bc-otp-box"));e.key==="Backspace"&&!e.target.value&&o[n-1]?(o[n-1].value="",o[n-1].focus(),gt()):e.key==="ArrowLeft"&&o[n-1]?(e.preventDefault(),o[n-1].focus()):e.key==="ArrowRight"&&o[n+1]?(e.preventDefault(),o[n+1].focus()):e.key==="Enter"&&(e.preventDefault(),(s=Q.querySelector('[data-action="join-room"]'))==null||s.click());return}e.key==="Enter"&&e.target.dataset.input==="joinCode"&&(e.preventDefault(),(a=Q.querySelector('[data-action="join-room"]'))==null||a.click())});document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const t=r.state;if(t.showSettingsModal||t.showThemeModal||t.showStatsModal)r.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(t.showDailyModal)r.setState({showDailyModal:!1});else if(t.showMostLikelyGate)r.setState({showMostLikelyGate:!1});else if(t.showTabooGate)r.setState({showTabooGate:!1});else if(t.showVipWheel)r.setState({showVipWheel:!1});else if(t.showSpyGate)r.setState({showSpyGate:!1});else if(t.showKidsGate)r.setState({showKidsGate:!1});else if(t.showEnglishGate)r.setState({showEnglishGate:!1});else if(t.showVipGate)r.setState({showVipGate:!1,vipGateError:""});else if(t.pendingVipInvite){try{window.history.replaceState({},"",window.location.pathname)}catch{}r.setState({pendingVipInvite:"",vipGateError:""})}else t.showCustomModal&&r.setState({showCustomModal:!1})});Q.addEventListener("submit",e=>{var s,a,n,o;const t=e.target.closest("form");if(t){if(e.preventDefault(),t.dataset.form==="open-answer"){const i=t.querySelector("#open-answer-input"),p=((i==null?void 0:i.value)||"").trim();if(!p){D("اكتب إجابتك أولاً","error"),i==null||i.focus();return}Vs(p);return}if(t.dataset.form==="vip-enter"){const i=(((s=t.querySelector("#vip-name-input"))==null?void 0:s.value)||"").trim(),p=(((a=t.querySelector("#vip-pass-input"))==null?void 0:a.value)||"").trim();To(i,p);return}if(t.dataset.form==="vip-guest-join"){const i=(((n=t.querySelector("#vip-guest-name-input"))==null?void 0:n.value)||"").trim();Eo(i);return}if(t.dataset.form==="vip-custom-q"){const i=t.querySelector("#vip-custom-q-input"),p=((i==null?void 0:i.value)||"").trim().slice(0,140);if(!p)return;const d=r.state.vipCustomQuestions||[];if(d.length>=10)return;const y=[...d,{id:`vip-cust-${Date.now()}`,type:"open",text:p,placeholder:"اكتب إجابتك بصراحة...",art:"candle"}];r.setState({vipCustomQuestions:y}),h.pop(),D(`تمت إضافة سؤالك الخاص للجلسة (${y.length}/10)`,"gold");return}if(t.dataset.form==="custom-question"){const i=(((o=t.querySelector("#custom-q-input"))==null?void 0:o.value)||"").trim();if(!i)return;const p=r.state,d=p.playMode==="online"?p.myId:"local-host",y=p.customCountByPlayer[d]||0;if(y>=3){D("وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)","error"),r.setState({showCustomModal:!1});return}const m=p.players.find(I=>I.id===p.myId),w=p.playMode==="online"?(m==null?void 0:m.name)||"عضو":"";if(r.setState({customCountByPlayer:{...p.customCountByPlayer,[d]:y+1},showCustomModal:!1}),p.playMode==="online"&&M.serverAuthority){M.sendToServer("CUSTOM_Q",{text:i,author:w});return}r.injectCustomQuestion(i,w),p.playMode==="online"&&(p.role==="host"?M.broadcast("CUSTOM_Q",{text:i,author:w}):M.sendToHost("CUSTOM_Q",{text:i,author:w})),h.pop(),D("تمت إضافة سؤالك للجولة الجاية!","gold")}}});Q.addEventListener("click",async e=>{var n;const t=e.target.closest("[data-action]");if(!t)return;const s=t.dataset.action,a=r.state;if(s==="toggle-mute")h.toggleMute(),ut();else if(s==="open-settings-modal")h.tap(),r.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-settings-modal"||s==="close-settings-modal-bg"&&e.target===t)r.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(s==="set-settings-tab")h.tap(),r.setState({settingsTab:t.dataset.tab==="stats"?"stats":"theme"});else if(s==="open-theme-modal")h.tap(),r.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-theme-modal"||s==="close-theme-modal-bg"&&e.target===t)r.setState({showSettingsModal:!1,showThemeModal:!1});else if(s==="select-theme"){h.pop();const o=vs(t.dataset.theme);r.setState({activeTheme:o}),D("تم تغيير مظهر شلتنا بنجاح","gold")}else if(s==="open-stats-modal")h.tap(),r.setState({showSettingsModal:!0,settingsTab:"stats"});else if(s==="close-stats-modal"||s==="close-stats-modal-bg"&&e.target===t)r.setState({showSettingsModal:!1,showStatsModal:!1});else if(s==="open-daily-modal")h.tap(),r.setState({showDailyModal:!0,errorMsg:""});else if(s==="close-daily-modal"||s==="close-daily-modal-bg"&&e.target===t)r.setState({showDailyModal:!1});else if(s==="start-daily-challenge"){h.joined();const o=q("local-0",a.myName||"بطل اليوم",0,!0);r.setState({isDaily:!0,isMostLikely:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showDailyModal:!1,playMode:"local",role:"host",myId:o.id,players:[o]}),r.startMatch(),ie()}else if(s==="share-daily-result"){h.pop();const o=a.dailyResult||It();if(o){const i=Ve();await st(fa(o,i.currentStreak||1),"تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥")}}else if(s==="open-ml-gate")h.tap(),r.setState({showMostLikelyGate:!0,errorMsg:""});else if(s==="close-ml-gate"||s==="close-ml-gate-bg"&&e.target===t)r.setState({showMostLikelyGate:!1});else if(s==="set-ml-gate-mode")h.tap(),r.setState({mlGateMode:t.dataset.mode});else if(s==="select-ml-cat")h.tap(),r.setState({mostLikelyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="start-ml-local"){h.joined();const o=Math.max(2,a.localPlayerCount||3),i=Array.from({length:o},(p,d)=>q(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));r.setState({isMostLikely:!0,isDaily:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showMostLikelyGate:!1,players:i,playMode:"local",role:"host",myId:i[0].id}),r.startMatch(),ie()}else if(s==="create-ml-online")await Le({isMostLikely:!0});else if(s==="open-taboo-gate")h.tap(),r.setState({showTabooGate:!0,errorMsg:""});else if(s==="close-taboo-gate"||s==="close-taboo-gate-bg"&&e.target===t)r.setState({showTabooGate:!1});else if(s==="set-taboo-gate-mode")h.tap(),r.setState({tabooGateMode:t.dataset.mode});else if(s==="select-taboo-cat")h.tap(),r.setState({tabooCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="select-taboo-duration")h.tap(),r.setState({tabooDurationSec:Number(t.dataset.seconds)||60}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="select-taboo-count"){h.tap();const o=Number(t.dataset.count)||4,i=[2,4,6,8].includes(o)?o:4;r.setState({tabooPlayerCount:i})}else if(s==="start-taboo-local"){const o=a.tabooPlayerCount||4,i=[2,4,6,8].includes(o)?o:4,p=Array.from({length:i},(d,y)=>q(`local-${y}`,a.localNames[y]||`لاعب ${y+1}`,y,y===0));r.setState({isTaboo:!0,isMostLikely:!1,isDaily:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,showTabooGate:!1,players:p,playMode:"local",role:"host",myId:p[0].id}),Zt()}else if(s==="create-taboo-online")await Le({isTaboo:!0});else if(s==="start-taboo-online"||s==="taboo-replay")Zt();else if(s==="taboo-begin-turn")vo();else if(s==="taboo-act")Es(t.dataset.kind);else if(s==="taboo-next-turn")wo();else if(s==="buzz-claim"){const o=t.dataset.player||a.myId;a.playMode==="online"?M.sendToServer("BUZZ_CLAIM",{roundIndex:a.currentIndex}):r.claimBuzzerLocal(o)&&h.buzzer()}else if(s==="buzz-answer"){const o=t.dataset.value;a.playMode==="online"?(h.lockIn(),M.sendToServer("BUZZ_ANSWER",{value:o,roundIndex:a.currentIndex})):(h.lockIn(),r.submitBuzzerLocal(a.buzzerHolder,o).resolved?ft():(h.mismatch(),D("إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔","error")))}else if(s==="transfer-host"){if(a.role!=="host"||a.playMode!=="online")return;const o=t.dataset.player;if(!o)return;h.pop(),M.sendToServer("TRANSFER_HOST",{targetId:o})}else if(s==="select-vip-mode"){h.tap();const o=t.dataset.mode==="compat"?"compat":"classic";r.setState({vipMode:o}),a.screen==="lobby"&&a.role==="host"&&j()}else if(s==="remove-vip-custom-q"){const o=Number(t.dataset.index),i=(a.vipCustomQuestions||[]).filter((p,d)=>d!==o);r.setState({vipCustomQuestions:i}),h.tap()}else if(s==="open-vip-wheel")h.tap(),r.setState({showVipWheel:!0});else if(s==="close-vip-wheel"||s==="close-vip-wheel-bg"&&e.target===t)Ue(),r.setState({showVipWheel:!1,vipWheelState:{...a.vipWheelState||{},spinning:!1}});else if(s==="spin-vip-wheel")Mo();else if(s==="install-pwa"){if(Ae){Ae.prompt();try{await Ae.userChoice}catch{}Ae=null,r.setState({canInstallPwa:!1})}}else if(s==="brand-home"&&a.screen!=="home"){if(a.screen==="play"&&!window.confirm("هل تريد الخروج من الجولة الحالية؟"))return;os()}else if(s==="set-play-mode")h.tap(),r.setState({playMode:t.dataset.mode,errorMsg:""});else if(s==="select-max-players"){h.tap();const o=Number(t.dataset.count);r.setState({maxPlayers:o}),a.screen==="lobby"&&a.role==="host"&&j()}else if(s==="select-local-count")h.tap(),r.setState({localPlayerCount:Number(t.dataset.count)});else if(s==="toggle-cat"){h.tap();const o=t.dataset.cat;let i=[...a.selectedCats];o==="all"?i=["all"]:(i=i.filter(p=>p!=="all"),i.includes(o)?i=i.filter(p=>p!==o):i.push(o),i.length===0&&(i=["all"])),r.setState({selectedCats:i}),a.screen==="lobby"&&a.role==="host"&&j()}else if(s==="select-game-mode"){h.tap();const o=["classic","teams","survival","buzzer"].includes(t.dataset.mode)?t.dataset.mode:"classic";r.setState({gameMode:o}),a.screen==="lobby"&&a.role==="host"&&j()}else if(s==="toggle-player-team"){if(a.role!=="host")return;h.tap(),r.togglePlayerTeam(t.dataset.player),a.screen==="lobby"&&j()}else if(s==="use-lifeline"){const o=t.dataset.kind;if(a.playMode==="online"&&M.serverAuthority){h.tap(),M.sendToServer("USE_LIFELINE",{kind:o,roundIndex:a.currentIndex});return}const i=r.activePlayerId;if(!r.useLifeline(i,o))return;if(h.lifeline(),a.playMode==="online"){if(a.role==="guest")M.sendToHost("USE_LIFELINE",{kind:o,roundIndex:a.currentIndex});else if(o==="time"){const d=a.players.find(y=>y.id===a.myId);M.broadcast("EXTEND_TIME",{roundIndex:a.currentIndex,addedSec:10,byName:(d==null?void 0:d.name)||"القائد"})}}o==="fifty"?D("50:50 — تم حذف إجابتين خاطئتين!","gold"):o==="time"?D("+10 ثوانٍ إضافية للتفكير!","gold"):o==="double"&&D("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold")}else if(s==="share-winner-card"){h.pop();const o=r.getRankedPlayers(),i=a.gameMode==="teams"&&!a.isVip?r.getTeamScores():null,p=await go(a,o,i);p==="downloaded"?D("تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!","gold"):p==="shared"&&D("تمت مشاركة بطاقة الفوز بنجاح!","gold")}else if(s==="open-spy-gate")h.tap(),r.setState({showSpyGate:!0,errorMsg:""});else if(s==="close-spy-gate"||s==="close-spy-gate-bg"&&e.target===t)r.setState({showSpyGate:!1});else if(s==="set-spy-gate-mode")h.tap(),r.setState({spyGateMode:t.dataset.mode});else if(s==="select-spy-cat")h.tap(),r.setState({spyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="select-spy-duration")h.tap(),r.setState({spyDurationSec:Number(t.dataset.seconds)||180}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="select-spy-count")h.tap(),r.setState({spyPlayerCount:Number(t.dataset.count)||4});else if(s==="start-spy-local"){h.joined();const o=Math.min(8,Math.max(3,a.spyPlayerCount||4)),i=Array.from({length:o},(p,d)=>q(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));r.setState({..._e,isSpy:!0,gameMode:"classic",showSpyGate:!1,players:i,playMode:"local",role:"host",myId:i[0].id}),qt()}else if(s==="create-spy-room")await Le({isSpy:!0});else if(s==="start-spy-online")h.joined(),es();else if(s==="spy-show-card")h.tap(),a.spyState&&r.setState({spyState:{...a.spyState,cardVisible:!0}});else if(s==="spy-next-card"){h.tap();const o=a.spyState;if(!o)return;o.revealIdx+1<a.players.length?r.setState({spyState:{...o,revealIdx:o.revealIdx+1,cardVisible:!1}}):(r.setState({spyState:{...o,phase:"discuss",cardVisible:!1,startedAt:Date.now(),timeLeft:o.durationSec||180}}),_t())}else if(s==="spy-toggle-my-card")h.tap(),a.spyState&&r.setState({spyState:{...a.spyState,cardVisible:!a.spyState.cardVisible}});else if(s==="spy-start-vote")h.pop(),Is();else if(s==="spy-cast-vote")Ls(a.myId,t.dataset.target);else if(s==="spy-finish-vote")h.pop(),Vt();else if(s==="spy-guess-word")As(a.myId,t.dataset.word);else if(s==="spy-rematch")h.joined(),a.playMode==="local"?qt():es();else if(s==="select-difficulty"){h.tap();const o=["all","easy","medium","hard"].includes(t.dataset.difficulty)?t.dataset.difficulty:"all";r.setState({difficulty:o}),a.screen==="lobby"&&a.role==="host"&&j()}else if(s==="select-timer"){h.tap();const o=Number(t.dataset.seconds),i=o===0||[10,15,20,30,45].includes(o)?o:0;r.setState({customTimerSec:i}),a.screen==="lobby"&&a.role==="host"&&j()}else if(s==="select-rounds")h.tap(),r.setState({roundCount:Number(t.dataset.rounds)}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="reset-memory")h.tap(),Me.reset(),D("تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!","gold"),ut();else if(s==="create-room")await Le();else if(s==="join-room")await Co();else if(s==="copy-link")h.tap(),Qt(),await st(Fe(a.roomCode),"تم نسخ رابط دعوة شلتنا!");else if(s==="copy-code")h.tap(),Qt(),await st(a.roomCode,`تم نسخ الكود ${a.roomCode}`);else if(s==="share-whatsapp"){h.tap();const o=a.isSpy?`تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة: ${a.roomCode}
${Fe(a.roomCode)}`:a.isKids?`تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة: ${a.roomCode}
${Fe(a.roomCode)}`:a.isEnglish?`Join our English Trivia challenge on Shillatna! Room code: ${a.roomCode}
${Fe(a.roomCode)}`:`تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة: ${a.roomCode}
${Fe(a.roomCode)}`;window.open(`https://wa.me/?text=${encodeURIComponent(o)}`,"_blank","noopener")}else if(s==="start-local"){h.joined();const o=Math.max(2,a.localPlayerCount||2),i=Array.from({length:o},(p,d)=>q(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));r.setState({isKids:!1,isEnglish:!1,isVip:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,localPlayerCount:o,players:i,playMode:"local",role:"host",myId:i[0].id}),r.startMatch(),ie()}else if(s==="open-kids-gate")h.tap(),r.setState({showKidsGate:!0,difficulty:"all",customTimerSec:0,errorMsg:""});else if(s==="close-kids-gate"||s==="close-kids-gate-bg"&&e.target===t)r.setState({showKidsGate:!1});else if(s==="set-kids-gate-mode")h.tap(),r.setState({kidsGateMode:t.dataset.mode});else if(s==="select-kids-cat")h.tap(),r.setState({kidsCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="select-kids-count")h.tap(),r.setState({kidsPlayerCount:Math.min(4,Math.max(1,Number(t.dataset.count)||1))});else if(s==="start-kids-local"){h.joined();const o=Math.min(4,Math.max(1,a.kidsPlayerCount||1)),i=Array.from({length:o},(p,d)=>q(`local-${d}`,a.localNames[d]||`بطل ${d+1}`,d,d===0));r.setState({..._e,isKids:!0,gameMode:"classic",showKidsGate:!1,players:i,playMode:"local",role:"host",myId:i[0].id}),r.startMatch(),ie()}else if(s==="create-kids-room")await Le({isKids:!0});else if(s==="open-eng-gate")h.tap(),qe(),r.setState({showEnglishGate:!0,errorMsg:""});else if(s==="close-eng-gate"||s==="close-eng-gate-bg"&&e.target===t)r.setState({showEnglishGate:!1});else if(s==="set-eng-gate-mode")h.tap(),r.setState({engGateMode:t.dataset.mode});else if(s==="select-eng-cat")h.tap(),r.setState({engCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="start-eng-local"){h.joined(),await qe();const o=Math.min(4,Math.max(1,a.localPlayerCount||1)),i=Array.from({length:o},(p,d)=>q(`local-${d}`,a.localNames[d]||`Player ${d+1}`,d,d===0));r.setState({..._e,isEnglish:!0,gameMode:"classic",showEnglishGate:!1,players:i,playMode:"local",role:"host",myId:i[0].id}),r.startMatch(),ie()}else if(s==="create-eng-room")qe(),await Le({isEnglish:!0});else if(s==="start-online"||s==="rematch"){if(h.joined(),a.isEnglish&&await qe(),s==="rematch"&&a.playMode==="online"&&a.role==="host"&&(a.spectators||[]).length>0){const i=[...a.players],p=[];for(const d of a.spectators)if(i.length<a.maxPlayers&&!i.some(y=>y.id===d.id)){const y=a.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null;i.push(q(d.id,d.name,i.length,!1,y))}else p.push(d);r.setState({players:i,spectators:p})}if(a.playMode==="online"&&M.serverAuthority){const i=r.buildDeckForCurrentSettings();M.sendToServer("START_MATCH",{deck:i,players:r.state.players,gameMode:a.gameMode,customTimerSec:a.customTimerSec,isVip:a.isVip,isCompat:a.isVip&&a.vipMode==="compat",isKids:a.isKids,isEnglish:a.isEnglish,isMostLikely:a.isMostLikely});return}const o=r.startMatch();a.playMode==="online"&&M.broadcast("START_MATCH",{deck:o,players:r.state.players}),ie()}else if(s==="pick-answer")Vs(t.dataset.value);else if(s==="force-reveal")a.playMode==="online"&&a.role==="host"&&a.phase==="question"&&(h.tap(),M.serverAuthority?M.sendToServer("FORCE_REVEAL",{}):bt());else if(s==="unlock-pass"){h.tap();const o=r.currentQuestion,i=r.getQuestionTime(o);r.setState({phase:"question",roundStartedAt:Date.now(),roundDurationSec:i,timeLeft:i}),ie()}else if(s==="vote-open"){const o=t.dataset.target,i=a.playMode==="local"?(n=a.players[0])==null?void 0:n.id:a.myId;if(a.playMode==="online"&&M.serverAuthority){M.sendToServer("OPEN_VOTE",{targetId:o});return}a.playMode==="online"&&a.role==="guest"?M.sendToHost("OPEN_VOTE",{targetId:o}):r.voteBestOpenAnswer(i,o)&&(h.match(),J(22),a.playMode==="online"&&M.broadcast("OPEN_VOTE_SYNC",{openVotes:r.state.openVotes,players:r.state.players}))}else if(s==="next-round"){if(a.phase!=="reveal"||kt)return;if(kt=!0,setTimeout(()=>{kt=!1},350),h.tap(),a.playMode==="online"&&M.serverAuthority){const d=a.currentIndex+1>=a.deck.length&&r.needsTieBreaker()?r.buildTieBreakerQuestion():null;M.sendToServer("NEXT_ROUND",{tieBreakerQuestion:d});return}const{continued:o,tieBreaker:i}=r.nextRound();a.playMode==="online"&&M.broadcast("NEXT_ROUND",{tieBreakerQuestion:i||null}),o?(i&&D("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),ie()):(re(),h.fanfare(),J(60))}else if(s==="send-reaction"){const o=Date.now();if(o-ts<650)return;ts=o;const i=t.dataset.reaction,p=a.players.find(y=>y.id===a.myId),d=a.playMode==="online"&&(p==null?void 0:p.name)||"";h.pop(),nt(i,d),a.playMode==="online"&&(a.role==="host"?M.broadcast("REACTION",{reactionId:i,senderName:d}):M.sendToHost("REACTION",{reactionId:i,senderName:d}))}else if(s==="open-custom-modal")h.tap(),r.setState({showCustomModal:!0});else if(s==="close-custom-modal"||s==="close-custom-modal-bg"&&e.target===t)r.setState({showCustomModal:!1});else if(s==="open-vip-gate")h.tap(),r.setState({showVipGate:!0,vipGateError:""});else if(s==="close-vip-gate"||s==="close-vip-gate-bg"&&e.target===t)r.setState({showVipGate:!1,vipGateError:""});else if(s==="close-vip-invite"||s==="close-vip-invite-bg"&&e.target===t){try{window.history.replaceState({},"",window.location.pathname)}catch{}r.setState({pendingVipInvite:"",vipGateError:""})}else if(s==="set-vip-gate-mode")h.tap(),r.setState({vipGateMode:t.dataset.mode,vipGateError:""});else if(s==="select-vip-vibe")h.tap(),r.setState({vipVibe:t.dataset.vibe}),a.screen==="lobby"&&a.role==="host"&&j();else if(s==="copy-vip-link")h.tap(),await st(as(a.vipInviteKey),"تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!");else if(s==="share-vip-whatsapp"){h.tap();const o=`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:
${as(a.vipInviteKey)}`;window.open(`https://wa.me/?text=${encodeURIComponent(o)}`,"_blank","noopener")}else s==="back-lobby"?(re(),le(),ke(),Ue(),r.setState({screen:"lobby",showVipWheel:!1}),j()):(s==="leave-room"||s==="back-home")&&os()});async function Le({isKids:e=!1,isEnglish:t=!1,isSpy:s=!1,isMostLikely:a=!1,isTaboo:n=!1}={}){if(r.state.connecting)return;h.tap();const o=(r.state.myName||"").trim()||(e?"البطل":t?"Host":"القائد"),i=q("host",o,0,!0);r.setState({playMode:"online",role:"host",myId:"host",myName:o,isKids:e,isEnglish:t,isSpy:s,isMostLikely:a,isTaboo:n,isDaily:!1,isVip:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,spyState:null,tabooState:null,players:[i],connecting:!0,errorMsg:""});try{const{code:p}=await M.createRoom();r.setState({screen:"lobby",roomCode:p,connected:!0,connecting:!1}),D(s?`غرفة الجاسوس مفتوحة بالكود #${p}`:n?`غرفة الكلمة الممنوعة مفتوحة بالكود #${p}`:a?`غرفة «مين فينا؟» مفتوحة بالكود #${p}`:e?`غرفة الأطفال مفتوحة بالكود #${p}`:t?`غرفة English Trivia مفتوحة بالكود #${p}`:`غرفة شلتنا مفتوحة بالكود #${p}`,"gold")}catch(p){r.setState({isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,connecting:!1,errorMsg:p.message})}}function Mo(){const e=r.state,t=e.vipWheelState||{};if(t.spinning)return;const s=Math.floor(Math.random()*at.length),a=at[s],n=360/at.length,o=360-(s*n+n/2),p=Math.ceil((t.angle||0)/360)*360+1440+o+(Math.random()*16-8),d=new Set(t.usedKeys||[]),y=oa(a.id,d);d.add(y.key);const m=e.players.length?e.players:[{name:e.myName||"أنت"}],w=m[Math.floor(Math.random()*m.length)].name,I={spinning:!0,angle:p,targetPlayer:w,segment:a,prompt:y.text,usedKeys:[...d]};r.setState({vipWheelState:I}),e.playMode==="online"&&e.role==="host"&&M.broadcast("VIP_WHEEL_SPIN",I),Ue();let g=0;De=setInterval(()=>{h.wheelTick(),g+=1,g>=12&&(clearInterval(De),De=null)},240),ct=setTimeout(()=>{if(Ue(),!r.state.showVipWheel||!r.state.isVip)return;const c={...I,spinning:!1};r.setState({vipWheelState:c}),r.state.playMode==="online"&&r.state.role==="host"&&M.broadcast("VIP_WHEEL_SPIN",c),h.match(),J(30)},3450)}async function Co(){if(r.state.connecting)return;gt(),h.tap();const e=(r.state.myName||"").trim()||"صديق";r.setState({..._e,playMode:"online",role:"guest",gameMode:"classic",myName:e,connecting:!0,errorMsg:""});try{const{code:t,peerId:s}=await M.joinRoom(xe.trim());r.setState({screen:"lobby",myId:s,roomCode:t,connected:!0,connecting:!1})}catch(t){r.setState({role:"host",connecting:!1,errorMsg:t.message})}}function Vs(e){const t=r.state;if(t.phase==="question"){if(h.lockIn(),t.playMode==="local"){const s=r.activePlayerId;r.recordAnswer(s,e),Os();return}if(t.answers[t.myId]===void 0){if(M.serverAuthority){if(!M.sendToServer("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){D("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}r.recordAnswer(t.myId,e);return}if(t.role==="guest"){if(!M.sendToHost("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){D("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}r.recordAnswer(t.myId,e)}else{const s=r.recordAnswer(t.myId,e);M.broadcast("ANSWER_COUNT",{roundIndex:t.currentIndex,answeredIds:Object.keys(s)}),r.allPlayersAnswered(s)&&bt()}}}}function Os(){const e=r.state,t=r.getNextAliveLocalIndex(e.localTurnIndex+1);t>=0&&t<e.players.length?(re(),r.setState({phase:"pass",localTurnIndex:t,fiftyEliminated:[]})):ft()}async function To(e,t){if(r.state.connecting)return;h.tap(),e&&(r.state.myName=e,localStorage.setItem(`${ae}name`,e)),r.setState({connecting:!0,vipGateError:""});let s;try{s=await An(t)}catch(o){h.mismatch(),r.setState({connecting:!1,vipGateError:o.message});return}ia(s.questions),_s();const a=e||s.slot.label;if(localStorage.setItem(`${ae}name`,a),r.state.vipGateMode==="local"){Mt(s.hostToken),h.joined();const o=q("local-0",a,0,!0,s.slot),i=q("local-1",r.state.localNames[1]||"الشريك",1,!1);r.setState({..._e,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:"",vipInviteKey:"",myName:a,playMode:"local",role:"host",myId:o.id,players:[o,i],connecting:!1,showVipGate:!1,vipGateError:""}),r.startMatch(),ie();return}const n=q("host",a,0,!0,s.slot);r.setState({..._e,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:s.hostToken,vipInviteKey:s.inviteKey,myName:a,playMode:"online",role:"host",myId:"host",players:[n],maxPlayers:8,connecting:!0,vipGateError:""});try{await M.createVipRoomWithKey(s.inviteKey,s.hostToken),Ds(),r.setState({screen:"lobby",roomCode:"VIP",connected:!0,connecting:!1,showVipGate:!1}),D("غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!","gold")}catch(o){Mt(s.hostToken),ms(),r.setState({isVip:!1,vipHostToken:"",vipInviteKey:"",connecting:!1,vipGateError:o.message})}}async function Eo(e){if(r.state.connecting)return;h.tap();const t=e||"ضيف",s=r.state.pendingVipInvite;localStorage.setItem(`${ae}name`,t),r.setState({isVip:!0,vipInviteKey:s,myName:t,playMode:"online",role:"guest",connecting:!0,vipGateError:""});try{const a=await Dn(s);pt=(a==null?void 0:a.guestToken)||"",_s();const n=await M.joinVipRoomByInvite(s);Ds(),r.setState({screen:"lobby",myId:n.peerId,roomCode:"VIP",connected:!0,connecting:!1,pendingVipInvite:""})}catch(a){r.setState({isVip:!1,vipInviteKey:"",connecting:!1,vipGateError:a.message})}}function os(){re(),le(),ke(),Et(),Ue(),pt="";const e=r.state,t=e.playMode==="online"&&e.role==="host"&&!e.isVip&&e.players.length>1;e.isVip&&e.role==="host"&&e.vipHostToken&&Mt(e.vipHostToken),ms(),M.destroy(!t,t),xe="";try{window.history.replaceState({},"",window.location.pathname)}catch{}r.setState({screen:"home",roomCode:"",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,showDailyModal:!1,spyState:null,tabooState:null,fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",players:[],connected:!1,connecting:!1,errorMsg:"",showCustomModal:!1,showVipGate:!1,vipGateError:""})}window.addEventListener("beforeunload",()=>{M.destroy(!1)});async function st(e,t){try{await navigator.clipboard.writeText(e),D(t,"gold")}catch{D("انسخ الكود يدوياً: "+e)}}xe&&(r.state.roomCode=xe);const is=(Ot.get("vipRoom")||"").trim();is?r.state.pendingVipInvite=is:Ot.get("vip")==="1"&&(r.state.showVipGate=!0);ut();la();
