import{g as _}from"./vendor-gsap-DdEiTQuA.js";import{S as Ia,R as Ea,a as za,C as Aa,O as La,B as _a,b as me,W as xt,c as Da,d as Pa,e as Oa,f as Ss,g as ks,h as $s,i as Ms,j as Va,k as Ra,A as Ws,l as Us,T as Ba,M as Ys,s as We,K as Qs,E as Xs,m as Na,D as Ha,n as Ga,V as zt,o as Fa,p as ja,q as Ka,r as qs,t as Wa,u as Zs,v as Cs,w as Ua,x as Js,y as Ya,I as Qa,z as Mt,F as Xa,G as qa,H as ea,J as Ts}from"./game-decks-BnFwZX1V.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();const ta=`${me}daily_challenge_v1`;function Ht(){const e=new Date,t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function Za(){const e=new Date(Date.now()-864e5),t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function Ja(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function en(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Is(e,t){const s=[...e];for(let a=s.length-1;a>0;a--){const n=Math.floor(t()*(a+1));[s[a],s[n]]=[s[n],s[a]]}return s}function tn(e=Ht()){const t=[..._a.map(l=>({type:"trivia",...l})),...Ia,...Ea,...za,...Aa,...La].filter(l=>l.type==="trivia"&&Array.isArray(l.options)&&l.options.length===4&&l.answer),s=new Set,a=[];for(const l of t)s.has(l.id)||(s.add(l.id),a.push(l));const n=en(Ja(`shillatna-daily-${e}`));return Is(a,n).slice(0,10).map((l,d)=>({...l,id:`daily-${e}-${d}`,options:Is(l.options,n),wildcard:d===9?"double":null,isDaily:!0}))}function ot(){try{const e=JSON.parse(localStorage.getItem(ta)||"null");if(e&&typeof e=="object")return{currentStreak:Number(e.currentStreak||0),bestStreak:Number(e.bestStreak||0),lastCompleted:String(e.lastCompleted||""),results:e.results&&typeof e.results=="object"?e.results:{}}}catch{}return{currentStreak:0,bestStreak:0,lastCompleted:"",results:{}}}function os(){const e=ot(),t=Ht();return e.results[t]||null}function sn(e,t){return Math.min(99,Math.max(8,Math.round(e/10*78+Math.min(20,t/85))))}function an({score:e,correctCount:t,total:s,pattern:a}){const n=ot(),o=Ht(),l=Za();n.lastCompleted!==o&&(n.currentStreak=n.lastCompleted===l?n.currentStreak+1:1,n.bestStreak=Math.max(n.bestStreak,n.currentStreak),n.lastCompleted=o);const d=sn(t,e),p={dateKey:o,score:e,correctCount:t,total:s,pattern:a,percentile:d,completedAt:Date.now()};n.results[o]=p;const u=Object.keys(n.results).sort();if(u.length>30)for(const m of u.slice(0,u.length-30))delete n.results[m];try{localStorage.setItem(ta,JSON.stringify(n))}catch{}return{state:n,entry:p}}function nn(e,t=1){const s=(e.pattern||[]).map(a=>a?"🟩":"🟥").join("");return`🔥 تحدي اليوم في شلتنا (${e.dateKey})
${s}
النتيجة: ${e.correctCount}/${e.total} (${e.score} نقطة) — أعلى من ${e.percentile}% من اللاعبين!
سلسلة الأيام: ${t} 🔥
تحدّاني الآن: https://akanatry.github.io/nabd-game/`}const Rt=[{id:"obsidian",name:"أوبسيديان سوداوي",swatch:"#E11D48",bg:"#08080B",desc:"الطابع الليلي القرمزي الفاخر"},{id:"emerald",name:"الزمردي الملكي",swatch:"#10B981",bg:"#06110E",desc:"أخضر زمردي عميق مع لمسات ذهبية"},{id:"neon",name:"النيون الليلي",swatch:"#38BDF8",bg:"#070917",desc:"إضاءة سايبر سماوية وبنفسجية"},{id:"daylight",name:"النهاري الهادئ",swatch:"#D97706",bg:"#F6F4EF",desc:"وضع فاتح مريح للأطفال والنهار"}],sa=`${me}theme`;function aa(){try{const e=localStorage.getItem(sa);if(Rt.some(t=>t.id===e))return e}catch{}return"obsidian"}function na(e){const t=Rt.some(s=>s.id===e)?e:"obsidian";document.documentElement.dataset.theme=t;try{localStorage.setItem(sa,t);const s=document.querySelector('meta[name="theme-color"]'),a=Rt.find(n=>n.id===t);s&&a&&s.setAttribute("content",a.bg)}catch{}return t}function on(){return na(aa())}const oa=`${me}player_stats_v1`,Ze=[{id:"rookie",title:"مبتدئ الشلة",minXp:0,color:"#94A3B8"},{id:"rising",title:"نجم صاعد",minXp:250,color:"#38BDF8"},{id:"pro",title:"محترف التحدي",minXp:700,color:"#10B981"},{id:"expert",title:"خبير السهرات",minXp:1500,color:"#A855F7"},{id:"master",title:"عبقري الشلة",minXp:3e3,color:"#F59E0B"},{id:"legend",title:"أسطورة شلتنا",minXp:5500,color:"#F43F5E"}],ts=[{id:"first_win",title:"أول انتصار",desc:"حقق الفوز في أول جلسة لك",icon:"trophy"},{id:"sniper",title:"القنّاص",desc:"أجب بشكل صحيح 100% في جلسة",icon:"target"},{id:"streak_5",title:"سلسلة نارية",desc:"حقق 5 إجابات صحيحة متتالية",icon:"flame"},{id:"buzzer_ace",title:"أسرع جرس",desc:"اكسب جولة في طور الجرس السريع",icon:"bell"},{id:"survival_king",title:"الناجي الأخير",desc:"فُز في طور البقاء (3 قلوب)",icon:"heart"},{id:"daily_hero",title:"بطل اليوم",desc:"أكمل تحدي اليوم العالمي",icon:"calendar"},{id:"spy_hunter",title:"كاشف الجاسوس",desc:"العب جولة في لعبة الجاسوس",icon:"eye"},{id:"veteran",title:"عميد الشلة",desc:"العب 10 جلسات مكتملة",icon:"crown"}];function Es(){return{xp:0,matches:0,wins:0,totalCorrect:0,totalQuestions:0,bestStreak:0,bestScore:0,catCorrect:{},unlocked:[],lastUpdated:0}}function ia(){try{const e=JSON.parse(localStorage.getItem(oa)||"null");if(e&&typeof e=="object")return{...Es(),...e}}catch{}return Es()}function rn(e){try{localStorage.setItem(oa,JSON.stringify({...e,lastUpdated:Date.now()}))}catch{}}function ln(e=0){let t=Ze[0],s=Ze[1]||null;for(let n=0;n<Ze.length;n++)e>=Ze[n].minXp&&(t=Ze[n],s=Ze[n+1]||null);const a=s?Math.min(100,Math.round((e-t.minXp)/(s.minXp-t.minXp)*100)):100;return{current:t,next:s,progress:a}}function cn(e={}){let t=null,s=0;for(const[a,n]of Object.entries(e))n>s&&(s=n,t=a);return t}function is({won:e=!1,score:t=0,correctCount:s=0,totalQuestions:a=0,bestStreak:n=0,gameMode:o="classic",isDaily:l=!1,isSpy:d=!1,history:p=[],myId:u=""}){var f,r;const m=ia();m.matches+=1,e&&(m.wins+=1),m.totalCorrect+=Math.max(0,s),m.totalQuestions+=Math.max(0,a),m.bestStreak=Math.max(m.bestStreak,n||0),m.bestScore=Math.max(m.bestScore,t||0);const v=(e?120:50)+s*20+(l?60:0);if(m.xp+=v,Array.isArray(p))for(const z of p)z!=null&&z.cat&&((r=(f=z==null?void 0:z.perPlayer)==null?void 0:f[u])!=null&&r.won)&&(m.catCorrect[z.cat]=(m.catCorrect[z.cat]||0)+1);const S=new Set(m.unlocked||[]),E=[],w=z=>{if(!S.has(z)){S.add(z);const L=ts.find(R=>R.id===z);L&&E.push(L)}},c=Array.isArray(p)?p.filter(z=>(z==null?void 0:z.type)==="trivia").length:a;return e&&w("first_win"),c>=5&&s>=c&&w("sniper"),m.bestStreak>=5&&w("streak_5"),o==="buzzer"&&s>=1&&w("buzzer_ace"),o==="survival"&&e&&w("survival_king"),l&&w("daily_hero"),d&&w("spy_hunter"),m.matches>=10&&w("veteran"),m.unlocked=[...S],rn(m),{stats:m,earnedXp:v,newlyUnlocked:E}}const zs=["#F43F5E","#F59E0B","#10B981","#38BDF8","#A855F7","#FB7185","#FACC15","#2DD4BF","#818CF8","#FB923C"],dn={trivia:15,who:14,poll:15,open:35};function ce(e,t,s,a=!1,n=null){return{id:e,name:(t||(n==null?void 0:n.label)||`لاعب ${s+1}`).trim().slice(0,18),color:(n==null?void 0:n.color)||zs[s%zs.length],isHost:a,team:s%2===0?"red":"gold",hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},vipSlotId:(n==null?void 0:n.id)||null,vipLabel:(n==null?void 0:n.label)||null,score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0}}function pn(e){const t=["أحمد","سارة","خالد","نور","فهد","ريم","عمر","ليان"];try{const s=JSON.parse(localStorage.getItem(`${me}local_names`)||"[]");if(Array.isArray(s)&&s.length)return Array.from({length:e},(a,n)=>s[n]||t[n]||`لاعب ${n+1}`)}catch{}return Array.from({length:e},(s,a)=>t[a]||`لاعب ${a+1}`)}function un(){return{screen:"home",playMode:"online",role:"host",myId:"host",roomCode:"",connected:!1,connecting:!1,errorMsg:"",myName:localStorage.getItem(`${me}name`)||"",maxPlayers:6,localPlayerCount:3,localNames:pn(8),selectedCats:["all"],gameMode:"classic",difficulty:"all",customTimerSec:0,roundCount:10,isMostLikely:!1,mostLikelyCat:"ml_all",showMostLikelyGate:!1,mlGateMode:"local",isTaboo:!1,tabooCat:"tb_all",tabooDurationSec:60,tabooPlayerCount:4,showTabooGate:!1,tabooGateMode:"local",tabooState:null,isDaily:!1,dailyResult:null,showDailyModal:!1,isSpy:!1,spyCat:"spy_all",spyDurationSec:180,spyPlayerCount:4,showSpyGate:!1,spyGateMode:"local",spyState:null,isKids:!1,kidsCat:"kids_all",kidsPlayerCount:1,showKidsGate:!1,kidsGateMode:"local",isEnglish:!1,engCat:"en_all",showEnglishGate:!1,engGateMode:"local",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,vipWheelState:{spinning:!1,angle:0,targetPlayer:null,segment:null,prompt:"",usedKeys:[]},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",vipVibe:"vip_all",showVipGate:!1,vipGateError:"",vipGateMode:"online",isSpectator:!1,spectators:[],players:[],deck:[],currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:0,roundDurationSec:15,timeLeft:15,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,showCustomModal:!1,showSettingsModal:!1,settingsTab:"theme",showThemeModal:!1,showStatsModal:!1,activeTheme:aa(),canInstallPwa:!1}}class yn{constructor(){this.state=un(),this.listeners=new Set}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}setState(t){this.state={...this.state,...t};for(const s of this.listeners)s(this.state)}get currentQuestion(){return this.state.deck[this.state.currentIndex]||null}get activePlayerId(){var t;return this.state.playMode==="local"?((t=this.state.players[this.state.localTurnIndex])==null?void 0:t.id)||null:this.state.myId}getQuestionTime(t){var s;return t?this.state.customTimerSec>0?t.type==="open"?Math.max(this.state.customTimerSec,25):this.state.customTimerSec:this.state.gameMode==="buzzer"&&t.type==="trivia"?16:this.state.isKids||t.cat==="kids"?22:this.state.isEnglish||t.cat==="english"?18:t.wildcard&&((s=xt[t.wildcard])!=null&&s.timeOverride)?xt[t.wildcard].timeOverride:dn[t.type]||15:this.state.customTimerSec||15}getOptionsForQuestion(t){return t?t.type==="who"?this.state.players.map(s=>({id:s.id,label:s.name})):(t.options||[]).map(s=>({id:s,label:s})):[]}resolveLabel(t,s){if(s==null||s==="")return"لم يجب";if(t.type==="who"){const a=this.state.players.find(n=>n.id===s);return a?a.name:String(s)}return String(s)}getRankedPlayers(){const t=this.state.gameMode==="survival"&&!this.state.isVip;return[...this.state.players].sort((s,a)=>t&&!!s.eliminated!=!!a.eliminated?s.eliminated?1:-1:a.score-s.score||(t?(a.hearts||0)-(s.hearts||0):0)||a.bestStreak-s.bestStreak)}getTeamScores(){let t=0,s=0;for(const a of this.state.players)a.team==="gold"?s+=a.score||0:t+=a.score||0;return{red:t,gold:s}}togglePlayerTeam(t){const s=this.state.players.map(a=>a.id===t?{...a,team:a.team==="gold"?"red":"gold"}:a);return this.setState({players:s}),s}getNextAliveLocalIndex(t=0){var s;for(let a=t;a<this.state.players.length;a++)if(!((s=this.state.players[a])!=null&&s.eliminated))return a;return-1}useLifeline(t,s){const a=this.currentQuestion,n=this.state.players.find(l=>l.id===t);if(!a||!n||n.eliminated||this.state.phase!=="question"||!n.lifelines||!n.lifelines[s])return null;const o=()=>this.state.players.map(l=>l.id===t?{...l,lifelines:{...l.lifelines,[s]:!1}}:l);if(s==="fifty"){if(a.type!=="trivia"||!Array.isArray(a.options)||a.options.length<4||this.state.fiftyEliminated.length>0)return null;const p=[...a.options.filter(u=>u!==a.answer)].sort(()=>Math.random()-.5).slice(0,2);return this.setState({players:o(),fiftyEliminated:p}),{kind:"fifty",eliminated:p}}return s==="time"?(this.setState({players:o(),roundDurationSec:this.state.roundDurationSec+10,timeLeft:this.state.timeLeft+10}),{kind:"time",addedSec:10}):s==="double"?this.state.personalDoubles[t]?null:(this.setState({players:o(),personalDoubles:{...this.state.personalDoubles,[t]:!0}}),{kind:"double"}):null}buildDeckForCurrentSettings(){if(this.state.isDaily)return tn();if(this.state.isMostLikely)return Da(this.state.mostLikelyCat,this.state.roundCount);if(this.state.isVip){let t=this.state.vipMode==="compat"?Pa(this.state.roundCount):Oa(this.state.vipVibe,this.state.roundCount,this.state.players.length);const s=Array.isArray(this.state.vipCustomQuestions)?this.state.vipCustomQuestions:[];if(s.length>0&&this.state.vipMode!=="compat"){const a=[...t];for(const n of s){const o=Math.floor(Math.random()*(a.length+1));a.splice(o,0,{...n,cat:"vip",art:n.art||"candle"})}t=a.slice(0,Math.max(this.state.roundCount,s.length))}return t}return this.state.isKids?Ss(this.state.kidsCat,this.state.roundCount,this.state.difficulty):this.state.isEnglish?ks(this.state.engCat,this.state.roundCount,this.state.difficulty):this.state.gameMode==="buzzer"?$s(this.state.roundCount,this.state.difficulty,Ms(),this.state.selectedCats):Va(this.state.selectedCats,this.state.roundCount,this.state.difficulty,this.state.players.length)}startMatch(t=null){const s=t||this.buildDeckForCurrentSettings(),a=this.state.players.map((l,d)=>({...l,team:l.team||(d%2===0?"red":"gold"),hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0})),n=s[0],o=this.getQuestionTime(n);return this.setState({screen:"play",players:a,deck:s,currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:Date.now(),roundDurationSec:o,timeLeft:o,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,errorMsg:""}),s}claimBuzzerLocal(t){const s=this.state;return s.phase!=="question"||s.gameMode!=="buzzer"||s.buzzerHolder||(s.buzzerLockedOut||[]).includes(t)||!s.players.find(n=>n.id===t&&!n.eliminated)?!1:(this.setState({buzzerHolder:t,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+7e3}),!0)}submitBuzzerLocal(t,s){const a=this.state,n=this.currentQuestion;if(!n||a.phase!=="question"||a.buzzerHolder!==t)return{resolved:!1,correct:!1};const o=Math.max(250,Date.now()-(a.roundStartedAt||Date.now())),l={...a.answers,[t]:{value:s,timeMs:o}};if(s&&s===n.answer)return this.setState({answers:l,buzzerWinner:t,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0}),{resolved:!0,correct:!0};const d={...a.buzzerPenalties,[t]:(a.buzzerPenalties[t]||0)+50},p=[...new Set([...a.buzzerLockedOut||[],t])],m=a.players.filter(S=>!S.eliminated).map(S=>S.id).every(S=>p.includes(S)),v=a.buzzerPausedAt?Math.max(0,Date.now()-a.buzzerPausedAt):0;return this.setState({answers:l,buzzerPenalties:d,buzzerLockedOut:p,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,roundStartedAt:(a.roundStartedAt||Date.now())+v}),{resolved:m,correct:!1}}recordAnswer(t,s,{silent:a=!1}={}){if(this.state.answers[t]!==void 0)return this.state.answers;const n=Math.max(250,Date.now()-(this.state.roundStartedAt||Date.now())),o={...this.state.answers,[t]:{value:s,timeMs:n}};return a?this.state={...this.state,answers:o}:this.setState({answers:o}),o}allPlayersAnswered(t=this.state.answers){const s=this.state.players.filter(a=>!a.eliminated);return s.length>0&&s.every(a=>t[a.id]!==void 0)}evaluateRound(){var c;const t=this.currentQuestion;if(!t)return null;const s=this.state.answers,a=t.wildcard&&xt[t.wildcard]?xt[t.wildcard].multiplier:1,n=Math.max(5e3,(this.state.roundDurationSec||this.getQuestionTime(t))*1e3),o=this.state.gameMode==="survival"&&!this.state.isVip,l=this.state.gameMode==="buzzer"&&t.type==="trivia",d=!!(t.isCompat||this.state.isVip&&this.state.vipMode==="compat");let p=null,u="";const m={};let v=!1;if(t.type==="trivia")if(p=t.answer,l&&this.state.buzzerWinner){const f=this.state.players.find(r=>r.id===this.state.buzzerWinner);u=`🔔 ${(f==null?void 0:f.name)||"بطل الجرس"} خطف الإجابة: ${t.answer}`}else u=`الإجابة الصحيحة: ${t.answer}`;else if(t.type==="who"||t.type==="poll"){for(const L of this.state.players){if(L.eliminated)continue;const R=(c=s[L.id])==null?void 0:c.value;R&&(m[R]=(m[R]||0)+1)}const f=Object.values(m),r=f.length?Math.max(...f):0,z=Object.keys(m).filter(L=>m[L]===r&&r>0);if(p=z,d){const L=Object.values(s).map(R=>R==null?void 0:R.value).filter(Boolean);v=L.length>=2&&new Set(L).size===1,u=v?`✨ تطابقت إجابتكما بالكامل! (${L[0]})`:"اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!"}else z.length===1?u=t.type==="who"?`الأغلبية اختارت: ${this.resolveLabel(t,z[0])}`:`إجماع الشلة: ${z[0]}`:z.length>1?u="تعادل في تصويت الشلة!":u="لم يصوّت أحد في الوقت!"}else u="صراحة الشلة — صوّتوا لأقوى إجابة!";const S={},E=this.state.players.map(f=>{var ze;if(f.eliminated)return S[f.id]={value:"",label:"مُقصى (مشاهد)",won:!1,earned:0,penalty:0,lostHeart:!1,eliminated:!0},f;const r=s[f.id],z=(r==null?void 0:r.value)??"";let L=!1,R=0,A=f.spotlightCount||0,k=!1;if(t.type==="trivia"){if(l){if(L=this.state.buzzerWinner===f.id,L){const we=Math.max(0,1-((r==null?void 0:r.timeMs)||n)/n);R=Math.round((220+Math.round(we*80))*a)}}else if(L=z===t.answer,L){const we=Math.max(0,1-(r.timeMs||n)/n),Re=Math.round(we*50),Ae=f.streak+1,F=Ae>=2?25*(Ae-1):0;R=Math.round((100+Re+F)*a),n-(r.timeMs||0)<=2500&&(k=!0)}}else t.type==="who"||t.type==="poll"?d?(L=v&&!!z,L&&(R=120)):(L=Array.isArray(p)&&p.includes(z),L&&(R=Math.round(100*a)),t.type==="who"&&Array.isArray(p)&&p.includes(f.id)&&(A+=1)):(L=!!z,L&&(R=50));const $=l&&((ze=this.state.buzzerPenalties)==null?void 0:ze[f.id])||0,g=this.state.personalDoubles[f.id]?2:1;R>0&&g>1&&(R*=g);let T=f.hearts??3,D=!1,C=!1;o&&t.type==="trivia"&&!L&&(T=Math.max(0,T-1),D=!0,T===0&&(C=!0));const O=L?f.streak+1:0,Z=Math.max(0,(f.score||0)+R-$);return S[f.id]={value:z,label:this.resolveLabel(t,z),won:L,earned:R,penalty:$,doubled:g>1&&R>0,lostHeart:D,eliminated:C},{...f,hearts:T,eliminated:C,score:Z,streak:O,bestStreak:Math.max(f.bestStreak||0,O),correctCount:(f.correctCount||0)+(t.type==="trivia"&&L?1:0),clutchCount:(f.clutchCount||0)+(k?1:0),totalSpeedMs:(f.totalSpeedMs||0)+(L&&(r!=null&&r.timeMs)?r.timeMs:0),speedSamples:(f.speedSamples||0)+(L&&(r!=null&&r.timeMs)?1:0),spotlightCount:A}}),w={question:t.text,type:t.type,cat:t.cat,wildcard:t.wildcard,winningKey:p,tally:m,compatMatched:v,headline:u,perPlayer:S};return this.setState({phase:"reveal",players:E,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,lastRoundResult:w,history:[...this.state.history,w]}),w}voteBestOpenAnswer(t,s){if(this.state.openVotes[t]||t===s)return!1;const a=this.state.players.map(n=>n.id===s?{...n,score:n.score+60,spotlightCount:n.spotlightCount+1}:n);return this.setState({openVotes:{...this.state.openVotes,[t]:s},players:a}),!0}injectCustomQuestion(t,s){const a=t.trim().slice(0,140);if(!a)return null;const n={id:`custom-${Date.now()}`,cat:"party",type:"open",text:a,placeholder:"اكتب ردك الصريح...",author:s||"",wildcard:null},o=[...this.state.deck],l=Math.min(this.state.currentIndex+1,o.length);return o.splice(l,0,n),this.setState({deck:o,showCustomModal:!1}),n}recordMatchCompletion(){var p,u;const t=this.state;if(t.statsRecorded||t.isSpectator)return null;const s=this.getRankedPlayers(),a=t.playMode==="local"?(p=t.players[0])==null?void 0:p.id:t.myId,n=t.players.find(m=>m.id===a)||s[0];if(!n)return null;let o=null;if(t.isDaily){const m=t.history.map(S=>{var E,w;return!!((w=(E=S==null?void 0:S.perPlayer)==null?void 0:E[a])!=null&&w.won)}),v=an({score:n.score||0,correctCount:n.correctCount||0,total:t.history.length||10,pattern:m});o={...v.entry,streak:v.state.currentStreak}}const l=((u=s[0])==null?void 0:u.id)===n.id,d=is({won:l,score:n.score||0,correctCount:n.correctCount||0,totalQuestions:t.history.length,bestStreak:n.bestStreak||0,gameMode:t.gameMode,isDaily:t.isDaily,isSpy:t.isSpy,history:t.history,myId:a});return this.state={...this.state,statsRecorded:!0,dailyResult:o||t.dailyResult,lastMatchRewards:d},d}needsTieBreaker(){if(this.state.isVip||this.state.isDaily||this.state.isMostLikely||this.state.players.length<2||this.state.tieBreakersUsed>=2)return!1;if(this.state.gameMode==="teams"){const{red:s,gold:a}=this.getTeamScores();return s===a}const t=this.getRankedPlayers();if(t.length<2)return!1;if(this.state.gameMode==="survival"){const s=t.filter(a=>!a.eliminated);return s.length<=1?!1:s[0].score===s[1].score&&s[0].hearts===s[1].hearts}return t[0].score===t[1].score}buildTieBreakerQuestion(){const s=(this.state.isKids?Ss(this.state.kidsCat,1,this.state.difficulty):this.state.isEnglish?ks(this.state.engCat,1,this.state.difficulty):$s(1,this.state.difficulty,Ms(),this.state.selectedCats))[0];return s?{...s,id:`tb-${Date.now()}-${s.id}`,wildcard:"lightning",isTieBreaker:!0}:null}nextRound(t=null){if(this.state.gameMode==="survival"&&!this.state.isVip&&this.state.players.length>=2&&this.state.players.filter(v=>!v.eliminated).length<=1)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};let a=this.state.deck,n=this.state.tieBreakersUsed,o=null;const l=this.state.currentIndex+1;if(t&&l>=a.length)a=[...a,t],n+=1,o=t;else if(l>=a.length&&this.needsTieBreaker()){const m=this.buildTieBreakerQuestion();m&&(a=[...a,m],n+=1,o=m)}if(l>=a.length)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};const d=a[l],p=this.getQuestionTime(d),u=this.getNextAliveLocalIndex(0);return this.setState({deck:a,tieBreakersUsed:n,currentIndex:l,phase:"question",localTurnIndex:u>=0?u:0,roundStartedAt:Date.now(),roundDurationSec:p,timeLeft:p,answers:{},openVotes:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},lastRoundResult:null}),{continued:!0,tieBreaker:o}}promoteSpectators(){const t=this.state;if(t.playMode!=="online"||t.role!=="host"||!(t.spectators||[]).length)return!1;const s=[...t.players],a=[];for(const n of t.spectators)if(s.length<t.maxPlayers&&!s.some(o=>o.id===n.id)){const o=t.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null;s.push(ce(n.id,n.name,s.length,!1,o))}else a.push(n);return s.length===t.players.length?!1:(this.setState({players:s,spectators:a}),!0)}}const i=new yn,hn=2e4,mn=1e4,fn=8;function bn(){return String(Math.floor(1e3+Math.random()*9e3))}function Ct(e){const t=typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(6))).map(s=>s.toString(16).padStart(2,"0")).join(""):Math.random().toString(36).slice(2,12);return`${e}-${t}`}function gn(){return typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(8))).map(e=>e.toString(16).padStart(2,"0")).join(""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}class vn{constructor(){this.ws=null,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0,this.guests=new Set,this.handlers={onHostGuestJoin:()=>{},onHostGuestLeave:()=>{},onGuestConnected:()=>{},onGuestDisconnected:()=>{},onReconnecting:()=>{},onReconnected:()=>{},onMessage:()=>{},onError:()=>{}},this._pingTimer=null,this._reconnectTimer=null,this._reconnectAttempts=0,this._intentionalClose=!1,this._outbox=[],this._boundWakeup=()=>this._handleWakeup(),typeof document<"u"&&document.addEventListener("visibilitychange",this._boundWakeup),typeof window<"u"&&window.addEventListener("online",this._boundWakeup)}setHandlers(t){this.handlers={...this.handlers,...t}}_clearTimers(){clearInterval(this._pingTimer),clearTimeout(this._reconnectTimer),this._pingTimer=null,this._reconnectTimer=null}_startHeartbeat(){clearInterval(this._pingTimer),this._pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send("PING")}catch{}},hn)}_stampEnvelope(t){return t._sys==="CLOSE_ROOM"||t._sys==="LEAVE"||t._sys==="LEAVE_KEEP_ROOM"?JSON.stringify(t):(this._seq+=1,JSON.stringify({...t,_seq:this._seq,_nonce:gn()}))}_flushOutbox(){if(!this.ws||this.ws.readyState!==WebSocket.OPEN||!this._outbox.length)return;const t=this._outbox.splice(0,this._outbox.length);for(let s=0;s<t.length;s++)try{this.ws.send(this._stampEnvelope(t[s]))}catch{this._outbox.unshift(...t.slice(s));break}}_handleWakeup(){if(!(typeof document<"u"&&document.visibilityState==="hidden")&&!(this._intentionalClose||!this.roomKey||!this.role)){if(this.ws&&this.ws.readyState===WebSocket.OPEN){try{this.ws.send("PING")}catch{}return}(!this.ws||this.ws.readyState===WebSocket.CLOSED)&&(clearTimeout(this._reconnectTimer),this._reconnectTimer=null,this._attemptReconnect())}}_buildUrl(t){const s=new URLSearchParams({roomKey:this.roomKey,role:this.role,peerId:this.myPeerId,create:t?"1":"0",isVip:this.isVip?"1":"0"});return this.isVip&&this.role==="host"&&this.vipHostToken&&s.set("hostToken",this.vipHostToken),!t&&this._sessionKey&&s.set("sessionKey",this._sessionKey),`${Ra}?${s.toString()}`}_openSocket(t){return new Promise((s,a)=>{let n=!1,o=null;const l=new WebSocket(this._buildUrl(t));this.ws=l,o=setTimeout(()=>{if(!n){n=!0;try{l.close(1e3,"TIMEOUT")}catch{}a(new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"))}},mn),l.addEventListener("open",()=>{this._seq=0,this._startHeartbeat()}),l.addEventListener("message",d=>{if(typeof d.data!="string"||d.data==="PONG")return;let p;try{p=JSON.parse(d.data)}catch{return}if(!(!p||typeof p!="object")){if(p._sys==="HOST_READY"){this.serverAuthority=!!p.serverAuthority,p.sessionKey&&(this._sessionKey=String(p.sessionKey)),n||(n=!0,clearTimeout(o),s({peerId:this.myPeerId})),Array.isArray(p.guestIds)&&(this.guests=new Set(p.guestIds)),this._flushOutbox();return}if(p._sys==="GUEST_READY"){this.serverAuthority=!!p.serverAuthority,p.sessionKey&&(this._sessionKey=String(p.sessionKey));const u=p.peerId||this.myPeerId;n||(n=!0,clearTimeout(o),s({peerId:u})),this._flushOutbox(),this.handlers.onGuestConnected(u);return}if(p._sys==="GUEST_JOIN"&&p.peerId){this.guests.add(p.peerId),this.handlers.onHostGuestJoin(p.peerId);return}if(p._sys==="GUEST_LEAVE"&&p.peerId){const u=p.intentional!==!1;u&&this.guests.delete(p.peerId),this.handlers.onHostGuestLeave(p.peerId,u);return}p.type&&this.handlers.onMessage({type:p.type,data:p.data},p.from||"host")}}),l.addEventListener("close",d=>{if(clearTimeout(o),this.ws===l&&(clearInterval(this._pingTimer),this._pingTimer=null),!n){if(n=!0,d.code===4009){const p=new Error("CODE_IN_USE");p.code=4009,a(p);return}if(d.code===4010){a(new Error("الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة"));return}if(d.code===4004){a(new Error(this.isVip?"رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة":"الغرفة غير موجودة أو أُغلقت — تأكد من الكود"));return}a(new Error("تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً"));return}if(!(this._intentionalClose||this.ws!==l)){if(d.code===4e3||d.code===4003||d.code===4004||d.code===4002){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&d.code!==4003?this.handlers.onGuestDisconnected("أُغلقت الغرفة من قِبل قائد الغرفة"):this.role==="host"&&this.handlers.onError(new Error(d.code===4002?"تم فتح الغرفة من جلسة أخرى":"انتهت جلسة الغرفة على الخادم"));return}this._scheduleReconnect()}}),l.addEventListener("error",()=>{})})}_scheduleReconnect(){if(this._intentionalClose||!this.roomKey||!this.role||this._reconnectTimer)return;if(this._reconnectAttempts>=fn){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected("انقطع الاتصال بالغرفة — تحقق من الإنترنت"):this.handlers.onError(new Error("انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت"));return}const t=Math.min(5e3,600*Math.pow(1.6,this._reconnectAttempts));this._reconnectAttempts+=1,this._reconnectAttempts===1&&this.handlers.onReconnecting(),this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=null,this._attemptReconnect()},t)}async _attemptReconnect(){var t,s;if(!(this._intentionalClose||!this.roomKey||!this.role))try{await this._openSocket(!1),this._reconnectAttempts=0,this.handlers.onReconnected()}catch(a){if((t=a==null?void 0:a.message)!=null&&t.includes("غير موجودة")||(s=a==null?void 0:a.message)!=null&&s.includes("أغلق")){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected(a.message):this.handlers.onError(a);return}this._scheduleReconnect()}}destroy(t=!0,s=!1){if(this._intentionalClose=!0,this._clearTimers(),this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.role==="host"&&s&&!this.isVip?this.ws.send(JSON.stringify({_sys:"LEAVE_KEEP_ROOM"})):this.role==="host"&&t?this.ws.send(JSON.stringify({_sys:"CLOSE_ROOM"})):this.role==="guest"&&this.ws.send(JSON.stringify({_sys:"LEAVE"}))}catch{}if(this.ws){try{this.ws.close(1e3,"CLIENT_LEAVE")}catch{}this.ws=null}this.guests.clear(),this._outbox=[],this._reconnectAttempts=0,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0}async createRoom(t=5){this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!1,this.myPeerId=Ct("host");for(let s=0;s<=t;s++){const a=bn();this.roomCode=a,this.roomKey=`pub-${a}`;try{return await this._openSocket(!0),{code:a,peerId:this.myPeerId}}catch(n){if((n==null?void 0:n.code)===4009&&s<t)continue;throw this.destroy(!1),n}}throw this.destroy(!1),new Error("تعذر إنشاء غرفة جديدة — حاول مجدداً")}async joinRoom(t){const a=String(t||"").replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[۰-۹]/g,n=>String(n.charCodeAt(0)-1776)).replace(/\D/g,"").slice(0,4);if(a.length!==4)throw new Error("أدخل كود الغرفة المكون من 4 أرقام");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!1,this.roomCode=a,this.roomKey=`pub-${a}`,this.myPeerId=Ct("g");try{return await this._openSocket(!1),{code:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async createVipRoomWithKey(t,s=""){const a=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!a)throw new Error("مفتاح غرفة كبار الشخصيات غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!0,this.vipHostToken=String(s||""),this.roomCode="VIP",this.roomKey=`vip-${a}`,this.myPeerId=Ct("vhost");try{return await this._openSocket(!0),{inviteKey:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async joinVipRoomByInvite(t){const s=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!s)throw new Error("رابط الدعوة غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!0,this.roomCode="VIP",this.roomKey=`vip-${s}`,this.myPeerId=Ct("vg");try{return await this._openSocket(!1),{inviteKey:s,peerId:this.myPeerId}}catch(a){throw this.destroy(!1),a}}_sendRaw(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(this._stampEnvelope(t)),!0}catch{}return!this._intentionalClose&&this.roomKey&&this._outbox.length<30?(this._outbox.push(t),!0):!1}sendToServer(t,s={}){return this._sendRaw({type:t,data:s})}sendToHost(t,s={}){return this._sendRaw({type:t,data:s})}sendToGuest(t,s,a={}){return this._sendRaw({to:t,type:s,data:a})}broadcast(t,s={},a=null){const n=a?{exclude:a,type:t,data:s}:{type:t,data:s};return this._sendRaw(n)}kickGuest(t,s="الغرفة ممتلئة حالياً"){this.guests.delete(t),this._sendRaw({_sys:"KICK",to:t,reason:s})}}const M=new vn,As=`${me}muted`;function ae(e,t=.04){return e*(1+(Math.random()*2-1)*t)}class wn{constructor(){this.ctx=null,this.masterFilter=null,this.masterComp=null,this.masterGain=null,this.noiseBuf=null,this.muted=localStorage.getItem(As)==="1",this._urgentStep=0,this._lastUrgentTs=0}ensureBus(t=!1){if(this.muted&&!t)return null;try{if(!this.ctx){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;const a=new s,n=a.createBiquadFilter();n.type="lowpass",n.frequency.value=2200,n.Q.value=.65;const o=a.createDynamicsCompressor();o.threshold.value=-18,o.knee.value=18,o.ratio.value=3.5,o.attack.value=.008,o.release.value=.16;const l=a.createGain();l.gain.value=this.muted?1e-4:1,n.connect(o),o.connect(l),l.connect(a.destination);const d=Math.floor(a.sampleRate*1),p=a.createBuffer(1,d,a.sampleRate),u=p.getChannelData(0);let m=0,v=0,S=0;for(let E=0;E<d;E++){const w=Math.random()*2-1;m=.997*m+w*.029,v=.985*v+w*.032,S=.95*S+w*.048,u[E]=Math.max(-1,Math.min(1,(m+v+S+w*.18)*1.8))}this.ctx=a,this.masterFilter=n,this.masterComp=o,this.masterGain=l,this.noiseBuf=p}return this.ctx.state==="closed"?null:(!this.muted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx)}catch{return null}}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(As,this.muted?"1":"0")}catch{}try{if(this.ctx&&this.masterGain&&this.ctx.state!=="closed"){const t=this.ctx.currentTime,s=this.masterGain.gain;s.cancelScheduledValues(t),s.setValueAtTime(Math.max(1e-4,s.value),t),s.linearRampToValueAtTime(this.muted?1e-4:1,t+.05)}}catch{}return this.muted||setTimeout(()=>this.tap(1),55),this.muted}_tone({freq:t=440,endFreq:s=null,duration:a=.12,type:n="sine",gain:o=.11,attack:l=.008,delay:d=0,cutoff:p=null}){try{const u=this.ensureBus();if(!u||!this.masterFilter)return;const m=u.currentTime+d,v=u.createOscillator(),S=u.createGain();if(v.type=n,v.frequency.setValueAtTime(Math.max(24,t),m),s!==null&&v.frequency.exponentialRampToValueAtTime(Math.max(24,s),m+a),S.gain.setValueAtTime(1e-4,m),S.gain.linearRampToValueAtTime(Math.max(2e-4,o),m+Math.min(l,a*.4)),S.gain.exponentialRampToValueAtTime(1e-4,m+a),p){const E=u.createBiquadFilter();E.type="lowpass",E.frequency.setValueAtTime(p,m),v.connect(E),E.connect(S)}else v.connect(S);S.connect(this.masterFilter),v.start(m),v.stop(m+a+.025)}catch{}}_noise({duration:t=.03,gain:s=.09,filterType:a="bandpass",freq:n=1200,endFreq:o=null,q:l=1.6,attack:d=.003,delay:p=0}){try{const u=this.ensureBus();if(!u||!this.masterFilter||!this.noiseBuf)return;const m=u.currentTime+p,v=u.createBufferSource();v.buffer=this.noiseBuf;const S=u.createBiquadFilter();S.type=a,S.frequency.setValueAtTime(Math.max(60,n),m),o!==null&&S.frequency.exponentialRampToValueAtTime(Math.max(60,o),m+t),S.Q.value=l;const E=u.createGain();E.gain.setValueAtTime(1e-4,m),E.gain.linearRampToValueAtTime(Math.max(2e-4,s),m+Math.min(d,t*.4)),E.gain.exponentialRampToValueAtTime(1e-4,m+t),v.connect(S),S.connect(E),E.connect(this.masterFilter);const w=Math.random()*Math.max(0,.92-t);v.start(m,w,t+.02)}catch{}}_marimbaNote(t,{gain:s=.22,duration:a=.34,delay:n=0}={}){this._tone({freq:t,duration:a,type:"sine",gain:s,attack:.007,delay:n}),this._tone({freq:t*2,duration:Math.min(.065,a*.25),type:"triangle",gain:s*.24,attack:.003,delay:n})}_whoosh({duration:t=.19,gain:s=.095,startFreq:a=280,endFreq:n=1400,delay:o=0}={}){this._noise({duration:t,gain:s,filterType:"bandpass",freq:a,endFreq:n,q:1.35,attack:t*.45,delay:o})}carouselTick(){this._noise({duration:.024,gain:.085,filterType:"bandpass",freq:ae(1180,.04),endFreq:ae(760,.04),q:1.9,attack:.002}),this._tone({freq:ae(165,.04),endFreq:ae(84,.04),duration:.027,type:"sine",gain:.105,attack:.002})}tap(t=0){if(t>0){this._tone({freq:ae(255,.04),endFreq:ae(335,.04),duration:.056,type:"sine",gain:.12,attack:.004}),this._noise({duration:.016,gain:.06,freq:ae(1050,.04),q:1.8});return}if(t<0){this._tone({freq:ae(250,.04),endFreq:ae(168,.04),duration:.058,type:"sine",gain:.105,attack:.004});return}this._tone({freq:ae(275,.04),endFreq:ae(145,.04),duration:.048,type:"sine",gain:.115,attack:.003}),this._noise({duration:.015,gain:.065,freq:ae(960,.04),q:1.7})}stamp(){this._noise({duration:.022,gain:.085,freq:920,endFreq:540,q:1.5}),this._tone({freq:185,endFreq:95,duration:.038,type:"sine",gain:.11,attack:.003}),this._marimbaNote(880,{gain:.11,duration:.19,delay:.02}),this._marimbaNote(1318.5,{gain:.075,duration:.22,delay:.045})}pop(){this._tone({freq:ae(310,.04),endFreq:ae(510,.04),duration:.068,type:"sine",gain:.11,attack:.005})}wheelTick(){this.carouselTick()}lockIn(){this._tone({freq:293.66,endFreq:392,duration:.07,type:"sine",gain:.14,attack:.005}),this._marimbaNote(523.25,{gain:.17,duration:.15,delay:.045})}tick(t=!1){if(t){this.heartbeat();return}this._noise({duration:.018,gain:.075,freq:ae(1420,.03),q:2.2}),this._tone({freq:ae(320,.03),endFreq:190,duration:.03,type:"sine",gain:.08,attack:.002})}heartbeat(){const t=Date.now();this._urgentStep=t-this._lastUrgentTs>2200?0:Math.min(4,this._urgentStep+1),this._lastUrgentTs=t;const s=1+this._urgentStep*.07;this._tone({freq:102*s,endFreq:60,duration:.12,type:"sine",gain:Math.min(.24,.17*s),attack:.008,cutoff:320}),this._noise({duration:.02,gain:Math.min(.12,.085*s),freq:1520,q:2.4,attack:.002}),this._tone({freq:460*s,endFreq:280,duration:.032,type:"triangle",gain:.08,attack:.003})}buzzer(){this._tone({freq:168,endFreq:96,duration:.09,type:"sine",gain:.24,attack:.004}),this._marimbaNote(587.33,{gain:.24,duration:.18,delay:.01}),this._marimbaNote(880,{gain:.22,duration:.26,delay:.06})}lifeline(){[523.25,587.33,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:.17,duration:.24,delay:a*.048})})}match(){[523.25,659.25,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:a===0?.24:.2,duration:.34+a*.04,delay:a*.052})})}mismatch(){this._tone({freq:154,endFreq:92,duration:.15,type:"sine",gain:.25,attack:.008,cutoff:420}),this._tone({freq:118,endFreq:74,duration:.19,type:"sine",gain:.21,attack:.01,delay:.085,cutoff:340}),this._noise({duration:.035,gain:.07,filterType:"lowpass",freq:380,q:.8})}joined(){this._whoosh({duration:.17,gain:.09,startFreq:300,endFreq:1350}),this._marimbaNote(587.33,{gain:.21,duration:.28,delay:.065}),this._marimbaNote(880,{gain:.23,duration:.38,delay:.135})}fanfare(){this._whoosh({duration:.24,gain:.11,startFreq:240,endFreq:1650});const t=[523.25,659.25,783.99,987.77,1174.66];t.forEach((s,a)=>{this._marimbaNote(s,{gain:a===t.length-1?.24:.2,duration:.42+a*.06,delay:.09+a*.068})}),this._tone({freq:261.63,duration:.65,type:"sine",gain:.14,attack:.03,delay:.14})}}const h=new wn;/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const In=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const En=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const An=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ln=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _n=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dn=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rn=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bn=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hn=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gn=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jn=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kn=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wn=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Un=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yn=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qn=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xn=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qn=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jn=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=[["polygon",{points:"5 4 15 12 5 20 5 4"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const to=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oo=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=[["path",{d:"M7 10v12"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ro=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const co=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const po=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uo=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ho=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mo=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],bo={flame:Bn,sparkles:no,trophy:ro,users:co,smartphone:so,landmark:Gn,moon:jn,globe:Nn,award:kn,film:Rn,cpu:_n,compass:An,brain:Cn,zap:fo,crown:Dn,copy:Ln,check:En,share:Zn,volumeOn:po,volumeOff:uo,arrowLeft:xn,clock:zn,replay:Yn,plus:Wn,send:Xn,wifi:ho,wifiOff:yo,lock:Fn,eye:Vn,skull:to,target:oo,smile:ao,close:mo,refresh:Un,heart:Hn,shield:Jn,download:On,scissors:Qn,bell:Mn,palette:Kn,chart:In,calendar:Tn,wheel:Pn,ban:$n,skip:eo,thumbsUp:io,userCheck:lo,swap:Sn,settings:qn};function y(e,t=18,s=2.1,a=""){const n=bo[e];if(!n)return"";const o=n.map(([l,d])=>{const p=Object.entries(d).map(([u,m])=>`${u}="${m}"`).join(" ");return`<${l} ${p} />`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" class="${a}" aria-hidden="true">${o}</svg>`}const kt=[{id:"fire",label:"نار",icon:"flame",color:"#F43F5E"},{id:"laugh",label:"هههه",icon:"smile",color:"#38BDF8"},{id:"crown",label:"أسطورة",icon:"crown",color:"#FBBF24"},{id:"target",label:"بالصميم",icon:"target",color:"#10B981"},{id:"skull",label:"قوية",icon:"skull",color:"#A855F7"},{id:"clap",label:"كفو",icon:"thumbsUp",color:"#FB923C"}];let bt=[],Tt=null;function P(e,t="default"){const s=document.getElementById("toast-root");if(!s)return;const a=document.createElement("div");a.className=`toast ${t==="gold"?"is-gold":""} ${t==="error"?"is-error":""}`,a.innerHTML=`<span>${b(e)}</span>`,s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",a.style.transition="opacity 200ms, transform 200ms",setTimeout(()=>a.remove(),220)},2600)}function At(e,t=""){const s=document.getElementById("reactions-layer"),a=kt.find(o=>o.id===e);if(!s||!a)return;const n=document.createElement("div");n.className="floating-reaction",n.style.left=`${16+Math.random()*68}%`,n.style.borderColor=a.color,n.innerHTML=`
    <span style="color:${a.color};display:grid;place-items:center">${y(a.icon,17,2.3)}</span>
    <span>${b(t?`${t}: ${a.label}`:a.label)}</span>
  `,s.appendChild(n),setTimeout(()=>n.remove(),1850)}function re(e=44){if(document.documentElement.dataset.reducedMotion==="true")return;const t=document.getElementById("fx-canvas");if(!t)return;const s=t.getContext("2d"),a=Math.min(window.devicePixelRatio||1,2);t.width=window.innerWidth*a,t.height=window.innerHeight*a,s.setTransform(a,0,0,a,0,0);const n=["#F43F5E","#FBBF24","#10B981","#F4F4F7","#A855F7"],o=window.innerWidth/2,l=window.innerHeight*.34;for(let d=0;d<e;d++){const p=Math.PI*2*d/e+(Math.random()-.5)*.45,u=2.8+Math.random()*5.6;bt.push({x:o,y:l,vx:Math.cos(p)*u,vy:Math.sin(p)*u-2.6,size:4+Math.random()*5,color:n[d%n.length],life:1,decay:.015+Math.random()*.012,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*.2})}if(!Tt){const d=()=>{s.clearRect(0,0,window.innerWidth,window.innerHeight),bt=bt.filter(p=>p.life>.02);for(const p of bt)p.x+=p.vx,p.y+=p.vy,p.vy+=.14,p.rot+=p.vrot,p.life-=p.decay,s.save(),s.globalAlpha=Math.max(0,p.life),s.translate(p.x,p.y),s.rotate(p.rot),s.fillStyle=p.color,s.fillRect(-p.size/2,-p.size/2,p.size,p.size*.6),s.restore();bt.length>0?Tt=requestAnimationFrame(d):(s.clearRect(0,0,window.innerWidth,window.innerHeight),Tt=null)};Tt=requestAnimationFrame(d)}}function b(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ee(e,t="#F43F5E"){return/^#[0-9a-fA-F]{6}$/.test(String(e||""))?e:t}const gt=new Map,go=/^#[0-9a-fA-F]{6}$/,ra=new Set(["trivia","who","poll","open"]),vo=new Set(["candle","key","rain","silhouettes","flame","mask"]);function I(e,t){return String(e??"").replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,t)}function G(e,t=0,s=0,a=1e6){const n=Number(e);return Number.isFinite(n)?Math.max(s,Math.min(a,Math.round(n))):t}function Oe(e,t=[]){return Array.isArray(e)?e.slice(0,12).map((s,a)=>{var n,o,l;return{id:I((s==null?void 0:s.id)||`p-${a}`,48),name:I((s==null?void 0:s.name)||`لاعب ${a+1}`,18)||`لاعب ${a+1}`,color:go.test(String((s==null?void 0:s.color)||""))?s.color:"#F43F5E",isHost:!!(s!=null&&s.isHost),team:(s==null?void 0:s.team)==="gold"?"gold":"red",hearts:G(s==null?void 0:s.hearts,3,0,5),eliminated:!!(s!=null&&s.eliminated),lifelines:{fifty:((n=s==null?void 0:s.lifelines)==null?void 0:n.fifty)!==!1,time:((o=s==null?void 0:s.lifelines)==null?void 0:o.time)!==!1,double:((l=s==null?void 0:s.lifelines)==null?void 0:l.double)!==!1},vipSlotId:s!=null&&s.vipSlotId?I(s.vipSlotId,24):null,vipLabel:s!=null&&s.vipLabel?I(s.vipLabel,28):null,score:G(s==null?void 0:s.score,0,0,1e6),streak:G(s==null?void 0:s.streak,0,0,200),bestStreak:G(s==null?void 0:s.bestStreak,0,0,200),correctCount:G(s==null?void 0:s.correctCount,0,0,200),clutchCount:G(s==null?void 0:s.clutchCount,0,0,200),totalSpeedMs:G(s==null?void 0:s.totalSpeedMs,0,0,1e7),speedSamples:G(s==null?void 0:s.speedSamples,0,0,200),spotlightCount:G(s==null?void 0:s.spotlightCount,0,0,200)}}):t}function la(e,t=0){return{id:I((e==null?void 0:e.id)||`q-${t}`,48),cat:I((e==null?void 0:e.cat)||"general",24),kidsCat:e!=null&&e.kidsCat?I(e.kidsCat,24):void 0,engCat:e!=null&&e.engCat?I(e.engCat,24):void 0,mlCat:e!=null&&e.mlCat?I(e.mlCat,24):void 0,vibe:e!=null&&e.vibe?I(e.vibe,24):void 0,diff:["easy","medium","hard"].includes(e==null?void 0:e.diff)?e.diff:void 0,type:ra.has(e==null?void 0:e.type)?e.type:"trivia",text:I((e==null?void 0:e.text)||"",260),answer:(e==null?void 0:e.answer)!==void 0?I(e.answer,140):void 0,options:Array.isArray(e==null?void 0:e.options)?e.options.slice(0,8).map(s=>I(s,140)):void 0,placeholder:e!=null&&e.placeholder?I(e.placeholder,80):void 0,author:e!=null&&e.author?I(e.author,24):void 0,art:vo.has(e==null?void 0:e.art)?e.art:void 0,artDesc:e!=null&&e.artDesc?I(e.artDesc,160):void 0,wildcard:(e==null?void 0:e.wildcard)==="double"||(e==null?void 0:e.wildcard)==="lightning"?e.wildcard:null,isTieBreaker:!!(e!=null&&e.isTieBreaker),isCompat:!!(e!=null&&e.isCompat)}}function Ls(e){return Array.isArray(e)?e.slice(0,40).map((t,s)=>la(t,s)):[]}function _s(e){if(!e||typeof e!="object")return null;const t={};if(e.perPlayer&&typeof e.perPlayer=="object")for(const[a,n]of Object.entries(e.perPlayer).slice(0,16))t[I(a,48)]={value:I((n==null?void 0:n.value)??"",140),label:I((n==null?void 0:n.label)??"لم يجب",140),won:!!(n!=null&&n.won),earned:G(n==null?void 0:n.earned,0,0,1e4),penalty:G(n==null?void 0:n.penalty,0,0,1e4),doubled:!!(n!=null&&n.doubled),lostHeart:!!(n!=null&&n.lostHeart),eliminated:!!(n!=null&&n.eliminated)};const s={};if(e.tally&&typeof e.tally=="object")for(const[a,n]of Object.entries(e.tally).slice(0,16))s[I(a,140)]=G(n,0,0,50);return{question:I(e.question||"",260),type:ra.has(e.type)?e.type:"trivia",cat:I(e.cat||"",24),wildcard:e.wildcard==="double"||e.wildcard==="lightning"?e.wildcard:null,tally:s,compatMatched:!!e.compatMatched,headline:I(e.headline||"",180),perPlayer:t}}function Q(){const e=i.state;M.broadcast("LOBBY_SYNC",{players:e.players,spectators:e.spectators||[],selectedCats:e.selectedCats,gameMode:e.gameMode,difficulty:e.difficulty,customTimerSec:e.customTimerSec,vipVibe:e.vipVibe,vipMode:e.vipMode,isVip:e.isVip,isKids:e.isKids,kidsCat:e.kidsCat,isEnglish:e.isEnglish,engCat:e.engCat,isMostLikely:e.isMostLikely,mostLikelyCat:e.mostLikelyCat,isTaboo:e.isTaboo,tabooCat:e.tabooCat,tabooDurationSec:e.tabooDurationSec,isSpy:e.isSpy,spyCat:e.spyCat,spyDurationSec:e.spyDurationSec,roundCount:e.roundCount,maxPlayers:e.maxPlayers})}function wo({startTimer:e,stopTimer:t,triggerHostReveal:s,patchAnswerProgress:a,onHostSpyVote:n,onHostSpyGuess:o,onHostSpyLeave:l,onGuestSpyTimerStart:d,onSpyTimerStop:p,onHostTabooAction:u,onHostTabooSyncGuest:m,onHostTabooLeave:v,onGuestTabooTimerStart:S,onTabooTimerStop:E}){M.setHandlers({onHostGuestJoin(w){h.joined()},onHostGuestLeave(w,c=!0){const f=i.state;if((f.spectators||[]).some(R=>R.id===w)){const R=(f.spectators||[]).filter(A=>A.id!==w);i.setState({spectators:R}),f.screen==="lobby"&&Q();return}const z=f.players.find(R=>R.id===w);if(f.screen!=="lobby"&&!c){z&&P(`انقطع اتصال ${z.name} مؤقتاً — بانتظار عودته تلقائياً...`,"gold");return}gt.delete(w);const L=f.players.filter(R=>R.id!==w);if(i.setState({players:L}),f.screen==="lobby"&&Q(),z&&P(`خرج ${z.name} من الغرفة`,"error"),f.isSpy&&f.screen==="play"){typeof l=="function"&&l(w);return}if(f.isTaboo&&f.screen==="play"){typeof v=="function"&&v(w);return}!M.serverAuthority&&f.screen==="play"&&f.phase==="question"&&L.length>0&&i.allPlayersAnswered()&&s()},onGuestConnected(w){h.joined();const c=i.state;i.setState({role:"guest",myId:w,connected:!0,connecting:!1,errorMsg:""}),M.sendToHost("JOIN_HELLO",{id:w,name:I(c.myName||"ضيف",18),inviteKey:c.isVip?c.vipInviteKey:""}),c.screen==="home"&&P(c.isVip?"تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!":"تم الاتصال بغرفة شلتنا!","gold")},onGuestDisconnected(w){t(),i.state.playMode==="online"&&i.state.screen!=="home"&&(i.setState({connected:!1}),P(w||"انقطع الاتصال بالغرفة","error"))},onReconnecting(){i.state.playMode==="online"&&i.state.screen!=="home"&&(i.setState({connected:!1}),P("انقطع الإنترنت لحظياً — جاري إعادة الاتصال تلقائياً...","gold"))},onReconnected(){const w=i.state;w.playMode==="online"&&w.screen!=="home"&&(i.setState({connected:!0}),w.role==="host"&&w.screen==="lobby"&&Q(),P("تمت إعادة الاتصال بالغرفة بنجاح!","gold"))},onMessage({type:w,data:c},f){var z,L,R,A;if(!c||typeof c!="object")return;const r=i.state;if(r.role==="host"&&f!=="server"){if(w==="JOIN_HELLO"){const g=r.players.some(O=>O.id===f);if(r.screen!=="lobby"){if(g){if(r.isSpy&&r.spyState){const j=r.spyState,pt=(j.spyIds||[]).includes(f),xe=j.phase==="discuss"?Math.floor((Date.now()-(j.startedAt||Date.now()))/1e3):0,$t=Math.max(0,(j.durationSec||180)-xe);M.sendToGuest(f,"SPY_ROLE",{isSpy:pt,isSpectator:!1,word:pt?"":j.secretWord,categoryLabel:j.categoryLabel,starterQuestion:j.starterQuestion,durationSec:$t,players:r.players}),j.phase!=="discuss"&&M.sendToGuest(f,"SPY_STATE",{phase:j.phase,votes:j.votes||{},spyIds:j.phase==="spy_guess"||j.phase==="result"?j.spyIds:[],guessOptions:j.phase==="spy_guess"?j.guessOptions:[],secretWord:j.phase==="result"?j.secretWord:"",winner:j.winner,resultHeadline:j.resultHeadline});return}if(r.isTaboo&&r.tabooState){typeof m=="function"&&m(f,!1);return}const F=r.buzzerHolder&&r.buzzerPausedAt?r.buzzerPausedAt:Date.now(),Qe=Math.floor((F-(r.roundStartedAt||F))/1e3),Xe=Math.max(0,(r.roundDurationSec||15)-Qe),dt=r.buzzerHolder&&r.buzzerDeadline?Math.max(0,r.buzzerDeadline-Date.now()):0;M.sendToGuest(f,"REJOIN_SYNC",{screen:r.screen,phase:r.phase,gameMode:r.gameMode,isVip:r.isVip,vipMode:r.vipMode,isKids:r.isKids,kidsCat:r.kidsCat,isEnglish:r.isEnglish,engCat:r.engCat,isMostLikely:r.isMostLikely,mostLikelyCat:r.mostLikelyCat,isSpy:r.isSpy,spyCat:r.spyCat,difficulty:r.difficulty,customTimerSec:r.customTimerSec,players:r.players,deck:r.deck,currentIndex:r.currentIndex,answers:r.phase==="reveal"?r.answers:Object.fromEntries(Object.keys(r.answers).map(j=>[j,{value:j===f?r.answers[j].value:"__locked__",timeMs:0}])),openVotes:r.openVotes,buzzerHolder:r.buzzerHolder,buzzerLockedOut:r.buzzerLockedOut,buzzerDeadline:r.buzzerDeadline,buzzerRemainingMs:dt,buzzerPenalties:r.buzzerPenalties,lastRoundResult:r.lastRoundResult,remainingSec:Xe,roundDurationSec:r.roundDurationSec});return}if(r.isVip&&!!!(r.vipInviteKey&&c.inviteKey===r.vipInviteKey)){M.kickGuest(f,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const O=I(c.name||"متفرّج",18)||"متفرّج",Z=[...(r.spectators||[]).filter(F=>F.id!==f),{id:f,name:O}];if(i.setState({spectators:Z}),r.isTaboo&&r.tabooState){typeof m=="function"&&m(f,!0),P(`انضم ${O} كمتفرّج في الجمهور 👁️`,"gold");return}if(r.isSpy&&r.spyState){const F=r.spyState,Qe=F.phase==="discuss"?Math.max(0,(F.durationSec||180)-Math.floor((Date.now()-(F.startedAt||Date.now()))/1e3)):F.timeLeft||0;M.sendToGuest(f,"SPY_ROLE",{isSpectator:!0,isSpy:!1,word:"",categoryLabel:F.categoryLabel||"",starterQuestion:F.starterQuestion||"",durationSec:Qe,players:r.players}),F.phase!=="discuss"&&M.sendToGuest(f,"SPY_STATE",{phase:F.phase,votes:F.votes||{},spyIds:F.phase==="spy_guess"||F.phase==="result"?F.spyIds:[],guessOptions:F.phase==="spy_guess"?F.guessOptions:[],secretWord:F.phase==="result"?F.secretWord:"",winner:F.winner,resultHeadline:F.resultHeadline}),P(`انضم ${O} كمتفرّج في الجمهور 👁️`,"gold");return}const ze=r.buzzerHolder&&r.buzzerPausedAt?r.buzzerPausedAt:Date.now(),we=Math.floor((ze-(r.roundStartedAt||ze))/1e3),Re=Math.max(0,(r.roundDurationSec||15)-we),Ae=r.buzzerHolder&&r.buzzerDeadline?Math.max(0,r.buzzerDeadline-Date.now()):0;M.sendToGuest(f,"REJOIN_SYNC",{isSpectator:!0,spectators:Z,screen:r.screen,phase:r.phase,gameMode:r.gameMode,isVip:r.isVip,vipMode:r.vipMode,isKids:r.isKids,kidsCat:r.kidsCat,isEnglish:r.isEnglish,engCat:r.engCat,isMostLikely:r.isMostLikely,mostLikelyCat:r.mostLikelyCat,isSpy:r.isSpy,spyCat:r.spyCat,difficulty:r.difficulty,customTimerSec:r.customTimerSec,players:r.players,deck:r.deck,currentIndex:r.currentIndex,answers:r.phase==="reveal"?r.answers:{},openVotes:r.openVotes,buzzerHolder:r.buzzerHolder,buzzerLockedOut:r.buzzerLockedOut,buzzerDeadline:r.buzzerDeadline,buzzerRemainingMs:Ae,buzzerPenalties:r.buzzerPenalties,lastRoundResult:r.lastRoundResult,remainingSec:Re,roundDurationSec:r.roundDurationSec}),P(`انضم ${O} كمتفرّج في الجمهور 👁️`,"gold");return}if(r.isVip&&!!!(r.vipInviteKey&&c.inviteKey===r.vipInviteKey)){M.kickGuest(f,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const T=I(c.name||"ضيف",18)||"ضيف";if(!g&&r.players.length>=r.maxPlayers){const O=[...(r.spectators||[]).filter(Z=>Z.id!==f),{id:f,name:T}];i.setState({spectators:O}),M.sendToGuest(f,"SPECTATOR_MODE",{isSpectator:!0}),Q(),P(`الغرفة ممتلئة — انضم ${T} كمتفرّج 👁️`,"gold");return}const D=r.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null,C=g?r.players.map(O=>O.id===f?{...O,name:T}:O):[...r.players,ce(f,T,r.players.length,!1,D)];i.setState({players:C,connected:C.length>1}),Q(),g||P(`انضم ${T} (${C.length}/${r.maxPlayers})`,"gold");return}const k=(r.spectators||[]).find(g=>g.id===f);if(w==="REACTION"&&k){const g=Date.now();if(g-(gt.get(f)||0)<700)return;gt.set(f,g);const T=String(c.reactionId||"");h.pop(),At(T,`${k.name} (جمهور)`),M.broadcast("REACTION",{reactionId:T,senderName:`${k.name} (جمهور)`},f);return}const $=r.players.find(g=>g.id===f);if(!$)return;if(w==="TABOO_ACTION"&&r.isTaboo&&r.screen==="play"&&r.tabooState){const g=I(c.kind||"",16),T=r.tabooState,D=f===T.describerId,C=$.team!==T.activeTeam;(g==="fault"&&(D||C)||(g==="correct"||g==="skip")&&D)&&typeof u=="function"&&u(g);return}if(w==="SUBMIT_ANSWER"&&r.screen==="play"&&r.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex||r.answers[f]!==void 0)return;const g=i.currentQuestion;if(!g)return;let T="";if(g.type==="open")T=I(c.value,90);else{const C=String(c.value??""),O=new Set(i.getOptionsForQuestion(g).map(Z=>Z.id));T=C===""?"":O.has(C)?C:""}const D=i.recordAnswer(f,T,{silent:!0});h.tap(),M.broadcast("ANSWER_COUNT",{roundIndex:r.currentIndex,answeredIds:Object.keys(D)}),i.allPlayersAnswered(D)?s():typeof a=="function"&&a();return}if(w==="OPEN_VOTE"&&r.screen==="play"&&r.phase==="reveal"){const g=String(c.targetId||"");if(!r.players.some(D=>D.id===g&&D.id!==f))return;i.voteBestOpenAnswer(f,g)&&(h.match(),M.broadcast("OPEN_VOTE_SYNC",{openVotes:i.state.openVotes,players:i.state.players}));return}if(w==="CUSTOM_Q"&&r.screen==="play"){const g=r.customCountByPlayer[f]||0;if(g>=3)return;const T=I(c.text,140);if(!T)return;i.setState({customCountByPlayer:{...r.customCountByPlayer,[f]:g+1}}),i.injectCustomQuestion(T,$.name),M.broadcast("CUSTOM_Q",{text:T,author:$.name},f),h.pop(),P(`${$.name} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}if(w==="USE_LIFELINE"&&r.screen==="play"&&r.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const g=c.kind;if(!["fifty","time","double"].includes(g)||$.eliminated||!((z=$.lifelines)!=null&&z[g]))return;const T=r.players.map(D=>D.id===f?{...D,lifelines:{...D.lifelines,[g]:!1}}:D);if(g==="double")i.state={...i.state,players:T,personalDoubles:{...r.personalDoubles,[f]:!0}},P(`${$.name} فعّل بطاقة التدبيل ×2!`,"gold");else if(g==="time"){const C=(r.roundDurationSec||15)+10,O=(r.timeLeft||0)+10;i.state={...i.state,players:T,roundDurationSec:C,timeLeft:O};const Z=document.getElementById("hud-timer-value");Z&&(Z.textContent=`${O}ث`),M.broadcast("EXTEND_TIME",{roundIndex:r.currentIndex,addedSec:10,byName:$.name},f),P(`${$.name} مدّد وقت الجولة +10ث!`,"gold")}else i.state={...i.state,players:T};return}if(w==="SPY_VOTE"&&r.isSpy&&r.screen==="play"){typeof n=="function"&&n(f,I(c.targetId||"",48));return}if(w==="SPY_GUESS"&&r.isSpy&&r.screen==="play"){typeof o=="function"&&o(f,I(c.word||"",80));return}if(w==="REACTION"){const g=Date.now();if(g-(gt.get(f)||0)<700)return;gt.set(f,g);const T=String(c.reactionId||"");h.pop(),At(T,$.name),M.broadcast("REACTION",{reactionId:T,senderName:$.name},f);return}return}if(w==="KICKED"){M.destroy(),i.setState({screen:"home",isVip:!1,vipInviteKey:"",connected:!1,connecting:!1,errorMsg:I(c.reason,120)||"تعذر الدخول للغرفة"});return}if(w==="SPECTATOR_MODE"){i.setState({isSpectator:!!c.isSpectator}),c.isSpectator&&P("انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)","gold");return}if(w==="HOST_MIGRATED"){const k=I(c.newHostId||"",48),$=I(c.removedPlayerId||"",48);if(!k)return;const g=k===r.myId||k===M.myPeerId;g?M.role="host":r.role==="host"&&(M.role="guest");const T=r.players.filter(C=>!$||C.id!==$).map(C=>({...C,isHost:C.id===k})),D=((L=T.find(C=>C.id===k))==null?void 0:L.name)||"قائد جديد";i.setState({role:g?"host":"guest",players:T}),h.joined(),P(g?"أصبحت أنت قائد الغرفة الآن! 👑":`انتقلت قيادة الغرفة إلى ${D} 👑`,"gold");return}if(w==="BUZZ_LOCKED"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const k=I(c.holderId||"",48),$=I(c.holderName||"",18),g=Array.isArray(c.lockedOut)?c.lockedOut.map(D=>I(D,48)):r.buzzerLockedOut,T=typeof c.remainingMs=="number"?Math.max(1e3,Math.min(15e3,c.remainingMs)):Math.max(1e3,Math.min(15e3,(Number(c.deadline)||Date.now()+7e3)-Date.now()));h.buzzer(),i.setState({buzzerHolder:k,buzzerLockedOut:g,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+T}),P(k===r.myId?"🔔 الجرس لك! أجب خلال 7 ثوانٍ!":`🔔 ${$} ضغط الجرس أولاً!`,"gold");return}if(w==="BUZZ_REOPEN"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const k=Array.isArray(c.lockedOut)?c.lockedOut.map(g=>I(g,48)):[],$=r.buzzerPausedAt?Math.max(0,Date.now()-r.buzzerPausedAt):0;h.mismatch(),i.setState({buzzerHolder:null,buzzerDeadline:0,buzzerPausedAt:0,roundStartedAt:(r.roundStartedAt||Date.now())+$,buzzerLockedOut:k,buzzerPenalties:c.penalties&&typeof c.penalties=="object"?c.penalties:r.buzzerPenalties}),P("إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔","error");return}if(w==="TABOO_SYNC"){const k=G(c.turnDurationSec,60,20,180),$=G(c.timeLeft,k,0,k),g=["ready","turn","turn_end","done"].includes(c.phase)?c.phase:"ready";g!=="turn"&&typeof E=="function"&&E();const T=c.card&&typeof c.card=="object"?{word:I(c.card.word||"",60),forbidden:Array.isArray(c.card.forbidden)?c.card.forbidden.slice(0,8).map(D=>I(D,40)):[]}:null;i.setState({screen:"play",isTaboo:!0,isSpectator:typeof c.isSpectator=="boolean"?c.isSpectator:r.isSpectator,players:Oe(c.players,r.players),tabooState:{phase:g,roundNum:G(c.roundNum,1,1,20),totalRounds:G(c.totalRounds,4,1,20),activeTeam:c.activeTeam==="gold"?"gold":"red",describerId:I(c.describerId||"",48),describerName:I(c.describerName||"",18),redScore:G(c.redScore,0,0,500),goldScore:G(c.goldScore,0,0,500),turnHits:G(c.turnHits,0,0,100),turnFaults:G(c.turnFaults,0,0,100),turnSkips:G(c.turnSkips,0,0,100),turnDurationSec:k,turnStartedAt:Date.now()-(k-$)*1e3,timeLeft:$,cards:T?[T]:[],cardIndex:0,canSeeCard:!!c.canSeeCard,isDescriber:!!c.isDescriber}}),g==="turn"&&typeof S=="function"&&S(),g==="done"&&(h.fanfare(),re(55));return}if(w==="VIP_WHEEL_SPIN"){h.wheelTick();const k=Number((R=r.vipWheelState)==null?void 0:R.angle)||0,$=Number(c.angle)||0,g=!!c.spinning;if(i.setState({showVipWheel:!0,vipWheelState:{...r.vipWheelState,spinning:g,angle:$,targetPlayer:c.targetPlayer?I(c.targetPlayer,18):null,segment:c.segment||null,prompt:I(c.prompt||"",240)}}),g){const T=document.querySelector(".wheel-spinner");T&&_.fromTo(T,{rotation:k},{rotation:$,duration:3.35,ease:"power3.out"})}return}if(w==="LOBBY_SYNC"){typeof p=="function"&&p(),typeof E=="function"&&E(),t();const k=Oe(c.players,r.players),$=k.some(g=>g.id===r.myId);i.setState({screen:r.screen==="summary"||r.screen==="play"?"lobby":r.screen,players:k,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map(g=>({id:I((g==null?void 0:g.id)||"",48),name:I((g==null?void 0:g.name)||"متفرّج",18)})):r.spectators,isSpectator:$?!1:r.isSpectator,selectedCats:Array.isArray(c.selectedCats)?c.selectedCats.slice(0,15).map(g=>I(g,24)):r.selectedCats,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:r.difficulty,customTimerSec:G(c.customTimerSec,r.customTimerSec,0,60),vipVibe:I(c.vipVibe||r.vipVibe,24),vipMode:c.vipMode==="compat"?"compat":"classic",isVip:typeof c.isVip=="boolean"?c.isVip:r.isVip,isKids:typeof c.isKids=="boolean"?c.isKids:r.isKids,kidsCat:I(c.kidsCat||r.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:r.isEnglish,engCat:I(c.engCat||r.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:r.isMostLikely,mostLikelyCat:I(c.mostLikelyCat||r.mostLikelyCat,24),isTaboo:typeof c.isTaboo=="boolean"?c.isTaboo:r.isTaboo,tabooCat:I(c.tabooCat||r.tabooCat,24),tabooDurationSec:G(c.tabooDurationSec,r.tabooDurationSec,30,120),isSpy:typeof c.isSpy=="boolean"?c.isSpy:r.isSpy,spyCat:I(c.spyCat||r.spyCat,24),spyDurationSec:G(c.spyDurationSec,r.spyDurationSec,60,600),roundCount:G(c.roundCount,r.roundCount,5,25),maxPlayers:G(c.maxPlayers,r.maxPlayers,1,10),connected:!0});return}if(w==="REJOIN_SYNC"){const k=["lobby","play","summary"].includes(c.screen)?c.screen:"play",$=["question","reveal"].includes(c.phase)?c.phase:"question",g=G(c.roundDurationSec,15,5,60),T=G(c.remainingSec,g,0,g);i.setState({isSpectator:!!c.isSpectator,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map(D=>({id:I((D==null?void 0:D.id)||"",48),name:I((D==null?void 0:D.name)||"متفرّج",18)})):r.spectators,screen:k,phase:$,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,isVip:typeof c.isVip=="boolean"?c.isVip:r.isVip,vipMode:c.vipMode==="compat"?"compat":"classic",isKids:typeof c.isKids=="boolean"?c.isKids:r.isKids,kidsCat:I(c.kidsCat||r.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:r.isEnglish,engCat:I(c.engCat||r.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:r.isMostLikely,mostLikelyCat:I(c.mostLikelyCat||r.mostLikelyCat,24),isSpy:typeof c.isSpy=="boolean"?c.isSpy:r.isSpy,spyCat:I(c.spyCat||r.spyCat,24),difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:r.difficulty,customTimerSec:G(c.customTimerSec,r.customTimerSec,0,60),players:Oe(c.players,r.players),deck:Array.isArray(c.deck)?Ls(c.deck):r.deck,currentIndex:G(c.currentIndex,r.currentIndex,0,40),answers:c.answers&&typeof c.answers=="object"?c.answers:{},openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:{},buzzerHolder:c.buzzerHolder?I(c.buzzerHolder,48):null,buzzerLockedOut:Array.isArray(c.buzzerLockedOut)?c.buzzerLockedOut.map(D=>I(D,48)):[],buzzerPausedAt:c.buzzerHolder?Date.now():0,buzzerDeadline:typeof c.buzzerRemainingMs=="number"&&c.buzzerHolder?Date.now()+Math.max(1e3,Math.min(15e3,c.buzzerRemainingMs)):Number(c.buzzerDeadline)||0,buzzerPenalties:c.buzzerPenalties&&typeof c.buzzerPenalties=="object"?c.buzzerPenalties:{},lastRoundResult:_s(c.lastRoundResult),roundStartedAt:Date.now()-(g-T)*1e3,roundDurationSec:g,timeLeft:T,connected:!0}),c.isSpectator&&P("انضممت في وضع الجمهور — مشاهدة وتفاعل حي 👁️","gold"),k==="play"&&$==="question"?e():t();return}if(w==="SPY_ROLE"){h.joined();const k=G(c.durationSec,180,5,600),$=Oe(c.players,r.players),g=typeof c.isSpectator=="boolean"?c.isSpectator:!$.some(T=>T.id===r.myId);i.setState({screen:"play",isSpy:!0,isSpectator:g,players:$,spyState:{phase:"discuss",categoryLabel:I(c.categoryLabel||"",40),starterQuestion:I(c.starterQuestion||"",160),myIsSpy:!!c.isSpy,myWord:c.isSpy?"":I(c.word||"",60),cardVisible:!1,durationSec:k,startedAt:Date.now(),timeLeft:k,votes:{},spyIds:[],guessOptions:[],secretWord:"",winner:null,resultHeadline:""}}),typeof d=="function"&&d();return}if(w==="SPY_STATE"){const k=r.spyState||{},$=["discuss","vote","spy_guess","result"].includes(c.phase)?c.phase:k.phase;$!=="discuss"&&typeof p=="function"&&p();const g={};if(c.votes&&typeof c.votes=="object")for(const[T,D]of Object.entries(c.votes).slice(0,14))g[I(T,48)]=I(D,48);i.setState({spyState:{...k,phase:$,votes:g,spyIds:Array.isArray(c.spyIds)?c.spyIds.slice(0,4).map(T=>I(T,48)):k.spyIds||[],guessOptions:Array.isArray(c.guessOptions)?c.guessOptions.slice(0,8).map(T=>I(T,60)):k.guessOptions||[],secretWord:$==="result"?I(c.secretWord||"",60):"",winner:["crew","spy"].includes(c.winner)?c.winner:null,resultHeadline:I(c.resultHeadline||"",160)}}),$==="result"?(h.match(),re(50)):($==="vote"||$==="spy_guess")&&h.pop();return}if(w==="START_MATCH"){h.joined();const k=Oe(c.players,r.players),$=!k.some(g=>g.id===r.myId);i.setState({players:k,isSpectator:$,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,customTimerSec:G(c.customTimerSec,r.customTimerSec,0,60)}),i.startMatch(Ls(c.deck)),e();return}if(w==="LIFELINE_RESULT"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const k=String(c.kind||""),$=I(c.playerId||"",48),g=r.players.map(T=>T.id===$?{...T,lifelines:{...T.lifelines,[k]:!1}}:T);if(k==="fifty"&&$===r.myId&&Array.isArray(c.eliminated)){const T=c.eliminated.slice(0,2).map(D=>I(D,140));i.setState({players:g,fiftyEliminated:T}),h.pop(),P("50:50 — تم حذف إجابتين خاطئتين!","gold")}else if(k==="double"){const T={...r.personalDoubles,[$]:!0};if($===r.myId)i.setState({players:g,personalDoubles:T}),h.pop(),P("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold");else{i.state={...i.state,players:g,personalDoubles:T};const D=I(c.byName||"",18);D&&P(`${D} فعّل بطاقة التدبيل ×2!`,"gold")}}return}if(w==="EXTEND_TIME"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const k=G(c.addedSec,10,1,15),$=I(c.playerId||"",48),g=$?r.players.map(O=>O.id===$?{...O,lifelines:{...O.lifelines,time:!1}}:O):r.players,T=(r.roundDurationSec||15)+k,D=(r.timeLeft||0)+k;if($===r.myId)i.setState({players:g,roundDurationSec:T,timeLeft:D});else{i.state={...i.state,players:g,roundDurationSec:T,timeLeft:D};const O=document.getElementById("hud-timer-value");O&&(O.textContent=`${D}ث`)}h.pop();const C=I(c.byName||"",18);P(C?`${C} مدّد وقت الجولة +${k}ث!`:`تم تمديد وقت الجولة +${k}ث!`,"gold");return}if(w==="ANSWER_COUNT"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const k={...r.answers};for(const $ of Array.isArray(c.answeredIds)?c.answeredIds.slice(0,12):[]){const g=I($,48);g&&!k[g]&&(k[g]={value:"__locked__",timeMs:0})}i.state={...i.state,answers:k},typeof a=="function"&&a();return}if(w==="REVEAL_SYNC"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;t();const k=_s(c.result);i.setState({phase:"reveal",players:Oe(c.players,r.players),answers:c.answers&&typeof c.answers=="object"?c.answers:{},buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,lastRoundResult:k,history:k?[...r.history,k]:r.history});const $=(A=k==null?void 0:k.perPlayer)==null?void 0:A[r.myId];$!=null&&$.won?(h.match(),re(34)):h.mismatch();return}if(w==="OPEN_VOTE_SYNC"){h.pop(),i.setState({openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:r.openVotes,players:Oe(c.players,r.players)});return}if(w==="NEXT_ROUND"){if(c.finished){t(),c.players&&(i.state={...i.state,players:Oe(c.players,r.players)}),i.recordMatchCompletion(),i.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),h.fanfare(),re(60);return}if(typeof c.currentIndex=="number"&&c.currentIndex<=r.currentIndex)return;const k=c.tieBreakerQuestion?la(c.tieBreakerQuestion,r.deck.length):null,{continued:$}=i.nextRound(k);$?(h.tap(),k&&P("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),e()):(t(),h.match(),re(60));return}if(w==="CUSTOM_Q"){i.injectCustomQuestion(c.text,c.author),h.pop(),P(`${c.author} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}w==="REACTION"&&(h.pop(),At(c.reactionId,c.senderName))},onError(w){i.setState({connecting:!1,errorMsg:w.message}),P(w.message,"error")}})}async function rs(e,t){const s=new AbortController,a=setTimeout(()=>s.abort(),12e3);try{const n=await fetch(`${Ws}${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),signal:s.signal}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"تعذر التحقق من الخادم");return o}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"):n}finally{clearTimeout(a)}}async function xo(e){return rs("/api/vip/auth",{passcode:e})}async function So(e){return rs("/api/vip/guest-verify",{inviteKey:e})}async function ko(e){return rs("/api/vip/rotate",{token:e})}function ss(e){if(!e)return;const t=JSON.stringify({hostToken:e});fetch(`${Ws}/api/vip/revoke`,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0,credentials:"omit"}).catch(()=>{})}const Ds=new Map;function it({modeCode:e="MODE // 00",modeLabel:t="غرفة شلتنا",modeIcon:s="sparkles",pillClass:a="is-live",countText:n="",seenCount:o=0,isHost:l=!1,leaveAction:d="leave-room",leaveLabel:p="خروج"}={}){return`
    <div class="bc-lobby-head">
      <div class="bc-lobby-head-meta">
        <span class="bc-tech-label">
          <span class="bc-tech-dot" aria-hidden="true"></span>
          <span>${b(e)}</span>
        </span>
        <span class="pill ${a}">
          ${y(s,13)}
          <span>${b(t)}</span>
        </span>
        ${n?`<span class="pill is-live tabular"><span class="live-dot"></span><span dir="ltr">${b(n)}</span></span>`:""}
      </div>
      <div class="bc-lobby-head-actions">
        ${l&&o>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory" title="تصفير سجل الأسئلة المستخدمة">
            ${y("refresh",13)}
            <span>تصفير السجل</span>
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" style="min-height:32px;padding:4px 10px;font-size:0.76rem" data-action="${b(d)}">
          ${y("arrowLeft",14)}
          <span>${b(p)}</span>
        </button>
      </div>
    </div>
  `}function rt({code:e="",techLabel:t="LOBBY // ACCESS CODE",caption:s="أرسل الكود أو الرابط للشلة",isVip:a=!1,copyLinkAction:n="copy-link",copyLinkLabel:o="نسخ رابط الدعوة",copyCodeAction:l="copy-code",whatsappAction:d="share-whatsapp",whatsappLabel:p="إرسال واتساب"}={}){const u=String(e||"").slice(0,6).split("");return`
    <div class="bc-boarding-pass">
      <div class="bc-bp-header">
        <span class="bc-tech-label">${b(t)}</span>
        <span class="bc-bp-caption">${b(s)}</span>
      </div>

      ${!a&&u.length?`
        <div class="bc-code-tiles" data-code-tiles="1" aria-label="كود الغرفة ${b(e)}">
          ${u.map((m,v)=>`<span class="bc-code-tile tabular" style="--digit-i:${v}">${b(m)}</span>`).join("")}
        </div>
      `:""}

      <div class="bc-bp-tear" aria-hidden="true"></div>

      <div class="bc-invite-actions ${a?"is-two-col":""}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="${b(n)}">
          ${y("copy",14)}
          <span>${b(o)}</span>
        </button>
        ${a?"":`
          <button type="button" class="btn btn-ghost btn-sm" data-action="${b(l)}">
            ${y("check",14)}
            <span>نسخ الكود</span>
          </button>
        `}
        <button type="button" class="btn bc-btn-whatsapp btn-sm" data-action="${b(d)}">
          ${y("share",14)}
          <span>${b(p)}</span>
        </button>
      </div>
    </div>
  `}function lt({players:e=[],maxPlayers:t=6,myId:s="",isHost:a=!1,showCapacity:n=!0,capacityValues:o=[2,4,6,8,10],gameMode:l="classic",spectators:d=[],title:p="الشلة المتصلة",emptyText:u="بانتظار لاعب...",roleLabelFn:m=null,teamPillFn:v=null,allowTransferHost:S=!0}={}){const E=e.length,w=Math.max(E,Math.min(10,Number(t)||4)),c=Math.max(0,w-E);return`
    <div class="bc-roster-card">
      <div class="bc-roster-head">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="field-label" style="color:var(--text-primary)">${b(p)} (${E}/${t})</span>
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
                  style="min-height:28px;padding:2px 6px;font-size:0.72rem"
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
        ${e.map((f,r)=>{const z=typeof m=="function"?m(f):{text:f.isHost?"قائد الغرفة":f.id===s?"أنت — متصل":"متصل",color:f.isHost?"var(--accent-gold-bright)":"var(--status-success)"};return`
            <div class="roster-card ${f.isHost?"is-host":""}">
              <span class="player-dot" style="background:${Ee(f.color)}">${r+1}</span>
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${b(f.name)}
                </div>
                <div style="font-size:0.71rem;color:${z.color}">
                  ${b(z.text)}
                </div>
              </div>
              ${typeof v=="function"?v(f):""}
              ${S&&a&&!f.isHost?`
                <button
                  type="button"
                  class="icon-btn"
                  style="width:28px;height:28px;border-radius:8px"
                  data-action="transfer-host"
                  data-player="${b(f.id)}"
                  title="نقل القيادة إلى ${b(f.name)}"
                  aria-label="نقل القيادة"
                >${y("crown",13)}</button>
              `:""}
            </div>
          `}).join("")}

        ${Array.from({length:c},(f,r)=>`
            <div class="roster-slot-empty" aria-hidden="true">
              <span class="roster-slot-idx">${String(E+r+1).padStart(2,"0")}</span>
              <span class="roster-slot-label">${b(u)}</span>
            </div>
          `).join("")}
      </div>

      ${d.length?`
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
          <span class="pill is-violet" style="padding:2px 8px;font-size:0.72rem">${y("eye",12)} <span>الجمهور (${d.length})</span></span>
          <span style="font-size:0.75rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${d.map(f=>b(f.name)).join(" • ")}
          </span>
        </div>
      `:""}
      ${l==="teams"&&a?'<span style="font-size:0.71rem;color:var(--text-muted)">اضغط شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>':""}
    </div>
  `}function ne({id:e="seg",label:t="",options:s=[],activeValue:a,action:n="",dataAttr:o="value",editable:l=!0,sandThumb:d=!1}={}){return`
    <div class="bc-seg-block">
      ${t?`<span class="field-label">${b(t)}</span>`:""}
      <div class="bc-seg-track ${d?"is-sand-thumb":""}" data-seg-id="${b(e)}" role="radiogroup" aria-label="${b(t)}">
        <span class="bc-seg-thumb" aria-hidden="true"></span>
        ${s.map(p=>{const u=String(p.value)===String(a);return`
            <button
              type="button"
              role="radio"
              aria-checked="${u}"
              class="bc-seg-opt tabular ${u?"is-active":""}"
              data-action="${b(n)}"
              data-${b(o)}="${b(p.value)}"
              ${l?"":"disabled"}
            >
              ${p.icon?y(p.icon,13):""}
              <span>${b(p.label)}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function te({ctaHtml:e="",helperText:t="",screenLevel:s=!1}={}){return`
    <div class="bc-sticky-footer ${s?"is-screen-level":""}">
      <div class="bc-sticky-cta-row">
        ${e}
      </div>
      ${t?`<p class="bc-sticky-helper">${b(t)}</p>`:""}
    </div>
  `}function ca(e=document){const t=document.documentElement.dataset.reducedMotion==="true";e.querySelectorAll(".bc-seg-track").forEach(a=>{const n=a.querySelector(".bc-seg-thumb"),o=a.querySelector(".bc-seg-opt.is-active");if(!n||!o){n&&(n.style.opacity="0");return}const l=a.dataset.segId||"",d=o.offsetLeft,p=o.offsetWidth;if(!p)return;const u=l?Ds.get(l):null;if(l&&Ds.set(l,{x:d,w:p}),n.style.opacity="1",!u||t||Math.abs(u.x-d)<1&&Math.abs(u.w-p)<1){_.set(n,{x:d,width:p});return}_.killTweensOf(n),_.fromTo(n,{x:u.x,width:u.w},{x:d,width:p,duration:.38,ease:"back.out(1.45)",overwrite:"auto"})})}function Ps(){const e=document.querySelector('[data-code-tiles="1"]');e&&(e.classList.remove("is-copied"),e.offsetWidth,e.classList.add("is-copied"))}if(typeof window<"u"){let e=null;window.addEventListener("resize",()=>{clearTimeout(e),e=setTimeout(()=>ca(document),90)},{passive:!0})}function $o(e){const t=e.spyGateMode!=="online",s=Math.min(8,Math.max(3,e.spyPlayerCount||4));return`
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
            ${Us.map(a=>{const n=e.spyCat===a.id;return`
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
            ${ne({id:"spy-duration",label:"مدة النقاش",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
            ${ne({id:"spy-player-count",label:"اللاعبون (3–8)",activeValue:s,action:"select-spy-count",dataAttr:"count",sandThumb:!0,options:[3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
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
                  value="${b(e.localNames[n]||`لاعب ${n+1}`)}"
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
          ${ne({id:"spy-duration",label:"مدة النقاش والأسئلة",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
          <div class="field">
            <label class="field-label" for="spy-host-name">اسمك داخل غرفة الجاسوس</label>
            <input
              id="spy-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اسمك باللعبة"
              value="${b(e.myName)}"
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
  `}function Mo(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-spy" aria-label="غرفة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md">
        ${it({modeCode:"MODE // 04",modeLabel:"لعبة الجاسوس",modeIcon:"eye",pillClass:"is-crimson",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${rt({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"يلزم 3 لاعبين على الأقل للبدء"})}

        ${lt({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[4,6,8,10],title:"المتواجدون الآن",emptyText:"بانتظار محقق...",allowTransferHost:!1})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">مجال الكلمة السرية ${t?"":"— يتحكم به القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">SPY DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Us.map(a=>{const n=e.spyCat===a.id;return`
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

        ${te(t?{ctaHtml:`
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
  `}function Co(e){var o;const t=e.spyState;if(!t)return"";const s=e.playMode==="local"||e.role==="host";if(t.phase==="reveal_roles"){const l=e.players[t.revealIdx],d=t.spyIds.includes(l==null?void 0:l.id);return t.cardVisible?`
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md" style="text-align:center;border-color:${d?"var(--accent-crimson-border)":"var(--status-success-border)"}">
          <span class="pill ${d?"is-crimson":"is-live"}" style="margin:0 auto">
            ${y(d?"skull":"check",15)}
            <span>${d?"أنت الجاسوس الدخيل!":"أنت من الشلة"}</span>
          </span>
          <div class="field-label">التصنيف: ${b(t.categoryLabel)}</div>
          ${d?`
            <h2 class="hero-title" style="font-size:1.85rem"><span>أنت الجاسوس!</span></h2>
            <p class="hero-sub">ما عندك الكلمة السرية! استمع لأسئلة الشلة وحاول تتصرف طبيعي وتخمن الكلمة بدون ما تنكشف.</p>
          `:`
            <div style="font-size:0.86rem;color:var(--text-muted)">الكلمة السرية هي:</div>
            <h2 class="hero-title" style="font-size:2.2rem;color:#6ee7b7">${b(t.secretWord)}</h2>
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
              ${y("arrowLeft",13)} <span>خروج</span>
            </button>
            <span class="pill is-crimson tabular">${t.revealIdx+1} / ${e.players.length}</span>
          </div>
          <div class="privacy-shield">
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${Ee(l==null?void 0:l.color)}">
              ${t.revealIdx+1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${b((l==null?void 0:l.name)||"")}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold" data-action="spy-show-card">
              ${y("eye",19)}
              <span>اكشف بطاقتي سراً</span>
            </button>
          </div>
        </section>
      `}if(t.phase==="discuss"){const l=Math.floor((t.timeLeft||0)/60),d=String((t.timeLeft||0)%60).padStart(2,"0"),p=e.playMode==="online"?t.myIsSpy:!1;return`
      <section class="screen mode-spy" aria-label="مرحلة النقاش">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${y("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${y("eye",14)} <span>التصنيف: ${b(t.categoryLabel)}</span></span>
            </div>
            <span id="spy-timer-pill" class="pill timer-pill tabular ${t.timeLeft<=20?"is-urgent":""}">
              ${y("clock",14)}
              <span id="spy-timer-val">${l}:${d}</span>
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
                  <strong style="font-size:1.55rem;color:#6ee7b7">${b(t.myWord||"")}</strong>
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
            <span>«${b(t.starterQuestion)}»</span>
          </div>

          <p class="hero-sub" style="text-align:center">كل لاعب يسأل غيره سؤالاً سريعاً — ولما تشكون بأحد ابدؤوا التصويت!</p>

          ${s?`
            <button type="button" class="btn btn-primary" data-action="spy-start-vote">
              ${y("target",19)}
              <span>ابدأ التصويت لكشف الجاسوس</span>
            </button>
          `:`
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ التصويت...</span>
            </div>
          `}
        </div>
      </section>
    `}if(t.phase==="vote"){const l=(o=t.votes)==null?void 0:o[e.myId],d=Object.keys(t.votes||{}).length,p=e.playMode==="local";return`
      <section class="screen mode-spy" aria-label="التصويت لكشف الجاسوس">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${y("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${y("target",14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${p?"":`<span class="pill tabular">${d}/${e.players.length}</span>`}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${e.isSpectator?"أنت في وضع الجمهور — تتابع التصويت مباشرة 👁️":p?"اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:":l?"تم تثبيت صوتك — بانتظار البقية...":"اختر اللاعب اللي تشك إنه الجاسوس:"}
          </p>

          <div class="options-grid">
            ${e.players.map(u=>{const m=e.isSpectator||!p&&(!!l||u.id===e.myId);return`
                <button
                  type="button"
                  class="option-btn ${l===u.id?"is-picked":""}"
                  data-action="spy-cast-vote"
                  data-target="${b(u.id)}"
                  ${m?"disabled":""}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${Ee(u.color)}">?</span>
                  <span>${b(u.name)}</span>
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
    `}if(t.phase==="spy_guess"){const l=e.players.filter(p=>t.spyIds.includes(p.id)).map(p=>p.name).join(" و "),d=e.playMode==="local"||t.myIsSpy;return`
      <section class="screen mode-spy" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel bc-console-panel stack-md">
          <span class="pill is-gold" style="margin:0 auto">
            ${y("crown",15)}
            <span>تم كشف الجاسوس: ${b(l)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${d?"إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!":`بانتظار ${b(l)} يخمن الكلمة السرية...`}
          </p>
          <div class="options-grid">
            ${(t.guessOptions||[]).map(p=>`
              <button
                type="button"
                class="option-btn"
                data-action="spy-guess-word"
                data-word="${b(p)}"
                ${d?"":"disabled"}
              >
                <span>${b(p)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </section>
    `}const a=e.players.filter(l=>t.spyIds.includes(l.id)).map(l=>l.name).join(" و "),n=t.winner==="crew";return`
    <section class="screen mode-spy" aria-label="نتيجة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md" style="text-align:center">
        <span class="bc-tech-label" style="margin:0 auto">SCOREBOARD // SPY RESULT</span>
        <span class="pill ${n?"is-live":"is-crimson"}" style="margin:0 auto">
          ${y(n?"trophy":"skull",16)}
          <span>${n?"فازت الشلة!":"انتصر الجاسوس!"}</span>
        </span>
        <h2 class="hero-title" style="font-size:1.55rem">${b(t.resultHeadline||"")}</h2>
        <div class="bc-ticket-card stack-xs" style="align-items:center">
          <span class="bc-tech-label">SECRET // REVEAL</span>
          <span class="field-label">الكلمة السرية كانت</span>
          <strong style="font-size:1.7rem;color:#6ee7b7">${b(t.secretWord)}</strong>
          <span style="font-size:0.86rem;color:var(--accent-gold-bright)">الجاسوس: ${b(a)}</span>
        </div>

        ${te({ctaHtml:s?`<button type="button" class="btn btn-primary bc-sticky-cta" data-action="spy-rematch">${y("replay",18)} <span>جولة جديدة ←</span></button>
               <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room"><span>الرئيسية</span></button>`:'<button type="button" class="btn btn-ghost bc-sticky-cta" data-action="leave-room"><span>العودة للرئيسية</span></button>',helperText:s?"":"بانتظار قائد الغرفة يبدأ جولة جديدة..."})}
      </div>
    </section>
  `}function To(e){const t=e.tabooGateMode!=="online",s=e.tabooPlayerCount||4,a=[2,4,6,8].includes(s)?s:4;return`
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
            ${Ba.map(n=>{const o=e.tabooCat===n.id;return`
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
            ${ne({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
            ${ne({id:"taboo-count",label:"اللاعبون (فريقين)",activeValue:a,action:"select-taboo-count",dataAttr:"count",sandThumb:!0,options:[2,4,6,8].map(n=>({value:n,label:`${n}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:a},(n,o)=>`
              <div class="field">
                <label class="field-label" for="tb-p-${o}">${o%2===0?"قرمزي":"ذهبي"} — لاعب ${o+1}</label>
                <input id="tb-p-${o}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${b(e.localNames[o]||`لاعب ${o+1}`)}" data-input="localName" data-index="${o}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-local">
            ${y("ban",18)}
            <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${ne({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
          <div class="field">
            <label class="field-label" for="tb-host-name">اسمك داخل الغرفة</label>
            <input id="tb-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: خالد" value="${b(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="create-taboo-online" ${e.connecting?"disabled":""}>
            ${y("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة الكلمة الممنوعة ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Io(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-taboo" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel bc-console-panel stack-md">
        ${it({modeCode:"MODE // 03",modeLabel:"الكلمة الممنوعة",modeIcon:"ban",pillClass:"is-gold",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${rt({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"فريقين — يلزم لاعبين على الأقل"})}

        ${lt({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[2,4,6,8],gameMode:"teams",title:"اللاعبون والفرق",emptyText:"بانتظار عضو فريق...",allowTransferHost:!1,teamPillFn:a=>t?`<button type="button" class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}" data-action="toggle-player-team" data-player="${b(a.id)}">${a.team==="gold"?"ذهبي":"قرمزي"}</button>`:`<span class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}">${a.team==="gold"?"ذهبي":"قرمزي"}</span>`})}

        ${te(t?{ctaHtml:`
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
  `}function Eo(e){var p,u;const t=e.tabooState;if(!t)return"";const s=e.playMode==="local",a=e.role==="host",n=((p=t.cards)==null?void 0:p[t.cardIndex])||null,o=t.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي",l=s||(a?t.describerId===e.myId||((u=e.players.find(m=>m.id===e.myId))==null?void 0:u.team)!==t.activeTeam:t.canSeeCard),d=s||t.isDescriber||a&&l;if(t.phase==="done"){const m=t.redScore>t.goldScore?"فوز الفريق القرمزي! 🏆":t.goldScore>t.redScore?"فوز الفريق الذهبي! 🏆":"تعادل مثير بين الفريقين!";return`
      <section class="screen mode-taboo" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel bc-console-panel stack-md" style="text-align:center">
          <div class="bc-ticket-card stack-xs" style="align-items:center">
            <span class="bc-tech-label">SCOREBOARD // TABOO FINAL</span>
            <span class="pill is-gold" style="margin:0 auto">${y("crown",15)} <span>نهاية الكلمة الممنوعة</span></span>
            <h1 class="hero-title" style="font-size:1.65rem"><span>${m}</span></h1>
          </div>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${t.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">VS</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${t.goldScore}</strong></div>
          </div>
          ${te({ctaHtml:`
              ${s||a?`<button type="button" class="btn btn-gold bc-sticky-cta" data-action="taboo-replay">${y("replay",18)} <span>جولة جديدة ←</span></button>`:""}
              <button type="button" class="btn ${s||a?"btn-ghost btn-sm":"btn-gold bc-sticky-cta"}" data-action="back-home"><span>الرئيسية</span></button>
            `})}
        </div>
      </section>
    `}return`
    <section class="screen mode-taboo" aria-label="ساحة الكلمة الممنوعة">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من الجولة">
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
          <h2 class="hero-title" style="font-size:1.55rem">دور <span>${b(t.describerName)}</span></h2>
          <p class="hero-sub">اشرح الكلمة لفريقك (${o}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
          ${s||a?`
            <button type="button" class="btn btn-gold" data-action="taboo-begin-turn">
              ${y("flame",19)}
              <span>جاهز — ابدأ العدّ التنازلي (${t.turnDurationSec}ث)</span>
            </button>
          `:'<span class="pill is-violet">بانتظار بدء الدور...</span>'}
        </div>
      `:t.phase==="turn_end"?`
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-crimson" style="margin:0 auto">${y("clock",15)} <span>انتهى الوقت!</span></span>
          <h2 style="margin:0;font-family:var(--font-display)">ملخص دور ${b(t.describerName)}</h2>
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
          `:'<span class="pill is-gold" style="margin:0 auto">بانتظار الدور التالي...</span>'}
        </div>
      `:`
        <div class="panel stack-md">
          ${l&&n?`
            <div class="taboo-card">
              <span class="field-label" style="color:var(--accent-gold-bright)">الكلمة المطلوب شرحها</span>
              <div class="taboo-target-word">${b(n.word)}</div>
              <div class="taboo-forbidden-box">
                <span class="field-label" style="color:#fda4af;display:flex;align-items:center;justify-content:center;gap:5px">
                  ${y("ban",14)} <span>كلمات ممنوع نطقها!</span>
                </span>
                <div class="taboo-forbidden-list">
                  ${n.forbidden.map(m=>`<span class="taboo-forbidden-chip">${b(m)}</span>`).join("")}
                </div>
              </div>
            </div>
          `:`
            <div class="privacy-shield" style="min-height:220px">
              <span class="pill is-live">${y("users",15)} <span>فريقك يشرح الآن!</span></span>
              <h2 style="margin:0;font-family:var(--font-display)">استمع إلى ${b(t.describerName)} وخمّن الكلمة بسرعة!</h2>
            </div>
          `}

          <div class="taboo-actions-grid">
            ${d?`
              <button type="button" class="btn btn-kids" data-action="taboo-act" data-kind="correct">
                ${y("check",18)} <span>عرفوها! (+1)</span>
              </button>
              <button type="button" class="btn btn-ghost" data-action="taboo-act" data-kind="skip">
                ${y("skip",18)} <span>تخطي</span>
              </button>
            `:""}
            ${l?`
              <button type="button" class="btn btn-primary" style="grid-column:1 / -1" data-action="taboo-act" data-kind="fault">
                ${y("ban",18)} <span>نطق كلمة ممنوعة! (-1)</span>
              </button>
            `:""}
          </div>
        </div>
      `}
    </section>
  `}function zo(e){const t=ot(),s=os(),a=Ht();return`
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
            <span style="font-size:0.78rem;color:#a7f3d0">أداؤك أعلى من ${s.percentile}% من لاعبي اليوم!</span>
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
  `}function Ao(e){const t=e.mlGateMode!=="online",s=Math.min(8,Math.max(2,e.localPlayerCount||3));return`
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
            ${Ys.map(a=>{const n=e.mostLikelyCat===a.id;return`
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
            ${ne({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
            ${ne({id:"ml-local-count",label:"عدد الشلة",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="ml-p-${n}">لاعب ${n+1}</label>
                <input id="ml-p-${n}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${b(e.localNames[n]||`لاعب ${n+1}`)}" data-input="localName" data-index="${n}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-ml-local">
            ${y("users",18)} <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${ne({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",sandThumb:!0,options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
          <div class="field">
            <label class="field-label" for="ml-host-name">اسمك داخل الغرفة</label>
            <input id="ml-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: أحمد" value="${b(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-ml-online" ${e.connecting?"disabled":""}>
            ${y("wifi",18)} <span>${e.connecting?"جاري فتح الغرفة...":"افتح غرفة «مين فينا؟» ←"}</span>
          </button>
        `}
      </div>
    </div>
  `}const Os=[{id:"daily",indexLabel:"01",statusBadge:"01 // LIVE",metaStrip:"10 أسئلة يومية • 1+ لاعب",title:"تحدي اليوم العالمي",subtitle:"10 أسئلة يومية موحّدة لكل اللاعبين",cta:"ابدأ تحدي اليوم",action:"open-daily-modal",themeClass:"kc-emerald",tag:"يومي",patternSvg:`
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
    `}];let Lt=0,je=null,Vs=!1;function St(){const e=document.getElementById("app-splash");e&&(e.classList.add("is-hidden"),_.set(e,{clearProps:"all"}))}function Lo(){St(),je&&(je(),je=null)}function _o(){if(St(),document.documentElement.dataset.reducedMotion==="true")return;const e=document.querySelector(".bc-topbar"),t=document.querySelector(".screen > .panel"),s=document.querySelector(".screen > .reaction-bar"),a=_.timeline();e&&a.fromTo(e,{opacity:0,y:-16,scale:.96},{opacity:1,y:0,scale:1,duration:.35,ease:"power3.out",clearProps:"transform,opacity"},0),t&&a.fromTo(t,{opacity:0,y:-32},{opacity:1,y:0,duration:.68,ease:"elastic.out(1, 0.65)",clearProps:"transform,opacity"},.14),s&&a.fromTo(s,{opacity:0,y:24,scale:.94},{opacity:1,y:0,scale:1,duration:.52,ease:"elastic.out(1, 0.62)",clearProps:"transform,opacity"},.28)}function Do(){const e=ot(),t=!!os();return`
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
        <svg class="kc-arc-track" viewBox="0 0 960 96" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id="kcArrowR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" opacity="0.65" />
            </marker>
            <marker id="kcArrowL" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 10 1 L 1 5 L 10 9 z" fill="currentColor" opacity="0.65" />
            </marker>
          </defs>
          <!-- Outer sweeping orbital dial crown cleanly ABOVE the cards -->
          <path class="kc-arc-outer" d="M 38 82 Q 480 10 922 82" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray="8 8" opacity="0.38" marker-start="url(#kcArrowL)" marker-end="url(#kcArrowR)" />
          <!-- Inner fine concentric calibration arc -->
          <path class="kc-arc-inner" d="M 136 88 Q 480 32 824 88" fill="none" stroke="currentColor" stroke-width="1.15" stroke-dasharray="4 10" opacity="0.24" />
          <!-- Subtle broadcast dial tick marks -->
          <line x1="255" y1="45" x2="258" y2="55" stroke="currentColor" stroke-width="1.4" opacity="0.32" />
          <line x1="368" y1="29" x2="369" y2="39" stroke="currentColor" stroke-width="1.4" opacity="0.38" />
          <line x1="592" y1="29" x2="591" y2="39" stroke="currentColor" stroke-width="1.4" opacity="0.38" />
          <line x1="705" y1="45" x2="702" y2="55" stroke="currentColor" stroke-width="1.4" opacity="0.32" />
          <!-- Tactile golden broadcast pointer pointing cleanly onto the centered card below -->
          <g class="kc-dial-pointer" id="kc-dial-pointer">
            <line x1="480" y1="16" x2="480" y2="52" stroke="#f4b942" stroke-width="2.2" opacity="0.82" />
            <polygon points="480,64 472,50 488,50" fill="#f4b942" opacity="0.95" />
          </g>
        </svg>

        <!-- Dual Counter-Rotating Portal Ring visible during Stage 3 card spiral & ejection -->
        <svg class="kc-vortex-ring" id="kc-vortex-ring" viewBox="0 0 240 170" aria-hidden="true">
          <ellipse class="kc-vortex-outer" cx="120" cy="85" rx="104" ry="66" fill="none" stroke="#f4b942" stroke-width="2.2" stroke-dasharray="22 10" opacity="0.88" />
          <ellipse class="kc-vortex-inner" cx="120" cy="85" rx="82" ry="51" fill="none" stroke="#f43f5e" stroke-width="1.7" stroke-dasharray="10 12" opacity="0.78" />
        </svg>

        <div class="kc-track" id="kc-track">
          ${Os.map((s,a)=>{const n=s.id==="daily"&&t?`مكتمل اليوم — سلسلتك ${e.currentStreak} يوم`:s.subtitle,o=s.id==="daily"||s.id==="spy"||s.id==="vip"?"is-icon-spin":"is-icon-slide";return`
              <article
                class="kc-card ${s.themeClass} ${o}"
                data-kc-index="${a}"
                data-kc-action="${s.action}"
                role="group"
                aria-label="${b(s.title)}"
              >
                <div class="kc-card-scene">
                  <div class="kc-card-inner">
                    <!-- Bottom / Back Plate: Contrasting Rich Colored Mechanical Sliding Drawer -->
                    <div class="kc-mech-drawer">
                      <div class="kc-drawer-rail" aria-hidden="true">
                        <span class="kc-drawer-grip"></span>
                        <span class="kc-drawer-meta">${b(s.metaStrip)}</span>
                      </div>
                      <p class="kc-card-sub">${b(n)}</p>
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
                            <span>${b(s.statusBadge)}</span>
                          </span>
                          <span class="kc-accent-rail kc-float-breathe-line" style="--float-delay:${(a*.42).toFixed(2)}s" aria-hidden="true"></span>
                          <span class="kc-card-tag">${b(s.id==="daily"&&t?"مكتمل ✓":s.tag)}</span>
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
                          <h3 class="kc-card-title">${b(s.title)}</h3>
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
        ${Os.map((s,a)=>`
          <button
            type="button"
            class="kc-dot ${a===Lt?"is-active":""}"
            data-kc-dot="${a}"
            aria-label="${b(s.title)}"
          ></button>
        `).join("")}
      </div>
    </section>
  `}function Po({onLaunchAction:e}={}){var ms;je&&(je(),je=null);const t=document.getElementById("kc-stage"),s=document.getElementById("kc-track");if(!t||!s){St();return}const a=Array.from(s.querySelectorAll(".kc-card")),n=Array.from(document.querySelectorAll("#kc-dots .kc-dot")),o=document.querySelector('[data-kc-dir="prev"]'),l=document.querySelector('[data-kc-dir="next"]'),d=document.getElementById("kc-vortex-ring"),p=document.getElementById("kc-dial-pointer"),u=a.length,m=document.documentElement.dataset.reducedMotion==="true",v={pos:Lt};let S=null,E=!1,w=Lt;function c(){!p||m||(_.killTweensOf(p),_.fromTo(p,{y:-4,scaleY:.72,transformOrigin:"50% 0%"},{y:0,scaleY:1,duration:.34,ease:"elastic.out(1.2, 0.45)"}))}function f(x){return(Math.round(x)%u+u)%u}function r(x,V){let B=x-V;for(;B>u/2;)B-=u;for(;B<-u/2;)B+=u;return B}function z(x,V){const B=t.clientWidth||360,N=B<365,K=B<560,de=B>=560&&B<860,fe=N?Math.min(168,B*.52):K?Math.min(182,B*.54):de?Math.min(228,B*.34):Math.min(264,B*.33),pe=K?18:de?26:32,Y=r(x,V),J=Math.abs(Y),le=J<.002;return{d:Y,absD:J,x:le?0:-Y*fe,y:le?0:J*J*pe,rotation:le?0:-Y*(K?6:8.5),rotationY:le||K?0:Y*12,scale:le?1:Math.max(.74,1-J*.13),opacity:J>2.25?0:Math.max(.28,1-Math.max(0,J-.9)*.38),hidden:J>2.25,zIndex:30-Math.round(J*6),isCenter:J<.36}}let L=null;function R(){L||(L=requestAnimationFrame(()=>{L=null,A()}))}function A(){if(E)return;const x=f(v.pos);x!==w&&(w=x,h.carouselTick(),c()),Lt=x,a.forEach((V,B)=>{const N=z(B,v.pos);if(N.hidden){V.style.visibility="hidden",V.style.pointerEvents="none",V.classList.remove("is-centered"),V.classList.add("is-far");return}V.style.visibility="visible",_.set(V,{x:N.x,y:N.y,rotation:N.rotation,rotationY:N.rotationY,scale:N.scale,opacity:N.opacity,zIndex:N.zIndex,force3D:"auto"}),V.classList.toggle("is-centered",N.isCenter),V.classList.toggle("is-far",N.absD>1.35),V.style.pointerEvents=N.absD>2?"none":"auto"}),n.forEach((V,B)=>{V.classList.toggle("is-active",B===x)})}function k(x){S&&S.kill();const V=Math.round(x);if(m){v.pos=V,A();return}S=_.to(v,{pos:V,duration:.62,ease:"back.out(1.25)",onUpdate:A,onComplete:()=>{v.pos=f(v.pos),A()}})}function $(x){k(Math.round(v.pos)+x)}let g=!1,T="pending",D=null,C=0,O=0,Z=0,ze=0,we=0,Re=0,Ae=0;const F=x=>{if(!E&&!x.target.closest("button.kc-card-cta")&&(S&&S.kill(),$a(),g=!0,T=x.pointerType==="mouse"?"x":"pending",D=null,C=0,O=x.clientX,Z=x.clientY,we=x.clientX,Re=performance.now(),ze=v.pos,Ae=0,T==="x")){t.classList.add("is-dragging");try{t.setPointerCapture(x.pointerId),D=x.pointerId}catch{}}},Qe=x=>{if(!g)return;const V=x.clientX-O,B=x.clientY-Z;if(T==="pending"){const pe=Math.abs(V),Y=Math.abs(B);if(pe<7&&Y<7)return;if(Y>pe){g=!1,T="y";return}T="x",t.classList.add("is-dragging");try{t.setPointerCapture(x.pointerId),D=x.pointerId}catch{}}C=Math.max(C,Math.abs(V));const N=t.clientWidth||360,K=N<520?Math.min(188,N*.56):Math.min(266,N*.34),de=performance.now(),fe=Math.max(8,de-Re);Ae=(x.clientX-we)/fe,we=x.clientX,Re=de,v.pos=ze+V/K,R()},Xe=x=>{if(!g)return;if(g=!1,t.classList.remove("is-dragging"),D!==null){try{t.releasePointerCapture(D)}catch{}D=null}if(C<8){const B=x.target.closest(".kc-card");if(B){const N=Number(B.dataset.kcIndex),K=r(N,v.pos);Math.abs(K)>.35?k(v.pos+K):typeof e=="function"&&e(B.dataset.kcAction)}return}const V=Math.max(-2,Math.min(2,Ae*1.45));k(v.pos+V)};let dt=null;const j=x=>{if(E)return;const V=Math.abs(x.deltaX),B=Math.abs(x.deltaY);if(V<4&&!x.shiftKey)return;x.preventDefault(),S&&S.kill();const N=V>=B?x.deltaX:x.deltaY;v.pos-=N/260,A(),clearTimeout(dt),dt=setTimeout(()=>k(v.pos),120)},pt=x=>{if(x.key==="ArrowLeft")x.preventDefault(),$(1);else if(x.key==="ArrowRight")x.preventDefault(),$(-1);else if(x.key==="Enter"||x.key===" "){const V=a[f(v.pos)];V&&typeof e=="function"&&(x.preventDefault(),e(V.dataset.kcAction))}};let xe=null;const $t=()=>{E&&xe?xe():$(-1)},ys=()=>{E&&xe?xe():$(1)},ka=n.map((x,V)=>{const B=()=>{if(E&&xe){xe();return}const N=r(V,v.pos);k(v.pos+N)};return x.addEventListener("click",B),{dot:x,fn:B}}),hs=()=>A(),Wt=[],$a=()=>{Wt.forEach(({reset:x})=>x())};m||a.forEach(x=>{const V=x.querySelector(".kc-card-inner"),B=x.querySelector(".kc-back-pattern"),N=x.querySelector(".kc-icon-parallax"),K=x.querySelector(".kc-et-back");if(!V)return;const de=_.quickTo(V,"rotationX",{duration:.42,ease:"power3.out"}),fe=_.quickTo(V,"rotationY",{duration:.42,ease:"power3.out"}),pe=B?_.quickTo(B,"x",{duration:.46,ease:"power3.out"}):null,Y=B?_.quickTo(B,"y",{duration:.46,ease:"power3.out"}):null,J=N?_.quickTo(N,"x",{duration:.36,ease:"power3.out"}):null,le=N?_.quickTo(N,"y",{duration:.36,ease:"power3.out"}):null,se=K?_.quickTo(K,"x",{duration:.42,ease:"power3.out"}):null,Ne=K?_.quickTo(K,"y",{duration:.42,ease:"power3.out"}):null;let Se=!1;const ke=(Me=!1)=>{if(!(!Se&&!Me)){if(Se=!1,x.classList.remove("is-tilting"),_.killTweensOf([V,B,N,K].filter(Boolean)),Me){_.set(V,{rotationX:0,rotationY:0}),B&&_.set(B,{x:0,y:0}),N&&_.set(N,{x:0,y:0}),K&&_.set(K,{x:0,y:0});return}_.to(V,{rotationX:0,rotationY:0,duration:.72,ease:"elastic.out(1, 0.58)"}),B&&_.to(B,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),N&&_.to(N,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),K&&_.to(K,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"})}},$e=Me=>{if(Me.pointerType==="touch"||g||E)return;const Ce=x.getBoundingClientRect();if(!Ce.width||!Ce.height)return;const ut=Math.max(0,Math.min(1,(Me.clientX-Ce.left)/Ce.width)),yt=Math.max(0,Math.min(1,(Me.clientY-Ce.top)/Ce.height)),ht=ut*2-1,W=yt*2-1;Se||(Se=!0,x.classList.add("is-tilting")),de(-W*7.5),fe(ht*7.5),V.style.setProperty("--mx",`${(ut*100).toFixed(1)}%`),V.style.setProperty("--my",`${(yt*100).toFixed(1)}%`),pe&&Y&&(pe(-ht*13),Y(-W*11)),J&&le&&(J(ht*10),le(W*8)),se&&Ne&&(se(-ht*9),Ne(-W*7))},ee=()=>ke(!1);x.addEventListener("pointermove",$e),x.addEventListener("pointerleave",ee),x.addEventListener("pointercancel",ee),Wt.push({reset:ke,destroy:()=>{x.removeEventListener("pointermove",$e),x.removeEventListener("pointerleave",ee),x.removeEventListener("pointercancel",ee),_.killTweensOf([V,B,N,K].filter(Boolean))}})}),t.addEventListener("pointerdown",F),t.addEventListener("pointermove",Qe),t.addEventListener("pointerup",Xe),t.addEventListener("pointercancel",Xe),t.addEventListener("wheel",j,{passive:!1}),t.addEventListener("keydown",pt),o==null||o.addEventListener("click",$t),l==null||l.addEventListener("click",ys),window.addEventListener("resize",hs);let U=null,X=null,Ut=null,qe=!1,Be=null,Le=null;const Yt=[];if(Vs)St(),A();else{Vs=!0,E=!0,_.ticker.lagSmoothing(500,33);const x=document.getElementById("app-splash"),V=x==null?void 0:x.querySelector(".sh-splash-ring-a"),B=x==null?void 0:x.querySelector(".sh-splash-ring-b"),N=x==null?void 0:x.querySelector(".sh-splash-crest"),K=x==null?void 0:x.querySelector(".sh-splash-word"),de=x==null?void 0:x.querySelector(".sh-splash-sub"),fe=x==null?void 0:x.querySelector(".sh-splash-bar span"),pe=document.querySelector(".bc-topbar"),Y=document.querySelector(".bc-hero"),J=Y==null?void 0:Y.querySelector(".bc-echo-1"),le=Y==null?void 0:Y.querySelector(".bc-echo-2"),se=document.querySelector(".bc-console-wrap"),Ne=se?Array.from(se.querySelectorAll(".bc-otp-box")):[],Se=se?Array.from(se.querySelectorAll(".bc-count-pill")):[],ke=document.querySelector(".kc-header"),$e=document.querySelector(".kc-dots"),ee=t.querySelector(".kc-arc-track"),Me=ee==null?void 0:ee.querySelector(".kc-arc-outer"),Ce=ee==null?void 0:ee.querySelector(".kc-arc-inner"),ut=d==null?void 0:d.querySelector(".kc-vortex-outer"),yt=d==null?void 0:d.querySelector(".kc-vortex-inner"),W=(t.clientWidth||360)<640,fs=W?64:118,bs=W?34:62,gs=W?36:52,ue={angle:0,alpha:0,scale:.3,spread:.45},Qt=new Set,vs=a.map((H,q)=>{const ye=z(q,v.pos);return{card:H,idx:q,target:ye}}),He=vs.filter(H=>!H.target.hidden).sort((H,q)=>Math.abs(H.target.d)-Math.abs(q.target.d));vs.filter(H=>H.target.hidden).forEach(({card:H})=>{H.style.visibility="hidden",H.style.pointerEvents="none",H.classList.remove("is-centered"),H.classList.add("is-far")}),He.forEach(({card:H,target:q},ye)=>{H.style.visibility="visible",H.style.zIndex=String(q.zIndex),H.style.pointerEvents="none",H.classList.remove("is-centered"),H.classList.toggle("is-far",q.absD>1.35),H._vortexSlot=ye});const ws=He.length||1,Xt=()=>{const H=ue.angle,q=ue.scale,ye=ue.alpha,_e=fs*ue.spread,De=bs*ue.spread;for(let Pe=0;Pe<He.length;Pe++){const{card:Ge,idx:ie}=He[Pe];if(Qt.has(ie))continue;const Fe=H+Pe/ws*Math.PI*2,he=Math.cos(Fe)*_e,mt=gs+Math.sin(Fe)*De,Jt=Fe*180/Math.PI+90;Ge.style.transform=`translate3d(${he.toFixed(1)}px, ${mt.toFixed(1)}px, 0) rotate(${Jt.toFixed(1)}deg) scale(${q.toFixed(3)})`,Ge.style.opacity=ye.toFixed(3)}};t.classList.add("is-intro-animating"),pe&&_.set(pe,{opacity:0,y:-14}),Y&&_.set(Y,{opacity:0,y:-14,scale:.94}),J&&_.set(J,{x:0,y:0,opacity:0}),le&&_.set(le,{x:0,y:0,opacity:0}),se&&(m?_.set(se,{opacity:0,y:-16,scale:.96}):W?_.set(se,{opacity:0,scale:.24,rotation:-540,y:-28,transformOrigin:"center center"}):_.set(se,{opacity:0,scale:.18,rotation:-720,y:-24,transformOrigin:"center center"})),Ne.length&&!m&&_.set(Ne,{opacity:0,y:10,scale:.86}),Se.length&&!m&&_.set(Se,{opacity:0,y:8,scale:.86}),ke&&_.set(ke,{opacity:0,y:12}),$e&&_.set($e,{opacity:0,y:8}),ee&&_.set(ee,{opacity:0}),p&&!m&&_.set(p,{y:-18,opacity:0}),d&&_.set(d,{opacity:0,scale:.35}),Xt(),x&&(x.classList.remove("is-hidden"),V&&_.set(V,{opacity:0,scale:.42,rotation:-90,transformOrigin:"50% 50%"}),B&&_.set(B,{opacity:0,scale:.55,rotation:90,transformOrigin:"50% 50%"}),N&&_.set(N,{opacity:0,scale:.42,rotation:m?0:-45}),K&&_.set(K,{opacity:0,scale:.7,y:18}),de&&_.set(de,{opacity:0,y:12}),fe&&_.set(fe,{scaleX:0}));let qt=!1;const Zt=()=>{if(qe||qt)return;if(qt=!0,Le&&(Le.disconnect(),Le=null),X=_.timeline(),ke&&X.to(ke,{opacity:1,y:0,duration:.28,ease:"power2.out",clearProps:"transform,opacity"},0),m){ee&&X.to(ee,{opacity:1,duration:.35,clearProps:"opacity"},.08),p&&_.set(p,{clearProps:"transform,opacity"}),He.forEach(({card:Pe,idx:Ge,target:ie},Fe)=>{X.call(()=>{Qt.add(Ge);const he=_.fromTo(Pe,{x:ie.x,y:ie.y+24,rotation:ie.rotation,rotationY:ie.rotationY,scale:ie.scale*.9,opacity:0},{x:ie.x,y:ie.y,scale:ie.scale,opacity:ie.opacity,duration:.38,ease:"power2.out",force3D:!0});Yt.push(he)},null,.1+Fe*.06)}),$e&&X.to($e,{opacity:1,y:0,duration:.25,clearProps:"transform,opacity"},.55),X.call(()=>{t.classList.remove("is-intro-animating"),E=!1,A()},null,.9);return}const H=W?.98:1.3,q=W?.48:.62,ye=W?.068:.084,_e=W?.54:.64,De=q+(He.length-1)*ye+_e+.08;ee&&X.to(ee,{opacity:1,duration:.36,ease:"power2.out",clearProps:"opacity"},.04),Me&&X.fromTo(Me,{strokeDashoffset:180},{strokeDashoffset:0,duration:.72,ease:"power2.out",clearProps:"strokeDashoffset"},.04),Ce&&X.fromTo(Ce,{strokeDashoffset:-140},{strokeDashoffset:0,duration:.72,ease:"power2.out",clearProps:"strokeDashoffset"},.08),p&&X.to(p,{y:0,opacity:1,duration:.48,ease:"back.out(2.1)",clearProps:"transform,opacity"},.26),d&&(X.to(d,{opacity:.9,scale:1,duration:.26,ease:"back.out(1.4)"},.02),ut&&X.fromTo(ut,{rotation:0,transformOrigin:"50% 50%"},{rotation:360,duration:H,ease:"power1.inOut"},.02),yt&&X.fromTo(yt,{rotation:0,transformOrigin:"50% 50%"},{rotation:-420,duration:H,ease:"power1.inOut"},.02)),X.to(ue,{alpha:1,scale:W?.5:.52,spread:1.12,duration:.44,ease:"power2.out",onUpdate:Xt},.02),X.to(ue,{angle:W?Math.PI*3.1:Math.PI*4.8,duration:H,ease:"power2.inOut",onUpdate:Xt},.03),He.forEach(({card:Pe,idx:Ge},ie)=>{const Fe=q+ie*ye;X.call(()=>{Qt.add(Ge);const he=z(Ge,v.pos),mt=ue.angle+ie/ws*Math.PI*2,Jt=Math.cos(mt)*(fs*ue.spread),Ca=gs+Math.sin(mt)*(bs*ue.spread);let ft=(mt*180/Math.PI+90)%360;ft>180&&(ft-=360),ft<-180&&(ft+=360);const Ta=_.fromTo(Pe,{x:Jt,y:Ca,rotation:ft,rotationY:0,scale:ue.scale,opacity:ue.alpha,force3D:!0},{x:he.x,y:he.y,rotation:he.rotation,rotationY:he.rotationY,scale:he.scale,opacity:he.opacity,duration:_e,ease:"back.out(1.16)",force3D:!0});Yt.push(Ta),he.isCenter&&c()},null,Fe)}),d&&X.to(d,{opacity:0,scale:1.38,duration:.3,ease:"power2.in"},Math.max(.62,De-.44)),$e&&X.to($e,{opacity:1,y:0,duration:.26,ease:"power2.out",clearProps:"transform,opacity"},Math.max(.66,De-.32)),X.call(()=>{t.classList.remove("is-intro-animating"),E=!1,A()},null,De)},Ma=()=>{if(qe||qt)return;const H=t.getBoundingClientRect(),q=Math.min(H.bottom,window.innerHeight)-Math.max(H.top,0);if((H.height>0?q/H.height:1)>=.45||!("IntersectionObserver"in window)){Zt();return}ke&&_.to(ke,{opacity:1,y:0,duration:.3,clearProps:"transform,opacity"}),Le=new IntersectionObserver(_e=>{_e.some(De=>De.isIntersecting&&De.intersectionRatio>=.42)&&Zt()},{threshold:[.42,.55]}),Le.observe(t),xe=Zt},xs=()=>{qe||U||(Ut=requestAnimationFrame(()=>{if(qe||U)return;U=_.timeline();const H=m?.72:1.05,q=m?.92:W?1.28:1.32,ye=m?.42:W?.86:.94,_e=m?1.25:W?1.98:2.06;x&&(V&&U.to(V,{opacity:1,scale:1.04,rotation:60,duration:.96,ease:"power2.out"},.02),B&&U.to(B,{opacity:1,scale:1,rotation:-80,duration:.96,ease:"power2.out"},.04),N&&U.to(N,{opacity:1,scale:1,rotation:0,duration:.44,ease:"back.out(1.8)"},.04),K&&U.to(K,{opacity:1,scale:1,y:0,duration:.48,ease:"back.out(1.45)"},.1),de&&U.to(de,{opacity:1,y:0,duration:.34,ease:"power2.out"},.26),fe&&U.to(fe,{scaleX:1,duration:.76,ease:"power2.inOut"},.16),U.to(x,{opacity:0,scale:m?1:1.12,duration:.32,ease:"power3.in",onComplete:()=>St()},H)),pe&&U.to(pe,{opacity:1,y:0,duration:.32,ease:"power3.out",clearProps:"transform,opacity"},H+.12),Y&&U.to(Y,{opacity:1,y:0,scale:1,duration:.38,ease:"back.out(1.3)",clearProps:"transform,opacity"},H+.15),J&&U.to(J,{x:W?2.5:3.5,y:W?2.5:3.5,opacity:1,duration:.42,ease:"back.out(1.8)",clearProps:"transform,opacity"},H+.26),le&&U.to(le,{x:W?5:7,y:W?5:7,opacity:1,duration:.48,ease:"back.out(1.8)",clearProps:"transform,opacity"},H+.32),se&&(W&&!m?(U.to(se,{opacity:1,duration:.22,ease:"power1.out"},q),U.to(se,{rotation:0,duration:.62,ease:"power3.out"},q),U.to(se,{scale:1,y:0,duration:.82,ease:"back.out(1.22)",clearProps:"transform,opacity"},q+.08)):U.to(se,{opacity:1,scale:1,rotation:0,y:0,duration:ye,ease:"power3.out",clearProps:"transform,opacity"},q)),Se.length&&!m&&U.to(Se,{opacity:1,y:0,scale:1,duration:.32,stagger:.04,ease:"back.out(1.6)",clearProps:"transform,opacity"},q+.56),Ne.length&&!m&&U.to(Ne,{opacity:1,y:0,scale:1,duration:.34,stagger:.045,ease:"back.out(1.6)",clearProps:"transform,opacity"},q+.62),U.call(Ma,null,_e)}))};((ms=document.fonts)!=null&&ms.ready?Promise.race([document.fonts.ready,new Promise(H=>setTimeout(H,260))]):Promise.resolve()).then(()=>{qe||(document.visibilityState==="hidden"?(Be=()=>{document.visibilityState==="visible"&&(document.removeEventListener("visibilitychange",Be),Be=null,xs())},document.addEventListener("visibilitychange",Be)):xs())})}je=()=>{t.classList.remove("is-intro-animating"),qe=!0,E=!1,Be&&(document.removeEventListener("visibilitychange",Be),Be=null),Le&&(Le.disconnect(),Le=null),Ut&&cancelAnimationFrame(Ut),L&&cancelAnimationFrame(L),U&&U.kill(),X&&X.kill(),Yt.forEach(x=>x.kill()),S&&S.kill(),clearTimeout(dt),t.removeEventListener("pointerdown",F),t.removeEventListener("pointermove",Qe),t.removeEventListener("pointerup",Xe),t.removeEventListener("pointercancel",Xe),t.removeEventListener("wheel",j),t.removeEventListener("keydown",pt),o==null||o.removeEventListener("click",$t),l==null||l.removeEventListener("click",ys),window.removeEventListener("resize",hs),ka.forEach(({dot:x,fn:V})=>x.removeEventListener("click",V)),Wt.forEach(({destroy:x})=>x())}}function Gt(e="classic",t=!0){return ne({id:"game-mode",label:"نظام اللعب",activeValue:e,action:"select-game-mode",dataAttr:"mode",editable:t,options:[{value:"classic",label:"فردي",icon:"trophy"},{value:"teams",label:"فرق",icon:"shield"},{value:"survival",label:"البقاء",icon:"heart"},{value:"buzzer",label:"الجرس",icon:"bell"}]})}function ct(e="all",t=!0,s=""){return ne({id:`${s}difficulty`,label:"مستوى الأسئلة",activeValue:e,action:"select-difficulty",dataAttr:"difficulty",editable:t,options:Ha.map(a=>({value:a.id,label:a.title}))})}function Ue(e=0,t=!0,s=""){return ne({id:`${s}timer`,label:"وقت السؤال",activeValue:e,action:"select-timer",dataAttr:"seconds",editable:t,options:[{value:0,label:"تلقائي"},...Ga.map(a=>({value:a,label:`${a}ث`}))]})}function Ye(e=10,t=!0,s=[8,10,15,20],a=""){return ne({id:`${a}rounds`,label:"عدد الأسئلة",activeValue:e,action:"select-rounds",dataAttr:"rounds",editable:t,sandThumb:!0,options:s.map(n=>({value:n,label:`${n}`}))})}function Oo(e,t=""){const s=e.playMode==="online",a=We.getSeenCount();return`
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
                <span>${b(e.errorMsg)}</span>
              </div>
            </div>
          `:""}

          ${s?Ho(e,t):`<div style="padding:18px 20px">${Go(e,a)}</div>`}
        </div>
      </div>

      <div class="bc-stagger">
        ${Do()}
      </div>

      ${e.showDailyModal?zo():""}
      ${e.showMostLikelyGate?Ao(e):""}
      ${e.showTabooGate?To(e):""}
      ${e.showSpyGate?$o(e):""}
      ${e.showKidsGate?Ro(e):""}
      ${e.showEnglishGate?Vo(e):""}
      ${e.pendingVipInvite?Bo(e):""}
      ${e.showVipGate?No(e):""}
    </section>
  `}function Vo(e){const t=e.engGateMode!=="online",s=Math.min(4,Math.max(1,e.localPlayerCount||1));return`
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
            ${Xs.map(a=>{const n=e.engCat===a.id;return`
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

        ${ct(e.difficulty,!0,"eng-")}

        <div class="bc-settings-pair">
          ${Ue(e.customTimerSec,!0,"eng-")}
          ${Ye(e.roundCount,!0,[8,10,15,20],"eng-")}
        </div>

        ${t?`
          ${ne({id:"eng-local-count",label:"عدد اللاعبين",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"Solo":`${a}`}))})}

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
                  value="${b(e.localNames[n]||`لاعب ${n+1}`)}"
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
              value="${b(e.myName)}"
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
  `}function Ro(e){const t=e.kidsGateMode!=="online",s=Math.min(4,Math.max(1,e.kidsPlayerCount||1));return`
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
            ${Qs.map(a=>{const n=e.kidsCat===a.id;return`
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

        ${ct(e.difficulty,!0,"kids-")}

        <div class="bc-settings-pair">
          ${Ue(e.customTimerSec,!0,"kids-")}
          ${Ye(e.roundCount,!0,[8,10,15],"kids-")}
        </div>

        ${t?`
          ${ne({id:"kids-local-count",label:"عدد الأطفال اللاعبين",activeValue:s,action:"select-kids-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"لاعب 1":`${a}`}))})}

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
                  value="${b(e.localNames[n]||`بطل ${n+1}`)}"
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
              value="${b(e.myName)}"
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
  `}function Bo(e){return`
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
            <span>${b(e.vipGateError)}</span>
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
              value="${b(e.myName)}"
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
  `}function No(e){const t=e.vipGateMode==="online";return`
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
            <span>${b(e.vipGateError)}</span>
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
              value="${b(e.myName)}"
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
  `}function Ho(e,t){const s=String(e.roomCode||t||"").replace(/\D/g,"").slice(0,4),a=[0,1,2,3].map(l=>s[l]||""),n=[{val:1,label:"1"},{val:2,label:"2"},{val:3,label:"3"},{val:4,label:"4"},{val:8,label:"5+"}],o=e.maxPlayers>=5?8:e.maxPlayers||4;return`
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
            value="${b(e.myName)}"
            data-input="myName"
          />
        </div>

        <div class="bc-pills-row">
          <span class="field-label">عدد اللاعبين</span>
          <div class="bc-count-group" role="group" aria-label="عدد اللاعبين">
            ${n.map(l=>`
              <button
                type="button"
                class="bc-count-pill tabular ${o===l.val?"is-active":""}"
                data-action="select-max-players"
                data-count="${l.val}"
              >${l.label}</button>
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
            ${a.map((l,d)=>`
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${l?"is-filled":""}"
                placeholder="0"
                value="${b(l)}"
                data-otp-idx="${d}"
                aria-label="الرقم ${d+1} من كود الغرفة"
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
  `}function Go(e,t){const s=Math.max(2,e.localPlayerCount||2);return`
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
      ${ne({id:"local-player-count",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}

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
              value="${b(e.localNames[n]||`لاعب ${n+1}`)}"
              data-input="localName"
              data-index="${n}"
            />
          </div>
        `).join("")}
      </div>

      ${da(e.selectedCats,!0)}
      ${Gt(e.gameMode,!0)}
      ${ct(e.difficulty,!0)}

      <div class="bc-settings-pair">
        ${Ue(e.customTimerSec,!0)}
        ${Ye(e.roundCount,!0,[8,10,15,20])}
      </div>

      ${te({screenLevel:!0,ctaHtml:`
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-local">
            ${y("zap",18)}
            <span>ابدأ التحدي (${s} لاعبين) ←</span>
          </button>
        `})}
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
        ${Na.map(a=>{const n=e.includes(a.id);return`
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
    </div>
  `}function Fo(e=0){const t=zt,s=360/t.length,a=120,n=120,o=112,l=t.map((d,p)=>{const u=p*s-90,m=u+s,v=u+s/2,S=R=>R*Math.PI/180,E=a+o*Math.cos(S(u)),w=n+o*Math.sin(S(u)),c=a+o*Math.cos(S(m)),f=n+o*Math.sin(S(m)),r=a+o*.61*Math.cos(S(v)),z=n+o*.61*Math.sin(S(v)),L=v>0&&v<180?v-90:v+90;return`
      <path d="M ${a} ${n} L ${E.toFixed(1)} ${w.toFixed(1)} A ${o} ${o} 0 0 1 ${c.toFixed(1)} ${f.toFixed(1)} Z"
        fill="${d.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${r.toFixed(1)}" y="${z.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${L.toFixed(1)} ${r.toFixed(1)} ${z.toFixed(1)})">
        ${b(d.short)}
      </text>
    `}).join("");return`
    <div class="wheel-stage">
      <div class="wheel-pointer" aria-hidden="true">▼</div>
      <div class="wheel-spinner" style="transform:rotate(${e}deg)">
        <svg viewBox="0 0 240 240" width="240" height="240" aria-label="عجلة الأحكام السوداوية">
          ${l}
          <circle cx="${a}" cy="${n}" r="22" fill="#0d0e13" stroke="#fbbf24" stroke-width="3" />
          <text x="${a}" y="${n+1}" fill="#fbbf24" font-size="11" font-weight="900" text-anchor="middle" dominant-baseline="middle">VIP</text>
        </svg>
      </div>
    </div>
  `}function ls(e){const t=e.vipWheelState||{},s=e.playMode==="local"||e.role==="host";return`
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

        ${Fo(t.angle||0)}

        ${t.prompt&&!t.spinning?`
          <div class="wheel-result-card">
            <div class="row-between">
              <span class="pill is-gold">${y("crown",13)} <span>الدور على: ${b(t.targetPlayer||"اللاعب")}</span></span>
              ${t.segment?`<span class="pill is-crimson">${b(t.segment.label)}</span>`:""}
            </div>
            <p style="margin:8px 0 0;font-weight:700;font-size:1rem;line-height:1.55">${b(t.prompt)}</p>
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
  `}function jo(e){const t=e.vipCustomQuestions||[];return`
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
              <span style="font-size:0.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${b(s.text)}</span>
              <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="remove-vip-custom-q" data-index="${a}" aria-label="حذف">
                ${y("close",14)}
              </button>
            </div>
          `).join("")}
        </div>
      `:""}
    </div>
  `}function cs(e,t){const s=e.team==="gold",a=s?"ذهبي":"قرمزي";return t?`
      <button
        type="button"
        class="team-badge ${s?"is-gold-team":"is-red-team"}"
        data-action="toggle-player-team"
        data-player="${b(e.id)}"
        title="اضغط لتبديل الفريق"
      >${a}</button>
    `:`<span class="team-badge ${s?"is-gold-team":"is-red-team"}">${a}</span>`}function pa(e,t="إرسال تفاعل للشلة"){return e<2?"":`
    <div class="reaction-bar" aria-label="${b(t)}">
      ${kt.map(s=>`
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
  `}function Ko(e){if(e.isSpy)return Mo(e);if(e.isTaboo)return Io(e);if(e.isVip)return Yo(e);if(e.isKids)return Uo(e);if(e.isEnglish)return Wo(e);const t=e.role==="host",s=e.players.length,a=We.getSeenCount(),n=!!e.isMostLikely;return`
    <section class="screen ${n?"mode-ml":"mode-main"}" aria-label="غرفة شلتنا">
      <div class="panel bc-console-panel stack-md">
        ${it({modeCode:n?"MODE // 02":"STATUS // LIVE",modeLabel:n?"مين فينا؟":"غرفة شلتنا",modeIcon:n?"users":"flame",pillClass:n?"is-violet":"is-crimson",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${rt({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود أو رابط الدعوة مع الشلة"})}

        ${lt({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,teamPillFn:e.gameMode==="teams"?l=>cs(l,t):null})}

        ${n?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">تصنيف «مين فينا؟»</span>
              <span class="bc-tech-label" style="font-size:0.6rem">VOTE DECK</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${Ys.map(l=>{const d=e.mostLikelyCat===l.id;return`
                  <button type="button" class="cat-chip ${d?"is-selected":""}" data-action="select-ml-cat" data-cat="${l.id}" ${t?"":"disabled"}>
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${d?"#d8b4fe":"var(--text-muted)"}">${y(l.icon,15)}</span>
                    <span class="cat-title">${l.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `:`
          ${da(e.selectedCats,t)}
          ${Gt(e.gameMode,t)}
          ${ct(e.difficulty,t)}
        `}

        <div class="bc-settings-pair">
          ${Ue(e.customTimerSec,t)}
          ${Ye(e.roundCount,t,[8,10,15,20])}
        </div>

        ${te(t?{ctaHtml:`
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
      ${e.showVipWheel?ls(e):""}
    </section>
  `}function Wo(e){const t=e.role==="host",s=e.players.length,a=We.getSeenCount();return`
    <section class="screen mode-eng" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel bc-console-panel is-eng stack-md">
        ${it({modeCode:"MODE // 06",modeLabel:"English Trivia",modeIcon:"globe",pillClass:"is-eng",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${rt({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"Share code or invite link"})}

        ${lt({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"اللاعبون المتصلون",emptyText:"Waiting for player...",roleLabelFn:n=>({text:n.isHost?"Host":n.id===e.myId?"You — Ready":"Ready",color:n.isHost?"#93c5fd":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>cs(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">Categories — التصنيفات ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">GLOBAL BANK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Xs.map(n=>{const o=e.engCat===n.id;return`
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

        ${Gt(e.gameMode,t)}
        ${ct(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Ue(e.customTimerSec,t)}
          ${Ye(e.roundCount,t,[8,10,15,20])}
        </div>

        ${te(t?{ctaHtml:`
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
  `}function Uo(e){const t=e.role==="host",s=e.players.length,a=We.getSeenCount();return`
    <section class="screen mode-kids" aria-label="غرفة الأطفال التعليمية">
      <div class="panel bc-console-panel is-kids stack-md">
        ${it({modeCode:"MODE // 05",modeLabel:"قسم الأطفال",modeIcon:"smile",pillClass:"is-kids",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${rt({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود مع الإخوة والأصدقاء"})}

        ${lt({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"الأبطال المتصلون",emptyText:"بانتظار بطل...",roleLabelFn:n=>({text:n.isHost?"قائد المغامرة":n.id===e.myId?"أنت — جاهز":"جاهز",color:n.isHost?"#fde047":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>cs(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">أقسام الأطفال التعليمية ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">KIDS DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Qs.map(n=>{const o=e.kidsCat===n.id;return`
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

        ${Gt(e.gameMode,t)}
        ${ct(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Ue(e.customTimerSec,t)}
          ${Ye(e.roundCount,t,[8,10,15])}
        </div>

        ${te(t?{ctaHtml:`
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
  `}function Yo(e){const t=e.role==="host",s=e.players.length,a=We.getSeenCount();return`
    <section class="screen mode-vip" aria-label="غرفة VIP الخاصة">
      <div class="panel bc-console-panel is-vip stack-md">
        ${it({modeCode:"ACCESS // VIP",modeLabel:"غرفة كبار الشخصيات",modeIcon:"crown",pillClass:"is-gold",countText:`${s} / 8`,seenCount:a,isHost:t,leaveLabel:"مغادرة"})}

        ${t?rt({isVip:!0,techLabel:"VIP // PRIVATE INVITE",caption:"يدخل ضيفك مباشرة بدون كلمة مرور VIP",copyLinkAction:"copy-vip-link",copyLinkLabel:"نسخ رابط دعوة الضيف",whatsappAction:"share-vip-whatsapp",whatsappLabel:"إرسال الدعوة واتساب"}):""}

        ${lt({players:e.players,maxPlayers:8,myId:e.myId,isHost:t,showCapacity:!1,spectators:e.spectators,title:"أعضاء VIP المتواجدون",emptyText:"بانتظار ضيف VIP...",allowTransferHost:!1,roleLabelFn:n=>({text:n.vipLabel||"عضو VIP",color:"var(--accent-gold-bright)"})})}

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
              ${Fa.map(n=>{const o=e.vipVibe===n.id;return`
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
          ${t?jo(e):""}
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
          ${Ue(e.customTimerSec,t)}
          ${Ye(e.roundCount,t,[8,10,15,20])}
        </div>

        ${te(t?{ctaHtml:`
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
      ${e.showVipWheel?ls(e):""}
    </section>
  `}function vt(){return`
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${kt.map(e=>`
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
  `}function Qo(e=3){const t=Math.max(0,Math.min(3,e));return`<span class="hearts-strip" aria-label="${t} قلوب">${Array.from({length:3},(s,a)=>`<span class="heart-pip ${a<t?"is-full":"is-empty"}">${y("heart",12,2.4)}</span>`).join("")}</span>`}function Xo(e,t){if(e.isSpy)return Co(e);if(e.isTaboo)return Eo(e);const s=t.currentQuestion;if(!s)return"";const a=e.deck.length,n=e.currentIndex+1,o=Math.round(n/Math.max(1,a)*100),l=e.players.filter(c=>!c.eliminated),d=Object.keys(e.answers).length,p=l.length||e.players.length,u=e.playMode==="local"&&e.phase==="reveal"?t.getRankedPlayers()[0]:e.players.find(c=>c.id===t.activePlayerId),m=s.wildcard?xt[s.wildcard]:null,v=e.gameMode==="teams"&&!e.isVip,S=e.gameMode==="survival"&&!e.isVip,E=v?t.getTeamScores():null;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="ساحة التحدي">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من الجولة">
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
          ${S&&u?Qo(u.hearts):""}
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
          ${y("clock",14)}
          <span id="hud-timer-value">${e.phase==="reveal"?"كشف":`${e.timeLeft}ث`}</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${o}%"></div>
      </div>

      ${v&&E?`
        <div class="team-scoreboard">
          <div class="team-score-pill is-red-team">
            <span>الفريق القرمزي</span>
            <strong class="tabular">${E.red}</strong>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:800">VS</span>
          <div class="team-score-pill is-gold-team">
            <span>الفريق الذهبي</span>
            <strong class="tabular">${E.gold}</strong>
          </div>
        </div>
      `:""}

      ${s.isTieBreaker?`
        <div class="wildcard-strip" style="background:linear-gradient(90deg,rgba(225,29,72,0.28),rgba(245,158,11,0.28));border-color:var(--accent-gold-bright)">
          ${y("crown",17)}
          <span>جولة فاصلة لحسم الصدارة — أسرع إجابة صحيحة تحسم اللقب!</span>
        </div>
      `:m?`
        <div class="wildcard-strip">
          ${y(m.id==="double"?"crown":"zap",17)}
          <span>${m.label}</span>
        </div>
      `:""}

      ${e.phase==="pass"?qo(e):Zo(e,t,s)}

      ${e.showCustomModal?si():""}
    </section>
  `}function qo(e){const t=e.players[e.localTurnIndex];return`
    <div class="privacy-shield">
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${Ee(t==null?void 0:t.color)}">
        ${e.localTurnIndex+1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${b((t==null?void 0:t.name)||"")}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${e.localTurnIndex+1} من ${e.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${y("eye",19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `}function Zo(e,t,s){const a=e.phase==="reveal",n=s.cat==="english"||e.isEnglish,o=s.cat==="vip"?{title:"كبار الشخصيات",icon:"crown"}:s.cat==="kids"?ja[s.kidsCat]||{title:"قسم الأطفال",icon:"smile"}:n?Ka[s.engCat]||{title:"English Trivia",icon:"globe"}:qs[s.cat]||{title:"عام",icon:"sparkles"},l=s.author?`سؤال من ${s.author}`:s.cat==="kids"?"قسم الأطفال":n?"English Trivia":Wa[s.type]||"تحدي سريع",d=e.players.find(m=>m.id===t.activePlayerId),p=s.art?Zs[s.art]:null,u=s.artDesc||(p==null?void 0:p.mood)||"";return`
    <article class="question-card ${e.isVip?"is-vip":e.isKids||s.cat==="kids"?"is-kids":n?"is-eng":""}">
      ${p?`
        <div class="vip-art-wrap">
          <img class="vip-art-img" src="${p.src}" alt="${b(u)}" loading="eager" />
          <div class="vip-art-scrim"></div>
          <div class="vip-art-overlay-top">
            <span class="pill is-gold" style="background:rgba(12,10,14,0.82)">
              ${y("crown",13)}
              <span>كبار الشخصيات • ${b(p.mood)}</span>
            </span>
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${b(l)}</span>
          </div>
          ${s.artDesc?`<div class="vip-art-caption">${b(s.artDesc)}</div>`:""}
        </div>
        <div class="vip-question-body">
          ${e.playMode==="local"&&!a&&d?`
            <div style="display:flex"><span class="pill is-gold">دور: ${b(d.name)}</span></div>
          `:""}
          <h2 class="question-text">${b(s.text)}</h2>
        </div>
      `:`
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="pill ${s.cat==="kids"?"is-kids":n?"is-eng":"is-crimson"}">
              ${y(o.icon,13)}
              <span>${o.title}</span>
            </span>
            <span class="pill is-violet">${b(l)}</span>
            ${s.diff&&Cs[s.diff]?`
              <span class="pill is-diff-${s.diff}">${Cs[s.diff]}</span>
            `:""}
          </div>
          ${e.playMode==="local"&&!a&&e.gameMode!=="buzzer"&&d?`
            <span class="pill is-gold">دور: ${b(d.name)}</span>
          `:""}
        </div>
        <h2 class="question-text ${n?"is-ltr":""}" ${n?'dir="ltr"':""}>${b(s.text)}</h2>
      `}
    </article>

    ${a?ti(e,t,s):Jo(e,t,s)}
  `}function Jo(e,t,s){var c;const a=t.activePlayerId,n=e.players.find(f=>f.id===a),o=e.playMode==="online"&&e.answers[a]!==void 0;if(e.isSpectator)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${y("eye",15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${vt()}
    `;if(n!=null&&n.eliminated)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${y("skull",15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${vt()}
    `;if(e.gameMode==="buzzer"&&s.type==="trivia"){const f=e.buzzerHolder,r=e.buzzerLockedOut||[],z=t.getOptionsForQuestion(s),L=s.cat==="english"||e.isEnglish,R=z.length>4||z.some($=>String($.label||"").length>36);if(!f){if(e.playMode==="local")return`
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${y("bell",15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${e.players.map(g=>{const T=r.includes(g.id);return`
                  <button
                    type="button"
                    class="buzzer-player-btn ${T?"is-locked":""}"
                    style="--buzz-color:${Ee(g.color)}"
                    data-action="buzz-claim"
                    data-player="${b(g.id)}"
                    ${T?"disabled":""}
                  >
                    ${y("bell",18)}
                    <span>${b(g.name)}${T?" (مُقفل)":""}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;const $=r.includes(e.myId);return`
        <div class="panel stack-sm" style="text-align:center">
          <button
            type="button"
            class="buzzer-slam-btn ${$?"is-locked":""}"
            data-action="buzz-claim"
            data-player="${b(e.myId)}"
            ${$?"disabled":""}
          >
            ${y("bell",30,2.4)}
            <span>${$?"أخطأت (-50) — بانتظار البقية":"اضغط الجرس الآن!"}</span>
            <small>${$?"لا يمكنك الضغط مجدداً هذه الجولة":"أسرع ضغطة تخطف نقاط ×2 — الخطأ بخصم -50"}</small>
          </button>
        </div>
        ${vt()}
      `}const A=e.players.find($=>$.id===f);return e.playMode==="local"||f===e.myId?`
      <div class="wildcard-strip" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${y("bell",17)}
        <span>الجرس لك يا ${b((A==null?void 0:A.name)||"")}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${R?"is-single-col":""}" ${L?'dir="ltr"':""}>
        ${z.map($=>`
          <button type="button" class="option-btn" data-action="buzz-answer" data-value="${b($.id)}">
            <span>${b($.label)}</span>
          </button>
        `).join("")}
      </div>
    `:`
        <div class="panel stack-sm" style="text-align:center;border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">${y("bell",15)} <span>${b((A==null?void 0:A.name)||"لاعب")} خطف الجرس!</span></span>
          <p class="hero-sub" style="margin:0">بانتظار إجابته خلال ثوانٍ — لو أخطأ سيُفتح الجرس لك فوراً!</p>
        </div>
        ${vt()}
      `}if(o)return`
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${y("check",14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${e.players.map((f,r)=>{const z=e.answers[f.id]!==void 0;return`
              <div class="roster-card ${z?"is-answered":""}" data-wait-id="${b(f.id)}">
                <span class="player-dot" style="background:${Ee(f.color)}">${r+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${b(f.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${z?"var(--status-success)":"var(--text-muted)"}">${z?"جاوب!":"يفكر..."}</div>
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
    `;const l=(n==null?void 0:n.lifelines)||{fifty:!1,time:!1,double:!1},d=l.fifty&&s.type==="trivia"&&Array.isArray(s.options)&&s.options.length>=4&&e.fiftyEliminated.length===0,p=l.time,u=!!((c=e.personalDoubles)!=null&&c[a]),m=l.double&&!u,v=e.isVip?"":`
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${d?"":"disabled"}>
        ${y("scissors",14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${p?"":"disabled"}>
        ${y("clock",14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${u?"is-armed":""}" data-action="use-lifeline" data-kind="double" ${m?"":"disabled"}>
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
          placeholder="${b(s.placeholder||"اكتب إجابتك هنا...")}"
        />
        <button type="submit" class="btn btn-primary">
          ${y("send",18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;const S=t.getOptionsForQuestion(s),E=S.length>4||S.some(f=>String(f.label||"").length>36),w=s.cat==="english"||e.isEnglish;return`
    ${v}
    <div class="options-grid ${E?"is-single-col":""}" ${w?'dir="ltr"':""}>
      ${S.map(f=>{const r=e.fiftyEliminated.includes(f.id);return`
          <button
            type="button"
            class="option-btn ${r?"is-eliminated":""}"
            data-action="pick-answer"
            data-value="${b(f.id)}"
            ${r?"disabled":""}
          >
            <span>${b(f.label)}</span>
          </button>
        `}).join("")}
    </div>
    ${e.playMode==="online"?vt():""}
  `}function ei(e,t,s){if(e.type!=="who"&&e.type!=="poll"||!(t!=null&&t.tally))return"";const a=Object.entries(t.tally).sort((o,l)=>l[1]-o[1]),n=a.reduce((o,[,l])=>o+l,0);return n===0?"":`
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${n})</span>
      ${a.map(([o,l],d)=>{const p=Math.round(l/n*100),u=s.resolveLabel(e,o);return`
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${b(u)}</strong>
              <span class="tabular" style="color:${d===0?"var(--accent-gold-bright)":"var(--text-secondary)"}">${p}% (${l})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${d===0?"is-top":""}" style="width:${p}%"></div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function ti(e,t,s){const a=e.lastRoundResult;if(!a)return"";const n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),o=e.currentIndex>=e.deck.length-1,l=e.playMode==="local"?"local-group":e.myId,d=e.openVotes[l],p=t.getRankedPlayers().slice(0,5);return`
    <div class="stack-md">
      <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center;border-color:var(--status-success-border)">
        <span class="bc-tech-label" style="color:#6ee7b7">ROUND // REVEAL</span>
        <div style="display:flex;align-items:center;gap:7px;font-weight:800;font-size:0.96rem;color:#ecfdf5">
          ${y(s.type==="trivia"?"target":"sparkles",17)}
          <span>${b(a.headline)}</span>
        </div>
      </div>

      ${ei(s,a,t)}

      <div class="answer-pill-grid">
        ${e.players.map(u=>{var S;const m=((S=a.perPlayer)==null?void 0:S[u.id])||{label:"لم يجب",won:!1,earned:0,penalty:0},v=!e.isSpectator&&s.type==="open"&&!d&&u.id!==l&&m.label!=="لم يجب";return`
            <div class="reveal-player-card ${m.won?"is-win":""}">
              <div class="row-between">
                <strong style="font-size:0.84rem;color:${Ee(u.color)}">${b(u.name)}</strong>
                <div style="display:flex;align-items:center;gap:4px">
                  ${m.lostHeart?'<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>':""}
                  ${m.penalty>0?`<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${m.penalty}</span>`:""}
                  ${m.earned>0?`<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${m.earned}${m.doubled?" (×2)":""}</span>`:""}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${b(m.label)}</div>
              ${v?`
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${b(u.id)}">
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
          <span class="pill tabular" style="font-size:0.72rem">أفضل ${p.length}</span>
        </div>
        ${p.map((u,m)=>`
          <div class="leaderboard-row ${m===0?"is-first":""}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${Ee(u.color)}">${m+1}</span>
              <strong style="font-size:0.9rem">${b(u.name)}</strong>
              ${u.streak>=2?`<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${u.streak}×</span>`:""}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)">${u.score}</strong>
          </div>
        `).join("")}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${kt.map(u=>`
          <button
            type="button"
            class="reaction-btn"
            data-action="send-reaction"
            data-reaction="${u.id}"
            aria-label="${u.label}"
            title="${u.label}"
            style="color:${u.color}"
          >${y(u.icon,19,2.2)}</button>
        `).join("")}
      </div>

      ${te({screenLevel:!0,ctaHtml:`
          ${!e.isSpectator&&!e.isKids&&!e.isEnglish&&!e.isDaily&&!(e.isVip&&e.vipMode==="compat")?`
            <button type="button" class="btn btn-ghost btn-sm" data-action="open-custom-modal" title="سؤال من عندي">
              ${y("plus",15)}
              <span>سؤال</span>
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
  `}function si(){return`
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
  `}function ai(e){return e>=85?{label:"توأم روح حقيقي 💘",desc:"تطابق استثنائي في الذوق والمشاعر والتفاصيل!"}:e>=65?{label:"كيمياء نارية 🔥",desc:"انسجام قوي جداً وتفاهم واضح بينكما!"}:e>=45?{label:"انسجام جميل ✨",desc:"نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!"}:{label:"عالم من المفاجآت 🌙",desc:"اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!"}}function ni(e,t){var D;const s=t.getRankedPlayers(),a=s[0],n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),o=e.gameMode==="teams"&&!e.isVip,l=e.gameMode==="survival"&&!e.isVip,d=e.gameMode==="buzzer"&&!e.isVip,p=e.isVip&&e.vipMode==="compat",u=o?t.getTeamScores():null,m=o?u.red>u.gold?"الفريق القرمزي":u.gold>u.red?"الفريق الذهبي":"تعادل الفريقين!":"",v=Math.max(1,e.history.length),S=Math.max(1,e.history.filter(C=>(C==null?void 0:C.type)==="trivia").length),E=e.history.some(C=>(C==null?void 0:C.type)==="trivia"),w=p?e.history.filter(C=>C.compatMatched).length:0,c=p?Math.round(w/v*100):0,f=p?ai(c):null,r=p?"نتيجة مقياس التوافق (VIP)":e.isDaily?"تحدي اليوم العالمي":e.isMostLikely?"نتائج «مين فينا؟»":d?"بطل الجرس السريع":o?"بطل تحدي الفرق":l?"الناجي الأخير في طور البقاء":e.isKids?"بطل مغامرة الأطفال":e.isEnglish?"English Trivia Champion":"زعيم الشلة لهذه الجلسة",z=[...s].filter(C=>C.speedSamples>0).sort((C,O)=>C.totalSpeedMs/C.speedSamples-O.totalSpeedMs/O.speedSamples)[0],L=[...s].filter(C=>C.correctCount>0).sort((C,O)=>O.correctCount-C.correctCount)[0],R=[...s].sort((C,O)=>O.bestStreak-C.bestStreak)[0],A=[...s].sort((C,O)=>(O.clutchCount||0)-(C.clutchCount||0))[0],k=[...s].sort((C,O)=>(O.spotlightCount||0)-(C.spotlightCount||0))[0],$=[s[1]||null,s[0]||null,s[2]||null],g=e.lastMatchRewards;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="نتائج شلتنا">
      <div class="panel bc-console-panel stack-md">
        <div class="bc-ticket-card hero-header">
          <span class="bc-tech-label">SCOREBOARD // FINAL RESULTS</span>
          <span class="pill ${e.isDaily?"is-live":e.isKids?"is-kids":e.isEnglish?"is-eng":"is-gold"}">
            ${y(p?"heart":e.isDaily?"calendar":d?"bell":o?"shield":l?"heart":e.isKids?"smile":e.isEnglish?"globe":"crown",15)}
            <span>${r}</span>
          </span>
          <h1 class="hero-title">
            <span>${b(p?`${c}% توافق!`:o?m:(a==null?void 0:a.name)||"بطل الشلة")}</span>
          </h1>
          <p class="hero-sub tabular">
            ${p?`${f.label} — تطابقت إجابتكما في ${w} من أصل ${v} أسئلة!`:o?`القرمزي ${u.red} نقطة — الذهبي ${u.gold} نقطة`:`جمع ${(a==null?void 0:a.score)||0} نقطة في ${e.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${p?`
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${c}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${c}%</strong>
                <span>${w}/${v} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${f.desc}</p>
          </div>
        `:""}

        ${e.isDaily&&e.dailyResult?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(e.dailyResult.pattern||[]).map(C=>C?"🟩":"🟥").join("")}</div>
            <strong class="tabular">نتيجتك أعلى من ${e.dailyResult.percentile}% من لاعبي اليوم! 🔥 سلسلتك: ${e.dailyResult.streak||1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${y("copy",15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        `:""}

        ${g?`
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${y("sparkles",14)} <span>+${g.earnedXp} XP لملفك</span></span>
            ${(D=g.newlyUnlocked)!=null&&D.length?`
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${g.newlyUnlocked.map(C=>C.title).join("، ")} 🏆
              </span>
            `:`
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:4px 10px" data-action="open-stats-modal">
                <span>عرض ملفك ورتبتك</span>
              </button>
            `}
          </div>
        `:""}

        ${o&&u?`
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>الفريق القرمزي</span><strong class="tabular">${u.red}</strong></div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">VS</span>
            <div class="team-score-pill is-gold-team"><span>الفريق الذهبي</span><strong class="tabular">${u.gold}</strong></div>
          </div>
        `:""}

        ${!p&&s.length>=2?`
          <div class="podium-grid">
            ${$.map((C,O)=>{const Z=O===1?1:O===0?2:3;return C?`
                <div class="podium-col rank-${Z}">
                  <span style="color:${Z===1?"var(--accent-gold-bright)":"var(--text-muted)"}">
                    ${y(Z===1?"crown":"award",Z===1?26:20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${b(C.name)}</strong>
                  <span class="pill ${Z===1?"is-gold":""} tabular">${C.score} نقطة</span>
                </div>
              `:"<div></div>"}).join("")}
          </div>
        `:""}

        ${p?"":`
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${y("zap",18)}</span>
              <span class="field-label" style="font-size:0.74rem">⚡ البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${b((z==null?void 0:z.name)||"—")}</strong>
              ${z?`<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(z.totalSpeedMs/z.speedSamples/1e3).toFixed(1)}ث</span>`:""}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${y("target",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🎯 القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${b((L==null?void 0:L.name)||(a==null?void 0:a.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${L?`${Math.min(100,Math.round(L.correctCount/S*100))}% دقة`:`${(a==null?void 0:a.score)||0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${y("flame",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🔥 ملك السلسلة</span>
              <strong style="font-size:0.86rem">${b((R==null?void 0:R.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(R==null?void 0:R.bestStreak)||0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${y("sparkles",18)}</span>
              <span class="field-label" style="font-size:0.74rem">${A!=null&&A.clutchCount?"🍀 المحظوظ (آخر ثانية)":"😈 نجم الأضواء"}</span>
              <strong style="font-size:0.86rem">${b((A!=null&&A.clutchCount?A.name:k!=null&&k.spotlightCount?k.name:a==null?void 0:a.name)||"—")}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${A!=null&&A.clutchCount?`${A.clutchCount} حاسمة`:"الأكثر حضوراً"}</span>
            </div>
          </div>
        `}

        <div class="stack-xs">
          ${s.map((C,O)=>`
            <div class="leaderboard-row ${O===0?"is-first":""}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${Ee(C.color)}">${O+1}</span>
                <strong>${b(C.name)}</strong>
                ${o?`<span class="team-badge ${C.team==="gold"?"is-gold-team":"is-red-team"}">${C.team==="gold"?"ذهبي":"قرمزي"}</span>`:""}
                ${l?`<span class="pill ${C.eliminated?"is-crimson":"is-live"}" style="padding:1px 6px;font-size:0.7rem">${C.eliminated?"مُقصى":`❤ ${C.hearts}`}</span>`:""}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${E?`<span class="pill tabular" style="font-size:0.74rem">صح: ${C.correctCount}</span>`:""}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${C.score}</strong>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="reaction-bar" aria-label="احتفال الشلة">
          ${kt.map(C=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${C.id}"
              aria-label="${C.label}"
              title="${C.label}"
              style="color:${C.color}"
            >${y(C.icon,19,2.2)}</button>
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

        ${te({ctaHtml:`
            ${n&&!e.isDaily?`
              <button type="button" class="btn btn-primary bc-sticky-cta" data-action="rematch">
                ${y("replay",18)}
                <span>تحدي الثأر ←</span>
              </button>
            `:""}
            <button type="button" class="btn ${n&&!e.isDaily?"btn-ghost btn-sm":"btn-primary bc-sticky-cta"}" data-action="back-home">
              <span>الرئيسية</span>
            </button>
          `,helperText:!n&&!e.isDaily?"بانتظار قائد الغرفة يبدأ جولة الثأر...":""})}
      </div>
    </section>
  `}function oi(e){var v;const t=e.settingsTab==="stats"?"stats":"theme",s=e.activeTheme||"obsidian",a=ia(),n=ot(),o=ln(a.xp),l=a.totalQuestions>0?Math.round(a.totalCorrect/a.totalQuestions*100):0,d=cn(a.catCorrect),p=d?((v=qs[d])==null?void 0:v.title)||d:"لم تتحدد بعد",u=new Set(a.unlocked||[]),m=We.getSeenCount();return`
    <div class="modal-backdrop" data-action="close-settings-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="bc-icon-btn" style="pointer-events:none">${y("settings",18)}</span>
            <div>
              <h3 id="settings-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem">الإعدادات والملف</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">${b(e.myName||"لاعب شلتنا")}</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-settings-modal" aria-label="إغلاق">${y("close",18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t==="theme"?"is-active":""}" data-action="set-settings-tab" data-tab="theme">
            ${y("palette",15)} <span>المظهر والثيم</span>
          </button>
          <button type="button" class="segmented-btn ${t==="stats"?"is-active":""}" data-action="set-settings-tab" data-tab="stats">
            ${y("chart",15)} <span>إحصائياتك ورتبتك</span>
          </button>
        </div>

        ${t==="theme"?`
          <div class="stack-sm">
            ${Rt.map(S=>{const E=s===S.id;return`
                <button type="button" class="theme-card ${E?"is-selected":""}" data-action="select-theme" data-theme="${S.id}">
                  <span class="theme-swatch" style="background:${S.bg};border-color:${S.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${S.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${b(S.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${b(S.desc)}</span>
                  </div>
                  ${E?`<span class="pill is-live">${y("check",13)} <span>مُفعّل</span></span>`:""}
                </button>
              `}).join("")}
          </div>

          <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border-subtle)">
            ${m>0?`
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${y("refresh",14)} <span>تصفير سجل الأسئلة (${m})</span>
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
              <strong class="tabular" style="font-size:1.18rem;color:var(--status-success)">${l}%</strong>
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
            <strong style="font-size:0.88rem;color:var(--accent-gold-bright)">${b(p)}</strong>
          </div>

          <div class="field">
            <span class="field-label">الأوسمة والإنجازات (${u.size} / ${ts.length})</span>
            <div class="grid-2">
              ${ts.map(S=>{const E=u.has(S.id);return`
                  <div class="badge-tile ${E?"is-unlocked":"is-locked"}">
                    <span style="color:${E?"var(--accent-gold-bright)":"var(--text-muted)"}">${y(S.icon,18)}</span>
                    <div style="min-width:0">
                      <strong style="display:block;font-size:0.82rem">${b(S.title)}</strong>
                      <span style="font-size:0.7rem;color:var(--text-muted);display:block">${b(S.desc)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>
        `}
      </div>
    </div>
  `}function es(e,t,s,a,n,o){e.beginPath(),e.moveTo(t+o,s),e.lineTo(t+a-o,s),e.quadraticCurveTo(t+a,s,t+a,s+o),e.lineTo(t+a,s+n-o),e.quadraticCurveTo(t+a,s+n,t+a-o,s+n),e.lineTo(t+o,s+n),e.quadraticCurveTo(t,s+n,t,s+n-o),e.lineTo(t,s+o),e.quadraticCurveTo(t,s,t+o,s),e.closePath()}async function ii(e,t,s=null){var R;if(typeof document<"u"&&((R=document.fonts)!=null&&R.ready))try{await Promise.race([document.fonts.ready,new Promise(A=>setTimeout(A,1200))])}catch{}const a=document.createElement("canvas");a.width=1080,a.height=1350;const n=a.getContext("2d");if(!n)return!1;const o=n.createLinearGradient(0,0,1080,1350);o.addColorStop(0,"#09090F"),o.addColorStop(.5,"#13101B"),o.addColorStop(1,"#08080C"),n.fillStyle=o,n.fillRect(0,0,1080,1350);const l=n.createRadialGradient(220,220,10,220,220,420);l.addColorStop(0,"rgba(225, 29, 72, 0.28)"),l.addColorStop(1,"rgba(225, 29, 72, 0)"),n.fillStyle=l,n.fillRect(0,0,1080,1350);const d=n.createRadialGradient(860,1080,10,860,1080,460);d.addColorStop(0,"rgba(245, 158, 11, 0.24)"),d.addColorStop(1,"rgba(245, 158, 11, 0)"),n.fillStyle=d,n.fillRect(0,0,1080,1350),es(n,56,56,968,1238,42),n.fillStyle="rgba(18, 19, 28, 0.88)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(251, 191, 36, 0.45)",n.stroke(),n.textAlign="center",n.direction="rtl",es(n,370,112,340,62,31),n.fillStyle="rgba(225, 29, 72, 0.22)",n.fill(),n.strokeStyle="rgba(244, 63, 94, 0.55)",n.lineWidth=2,n.stroke(),n.fillStyle="#FDA4AF",n.font="800 30px Cairo, sans-serif",n.fillText("تحدي شلتنا أونلاين",540,153);const p=t[0];let u="زعيم الشلة لهذه الجلسة",m=(p==null?void 0:p.name)||"بطل الشلة",v=`${(p==null?void 0:p.score)||0} نقطة  •  ${e.history.length} جولات`;if(e.isVip&&e.vipMode==="compat"){const A=Math.max(1,e.history.length),k=e.history.filter(g=>g.compatMatched).length,$=Math.round(k/A*100);u="مقياس توافق الشريكين (VIP)",m=`${$}% توافق!`,v=`تطابق في ${k} من ${A} جولات`}else e.isDaily&&e.dailyResult?(u="تحدي اليوم العالمي — شلتنا",m=`${e.dailyResult.correctCount} / ${e.dailyResult.total} صح`,v=`${(p==null?void 0:p.score)||0} نقطة  •  أعلى من ${e.dailyResult.percentile}%`):e.gameMode==="teams"&&s?(u="بطل تحدي الفرق",s.red>s.gold?m="الفريق القرمزي":s.gold>s.red?m="الفريق الذهبي":m="تعادل تاريخي بين الفريقين!",v=`القرمزي ${s.red}  VS  الذهبي ${s.gold}`):e.gameMode==="buzzer"?u="بطل الجرس السريع":e.gameMode==="survival"?u="الناجي الأخير في طور البقاء":e.isMostLikely?u="بطل «مين فينا؟»":e.isKids?u="بطل مغامرة الأطفال":e.isEnglish&&(u="English Trivia Champion");n.fillStyle="#FBBF24",n.font="700 36px Cairo, sans-serif",n.fillText(u,540,260),n.fillStyle="#FFFFFF",n.font="900 78px Cairo, sans-serif",n.fillText(m.slice(0,22),540,368),n.fillStyle="#CBD5E1",n.font="700 34px Cairo, sans-serif",n.fillText(v,540,440);const S=t.slice(0,5);let E=520;S.forEach((A,k)=>{es(n,110,E,860,108,22),n.fillStyle=k===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.04)",n.fill(),n.strokeStyle=k===0?"rgba(251, 191, 36, 0.5)":"rgba(255, 255, 255, 0.1)",n.lineWidth=2,n.stroke(),n.fillStyle=k===0?"#FBBF24":"#94A3B8",n.font="900 36px Cairo, sans-serif",n.textAlign="right",n.fillText(`#${k+1}  ${A.name}`,925,E+66),n.fillStyle="#FBBF24",n.font="800 36px Cairo, sans-serif",n.textAlign="left",n.fillText(`${A.score} نقطة`,155,E+66),E+=126});const w=[...t].filter(A=>A.speedSamples>0).sort((A,k)=>A.totalSpeedMs/A.speedSamples-k.totalSpeedMs/k.speedSamples)[0],c=[...t].sort((A,k)=>(k.bestStreak||0)-(A.bestStreak||0))[0];if(w||c){n.textAlign="center",n.fillStyle="#94A3B8",n.font="700 28px Cairo, sans-serif";const A=[];w&&A.push(`⚡ البرق: ${w.name}`),c&&c.bestStreak>=2&&A.push(`🔥 السلسلة: ${c.name} (${c.bestStreak}×)`),A.length&&n.fillText(A.join("   •   "),540,1175)}n.textAlign="center",n.fillStyle="#64748B",n.font="600 26px Cairo, sans-serif",n.fillText("akanatry.github.io/nabd-game",540,1230);const f=await new Promise(A=>a.toBlob(A,"image/png"));if(!f)return!1;const r=new File([f],"shillatna-winner.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[r]}))try{return await navigator.share({title:"نتيجة تحدي شلتنا",text:`${u}: ${m} (${v})`,files:[r]}),"shared"}catch{}const z=URL.createObjectURL(f),L=document.createElement("a");return L.href=z,L.download="shillatna-winner.png",document.body.appendChild(L),L.click(),L.remove(),setTimeout(()=>URL.revokeObjectURL(z),5e3),"downloaded"}let _t=null;function Ie(){_t&&(clearInterval(_t),_t=null)}function ua(){Ie(),_t=setInterval(()=>{const e=i.state,t=e.tabooState;if(!e.isTaboo||e.screen!=="play"||!t||t.phase!=="turn"){Ie();return}const s=Math.floor((Date.now()-(t.turnStartedAt||Date.now()))/1e3),a=Math.max(0,(t.turnDurationSec||60)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("taboo-timer-value"),o=document.getElementById("taboo-timer-pill");n&&(n.textContent=`${a}ث`),o&&o.classList.toggle("is-urgent",a<=8),a>0&&a<=5&&h.tick(!0),a===0&&(Ie(),(e.playMode==="local"||e.role==="host")&&ha())},250)}function as(e,t=!1){const s=i.state;if(s.playMode!=="online"||s.role!=="host"||!s.tabooState)return;const a=s.tabooState,n=a.cards[a.cardIndex]||null,o=a.describerId,l=s.players.find(S=>S.id===e),d=!t&&e===o,p=l?l.team===a.activeTeam:!1,u=t?!1:d||!p,m=a.phase==="turn"?Math.floor((Date.now()-(a.turnStartedAt||Date.now()))/1e3):0,v=a.phase==="turn"?Math.max(0,(a.turnDurationSec||60)-m):a.timeLeft;M.sendToGuest(e,"TABOO_SYNC",{phase:a.phase,roundNum:a.roundNum,totalRounds:a.totalRounds,activeTeam:a.activeTeam,describerId:o,describerName:a.describerName,redScore:a.redScore,goldScore:a.goldScore,turnHits:a.turnHits,turnFaults:a.turnFaults,turnSkips:a.turnSkips,turnDurationSec:a.turnDurationSec,turnStartedAt:a.turnStartedAt,timeLeft:v,card:u?n:null,canSeeCard:u,isDescriber:d,isSpectator:t,players:s.players})}function Ke(){const e=i.state;if(!(e.playMode!=="online"||e.role!=="host"||!e.tabooState)){for(const t of e.players)t.id!==e.myId&&as(t.id,!1);for(const t of e.spectators||[])as(t.id,!0)}}function Rs(){i.state.playMode==="online"&&i.state.role==="host"&&i.promoteSpectators();const e=i.state,t=Ua(e.tabooCat||"tb_all",60);let s=e.players.map((o,l)=>({...o,team:o.team==="gold"?"gold":o.team==="red"||l%2===0?"red":"gold",score:0}));if(s.length>=2){const o=s.some(d=>d.team==="red"),l=s.some(d=>d.team==="gold");(!o||!l)&&(s=s.map((d,p)=>({...d,team:p%2===0?"red":"gold"})))}const a=s.find(o=>o.team==="red")||s[0],n={phase:"ready",cards:t,cardIndex:0,roundNum:1,totalRounds:Math.max(4,Math.min(8,s.length*2)),activeTeam:(a==null?void 0:a.team)||"red",describerId:(a==null?void 0:a.id)||"",describerName:(a==null?void 0:a.name)||"لاعب 1",redIdx:(a==null?void 0:a.team)==="red"?1:0,goldIdx:(a==null?void 0:a.team)==="gold"?1:0,redScore:0,goldScore:0,turnHits:0,turnFaults:0,turnSkips:0,turnDurationSec:e.tabooDurationSec||60,turnStartedAt:0,timeLeft:e.tabooDurationSec||60};i.setState({screen:"play",isTaboo:!0,players:s,tabooState:n,errorMsg:""}),h.joined(),Ke()}function ri(){const t=i.state.tabooState;if(!t||t.phase!=="ready")return;const s={...t,phase:"turn",turnHits:0,turnFaults:0,turnSkips:0,turnStartedAt:Date.now(),timeLeft:t.turnDurationSec};i.setState({tabooState:s}),h.buzzer(),ua(),Ke()}function ya(e){const t=i.state,s=t.tabooState;if(!s||s.phase!=="turn")return;if(t.playMode==="online"&&t.role!=="host"){M.sendToHost("TABOO_ACTION",{kind:e});return}let{redScore:a,goldScore:n,turnHits:o,turnFaults:l,turnSkips:d,cardIndex:p}=s;e==="correct"?(s.activeTeam==="gold"?n+=1:a+=1,o+=1,h.match()):e==="fault"?(s.activeTeam==="gold"?n=Math.max(0,n-1):a=Math.max(0,a-1),l+=1,h.mismatch(),P("كلمة ممنوعة! (-1 نقطة)","error")):e==="skip"&&(d+=1,h.tap()),p=s.cards.length?(p+1)%s.cards.length:0,i.setState({tabooState:{...s,redScore:a,goldScore:n,turnHits:o,turnFaults:l,turnSkips:d,cardIndex:p}}),Ke()}function ha(e=!1){Ie();const s=i.state.tabooState;if(!s||!e&&s.phase!=="turn"||e&&s.phase!=="turn"&&s.phase!=="ready")return;const a=s.roundNum>=s.totalRounds,n={...s,phase:a?"done":"turn_end",timeLeft:0};i.setState({tabooState:n}),a?(h.fanfare(),re(55)):h.pop(),Ke()}function li(){const e=i.state,t=e.tabooState;if(!t||t.phase!=="turn_end")return;const s=t.activeTeam==="red"?"gold":"red",a=e.players.filter(u=>u.team!=="gold"),n=e.players.filter(u=>u.team==="gold");let o=t.redIdx,l=t.goldIdx,d;s==="gold"&&n.length?(d=n[l%n.length],l+=1):a.length?(d=a[o%a.length],o+=1):d=e.players[t.roundNum%e.players.length];const p={...t,phase:"ready",roundNum:t.roundNum+1,activeTeam:s,describerId:(d==null?void 0:d.id)||"",describerName:(d==null?void 0:d.name)||"لاعب",redIdx:o,goldIdx:l,cardIndex:t.cards.length?(t.cardIndex+1)%t.cards.length:0,timeLeft:t.turnDurationSec};i.setState({tabooState:p}),h.tap(),Ke()}function ci(e){const t=i.state,s=t.tabooState;if(!(!t.isTaboo||t.screen!=="play"||!s||s.phase==="done")){if(t.players.length<2){Ie(),i.setState({tabooState:{...s,phase:"done",timeLeft:0}}),Ke();return}s.describerId===e&&(s.phase==="ready"||s.phase==="turn")?(Ie(),P("غادر الواصف الحالي — تم إنهاء الدور للانتقال للاعب التالي","gold"),ha(!0)):Ke()}}let Dt=null;function ge(){Dt&&(clearInterval(Dt),Dt=null)}function ds(){ge(),Dt=setInterval(()=>{const e=i.state,t=e.spyState;if(!e.isSpy||e.screen!=="play"||!t||t.phase!=="discuss"){ge();return}const s=Math.floor((Date.now()-(t.startedAt||Date.now()))/1e3),a=Math.max(0,(t.durationSec||180)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("spy-timer-val"),o=document.getElementById("spy-timer-pill");if(n){const l=Math.floor(a/60),d=String(a%60).padStart(2,"0");n.textContent=`${l}:${d}`}o&&o.classList.toggle("is-urgent",a<=20),a>0&&a<=5&&h.tick(!0),a===0&&(ge(),(e.playMode==="local"||e.role==="host")&&(P("انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!","gold"),ma()))},250)}function Bs(){ge();const e=i.state,t=e.players.length>=7?2:1,s=Js(e.players,e.spyCat,t);i.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"reveal_roles",revealIdx:0,cardVisible:!1,durationSec:e.spyDurationSec||180,startedAt:0,timeLeft:e.spyDurationSec||180,votes:{},winner:null,resultHeadline:""}})}function Ns(){ge(),i.promoteSpectators();const e=i.state;if(e.players.length<3){P("يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس","error");return}const t=e.players.length>=7?2:1,s=Js(e.players,e.spyCat,t),a=e.spyDurationSec||180;for(const o of e.players){if(o.id===e.myId)continue;const l=s.spyIds.includes(o.id);M.sendToGuest(o.id,"SPY_ROLE",{isSpy:l,isSpectator:!1,word:l?"":s.secretWord,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players})}for(const o of e.spectators||[])M.sendToGuest(o.id,"SPY_ROLE",{isSpy:!1,word:"",isSpectator:!0,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players});const n=s.spyIds.includes(e.myId);i.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"discuss",myIsSpy:n,myWord:n?"":s.secretWord,cardVisible:!1,durationSec:a,startedAt:Date.now(),timeLeft:a,votes:{},winner:null,resultHeadline:""}}),ds()}function ma(){ge();const e=i.state,t=e.spyState;if(!t)return;const s={...t,phase:"vote",votes:{}};i.setState({spyState:s}),e.playMode==="online"&&e.role==="host"&&M.broadcast("SPY_STATE",{phase:"vote",votes:{}})}function fa(e){const t=i.state,s=t.spyState;if(!s)return;if(e&&s.spyIds.includes(e)){const d={...s,phase:"spy_guess"};i.setState({spyState:d}),h.pop(),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"spy_guess",spyIds:s.spyIds,guessOptions:s.guessOptions,votes:s.votes});return}const n=t.players.find(d=>d.id===e),o=n?`الشلة اتهمت ${n.name} وهو بريء! الجاسوس أفلت بالفوز!`:"تعادل في التصويت! الجاسوس أفلت بالفوز!",l={...s,phase:"result",winner:"spy",resultHeadline:o};i.setState({spyState:l}),is({won:!1,isSpy:!0}),h.match(),re(50),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"spy",resultHeadline:o,votes:s.votes})}function ba(e,t){const s=i.state,a=s.spyState;if(!a||a.phase!=="vote"||!s.players.some(o=>o.id===t))return;if(s.playMode==="local"){h.lockIn(),fa(t);return}if(s.role==="guest"){if(a.votes[s.myId]||t===s.myId)return;h.lockIn(),M.sendToHost("SPY_VOTE",{targetId:t}),i.setState({spyState:{...a,votes:{...a.votes,[s.myId]:t}}});return}if(a.votes[e]||t===e)return;const n={...a.votes,[e]:t};i.setState({spyState:{...a,votes:n}}),h.tap(),M.broadcast("SPY_STATE",{phase:"vote",votes:n}),Object.keys(n).length>=s.players.length&&ps()}function ps(){const t=i.state.spyState;if(!t||t.phase!=="vote")return;const s={};for(const d of Object.values(t.votes||{}))s[d]=(s[d]||0)+1;const a=Object.entries(s),n=a.length?Math.max(...a.map(([,d])=>d)):0,o=a.filter(([,d])=>d===n&&n>0).map(([d])=>d),l=o.length===1?o[0]:null;fa(l)}function di(e){const t=i.state,s=t.spyState;if(!t.isSpy||t.screen!=="play"||!s||s.phase==="result")return;const a=new Set(t.players.map(o=>o.id));if((s.spyIds||[]).filter(o=>a.has(o)).length===0){ge();const o="غادر الجاسوس الغرفة! فازت الشلة!";i.setState({spyState:{...s,phase:"result",winner:"crew",resultHeadline:o}}),h.fanfare(),re(50),t.playMode==="online"&&t.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"crew",resultHeadline:o,votes:s.votes||{}});return}if(s.phase==="vote"){const o={...s.votes||{}};delete o[e];for(const[l,d]of Object.entries(o))d===e&&delete o[l];i.setState({spyState:{...s,votes:o}}),t.playMode==="online"&&t.role==="host"&&(M.broadcast("SPY_STATE",{phase:"vote",votes:o}),t.players.length>0&&Object.keys(o).length>=t.players.length&&ps())}}function ga(e,t){const s=i.state,a=s.spyState;if(!a||a.phase!=="spy_guess")return;if(s.playMode==="online"&&s.role==="guest"){if(!a.myIsSpy)return;h.lockIn(),M.sendToHost("SPY_GUESS",{word:t});return}if(s.playMode==="online"&&!a.spyIds.includes(e))return;const n=t===a.secretWord,o=n?"spy":"crew",l=n?"كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!":`كفو يا شلة! الجاسوس خمّن «${t}» وطلعت غلط — فازت الشلة!`;i.setState({spyState:{...a,phase:"result",winner:o,resultHeadline:l}}),is({won:o==="crew",isSpy:!0}),h.fanfare(),re(60),s.playMode==="online"&&s.role==="host"&&M.broadcast("SPY_STATE",{phase:"result",spyIds:a.spyIds,secretWord:a.secretWord,winner:o,resultHeadline:l,votes:a.votes})}on();const oe=document.getElementById("app"),us=new URLSearchParams(window.location.search);let Ve=(us.get("room")||"").replace(/\D/g,"").slice(0,4),Pt=null,Ot=null,tt=null,Vt=null,Bt="",Hs=0,It=0,Te=!1,et=null;const st={isVip:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],spyState:null,tabooState:null};function at(){tt&&(clearInterval(tt),tt=null),Vt&&(clearTimeout(Vt),Vt=null)}function ns(){Ot&&(clearInterval(Ot),Ot=null)}function va(){ns(),Ot=setInterval(async()=>{const e=i.state;if(!e.isVip||e.playMode!=="online"){ns();return}const t=e.role==="host"?e.vipHostToken:Bt;if(t)try{const s=await ko(t);s!=null&&s.ok&&s.token&&(e.role==="host"?(i.state.vipHostToken=s.token,M.vipHostToken=s.token):Bt=s.token)}catch{}},720*1e3)}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>{e.update().catch(()=>{})}).catch(()=>{})});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),et=e,i.state.canInstallPwa=!0,i.state.showSettingsModal&&nt()});window.addEventListener("appinstalled",()=>{et=null,i.state.canInstallPwa=!1,i.state.showSettingsModal&&nt(),P("تم تثبيت شلتنا كتطبيق على جهازك!","gold")});function ve(){Pt&&(clearInterval(Pt),Pt=null)}function be(){ve(),Pt=setInterval(()=>{const e=i.state;if(e.screen!=="play"||e.phase!=="question"){ve();return}if(e.gameMode==="buzzer"&&e.buzzerHolder&&e.buzzerDeadline){Date.now()>=e.buzzerDeadline&&(e.playMode==="local"?i.submitBuzzerLocal(e.buzzerHolder,"").resolved?Ft():(h.mismatch(),P("انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔","error")):e.buzzerHolder===e.myId&&It!==e.buzzerDeadline?(It=e.buzzerDeadline,M.sendToServer("BUZZ_ANSWER",{value:"",roundIndex:e.currentIndex})):e.role==="host"&&Date.now()>=e.buzzerDeadline+1200&&It!==e.buzzerDeadline&&(It=e.buzzerDeadline,M.sendToServer("BUZZ_TIMEOUT",{roundIndex:e.currentIndex})));return}const t=Math.floor((Date.now()-(e.roundStartedAt||Date.now()))/1e3),s=Math.max(0,(e.roundDurationSec||15)-t);if(s===e.timeLeft&&s>0)return;i.state.timeLeft=s;const a=document.getElementById("hud-timer-value"),n=document.getElementById("hud-timer");a&&(a.textContent=`${s}ث`),n&&n.classList.toggle("is-urgent",s<=4),s>0&&s<=5&&h.tick(!0),s===0&&(ve(),pi())},250)}function pi(){var a;const e=i.state,t=(((a=document.getElementById("open-answer-input"))==null?void 0:a.value)||"").trim().slice(0,90);if(e.playMode==="local"){if(e.gameMode==="buzzer"){Ft();return}const n=i.activePlayerId;n&&e.answers[n]===void 0&&i.recordAnswer(n,t),Sa();return}const s=e.players.find(n=>n.id===e.myId);if(s&&!s.eliminated&&e.answers[e.myId]===void 0&&(i.recordAnswer(e.myId,t),(M.serverAuthority||e.role==="guest")&&M.sendToServer("SUBMIT_ANSWER",{value:t,roundIndex:e.currentIndex})),e.role==="host"){const n=e.currentIndex;setTimeout(()=>{const o=i.state;o.screen==="play"&&o.phase==="question"&&o.currentIndex===n&&(M.serverAuthority?M.sendToServer("FORCE_REVEAL",{roundIndex:n}):jt())},450)}}function Ft(){var s,a,n;ve();const e=i.evaluateRound();if(!e)return;const t=i.state.playMode==="local"?(s=i.state.players[0])==null?void 0:s.id:i.state.myId;(n=(a=e.perPlayer)==null?void 0:a[t])!=null&&n.won?(h.match(),re(34)):h.mismatch()}function jt(){var s,a;if(i.state.phase!=="question")return;ve();const e=i.state.currentIndex,t=i.evaluateRound();t&&(M.broadcast("REVEAL_SYNC",{roundIndex:e,players:i.state.players,answers:i.state.answers,result:t}),(a=(s=t.perPlayer)==null?void 0:s[i.state.myId])!=null&&a.won?(h.match(),re(34)):h.mismatch())}function wt(e){const t=new URL(window.location.href);return t.searchParams.delete("vip"),t.searchParams.delete("vipRoom"),t.searchParams.set("room",e),t.toString()}function Gs(e){const t=new URL(window.location.href);return t.searchParams.delete("room"),t.searchParams.delete("vip"),t.searchParams.set("vipRoom",e),t.toString()}function wa(){for(const e of Object.values(Zs)){const t=new Image;t.src=e.src}}function ui(){const e=i.state,t=document.getElementById("hud-answered-count");if(t){const a=e.players.filter(n=>!n.eliminated).length||e.players.length;t.textContent=`${Object.keys(e.answers).length}/${a}`}const s=document.getElementById("waiting-roster");if(s)for(const a of e.players){const n=e.answers[a.id]!==void 0,o=s.querySelector(`[data-wait-id="${CSS.escape(a.id)}"]`);if(!o)continue;o.classList.toggle("is-answered",n);const l=o.querySelector(".wait-status");l&&(l.textContent=n?"جاوب!":"يفكر...",l.style.color=n?"var(--status-success)":"var(--text-muted)")}}wo({startTimer:be,stopTimer:ve,triggerHostReveal:jt,patchAnswerProgress:ui,onHostSpyVote:ba,onHostSpyGuess:ga,onHostSpyLeave:di,onGuestSpyTimerStart:ds,onSpyTimerStop:ge,onHostTabooAction:ya,onHostTabooSyncGuest:as,onHostTabooLeave:ci,onGuestTabooTimerStart:ua,onTabooTimerStop:Ie});let Fs="";function nt(){const e=document.getElementById("open-answer-input"),t=e?e.value:null,s=e&&document.activeElement===e,a=s?e.selectionStart:null,n=i.state,o=h.muted;oe.classList.toggle("is-home-shell",n.screen==="home");let l="";n.screen==="home"?l=Oo(n,Ve):n.screen==="lobby"?l=Ko(n):n.screen==="play"?l=Xo(n,i):n.screen==="summary"&&(l=ni(n,i));const d=n.showSettingsModal||n.showThemeModal||n.showStatsModal;if(oe.innerHTML=`
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${Qa?`
          <span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة">
            <span>${Ya}</span>
          </span>
        `:""}
        ${n.isSpy&&n.screen!=="home"?`
          <span class="pill is-crimson tabular">
            ${y("eye",13)}
            <span>${n.playMode==="online"&&n.roomCode?`الجاسوس #${n.roomCode}`:"لعبة الجاسوس"}</span>
          </span>
        `:n.isVip&&n.screen!=="home"?`
          <span class="pill is-gold tabular">
            ${y("crown",13)}
            <span>VIP • ${n.players.length}/8</span>
          </span>
        `:n.isKids&&n.screen!=="home"?`
          <span class="pill is-kids tabular">
            ${y("smile",13)}
            <span>${n.playMode==="online"&&n.roomCode?`أطفال #${n.roomCode}`:"قسم الأطفال"}</span>
          </span>
        `:n.isEnglish&&n.screen!=="home"?`
          <span class="pill is-eng tabular">
            ${y("globe",13)}
            <span>${n.playMode==="online"&&n.roomCode?`EN #${n.roomCode}`:"English Trivia"}</span>
          </span>
        `:n.playMode==="online"&&n.roomCode&&n.screen!=="home"?`
          <span class="pill ${n.connected?"is-live":""} tabular">
            ${y(n.connected?"wifi":"wifiOff",13)}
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
        >${y("settings",19)}</button>
      </div>
    </header>
    ${l}
    ${d?oi(n):""}
    ${n.showVipWheel&&n.screen==="play"?ls(n):""}
  `,n.screen==="home"?Po({onLaunchAction(p){if(!p)return;const u=oe.querySelector(`.kc-card-cta[data-action="${CSS.escape(p)}"]`);u&&u.click()}}):(Lo(),n.screen==="lobby"&&Fs!=="lobby"&&_o()),Fs=n.screen,requestAnimationFrame(()=>ca(oe)),t!==null){const p=document.getElementById("open-answer-input");if(p&&(p.value=t,s&&(p.focus(),typeof a=="number")))try{p.setSelectionRange(a,a)}catch{}}}i.subscribe(nt);function Nt(e){return String(e||"").replace(/[٠-٩]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[۰-۹]/g,t=>String(t.charCodeAt(0)-1776)).replace(/\D/g,"")}function Kt(){const e=Array.from(oe.querySelectorAll(".bc-otp-box"));e.length&&(Ve=e.map(t=>Nt(t.value).slice(0,1)).join("").slice(0,4),i.state.screen==="home"&&(i.state.roomCode=Ve),e.forEach(t=>t.classList.toggle("is-filled",!!t.value)))}oe.addEventListener("input",e=>{var s,a;if((s=e.target.classList)!=null&&s.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=Nt(e.target.value),l=Array.from(oe.querySelectorAll(".bc-otp-box"));if(o.length>1){o.slice(0,4).split("").forEach((p,u)=>{l[u]&&(l[u].value=p)});const d=Math.min(3,o.length);(a=l[d])==null||a.focus()}else e.target.value=o.slice(0,1),e.target.value&&(h.tap(1),l[n+1]&&l[n+1].focus());Kt();return}const t=e.target.dataset.input;if(t){if(t==="myName")i.state.myName=e.target.value,localStorage.setItem(`${me}name`,e.target.value);else if(t==="joinCode"){const n=Nt(e.target.value).slice(0,4);e.target.value=n,Ve=n}else if(t==="localName"){const n=Number(e.target.dataset.index),o=[...i.state.localNames];o[n]=e.target.value,i.state.localNames=o,localStorage.setItem(`${me}local_names`,JSON.stringify(o))}}});oe.addEventListener("paste",e=>{var a,n,o;if(!((a=e.target.classList)!=null&&a.contains("bc-otp-box")))return;const t=Nt(((n=e.clipboardData)==null?void 0:n.getData("text"))||"").slice(0,4);if(!t)return;e.preventDefault();const s=Array.from(oe.querySelectorAll(".bc-otp-box"));s.forEach((l,d)=>{l.value=t[d]||""}),Kt(),(o=s[Math.min(3,t.length-1)])==null||o.focus()});oe.addEventListener("keydown",e=>{var t,s,a;if((t=e.target.classList)!=null&&t.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=Array.from(oe.querySelectorAll(".bc-otp-box"));e.key==="Backspace"&&!e.target.value&&o[n-1]?(h.tap(-1),o[n-1].value="",o[n-1].focus(),Kt()):e.key==="ArrowLeft"&&o[n-1]?(e.preventDefault(),o[n-1].focus()):e.key==="ArrowRight"&&o[n+1]?(e.preventDefault(),o[n+1].focus()):e.key==="Enter"&&(e.preventDefault(),(s=oe.querySelector('[data-action="join-room"]'))==null||s.click());return}e.key==="Enter"&&e.target.dataset.input==="joinCode"&&(e.preventDefault(),(a=oe.querySelector('[data-action="join-room"]'))==null||a.click())});document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const t=i.state;if(t.showSettingsModal||t.showThemeModal||t.showStatsModal)i.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(t.showDailyModal)i.setState({showDailyModal:!1});else if(t.showMostLikelyGate)i.setState({showMostLikelyGate:!1});else if(t.showTabooGate)i.setState({showTabooGate:!1});else if(t.showVipWheel)at(),i.setState({showVipWheel:!1,vipWheelState:{...t.vipWheelState||{},spinning:!1}});else if(t.showSpyGate)i.setState({showSpyGate:!1});else if(t.showKidsGate)i.setState({showKidsGate:!1});else if(t.showEnglishGate)i.setState({showEnglishGate:!1});else if(t.showVipGate)i.setState({showVipGate:!1,vipGateError:""});else if(t.pendingVipInvite){try{window.history.replaceState({},"",window.location.pathname)}catch{}i.setState({pendingVipInvite:"",vipGateError:""})}else t.showCustomModal&&i.setState({showCustomModal:!1})});oe.addEventListener("submit",e=>{var s,a,n,o;const t=e.target.closest("form");if(t){if(e.preventDefault(),t.dataset.form==="open-answer"){const l=t.querySelector("#open-answer-input"),d=((l==null?void 0:l.value)||"").trim();if(!d){P("اكتب إجابتك أولاً","error"),l==null||l.focus();return}xa(d);return}if(t.dataset.form==="vip-enter"){const l=(((s=t.querySelector("#vip-name-input"))==null?void 0:s.value)||"").trim(),d=(((a=t.querySelector("#vip-pass-input"))==null?void 0:a.value)||"").trim();mi(l,d);return}if(t.dataset.form==="vip-guest-join"){const l=(((n=t.querySelector("#vip-guest-name-input"))==null?void 0:n.value)||"").trim();fi(l);return}if(t.dataset.form==="vip-custom-q"){const l=t.querySelector("#vip-custom-q-input"),d=((l==null?void 0:l.value)||"").trim().slice(0,140);if(!d)return;const p=i.state.vipCustomQuestions||[];if(p.length>=10)return;const u=[...p,{id:`vip-cust-${Date.now()}`,type:"open",text:d,placeholder:"اكتب إجابتك بصراحة...",art:"candle"}];i.setState({vipCustomQuestions:u}),h.pop(),P(`تمت إضافة سؤالك الخاص للجلسة (${u.length}/10)`,"gold");return}if(t.dataset.form==="custom-question"){const l=(((o=t.querySelector("#custom-q-input"))==null?void 0:o.value)||"").trim();if(!l)return;const d=i.state,p=d.playMode==="online"?d.myId:"local-host",u=d.customCountByPlayer[p]||0;if(u>=3){P("وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)","error"),i.setState({showCustomModal:!1});return}const m=d.players.find(S=>S.id===d.myId),v=d.playMode==="online"?(m==null?void 0:m.name)||"عضو":"";if(i.setState({customCountByPlayer:{...d.customCountByPlayer,[p]:u+1},showCustomModal:!1}),d.playMode==="online"&&M.serverAuthority){M.sendToServer("CUSTOM_Q",{text:l,author:v});return}i.injectCustomQuestion(l,v),d.playMode==="online"&&(d.role==="host"?M.broadcast("CUSTOM_Q",{text:l,author:v}):M.sendToHost("CUSTOM_Q",{text:l,author:v})),h.pop(),P("تمت إضافة سؤالك للجولة الجاية!","gold")}}});oe.addEventListener("click",async e=>{const t=e.target.closest("[data-action]");if(!t)return;const s=t.dataset.action,a=i.state;if(s==="toggle-mute")h.toggleMute(),nt();else if(s==="open-settings-modal")h.tap(),i.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-settings-modal"||s==="close-settings-modal-bg"&&e.target===t)i.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(s==="set-settings-tab")h.tap(),i.setState({settingsTab:t.dataset.tab==="stats"?"stats":"theme"});else if(s==="open-theme-modal")h.tap(),i.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-theme-modal"||s==="close-theme-modal-bg"&&e.target===t)i.setState({showSettingsModal:!1,showThemeModal:!1});else if(s==="select-theme"){h.pop();const n=na(t.dataset.theme);i.setState({activeTheme:n}),P("تم تغيير مظهر شلتنا بنجاح","gold")}else if(s==="open-stats-modal")h.tap(),i.setState({showSettingsModal:!0,settingsTab:"stats"});else if(s==="close-stats-modal"||s==="close-stats-modal-bg"&&e.target===t)i.setState({showSettingsModal:!1,showStatsModal:!1});else if(s==="open-daily-modal")h.tap(),i.setState({showDailyModal:!0,errorMsg:""});else if(s==="close-daily-modal"||s==="close-daily-modal-bg"&&e.target===t)i.setState({showDailyModal:!1});else if(s==="start-daily-challenge"){h.joined();const n=ce("local-0",a.myName||"بطل اليوم",0,!0);i.setState({isDaily:!0,isMostLikely:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showDailyModal:!1,playMode:"local",role:"host",myId:n.id,players:[n]}),i.startMatch(),be()}else if(s==="share-daily-result"){h.stamp();const n=a.dailyResult||os();if(n){const o=ot();await Et(nn(n,o.currentStreak||1),"تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥")}}else if(s==="open-ml-gate")h.tap(),i.setState({showMostLikelyGate:!0,errorMsg:""});else if(s==="close-ml-gate"||s==="close-ml-gate-bg"&&e.target===t)i.setState({showMostLikelyGate:!1});else if(s==="set-ml-gate-mode")h.tap(),i.setState({mlGateMode:t.dataset.mode});else if(s==="select-ml-cat")h.tap(),i.setState({mostLikelyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="start-ml-local"){h.joined();const n=Math.max(2,a.localPlayerCount||3),o=Array.from({length:n},(l,d)=>ce(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));i.setState({isMostLikely:!0,isDaily:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showMostLikelyGate:!1,players:o,playMode:"local",role:"host",myId:o[0].id}),i.startMatch(),be()}else if(s==="create-ml-online")await Je({isMostLikely:!0});else if(s==="open-taboo-gate")h.tap(),i.setState({showTabooGate:!0,errorMsg:""});else if(s==="close-taboo-gate"||s==="close-taboo-gate-bg"&&e.target===t)i.setState({showTabooGate:!1});else if(s==="set-taboo-gate-mode")h.tap(),i.setState({tabooGateMode:t.dataset.mode});else if(s==="select-taboo-cat")h.tap(),i.setState({tabooCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="select-taboo-duration")h.tap(),i.setState({tabooDurationSec:Number(t.dataset.seconds)||60}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="select-taboo-count"){h.tap();const n=Number(t.dataset.count)||4,o=[2,4,6,8].includes(n)?n:4;i.setState({tabooPlayerCount:o})}else if(s==="start-taboo-local"){const n=a.tabooPlayerCount||4,o=[2,4,6,8].includes(n)?n:4,l=Array.from({length:o},(d,p)=>ce(`local-${p}`,a.localNames[p]||`لاعب ${p+1}`,p,p===0));i.setState({isTaboo:!0,isMostLikely:!1,isDaily:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,showTabooGate:!1,players:l,playMode:"local",role:"host",myId:l[0].id}),Rs()}else if(s==="create-taboo-online")await Je({isTaboo:!0});else if(s==="start-taboo-online"||s==="taboo-replay")Rs();else if(s==="taboo-begin-turn")ri();else if(s==="taboo-act")ya(t.dataset.kind);else if(s==="taboo-next-turn")li();else if(s==="buzz-claim"){const n=t.dataset.player||a.myId;a.playMode==="online"?M.sendToServer("BUZZ_CLAIM",{roundIndex:a.currentIndex}):i.claimBuzzerLocal(n)&&h.buzzer()}else if(s==="buzz-answer"){const n=t.dataset.value;a.playMode==="online"?(h.lockIn(),M.sendToServer("BUZZ_ANSWER",{value:n,roundIndex:a.currentIndex})):(h.lockIn(),i.submitBuzzerLocal(a.buzzerHolder,n).resolved?Ft():(h.mismatch(),P("إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔","error")))}else if(s==="transfer-host"){if(a.role!=="host"||a.playMode!=="online")return;const n=t.dataset.player;if(!n)return;h.pop(),M.sendToServer("TRANSFER_HOST",{targetId:n})}else if(s==="select-vip-mode"){h.tap();const n=t.dataset.mode==="compat"?"compat":"classic";i.setState({vipMode:n}),a.screen==="lobby"&&a.role==="host"&&Q()}else if(s==="remove-vip-custom-q"){const n=Number(t.dataset.index),o=(a.vipCustomQuestions||[]).filter((l,d)=>d!==n);i.setState({vipCustomQuestions:o}),h.tap()}else if(s==="open-vip-wheel")h.tap(),i.setState({showVipWheel:!0});else if(s==="close-vip-wheel"||s==="close-vip-wheel-bg"&&e.target===t)at(),i.setState({showVipWheel:!1,vipWheelState:{...a.vipWheelState||{},spinning:!1}});else if(s==="spin-vip-wheel")yi();else if(s==="install-pwa"){if(et){et.prompt();try{await et.userChoice}catch{}et=null,i.setState({canInstallPwa:!1})}}else if(s==="brand-home"&&a.screen!=="home"){if(a.screen==="play"&&!window.confirm("هل تريد الخروج من الجولة الحالية؟"))return;js()}else if(s==="set-play-mode")h.tap(),i.setState({playMode:t.dataset.mode,errorMsg:""});else if(s==="select-max-players"){h.tap();const n=Number(t.dataset.count);i.setState({maxPlayers:n}),a.screen==="lobby"&&a.role==="host"&&Q()}else if(s==="select-local-count")h.tap(),i.setState({localPlayerCount:Number(t.dataset.count)});else if(s==="toggle-cat"){const n=t.dataset.cat,o=a.selectedCats.includes(n);h.tap(n==="all"?1:o?-1:1);let l=[...a.selectedCats];n==="all"?l=["all"]:(l=l.filter(d=>d!=="all"),l.includes(n)?l=l.filter(d=>d!==n):l.push(n),l.length===0&&(l=["all"])),i.setState({selectedCats:l}),a.screen==="lobby"&&a.role==="host"&&Q()}else if(s==="select-game-mode"){h.tap();const n=["classic","teams","survival","buzzer"].includes(t.dataset.mode)?t.dataset.mode:"classic";i.setState({gameMode:n}),a.screen==="lobby"&&a.role==="host"&&Q()}else if(s==="toggle-player-team"){if(a.role!=="host")return;h.tap(),i.togglePlayerTeam(t.dataset.player),a.screen==="lobby"&&Q()}else if(s==="use-lifeline"){const n=t.dataset.kind;if(a.playMode==="online"&&M.serverAuthority){h.tap(),M.sendToServer("USE_LIFELINE",{kind:n,roundIndex:a.currentIndex});return}const o=i.activePlayerId;if(!i.useLifeline(o,n))return;if(h.lifeline(),a.playMode==="online"){if(a.role==="guest")M.sendToHost("USE_LIFELINE",{kind:n,roundIndex:a.currentIndex});else if(n==="time"){const d=a.players.find(p=>p.id===a.myId);M.broadcast("EXTEND_TIME",{roundIndex:a.currentIndex,addedSec:10,byName:(d==null?void 0:d.name)||"القائد"})}}n==="fifty"?P("50:50 — تم حذف إجابتين خاطئتين!","gold"):n==="time"?P("+10 ثوانٍ إضافية للتفكير!","gold"):n==="double"&&P("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold")}else if(s==="share-winner-card"){h.pop();const n=i.getRankedPlayers(),o=a.gameMode==="teams"&&!a.isVip?i.getTeamScores():null,l=await ii(a,n,o);l==="downloaded"?P("تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!","gold"):l==="shared"&&P("تمت مشاركة بطاقة الفوز بنجاح!","gold")}else if(s==="open-spy-gate")h.tap(),i.setState({showSpyGate:!0,errorMsg:""});else if(s==="close-spy-gate"||s==="close-spy-gate-bg"&&e.target===t)i.setState({showSpyGate:!1});else if(s==="set-spy-gate-mode")h.tap(),i.setState({spyGateMode:t.dataset.mode});else if(s==="select-spy-cat")h.tap(),i.setState({spyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="select-spy-duration")h.tap(),i.setState({spyDurationSec:Number(t.dataset.seconds)||180}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="select-spy-count")h.tap(),i.setState({spyPlayerCount:Number(t.dataset.count)||4});else if(s==="start-spy-local"){h.joined();const n=Math.min(8,Math.max(3,a.spyPlayerCount||4)),o=Array.from({length:n},(l,d)=>ce(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));i.setState({...st,isSpy:!0,gameMode:"classic",showSpyGate:!1,players:o,playMode:"local",role:"host",myId:o[0].id}),Bs()}else if(s==="create-spy-room")await Je({isSpy:!0});else if(s==="start-spy-online")h.joined(),Ns();else if(s==="spy-show-card")h.tap(),a.spyState&&i.setState({spyState:{...a.spyState,cardVisible:!0}});else if(s==="spy-next-card"){h.tap();const n=a.spyState;if(!n)return;n.revealIdx+1<a.players.length?i.setState({spyState:{...n,revealIdx:n.revealIdx+1,cardVisible:!1}}):(i.setState({spyState:{...n,phase:"discuss",cardVisible:!1,startedAt:Date.now(),timeLeft:n.durationSec||180}}),ds())}else if(s==="spy-toggle-my-card")h.tap(),a.spyState&&i.setState({spyState:{...a.spyState,cardVisible:!a.spyState.cardVisible}});else if(s==="spy-start-vote")h.pop(),ma();else if(s==="spy-cast-vote")ba(a.myId,t.dataset.target);else if(s==="spy-finish-vote")h.pop(),ps();else if(s==="spy-guess-word")ga(a.myId,t.dataset.word);else if(s==="spy-rematch")h.joined(),a.playMode==="local"?Bs():Ns();else if(s==="select-difficulty"){h.tap();const n=["all","easy","medium","hard"].includes(t.dataset.difficulty)?t.dataset.difficulty:"all";i.setState({difficulty:n}),a.screen==="lobby"&&a.role==="host"&&Q()}else if(s==="select-timer"){h.tap();const n=Number(t.dataset.seconds),o=n===0||[10,15,20,30,45].includes(n)?n:0;i.setState({customTimerSec:o}),a.screen==="lobby"&&a.role==="host"&&Q()}else if(s==="select-rounds")h.tap(),i.setState({roundCount:Number(t.dataset.rounds)}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="reset-memory")h.tap(),We.reset(),P("تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!","gold"),nt();else if(s==="create-room")await Je();else if(s==="join-room")await hi();else if(s==="copy-link")h.stamp(),Ps(),await Et(wt(a.roomCode),"تم نسخ رابط دعوة شلتنا!");else if(s==="copy-code")h.stamp(),Ps(),await Et(a.roomCode,`تم نسخ الكود ${a.roomCode}`);else if(s==="share-whatsapp"){h.tap();const n=a.isSpy?`تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة: ${a.roomCode}
${wt(a.roomCode)}`:a.isKids?`تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة: ${a.roomCode}
${wt(a.roomCode)}`:a.isEnglish?`Join our English Trivia challenge on Shillatna! Room code: ${a.roomCode}
${wt(a.roomCode)}`:`تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة: ${a.roomCode}
${wt(a.roomCode)}`;window.open(`https://wa.me/?text=${encodeURIComponent(n)}`,"_blank","noopener")}else if(s==="start-local"){h.joined();const n=Math.max(2,a.localPlayerCount||2),o=Array.from({length:n},(l,d)=>ce(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));i.setState({isKids:!1,isEnglish:!1,isVip:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,localPlayerCount:n,players:o,playMode:"local",role:"host",myId:o[0].id}),i.startMatch(),be()}else if(s==="open-kids-gate")h.tap(),i.setState({showKidsGate:!0,difficulty:"all",customTimerSec:0,errorMsg:""});else if(s==="close-kids-gate"||s==="close-kids-gate-bg"&&e.target===t)i.setState({showKidsGate:!1});else if(s==="set-kids-gate-mode")h.tap(),i.setState({kidsGateMode:t.dataset.mode});else if(s==="select-kids-cat")h.tap(),i.setState({kidsCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="select-kids-count")h.tap(),i.setState({kidsPlayerCount:Math.min(4,Math.max(1,Number(t.dataset.count)||1))});else if(s==="start-kids-local"){h.joined();const n=Math.min(4,Math.max(1,a.kidsPlayerCount||1)),o=Array.from({length:n},(l,d)=>ce(`local-${d}`,a.localNames[d]||`بطل ${d+1}`,d,d===0));i.setState({...st,isKids:!0,gameMode:"classic",showKidsGate:!1,players:o,playMode:"local",role:"host",myId:o[0].id}),i.startMatch(),be()}else if(s==="create-kids-room")await Je({isKids:!0});else if(s==="open-eng-gate")h.tap(),Mt(),i.setState({showEnglishGate:!0,errorMsg:""});else if(s==="close-eng-gate"||s==="close-eng-gate-bg"&&e.target===t)i.setState({showEnglishGate:!1});else if(s==="set-eng-gate-mode")h.tap(),i.setState({engGateMode:t.dataset.mode});else if(s==="select-eng-cat")h.tap(),i.setState({engCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="start-eng-local"){if(Te)return;Te=!0,h.joined();try{await Mt();const n=i.state;if(n.screen!=="home"||!n.showEnglishGate)return;const o=Math.min(4,Math.max(1,n.localPlayerCount||1)),l=Array.from({length:o},(d,p)=>ce(`local-${p}`,n.localNames[p]||`Player ${p+1}`,p,p===0));i.setState({...st,isEnglish:!0,gameMode:"classic",showEnglishGate:!1,players:l,playMode:"local",role:"host",myId:l[0].id}),i.startMatch(),be()}finally{Te=!1}}else if(s==="create-eng-room")Mt(),await Je({isEnglish:!0});else if(s==="start-online"||s==="rematch"){if(Te)return;Te=!0,h.joined();try{a.isEnglish&&await Mt();const n=i.state;if(n.screen==="home")return;n.playMode==="online"&&n.role==="host"&&i.promoteSpectators();const o=i.state;if(o.playMode==="online"&&M.serverAuthority){const d=i.buildDeckForCurrentSettings();M.sendToServer("START_MATCH",{deck:d,players:o.players,gameMode:o.gameMode,customTimerSec:o.customTimerSec,isVip:o.isVip,isCompat:o.isVip&&o.vipMode==="compat",isKids:o.isKids,isEnglish:o.isEnglish,isMostLikely:o.isMostLikely});return}const l=i.startMatch();o.playMode==="online"&&M.broadcast("START_MATCH",{deck:l,players:i.state.players}),be()}finally{Te=!1}}else if(s==="pick-answer")xa(t.dataset.value);else if(s==="force-reveal")a.playMode==="online"&&a.role==="host"&&a.phase==="question"&&(h.tap(),M.serverAuthority?M.sendToServer("FORCE_REVEAL",{roundIndex:a.currentIndex}):jt());else if(s==="unlock-pass"){h.tap();const n=i.currentQuestion,o=i.getQuestionTime(n);i.setState({phase:"question",roundStartedAt:Date.now(),roundDurationSec:o,timeLeft:o}),be()}else if(s==="vote-open"){const n=t.dataset.target,o=a.playMode==="local"?"local-group":a.myId;if(a.playMode==="online"&&M.serverAuthority){M.sendToServer("OPEN_VOTE",{targetId:n});return}a.playMode==="online"&&a.role==="guest"?M.sendToHost("OPEN_VOTE",{targetId:n}):i.voteBestOpenAnswer(o,n)&&(h.match(),re(22),a.playMode==="online"&&M.broadcast("OPEN_VOTE_SYNC",{openVotes:i.state.openVotes,players:i.state.players}))}else if(s==="next-round"){if(a.phase!=="reveal"||Te)return;if(Te=!0,setTimeout(()=>{Te=!1},350),h.tap(),a.playMode==="online"&&M.serverAuthority){const d=a.currentIndex+1>=a.deck.length&&i.needsTieBreaker()?i.buildTieBreakerQuestion():null;M.sendToServer("NEXT_ROUND",{tieBreakerQuestion:d});return}const{continued:n,tieBreaker:o}=i.nextRound();a.playMode==="online"&&M.broadcast("NEXT_ROUND",{tieBreakerQuestion:o||null}),n?(o&&P("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),be()):(ve(),h.fanfare(),re(60))}else if(s==="send-reaction"){const n=Date.now();if(n-Hs<650)return;Hs=n;const o=t.dataset.reaction,l=a.players.find(p=>p.id===a.myId),d=a.playMode==="online"&&(l==null?void 0:l.name)||"";h.pop(),At(o,d),a.playMode==="online"&&(a.role==="host"?M.broadcast("REACTION",{reactionId:o,senderName:d}):M.sendToHost("REACTION",{reactionId:o,senderName:d}))}else if(s==="open-custom-modal")h.tap(),i.setState({showCustomModal:!0});else if(s==="close-custom-modal"||s==="close-custom-modal-bg"&&e.target===t)i.setState({showCustomModal:!1});else if(s==="open-vip-gate")h.tap(),i.setState({showVipGate:!0,vipGateError:""});else if(s==="close-vip-gate"||s==="close-vip-gate-bg"&&e.target===t)i.setState({showVipGate:!1,vipGateError:""});else if(s==="close-vip-invite"||s==="close-vip-invite-bg"&&e.target===t){try{window.history.replaceState({},"",window.location.pathname)}catch{}i.setState({pendingVipInvite:"",vipGateError:""})}else if(s==="set-vip-gate-mode")h.tap(),i.setState({vipGateMode:t.dataset.mode,vipGateError:""});else if(s==="select-vip-vibe")h.tap(),i.setState({vipVibe:t.dataset.vibe}),a.screen==="lobby"&&a.role==="host"&&Q();else if(s==="copy-vip-link")h.stamp(),await Et(Gs(a.vipInviteKey),"تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!");else if(s==="share-vip-whatsapp"){h.tap();const n=`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:
${Gs(a.vipInviteKey)}`;window.open(`https://wa.me/?text=${encodeURIComponent(n)}`,"_blank","noopener")}else s==="back-lobby"?(ve(),ge(),Ie(),at(),i.promoteSpectators(),i.setState({screen:"lobby",showVipWheel:!1}),Q()):(s==="leave-room"||s==="back-home")&&js()});async function Je({isKids:e=!1,isEnglish:t=!1,isSpy:s=!1,isMostLikely:a=!1,isTaboo:n=!1}={}){if(i.state.connecting)return;h.tap();const o=(i.state.myName||"").trim()||(e?"البطل":t?"Host":"القائد"),l=ce("host",o,0,!0),d=i.state.maxPlayers||6,p=s||n?Math.max(4,d):d;i.setState({playMode:"online",role:"host",myId:"host",myName:o,maxPlayers:p,gameMode:a||s||n?"classic":i.state.gameMode,isKids:e,isEnglish:t,isSpy:s,isMostLikely:a,isTaboo:n,isDaily:!1,isVip:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,spyState:null,tabooState:null,players:[l],connecting:!0,errorMsg:""});try{const{code:u}=await M.createRoom();i.setState({screen:"lobby",roomCode:u,connected:!0,connecting:!1}),P(s?`غرفة الجاسوس مفتوحة بالكود #${u}`:n?`غرفة الكلمة الممنوعة مفتوحة بالكود #${u}`:a?`غرفة «مين فينا؟» مفتوحة بالكود #${u}`:e?`غرفة الأطفال مفتوحة بالكود #${u}`:t?`غرفة English Trivia مفتوحة بالكود #${u}`:`غرفة شلتنا مفتوحة بالكود #${u}`,"gold")}catch(u){i.setState({isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,connecting:!1,errorMsg:u.message})}}function yi(){const e=i.state,t=e.vipWheelState||{};if(t.spinning)return;const s=Math.floor(Math.random()*zt.length),a=zt[s],n=360/zt.length,o=360-(s*n+n/2),d=Math.ceil((t.angle||0)/360)*360+1440+o+(Math.random()*16-8),p=new Set(t.usedKeys||[]),u=Xa(a.id,p);p.add(u.key);const m=e.players.length?e.players:[{name:e.myName||"أنت"}],v=m[Math.floor(Math.random()*m.length)].name,S=Number(t.angle)||0,E={spinning:!0,angle:d,targetPlayer:v,segment:a,prompt:u.text,usedKeys:[...p]};i.setState({vipWheelState:E});const w=document.querySelector(".wheel-spinner");w&&_.fromTo(w,{rotation:S},{rotation:d,duration:3.35,ease:"power3.out"}),e.playMode==="online"&&e.role==="host"&&M.broadcast("VIP_WHEEL_SPIN",E),at();let c=0;tt=setInterval(()=>{h.wheelTick(),c+=1,c>=12&&(clearInterval(tt),tt=null)},240),Vt=setTimeout(()=>{if(at(),!i.state.showVipWheel||!i.state.isVip)return;const f={...E,spinning:!1};i.setState({vipWheelState:f}),i.state.playMode==="online"&&i.state.role==="host"&&M.broadcast("VIP_WHEEL_SPIN",f),h.match(),re(30)},3450)}async function hi(){if(i.state.connecting)return;Kt(),h.tap();const e=(i.state.myName||"").trim()||"صديق";i.setState({...st,playMode:"online",role:"guest",gameMode:"classic",myName:e,connecting:!0,errorMsg:""});try{const{code:t,peerId:s}=await M.joinRoom(Ve.trim());i.setState({screen:"lobby",myId:s,roomCode:t,connected:!0,connecting:!1})}catch(t){i.setState({role:"host",connecting:!1,errorMsg:t.message})}}function xa(e){const t=i.state;if(t.phase==="question"){if(h.lockIn(),t.playMode==="local"){const s=i.activePlayerId;i.recordAnswer(s,e),Sa();return}if(t.answers[t.myId]===void 0){if(M.serverAuthority){if(!M.sendToServer("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){P("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}i.recordAnswer(t.myId,e);return}if(t.role==="guest"){if(!M.sendToHost("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){P("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}i.recordAnswer(t.myId,e)}else{const s=i.recordAnswer(t.myId,e);M.broadcast("ANSWER_COUNT",{roundIndex:t.currentIndex,answeredIds:Object.keys(s)}),i.allPlayersAnswered(s)&&jt()}}}}function Sa(){const e=i.state,t=i.getNextAliveLocalIndex(e.localTurnIndex+1);t>=0&&t<e.players.length?(ve(),i.setState({phase:"pass",localTurnIndex:t,fiftyEliminated:[]})):Ft()}async function mi(e,t){if(i.state.connecting)return;h.tap(),e&&(i.state.myName=e,localStorage.setItem(`${me}name`,e)),i.setState({connecting:!0,vipGateError:""});let s;try{s=await xo(t)}catch(o){h.mismatch(),i.setState({connecting:!1,vipGateError:o.message});return}qa(s.questions),wa();const a=e||s.slot.label;if(localStorage.setItem(`${me}name`,a),i.state.vipGateMode==="local"){ss(s.hostToken),h.joined();const o=ce("local-0",a,0,!0,s.slot),l=ce("local-1",i.state.localNames[1]||"الشريك",1,!1);i.setState({...st,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:"",vipInviteKey:"",myName:a,playMode:"local",role:"host",myId:o.id,players:[o,l],connecting:!1,showVipGate:!1,vipGateError:""}),i.startMatch(),be();return}const n=ce("host",a,0,!0,s.slot);i.setState({...st,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:s.hostToken,vipInviteKey:s.inviteKey,myName:a,playMode:"online",role:"host",myId:"host",players:[n],maxPlayers:8,connecting:!0,vipGateError:""});try{await M.createVipRoomWithKey(s.inviteKey,s.hostToken),va(),i.setState({screen:"lobby",roomCode:"VIP",connected:!0,connecting:!1,showVipGate:!1}),P("غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!","gold")}catch(o){ss(s.hostToken),ea(),i.setState({isVip:!1,vipHostToken:"",vipInviteKey:"",connecting:!1,vipGateError:o.message})}}async function fi(e){if(i.state.connecting)return;h.tap();const t=e||"ضيف",s=i.state.pendingVipInvite;localStorage.setItem(`${me}name`,t),i.setState({isVip:!0,vipInviteKey:s,myName:t,playMode:"online",role:"guest",connecting:!0,vipGateError:""});try{const a=await So(s);Bt=(a==null?void 0:a.guestToken)||"",wa();const n=await M.joinVipRoomByInvite(s);va(),i.setState({screen:"lobby",myId:n.peerId,roomCode:"VIP",connected:!0,connecting:!1,pendingVipInvite:""})}catch(a){i.setState({isVip:!1,vipInviteKey:"",connecting:!1,vipGateError:a.message})}}function js(){ve(),ge(),Ie(),ns(),at(),Bt="";const e=i.state,t=e.screen==="play"&&(e.isSpy||e.isTaboo),s=e.playMode==="online"&&e.role==="host"&&!e.isVip&&!t&&e.players.length>1;e.isVip&&e.role==="host"&&e.vipHostToken&&ss(e.vipHostToken),ea(),M.destroy(!s,s),Ve="";try{window.history.replaceState({},"",window.location.pathname)}catch{}i.setState({screen:"home",roomCode:"",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,showDailyModal:!1,spyState:null,tabooState:null,fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerPausedAt:0,buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",players:[],connected:!1,connecting:!1,errorMsg:"",showCustomModal:!1,showVipGate:!1,vipGateError:""})}window.addEventListener("beforeunload",()=>{M.destroy(!1)});async function Et(e,t){try{await navigator.clipboard.writeText(e),P(t,"gold")}catch{P("انسخ الكود يدوياً: "+e)}}Ve&&(i.state.roomCode=Ve);const Ks=(us.get("vipRoom")||"").trim();Ks?i.state.pendingVipInvite=Ks:us.get("vip")==="1"&&(i.state.showVipGate=!0);nt();const bi=()=>{"requestIdleCallback"in window?window.requestIdleCallback(()=>Ts(),{timeout:2500}):Ts()};setTimeout(bi,4400);
