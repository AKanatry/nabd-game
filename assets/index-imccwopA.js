import{g as P}from"./vendor-gsap-DdEiTQuA.js";import{S as fa,R as ba,a as ga,C as va,O as $a,B as wa,b as ye,W as pt,c as Sa,d as xa,e as ka,f as ds,g as ps,h as us,i as ys,j as Ma,k as Ca,A as Ds,l as Ps,T as Ta,M as Vs,s as Be,K as Os,E as Rs,m as Ea,D as Ia,n as za,V as $t,o as La,p as Aa,q as _a,r as Bs,t as Da,u as Ns,v as hs,w as Pa,x as Hs,y as Va,I as Oa,z as mt,F as Ra,G as Ba,H as Gs,J as ms}from"./game-decks-Da0BycR1.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();const Fs=`${ye}daily_challenge_v1`;function Lt(){const e=new Date,t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function Na(){const e=new Date(Date.now()-864e5),t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function Ha(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function Ga(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function fs(e,t){const s=[...e];for(let a=s.length-1;a>0;a--){const n=Math.floor(t()*(a+1));[s[a],s[n]]=[s[n],s[a]]}return s}function Fa(e=Lt()){const t=[...wa.map(c=>({type:"trivia",...c})),...fa,...ba,...ga,...va,...$a].filter(c=>c.type==="trivia"&&Array.isArray(c.options)&&c.options.length===4&&c.answer),s=new Set,a=[];for(const c of t)s.has(c.id)||(s.add(c.id),a.push(c));const n=Ga(Ha(`shillatna-daily-${e}`));return fs(a,n).slice(0,10).map((c,d)=>({...c,id:`daily-${e}-${d}`,options:fs(c.options,n),wildcard:d===9?"double":null,isDaily:!0}))}function Xe(){try{const e=JSON.parse(localStorage.getItem(Fs)||"null");if(e&&typeof e=="object")return{currentStreak:Number(e.currentStreak||0),bestStreak:Number(e.bestStreak||0),lastCompleted:String(e.lastCompleted||""),results:e.results&&typeof e.results=="object"?e.results:{}}}catch{}return{currentStreak:0,bestStreak:0,lastCompleted:"",results:{}}}function Qt(){const e=Xe(),t=Lt();return e.results[t]||null}function ja(e,t){return Math.min(99,Math.max(8,Math.round(e/10*78+Math.min(20,t/85))))}function Ka({score:e,correctCount:t,total:s,pattern:a}){const n=Xe(),i=Lt(),c=Na();n.lastCompleted!==i&&(n.currentStreak=n.lastCompleted===c?n.currentStreak+1:1,n.bestStreak=Math.max(n.bestStreak,n.currentStreak),n.lastCompleted=i);const d=ja(t,e),p={dateKey:i,score:e,correctCount:t,total:s,pattern:a,percentile:d,completedAt:Date.now()};n.results[i]=p;const y=Object.keys(n.results).sort();if(y.length>30)for(const h of y.slice(0,y.length-30))delete n.results[h];try{localStorage.setItem(Fs,JSON.stringify(n))}catch{}return{state:n,entry:p}}function Wa(e,t=1){const s=(e.pattern||[]).map(a=>a?"🟩":"🟥").join("");return`🔥 تحدي اليوم في شلتنا (${e.dateKey})
${s}
النتيجة: ${e.correctCount}/${e.total} (${e.score} نقطة) — أعلى من ${e.percentile}% من اللاعبين!
سلسلة الأيام: ${t} 🔥
تحدّاني الآن: https://akanatry.github.io/nabd-game/`}const Et=[{id:"obsidian",name:"أوبسيديان سوداوي",swatch:"#E11D48",bg:"#08080B",desc:"الطابع الليلي القرمزي الفاخر"},{id:"emerald",name:"الزمردي الملكي",swatch:"#10B981",bg:"#06110E",desc:"أخضر زمردي عميق مع لمسات ذهبية"},{id:"neon",name:"النيون الليلي",swatch:"#38BDF8",bg:"#070917",desc:"إضاءة سايبر سماوية وبنفسجية"},{id:"daylight",name:"النهاري الهادئ",swatch:"#D97706",bg:"#F6F4EF",desc:"وضع فاتح مريح للأطفال والنهار"}],js=`${ye}theme`;function Ks(){try{const e=localStorage.getItem(js);if(Et.some(t=>t.id===e))return e}catch{}return"obsidian"}function Ws(e){const t=Et.some(s=>s.id===e)?e:"obsidian";document.documentElement.dataset.theme=t;try{localStorage.setItem(js,t);const s=document.querySelector('meta[name="theme-color"]'),a=Et.find(n=>n.id===t);s&&a&&s.setAttribute("content",a.bg)}catch{}return t}function Ua(){return Ws(Ks())}const Us=`${ye}player_stats_v1`,Fe=[{id:"rookie",title:"مبتدئ الشلة",minXp:0,color:"#94A3B8"},{id:"rising",title:"نجم صاعد",minXp:250,color:"#38BDF8"},{id:"pro",title:"محترف التحدي",minXp:700,color:"#10B981"},{id:"expert",title:"خبير السهرات",minXp:1500,color:"#A855F7"},{id:"master",title:"عبقري الشلة",minXp:3e3,color:"#F59E0B"},{id:"legend",title:"أسطورة شلتنا",minXp:5500,color:"#F43F5E"}],Kt=[{id:"first_win",title:"أول انتصار",desc:"حقق الفوز في أول جلسة لك",icon:"trophy"},{id:"sniper",title:"القنّاص",desc:"أجب بشكل صحيح 100% في جلسة",icon:"target"},{id:"streak_5",title:"سلسلة نارية",desc:"حقق 5 إجابات صحيحة متتالية",icon:"flame"},{id:"buzzer_ace",title:"أسرع جرس",desc:"اكسب جولة في طور الجرس السريع",icon:"bell"},{id:"survival_king",title:"الناجي الأخير",desc:"فُز في طور البقاء (3 قلوب)",icon:"heart"},{id:"daily_hero",title:"بطل اليوم",desc:"أكمل تحدي اليوم العالمي",icon:"calendar"},{id:"spy_hunter",title:"كاشف الجاسوس",desc:"العب جولة في لعبة الجاسوس",icon:"eye"},{id:"veteran",title:"عميد الشلة",desc:"العب 10 جلسات مكتملة",icon:"crown"}];function bs(){return{xp:0,matches:0,wins:0,totalCorrect:0,totalQuestions:0,bestStreak:0,bestScore:0,catCorrect:{},unlocked:[],lastUpdated:0}}function Ys(){try{const e=JSON.parse(localStorage.getItem(Us)||"null");if(e&&typeof e=="object")return{...bs(),...e}}catch{}return bs()}function Ya(e){try{localStorage.setItem(Us,JSON.stringify({...e,lastUpdated:Date.now()}))}catch{}}function Qa(e=0){let t=Fe[0],s=Fe[1]||null;for(let n=0;n<Fe.length;n++)e>=Fe[n].minXp&&(t=Fe[n],s=Fe[n+1]||null);const a=s?Math.min(100,Math.round((e-t.minXp)/(s.minXp-t.minXp)*100)):100;return{current:t,next:s,progress:a}}function Xa(e={}){let t=null,s=0;for(const[a,n]of Object.entries(e))n>s&&(s=n,t=a);return t}function Xt({won:e=!1,score:t=0,correctCount:s=0,totalQuestions:a=0,bestStreak:n=0,gameMode:i="classic",isDaily:c=!1,isSpy:d=!1,history:p=[],myId:y=""}){var o,A;const h=Ys();h.matches+=1,e&&(h.wins+=1),h.totalCorrect+=Math.max(0,s),h.totalQuestions+=Math.max(0,a),h.bestStreak=Math.max(h.bestStreak,n||0),h.bestScore=Math.max(h.bestScore,t||0);const k=(e?120:50)+s*20+(c?60:0);if(h.xp+=k,Array.isArray(p))for(const L of p)L!=null&&L.cat&&((A=(o=L==null?void 0:L.perPlayer)==null?void 0:o[y])!=null&&A.won)&&(h.catCorrect[L.cat]=(h.catCorrect[L.cat]||0)+1);const w=new Set(h.unlocked||[]),g=[],r=L=>{if(!w.has(L)){w.add(L);const E=Kt.find(v=>v.id===L);E&&g.push(E)}},S=Array.isArray(p)?p.filter(L=>(L==null?void 0:L.type)==="trivia").length:a;return e&&r("first_win"),S>=5&&s>=S&&r("sniper"),h.bestStreak>=5&&r("streak_5"),i==="buzzer"&&s>=1&&r("buzzer_ace"),i==="survival"&&e&&r("survival_king"),c&&r("daily_hero"),d&&r("spy_hunter"),h.matches>=10&&r("veteran"),h.unlocked=[...w],Ya(h),{stats:h,earnedXp:k,newlyUnlocked:g}}const gs=["#F43F5E","#F59E0B","#10B981","#38BDF8","#A855F7","#FB7185","#FACC15","#2DD4BF","#818CF8","#FB923C"],qa={trivia:15,who:14,poll:15,open:35};function re(e,t,s,a=!1,n=null){return{id:e,name:(t||(n==null?void 0:n.label)||`لاعب ${s+1}`).trim().slice(0,18),color:(n==null?void 0:n.color)||gs[s%gs.length],isHost:a,team:s%2===0?"red":"gold",hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},vipSlotId:(n==null?void 0:n.id)||null,vipLabel:(n==null?void 0:n.label)||null,score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0}}function Za(e){const t=["أحمد","سارة","خالد","نور","فهد","ريم","عمر","ليان"];try{const s=JSON.parse(localStorage.getItem(`${ye}local_names`)||"[]");if(Array.isArray(s)&&s.length)return Array.from({length:e},(a,n)=>s[n]||t[n]||`لاعب ${n+1}`)}catch{}return Array.from({length:e},(s,a)=>t[a]||`لاعب ${a+1}`)}function Ja(){return{screen:"home",playMode:"online",role:"host",myId:"host",roomCode:"",connected:!1,connecting:!1,errorMsg:"",myName:localStorage.getItem(`${ye}name`)||"",maxPlayers:6,localPlayerCount:3,localNames:Za(8),selectedCats:["all"],gameMode:"classic",difficulty:"all",customTimerSec:0,roundCount:10,isMostLikely:!1,mostLikelyCat:"ml_all",showMostLikelyGate:!1,mlGateMode:"local",isTaboo:!1,tabooCat:"tb_all",tabooDurationSec:60,tabooPlayerCount:4,showTabooGate:!1,tabooGateMode:"local",tabooState:null,isDaily:!1,dailyResult:null,showDailyModal:!1,isSpy:!1,spyCat:"spy_all",spyDurationSec:180,spyPlayerCount:4,showSpyGate:!1,spyGateMode:"local",spyState:null,isKids:!1,kidsCat:"kids_all",kidsPlayerCount:1,showKidsGate:!1,kidsGateMode:"local",isEnglish:!1,engCat:"en_all",showEnglishGate:!1,engGateMode:"local",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,vipWheelState:{spinning:!1,angle:0,targetPlayer:null,segment:null,prompt:"",usedKeys:[]},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",vipVibe:"vip_all",showVipGate:!1,vipGateError:"",vipGateMode:"online",isSpectator:!1,spectators:[],players:[],deck:[],currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:0,roundDurationSec:15,timeLeft:15,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,showCustomModal:!1,showSettingsModal:!1,settingsTab:"theme",showThemeModal:!1,showStatsModal:!1,activeTheme:Ks(),canInstallPwa:!1}}class en{constructor(){this.state=Ja(),this.listeners=new Set}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}setState(t){this.state={...this.state,...t};for(const s of this.listeners)s(this.state)}get currentQuestion(){return this.state.deck[this.state.currentIndex]||null}get activePlayerId(){var t;return this.state.playMode==="local"?((t=this.state.players[this.state.localTurnIndex])==null?void 0:t.id)||null:this.state.myId}getQuestionTime(t){var s;return t?this.state.customTimerSec>0?t.type==="open"?Math.max(this.state.customTimerSec,25):this.state.customTimerSec:this.state.gameMode==="buzzer"&&t.type==="trivia"?16:this.state.isKids||t.cat==="kids"?22:this.state.isEnglish||t.cat==="english"?18:t.wildcard&&((s=pt[t.wildcard])!=null&&s.timeOverride)?pt[t.wildcard].timeOverride:qa[t.type]||15:this.state.customTimerSec||15}getOptionsForQuestion(t){return t?t.type==="who"?this.state.players.map(s=>({id:s.id,label:s.name})):(t.options||[]).map(s=>({id:s,label:s})):[]}resolveLabel(t,s){if(s==null||s==="")return"لم يجب";if(t.type==="who"){const a=this.state.players.find(n=>n.id===s);return a?a.name:String(s)}return String(s)}getRankedPlayers(){const t=this.state.gameMode==="survival"&&!this.state.isVip;return[...this.state.players].sort((s,a)=>t&&!!s.eliminated!=!!a.eliminated?s.eliminated?1:-1:a.score-s.score||(t?(a.hearts||0)-(s.hearts||0):0)||a.bestStreak-s.bestStreak)}getTeamScores(){let t=0,s=0;for(const a of this.state.players)a.team==="gold"?s+=a.score||0:t+=a.score||0;return{red:t,gold:s}}togglePlayerTeam(t){const s=this.state.players.map(a=>a.id===t?{...a,team:a.team==="gold"?"red":"gold"}:a);return this.setState({players:s}),s}getNextAliveLocalIndex(t=0){var s;for(let a=t;a<this.state.players.length;a++)if(!((s=this.state.players[a])!=null&&s.eliminated))return a;return-1}useLifeline(t,s){const a=this.currentQuestion,n=this.state.players.find(c=>c.id===t);if(!a||!n||n.eliminated||this.state.phase!=="question"||!n.lifelines||!n.lifelines[s])return null;const i=()=>this.state.players.map(c=>c.id===t?{...c,lifelines:{...c.lifelines,[s]:!1}}:c);if(s==="fifty"){if(a.type!=="trivia"||!Array.isArray(a.options)||a.options.length<4||this.state.fiftyEliminated.length>0)return null;const p=[...a.options.filter(y=>y!==a.answer)].sort(()=>Math.random()-.5).slice(0,2);return this.setState({players:i(),fiftyEliminated:p}),{kind:"fifty",eliminated:p}}return s==="time"?(this.setState({players:i(),roundDurationSec:this.state.roundDurationSec+10,timeLeft:this.state.timeLeft+10}),{kind:"time",addedSec:10}):s==="double"?this.state.personalDoubles[t]?null:(this.setState({players:i(),personalDoubles:{...this.state.personalDoubles,[t]:!0}}),{kind:"double"}):null}buildDeckForCurrentSettings(){if(this.state.isDaily)return Fa();if(this.state.isMostLikely)return Sa(this.state.mostLikelyCat,this.state.roundCount);if(this.state.isVip){let t=this.state.vipMode==="compat"?xa(this.state.roundCount):ka(this.state.vipVibe,this.state.roundCount,this.state.players.length);const s=Array.isArray(this.state.vipCustomQuestions)?this.state.vipCustomQuestions:[];if(s.length>0&&this.state.vipMode!=="compat"){const a=[...t];for(const n of s){const i=Math.floor(Math.random()*(a.length+1));a.splice(i,0,{...n,cat:"vip",art:n.art||"candle"})}t=a.slice(0,Math.max(this.state.roundCount,s.length))}return t}return this.state.isKids?ds(this.state.kidsCat,this.state.roundCount,this.state.difficulty):this.state.isEnglish?ps(this.state.engCat,this.state.roundCount,this.state.difficulty):this.state.gameMode==="buzzer"?us(this.state.roundCount,this.state.difficulty,ys(),this.state.selectedCats):Ma(this.state.selectedCats,this.state.roundCount,this.state.difficulty,this.state.players.length)}startMatch(t=null){const s=t||this.buildDeckForCurrentSettings(),a=this.state.players.map((c,d)=>({...c,team:c.team||(d%2===0?"red":"gold"),hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0})),n=s[0],i=this.getQuestionTime(n);return this.setState({screen:"play",players:a,deck:s,currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:Date.now(),roundDurationSec:i,timeLeft:i,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,errorMsg:""}),s}claimBuzzerLocal(t){const s=this.state;return s.phase!=="question"||s.gameMode!=="buzzer"||s.buzzerHolder||(s.buzzerLockedOut||[]).includes(t)||!s.players.find(n=>n.id===t&&!n.eliminated)?!1:(this.setState({buzzerHolder:t,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+7e3}),!0)}submitBuzzerLocal(t,s){const a=this.state,n=this.currentQuestion;if(!n||a.phase!=="question"||a.buzzerHolder!==t)return{resolved:!1,correct:!1};const i=Math.max(250,Date.now()-(a.roundStartedAt||Date.now())),c={...a.answers,[t]:{value:s,timeMs:i}};if(s&&s===n.answer)return this.setState({answers:c,buzzerWinner:t,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0}),{resolved:!0,correct:!0};const d={...a.buzzerPenalties,[t]:(a.buzzerPenalties[t]||0)+50},p=[...new Set([...a.buzzerLockedOut||[],t])],h=a.players.filter(w=>!w.eliminated).map(w=>w.id).every(w=>p.includes(w)),k=a.buzzerPausedAt?Math.max(0,Date.now()-a.buzzerPausedAt):0;return this.setState({answers:c,buzzerPenalties:d,buzzerLockedOut:p,buzzerHolder:null,buzzerPausedAt:0,buzzerDeadline:0,roundStartedAt:(a.roundStartedAt||Date.now())+k}),{resolved:h,correct:!1}}recordAnswer(t,s,{silent:a=!1}={}){if(this.state.answers[t]!==void 0)return this.state.answers;const n=Math.max(250,Date.now()-(this.state.roundStartedAt||Date.now())),i={...this.state.answers,[t]:{value:s,timeMs:n}};return a?this.state={...this.state,answers:i}:this.setState({answers:i}),i}allPlayersAnswered(t=this.state.answers){const s=this.state.players.filter(a=>!a.eliminated);return s.length>0&&s.every(a=>t[a.id]!==void 0)}evaluateRound(){var S;const t=this.currentQuestion;if(!t)return null;const s=this.state.answers,a=t.wildcard&&pt[t.wildcard]?pt[t.wildcard].multiplier:1,n=Math.max(5e3,(this.state.roundDurationSec||this.getQuestionTime(t))*1e3),i=this.state.gameMode==="survival"&&!this.state.isVip,c=this.state.gameMode==="buzzer"&&t.type==="trivia",d=!!(t.isCompat||this.state.isVip&&this.state.vipMode==="compat");let p=null,y="";const h={};let k=!1;if(t.type==="trivia")if(p=t.answer,c&&this.state.buzzerWinner){const o=this.state.players.find(A=>A.id===this.state.buzzerWinner);y=`🔔 ${(o==null?void 0:o.name)||"بطل الجرس"} خطف الإجابة: ${t.answer}`}else y=`الإجابة الصحيحة: ${t.answer}`;else if(t.type==="who"||t.type==="poll"){for(const E of this.state.players){if(E.eliminated)continue;const v=(S=s[E.id])==null?void 0:S.value;v&&(h[v]=(h[v]||0)+1)}const o=Object.values(h),A=o.length?Math.max(...o):0,L=Object.keys(h).filter(E=>h[E]===A&&A>0);if(p=L,d){const E=Object.values(s).map(v=>v==null?void 0:v.value).filter(Boolean);k=E.length>=2&&new Set(E).size===1,y=k?`✨ تطابقت إجابتكما بالكامل! (${E[0]})`:"اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!"}else L.length===1?y=t.type==="who"?`الأغلبية اختارت: ${this.resolveLabel(t,L[0])}`:`إجماع الشلة: ${L[0]}`:L.length>1?y="تعادل في تصويت الشلة!":y="لم يصوّت أحد في الوقت!"}else y="صراحة الشلة — صوّتوا لأقوى إجابة!";const w={},g=this.state.players.map(o=>{var F;if(o.eliminated)return w[o.id]={value:"",label:"مُقصى (مشاهد)",won:!1,earned:0,penalty:0,lostHeart:!1,eliminated:!0},o;const A=s[o.id],L=(A==null?void 0:A.value)??"";let E=!1,v=0,$=o.spotlightCount||0,b=!1;if(t.type==="trivia"){if(c){if(E=this.state.buzzerWinner===o.id,E){const ce=Math.max(0,1-((A==null?void 0:A.timeMs)||n)/n);v=Math.round((220+Math.round(ce*80))*a)}}else if(E=L===t.answer,E){const ce=Math.max(0,1-(A.timeMs||n)/n),G=Math.round(ce*50),Ce=o.streak+1,Te=Ce>=2?25*(Ce-1):0;v=Math.round((100+G+Te)*a),n-(A.timeMs||0)<=2500&&(b=!0)}}else t.type==="who"||t.type==="poll"?d?(E=k&&!!L,E&&(v=120)):(E=Array.isArray(p)&&p.includes(L),E&&(v=Math.round(100*a)),t.type==="who"&&Array.isArray(p)&&p.includes(o.id)&&($+=1)):(E=!!L,E&&(v=50));const M=c&&((F=this.state.buzzerPenalties)==null?void 0:F[o.id])||0,I=this.state.personalDoubles[o.id]?2:1;v>0&&I>1&&(v*=I);let R=o.hearts??3,B=!1,z=!1;i&&t.type==="trivia"&&!E&&(R=Math.max(0,R-1),B=!0,R===0&&(z=!0));const K=E?o.streak+1:0,oe=Math.max(0,(o.score||0)+v-M);return w[o.id]={value:L,label:this.resolveLabel(t,L),won:E,earned:v,penalty:M,doubled:I>1&&v>0,lostHeart:B,eliminated:z},{...o,hearts:R,eliminated:z,score:oe,streak:K,bestStreak:Math.max(o.bestStreak||0,K),correctCount:(o.correctCount||0)+(t.type==="trivia"&&E?1:0),clutchCount:(o.clutchCount||0)+(b?1:0),totalSpeedMs:(o.totalSpeedMs||0)+(E&&(A!=null&&A.timeMs)?A.timeMs:0),speedSamples:(o.speedSamples||0)+(E&&(A!=null&&A.timeMs)?1:0),spotlightCount:$}}),r={question:t.text,type:t.type,cat:t.cat,wildcard:t.wildcard,winningKey:p,tally:h,compatMatched:k,headline:y,perPlayer:w};return this.setState({phase:"reveal",players:g,buzzerHolder:null,buzzerDeadline:0,lastRoundResult:r,history:[...this.state.history,r]}),r}voteBestOpenAnswer(t,s){if(this.state.openVotes[t]||t===s)return!1;const a=this.state.players.map(n=>n.id===s?{...n,score:n.score+60,spotlightCount:n.spotlightCount+1}:n);return this.setState({openVotes:{...this.state.openVotes,[t]:s},players:a}),!0}injectCustomQuestion(t,s){const a=t.trim().slice(0,140);if(!a)return null;const n={id:`custom-${Date.now()}`,cat:"party",type:"open",text:a,placeholder:"اكتب ردك الصريح...",author:s||"",wildcard:null},i=[...this.state.deck],c=Math.min(this.state.currentIndex+1,i.length);return i.splice(c,0,n),this.setState({deck:i,showCustomModal:!1}),n}recordMatchCompletion(){var p,y;const t=this.state;if(t.statsRecorded||t.isSpectator)return null;const s=this.getRankedPlayers(),a=t.playMode==="local"?(p=t.players[0])==null?void 0:p.id:t.myId,n=t.players.find(h=>h.id===a)||s[0];if(!n)return null;let i=null;if(t.isDaily){const h=t.history.map(w=>{var g,r;return!!((r=(g=w==null?void 0:w.perPlayer)==null?void 0:g[a])!=null&&r.won)}),k=Ka({score:n.score||0,correctCount:n.correctCount||0,total:t.history.length||10,pattern:h});i={...k.entry,streak:k.state.currentStreak}}const c=((y=s[0])==null?void 0:y.id)===n.id,d=Xt({won:c,score:n.score||0,correctCount:n.correctCount||0,totalQuestions:t.history.length,bestStreak:n.bestStreak||0,gameMode:t.gameMode,isDaily:t.isDaily,isSpy:t.isSpy,history:t.history,myId:a});return this.state={...this.state,statsRecorded:!0,dailyResult:i||t.dailyResult,lastMatchRewards:d},d}needsTieBreaker(){if(this.state.isVip||this.state.isDaily||this.state.isMostLikely||this.state.players.length<2||this.state.tieBreakersUsed>=2)return!1;if(this.state.gameMode==="teams"){const{red:s,gold:a}=this.getTeamScores();return s===a}const t=this.getRankedPlayers();if(t.length<2)return!1;if(this.state.gameMode==="survival"){const s=t.filter(a=>!a.eliminated);return s.length<=1?!1:s[0].score===s[1].score&&s[0].hearts===s[1].hearts}return t[0].score===t[1].score}buildTieBreakerQuestion(){const s=(this.state.isKids?ds(this.state.kidsCat,1,this.state.difficulty):this.state.isEnglish?ps(this.state.engCat,1,this.state.difficulty):us(1,this.state.difficulty,ys(),this.state.selectedCats))[0];return s?{...s,id:`tb-${Date.now()}-${s.id}`,wildcard:"lightning",isTieBreaker:!0}:null}nextRound(t=null){if(this.state.gameMode==="survival"&&!this.state.isVip&&this.state.players.length>=2&&this.state.players.filter(k=>!k.eliminated).length<=1)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};let a=this.state.deck,n=this.state.tieBreakersUsed,i=null;const c=this.state.currentIndex+1;if(t&&c>=a.length)a=[...a,t],n+=1,i=t;else if(c>=a.length&&this.needsTieBreaker()){const h=this.buildTieBreakerQuestion();h&&(a=[...a,h],n+=1,i=h)}if(c>=a.length)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};const d=a[c],p=this.getQuestionTime(d),y=this.getNextAliveLocalIndex(0);return this.setState({deck:a,tieBreakersUsed:n,currentIndex:c,phase:"question",localTurnIndex:y>=0?y:0,roundStartedAt:Date.now(),roundDurationSec:p,timeLeft:p,answers:{},openVotes:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},lastRoundResult:null}),{continued:!0,tieBreaker:i}}}const l=new en,tn=2e4,sn=1e4,an=8;function nn(){return String(Math.floor(1e3+Math.random()*9e3))}function ft(e){const t=typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(6))).map(s=>s.toString(16).padStart(2,"0")).join(""):Math.random().toString(36).slice(2,12);return`${e}-${t}`}function on(){return typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(8))).map(e=>e.toString(16).padStart(2,"0")).join(""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}class ln{constructor(){this.ws=null,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0,this.guests=new Set,this.handlers={onHostGuestJoin:()=>{},onHostGuestLeave:()=>{},onGuestConnected:()=>{},onGuestDisconnected:()=>{},onReconnecting:()=>{},onReconnected:()=>{},onMessage:()=>{},onError:()=>{}},this._pingTimer=null,this._reconnectTimer=null,this._reconnectAttempts=0,this._intentionalClose=!1,this._outbox=[],this._boundWakeup=()=>this._handleWakeup(),typeof document<"u"&&document.addEventListener("visibilitychange",this._boundWakeup),typeof window<"u"&&window.addEventListener("online",this._boundWakeup)}setHandlers(t){this.handlers={...this.handlers,...t}}_clearTimers(){clearInterval(this._pingTimer),clearTimeout(this._reconnectTimer),this._pingTimer=null,this._reconnectTimer=null}_startHeartbeat(){clearInterval(this._pingTimer),this._pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send("PING")}catch{}},tn)}_stampEnvelope(t){return t._sys==="CLOSE_ROOM"||t._sys==="LEAVE"||t._sys==="LEAVE_KEEP_ROOM"?JSON.stringify(t):(this._seq+=1,JSON.stringify({...t,_seq:this._seq,_nonce:on()}))}_flushOutbox(){if(!this.ws||this.ws.readyState!==WebSocket.OPEN||!this._outbox.length)return;const t=this._outbox.splice(0,this._outbox.length);for(let s=0;s<t.length;s++)try{this.ws.send(this._stampEnvelope(t[s]))}catch{this._outbox.unshift(...t.slice(s));break}}_handleWakeup(){if(!(typeof document<"u"&&document.visibilityState==="hidden")&&!(this._intentionalClose||!this.roomKey||!this.role)){if(this.ws&&this.ws.readyState===WebSocket.OPEN){try{this.ws.send("PING")}catch{}return}(!this.ws||this.ws.readyState===WebSocket.CLOSED)&&(clearTimeout(this._reconnectTimer),this._reconnectTimer=null,this._attemptReconnect())}}_buildUrl(t){const s=new URLSearchParams({roomKey:this.roomKey,role:this.role,peerId:this.myPeerId,create:t?"1":"0",isVip:this.isVip?"1":"0"});return this.isVip&&this.role==="host"&&this.vipHostToken&&s.set("hostToken",this.vipHostToken),!t&&this._sessionKey&&s.set("sessionKey",this._sessionKey),`${Ca}?${s.toString()}`}_openSocket(t){return new Promise((s,a)=>{let n=!1,i=null;const c=new WebSocket(this._buildUrl(t));this.ws=c,i=setTimeout(()=>{if(!n){n=!0;try{c.close(1e3,"TIMEOUT")}catch{}a(new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"))}},sn),c.addEventListener("open",()=>{this._seq=0,this._startHeartbeat()}),c.addEventListener("message",d=>{if(typeof d.data!="string"||d.data==="PONG")return;let p;try{p=JSON.parse(d.data)}catch{return}if(!(!p||typeof p!="object")){if(p._sys==="HOST_READY"){this.serverAuthority=!!p.serverAuthority,p.sessionKey&&(this._sessionKey=String(p.sessionKey)),n||(n=!0,clearTimeout(i),s({peerId:this.myPeerId})),Array.isArray(p.guestIds)&&(this.guests=new Set(p.guestIds)),this._flushOutbox();return}if(p._sys==="GUEST_READY"){this.serverAuthority=!!p.serverAuthority,p.sessionKey&&(this._sessionKey=String(p.sessionKey)),n||(n=!0,clearTimeout(i),s({peerId:this.myPeerId})),this._flushOutbox(),this.handlers.onGuestConnected(this.myPeerId);return}if(p._sys==="GUEST_JOIN"&&p.peerId){this.guests.add(p.peerId),this.handlers.onHostGuestJoin(p.peerId);return}if(p._sys==="GUEST_LEAVE"&&p.peerId){const y=p.intentional!==!1;y&&this.guests.delete(p.peerId),this.handlers.onHostGuestLeave(p.peerId,y);return}p.type&&this.handlers.onMessage({type:p.type,data:p.data},p.from||"host")}}),c.addEventListener("close",d=>{if(clearTimeout(i),this.ws===c&&(clearInterval(this._pingTimer),this._pingTimer=null),!n){if(n=!0,d.code===4009){const p=new Error("CODE_IN_USE");p.code=4009,a(p);return}if(d.code===4010){a(new Error("الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة"));return}if(d.code===4004){a(new Error(this.isVip?"رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة":"الغرفة غير موجودة أو أُغلقت — تأكد من الكود"));return}a(new Error("تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً"));return}if(!(this._intentionalClose||this.ws!==c)){if(d.code===4e3||d.code===4003||d.code===4004||d.code===4002){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&d.code!==4003?this.handlers.onGuestDisconnected("أُغلقت الغرفة من قِبل قائد الغرفة"):this.role==="host"&&this.handlers.onError(new Error(d.code===4002?"تم فتح الغرفة من جلسة أخرى":"انتهت جلسة الغرفة على الخادم"));return}this._scheduleReconnect()}}),c.addEventListener("error",()=>{})})}_scheduleReconnect(){if(this._intentionalClose||!this.roomKey||!this.role||this._reconnectTimer)return;if(this._reconnectAttempts>=an){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected("انقطع الاتصال بالغرفة — تحقق من الإنترنت"):this.handlers.onError(new Error("انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت"));return}const t=Math.min(5e3,600*Math.pow(1.6,this._reconnectAttempts));this._reconnectAttempts+=1,this._reconnectAttempts===1&&this.handlers.onReconnecting(),this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=null,this._attemptReconnect()},t)}async _attemptReconnect(){var t,s;if(!(this._intentionalClose||!this.roomKey||!this.role))try{await this._openSocket(!1),this._reconnectAttempts=0,this.handlers.onReconnected()}catch(a){if((t=a==null?void 0:a.message)!=null&&t.includes("غير موجودة")||(s=a==null?void 0:a.message)!=null&&s.includes("أغلق")){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected(a.message):this.handlers.onError(a);return}this._scheduleReconnect()}}destroy(t=!0,s=!1){if(this._intentionalClose=!0,this._clearTimers(),this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.role==="host"&&s&&!this.isVip?this.ws.send(JSON.stringify({_sys:"LEAVE_KEEP_ROOM"})):this.role==="host"&&t?this.ws.send(JSON.stringify({_sys:"CLOSE_ROOM"})):this.role==="guest"&&this.ws.send(JSON.stringify({_sys:"LEAVE"}))}catch{}if(this.ws){try{this.ws.close(1e3,"CLIENT_LEAVE")}catch{}this.ws=null}this.guests.clear(),this._outbox=[],this._reconnectAttempts=0,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0}async createRoom(t=5){this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!1,this.myPeerId=ft("host");for(let s=0;s<=t;s++){const a=nn();this.roomCode=a,this.roomKey=`pub-${a}`;try{return await this._openSocket(!0),{code:a,peerId:this.myPeerId}}catch(n){if((n==null?void 0:n.code)===4009&&s<t)continue;throw this.destroy(!1),n}}throw this.destroy(!1),new Error("تعذر إنشاء غرفة جديدة — حاول مجدداً")}async joinRoom(t){const a=String(t||"").replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[۰-۹]/g,n=>String(n.charCodeAt(0)-1776)).replace(/\D/g,"").slice(0,4);if(a.length!==4)throw new Error("أدخل كود الغرفة المكون من 4 أرقام");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!1,this.roomCode=a,this.roomKey=`pub-${a}`,this.myPeerId=ft("g");try{return await this._openSocket(!1),{code:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async createVipRoomWithKey(t,s=""){const a=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!a)throw new Error("مفتاح غرفة كبار الشخصيات غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!0,this.vipHostToken=String(s||""),this.roomCode="VIP",this.roomKey=`vip-${a}`,this.myPeerId=ft("vhost");try{return await this._openSocket(!0),{inviteKey:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async joinVipRoomByInvite(t){const s=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!s)throw new Error("رابط الدعوة غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!0,this.roomCode="VIP",this.roomKey=`vip-${s}`,this.myPeerId=ft("vg");try{return await this._openSocket(!1),{inviteKey:s,peerId:this.myPeerId}}catch(a){throw this.destroy(!1),a}}_sendRaw(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(this._stampEnvelope(t)),!0}catch{}return!this._intentionalClose&&this.roomKey&&this._outbox.length<30?(this._outbox.push(t),!0):!1}sendToServer(t,s={}){return this._sendRaw({type:t,data:s})}sendToHost(t,s={}){return this._sendRaw({type:t,data:s})}sendToGuest(t,s,a={}){return this._sendRaw({to:t,type:s,data:a})}broadcast(t,s={},a=null){const n=a?{exclude:a,type:t,data:s}:{type:t,data:s};return this._sendRaw(n)}kickGuest(t,s="الغرفة ممتلئة حالياً"){this.guests.delete(t),this._sendRaw({_sys:"KICK",to:t,reason:s})}}const C=new ln,vs=`${ye}muted`;function ee(e,t=.04){return e*(1+(Math.random()*2-1)*t)}class rn{constructor(){this.ctx=null,this.masterFilter=null,this.masterComp=null,this.masterGain=null,this.noiseBuf=null,this.muted=localStorage.getItem(vs)==="1",this._urgentStep=0,this._lastUrgentTs=0}ensureBus(t=!1){if(this.muted&&!t)return null;try{if(!this.ctx){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;const a=new s,n=a.createBiquadFilter();n.type="lowpass",n.frequency.value=2200,n.Q.value=.65;const i=a.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=18,i.ratio.value=3.5,i.attack.value=.008,i.release.value=.16;const c=a.createGain();c.gain.value=this.muted?1e-4:1,n.connect(i),i.connect(c),c.connect(a.destination);const d=Math.floor(a.sampleRate*1),p=a.createBuffer(1,d,a.sampleRate),y=p.getChannelData(0);let h=0,k=0,w=0;for(let g=0;g<d;g++){const r=Math.random()*2-1;h=.997*h+r*.029,k=.985*k+r*.032,w=.95*w+r*.048,y[g]=Math.max(-1,Math.min(1,(h+k+w+r*.18)*1.8))}this.ctx=a,this.masterFilter=n,this.masterComp=i,this.masterGain=c,this.noiseBuf=p}return this.ctx.state==="closed"?null:(!this.muted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx)}catch{return null}}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(vs,this.muted?"1":"0")}catch{}try{if(this.ctx&&this.masterGain&&this.ctx.state!=="closed"){const t=this.ctx.currentTime,s=this.masterGain.gain;s.cancelScheduledValues(t),s.setValueAtTime(Math.max(1e-4,s.value),t),s.linearRampToValueAtTime(this.muted?1e-4:1,t+.05)}}catch{}return this.muted||setTimeout(()=>this.tap(1),55),this.muted}_tone({freq:t=440,endFreq:s=null,duration:a=.12,type:n="sine",gain:i=.11,attack:c=.008,delay:d=0,cutoff:p=null}){try{const y=this.ensureBus();if(!y||!this.masterFilter)return;const h=y.currentTime+d,k=y.createOscillator(),w=y.createGain();if(k.type=n,k.frequency.setValueAtTime(Math.max(24,t),h),s!==null&&k.frequency.exponentialRampToValueAtTime(Math.max(24,s),h+a),w.gain.setValueAtTime(1e-4,h),w.gain.linearRampToValueAtTime(Math.max(2e-4,i),h+Math.min(c,a*.4)),w.gain.exponentialRampToValueAtTime(1e-4,h+a),p){const g=y.createBiquadFilter();g.type="lowpass",g.frequency.setValueAtTime(p,h),k.connect(g),g.connect(w)}else k.connect(w);w.connect(this.masterFilter),k.start(h),k.stop(h+a+.025)}catch{}}_noise({duration:t=.03,gain:s=.09,filterType:a="bandpass",freq:n=1200,endFreq:i=null,q:c=1.6,attack:d=.003,delay:p=0}){try{const y=this.ensureBus();if(!y||!this.masterFilter||!this.noiseBuf)return;const h=y.currentTime+p,k=y.createBufferSource();k.buffer=this.noiseBuf;const w=y.createBiquadFilter();w.type=a,w.frequency.setValueAtTime(Math.max(60,n),h),i!==null&&w.frequency.exponentialRampToValueAtTime(Math.max(60,i),h+t),w.Q.value=c;const g=y.createGain();g.gain.setValueAtTime(1e-4,h),g.gain.linearRampToValueAtTime(Math.max(2e-4,s),h+Math.min(d,t*.4)),g.gain.exponentialRampToValueAtTime(1e-4,h+t),k.connect(w),w.connect(g),g.connect(this.masterFilter);const r=Math.random()*Math.max(0,.92-t);k.start(h,r,t+.02)}catch{}}_marimbaNote(t,{gain:s=.22,duration:a=.34,delay:n=0}={}){this._tone({freq:t,duration:a,type:"sine",gain:s,attack:.007,delay:n}),this._tone({freq:t*2,duration:Math.min(.065,a*.25),type:"triangle",gain:s*.24,attack:.003,delay:n})}_whoosh({duration:t=.19,gain:s=.095,startFreq:a=280,endFreq:n=1400,delay:i=0}={}){this._noise({duration:t,gain:s,filterType:"bandpass",freq:a,endFreq:n,q:1.35,attack:t*.45,delay:i})}carouselTick(){this._noise({duration:.024,gain:.085,filterType:"bandpass",freq:ee(1180,.04),endFreq:ee(760,.04),q:1.9,attack:.002}),this._tone({freq:ee(165,.04),endFreq:ee(84,.04),duration:.027,type:"sine",gain:.105,attack:.002})}tap(t=0){if(t>0){this._tone({freq:ee(255,.04),endFreq:ee(335,.04),duration:.056,type:"sine",gain:.12,attack:.004}),this._noise({duration:.016,gain:.06,freq:ee(1050,.04),q:1.8});return}if(t<0){this._tone({freq:ee(250,.04),endFreq:ee(168,.04),duration:.058,type:"sine",gain:.105,attack:.004});return}this._tone({freq:ee(275,.04),endFreq:ee(145,.04),duration:.048,type:"sine",gain:.115,attack:.003}),this._noise({duration:.015,gain:.065,freq:ee(960,.04),q:1.7})}stamp(){this._noise({duration:.022,gain:.085,freq:920,endFreq:540,q:1.5}),this._tone({freq:185,endFreq:95,duration:.038,type:"sine",gain:.11,attack:.003}),this._marimbaNote(880,{gain:.11,duration:.19,delay:.02}),this._marimbaNote(1318.5,{gain:.075,duration:.22,delay:.045})}pop(){this._tone({freq:ee(310,.04),endFreq:ee(510,.04),duration:.068,type:"sine",gain:.11,attack:.005})}wheelTick(){this.carouselTick()}lockIn(){this._tone({freq:293.66,endFreq:392,duration:.07,type:"sine",gain:.14,attack:.005}),this._marimbaNote(523.25,{gain:.17,duration:.15,delay:.045})}tick(t=!1){if(t){this.heartbeat();return}this._noise({duration:.018,gain:.075,freq:ee(1420,.03),q:2.2}),this._tone({freq:ee(320,.03),endFreq:190,duration:.03,type:"sine",gain:.08,attack:.002})}heartbeat(){const t=Date.now();this._urgentStep=t-this._lastUrgentTs>2200?0:Math.min(4,this._urgentStep+1),this._lastUrgentTs=t;const s=1+this._urgentStep*.07;this._tone({freq:102*s,endFreq:60,duration:.12,type:"sine",gain:Math.min(.24,.17*s),attack:.008,cutoff:320}),this._noise({duration:.02,gain:Math.min(.12,.085*s),freq:1520,q:2.4,attack:.002}),this._tone({freq:460*s,endFreq:280,duration:.032,type:"triangle",gain:.08,attack:.003})}buzzer(){this._tone({freq:168,endFreq:96,duration:.09,type:"sine",gain:.24,attack:.004}),this._marimbaNote(587.33,{gain:.24,duration:.18,delay:.01}),this._marimbaNote(880,{gain:.22,duration:.26,delay:.06})}lifeline(){[523.25,587.33,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:.17,duration:.24,delay:a*.048})})}match(){[523.25,659.25,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:a===0?.24:.2,duration:.34+a*.04,delay:a*.052})})}mismatch(){this._tone({freq:154,endFreq:92,duration:.15,type:"sine",gain:.25,attack:.008,cutoff:420}),this._tone({freq:118,endFreq:74,duration:.19,type:"sine",gain:.21,attack:.01,delay:.085,cutoff:340}),this._noise({duration:.035,gain:.07,filterType:"lowpass",freq:380,q:.8})}joined(){this._whoosh({duration:.17,gain:.09,startFreq:300,endFreq:1350}),this._marimbaNote(587.33,{gain:.21,duration:.28,delay:.065}),this._marimbaNote(880,{gain:.23,duration:.38,delay:.135})}fanfare(){this._whoosh({duration:.24,gain:.11,startFreq:240,endFreq:1650});const t=[523.25,659.25,783.99,987.77,1174.66];t.forEach((s,a)=>{this._marimbaNote(s,{gain:a===t.length-1?.24:.2,duration:.42+a*.06,delay:.09+a*.068})}),this._tone({freq:261.63,duration:.65,type:"sine",gain:.14,attack:.03,delay:.14})}}const m=new rn;/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cn=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dn=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pn=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yn=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hn=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vn=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $n=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wn=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tn=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const En=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const In=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ln=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const An=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _n=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dn=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pn=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const On=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rn=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bn=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nn=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hn=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gn=[["polygon",{points:"5 4 15 12 5 20 5 4"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jn=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wn=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Un=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yn=[["path",{d:"M7 10v12"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qn=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xn=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qn=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jn=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ei=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ti=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const si=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ai=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],ni={flame:Tn,sparkles:Wn,trophy:Qn,users:qn,smartphone:jn,landmark:zn,moon:An,globe:En,award:pn,film:Cn,cpu:wn,compass:vn,brain:hn,zap:ai,crown:Sn,copy:$n,check:bn,share:Nn,volumeOn:Zn,volumeOff:Jn,arrowLeft:cn,clock:gn,replay:Vn,plus:Dn,send:Rn,wifi:ti,wifiOff:ei,lock:Ln,eye:Mn,skull:Fn,target:Un,smile:Kn,close:si,refresh:Pn,heart:In,shield:Hn,download:kn,scissors:On,bell:yn,palette:_n,chart:fn,calendar:mn,wheel:xn,ban:un,skip:Gn,thumbsUp:Yn,userCheck:Xn,swap:dn,settings:Bn};function u(e,t=18,s=2.1,a=""){const n=ni[e];if(!n)return"";const i=n.map(([c,d])=>{const p=Object.entries(d).map(([y,h])=>`${y}="${h}"`).join(" ");return`<${c} ${p} />`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" class="${a}" aria-hidden="true">${i}</svg>`}const yt=[{id:"fire",label:"نار",icon:"flame",color:"#F43F5E"},{id:"laugh",label:"هههه",icon:"smile",color:"#38BDF8"},{id:"crown",label:"أسطورة",icon:"crown",color:"#FBBF24"},{id:"target",label:"بالصميم",icon:"target",color:"#10B981"},{id:"skull",label:"قوية",icon:"skull",color:"#A855F7"},{id:"clap",label:"كفو",icon:"thumbsUp",color:"#FB923C"}];let lt=[],bt=null;function _(e,t="default"){const s=document.getElementById("toast-root");if(!s)return;const a=document.createElement("div");a.className=`toast ${t==="gold"?"is-gold":""} ${t==="error"?"is-error":""}`,a.innerHTML=`<span>${f(e)}</span>`,s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",a.style.transition="opacity 200ms, transform 200ms",setTimeout(()=>a.remove(),220)},2600)}function wt(e,t=""){const s=document.getElementById("reactions-layer"),a=yt.find(i=>i.id===e);if(!s||!a)return;const n=document.createElement("div");n.className="floating-reaction",n.style.left=`${16+Math.random()*68}%`,n.style.borderColor=a.color,n.innerHTML=`
    <span style="color:${a.color};display:grid;place-items:center">${u(a.icon,17,2.3)}</span>
    <span>${f(t?`${t}: ${a.label}`:a.label)}</span>
  `,s.appendChild(n),setTimeout(()=>n.remove(),1850)}function ie(e=44){if(document.documentElement.dataset.reducedMotion==="true")return;const t=document.getElementById("fx-canvas");if(!t)return;const s=t.getContext("2d"),a=Math.min(window.devicePixelRatio||1,2);t.width=window.innerWidth*a,t.height=window.innerHeight*a,s.setTransform(a,0,0,a,0,0);const n=["#F43F5E","#FBBF24","#10B981","#F4F4F7","#A855F7"],i=window.innerWidth/2,c=window.innerHeight*.34;for(let d=0;d<e;d++){const p=Math.PI*2*d/e+(Math.random()-.5)*.45,y=2.8+Math.random()*5.6;lt.push({x:i,y:c,vx:Math.cos(p)*y,vy:Math.sin(p)*y-2.6,size:4+Math.random()*5,color:n[d%n.length],life:1,decay:.015+Math.random()*.012,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*.2})}if(!bt){const d=()=>{s.clearRect(0,0,window.innerWidth,window.innerHeight),lt=lt.filter(p=>p.life>.02);for(const p of lt)p.x+=p.vx,p.y+=p.vy,p.vy+=.14,p.rot+=p.vrot,p.life-=p.decay,s.save(),s.globalAlpha=Math.max(0,p.life),s.translate(p.x,p.y),s.rotate(p.rot),s.fillStyle=p.color,s.fillRect(-p.size/2,-p.size/2,p.size,p.size*.6),s.restore();lt.length>0?bt=requestAnimationFrame(d):(s.clearRect(0,0,window.innerWidth,window.innerHeight),bt=null)};bt=requestAnimationFrame(d)}}function f(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Me(e,t="#F43F5E"){return/^#[0-9a-fA-F]{6}$/.test(String(e||""))?e:t}const rt=new Map,ii=/^#[0-9a-fA-F]{6}$/,Qs=new Set(["trivia","who","poll","open"]),oi=new Set(["candle","key","rain","silhouettes","flame","mask"]);function T(e,t){return String(e??"").replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,t)}function H(e,t=0,s=0,a=1e6){const n=Number(e);return Number.isFinite(n)?Math.max(s,Math.min(a,Math.round(n))):t}function Le(e,t=[]){return Array.isArray(e)?e.slice(0,12).map((s,a)=>{var n,i,c;return{id:T((s==null?void 0:s.id)||`p-${a}`,48),name:T((s==null?void 0:s.name)||`لاعب ${a+1}`,18)||`لاعب ${a+1}`,color:ii.test(String((s==null?void 0:s.color)||""))?s.color:"#F43F5E",isHost:!!(s!=null&&s.isHost),team:(s==null?void 0:s.team)==="gold"?"gold":"red",hearts:H(s==null?void 0:s.hearts,3,0,5),eliminated:!!(s!=null&&s.eliminated),lifelines:{fifty:((n=s==null?void 0:s.lifelines)==null?void 0:n.fifty)!==!1,time:((i=s==null?void 0:s.lifelines)==null?void 0:i.time)!==!1,double:((c=s==null?void 0:s.lifelines)==null?void 0:c.double)!==!1},vipSlotId:s!=null&&s.vipSlotId?T(s.vipSlotId,24):null,vipLabel:s!=null&&s.vipLabel?T(s.vipLabel,28):null,score:H(s==null?void 0:s.score,0,0,1e6),streak:H(s==null?void 0:s.streak,0,0,200),bestStreak:H(s==null?void 0:s.bestStreak,0,0,200),correctCount:H(s==null?void 0:s.correctCount,0,0,200),clutchCount:H(s==null?void 0:s.clutchCount,0,0,200),totalSpeedMs:H(s==null?void 0:s.totalSpeedMs,0,0,1e7),speedSamples:H(s==null?void 0:s.speedSamples,0,0,200),spotlightCount:H(s==null?void 0:s.spotlightCount,0,0,200)}}):t}function Xs(e,t=0){return{id:T((e==null?void 0:e.id)||`q-${t}`,48),cat:T((e==null?void 0:e.cat)||"general",24),kidsCat:e!=null&&e.kidsCat?T(e.kidsCat,24):void 0,engCat:e!=null&&e.engCat?T(e.engCat,24):void 0,mlCat:e!=null&&e.mlCat?T(e.mlCat,24):void 0,vibe:e!=null&&e.vibe?T(e.vibe,24):void 0,diff:["easy","medium","hard"].includes(e==null?void 0:e.diff)?e.diff:void 0,type:Qs.has(e==null?void 0:e.type)?e.type:"trivia",text:T((e==null?void 0:e.text)||"",260),answer:(e==null?void 0:e.answer)!==void 0?T(e.answer,140):void 0,options:Array.isArray(e==null?void 0:e.options)?e.options.slice(0,8).map(s=>T(s,140)):void 0,placeholder:e!=null&&e.placeholder?T(e.placeholder,80):void 0,author:e!=null&&e.author?T(e.author,24):void 0,art:oi.has(e==null?void 0:e.art)?e.art:void 0,artDesc:e!=null&&e.artDesc?T(e.artDesc,160):void 0,wildcard:(e==null?void 0:e.wildcard)==="double"||(e==null?void 0:e.wildcard)==="lightning"?e.wildcard:null,isTieBreaker:!!(e!=null&&e.isTieBreaker),isCompat:!!(e!=null&&e.isCompat)}}function $s(e){return Array.isArray(e)?e.slice(0,40).map((t,s)=>Xs(t,s)):[]}function ws(e){if(!e||typeof e!="object")return null;const t={};if(e.perPlayer&&typeof e.perPlayer=="object")for(const[a,n]of Object.entries(e.perPlayer).slice(0,16))t[T(a,48)]={value:T((n==null?void 0:n.value)??"",140),label:T((n==null?void 0:n.label)??"لم يجب",140),won:!!(n!=null&&n.won),earned:H(n==null?void 0:n.earned,0,0,1e4),penalty:H(n==null?void 0:n.penalty,0,0,1e4),doubled:!!(n!=null&&n.doubled),lostHeart:!!(n!=null&&n.lostHeart),eliminated:!!(n!=null&&n.eliminated)};const s={};if(e.tally&&typeof e.tally=="object")for(const[a,n]of Object.entries(e.tally).slice(0,16))s[T(a,140)]=H(n,0,0,50);return{question:T(e.question||"",260),type:Qs.has(e.type)?e.type:"trivia",cat:T(e.cat||"",24),wildcard:e.wildcard==="double"||e.wildcard==="lightning"?e.wildcard:null,tally:s,compatMatched:!!e.compatMatched,headline:T(e.headline||"",180),perPlayer:t}}function U(){const e=l.state;C.broadcast("LOBBY_SYNC",{players:e.players,spectators:e.spectators||[],selectedCats:e.selectedCats,gameMode:e.gameMode,difficulty:e.difficulty,customTimerSec:e.customTimerSec,vipVibe:e.vipVibe,vipMode:e.vipMode,isVip:e.isVip,isKids:e.isKids,kidsCat:e.kidsCat,isEnglish:e.isEnglish,engCat:e.engCat,isMostLikely:e.isMostLikely,mostLikelyCat:e.mostLikelyCat,isTaboo:e.isTaboo,tabooCat:e.tabooCat,tabooDurationSec:e.tabooDurationSec,isSpy:e.isSpy,spyCat:e.spyCat,spyDurationSec:e.spyDurationSec,roundCount:e.roundCount,maxPlayers:e.maxPlayers})}function li({startTimer:e,stopTimer:t,triggerHostReveal:s,patchAnswerProgress:a,onHostSpyVote:n,onHostSpyGuess:i,onHostSpyLeave:c,onGuestSpyTimerStart:d,onSpyTimerStop:p,onHostTabooAction:y,onHostTabooSyncGuest:h,onGuestTabooTimerStart:k,onTabooTimerStop:w}){C.setHandlers({onHostGuestJoin(g){m.joined()},onHostGuestLeave(g,r=!0){const S=l.state;if((S.spectators||[]).some(E=>E.id===g)){const E=(S.spectators||[]).filter(v=>v.id!==g);l.setState({spectators:E}),S.screen==="lobby"&&U();return}const A=S.players.find(E=>E.id===g);if(S.screen!=="lobby"&&!r){A&&_(`انقطع اتصال ${A.name} مؤقتاً — بانتظار عودته تلقائياً...`,"gold");return}rt.delete(g);const L=S.players.filter(E=>E.id!==g);if(l.setState({players:L}),S.screen==="lobby"&&U(),A&&_(`خرج ${A.name} من الغرفة`,"error"),S.isSpy&&S.screen==="play"){typeof c=="function"&&c(g);return}!C.serverAuthority&&S.screen==="play"&&S.phase==="question"&&L.length>0&&l.allPlayersAnswered()&&s()},onGuestConnected(g){m.joined();const r=l.state;l.setState({role:"guest",myId:g,connected:!0,connecting:!1,errorMsg:""}),C.sendToHost("JOIN_HELLO",{id:g,name:T(r.myName||"ضيف",18),inviteKey:r.isVip?r.vipInviteKey:""}),r.screen==="home"&&_(r.isVip?"تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!":"تم الاتصال بغرفة شلتنا!","gold")},onGuestDisconnected(g){t(),l.state.playMode==="online"&&l.state.screen!=="home"&&(l.setState({connected:!1}),_(g||"انقطع الاتصال بالغرفة","error"))},onReconnecting(){l.state.playMode==="online"&&l.state.screen!=="home"&&(l.setState({connected:!1}),_("انقطع الإنترنت لحظياً — جاري إعادة الاتصال تلقائياً...","gold"))},onReconnected(){const g=l.state;g.playMode==="online"&&g.screen!=="home"&&(l.setState({connected:!0}),g.role==="host"&&g.screen==="lobby"&&U(),_("تمت إعادة الاتصال بالغرفة بنجاح!","gold"))},onMessage({type:g,data:r},S){var A,L,E;if(!r||typeof r!="object")return;const o=l.state;if(o.role==="host"&&S!=="server"){if(g==="JOIN_HELLO"){const b=o.players.some(B=>B.id===S);if(o.screen!=="lobby"){if(b){if(o.isSpy&&o.spyState){const G=o.spyState,Ce=(G.spyIds||[]).includes(S),Te=G.phase==="discuss"?Math.floor((Date.now()-(G.startedAt||Date.now()))/1e3):0,tt=Math.max(0,(G.durationSec||180)-Te);C.sendToGuest(S,"SPY_ROLE",{isSpy:Ce,word:Ce?"":G.secretWord,categoryLabel:G.categoryLabel,starterQuestion:G.starterQuestion,durationSec:tt,players:o.players}),G.phase!=="discuss"&&C.sendToGuest(S,"SPY_STATE",{phase:G.phase,votes:G.votes||{},spyIds:G.phase==="spy_guess"||G.phase==="result"?G.spyIds:[],guessOptions:G.phase==="spy_guess"?G.guessOptions:[],secretWord:G.phase==="result"?G.secretWord:"",winner:G.winner,resultHeadline:G.resultHeadline});return}if(o.isTaboo&&o.tabooState){typeof h=="function"&&h(S,!1);return}const F=Math.floor((Date.now()-(o.roundStartedAt||Date.now()))/1e3),ce=Math.max(0,(o.roundDurationSec||15)-F);C.sendToGuest(S,"REJOIN_SYNC",{screen:o.screen,phase:o.phase,gameMode:o.gameMode,isVip:o.isVip,vipMode:o.vipMode,isKids:o.isKids,kidsCat:o.kidsCat,isEnglish:o.isEnglish,engCat:o.engCat,isMostLikely:o.isMostLikely,mostLikelyCat:o.mostLikelyCat,isSpy:o.isSpy,spyCat:o.spyCat,difficulty:o.difficulty,customTimerSec:o.customTimerSec,players:o.players,deck:o.deck,currentIndex:o.currentIndex,answers:o.phase==="reveal"?o.answers:Object.fromEntries(Object.keys(o.answers).map(G=>[G,{value:G===S?o.answers[G].value:"__locked__",timeMs:0}])),openVotes:o.openVotes,buzzerHolder:o.buzzerHolder,buzzerLockedOut:o.buzzerLockedOut,buzzerDeadline:o.buzzerDeadline,buzzerPenalties:o.buzzerPenalties,lastRoundResult:o.lastRoundResult,remainingSec:ce,roundDurationSec:o.roundDurationSec});return}if(o.isVip&&!!!(o.vipInviteKey&&r.inviteKey===o.vipInviteKey)){C.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const B=T(r.name||"متفرّج",18)||"متفرّج",z=[...(o.spectators||[]).filter(F=>F.id!==S),{id:S,name:B}];if(l.setState({spectators:z}),o.isTaboo&&o.tabooState){typeof h=="function"&&h(S,!0),_(`انضم ${B} كمتفرّج في الجمهور 👁️`,"gold");return}if(o.isSpy&&o.spyState){const F=o.spyState,ce=F.phase==="discuss"?Math.max(0,F.durationSec-Math.floor((Date.now()-(F.startedAt||Date.now()))/1e3)):F.timeLeft;C.sendToGuest(S,"SPY_ROLE",{isSpectator:!0,isSpy:!1,word:"",category:F.category||"",durationSec:F.durationSec,timeLeft:ce,players:o.players}),F.phase!=="discuss"&&C.sendToGuest(S,"SPY_STATE",{phase:F.phase,votes:F.votes,accusedId:F.accusedId,spyIds:F.phase==="result"?F.spyIds:[],word:F.phase==="result"?F.word:"",result:F.result,players:o.players}),_(`انضم ${B} كمتفرّج في الجمهور 👁️`,"gold");return}const K=Math.floor((Date.now()-(o.roundStartedAt||Date.now()))/1e3),oe=Math.max(0,(o.roundDurationSec||15)-K);C.sendToGuest(S,"REJOIN_SYNC",{isSpectator:!0,spectators:z,screen:o.screen,phase:o.phase,gameMode:o.gameMode,isVip:o.isVip,vipMode:o.vipMode,isKids:o.isKids,kidsCat:o.kidsCat,isEnglish:o.isEnglish,engCat:o.engCat,isMostLikely:o.isMostLikely,mostLikelyCat:o.mostLikelyCat,isSpy:o.isSpy,spyCat:o.spyCat,difficulty:o.difficulty,customTimerSec:o.customTimerSec,players:o.players,deck:o.deck,currentIndex:o.currentIndex,answers:o.phase==="reveal"?o.answers:{},openVotes:o.openVotes,buzzerHolder:o.buzzerHolder,buzzerLockedOut:o.buzzerLockedOut,buzzerDeadline:o.buzzerDeadline,buzzerPenalties:o.buzzerPenalties,lastRoundResult:o.lastRoundResult,remainingSec:oe,roundDurationSec:o.roundDurationSec}),_(`انضم ${B} كمتفرّج في الجمهور 👁️`,"gold");return}if(o.isVip&&!!!(o.vipInviteKey&&r.inviteKey===o.vipInviteKey)){C.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const M=T(r.name||"ضيف",18)||"ضيف";if(!b&&o.players.length>=o.maxPlayers){const B=[...(o.spectators||[]).filter(z=>z.id!==S),{id:S,name:M}];l.setState({spectators:B}),C.sendToGuest(S,"SPECTATOR_MODE",{isSpectator:!0}),U(),_(`الغرفة ممتلئة — انضم ${M} كمتفرّج 👁️`,"gold");return}const I=o.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null,R=b?o.players.map(B=>B.id===S?{...B,name:M}:B):[...o.players,re(S,M,o.players.length,!1,I)];l.setState({players:R,connected:R.length>1}),U(),b||_(`انضم ${M} (${R.length}/${o.maxPlayers})`,"gold");return}const v=(o.spectators||[]).find(b=>b.id===S);if(g==="REACTION"&&v){const b=Date.now();if(b-(rt.get(S)||0)<700)return;rt.set(S,b);const M=String(r.reactionId||"");m.pop(),wt(M,`${v.name} (جمهور)`),C.broadcast("REACTION",{reactionId:M,senderName:`${v.name} (جمهور)`},S);return}const $=o.players.find(b=>b.id===S);if(!$)return;if(g==="TABOO_ACTION"&&o.isTaboo&&o.screen==="play"&&o.tabooState){const b=T(r.kind||"",16),M=o.tabooState,I=S===M.describerId,R=$.team!==M.activeTeam;(b==="fault"&&(I||R)||(b==="correct"||b==="skip")&&I)&&typeof y=="function"&&y(b);return}if(g==="SUBMIT_ANSWER"&&o.screen==="play"&&o.phase==="question"){if(typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex||o.answers[S]!==void 0)return;const b=l.currentQuestion;if(!b)return;let M="";if(b.type==="open")M=T(r.value,90);else{const R=String(r.value??""),B=new Set(l.getOptionsForQuestion(b).map(z=>z.id));M=R===""?"":B.has(R)?R:""}const I=l.recordAnswer(S,M,{silent:!0});m.tap(),C.broadcast("ANSWER_COUNT",{roundIndex:o.currentIndex,answeredIds:Object.keys(I)}),l.allPlayersAnswered(I)?s():typeof a=="function"&&a();return}if(g==="OPEN_VOTE"&&o.screen==="play"&&o.phase==="reveal"){const b=String(r.targetId||"");if(!o.players.some(I=>I.id===b&&I.id!==S))return;l.voteBestOpenAnswer(S,b)&&(m.match(),C.broadcast("OPEN_VOTE_SYNC",{openVotes:l.state.openVotes,players:l.state.players}));return}if(g==="CUSTOM_Q"&&o.screen==="play"){const b=o.customCountByPlayer[S]||0;if(b>=3)return;const M=T(r.text,140);if(!M)return;l.setState({customCountByPlayer:{...o.customCountByPlayer,[S]:b+1}}),l.injectCustomQuestion(M,$.name),C.broadcast("CUSTOM_Q",{text:M,author:$.name},S),m.pop(),_(`${$.name} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}if(g==="USE_LIFELINE"&&o.screen==="play"&&o.phase==="question"){if(typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex)return;const b=r.kind;if(!["fifty","time","double"].includes(b)||$.eliminated||!((A=$.lifelines)!=null&&A[b]))return;const M=o.players.map(I=>I.id===S?{...I,lifelines:{...I.lifelines,[b]:!1}}:I);if(b==="double")l.state={...l.state,players:M,personalDoubles:{...o.personalDoubles,[S]:!0}},_(`${$.name} فعّل بطاقة التدبيل ×2!`,"gold");else if(b==="time"){const R=(o.roundDurationSec||15)+10,B=(o.timeLeft||0)+10;l.state={...l.state,players:M,roundDurationSec:R,timeLeft:B};const z=document.getElementById("hud-timer-value");z&&(z.textContent=`${B}ث`),C.broadcast("EXTEND_TIME",{roundIndex:o.currentIndex,addedSec:10,byName:$.name},S),_(`${$.name} مدّد وقت الجولة +10ث!`,"gold")}else l.state={...l.state,players:M};return}if(g==="SPY_VOTE"&&o.isSpy&&o.screen==="play"){typeof n=="function"&&n(S,T(r.targetId||"",48));return}if(g==="SPY_GUESS"&&o.isSpy&&o.screen==="play"){typeof i=="function"&&i(S,T(r.word||"",80));return}if(g==="REACTION"){const b=Date.now();if(b-(rt.get(S)||0)<700)return;rt.set(S,b);const M=String(r.reactionId||"");m.pop(),wt(M,$.name),C.broadcast("REACTION",{reactionId:M,senderName:$.name},S);return}return}if(g==="KICKED"){C.destroy(),l.setState({screen:"home",isVip:!1,vipInviteKey:"",connected:!1,connecting:!1,errorMsg:T(r.reason,120)||"تعذر الدخول للغرفة"});return}if(g==="SPECTATOR_MODE"){l.setState({isSpectator:!!r.isSpectator}),r.isSpectator&&_("انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)","gold");return}if(g==="HOST_MIGRATED"){const v=T(r.newHostId||"",48),$=T(r.removedPlayerId||"",48);if(!v)return;const b=v===o.myId||v===C.myPeerId;b?C.role="host":o.role==="host"&&(C.role="guest");const M=o.players.filter(R=>!$||R.id!==$).map(R=>({...R,isHost:R.id===v})),I=((L=M.find(R=>R.id===v))==null?void 0:L.name)||"قائد جديد";l.setState({role:b?"host":"guest",players:M}),m.joined(),_(b?"أصبحت أنت قائد الغرفة الآن! 👑":`انتقلت قيادة الغرفة إلى ${I} 👑`,"gold");return}if(g==="BUZZ_LOCKED"){if(o.screen!=="play"||o.phase!=="question"||typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex)return;const v=T(r.holderId||"",48),$=T(r.holderName||"",18),b=Array.isArray(r.lockedOut)?r.lockedOut.map(I=>T(I,48)):o.buzzerLockedOut,M=typeof r.remainingMs=="number"?Math.max(1e3,Math.min(15e3,r.remainingMs)):Math.max(1e3,Math.min(15e3,(Number(r.deadline)||Date.now()+7e3)-Date.now()));m.buzzer(),l.setState({buzzerHolder:v,buzzerLockedOut:b,buzzerPausedAt:Date.now(),buzzerDeadline:Date.now()+M}),_(v===o.myId?"🔔 الجرس لك! أجب خلال 7 ثوانٍ!":`🔔 ${$} ضغط الجرس أولاً!`,"gold");return}if(g==="BUZZ_REOPEN"){if(o.screen!=="play"||o.phase!=="question"||typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex)return;const v=Array.isArray(r.lockedOut)?r.lockedOut.map(b=>T(b,48)):[],$=o.buzzerPausedAt?Math.max(0,Date.now()-o.buzzerPausedAt):0;m.mismatch(),l.setState({buzzerHolder:null,buzzerDeadline:0,buzzerPausedAt:0,roundStartedAt:(o.roundStartedAt||Date.now())+$,buzzerLockedOut:v,buzzerPenalties:r.penalties&&typeof r.penalties=="object"?r.penalties:o.buzzerPenalties}),_("إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔","error");return}if(g==="TABOO_SYNC"){const v=H(r.turnDurationSec,60,20,180),$=H(r.timeLeft,v,0,v),b=["ready","turn","turn_end","done"].includes(r.phase)?r.phase:"ready";b!=="turn"&&typeof w=="function"&&w();const M=r.card&&typeof r.card=="object"?{word:T(r.card.word||"",60),forbidden:Array.isArray(r.card.forbidden)?r.card.forbidden.slice(0,8).map(I=>T(I,40)):[]}:null;l.setState({screen:"play",isTaboo:!0,isSpectator:typeof r.isSpectator=="boolean"?r.isSpectator:o.isSpectator,players:Le(r.players,o.players),tabooState:{phase:b,roundNum:H(r.roundNum,1,1,20),totalRounds:H(r.totalRounds,4,1,20),activeTeam:r.activeTeam==="gold"?"gold":"red",describerId:T(r.describerId||"",48),describerName:T(r.describerName||"",18),redScore:H(r.redScore,0,0,500),goldScore:H(r.goldScore,0,0,500),turnHits:H(r.turnHits,0,0,100),turnFaults:H(r.turnFaults,0,0,100),turnSkips:H(r.turnSkips,0,0,100),turnDurationSec:v,turnStartedAt:Date.now()-(v-$)*1e3,timeLeft:$,cards:M?[M]:[],cardIndex:0,canSeeCard:!!r.canSeeCard,isDescriber:!!r.isDescriber}}),b==="turn"&&typeof k=="function"&&k(),b==="done"&&(m.fanfare(),ie(55));return}if(g==="VIP_WHEEL_SPIN"){m.wheelTick(),l.setState({showVipWheel:!0,vipWheelState:{...o.vipWheelState,spinning:!!r.spinning,angle:Number(r.angle)||0,targetPlayer:r.targetPlayer?T(r.targetPlayer,18):null,segment:r.segment||null,prompt:T(r.prompt||"",240)}});return}if(g==="LOBBY_SYNC"){typeof p=="function"&&p(),typeof w=="function"&&w(),t();const v=Le(r.players,o.players),$=v.some(b=>b.id===o.myId);l.setState({screen:o.screen==="summary"||o.screen==="play"?"lobby":o.screen,players:v,spectators:Array.isArray(r.spectators)?r.spectators.slice(0,15).map(b=>({id:T((b==null?void 0:b.id)||"",48),name:T((b==null?void 0:b.name)||"متفرّج",18)})):o.spectators,isSpectator:$?!1:o.isSpectator,selectedCats:Array.isArray(r.selectedCats)?r.selectedCats.slice(0,15).map(b=>T(b,24)):o.selectedCats,gameMode:["classic","teams","survival","buzzer"].includes(r.gameMode)?r.gameMode:o.gameMode,difficulty:["all","easy","medium","hard"].includes(r.difficulty)?r.difficulty:o.difficulty,customTimerSec:H(r.customTimerSec,o.customTimerSec,0,60),vipVibe:T(r.vipVibe||o.vipVibe,24),vipMode:r.vipMode==="compat"?"compat":"classic",isVip:typeof r.isVip=="boolean"?r.isVip:o.isVip,isKids:typeof r.isKids=="boolean"?r.isKids:o.isKids,kidsCat:T(r.kidsCat||o.kidsCat,24),isEnglish:typeof r.isEnglish=="boolean"?r.isEnglish:o.isEnglish,engCat:T(r.engCat||o.engCat,24),isMostLikely:typeof r.isMostLikely=="boolean"?r.isMostLikely:o.isMostLikely,mostLikelyCat:T(r.mostLikelyCat||o.mostLikelyCat,24),isTaboo:typeof r.isTaboo=="boolean"?r.isTaboo:o.isTaboo,tabooCat:T(r.tabooCat||o.tabooCat,24),tabooDurationSec:H(r.tabooDurationSec,o.tabooDurationSec,30,120),isSpy:typeof r.isSpy=="boolean"?r.isSpy:o.isSpy,spyCat:T(r.spyCat||o.spyCat,24),spyDurationSec:H(r.spyDurationSec,o.spyDurationSec,60,600),roundCount:H(r.roundCount,o.roundCount,5,25),maxPlayers:H(r.maxPlayers,o.maxPlayers,1,10),connected:!0});return}if(g==="REJOIN_SYNC"){const v=["lobby","play","summary"].includes(r.screen)?r.screen:"play",$=["question","reveal"].includes(r.phase)?r.phase:"question",b=H(r.roundDurationSec,15,5,60),M=H(r.remainingSec,b,0,b);l.setState({isSpectator:!!r.isSpectator,spectators:Array.isArray(r.spectators)?r.spectators.slice(0,15).map(I=>({id:T((I==null?void 0:I.id)||"",48),name:T((I==null?void 0:I.name)||"متفرّج",18)})):o.spectators,screen:v,phase:$,gameMode:["classic","teams","survival","buzzer"].includes(r.gameMode)?r.gameMode:o.gameMode,isVip:typeof r.isVip=="boolean"?r.isVip:o.isVip,vipMode:r.vipMode==="compat"?"compat":"classic",isKids:typeof r.isKids=="boolean"?r.isKids:o.isKids,kidsCat:T(r.kidsCat||o.kidsCat,24),isEnglish:typeof r.isEnglish=="boolean"?r.isEnglish:o.isEnglish,engCat:T(r.engCat||o.engCat,24),isMostLikely:typeof r.isMostLikely=="boolean"?r.isMostLikely:o.isMostLikely,mostLikelyCat:T(r.mostLikelyCat||o.mostLikelyCat,24),isSpy:typeof r.isSpy=="boolean"?r.isSpy:o.isSpy,spyCat:T(r.spyCat||o.spyCat,24),difficulty:["all","easy","medium","hard"].includes(r.difficulty)?r.difficulty:o.difficulty,customTimerSec:H(r.customTimerSec,o.customTimerSec,0,60),players:Le(r.players,o.players),deck:Array.isArray(r.deck)?$s(r.deck):o.deck,currentIndex:H(r.currentIndex,o.currentIndex,0,40),answers:r.answers&&typeof r.answers=="object"?r.answers:{},openVotes:r.openVotes&&typeof r.openVotes=="object"?r.openVotes:{},buzzerHolder:r.buzzerHolder?T(r.buzzerHolder,48):null,buzzerLockedOut:Array.isArray(r.buzzerLockedOut)?r.buzzerLockedOut.map(I=>T(I,48)):[],buzzerPausedAt:r.buzzerHolder?Date.now():0,buzzerDeadline:typeof r.buzzerRemainingMs=="number"&&r.buzzerHolder?Date.now()+Math.max(1e3,Math.min(15e3,r.buzzerRemainingMs)):Number(r.buzzerDeadline)||0,buzzerPenalties:r.buzzerPenalties&&typeof r.buzzerPenalties=="object"?r.buzzerPenalties:{},lastRoundResult:ws(r.lastRoundResult),roundStartedAt:Date.now()-(b-M)*1e3,roundDurationSec:b,timeLeft:M,connected:!0}),r.isSpectator&&_("انضممت في وضع الجمهور — مشاهدة وتفاعل حي 👁️","gold"),v==="play"&&$==="question"?e():t();return}if(g==="SPY_ROLE"){m.joined();const v=H(r.durationSec,180,5,600);l.setState({screen:"play",isSpy:!0,isSpectator:typeof r.isSpectator=="boolean"?r.isSpectator:o.isSpectator,players:Le(r.players,o.players),spyState:{phase:"discuss",categoryLabel:T(r.categoryLabel||"",40),starterQuestion:T(r.starterQuestion||"",160),myIsSpy:!!r.isSpy,myWord:r.isSpy?"":T(r.word||"",60),cardVisible:!1,durationSec:v,startedAt:Date.now(),timeLeft:v,votes:{},spyIds:[],guessOptions:[],secretWord:"",winner:null,resultHeadline:""}}),typeof d=="function"&&d();return}if(g==="SPY_STATE"){const v=o.spyState||{},$=["discuss","vote","spy_guess","result"].includes(r.phase)?r.phase:v.phase;$!=="discuss"&&typeof p=="function"&&p();const b={};if(r.votes&&typeof r.votes=="object")for(const[M,I]of Object.entries(r.votes).slice(0,14))b[T(M,48)]=T(I,48);l.setState({spyState:{...v,phase:$,votes:b,spyIds:Array.isArray(r.spyIds)?r.spyIds.slice(0,4).map(M=>T(M,48)):v.spyIds||[],guessOptions:Array.isArray(r.guessOptions)?r.guessOptions.slice(0,8).map(M=>T(M,60)):v.guessOptions||[],secretWord:$==="result"?T(r.secretWord||"",60):"",winner:["crew","spy"].includes(r.winner)?r.winner:null,resultHeadline:T(r.resultHeadline||"",160)}}),$==="result"?(m.match(),ie(50)):($==="vote"||$==="spy_guess")&&m.pop();return}if(g==="START_MATCH"){m.joined();const v=Le(r.players,o.players),$=!v.some(b=>b.id===o.myId);l.setState({players:v,isSpectator:$,gameMode:["classic","teams","survival","buzzer"].includes(r.gameMode)?r.gameMode:o.gameMode,customTimerSec:H(r.customTimerSec,o.customTimerSec,0,60)}),l.startMatch($s(r.deck)),e();return}if(g==="LIFELINE_RESULT"){if(o.screen!=="play"||o.phase!=="question"||typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex)return;const v=String(r.kind||""),$=T(r.playerId||"",48),b=o.players.map(M=>M.id===$?{...M,lifelines:{...M.lifelines,[v]:!1}}:M);if(v==="fifty"&&$===o.myId&&Array.isArray(r.eliminated)){const M=r.eliminated.slice(0,2).map(I=>T(I,140));l.setState({players:b,fiftyEliminated:M}),m.pop(),_("50:50 — تم حذف إجابتين خاطئتين!","gold")}else if(v==="double"){const M={...o.personalDoubles,[$]:!0};if($===o.myId)l.setState({players:b,personalDoubles:M}),m.pop(),_("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold");else{l.state={...l.state,players:b,personalDoubles:M};const I=T(r.byName||"",18);I&&_(`${I} فعّل بطاقة التدبيل ×2!`,"gold")}}return}if(g==="EXTEND_TIME"){if(o.screen!=="play"||o.phase!=="question"||typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex)return;const v=H(r.addedSec,10,1,15),$=T(r.playerId||"",48),b=$?o.players.map(B=>B.id===$?{...B,lifelines:{...B.lifelines,time:!1}}:B):o.players,M=(o.roundDurationSec||15)+v,I=(o.timeLeft||0)+v;if($===o.myId)l.setState({players:b,roundDurationSec:M,timeLeft:I});else{l.state={...l.state,players:b,roundDurationSec:M,timeLeft:I};const B=document.getElementById("hud-timer-value");B&&(B.textContent=`${I}ث`)}m.pop();const R=T(r.byName||"",18);_(R?`${R} مدّد وقت الجولة +${v}ث!`:`تم تمديد وقت الجولة +${v}ث!`,"gold");return}if(g==="ANSWER_COUNT"){if(typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex)return;const v={...o.answers};for(const $ of Array.isArray(r.answeredIds)?r.answeredIds.slice(0,12):[]){const b=T($,48);b&&!v[b]&&(v[b]={value:"__locked__",timeMs:0})}l.state={...l.state,answers:v},typeof a=="function"&&a();return}if(g==="REVEAL_SYNC"){if(o.screen!=="play"||o.phase!=="question"||typeof r.roundIndex=="number"&&r.roundIndex!==o.currentIndex)return;t();const v=ws(r.result);l.setState({phase:"reveal",players:Le(r.players,o.players),answers:r.answers&&typeof r.answers=="object"?r.answers:{},lastRoundResult:v,history:v?[...o.history,v]:o.history});const $=(E=v==null?void 0:v.perPlayer)==null?void 0:E[o.myId];$!=null&&$.won?(m.match(),ie(34)):m.mismatch();return}if(g==="OPEN_VOTE_SYNC"){m.pop(),l.setState({openVotes:r.openVotes&&typeof r.openVotes=="object"?r.openVotes:o.openVotes,players:Le(r.players,o.players)});return}if(g==="NEXT_ROUND"){if(r.finished){t(),r.players&&(l.state={...l.state,players:Le(r.players,o.players)}),l.recordMatchCompletion(),l.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),m.fanfare(),ie(60);return}if(typeof r.currentIndex=="number"&&r.currentIndex<=o.currentIndex)return;const v=r.tieBreakerQuestion?Xs(r.tieBreakerQuestion,o.deck.length):null,{continued:$}=l.nextRound(v);$?(m.tap(),v&&_("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),e()):(t(),m.match(),ie(60));return}if(g==="CUSTOM_Q"){l.injectCustomQuestion(r.text,r.author),m.pop(),_(`${r.author} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}g==="REACTION"&&(m.pop(),wt(r.reactionId,r.senderName))},onError(g){l.setState({connecting:!1,errorMsg:g.message}),_(g.message,"error")}})}async function qt(e,t){const s=new AbortController,a=setTimeout(()=>s.abort(),12e3);try{const n=await fetch(`${Ds}${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),signal:s.signal}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.error||"تعذر التحقق من الخادم");return i}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"):n}finally{clearTimeout(a)}}async function ri(e){return qt("/api/vip/auth",{passcode:e})}async function ci(e){return qt("/api/vip/guest-verify",{inviteKey:e})}async function di(e){return qt("/api/vip/rotate",{token:e})}function Wt(e){if(!e)return;const t=JSON.stringify({hostToken:e});fetch(`${Ds}/api/vip/revoke`,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0,credentials:"omit"}).catch(()=>{})}const Ss=new Map;function qe({modeCode:e="MODE // 00",modeLabel:t="غرفة شلتنا",modeIcon:s="sparkles",pillClass:a="is-live",countText:n="",seenCount:i=0,isHost:c=!1,leaveAction:d="leave-room",leaveLabel:p="خروج"}={}){return`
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
        ${n?`<span class="pill is-live tabular"><span class="live-dot"></span><span dir="ltr">${f(n)}</span></span>`:""}
      </div>
      <div class="bc-lobby-head-actions">
        ${c&&i>0?`
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory" title="تصفير سجل الأسئلة المستخدمة">
            ${u("refresh",13)}
            <span>تصفير السجل</span>
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" style="min-height:32px;padding:4px 10px;font-size:0.76rem" data-action="${f(d)}">
          ${u("arrowLeft",14)}
          <span>${f(p)}</span>
        </button>
      </div>
    </div>
  `}function Ze({code:e="",techLabel:t="LOBBY // ACCESS CODE",caption:s="أرسل الكود أو الرابط للشلة",isVip:a=!1,copyLinkAction:n="copy-link",copyLinkLabel:i="نسخ رابط الدعوة",copyCodeAction:c="copy-code",whatsappAction:d="share-whatsapp",whatsappLabel:p="إرسال واتساب"}={}){const y=String(e||"").slice(0,6).split("");return`
    <div class="bc-boarding-pass">
      <div class="bc-bp-header">
        <span class="bc-tech-label">${f(t)}</span>
        <span class="bc-bp-caption">${f(s)}</span>
      </div>

      ${!a&&y.length?`
        <div class="bc-code-tiles" data-code-tiles="1" aria-label="كود الغرفة ${f(e)}">
          ${y.map((h,k)=>`<span class="bc-code-tile tabular" style="--digit-i:${k}">${f(h)}</span>`).join("")}
        </div>
      `:""}

      <div class="bc-bp-tear" aria-hidden="true"></div>

      <div class="bc-invite-actions ${a?"is-two-col":""}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="${f(n)}">
          ${u("copy",14)}
          <span>${f(i)}</span>
        </button>
        ${a?"":`
          <button type="button" class="btn btn-ghost btn-sm" data-action="${f(c)}">
            ${u("check",14)}
            <span>نسخ الكود</span>
          </button>
        `}
        <button type="button" class="btn bc-btn-whatsapp btn-sm" data-action="${f(d)}">
          ${u("share",14)}
          <span>${f(p)}</span>
        </button>
      </div>
    </div>
  `}function Je({players:e=[],maxPlayers:t=6,myId:s="",isHost:a=!1,showCapacity:n=!0,capacityValues:i=[2,4,6,8,10],gameMode:c="classic",spectators:d=[],title:p="الشلة المتصلة",emptyText:y="بانتظار لاعب...",roleLabelFn:h=null,teamPillFn:k=null,allowTransferHost:w=!0}={}){const g=e.length,r=Math.max(g,Math.min(10,Number(t)||4)),S=Math.max(0,r-g);return`
    <div class="bc-roster-card">
      <div class="bc-roster-head">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="field-label" style="color:var(--text-primary)">${f(p)} (${g}/${t})</span>
          <span class="bc-tech-label" style="font-size:0.6rem">ROSTER</span>
        </div>
        ${a&&n?`
          <div class="bc-capacity-bar">
            <span class="bc-capacity-label">السعة:</span>
            <div class="bc-seg-track is-sand-thumb" data-seg-id="room-capacity" style="min-width:152px">
              <span class="bc-seg-thumb" aria-hidden="true"></span>
              ${i.map(o=>`
                <button
                  type="button"
                  class="bc-seg-opt tabular ${t===o?"is-active":""}"
                  style="min-height:28px;padding:2px 6px;font-size:0.72rem"
                  data-action="select-max-players"
                  data-count="${o}"
                  title="الحد الأقصى للأجهزة"
                >${o}</button>
              `).join("")}
            </div>
          </div>
        `:""}
      </div>

      <div class="roster-grid">
        ${e.map((o,A)=>{const L=typeof h=="function"?h(o):{text:o.isHost?"قائد الغرفة":o.id===s?"أنت — متصل":"متصل",color:o.isHost?"var(--accent-gold-bright)":"var(--status-success)"};return`
            <div class="roster-card ${o.isHost?"is-host":""}">
              <span class="player-dot" style="background:${Me(o.color)}">${A+1}</span>
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${f(o.name)}
                </div>
                <div style="font-size:0.71rem;color:${L.color}">
                  ${f(L.text)}
                </div>
              </div>
              ${typeof k=="function"?k(o):""}
              ${w&&a&&!o.isHost?`
                <button
                  type="button"
                  class="icon-btn"
                  style="width:28px;height:28px;border-radius:8px"
                  data-action="transfer-host"
                  data-player="${f(o.id)}"
                  title="نقل القيادة إلى ${f(o.name)}"
                  aria-label="نقل القيادة"
                >${u("crown",13)}</button>
              `:""}
            </div>
          `}).join("")}

        ${Array.from({length:S},(o,A)=>`
            <div class="roster-slot-empty" aria-hidden="true">
              <span class="roster-slot-idx">${String(g+A+1).padStart(2,"0")}</span>
              <span class="roster-slot-label">${f(y)}</span>
            </div>
          `).join("")}
      </div>

      ${d.length?`
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
          <span class="pill is-violet" style="padding:2px 8px;font-size:0.72rem">${u("eye",12)} <span>الجمهور (${d.length})</span></span>
          <span style="font-size:0.75rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${d.map(o=>f(o.name)).join(" • ")}
          </span>
        </div>
      `:""}
      ${c==="teams"&&a?'<span style="font-size:0.71rem;color:var(--text-muted)">اضغط شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>':""}
    </div>
  `}function te({id:e="seg",label:t="",options:s=[],activeValue:a,action:n="",dataAttr:i="value",editable:c=!0,sandThumb:d=!1}={}){return`
    <div class="bc-seg-block">
      ${t?`<span class="field-label">${f(t)}</span>`:""}
      <div class="bc-seg-track ${d?"is-sand-thumb":""}" data-seg-id="${f(e)}" role="radiogroup" aria-label="${f(t)}">
        <span class="bc-seg-thumb" aria-hidden="true"></span>
        ${s.map(p=>{const y=String(p.value)===String(a);return`
            <button
              type="button"
              role="radio"
              aria-checked="${y}"
              class="bc-seg-opt tabular ${y?"is-active":""}"
              data-action="${f(n)}"
              data-${f(i)}="${f(p.value)}"
              ${c?"":"disabled"}
            >
              ${p.icon?u(p.icon,13):""}
              <span>${f(p.label)}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function J({ctaHtml:e="",helperText:t="",screenLevel:s=!1}={}){return`
    <div class="bc-sticky-footer ${s?"is-screen-level":""}">
      <div class="bc-sticky-cta-row">
        ${e}
      </div>
      ${t?`<p class="bc-sticky-helper">${f(t)}</p>`:""}
    </div>
  `}function qs(e=document){const t=document.documentElement.dataset.reducedMotion==="true";e.querySelectorAll(".bc-seg-track").forEach(a=>{const n=a.querySelector(".bc-seg-thumb"),i=a.querySelector(".bc-seg-opt.is-active");if(!n||!i){n&&(n.style.opacity="0");return}const c=a.dataset.segId||"",d=i.offsetLeft,p=i.offsetWidth;if(!p)return;const y=c?Ss.get(c):null;if(c&&Ss.set(c,{x:d,w:p}),n.style.opacity="1",!y||t||Math.abs(y.x-d)<1&&Math.abs(y.w-p)<1){P.set(n,{x:d,width:p});return}P.killTweensOf(n),P.fromTo(n,{x:y.x,width:y.w},{x:d,width:p,duration:.38,ease:"back.out(1.45)",overwrite:"auto"})})}function xs(){const e=document.querySelector('[data-code-tiles="1"]');e&&(e.classList.remove("is-copied"),e.offsetWidth,e.classList.add("is-copied"))}if(typeof window<"u"){let e=null;window.addEventListener("resize",()=>{clearTimeout(e),e=setTimeout(()=>qs(document),90)},{passive:!0})}function pi(e){const t=e.spyGateMode!=="online",s=Math.min(8,Math.max(3,e.spyPlayerCount||4));return`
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
            ${Ps.map(a=>{const n=e.spyCat===a.id;return`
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
            ${te({id:"spy-duration",label:"مدة النقاش",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
            ${te({id:"spy-player-count",label:"اللاعبون (3–8)",activeValue:s,action:"select-spy-count",dataAttr:"count",sandThumb:!0,options:[3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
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
          ${te({id:"spy-duration",label:"مدة النقاش والأسئلة",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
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
  `}function ui(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-spy" aria-label="غرفة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md">
        ${qe({modeCode:"MODE // 04",modeLabel:"لعبة الجاسوس",modeIcon:"eye",pillClass:"is-crimson",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Ze({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"يلزم 3 لاعبين على الأقل للبدء"})}

        ${Je({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[4,6,8,10],title:"المتواجدون الآن",emptyText:"بانتظار محقق...",allowTransferHost:!1})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">مجال الكلمة السرية ${t?"":"— يتحكم به القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">SPY DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Ps.map(a=>{const n=e.spyCat===a.id;return`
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

        ${J(t?{ctaHtml:`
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
  `}function yi(e){var i;const t=e.spyState;if(!t)return"";const s=e.playMode==="local"||e.role==="host";if(t.phase==="reveal_roles"){const c=e.players[t.revealIdx],d=t.spyIds.includes(c==null?void 0:c.id);return t.cardVisible?`
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md" style="text-align:center;border-color:${d?"var(--accent-crimson-border)":"var(--status-success-border)"}">
          <span class="pill ${d?"is-crimson":"is-live"}" style="margin:0 auto">
            ${u(d?"skull":"check",15)}
            <span>${d?"أنت الجاسوس الدخيل!":"أنت من الشلة"}</span>
          </span>
          <div class="field-label">التصنيف: ${f(t.categoryLabel)}</div>
          ${d?`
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
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${Me(c==null?void 0:c.color)}">
              ${t.revealIdx+1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((c==null?void 0:c.name)||"")}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold" data-action="spy-show-card">
              ${u("eye",19)}
              <span>اكشف بطاقتي سراً</span>
            </button>
          </div>
        </section>
      `}if(t.phase==="discuss"){const c=Math.floor((t.timeLeft||0)/60),d=String((t.timeLeft||0)%60).padStart(2,"0"),p=e.playMode==="online"?t.myIsSpy:!1;return`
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
              <span id="spy-timer-val">${c}:${d}</span>
            </span>
          </div>

          ${e.playMode==="online"?`
            <div class="room-code-box" style="border-color:${p?"var(--accent-crimson-border)":"var(--status-success-border)"}">
              <span class="field-label">بطاقتك السرية (تظهر لك وحدك!)</span>
              ${t.cardVisible?`
                ${p?`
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
    `}if(t.phase==="vote"){const c=(i=t.votes)==null?void 0:i[e.myId],d=Object.keys(t.votes||{}).length,p=e.playMode==="local";return`
      <section class="screen mode-spy" aria-label="التصويت لكشف الجاسوس">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${u("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${u("target",14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${p?"":`<span class="pill tabular">${d}/${e.players.length}</span>`}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${p?"اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:":c?"تم تثبيت صوتك — بانتظار البقية...":"اختر اللاعب اللي تشك إنه الجاسوس:"}
          </p>

          <div class="options-grid">
            ${e.players.map(y=>{const h=!p&&(!!c||y.id===e.myId);return`
                <button
                  type="button"
                  class="option-btn ${c===y.id?"is-picked":""}"
                  data-action="spy-cast-vote"
                  data-target="${f(y.id)}"
                  ${h?"disabled":""}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${Me(y.color)}">?</span>
                  <span>${f(y.name)}</span>
                </button>
              `}).join("")}
          </div>

          ${!p&&e.role==="host"?`
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-finish-vote">
              ${u("eye",15)}
              <span>إعلان نتيجة التصويت الآن</span>
            </button>
          `:""}
        </div>
      </section>
    `}if(t.phase==="spy_guess"){const c=e.players.filter(p=>t.spyIds.includes(p.id)).map(p=>p.name).join(" و "),d=e.playMode==="local"||t.myIsSpy;return`
      <section class="screen mode-spy" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel bc-console-panel stack-md">
          <span class="pill is-gold" style="margin:0 auto">
            ${u("crown",15)}
            <span>تم كشف الجاسوس: ${f(c)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${d?"إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!":`بانتظار ${f(c)} يخمن الكلمة السرية...`}
          </p>
          <div class="options-grid">
            ${(t.guessOptions||[]).map(p=>`
              <button
                type="button"
                class="option-btn"
                data-action="spy-guess-word"
                data-word="${f(p)}"
                ${d?"":"disabled"}
              >
                <span>${f(p)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </section>
    `}const a=e.players.filter(c=>t.spyIds.includes(c.id)).map(c=>c.name).join(" و "),n=t.winner==="crew";return`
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

        ${J({ctaHtml:s?`<button type="button" class="btn btn-primary bc-sticky-cta" data-action="spy-rematch">${u("replay",18)} <span>جولة جديدة ←</span></button>
               <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room"><span>الرئيسية</span></button>`:'<button type="button" class="btn btn-ghost bc-sticky-cta" data-action="leave-room"><span>العودة للرئيسية</span></button>',helperText:s?"":"بانتظار قائد الغرفة يبدأ جولة جديدة..."})}
      </div>
    </section>
  `}function hi(e){const t=e.tabooGateMode!=="online",s=e.tabooPlayerCount||4,a=[2,4,6,8].includes(s)?s:4;return`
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
            ${Ta.map(n=>{const i=e.tabooCat===n.id;return`
                <button type="button" class="cat-chip ${i?"is-selected":""}" data-action="select-taboo-cat" data-cat="${n.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${i?"#fb923c":"var(--text-muted)"}">${u(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <div class="bc-settings-pair">
            ${te({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
            ${te({id:"taboo-count",label:"اللاعبون (فريقين)",activeValue:a,action:"select-taboo-count",dataAttr:"count",sandThumb:!0,options:[2,4,6,8].map(n=>({value:n,label:`${n}`}))})}
          </div>
          <div class="grid-2">
            ${Array.from({length:a},(n,i)=>`
              <div class="field">
                <label class="field-label" for="tb-p-${i}">${i%2===0?"قرمزي":"ذهبي"} — لاعب ${i+1}</label>
                <input id="tb-p-${i}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${f(e.localNames[i]||`لاعب ${i+1}`)}" data-input="localName" data-index="${i}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-local">
            ${u("ban",18)}
            <span>ابدأ التحدي ←</span>
          </button>
        `:`
          ${te({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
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
  `}function mi(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen mode-taboo" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel bc-console-panel stack-md">
        ${qe({modeCode:"MODE // 03",modeLabel:"الكلمة الممنوعة",modeIcon:"ban",pillClass:"is-gold",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Ze({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"فريقين — يلزم لاعبين على الأقل"})}

        ${Je({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[2,4,6,8],gameMode:"teams",title:"اللاعبون والفرق",emptyText:"بانتظار عضو فريق...",allowTransferHost:!1,teamPillFn:a=>t?`<button type="button" class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}" data-action="toggle-player-team" data-player="${f(a.id)}">${a.team==="gold"?"ذهبي":"قرمزي"}</button>`:`<span class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}">${a.team==="gold"?"ذهبي":"قرمزي"}</span>`})}

        ${J(t?{ctaHtml:`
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
  `}function fi(e){var p,y;const t=e.tabooState;if(!t)return"";const s=e.playMode==="local",a=e.role==="host",n=((p=t.cards)==null?void 0:p[t.cardIndex])||null,i=t.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي",c=s||(a?t.describerId===e.myId||((y=e.players.find(h=>h.id===e.myId))==null?void 0:y.team)!==t.activeTeam:t.canSeeCard),d=s||t.isDescriber||a&&c;if(t.phase==="done"){const h=t.redScore>t.goldScore?"فوز الفريق القرمزي! 🏆":t.goldScore>t.redScore?"فوز الفريق الذهبي! 🏆":"تعادل مثير بين الفريقين!";return`
      <section class="screen mode-taboo" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel bc-console-panel stack-md" style="text-align:center">
          <div class="bc-ticket-card stack-xs" style="align-items:center">
            <span class="bc-tech-label">SCOREBOARD // TABOO FINAL</span>
            <span class="pill is-gold" style="margin:0 auto">${u("crown",15)} <span>نهاية الكلمة الممنوعة</span></span>
            <h1 class="hero-title" style="font-size:1.65rem"><span>${h}</span></h1>
          </div>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${t.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">VS</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${t.goldScore}</strong></div>
          </div>
          ${J({ctaHtml:`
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
        <span class="pill ${t.activeTeam==="gold"?"is-gold":"is-crimson"}">${i}</span>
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
          <p class="hero-sub">اشرح الكلمة لفريقك (${i}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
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
          ${c&&n?`
            <div class="taboo-card">
              <span class="field-label" style="color:var(--accent-gold-bright)">الكلمة المطلوب شرحها</span>
              <div class="taboo-target-word">${f(n.word)}</div>
              <div class="taboo-forbidden-box">
                <span class="field-label" style="color:#fda4af;display:flex;align-items:center;justify-content:center;gap:5px">
                  ${u("ban",14)} <span>كلمات ممنوع نطقها!</span>
                </span>
                <div class="taboo-forbidden-list">
                  ${n.forbidden.map(h=>`<span class="taboo-forbidden-chip">${f(h)}</span>`).join("")}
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
            ${d?`
              <button type="button" class="btn btn-kids" data-action="taboo-act" data-kind="correct">
                ${u("check",18)} <span>عرفوها! (+1)</span>
              </button>
              <button type="button" class="btn btn-ghost" data-action="taboo-act" data-kind="skip">
                ${u("skip",18)} <span>تخطي</span>
              </button>
            `:""}
            ${c?`
              <button type="button" class="btn btn-primary" style="grid-column:1 / -1" data-action="taboo-act" data-kind="fault">
                ${u("ban",18)} <span>نطق كلمة ممنوعة! (-1)</span>
              </button>
            `:""}
          </div>
        </div>
      `}
    </section>
  `}function bi(e){const t=Xe(),s=Qt(),a=Lt();return`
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
  `}function gi(e){const t=e.mlGateMode!=="online",s=Math.min(8,Math.max(2,e.localPlayerCount||3));return`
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
            ${Vs.map(a=>{const n=e.mostLikelyCat===a.id;return`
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
            ${te({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
            ${te({id:"ml-local-count",label:"عدد الشلة",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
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
          ${te({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",sandThumb:!0,options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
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
  `}const ks=[{id:"daily",indexLabel:"01",statusBadge:"01 // LIVE",metaStrip:"10 أسئلة يومية • 1+ لاعب",title:"تحدي اليوم العالمي",subtitle:"10 أسئلة يومية موحّدة لكل اللاعبين",cta:"ابدأ تحدي اليوم",action:"open-daily-modal",themeClass:"kc-emerald",tag:"يومي",patternSvg:`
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
    `}];let St=0,Oe=null,Ms=!1;function ut(){const e=document.getElementById("app-splash");e&&(e.classList.add("is-hidden"),P.set(e,{clearProps:"all"}))}function vi(){ut(),Oe&&(Oe(),Oe=null)}function $i(){if(ut(),document.documentElement.dataset.reducedMotion==="true")return;const e=document.querySelector(".bc-topbar"),t=document.querySelector(".screen > .panel"),s=document.querySelector(".screen > .reaction-bar"),a=P.timeline();e&&a.fromTo(e,{opacity:0,y:-16,scale:.96},{opacity:1,y:0,scale:1,duration:.35,ease:"power3.out",clearProps:"transform,opacity"},0),t&&a.fromTo(t,{opacity:0,y:-32},{opacity:1,y:0,duration:.68,ease:"elastic.out(1, 0.65)",clearProps:"transform,opacity"},.14),s&&a.fromTo(s,{opacity:0,y:24,scale:.94},{opacity:1,y:0,scale:1,duration:.52,ease:"elastic.out(1, 0.62)",clearProps:"transform,opacity"},.28)}function wi(){const e=Xe(),t=!!Qt();return`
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
          ${ks.map((s,a)=>{const n=s.id==="daily"&&t?`مكتمل اليوم — سلسلتك ${e.currentStreak} يوم`:s.subtitle,i=s.id==="daily"||s.id==="spy"||s.id==="vip"?"is-icon-spin":"is-icon-slide";return`
              <article
                class="kc-card ${s.themeClass} ${i}"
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
        ${ks.map((s,a)=>`
          <button
            type="button"
            class="kc-dot ${a===St?"is-active":""}"
            data-kc-dot="${a}"
            aria-label="${f(s.title)}"
          ></button>
        `).join("")}
      </div>
    </section>
  `}function Si({onLaunchAction:e}={}){var rs;Oe&&(Oe(),Oe=null);const t=document.getElementById("kc-stage"),s=document.getElementById("kc-track");if(!t||!s){ut();return}const a=Array.from(s.querySelectorAll(".kc-card")),n=Array.from(document.querySelectorAll("#kc-dots .kc-dot")),i=document.querySelector('[data-kc-dir="prev"]'),c=document.querySelector('[data-kc-dir="next"]'),d=document.getElementById("kc-vortex-ring"),p=a.length,y=document.documentElement.dataset.reducedMotion==="true",h={pos:St};let k=null,w=!1,g=St;function r(x){return(Math.round(x)%p+p)%p}function S(x,D){let O=x-D;for(;O>p/2;)O-=p;for(;O<-p/2;)O+=p;return O}function o(x,D){const O=t.clientWidth||360,V=O<520,W=V?Math.min(182,O*.54):Math.min(264,O*.33),de=V?20:36,ae=S(x,D),j=Math.abs(ae),X=j<.002;return{d:ae,absD:j,x:X?0:-ae*W,y:X?0:j*j*de,rotation:X?0:-ae*(V?6.5:9),rotationY:X||V?0:ae*12,scale:X?1:Math.max(.74,1-j*.13),opacity:j>2.25?0:Math.max(.28,1-Math.max(0,j-.9)*.38),hidden:j>2.25,zIndex:30-Math.round(j*6),isCenter:j<.36}}let A=null;function L(){A||(A=requestAnimationFrame(()=>{A=null,E()}))}function E(){if(w)return;const x=r(h.pos);x!==g&&(g=x,m.carouselTick()),St=x,a.forEach((D,O)=>{const V=o(O,h.pos);if(V.hidden){D.style.visibility="hidden",D.style.pointerEvents="none",D.classList.remove("is-centered"),D.classList.add("is-far");return}D.style.visibility="visible",P.set(D,{x:V.x,y:V.y,rotation:V.rotation,rotationY:V.rotationY,scale:V.scale,opacity:V.opacity,zIndex:V.zIndex,force3D:"auto"}),D.classList.toggle("is-centered",V.isCenter),D.classList.toggle("is-far",V.absD>1.35),D.style.pointerEvents=V.absD>2?"none":"auto"}),n.forEach((D,O)=>{D.classList.toggle("is-active",O===x)})}function v(x){k&&k.kill();const D=Math.round(x);if(y){h.pos=D,E();return}k=P.to(h,{pos:D,duration:.62,ease:"back.out(1.25)",onUpdate:E,onComplete:()=>{h.pos=r(h.pos),E()}})}function $(x){v(Math.round(h.pos)+x)}let b=!1,M="pending",I=null,R=0,B=0,z=0,K=0,oe=0,F=0,ce=0;const G=x=>{if(!w&&!x.target.closest("button.kc-card-cta")&&(k&&k.kill(),pa(),b=!0,M=x.pointerType==="mouse"?"x":"pending",I=null,R=0,B=x.clientX,z=x.clientY,oe=x.clientX,F=performance.now(),K=h.pos,ce=0,M==="x")){t.classList.add("is-dragging");try{t.setPointerCapture(x.pointerId),I=x.pointerId}catch{}}},Ce=x=>{if(!b)return;const D=x.clientX-B,O=x.clientY-z;if(M==="pending"){const j=Math.abs(D),X=Math.abs(O);if(j<7&&X<7)return;if(X>j){b=!1,M="y";return}M="x",t.classList.add("is-dragging");try{t.setPointerCapture(x.pointerId),I=x.pointerId}catch{}}R=Math.max(R,Math.abs(D));const V=t.clientWidth||360,W=V<520?Math.min(188,V*.56):Math.min(266,V*.34),de=performance.now(),ae=Math.max(8,de-F);ce=(x.clientX-oe)/ae,oe=x.clientX,F=de,h.pos=K+D/W,L()},Te=x=>{if(!b)return;if(b=!1,t.classList.remove("is-dragging"),I!==null){try{t.releasePointerCapture(I)}catch{}I=null}if(R<8){const O=x.target.closest(".kc-card");if(O){const V=Number(O.dataset.kcIndex),W=S(V,h.pos);Math.abs(W)>.35?v(h.pos+W):typeof e=="function"&&e(O.dataset.kcAction)}return}const D=Math.max(-2,Math.min(2,ce*1.45));v(h.pos+D)};let tt=null;const as=x=>{if(w)return;const D=Math.abs(x.deltaX),O=Math.abs(x.deltaY);if(D<4&&!x.shiftKey)return;x.preventDefault(),k&&k.kill();const V=D>=O?x.deltaX:x.deltaY;h.pos-=V/260,E(),clearTimeout(tt),tt=setTimeout(()=>v(h.pos),120)},ns=x=>{if(x.key==="ArrowLeft")x.preventDefault(),$(1);else if(x.key==="ArrowRight")x.preventDefault(),$(-1);else if(x.key==="Enter"||x.key===" "){const D=a[r(h.pos)];D&&typeof e=="function"&&(x.preventDefault(),e(D.dataset.kcAction))}};let _e=null;const is=()=>{w&&_e?_e():$(-1)},os=()=>{w&&_e?_e():$(1)},da=n.map((x,D)=>{const O=()=>{if(w&&_e){_e();return}const V=S(D,h.pos);v(h.pos+V)};return x.addEventListener("click",O),{dot:x,fn:O}}),ls=()=>E(),Vt=[],pa=()=>{Vt.forEach(({reset:x})=>x())};y||a.forEach(x=>{const D=x.querySelector(".kc-card-inner"),O=x.querySelector(".kc-back-pattern"),V=x.querySelector(".kc-icon-parallax"),W=x.querySelector(".kc-et-back");if(!D)return;const de=P.quickTo(D,"rotationX",{duration:.42,ease:"power3.out"}),ae=P.quickTo(D,"rotationY",{duration:.42,ease:"power3.out"}),j=O?P.quickTo(O,"x",{duration:.46,ease:"power3.out"}):null,X=O?P.quickTo(O,"y",{duration:.46,ease:"power3.out"}):null,$e=V?P.quickTo(V,"x",{duration:.36,ease:"power3.out"}):null,we=V?P.quickTo(V,"y",{duration:.36,ease:"power3.out"}):null,Bt=W?P.quickTo(W,"x",{duration:.42,ease:"power3.out"}):null,Q=W?P.quickTo(W,"y",{duration:.42,ease:"power3.out"}):null;let Pe=!1;const st=(he=!1)=>{if(!(!Pe&&!he)){if(Pe=!1,x.classList.remove("is-tilting"),P.killTweensOf([D,O,V,W].filter(Boolean)),he){P.set(D,{rotationX:0,rotationY:0}),O&&P.set(O,{x:0,y:0}),V&&P.set(V,{x:0,y:0}),W&&P.set(W,{x:0,y:0});return}P.to(D,{rotationX:0,rotationY:0,duration:.72,ease:"elastic.out(1, 0.58)"}),O&&P.to(O,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),V&&P.to(V,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),W&&P.to(W,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"})}},at=he=>{if(he.pointerType==="touch"||b||w)return;const Se=x.getBoundingClientRect();if(!Se.width||!Se.height)return;const me=Math.max(0,Math.min(1,(he.clientX-Se.left)/Se.width)),Nt=Math.max(0,Math.min(1,(he.clientY-Se.top)/Se.height)),Ve=me*2-1,Ie=Nt*2-1;Pe||(Pe=!0,x.classList.add("is-tilting")),de(-Ie*7.5),ae(Ve*7.5),D.style.setProperty("--mx",`${(me*100).toFixed(1)}%`),D.style.setProperty("--my",`${(Nt*100).toFixed(1)}%`),j&&X&&(j(-Ve*13),X(-Ie*11)),$e&&we&&($e(Ve*10),we(Ie*8)),Bt&&Q&&(Bt(-Ve*9),Q(-Ie*7))},le=()=>st(!1);x.addEventListener("pointermove",at),x.addEventListener("pointerleave",le),x.addEventListener("pointercancel",le),Vt.push({reset:st,destroy:()=>{x.removeEventListener("pointermove",at),x.removeEventListener("pointerleave",le),x.removeEventListener("pointercancel",le),P.killTweensOf([D,O,V,W].filter(Boolean))}})}),t.addEventListener("pointerdown",G),t.addEventListener("pointermove",Ce),t.addEventListener("pointerup",Te),t.addEventListener("pointercancel",Te),t.addEventListener("wheel",as,{passive:!1}),t.addEventListener("keydown",ns),i==null||i.addEventListener("click",is),c==null||c.addEventListener("click",os),window.addEventListener("resize",ls);let q=null,Z=null,Ot=null,Ge=!1,De=null,Ee=null;const Rt=[];if(Ms)ut(),E();else{Ms=!0,w=!0,P.ticker.lagSmoothing(500,33);const x=document.getElementById("app-splash"),D=x==null?void 0:x.querySelector(".sh-splash-crest"),O=x==null?void 0:x.querySelector(".sh-splash-word"),V=x==null?void 0:x.querySelector(".sh-splash-sub"),W=x==null?void 0:x.querySelector(".sh-splash-bar span"),de=document.querySelector(".bc-topbar"),ae=document.querySelector(".bc-hero"),j=document.querySelector(".bc-console-wrap"),X=document.querySelector(".kc-header"),$e=document.querySelector(".kc-dots"),we=t.querySelector(".kc-arc-track"),Q=(t.clientWidth||360)<640,Pe=Q?62:114,st=Q?34:64,at=Q?42:62,le={angle:0,alpha:0,scale:.34},he=new Set,Se=a.map((N,Y)=>{const pe=o(Y,h.pos);return{card:N,idx:Y,target:pe}}),me=Se.filter(N=>!N.target.hidden).sort((N,Y)=>Math.abs(N.target.d)-Math.abs(Y.target.d));Se.filter(N=>N.target.hidden).forEach(({card:N})=>{N.style.visibility="hidden",N.style.pointerEvents="none",N.classList.remove("is-centered"),N.classList.add("is-far")}),me.forEach(({card:N,target:Y},pe)=>{N.style.visibility="visible",N.style.zIndex=String(Y.zIndex),N.style.pointerEvents="none",N.classList.remove("is-centered"),N.classList.toggle("is-far",Y.absD>1.35),N._vortexSlot=pe});const Ve=me.length||1,Ie=()=>{const N=le.angle,Y=le.scale,pe=le.alpha;for(let ue=0;ue<me.length;ue++){const{card:xe,idx:nt}=me[ue];if(he.has(nt))continue;const ze=N+ue/Ve*Math.PI*2,ne=Math.cos(ze)*Pe,it=at+Math.sin(ze)*st,fe=ze*180/Math.PI+90;xe.style.transform=`translate3d(${ne.toFixed(1)}px, ${it.toFixed(1)}px, 0) rotate(${fe.toFixed(1)}deg) scale(${Y.toFixed(3)})`,xe.style.opacity=pe.toFixed(3)}};t.classList.add("is-intro-animating"),de&&P.set(de,{opacity:0,y:-14}),ae&&P.set(ae,{opacity:0,y:-14,scale:.94}),j&&(y?P.set(j,{opacity:0,y:-16,scale:.96}):Q?P.set(j,{opacity:0,scale:.24,rotation:-540,y:-28,transformOrigin:"center center"}):P.set(j,{opacity:0,scale:.18,rotation:-720,y:-24,transformOrigin:"center center"})),X&&P.set(X,{opacity:0,y:12}),$e&&P.set($e,{opacity:0,y:8}),we&&P.set(we,{opacity:0}),d&&P.set(d,{opacity:0,scale:.4,rotation:0}),Ie(),x&&(x.classList.remove("is-hidden"),D&&P.set(D,{opacity:0,scale:.42,rotation:y?0:-40}),O&&P.set(O,{opacity:0,scale:.7,y:18}),V&&P.set(V,{opacity:0,y:12}),W&&P.set(W,{scaleX:0}));let Ht=!1;const Gt=()=>{if(Ge||Ht)return;if(Ht=!0,Ee&&(Ee.disconnect(),Ee=null),Z=P.timeline(),X&&Z.to(X,{opacity:1,y:0,duration:.28,ease:"power2.out",clearProps:"transform,opacity"},0),y){we&&Z.to(we,{opacity:1,duration:.35,clearProps:"opacity"},.08),me.forEach(({card:nt,idx:ze,target:ne},it)=>{Z.call(()=>{he.add(ze);const fe=P.fromTo(nt,{x:ne.x,y:ne.y+24,rotation:ne.rotation,rotationY:ne.rotationY,scale:ne.scale*.9,opacity:0},{x:ne.x,y:ne.y,scale:ne.scale,opacity:ne.opacity,duration:.38,ease:"power2.out",force3D:!0});Rt.push(fe)},null,.1+it*.06)}),$e&&Z.to($e,{opacity:1,y:0,duration:.25,clearProps:"transform,opacity"},.55),Z.call(()=>{t.classList.remove("is-intro-animating"),w=!1,E()},null,.9);return}const N=Q?.96:1.32,Y=Q?.44:.58,pe=Q?.068:.085,ue=Q?.52:.62,xe=Y+(me.length-1)*pe+ue+.06;d&&(Z.to(d,{opacity:.85,scale:1,duration:.24,ease:"power2.out"},.02),Z.to(d,{rotation:Q?320:480,duration:N,ease:"power1.inOut"},.02)),Z.to(le,{alpha:1,scale:Q?.48:.5,duration:.24,ease:"power2.out",onUpdate:Ie},.02),Z.to(le,{angle:Q?Math.PI*3:Math.PI*4.8,duration:N,ease:"power2.inOut",onUpdate:Ie},.03),we&&Z.to(we,{opacity:1,duration:.36,ease:"power2.out",clearProps:"opacity"},Y-.04),me.forEach(({card:nt,idx:ze},ne)=>{const it=Y+ne*pe;Z.call(()=>{he.add(ze);const fe=o(ze,h.pos),Ft=le.angle+ne/Ve*Math.PI*2,ya=Math.cos(Ft)*Pe,ha=at+Math.sin(Ft)*st;let ot=(Ft*180/Math.PI+90)%360;ot>180&&(ot-=360),ot<-180&&(ot+=360);const ma=P.fromTo(nt,{x:ya,y:ha,rotation:ot,rotationY:0,scale:le.scale,opacity:le.alpha,force3D:!0},{x:fe.x,y:fe.y,rotation:fe.rotation,rotationY:fe.rotationY,scale:fe.scale,opacity:fe.opacity,duration:ue,ease:"power3.out",force3D:!0});Rt.push(ma)},null,it)}),d&&Z.to(d,{opacity:0,scale:1.28,duration:.28,ease:"power2.in"},Math.max(.6,xe-.44)),$e&&Z.to($e,{opacity:1,y:0,duration:.26,ease:"power2.out",clearProps:"transform,opacity"},Math.max(.65,xe-.32)),Z.call(()=>{t.classList.remove("is-intro-animating"),w=!1,E()},null,xe)},ua=()=>{if(Ge||Ht)return;const N=t.getBoundingClientRect(),Y=Math.min(N.bottom,window.innerHeight)-Math.max(N.top,0);if((N.height>0?Y/N.height:1)>=.45||!("IntersectionObserver"in window)){Gt();return}X&&P.to(X,{opacity:1,y:0,duration:.3,clearProps:"transform,opacity"}),Ee=new IntersectionObserver(ue=>{ue.some(xe=>xe.isIntersecting&&xe.intersectionRatio>=.42)&&Gt()},{threshold:[.42,.55]}),Ee.observe(t),_e=Gt},cs=()=>{Ge||q||(Ot=requestAnimationFrame(()=>{if(Ge||q)return;q=P.timeline();const N=y?.72:1.05,Y=y?.92:Q?1.28:1.32,pe=y?.42:Q?.86:.94,ue=y?1.25:Q?1.98:2.06;x&&(D&&q.to(D,{opacity:1,scale:1,rotation:0,duration:.42,ease:"back.out(1.75)"},.04),O&&q.to(O,{opacity:1,scale:1,y:0,duration:.48,ease:"back.out(1.45)"},.1),V&&q.to(V,{opacity:1,y:0,duration:.34,ease:"power2.out"},.26),W&&q.to(W,{scaleX:1,duration:.76,ease:"power2.inOut"},.16),q.to(x,{opacity:0,scale:y?1:1.12,duration:.32,ease:"power3.in",onComplete:()=>ut()},N)),de&&q.to(de,{opacity:1,y:0,duration:.32,ease:"power3.out",clearProps:"transform,opacity"},N+.12),ae&&q.to(ae,{opacity:1,y:0,scale:1,duration:.38,ease:"power3.out",clearProps:"transform,opacity"},N+.16),j&&(Q&&!y?(q.to(j,{opacity:1,duration:.22,ease:"power1.out"},Y),q.to(j,{rotation:0,duration:.62,ease:"power3.out"},Y),q.to(j,{scale:1,y:0,duration:.82,ease:"back.out(1.22)",clearProps:"transform,opacity"},Y+.08)):q.to(j,{opacity:1,scale:1,rotation:0,y:0,duration:pe,ease:"power3.out",clearProps:"transform,opacity"},Y)),q.call(ua,null,ue)}))};((rs=document.fonts)!=null&&rs.ready?Promise.race([document.fonts.ready,new Promise(N=>setTimeout(N,260))]):Promise.resolve()).then(()=>{Ge||(document.visibilityState==="hidden"?(De=()=>{document.visibilityState==="visible"&&(document.removeEventListener("visibilitychange",De),De=null,cs())},document.addEventListener("visibilitychange",De)):cs())})}Oe=()=>{t.classList.remove("is-intro-animating"),Ge=!0,w=!1,De&&(document.removeEventListener("visibilitychange",De),De=null),Ee&&(Ee.disconnect(),Ee=null),Ot&&cancelAnimationFrame(Ot),A&&cancelAnimationFrame(A),q&&q.kill(),Z&&Z.kill(),Rt.forEach(x=>x.kill()),k&&k.kill(),clearTimeout(tt),t.removeEventListener("pointerdown",G),t.removeEventListener("pointermove",Ce),t.removeEventListener("pointerup",Te),t.removeEventListener("pointercancel",Te),t.removeEventListener("wheel",as),t.removeEventListener("keydown",ns),i==null||i.removeEventListener("click",is),c==null||c.removeEventListener("click",os),window.removeEventListener("resize",ls),da.forEach(({dot:x,fn:D})=>x.removeEventListener("click",D)),Vt.forEach(({destroy:x})=>x())}}function At(e="classic",t=!0){return te({id:"game-mode",label:"نظام اللعب",activeValue:e,action:"select-game-mode",dataAttr:"mode",editable:t,options:[{value:"classic",label:"فردي",icon:"trophy"},{value:"teams",label:"فرق",icon:"shield"},{value:"survival",label:"البقاء",icon:"heart"},{value:"buzzer",label:"الجرس",icon:"bell"}]})}function et(e="all",t=!0,s=""){return te({id:`${s}difficulty`,label:"مستوى الأسئلة",activeValue:e,action:"select-difficulty",dataAttr:"difficulty",editable:t,options:Ia.map(a=>({value:a.id,label:a.title}))})}function Ne(e=0,t=!0,s=""){return te({id:`${s}timer`,label:"وقت السؤال",activeValue:e,action:"select-timer",dataAttr:"seconds",editable:t,options:[{value:0,label:"تلقائي"},...za.map(a=>({value:a,label:`${a}ث`}))]})}function He(e=10,t=!0,s=[8,10,15,20],a=""){return te({id:`${a}rounds`,label:"عدد الأسئلة",activeValue:e,action:"select-rounds",dataAttr:"rounds",editable:t,sandThumb:!0,options:s.map(n=>({value:n,label:`${n}`}))})}function xi(e,t=""){const s=e.playMode==="online",a=Be.getSeenCount();return`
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

          ${s?Ei(e,t):`<div style="padding:18px 20px">${Ii(e,a)}</div>`}
        </div>
      </div>

      <div class="bc-stagger">
        ${wi()}
      </div>

      ${e.showDailyModal?bi():""}
      ${e.showMostLikelyGate?gi(e):""}
      ${e.showTabooGate?hi(e):""}
      ${e.showSpyGate?pi(e):""}
      ${e.showKidsGate?Mi(e):""}
      ${e.showEnglishGate?ki(e):""}
      ${e.pendingVipInvite?Ci(e):""}
      ${e.showVipGate?Ti(e):""}
    </section>
  `}function ki(e){const t=e.engGateMode!=="online",s=Math.min(4,Math.max(1,e.localPlayerCount||1));return`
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
            ${Rs.map(a=>{const n=e.engCat===a.id;return`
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

        ${et(e.difficulty,!0,"eng-")}

        <div class="bc-settings-pair">
          ${Ne(e.customTimerSec,!0,"eng-")}
          ${He(e.roundCount,!0,[8,10,15,20],"eng-")}
        </div>

        ${t?`
          ${te({id:"eng-local-count",label:"عدد اللاعبين",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"Solo":`${a}`}))})}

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
  `}function Mi(e){const t=e.kidsGateMode!=="online",s=Math.min(4,Math.max(1,e.kidsPlayerCount||1));return`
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
            ${Os.map(a=>{const n=e.kidsCat===a.id;return`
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

        ${et(e.difficulty,!0,"kids-")}

        <div class="bc-settings-pair">
          ${Ne(e.customTimerSec,!0,"kids-")}
          ${He(e.roundCount,!0,[8,10,15],"kids-")}
        </div>

        ${t?`
          ${te({id:"kids-local-count",label:"عدد الأطفال اللاعبين",activeValue:s,action:"select-kids-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"لاعب 1":`${a}`}))})}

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
  `}function Ci(e){return`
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
  `}function Ti(e){const t=e.vipGateMode==="online";return`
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
  `}function Ei(e,t){const s=String(e.roomCode||t||"").replace(/\D/g,"").slice(0,4),a=[0,1,2,3].map(c=>s[c]||""),n=[{val:1,label:"1"},{val:2,label:"2"},{val:3,label:"3"},{val:4,label:"4"},{val:8,label:"5+"}],i=e.maxPlayers>=5?8:e.maxPlayers||4;return`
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
            ${n.map(c=>`
              <button
                type="button"
                class="bc-count-pill tabular ${i===c.val?"is-active":""}"
                data-action="select-max-players"
                data-count="${c.val}"
              >${c.label}</button>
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
            ${a.map((c,d)=>`
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${c?"is-filled":""}"
                placeholder="0"
                value="${f(c)}"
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
  `}function Ii(e,t){const s=Math.max(2,e.localPlayerCount||2);return`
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
      ${te({id:"local-player-count",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}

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

      ${Zs(e.selectedCats,!0)}
      ${At(e.gameMode,!0)}
      ${et(e.difficulty,!0)}

      <div class="bc-settings-pair">
        ${Ne(e.customTimerSec,!0)}
        ${He(e.roundCount,!0,[8,10,15,20])}
      </div>

      ${J({screenLevel:!0,ctaHtml:`
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-local">
            ${u("zap",18)}
            <span>ابدأ التحدي (${s} لاعبين) ←</span>
          </button>
        `})}
    </div>
  `}function Zs(e,t=!0){const s=e.includes("all");return`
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
        ${Ea.map(a=>{const n=e.includes(a.id);return`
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
  `}function zi(e=0){const t=$t,s=360/t.length,a=120,n=120,i=112,c=t.map((d,p)=>{const y=p*s-90,h=y+s,k=y+s/2,w=v=>v*Math.PI/180,g=a+i*Math.cos(w(y)),r=n+i*Math.sin(w(y)),S=a+i*Math.cos(w(h)),o=n+i*Math.sin(w(h)),A=a+i*.61*Math.cos(w(k)),L=n+i*.61*Math.sin(w(k)),E=k>0&&k<180?k-90:k+90;return`
      <path d="M ${a} ${n} L ${g.toFixed(1)} ${r.toFixed(1)} A ${i} ${i} 0 0 1 ${S.toFixed(1)} ${o.toFixed(1)} Z"
        fill="${d.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${A.toFixed(1)}" y="${L.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${E.toFixed(1)} ${A.toFixed(1)} ${L.toFixed(1)})">
        ${f(d.short)}
      </text>
    `}).join("");return`
    <div class="wheel-stage">
      <div class="wheel-pointer" aria-hidden="true">▼</div>
      <div class="wheel-spinner" style="transform:rotate(${e}deg)">
        <svg viewBox="0 0 240 240" width="240" height="240" aria-label="عجلة الأحكام السوداوية">
          ${c}
          <circle cx="${a}" cy="${n}" r="22" fill="#0d0e13" stroke="#fbbf24" stroke-width="3" />
          <text x="${a}" y="${n+1}" fill="#fbbf24" font-size="11" font-weight="900" text-anchor="middle" dominant-baseline="middle">VIP</text>
        </svg>
      </div>
    </div>
  `}function Zt(e){const t=e.vipWheelState||{},s=e.playMode==="local"||e.role==="host";return`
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

        ${zi(t.angle||0)}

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
  `}function Li(e){const t=e.vipCustomQuestions||[];return`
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
  `}function Jt(e,t){const s=e.team==="gold",a=s?"ذهبي":"قرمزي";return t?`
      <button
        type="button"
        class="team-badge ${s?"is-gold-team":"is-red-team"}"
        data-action="toggle-player-team"
        data-player="${f(e.id)}"
        title="اضغط لتبديل الفريق"
      >${a}</button>
    `:`<span class="team-badge ${s?"is-gold-team":"is-red-team"}">${a}</span>`}function Js(e,t="إرسال تفاعل للشلة"){return e<2?"":`
    <div class="reaction-bar" aria-label="${f(t)}">
      ${yt.map(s=>`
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
  `}function Ai(e){if(e.isSpy)return ui(e);if(e.isTaboo)return mi(e);if(e.isVip)return Pi(e);if(e.isKids)return Di(e);if(e.isEnglish)return _i(e);const t=e.role==="host",s=e.players.length,a=Be.getSeenCount(),n=!!e.isMostLikely;return`
    <section class="screen ${n?"mode-ml":"mode-main"}" aria-label="غرفة شلتنا">
      <div class="panel bc-console-panel stack-md">
        ${qe({modeCode:n?"MODE // 02":"STATUS // LIVE",modeLabel:n?"مين فينا؟":"غرفة شلتنا",modeIcon:n?"users":"flame",pillClass:n?"is-violet":"is-crimson",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Ze({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود أو رابط الدعوة مع الشلة"})}

        ${Je({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,teamPillFn:e.gameMode==="teams"?c=>Jt(c,t):null})}

        ${n?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">تصنيف «مين فينا؟»</span>
              <span class="bc-tech-label" style="font-size:0.6rem">VOTE DECK</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${Vs.map(c=>{const d=e.mostLikelyCat===c.id;return`
                  <button type="button" class="cat-chip ${d?"is-selected":""}" data-action="select-ml-cat" data-cat="${c.id}" ${t?"":"disabled"}>
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${d?"#d8b4fe":"var(--text-muted)"}">${u(c.icon,15)}</span>
                    <span class="cat-title">${c.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `:`
          ${Zs(e.selectedCats,t)}
          ${At(e.gameMode,t)}
          ${et(e.difficulty,t)}
        `}

        <div class="bc-settings-pair">
          ${Ne(e.customTimerSec,t)}
          ${He(e.roundCount,t,[8,10,15,20])}
        </div>

        ${J(t?{ctaHtml:`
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

      ${Js(s,"إرسال تفاعل للشلة")}
      ${e.showVipWheel?Zt(e):""}
    </section>
  `}function _i(e){const t=e.role==="host",s=e.players.length,a=Be.getSeenCount();return`
    <section class="screen mode-eng" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel bc-console-panel is-eng stack-md">
        ${qe({modeCode:"MODE // 06",modeLabel:"English Trivia",modeIcon:"globe",pillClass:"is-eng",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Ze({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"Share code or invite link"})}

        ${Je({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"اللاعبون المتصلون",emptyText:"Waiting for player...",roleLabelFn:n=>({text:n.isHost?"Host":n.id===e.myId?"You — Ready":"Ready",color:n.isHost?"#93c5fd":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Jt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">Categories — التصنيفات ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">GLOBAL BANK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Rs.map(n=>{const i=e.engCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${i?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${i?"#93c5fd":"var(--text-muted)"}">${u(n.icon,14)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${At(e.gameMode,t)}
        ${et(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Ne(e.customTimerSec,t)}
          ${He(e.roundCount,t,[8,10,15,20])}
        </div>

        ${J(t?{ctaHtml:`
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
  `}function Di(e){const t=e.role==="host",s=e.players.length,a=Be.getSeenCount();return`
    <section class="screen mode-kids" aria-label="غرفة الأطفال التعليمية">
      <div class="panel bc-console-panel is-kids stack-md">
        ${qe({modeCode:"MODE // 05",modeLabel:"قسم الأطفال",modeIcon:"smile",pillClass:"is-kids",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Ze({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود مع الإخوة والأصدقاء"})}

        ${Je({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"الأبطال المتصلون",emptyText:"بانتظار بطل...",roleLabelFn:n=>({text:n.isHost?"قائد المغامرة":n.id===e.myId?"أنت — جاهز":"جاهز",color:n.isHost?"#fde047":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Jt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">أقسام الأطفال التعليمية ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">KIDS DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Os.map(n=>{const i=e.kidsCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${i?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${i?"#facc15":"var(--text-muted)"}">${u(n.icon,15)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${At(e.gameMode,t)}
        ${et(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Ne(e.customTimerSec,t)}
          ${He(e.roundCount,t,[8,10,15])}
        </div>

        ${J(t?{ctaHtml:`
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
  `}function Pi(e){const t=e.role==="host",s=e.players.length,a=Be.getSeenCount();return`
    <section class="screen mode-vip" aria-label="غرفة VIP الخاصة">
      <div class="panel bc-console-panel is-vip stack-md">
        ${qe({modeCode:"ACCESS // VIP",modeLabel:"غرفة كبار الشخصيات",modeIcon:"crown",pillClass:"is-gold",countText:`${s} / 8`,seenCount:a,isHost:t,leaveLabel:"مغادرة"})}

        ${t?Ze({isVip:!0,techLabel:"VIP // PRIVATE INVITE",caption:"يدخل ضيفك مباشرة بدون كلمة مرور VIP",copyLinkAction:"copy-vip-link",copyLinkLabel:"نسخ رابط دعوة الضيف",whatsappAction:"share-vip-whatsapp",whatsappLabel:"إرسال الدعوة واتساب"}):""}

        ${Je({players:e.players,maxPlayers:8,myId:e.myId,isHost:t,showCapacity:!1,spectators:e.spectators,title:"أعضاء VIP المتواجدون",emptyText:"بانتظار ضيف VIP...",allowTransferHost:!1,roleLabelFn:n=>({text:n.vipLabel||"عضو VIP",color:"var(--accent-gold-bright)"})})}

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
              ${La.map(n=>{const i=e.vipVibe===n.id;return`
                  <button
                    type="button"
                    class="cat-chip ${i?"is-selected":""}"
                    data-action="select-vip-vibe"
                    data-vibe="${n.id}"
                    ${t?"":"disabled"}
                  >
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${i?"var(--accent-gold-bright)":"var(--text-muted)"}">${u(n.icon,16)}</span>
                    <span class="cat-title">${n.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
          ${t?Li(e):""}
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
          ${Ne(e.customTimerSec,t)}
          ${He(e.roundCount,t,[8,10,15,20])}
        </div>

        ${J(t?{ctaHtml:`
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

      ${Js(s,"تفاعلات غرفة VIP")}
      ${e.showVipWheel?Zt(e):""}
    </section>
  `}function ct(){return`
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${yt.map(e=>`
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
  `}function Vi(e=3){const t=Math.max(0,Math.min(3,e));return`<span class="hearts-strip" aria-label="${t} قلوب">${Array.from({length:3},(s,a)=>`<span class="heart-pip ${a<t?"is-full":"is-empty"}">${u("heart",12,2.4)}</span>`).join("")}</span>`}function Oi(e,t){if(e.isSpy)return yi(e);if(e.isTaboo)return fi(e);const s=t.currentQuestion;if(!s)return"";const a=e.deck.length,n=e.currentIndex+1,i=Math.round(n/Math.max(1,a)*100),c=e.players.filter(S=>!S.eliminated),d=Object.keys(e.answers).length,p=c.length||e.players.length,y=e.playMode==="local"&&e.phase==="reveal"?t.getRankedPlayers()[0]:e.players.find(S=>S.id===t.activePlayerId),h=s.wildcard?pt[s.wildcard]:null,k=e.gameMode==="teams"&&!e.isVip,w=e.gameMode==="survival"&&!e.isVip,g=k?t.getTeamScores():null;return`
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
            <span id="hud-answered-count">${d}/${p}</span>
          </span>
        </div>

        <div style="display:flex;align-items:center;gap:6px">
          ${w&&y?Vi(y.hearts):""}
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
        <div class="progress-fill" style="width:${i}%"></div>
      </div>

      ${k&&g?`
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
      `:h?`
        <div class="wildcard-strip">
          ${u(h.id==="double"?"crown":"zap",17)}
          <span>${h.label}</span>
        </div>
      `:""}

      ${e.phase==="pass"?Ri(e):Bi(e,t,s)}

      ${e.showCustomModal?Fi():""}
    </section>
  `}function Ri(e){const t=e.players[e.localTurnIndex];return`
    <div class="privacy-shield">
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${Me(t==null?void 0:t.color)}">
        ${e.localTurnIndex+1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((t==null?void 0:t.name)||"")}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${e.localTurnIndex+1} من ${e.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${u("eye",19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `}function Bi(e,t,s){const a=e.phase==="reveal",n=s.cat==="english"||e.isEnglish,i=s.cat==="vip"?{title:"كبار الشخصيات",icon:"crown"}:s.cat==="kids"?Aa[s.kidsCat]||{title:"قسم الأطفال",icon:"smile"}:n?_a[s.engCat]||{title:"English Trivia",icon:"globe"}:Bs[s.cat]||{title:"عام",icon:"sparkles"},c=s.author?`سؤال من ${s.author}`:s.cat==="kids"?"قسم الأطفال":n?"English Trivia":Da[s.type]||"تحدي سريع",d=e.players.find(h=>h.id===t.activePlayerId),p=s.art?Ns[s.art]:null,y=s.artDesc||(p==null?void 0:p.mood)||"";return`
    <article class="question-card ${e.isVip?"is-vip":e.isKids||s.cat==="kids"?"is-kids":n?"is-eng":""}">
      ${p?`
        <div class="vip-art-wrap">
          <img class="vip-art-img" src="${p.src}" alt="${f(y)}" loading="eager" />
          <div class="vip-art-scrim"></div>
          <div class="vip-art-overlay-top">
            <span class="pill is-gold" style="background:rgba(12,10,14,0.82)">
              ${u("crown",13)}
              <span>كبار الشخصيات • ${f(p.mood)}</span>
            </span>
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${f(c)}</span>
          </div>
          ${s.artDesc?`<div class="vip-art-caption">${f(s.artDesc)}</div>`:""}
        </div>
        <div class="vip-question-body">
          ${e.playMode==="local"&&!a&&d?`
            <div style="display:flex"><span class="pill is-gold">دور: ${f(d.name)}</span></div>
          `:""}
          <h2 class="question-text">${f(s.text)}</h2>
        </div>
      `:`
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="pill ${s.cat==="kids"?"is-kids":n?"is-eng":"is-crimson"}">
              ${u(i.icon,13)}
              <span>${i.title}</span>
            </span>
            <span class="pill is-violet">${f(c)}</span>
            ${s.diff&&hs[s.diff]?`
              <span class="pill is-diff-${s.diff}">${hs[s.diff]}</span>
            `:""}
          </div>
          ${e.playMode==="local"&&!a&&e.gameMode!=="buzzer"&&d?`
            <span class="pill is-gold">دور: ${f(d.name)}</span>
          `:""}
        </div>
        <h2 class="question-text ${n?"is-ltr":""}" ${n?'dir="ltr"':""}>${f(s.text)}</h2>
      `}
    </article>

    ${a?Gi(e,t,s):Ni(e,t,s)}
  `}function Ni(e,t,s){var S;const a=t.activePlayerId,n=e.players.find(o=>o.id===a),i=e.playMode==="online"&&e.answers[a]!==void 0;if(e.isSpectator)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${u("eye",15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${ct()}
    `;if(n!=null&&n.eliminated)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${u("skull",15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${ct()}
    `;if(e.gameMode==="buzzer"&&s.type==="trivia"){const o=e.buzzerHolder,A=e.buzzerLockedOut||[],L=t.getOptionsForQuestion(s),E=s.cat==="english"||e.isEnglish,v=L.length>4||L.some(M=>String(M.label||"").length>36);if(!o){if(e.playMode==="local")return`
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${u("bell",15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${e.players.map(I=>{const R=A.includes(I.id);return`
                  <button
                    type="button"
                    class="buzzer-player-btn ${R?"is-locked":""}"
                    style="--buzz-color:${Me(I.color)}"
                    data-action="buzz-claim"
                    data-player="${f(I.id)}"
                    ${R?"disabled":""}
                  >
                    ${u("bell",18)}
                    <span>${f(I.name)}${R?" (مُقفل)":""}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;const M=A.includes(e.myId);return`
        <div class="panel stack-sm" style="text-align:center">
          <button
            type="button"
            class="buzzer-slam-btn ${M?"is-locked":""}"
            data-action="buzz-claim"
            data-player="${f(e.myId)}"
            ${M?"disabled":""}
          >
            ${u("bell",30,2.4)}
            <span>${M?"أخطأت (-50) — بانتظار البقية":"اضغط الجرس الآن!"}</span>
            <small>${M?"لا يمكنك الضغط مجدداً هذه الجولة":"أسرع ضغطة تخطف نقاط ×2 — الخطأ بخصم -50"}</small>
          </button>
        </div>
        ${ct()}
      `}const $=e.players.find(M=>M.id===o);return e.playMode==="local"||o===e.myId?`
      <div class="wildcard-strip" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${u("bell",17)}
        <span>الجرس لك يا ${f(($==null?void 0:$.name)||"")}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${v?"is-single-col":""}" ${E?'dir="ltr"':""}>
        ${L.map(M=>`
          <button type="button" class="option-btn" data-action="buzz-answer" data-value="${f(M.id)}">
            <span>${f(M.label)}</span>
          </button>
        `).join("")}
      </div>
    `:`
        <div class="panel stack-sm" style="text-align:center;border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">${u("bell",15)} <span>${f(($==null?void 0:$.name)||"لاعب")} خطف الجرس!</span></span>
          <p class="hero-sub" style="margin:0">بانتظار إجابته خلال ثوانٍ — لو أخطأ سيُفتح الجرس لك فوراً!</p>
        </div>
        ${ct()}
      `}if(i)return`
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${u("check",14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${e.players.map((o,A)=>{const L=e.answers[o.id]!==void 0;return`
              <div class="roster-card ${L?"is-answered":""}" data-wait-id="${f(o.id)}">
                <span class="player-dot" style="background:${Me(o.color)}">${A+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(o.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${L?"var(--status-success)":"var(--text-muted)"}">${L?"جاوب!":"يفكر..."}</div>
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
    `;const c=(n==null?void 0:n.lifelines)||{fifty:!1,time:!1,double:!1},d=c.fifty&&s.type==="trivia"&&Array.isArray(s.options)&&s.options.length>=4&&e.fiftyEliminated.length===0,p=c.time,y=!!((S=e.personalDoubles)!=null&&S[a]),h=c.double&&!y,k=e.isVip?"":`
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${d?"":"disabled"}>
        ${u("scissors",14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${p?"":"disabled"}>
        ${u("clock",14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${y?"is-armed":""}" data-action="use-lifeline" data-kind="double" ${h?"":"disabled"}>
        ${u("zap",14)}
        <span>${y?"×2 مُفعّل":"×2 نقاط"}</span>
      </button>
    </div>
  `;if(s.type==="open")return`
      ${k}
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
    `;const w=t.getOptionsForQuestion(s),g=w.length>4||w.some(o=>String(o.label||"").length>36),r=s.cat==="english"||e.isEnglish;return`
    ${k}
    <div class="options-grid ${g?"is-single-col":""}" ${r?'dir="ltr"':""}>
      ${w.map(o=>{const A=e.fiftyEliminated.includes(o.id);return`
          <button
            type="button"
            class="option-btn ${A?"is-eliminated":""}"
            data-action="pick-answer"
            data-value="${f(o.id)}"
            ${A?"disabled":""}
          >
            <span>${f(o.label)}</span>
          </button>
        `}).join("")}
    </div>
    ${e.playMode==="online"?ct():""}
  `}function Hi(e,t,s){if(e.type!=="who"&&e.type!=="poll"||!(t!=null&&t.tally))return"";const a=Object.entries(t.tally).sort((i,c)=>c[1]-i[1]),n=a.reduce((i,[,c])=>i+c,0);return n===0?"":`
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${n})</span>
      ${a.map(([i,c],d)=>{const p=Math.round(c/n*100),y=s.resolveLabel(e,i);return`
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${f(y)}</strong>
              <span class="tabular" style="color:${d===0?"var(--accent-gold-bright)":"var(--text-secondary)"}">${p}% (${c})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${d===0?"is-top":""}" style="width:${p}%"></div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function Gi(e,t,s){const a=e.lastRoundResult;if(!a)return"";const n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),i=e.currentIndex>=e.deck.length-1,c=e.playMode==="local"?"local-group":e.myId,d=e.openVotes[c],p=t.getRankedPlayers().slice(0,5);return`
    <div class="stack-md">
      <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center;border-color:var(--status-success-border)">
        <span class="bc-tech-label" style="color:#6ee7b7">ROUND // REVEAL</span>
        <div style="display:flex;align-items:center;gap:7px;font-weight:800;font-size:0.96rem;color:#ecfdf5">
          ${u(s.type==="trivia"?"target":"sparkles",17)}
          <span>${f(a.headline)}</span>
        </div>
      </div>

      ${Hi(s,a,t)}

      <div class="answer-pill-grid">
        ${e.players.map(y=>{var w;const h=((w=a.perPlayer)==null?void 0:w[y.id])||{label:"لم يجب",won:!1,earned:0,penalty:0},k=!e.isSpectator&&s.type==="open"&&!d&&y.id!==c&&h.label!=="لم يجب";return`
            <div class="reveal-player-card ${h.won?"is-win":""}">
              <div class="row-between">
                <strong style="font-size:0.84rem;color:${Me(y.color)}">${f(y.name)}</strong>
                <div style="display:flex;align-items:center;gap:4px">
                  ${h.lostHeart?'<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>':""}
                  ${h.penalty>0?`<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${h.penalty}</span>`:""}
                  ${h.earned>0?`<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${h.earned}${h.doubled?" (×2)":""}</span>`:""}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${f(h.label)}</div>
              ${k?`
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${f(y.id)}">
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
          <span class="pill tabular" style="font-size:0.72rem">أفضل ${p.length}</span>
        </div>
        ${p.map((y,h)=>`
          <div class="leaderboard-row ${h===0?"is-first":""}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${Me(y.color)}">${h+1}</span>
              <strong style="font-size:0.9rem">${f(y.name)}</strong>
              ${y.streak>=2?`<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${y.streak}×</span>`:""}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)">${y.score}</strong>
          </div>
        `).join("")}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${yt.map(y=>`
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

      ${J({screenLevel:!0,ctaHtml:`
          ${!e.isSpectator&&!e.isKids&&!e.isEnglish&&!e.isDaily&&!(e.isVip&&e.vipMode==="compat")?`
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
              <span>${i?"عرض النتائج ←":"التالي ←"}</span>
            </button>
          `:`
            <div class="pill is-gold" style="flex:1;justify-content:center;min-height:46px;border-radius:12px">
              <span>بانتظار قائد الغرفة ينتقل للتالي...</span>
            </div>
          `}
        `})}
    </div>
  `}function Fi(){return`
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
  `}function ji(e){return e>=85?{label:"توأم روح حقيقي 💘",desc:"تطابق استثنائي في الذوق والمشاعر والتفاصيل!"}:e>=65?{label:"كيمياء نارية 🔥",desc:"انسجام قوي جداً وتفاهم واضح بينكما!"}:e>=45?{label:"انسجام جميل ✨",desc:"نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!"}:{label:"عالم من المفاجآت 🌙",desc:"اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!"}}function Ki(e,t){var B;const s=t.getRankedPlayers(),a=s[0],n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),i=e.gameMode==="teams"&&!e.isVip,c=e.gameMode==="survival"&&!e.isVip,d=e.gameMode==="buzzer"&&!e.isVip,p=e.isVip&&e.vipMode==="compat",y=i?t.getTeamScores():null,h=i?y.red>y.gold?"الفريق القرمزي":y.gold>y.red?"الفريق الذهبي":"تعادل الفريقين!":"",k=Math.max(1,e.history.length),w=Math.max(1,e.history.filter(z=>(z==null?void 0:z.type)==="trivia").length),g=e.history.some(z=>(z==null?void 0:z.type)==="trivia"),r=p?e.history.filter(z=>z.compatMatched).length:0,S=p?Math.round(r/k*100):0,o=p?ji(S):null,A=p?"نتيجة مقياس التوافق (VIP)":e.isDaily?"تحدي اليوم العالمي":e.isMostLikely?"نتائج «مين فينا؟»":d?"بطل الجرس السريع":i?"بطل تحدي الفرق":c?"الناجي الأخير في طور البقاء":e.isKids?"بطل مغامرة الأطفال":e.isEnglish?"English Trivia Champion":"زعيم الشلة لهذه الجلسة",L=[...s].filter(z=>z.speedSamples>0).sort((z,K)=>z.totalSpeedMs/z.speedSamples-K.totalSpeedMs/K.speedSamples)[0],E=[...s].filter(z=>z.correctCount>0).sort((z,K)=>K.correctCount-z.correctCount)[0],v=[...s].sort((z,K)=>K.bestStreak-z.bestStreak)[0],$=[...s].sort((z,K)=>(K.clutchCount||0)-(z.clutchCount||0))[0],b=[...s].sort((z,K)=>(K.spotlightCount||0)-(z.spotlightCount||0))[0],M=[s[1]||null,s[0]||null,s[2]||null],I=e.lastMatchRewards;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="نتائج شلتنا">
      <div class="panel bc-console-panel stack-md">
        <div class="bc-ticket-card hero-header">
          <span class="bc-tech-label">SCOREBOARD // FINAL RESULTS</span>
          <span class="pill ${e.isDaily?"is-live":e.isKids?"is-kids":e.isEnglish?"is-eng":"is-gold"}">
            ${u(p?"heart":e.isDaily?"calendar":d?"bell":i?"shield":c?"heart":e.isKids?"smile":e.isEnglish?"globe":"crown",15)}
            <span>${A}</span>
          </span>
          <h1 class="hero-title">
            <span>${f(p?`${S}% توافق!`:i?h:(a==null?void 0:a.name)||"بطل الشلة")}</span>
          </h1>
          <p class="hero-sub tabular">
            ${p?`${o.label} — تطابقت إجابتكما في ${r} من أصل ${k} أسئلة!`:i?`القرمزي ${y.red} نقطة — الذهبي ${y.gold} نقطة`:`جمع ${(a==null?void 0:a.score)||0} نقطة في ${e.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${p?`
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${S}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${S}%</strong>
                <span>${r}/${k} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${o.desc}</p>
          </div>
        `:""}

        ${e.isDaily&&e.dailyResult?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(e.dailyResult.pattern||[]).map(z=>z?"🟩":"🟥").join("")}</div>
            <strong class="tabular">نتيجتك أعلى من ${e.dailyResult.percentile}% من لاعبي اليوم! 🔥 سلسلتك: ${e.dailyResult.streak||1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${u("copy",15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        `:""}

        ${I?`
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${u("sparkles",14)} <span>+${I.earnedXp} XP لملفك</span></span>
            ${(B=I.newlyUnlocked)!=null&&B.length?`
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${I.newlyUnlocked.map(z=>z.title).join("، ")} 🏆
              </span>
            `:`
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:4px 10px" data-action="open-stats-modal">
                <span>عرض ملفك ورتبتك</span>
              </button>
            `}
          </div>
        `:""}

        ${i&&y?`
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>الفريق القرمزي</span><strong class="tabular">${y.red}</strong></div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">VS</span>
            <div class="team-score-pill is-gold-team"><span>الفريق الذهبي</span><strong class="tabular">${y.gold}</strong></div>
          </div>
        `:""}

        ${!p&&s.length>=2?`
          <div class="podium-grid">
            ${M.map((z,K)=>{const oe=K===1?1:K===0?2:3;return z?`
                <div class="podium-col rank-${oe}">
                  <span style="color:${oe===1?"var(--accent-gold-bright)":"var(--text-muted)"}">
                    ${u(oe===1?"crown":"award",oe===1?26:20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${f(z.name)}</strong>
                  <span class="pill ${oe===1?"is-gold":""} tabular">${z.score} نقطة</span>
                </div>
              `:"<div></div>"}).join("")}
          </div>
        `:""}

        ${p?"":`
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${u("zap",18)}</span>
              <span class="field-label" style="font-size:0.74rem">⚡ البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${f((L==null?void 0:L.name)||"—")}</strong>
              ${L?`<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(L.totalSpeedMs/L.speedSamples/1e3).toFixed(1)}ث</span>`:""}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${u("target",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🎯 القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${f((E==null?void 0:E.name)||(a==null?void 0:a.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${E?`${Math.min(100,Math.round(E.correctCount/w*100))}% دقة`:`${(a==null?void 0:a.score)||0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${u("flame",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🔥 ملك السلسلة</span>
              <strong style="font-size:0.86rem">${f((v==null?void 0:v.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(v==null?void 0:v.bestStreak)||0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${u("sparkles",18)}</span>
              <span class="field-label" style="font-size:0.74rem">${$!=null&&$.clutchCount?"🍀 المحظوظ (آخر ثانية)":"😈 نجم الأضواء"}</span>
              <strong style="font-size:0.86rem">${f(($!=null&&$.clutchCount?$.name:b!=null&&b.spotlightCount?b.name:a==null?void 0:a.name)||"—")}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${$!=null&&$.clutchCount?`${$.clutchCount} حاسمة`:"الأكثر حضوراً"}</span>
            </div>
          </div>
        `}

        <div class="stack-xs">
          ${s.map((z,K)=>`
            <div class="leaderboard-row ${K===0?"is-first":""}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${Me(z.color)}">${K+1}</span>
                <strong>${f(z.name)}</strong>
                ${i?`<span class="team-badge ${z.team==="gold"?"is-gold-team":"is-red-team"}">${z.team==="gold"?"ذهبي":"قرمزي"}</span>`:""}
                ${c?`<span class="pill ${z.eliminated?"is-crimson":"is-live"}" style="padding:1px 6px;font-size:0.7rem">${z.eliminated?"مُقصى":`❤ ${z.hearts}`}</span>`:""}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${g?`<span class="pill tabular" style="font-size:0.74rem">صح: ${z.correctCount}</span>`:""}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${z.score}</strong>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="reaction-bar" aria-label="احتفال الشلة">
          ${yt.map(z=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${z.id}"
              aria-label="${z.label}"
              title="${z.label}"
              style="color:${z.color}"
            >${u(z.icon,19,2.2)}</button>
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

        ${J({ctaHtml:`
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
  `}function Wi(e){var k;const t=e.settingsTab==="stats"?"stats":"theme",s=e.activeTheme||"obsidian",a=Ys(),n=Xe(),i=Qa(a.xp),c=a.totalQuestions>0?Math.round(a.totalCorrect/a.totalQuestions*100):0,d=Xa(a.catCorrect),p=d?((k=Bs[d])==null?void 0:k.title)||d:"لم تتحدد بعد",y=new Set(a.unlocked||[]),h=Be.getSeenCount();return`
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
            ${Et.map(w=>{const g=s===w.id;return`
                <button type="button" class="theme-card ${g?"is-selected":""}" data-action="select-theme" data-theme="${w.id}">
                  <span class="theme-swatch" style="background:${w.bg};border-color:${w.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${w.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${f(w.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${f(w.desc)}</span>
                  </div>
                  ${g?`<span class="pill is-live">${u("check",13)} <span>مُفعّل</span></span>`:""}
                </button>
              `}).join("")}
          </div>

          <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border-subtle)">
            ${h>0?`
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${u("refresh",14)} <span>تصفير سجل الأسئلة (${h})</span>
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
              <span class="pill is-gold" style="border-color:${i.current.color};color:${i.current.color}">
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
              <strong class="tabular" style="font-size:1.18rem;color:var(--status-success)">${c}%</strong>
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
            <strong style="font-size:0.88rem;color:var(--accent-gold-bright)">${f(p)}</strong>
          </div>

          <div class="field">
            <span class="field-label">الأوسمة والإنجازات (${y.size} / ${Kt.length})</span>
            <div class="grid-2">
              ${Kt.map(w=>{const g=y.has(w.id);return`
                  <div class="badge-tile ${g?"is-unlocked":"is-locked"}">
                    <span style="color:${g?"var(--accent-gold-bright)":"var(--text-muted)"}">${u(w.icon,18)}</span>
                    <div style="min-width:0">
                      <strong style="display:block;font-size:0.82rem">${f(w.title)}</strong>
                      <span style="font-size:0.7rem;color:var(--text-muted);display:block">${f(w.desc)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>
        `}
      </div>
    </div>
  `}function jt(e,t,s,a,n,i){e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+a-i,s),e.quadraticCurveTo(t+a,s,t+a,s+i),e.lineTo(t+a,s+n-i),e.quadraticCurveTo(t+a,s+n,t+a-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}async function Ui(e,t,s=null){var v;if(typeof document<"u"&&((v=document.fonts)!=null&&v.ready))try{await Promise.race([document.fonts.ready,new Promise($=>setTimeout($,1200))])}catch{}const a=document.createElement("canvas");a.width=1080,a.height=1350;const n=a.getContext("2d");if(!n)return!1;const i=n.createLinearGradient(0,0,1080,1350);i.addColorStop(0,"#09090F"),i.addColorStop(.5,"#13101B"),i.addColorStop(1,"#08080C"),n.fillStyle=i,n.fillRect(0,0,1080,1350);const c=n.createRadialGradient(220,220,10,220,220,420);c.addColorStop(0,"rgba(225, 29, 72, 0.28)"),c.addColorStop(1,"rgba(225, 29, 72, 0)"),n.fillStyle=c,n.fillRect(0,0,1080,1350);const d=n.createRadialGradient(860,1080,10,860,1080,460);d.addColorStop(0,"rgba(245, 158, 11, 0.24)"),d.addColorStop(1,"rgba(245, 158, 11, 0)"),n.fillStyle=d,n.fillRect(0,0,1080,1350),jt(n,56,56,968,1238,42),n.fillStyle="rgba(18, 19, 28, 0.88)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(251, 191, 36, 0.45)",n.stroke(),n.textAlign="center",n.direction="rtl",jt(n,370,112,340,62,31),n.fillStyle="rgba(225, 29, 72, 0.22)",n.fill(),n.strokeStyle="rgba(244, 63, 94, 0.55)",n.lineWidth=2,n.stroke(),n.fillStyle="#FDA4AF",n.font="800 30px Cairo, sans-serif",n.fillText("تحدي شلتنا أونلاين",540,153);const p=t[0];let y="زعيم الشلة لهذه الجلسة",h=(p==null?void 0:p.name)||"بطل الشلة",k=`${(p==null?void 0:p.score)||0} نقطة  •  ${e.history.length} جولات`;if(e.isVip&&e.vipMode==="compat"){const $=Math.max(1,e.history.length),b=e.history.filter(I=>I.compatMatched).length,M=Math.round(b/$*100);y="مقياس توافق الشريكين (VIP)",h=`${M}% توافق!`,k=`تطابق في ${b} من ${$} جولات`}else e.isDaily&&e.dailyResult?(y="تحدي اليوم العالمي — شلتنا",h=`${e.dailyResult.correctCount} / ${e.dailyResult.total} صح`,k=`${(p==null?void 0:p.score)||0} نقطة  •  أعلى من ${e.dailyResult.percentile}%`):e.gameMode==="teams"&&s?(y="بطل تحدي الفرق",s.red>s.gold?h="الفريق القرمزي":s.gold>s.red?h="الفريق الذهبي":h="تعادل تاريخي بين الفريقين!",k=`القرمزي ${s.red}  VS  الذهبي ${s.gold}`):e.gameMode==="buzzer"?y="بطل الجرس السريع":e.gameMode==="survival"?y="الناجي الأخير في طور البقاء":e.isMostLikely?y="بطل «مين فينا؟»":e.isKids?y="بطل مغامرة الأطفال":e.isEnglish&&(y="English Trivia Champion");n.fillStyle="#FBBF24",n.font="700 36px Cairo, sans-serif",n.fillText(y,540,260),n.fillStyle="#FFFFFF",n.font="900 78px Cairo, sans-serif",n.fillText(h.slice(0,22),540,368),n.fillStyle="#CBD5E1",n.font="700 34px Cairo, sans-serif",n.fillText(k,540,440);const w=t.slice(0,5);let g=520;w.forEach(($,b)=>{jt(n,110,g,860,108,22),n.fillStyle=b===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.04)",n.fill(),n.strokeStyle=b===0?"rgba(251, 191, 36, 0.5)":"rgba(255, 255, 255, 0.1)",n.lineWidth=2,n.stroke(),n.fillStyle=b===0?"#FBBF24":"#94A3B8",n.font="900 36px Cairo, sans-serif",n.textAlign="right",n.fillText(`#${b+1}  ${$.name}`,925,g+66),n.fillStyle="#FBBF24",n.font="800 36px Cairo, sans-serif",n.textAlign="left",n.fillText(`${$.score} نقطة`,155,g+66),g+=126});const r=[...t].filter($=>$.speedSamples>0).sort(($,b)=>$.totalSpeedMs/$.speedSamples-b.totalSpeedMs/b.speedSamples)[0],S=[...t].sort(($,b)=>(b.bestStreak||0)-($.bestStreak||0))[0];if(r||S){n.textAlign="center",n.fillStyle="#94A3B8",n.font="700 28px Cairo, sans-serif";const $=[];r&&$.push(`⚡ البرق: ${r.name}`),S&&S.bestStreak>=2&&$.push(`🔥 السلسلة: ${S.name} (${S.bestStreak}×)`),$.length&&n.fillText($.join("   •   "),540,1175)}n.textAlign="center",n.fillStyle="#64748B",n.font="600 26px Cairo, sans-serif",n.fillText("akanatry.github.io/nabd-game",540,1230);const o=await new Promise($=>a.toBlob($,"image/png"));if(!o)return!1;const A=new File([o],"shillatna-winner.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[A]}))try{return await navigator.share({title:"نتيجة تحدي شلتنا",text:`${y}: ${h} (${k})`,files:[A]}),"shared"}catch{}const L=URL.createObjectURL(o),E=document.createElement("a");return E.href=L,E.download="shillatna-winner.png",document.body.appendChild(E),E.click(),E.remove(),setTimeout(()=>URL.revokeObjectURL(L),5e3),"downloaded"}let xt=null;function Re(){xt&&(clearInterval(xt),xt=null)}function ea(){Re(),xt=setInterval(()=>{const e=l.state,t=e.tabooState;if(!e.isTaboo||e.screen!=="play"||!t||t.phase!=="turn"){Re();return}const s=Math.floor((Date.now()-(t.turnStartedAt||Date.now()))/1e3),a=Math.max(0,(t.turnDurationSec||60)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("taboo-timer-value"),i=document.getElementById("taboo-timer-pill");n&&(n.textContent=`${a}ث`),i&&i.classList.toggle("is-urgent",a<=8),a>0&&a<=5&&m.tick(!0),a===0&&(Re(),(e.playMode==="local"||e.role==="host")&&Qi())},250)}function Ut(e,t=!1){const s=l.state;if(s.playMode!=="online"||s.role!=="host"||!s.tabooState)return;const a=s.tabooState,n=a.cards[a.cardIndex]||null,i=a.describerId,c=s.players.find(w=>w.id===e),d=!t&&e===i,p=c?c.team===a.activeTeam:!1,y=t?!1:d||!p,h=a.phase==="turn"?Math.floor((Date.now()-(a.turnStartedAt||Date.now()))/1e3):0,k=a.phase==="turn"?Math.max(0,(a.turnDurationSec||60)-h):a.timeLeft;C.sendToGuest(e,"TABOO_SYNC",{phase:a.phase,roundNum:a.roundNum,totalRounds:a.totalRounds,activeTeam:a.activeTeam,describerId:i,describerName:a.describerName,redScore:a.redScore,goldScore:a.goldScore,turnHits:a.turnHits,turnFaults:a.turnFaults,turnSkips:a.turnSkips,turnDurationSec:a.turnDurationSec,turnStartedAt:a.turnStartedAt,timeLeft:k,card:y?n:null,canSeeCard:y,isDescriber:d,isSpectator:t,players:s.players})}function ht(){const e=l.state;if(!(e.playMode!=="online"||e.role!=="host"||!e.tabooState)){for(const t of e.players)t.id!==e.myId&&Ut(t.id,!1);for(const t of e.spectators||[])Ut(t.id,!0)}}function Cs(){const e=l.state,t=Pa(e.tabooCat||"tb_all",60),s=e.players.map((i,c)=>({...i,team:i.team||(c%2===0?"red":"gold"),score:0})),a=s.find(i=>i.team==="red")||s[0],n={phase:"ready",cards:t,cardIndex:0,roundNum:1,totalRounds:Math.max(4,Math.min(8,s.length*2)),activeTeam:(a==null?void 0:a.team)||"red",describerId:(a==null?void 0:a.id)||"",describerName:(a==null?void 0:a.name)||"لاعب 1",redIdx:(a==null?void 0:a.team)==="red"?1:0,goldIdx:(a==null?void 0:a.team)==="gold"?1:0,redScore:0,goldScore:0,turnHits:0,turnFaults:0,turnSkips:0,turnDurationSec:e.tabooDurationSec||60,turnStartedAt:0,timeLeft:e.tabooDurationSec||60};l.setState({screen:"play",isTaboo:!0,players:s,tabooState:n,errorMsg:""}),m.joined(),ht()}function Yi(){const t=l.state.tabooState;if(!t||t.phase!=="ready")return;const s={...t,phase:"turn",turnHits:0,turnFaults:0,turnSkips:0,turnStartedAt:Date.now(),timeLeft:t.turnDurationSec};l.setState({tabooState:s}),m.buzzer(),ea(),ht()}function ta(e){const t=l.state,s=t.tabooState;if(!s||s.phase!=="turn")return;if(t.playMode==="online"&&t.role!=="host"){C.sendToHost("TABOO_ACTION",{kind:e});return}let{redScore:a,goldScore:n,turnHits:i,turnFaults:c,turnSkips:d,cardIndex:p}=s;e==="correct"?(s.activeTeam==="gold"?n+=1:a+=1,i+=1,m.match()):e==="fault"?(s.activeTeam==="gold"?n=Math.max(0,n-1):a=Math.max(0,a-1),c+=1,m.mismatch(),_("كلمة ممنوعة! (-1 نقطة)","error")):e==="skip"&&(d+=1,m.tap()),p=s.cards.length?(p+1)%s.cards.length:0,l.setState({tabooState:{...s,redScore:a,goldScore:n,turnHits:i,turnFaults:c,turnSkips:d,cardIndex:p}}),ht()}function Qi(){Re();const t=l.state.tabooState;if(!t||t.phase!=="turn")return;const s=t.roundNum>=t.totalRounds,a={...t,phase:s?"done":"turn_end",timeLeft:0};l.setState({tabooState:a}),s?(m.fanfare(),ie(55)):m.pop(),ht()}function Xi(){const e=l.state,t=e.tabooState;if(!t||t.phase!=="turn_end")return;const s=t.activeTeam==="red"?"gold":"red",a=e.players.filter(y=>y.team!=="gold"),n=e.players.filter(y=>y.team==="gold");let i=t.redIdx,c=t.goldIdx,d;s==="gold"&&n.length?(d=n[c%n.length],c+=1):a.length?(d=a[i%a.length],i+=1):d=e.players[t.roundNum%e.players.length];const p={...t,phase:"ready",roundNum:t.roundNum+1,activeTeam:s,describerId:(d==null?void 0:d.id)||"",describerName:(d==null?void 0:d.name)||"لاعب",redIdx:i,goldIdx:c,cardIndex:t.cards.length?(t.cardIndex+1)%t.cards.length:0,timeLeft:t.turnDurationSec};l.setState({tabooState:p}),m.tap(),ht()}let kt=null;function ge(){kt&&(clearInterval(kt),kt=null)}function es(){ge(),kt=setInterval(()=>{const e=l.state,t=e.spyState;if(!e.isSpy||e.screen!=="play"||!t||t.phase!=="discuss"){ge();return}const s=Math.floor((Date.now()-(t.startedAt||Date.now()))/1e3),a=Math.max(0,(t.durationSec||180)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("spy-timer-val"),i=document.getElementById("spy-timer-pill");if(n){const c=Math.floor(a/60),d=String(a%60).padStart(2,"0");n.textContent=`${c}:${d}`}i&&i.classList.toggle("is-urgent",a<=20),a>0&&a<=5&&m.tick(!0),a===0&&(ge(),(e.playMode==="local"||e.role==="host")&&(_("انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!","gold"),sa()))},250)}function Ts(){ge();const e=l.state,t=e.players.length>=7?2:1,s=Hs(e.players,e.spyCat,t);l.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"reveal_roles",revealIdx:0,cardVisible:!1,durationSec:e.spyDurationSec||180,startedAt:0,timeLeft:e.spyDurationSec||180,votes:{},winner:null,resultHeadline:""}})}function Es(){ge();const e=l.state;if(e.players.length<3){_("يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس","error");return}const t=e.players.length>=7?2:1,s=Hs(e.players,e.spyCat,t),a=e.spyDurationSec||180;for(const i of e.players){if(i.id===e.myId)continue;const c=s.spyIds.includes(i.id);C.sendToGuest(i.id,"SPY_ROLE",{isSpy:c,word:c?"":s.secretWord,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players})}for(const i of e.spectators||[])C.sendToGuest(i.id,"SPY_ROLE",{isSpy:!1,word:"",isSpectator:!0,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players});const n=s.spyIds.includes(e.myId);l.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"discuss",myIsSpy:n,myWord:n?"":s.secretWord,cardVisible:!1,durationSec:a,startedAt:Date.now(),timeLeft:a,votes:{},winner:null,resultHeadline:""}}),es()}function sa(){ge();const e=l.state,t=e.spyState;if(!t)return;const s={...t,phase:"vote",votes:{}};l.setState({spyState:s}),e.playMode==="online"&&e.role==="host"&&C.broadcast("SPY_STATE",{phase:"vote",votes:{}})}function aa(e){const t=l.state,s=t.spyState;if(!s)return;if(e&&s.spyIds.includes(e)){const d={...s,phase:"spy_guess"};l.setState({spyState:d}),m.pop(),t.playMode==="online"&&t.role==="host"&&C.broadcast("SPY_STATE",{phase:"spy_guess",spyIds:s.spyIds,guessOptions:s.guessOptions,votes:s.votes});return}const n=t.players.find(d=>d.id===e),i=n?`الشلة اتهمت ${n.name} وهو بريء! الجاسوس أفلت بالفوز!`:"تعادل في التصويت! الجاسوس أفلت بالفوز!",c={...s,phase:"result",winner:"spy",resultHeadline:i};l.setState({spyState:c}),Xt({won:!1,isSpy:!0}),m.match(),ie(50),t.playMode==="online"&&t.role==="host"&&C.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"spy",resultHeadline:i,votes:s.votes})}function na(e,t){const s=l.state,a=s.spyState;if(!a||a.phase!=="vote"||!s.players.some(i=>i.id===t))return;if(s.playMode==="local"){m.lockIn(),aa(t);return}if(s.role==="guest"){if(a.votes[s.myId]||t===s.myId)return;m.lockIn(),C.sendToHost("SPY_VOTE",{targetId:t}),l.setState({spyState:{...a,votes:{...a.votes,[s.myId]:t}}});return}if(a.votes[e]||t===e)return;const n={...a.votes,[e]:t};l.setState({spyState:{...a,votes:n}}),m.tap(),C.broadcast("SPY_STATE",{phase:"vote",votes:n}),Object.keys(n).length>=s.players.length&&ts()}function ts(){const t=l.state.spyState;if(!t||t.phase!=="vote")return;const s={};for(const d of Object.values(t.votes||{}))s[d]=(s[d]||0)+1;const a=Object.entries(s),n=a.length?Math.max(...a.map(([,d])=>d)):0,i=a.filter(([,d])=>d===n&&n>0).map(([d])=>d),c=i.length===1?i[0]:null;aa(c)}function qi(e){const t=l.state,s=t.spyState;if(!t.isSpy||t.screen!=="play"||!s||s.phase==="result")return;const a=new Set(t.players.map(i=>i.id));if((s.spyIds||[]).filter(i=>a.has(i)).length===0){ge();const i="غادر الجاسوس الغرفة! فازت الشلة!";l.setState({spyState:{...s,phase:"result",winner:"crew",resultHeadline:i}}),m.fanfare(),ie(50),t.playMode==="online"&&t.role==="host"&&C.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"crew",resultHeadline:i,votes:s.votes||{}});return}if(s.phase==="vote"){const i={...s.votes||{}};delete i[e];for(const[c,d]of Object.entries(i))d===e&&delete i[c];l.setState({spyState:{...s,votes:i}}),t.playMode==="online"&&t.role==="host"&&(C.broadcast("SPY_STATE",{phase:"vote",votes:i}),t.players.length>0&&Object.keys(i).length>=t.players.length&&ts())}}function ia(e,t){const s=l.state,a=s.spyState;if(!a||a.phase!=="spy_guess")return;if(s.playMode==="online"&&s.role==="guest"){if(!a.myIsSpy)return;m.lockIn(),C.sendToHost("SPY_GUESS",{word:t});return}if(s.playMode==="online"&&!a.spyIds.includes(e))return;const n=t===a.secretWord,i=n?"spy":"crew",c=n?"كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!":`كفو يا شلة! الجاسوس خمّن «${t}» وطلعت غلط — فازت الشلة!`;l.setState({spyState:{...a,phase:"result",winner:i,resultHeadline:c}}),Xt({won:i==="crew",isSpy:!0}),m.fanfare(),ie(60),s.playMode==="online"&&s.role==="host"&&C.broadcast("SPY_STATE",{phase:"result",spyIds:a.spyIds,secretWord:a.secretWord,winner:i,resultHeadline:c,votes:a.votes})}Ua();const se=document.getElementById("app"),ss=new URLSearchParams(window.location.search);let Ae=(ss.get("room")||"").replace(/\D/g,"").slice(0,4),Mt=null,Ct=null,We=null,Tt=null,It="",Is=0,gt=0,ke=!1,Ke=null;const Ue={isVip:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],spyState:null,tabooState:null};function Ye(){We&&(clearInterval(We),We=null),Tt&&(clearTimeout(Tt),Tt=null)}function Yt(){Ct&&(clearInterval(Ct),Ct=null)}function oa(){Yt(),Ct=setInterval(async()=>{const e=l.state;if(!e.isVip||e.playMode!=="online"){Yt();return}const t=e.role==="host"?e.vipHostToken:It;if(t)try{const s=await di(t);s!=null&&s.ok&&s.token&&(e.role==="host"?(l.state.vipHostToken=s.token,C.vipHostToken=s.token):It=s.token)}catch{}},720*1e3)}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>{e.update().catch(()=>{})}).catch(()=>{})});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Ke=e,l.state.canInstallPwa=!0,l.state.showSettingsModal&&Qe()});window.addEventListener("appinstalled",()=>{Ke=null,l.state.canInstallPwa=!1,l.state.showSettingsModal&&Qe(),_("تم تثبيت شلتنا كتطبيق على جهازك!","gold")});function ve(){Mt&&(clearInterval(Mt),Mt=null)}function be(){ve(),Mt=setInterval(()=>{const e=l.state;if(e.screen!=="play"||e.phase!=="question"){ve();return}if(e.gameMode==="buzzer"&&e.buzzerHolder&&e.buzzerDeadline){Date.now()>=e.buzzerDeadline&&(e.playMode==="local"?l.submitBuzzerLocal(e.buzzerHolder,"").resolved?_t():(m.mismatch(),_("انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔","error")):e.buzzerHolder===e.myId&&gt!==e.buzzerDeadline?(gt=e.buzzerDeadline,C.sendToServer("BUZZ_ANSWER",{value:"",roundIndex:e.currentIndex})):e.role==="host"&&Date.now()>=e.buzzerDeadline+1200&&gt!==e.buzzerDeadline&&(gt=e.buzzerDeadline,C.sendToServer("BUZZ_TIMEOUT",{roundIndex:e.currentIndex})));return}const t=Math.floor((Date.now()-(e.roundStartedAt||Date.now()))/1e3),s=Math.max(0,(e.roundDurationSec||15)-t);if(s===e.timeLeft&&s>0)return;l.state.timeLeft=s;const a=document.getElementById("hud-timer-value"),n=document.getElementById("hud-timer");a&&(a.textContent=`${s}ث`),n&&n.classList.toggle("is-urgent",s<=4),s>0&&s<=5&&m.tick(!0),s===0&&(ve(),Zi())},250)}function Zi(){var a;const e=l.state,t=(((a=document.getElementById("open-answer-input"))==null?void 0:a.value)||"").trim().slice(0,90);if(e.playMode==="local"){if(e.gameMode==="buzzer"){_t();return}const n=l.activePlayerId;n&&e.answers[n]===void 0&&l.recordAnswer(n,t),ca();return}const s=e.players.find(n=>n.id===e.myId);if(s&&!s.eliminated&&e.answers[e.myId]===void 0&&(l.recordAnswer(e.myId,t),(C.serverAuthority||e.role==="guest")&&C.sendToServer("SUBMIT_ANSWER",{value:t,roundIndex:e.currentIndex})),e.role==="host"){const n=e.currentIndex;setTimeout(()=>{const i=l.state;i.screen==="play"&&i.phase==="question"&&i.currentIndex===n&&(C.serverAuthority?C.sendToServer("FORCE_REVEAL",{roundIndex:n}):Dt())},450)}}function _t(){var s,a,n;ve();const e=l.evaluateRound();if(!e)return;const t=l.state.playMode==="local"?(s=l.state.players[0])==null?void 0:s.id:l.state.myId;(n=(a=e.perPlayer)==null?void 0:a[t])!=null&&n.won?(m.match(),ie(34)):m.mismatch()}function Dt(){var s,a;if(l.state.phase!=="question")return;ve();const e=l.state.currentIndex,t=l.evaluateRound();t&&(C.broadcast("REVEAL_SYNC",{roundIndex:e,players:l.state.players,answers:l.state.answers,result:t}),(a=(s=t.perPlayer)==null?void 0:s[l.state.myId])!=null&&a.won?(m.match(),ie(34)):m.mismatch())}function dt(e){const t=new URL(window.location.href);return t.searchParams.delete("vip"),t.searchParams.delete("vipRoom"),t.searchParams.set("room",e),t.toString()}function zs(e){const t=new URL(window.location.href);return t.searchParams.delete("room"),t.searchParams.delete("vip"),t.searchParams.set("vipRoom",e),t.toString()}function la(){for(const e of Object.values(Ns)){const t=new Image;t.src=e.src}}function Ji(){const e=l.state,t=document.getElementById("hud-answered-count");if(t){const a=e.players.filter(n=>!n.eliminated).length||e.players.length;t.textContent=`${Object.keys(e.answers).length}/${a}`}const s=document.getElementById("waiting-roster");if(s)for(const a of e.players){const n=e.answers[a.id]!==void 0,i=s.querySelector(`[data-wait-id="${CSS.escape(a.id)}"]`);if(!i)continue;i.classList.toggle("is-answered",n);const c=i.querySelector(".wait-status");c&&(c.textContent=n?"جاوب!":"يفكر...",c.style.color=n?"var(--status-success)":"var(--text-muted)")}}li({startTimer:be,stopTimer:ve,triggerHostReveal:Dt,patchAnswerProgress:Ji,onHostSpyVote:na,onHostSpyGuess:ia,onHostSpyLeave:qi,onGuestSpyTimerStart:es,onSpyTimerStop:ge,onHostTabooAction:ta,onHostTabooSyncGuest:Ut,onGuestTabooTimerStart:ea,onTabooTimerStop:Re});let Ls="";function Qe(){const e=document.getElementById("open-answer-input"),t=e?e.value:null,s=e&&document.activeElement===e,a=s?e.selectionStart:null,n=l.state,i=m.muted;se.classList.toggle("is-home-shell",n.screen==="home");let c="";n.screen==="home"?c=xi(n,Ae):n.screen==="lobby"?c=Ai(n):n.screen==="play"?c=Oi(n,l):n.screen==="summary"&&(c=Ki(n,l));const d=n.showSettingsModal||n.showThemeModal||n.showStatsModal;if(se.innerHTML=`
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${Oa?`
          <span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة">
            <span>${Va}</span>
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
          aria-label="${i?"تشغيل الصوت":"كتم الصوت"}"
          title="${i?"تشغيل الصوت":"كتم الصوت"}"
        >
          <svg class="soundwave-svg ${i?"is-muted":""}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect class="sw-bar sw-1" x="3" y="8" width="2.6" height="8" rx="1.3" />
            <rect class="sw-bar sw-2" x="8.2" y="4" width="2.6" height="16" rx="1.3" />
            <rect class="sw-bar sw-3" x="13.4" y="6" width="2.6" height="12" rx="1.3" />
            <rect class="sw-bar sw-4" x="18.6" y="9" width="2.6" height="6" rx="1.3" />
            ${i?'<line x1="3.5" y1="3.5" x2="20.5" y2="20.5" stroke="var(--accent-crimson-hover)" stroke-width="2.4" stroke-linecap="round" />':""}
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
    ${c}
    ${d?Wi(n):""}
    ${n.showVipWheel&&n.screen==="play"?Zt(n):""}
  `,n.screen==="home"?Si({onLaunchAction(p){if(!p)return;const y=se.querySelector(`.kc-card-cta[data-action="${CSS.escape(p)}"]`);y&&y.click()}}):(vi(),n.screen==="lobby"&&Ls!=="lobby"&&$i()),Ls=n.screen,requestAnimationFrame(()=>qs(se)),t!==null){const p=document.getElementById("open-answer-input");if(p&&(p.value=t,s&&(p.focus(),typeof a=="number")))try{p.setSelectionRange(a,a)}catch{}}}l.subscribe(Qe);function zt(e){return String(e||"").replace(/[٠-٩]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[۰-۹]/g,t=>String(t.charCodeAt(0)-1776)).replace(/\D/g,"")}function Pt(){const e=Array.from(se.querySelectorAll(".bc-otp-box"));e.length&&(Ae=e.map(t=>zt(t.value).slice(0,1)).join("").slice(0,4),l.state.screen==="home"&&(l.state.roomCode=Ae),e.forEach(t=>t.classList.toggle("is-filled",!!t.value)))}se.addEventListener("input",e=>{var s,a;if((s=e.target.classList)!=null&&s.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),i=zt(e.target.value),c=Array.from(se.querySelectorAll(".bc-otp-box"));if(i.length>1){i.slice(0,4).split("").forEach((p,y)=>{c[y]&&(c[y].value=p)});const d=Math.min(3,i.length);(a=c[d])==null||a.focus()}else e.target.value=i.slice(0,1),e.target.value&&(m.tap(1),c[n+1]&&c[n+1].focus());Pt();return}const t=e.target.dataset.input;if(t){if(t==="myName")l.state.myName=e.target.value,localStorage.setItem(`${ye}name`,e.target.value);else if(t==="joinCode"){const n=zt(e.target.value).slice(0,4);e.target.value=n,Ae=n}else if(t==="localName"){const n=Number(e.target.dataset.index),i=[...l.state.localNames];i[n]=e.target.value,l.state.localNames=i,localStorage.setItem(`${ye}local_names`,JSON.stringify(i))}}});se.addEventListener("paste",e=>{var a,n,i;if(!((a=e.target.classList)!=null&&a.contains("bc-otp-box")))return;const t=zt(((n=e.clipboardData)==null?void 0:n.getData("text"))||"").slice(0,4);if(!t)return;e.preventDefault();const s=Array.from(se.querySelectorAll(".bc-otp-box"));s.forEach((c,d)=>{c.value=t[d]||""}),Pt(),(i=s[Math.min(3,t.length-1)])==null||i.focus()});se.addEventListener("keydown",e=>{var t,s,a;if((t=e.target.classList)!=null&&t.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),i=Array.from(se.querySelectorAll(".bc-otp-box"));e.key==="Backspace"&&!e.target.value&&i[n-1]?(m.tap(-1),i[n-1].value="",i[n-1].focus(),Pt()):e.key==="ArrowLeft"&&i[n-1]?(e.preventDefault(),i[n-1].focus()):e.key==="ArrowRight"&&i[n+1]?(e.preventDefault(),i[n+1].focus()):e.key==="Enter"&&(e.preventDefault(),(s=se.querySelector('[data-action="join-room"]'))==null||s.click());return}e.key==="Enter"&&e.target.dataset.input==="joinCode"&&(e.preventDefault(),(a=se.querySelector('[data-action="join-room"]'))==null||a.click())});document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const t=l.state;if(t.showSettingsModal||t.showThemeModal||t.showStatsModal)l.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(t.showDailyModal)l.setState({showDailyModal:!1});else if(t.showMostLikelyGate)l.setState({showMostLikelyGate:!1});else if(t.showTabooGate)l.setState({showTabooGate:!1});else if(t.showVipWheel)Ye(),l.setState({showVipWheel:!1,vipWheelState:{...t.vipWheelState||{},spinning:!1}});else if(t.showSpyGate)l.setState({showSpyGate:!1});else if(t.showKidsGate)l.setState({showKidsGate:!1});else if(t.showEnglishGate)l.setState({showEnglishGate:!1});else if(t.showVipGate)l.setState({showVipGate:!1,vipGateError:""});else if(t.pendingVipInvite){try{window.history.replaceState({},"",window.location.pathname)}catch{}l.setState({pendingVipInvite:"",vipGateError:""})}else t.showCustomModal&&l.setState({showCustomModal:!1})});se.addEventListener("submit",e=>{var s,a,n,i;const t=e.target.closest("form");if(t){if(e.preventDefault(),t.dataset.form==="open-answer"){const c=t.querySelector("#open-answer-input"),d=((c==null?void 0:c.value)||"").trim();if(!d){_("اكتب إجابتك أولاً","error"),c==null||c.focus();return}ra(d);return}if(t.dataset.form==="vip-enter"){const c=(((s=t.querySelector("#vip-name-input"))==null?void 0:s.value)||"").trim(),d=(((a=t.querySelector("#vip-pass-input"))==null?void 0:a.value)||"").trim();so(c,d);return}if(t.dataset.form==="vip-guest-join"){const c=(((n=t.querySelector("#vip-guest-name-input"))==null?void 0:n.value)||"").trim();ao(c);return}if(t.dataset.form==="vip-custom-q"){const c=t.querySelector("#vip-custom-q-input"),d=((c==null?void 0:c.value)||"").trim().slice(0,140);if(!d)return;const p=l.state.vipCustomQuestions||[];if(p.length>=10)return;const y=[...p,{id:`vip-cust-${Date.now()}`,type:"open",text:d,placeholder:"اكتب إجابتك بصراحة...",art:"candle"}];l.setState({vipCustomQuestions:y}),m.pop(),_(`تمت إضافة سؤالك الخاص للجلسة (${y.length}/10)`,"gold");return}if(t.dataset.form==="custom-question"){const c=(((i=t.querySelector("#custom-q-input"))==null?void 0:i.value)||"").trim();if(!c)return;const d=l.state,p=d.playMode==="online"?d.myId:"local-host",y=d.customCountByPlayer[p]||0;if(y>=3){_("وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)","error"),l.setState({showCustomModal:!1});return}const h=d.players.find(w=>w.id===d.myId),k=d.playMode==="online"?(h==null?void 0:h.name)||"عضو":"";if(l.setState({customCountByPlayer:{...d.customCountByPlayer,[p]:y+1},showCustomModal:!1}),d.playMode==="online"&&C.serverAuthority){C.sendToServer("CUSTOM_Q",{text:c,author:k});return}l.injectCustomQuestion(c,k),d.playMode==="online"&&(d.role==="host"?C.broadcast("CUSTOM_Q",{text:c,author:k}):C.sendToHost("CUSTOM_Q",{text:c,author:k})),m.pop(),_("تمت إضافة سؤالك للجولة الجاية!","gold")}}});se.addEventListener("click",async e=>{const t=e.target.closest("[data-action]");if(!t)return;const s=t.dataset.action,a=l.state;if(s==="toggle-mute")m.toggleMute(),Qe();else if(s==="open-settings-modal")m.tap(),l.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-settings-modal"||s==="close-settings-modal-bg"&&e.target===t)l.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(s==="set-settings-tab")m.tap(),l.setState({settingsTab:t.dataset.tab==="stats"?"stats":"theme"});else if(s==="open-theme-modal")m.tap(),l.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-theme-modal"||s==="close-theme-modal-bg"&&e.target===t)l.setState({showSettingsModal:!1,showThemeModal:!1});else if(s==="select-theme"){m.pop();const n=Ws(t.dataset.theme);l.setState({activeTheme:n}),_("تم تغيير مظهر شلتنا بنجاح","gold")}else if(s==="open-stats-modal")m.tap(),l.setState({showSettingsModal:!0,settingsTab:"stats"});else if(s==="close-stats-modal"||s==="close-stats-modal-bg"&&e.target===t)l.setState({showSettingsModal:!1,showStatsModal:!1});else if(s==="open-daily-modal")m.tap(),l.setState({showDailyModal:!0,errorMsg:""});else if(s==="close-daily-modal"||s==="close-daily-modal-bg"&&e.target===t)l.setState({showDailyModal:!1});else if(s==="start-daily-challenge"){m.joined();const n=re("local-0",a.myName||"بطل اليوم",0,!0);l.setState({isDaily:!0,isMostLikely:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showDailyModal:!1,playMode:"local",role:"host",myId:n.id,players:[n]}),l.startMatch(),be()}else if(s==="share-daily-result"){m.stamp();const n=a.dailyResult||Qt();if(n){const i=Xe();await vt(Wa(n,i.currentStreak||1),"تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥")}}else if(s==="open-ml-gate")m.tap(),l.setState({showMostLikelyGate:!0,errorMsg:""});else if(s==="close-ml-gate"||s==="close-ml-gate-bg"&&e.target===t)l.setState({showMostLikelyGate:!1});else if(s==="set-ml-gate-mode")m.tap(),l.setState({mlGateMode:t.dataset.mode});else if(s==="select-ml-cat")m.tap(),l.setState({mostLikelyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="start-ml-local"){m.joined();const n=Math.max(2,a.localPlayerCount||3),i=Array.from({length:n},(c,d)=>re(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));l.setState({isMostLikely:!0,isDaily:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showMostLikelyGate:!1,players:i,playMode:"local",role:"host",myId:i[0].id}),l.startMatch(),be()}else if(s==="create-ml-online")await je({isMostLikely:!0});else if(s==="open-taboo-gate")m.tap(),l.setState({showTabooGate:!0,errorMsg:""});else if(s==="close-taboo-gate"||s==="close-taboo-gate-bg"&&e.target===t)l.setState({showTabooGate:!1});else if(s==="set-taboo-gate-mode")m.tap(),l.setState({tabooGateMode:t.dataset.mode});else if(s==="select-taboo-cat")m.tap(),l.setState({tabooCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="select-taboo-duration")m.tap(),l.setState({tabooDurationSec:Number(t.dataset.seconds)||60}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="select-taboo-count"){m.tap();const n=Number(t.dataset.count)||4,i=[2,4,6,8].includes(n)?n:4;l.setState({tabooPlayerCount:i})}else if(s==="start-taboo-local"){const n=a.tabooPlayerCount||4,i=[2,4,6,8].includes(n)?n:4,c=Array.from({length:i},(d,p)=>re(`local-${p}`,a.localNames[p]||`لاعب ${p+1}`,p,p===0));l.setState({isTaboo:!0,isMostLikely:!1,isDaily:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,showTabooGate:!1,players:c,playMode:"local",role:"host",myId:c[0].id}),Cs()}else if(s==="create-taboo-online")await je({isTaboo:!0});else if(s==="start-taboo-online"||s==="taboo-replay")Cs();else if(s==="taboo-begin-turn")Yi();else if(s==="taboo-act")ta(t.dataset.kind);else if(s==="taboo-next-turn")Xi();else if(s==="buzz-claim"){const n=t.dataset.player||a.myId;a.playMode==="online"?C.sendToServer("BUZZ_CLAIM",{roundIndex:a.currentIndex}):l.claimBuzzerLocal(n)&&m.buzzer()}else if(s==="buzz-answer"){const n=t.dataset.value;a.playMode==="online"?(m.lockIn(),C.sendToServer("BUZZ_ANSWER",{value:n,roundIndex:a.currentIndex})):(m.lockIn(),l.submitBuzzerLocal(a.buzzerHolder,n).resolved?_t():(m.mismatch(),_("إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔","error")))}else if(s==="transfer-host"){if(a.role!=="host"||a.playMode!=="online")return;const n=t.dataset.player;if(!n)return;m.pop(),C.sendToServer("TRANSFER_HOST",{targetId:n})}else if(s==="select-vip-mode"){m.tap();const n=t.dataset.mode==="compat"?"compat":"classic";l.setState({vipMode:n}),a.screen==="lobby"&&a.role==="host"&&U()}else if(s==="remove-vip-custom-q"){const n=Number(t.dataset.index),i=(a.vipCustomQuestions||[]).filter((c,d)=>d!==n);l.setState({vipCustomQuestions:i}),m.tap()}else if(s==="open-vip-wheel")m.tap(),l.setState({showVipWheel:!0});else if(s==="close-vip-wheel"||s==="close-vip-wheel-bg"&&e.target===t)Ye(),l.setState({showVipWheel:!1,vipWheelState:{...a.vipWheelState||{},spinning:!1}});else if(s==="spin-vip-wheel")eo();else if(s==="install-pwa"){if(Ke){Ke.prompt();try{await Ke.userChoice}catch{}Ke=null,l.setState({canInstallPwa:!1})}}else if(s==="brand-home"&&a.screen!=="home"){if(a.screen==="play"&&!window.confirm("هل تريد الخروج من الجولة الحالية؟"))return;As()}else if(s==="set-play-mode")m.tap(),l.setState({playMode:t.dataset.mode,errorMsg:""});else if(s==="select-max-players"){m.tap();const n=Number(t.dataset.count);l.setState({maxPlayers:n}),a.screen==="lobby"&&a.role==="host"&&U()}else if(s==="select-local-count")m.tap(),l.setState({localPlayerCount:Number(t.dataset.count)});else if(s==="toggle-cat"){const n=t.dataset.cat,i=a.selectedCats.includes(n);m.tap(n==="all"?1:i?-1:1);let c=[...a.selectedCats];n==="all"?c=["all"]:(c=c.filter(d=>d!=="all"),c.includes(n)?c=c.filter(d=>d!==n):c.push(n),c.length===0&&(c=["all"])),l.setState({selectedCats:c}),a.screen==="lobby"&&a.role==="host"&&U()}else if(s==="select-game-mode"){m.tap();const n=["classic","teams","survival","buzzer"].includes(t.dataset.mode)?t.dataset.mode:"classic";l.setState({gameMode:n}),a.screen==="lobby"&&a.role==="host"&&U()}else if(s==="toggle-player-team"){if(a.role!=="host")return;m.tap(),l.togglePlayerTeam(t.dataset.player),a.screen==="lobby"&&U()}else if(s==="use-lifeline"){const n=t.dataset.kind;if(a.playMode==="online"&&C.serverAuthority){m.tap(),C.sendToServer("USE_LIFELINE",{kind:n,roundIndex:a.currentIndex});return}const i=l.activePlayerId;if(!l.useLifeline(i,n))return;if(m.lifeline(),a.playMode==="online"){if(a.role==="guest")C.sendToHost("USE_LIFELINE",{kind:n,roundIndex:a.currentIndex});else if(n==="time"){const d=a.players.find(p=>p.id===a.myId);C.broadcast("EXTEND_TIME",{roundIndex:a.currentIndex,addedSec:10,byName:(d==null?void 0:d.name)||"القائد"})}}n==="fifty"?_("50:50 — تم حذف إجابتين خاطئتين!","gold"):n==="time"?_("+10 ثوانٍ إضافية للتفكير!","gold"):n==="double"&&_("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold")}else if(s==="share-winner-card"){m.pop();const n=l.getRankedPlayers(),i=a.gameMode==="teams"&&!a.isVip?l.getTeamScores():null,c=await Ui(a,n,i);c==="downloaded"?_("تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!","gold"):c==="shared"&&_("تمت مشاركة بطاقة الفوز بنجاح!","gold")}else if(s==="open-spy-gate")m.tap(),l.setState({showSpyGate:!0,errorMsg:""});else if(s==="close-spy-gate"||s==="close-spy-gate-bg"&&e.target===t)l.setState({showSpyGate:!1});else if(s==="set-spy-gate-mode")m.tap(),l.setState({spyGateMode:t.dataset.mode});else if(s==="select-spy-cat")m.tap(),l.setState({spyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="select-spy-duration")m.tap(),l.setState({spyDurationSec:Number(t.dataset.seconds)||180}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="select-spy-count")m.tap(),l.setState({spyPlayerCount:Number(t.dataset.count)||4});else if(s==="start-spy-local"){m.joined();const n=Math.min(8,Math.max(3,a.spyPlayerCount||4)),i=Array.from({length:n},(c,d)=>re(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));l.setState({...Ue,isSpy:!0,gameMode:"classic",showSpyGate:!1,players:i,playMode:"local",role:"host",myId:i[0].id}),Ts()}else if(s==="create-spy-room")await je({isSpy:!0});else if(s==="start-spy-online")m.joined(),Es();else if(s==="spy-show-card")m.tap(),a.spyState&&l.setState({spyState:{...a.spyState,cardVisible:!0}});else if(s==="spy-next-card"){m.tap();const n=a.spyState;if(!n)return;n.revealIdx+1<a.players.length?l.setState({spyState:{...n,revealIdx:n.revealIdx+1,cardVisible:!1}}):(l.setState({spyState:{...n,phase:"discuss",cardVisible:!1,startedAt:Date.now(),timeLeft:n.durationSec||180}}),es())}else if(s==="spy-toggle-my-card")m.tap(),a.spyState&&l.setState({spyState:{...a.spyState,cardVisible:!a.spyState.cardVisible}});else if(s==="spy-start-vote")m.pop(),sa();else if(s==="spy-cast-vote")na(a.myId,t.dataset.target);else if(s==="spy-finish-vote")m.pop(),ts();else if(s==="spy-guess-word")ia(a.myId,t.dataset.word);else if(s==="spy-rematch")m.joined(),a.playMode==="local"?Ts():Es();else if(s==="select-difficulty"){m.tap();const n=["all","easy","medium","hard"].includes(t.dataset.difficulty)?t.dataset.difficulty:"all";l.setState({difficulty:n}),a.screen==="lobby"&&a.role==="host"&&U()}else if(s==="select-timer"){m.tap();const n=Number(t.dataset.seconds),i=n===0||[10,15,20,30,45].includes(n)?n:0;l.setState({customTimerSec:i}),a.screen==="lobby"&&a.role==="host"&&U()}else if(s==="select-rounds")m.tap(),l.setState({roundCount:Number(t.dataset.rounds)}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="reset-memory")m.tap(),Be.reset(),_("تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!","gold"),Qe();else if(s==="create-room")await je();else if(s==="join-room")await to();else if(s==="copy-link")m.stamp(),xs(),await vt(dt(a.roomCode),"تم نسخ رابط دعوة شلتنا!");else if(s==="copy-code")m.stamp(),xs(),await vt(a.roomCode,`تم نسخ الكود ${a.roomCode}`);else if(s==="share-whatsapp"){m.tap();const n=a.isSpy?`تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة: ${a.roomCode}
${dt(a.roomCode)}`:a.isKids?`تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة: ${a.roomCode}
${dt(a.roomCode)}`:a.isEnglish?`Join our English Trivia challenge on Shillatna! Room code: ${a.roomCode}
${dt(a.roomCode)}`:`تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة: ${a.roomCode}
${dt(a.roomCode)}`;window.open(`https://wa.me/?text=${encodeURIComponent(n)}`,"_blank","noopener")}else if(s==="start-local"){m.joined();const n=Math.max(2,a.localPlayerCount||2),i=Array.from({length:n},(c,d)=>re(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));l.setState({isKids:!1,isEnglish:!1,isVip:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,localPlayerCount:n,players:i,playMode:"local",role:"host",myId:i[0].id}),l.startMatch(),be()}else if(s==="open-kids-gate")m.tap(),l.setState({showKidsGate:!0,difficulty:"all",customTimerSec:0,errorMsg:""});else if(s==="close-kids-gate"||s==="close-kids-gate-bg"&&e.target===t)l.setState({showKidsGate:!1});else if(s==="set-kids-gate-mode")m.tap(),l.setState({kidsGateMode:t.dataset.mode});else if(s==="select-kids-cat")m.tap(),l.setState({kidsCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="select-kids-count")m.tap(),l.setState({kidsPlayerCount:Math.min(4,Math.max(1,Number(t.dataset.count)||1))});else if(s==="start-kids-local"){m.joined();const n=Math.min(4,Math.max(1,a.kidsPlayerCount||1)),i=Array.from({length:n},(c,d)=>re(`local-${d}`,a.localNames[d]||`بطل ${d+1}`,d,d===0));l.setState({...Ue,isKids:!0,gameMode:"classic",showKidsGate:!1,players:i,playMode:"local",role:"host",myId:i[0].id}),l.startMatch(),be()}else if(s==="create-kids-room")await je({isKids:!0});else if(s==="open-eng-gate")m.tap(),mt(),l.setState({showEnglishGate:!0,errorMsg:""});else if(s==="close-eng-gate"||s==="close-eng-gate-bg"&&e.target===t)l.setState({showEnglishGate:!1});else if(s==="set-eng-gate-mode")m.tap(),l.setState({engGateMode:t.dataset.mode});else if(s==="select-eng-cat")m.tap(),l.setState({engCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="start-eng-local"){if(ke)return;ke=!0,m.joined();try{await mt();const n=l.state;if(n.screen!=="home"||!n.showEnglishGate)return;const i=Math.min(4,Math.max(1,n.localPlayerCount||1)),c=Array.from({length:i},(d,p)=>re(`local-${p}`,n.localNames[p]||`Player ${p+1}`,p,p===0));l.setState({...Ue,isEnglish:!0,gameMode:"classic",showEnglishGate:!1,players:c,playMode:"local",role:"host",myId:c[0].id}),l.startMatch(),be()}finally{ke=!1}}else if(s==="create-eng-room")mt(),await je({isEnglish:!0});else if(s==="start-online"||s==="rematch"){if(ke)return;ke=!0,m.joined();try{a.isEnglish&&await mt();const n=l.state;if(n.screen==="home")return;if(s==="rematch"&&n.playMode==="online"&&n.role==="host"&&(n.spectators||[]).length>0){const d=[...n.players],p=[];for(const y of n.spectators)if(d.length<n.maxPlayers&&!d.some(h=>h.id===y.id)){const h=n.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null;d.push(re(y.id,y.name,d.length,!1,h))}else p.push(y);l.setState({players:d,spectators:p})}const i=l.state;if(i.playMode==="online"&&C.serverAuthority){const d=l.buildDeckForCurrentSettings();C.sendToServer("START_MATCH",{deck:d,players:i.players,gameMode:i.gameMode,customTimerSec:i.customTimerSec,isVip:i.isVip,isCompat:i.isVip&&i.vipMode==="compat",isKids:i.isKids,isEnglish:i.isEnglish,isMostLikely:i.isMostLikely});return}const c=l.startMatch();i.playMode==="online"&&C.broadcast("START_MATCH",{deck:c,players:l.state.players}),be()}finally{ke=!1}}else if(s==="pick-answer")ra(t.dataset.value);else if(s==="force-reveal")a.playMode==="online"&&a.role==="host"&&a.phase==="question"&&(m.tap(),C.serverAuthority?C.sendToServer("FORCE_REVEAL",{}):Dt());else if(s==="unlock-pass"){m.tap();const n=l.currentQuestion,i=l.getQuestionTime(n);l.setState({phase:"question",roundStartedAt:Date.now(),roundDurationSec:i,timeLeft:i}),be()}else if(s==="vote-open"){const n=t.dataset.target,i=a.playMode==="local"?"local-group":a.myId;if(a.playMode==="online"&&C.serverAuthority){C.sendToServer("OPEN_VOTE",{targetId:n});return}a.playMode==="online"&&a.role==="guest"?C.sendToHost("OPEN_VOTE",{targetId:n}):l.voteBestOpenAnswer(i,n)&&(m.match(),ie(22),a.playMode==="online"&&C.broadcast("OPEN_VOTE_SYNC",{openVotes:l.state.openVotes,players:l.state.players}))}else if(s==="next-round"){if(a.phase!=="reveal"||ke)return;if(ke=!0,setTimeout(()=>{ke=!1},350),m.tap(),a.playMode==="online"&&C.serverAuthority){const d=a.currentIndex+1>=a.deck.length&&l.needsTieBreaker()?l.buildTieBreakerQuestion():null;C.sendToServer("NEXT_ROUND",{tieBreakerQuestion:d});return}const{continued:n,tieBreaker:i}=l.nextRound();a.playMode==="online"&&C.broadcast("NEXT_ROUND",{tieBreakerQuestion:i||null}),n?(i&&_("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),be()):(ve(),m.fanfare(),ie(60))}else if(s==="send-reaction"){const n=Date.now();if(n-Is<650)return;Is=n;const i=t.dataset.reaction,c=a.players.find(p=>p.id===a.myId),d=a.playMode==="online"&&(c==null?void 0:c.name)||"";m.pop(),wt(i,d),a.playMode==="online"&&(a.role==="host"?C.broadcast("REACTION",{reactionId:i,senderName:d}):C.sendToHost("REACTION",{reactionId:i,senderName:d}))}else if(s==="open-custom-modal")m.tap(),l.setState({showCustomModal:!0});else if(s==="close-custom-modal"||s==="close-custom-modal-bg"&&e.target===t)l.setState({showCustomModal:!1});else if(s==="open-vip-gate")m.tap(),l.setState({showVipGate:!0,vipGateError:""});else if(s==="close-vip-gate"||s==="close-vip-gate-bg"&&e.target===t)l.setState({showVipGate:!1,vipGateError:""});else if(s==="close-vip-invite"||s==="close-vip-invite-bg"&&e.target===t){try{window.history.replaceState({},"",window.location.pathname)}catch{}l.setState({pendingVipInvite:"",vipGateError:""})}else if(s==="set-vip-gate-mode")m.tap(),l.setState({vipGateMode:t.dataset.mode,vipGateError:""});else if(s==="select-vip-vibe")m.tap(),l.setState({vipVibe:t.dataset.vibe}),a.screen==="lobby"&&a.role==="host"&&U();else if(s==="copy-vip-link")m.stamp(),await vt(zs(a.vipInviteKey),"تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!");else if(s==="share-vip-whatsapp"){m.tap();const n=`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:
${zs(a.vipInviteKey)}`;window.open(`https://wa.me/?text=${encodeURIComponent(n)}`,"_blank","noopener")}else s==="back-lobby"?(ve(),ge(),Re(),Ye(),l.setState({screen:"lobby",showVipWheel:!1}),U()):(s==="leave-room"||s==="back-home")&&As()});async function je({isKids:e=!1,isEnglish:t=!1,isSpy:s=!1,isMostLikely:a=!1,isTaboo:n=!1}={}){if(l.state.connecting)return;m.tap();const i=(l.state.myName||"").trim()||(e?"البطل":t?"Host":"القائد"),c=re("host",i,0,!0);l.setState({playMode:"online",role:"host",myId:"host",myName:i,gameMode:a||s||n?"classic":l.state.gameMode,isKids:e,isEnglish:t,isSpy:s,isMostLikely:a,isTaboo:n,isDaily:!1,isVip:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,spyState:null,tabooState:null,players:[c],connecting:!0,errorMsg:""});try{const{code:d}=await C.createRoom();l.setState({screen:"lobby",roomCode:d,connected:!0,connecting:!1}),_(s?`غرفة الجاسوس مفتوحة بالكود #${d}`:n?`غرفة الكلمة الممنوعة مفتوحة بالكود #${d}`:a?`غرفة «مين فينا؟» مفتوحة بالكود #${d}`:e?`غرفة الأطفال مفتوحة بالكود #${d}`:t?`غرفة English Trivia مفتوحة بالكود #${d}`:`غرفة شلتنا مفتوحة بالكود #${d}`,"gold")}catch(d){l.setState({isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,connecting:!1,errorMsg:d.message})}}function eo(){const e=l.state,t=e.vipWheelState||{};if(t.spinning)return;const s=Math.floor(Math.random()*$t.length),a=$t[s],n=360/$t.length,i=360-(s*n+n/2),d=Math.ceil((t.angle||0)/360)*360+1440+i+(Math.random()*16-8),p=new Set(t.usedKeys||[]),y=Ra(a.id,p);p.add(y.key);const h=e.players.length?e.players:[{name:e.myName||"أنت"}],k=h[Math.floor(Math.random()*h.length)].name,w=Number(t.angle)||0,g={spinning:!0,angle:d,targetPlayer:k,segment:a,prompt:y.text,usedKeys:[...p]};l.setState({vipWheelState:g});const r=document.querySelector(".wheel-spinner");r&&P.fromTo(r,{rotation:w},{rotation:d,duration:3.35,ease:"power3.out"}),e.playMode==="online"&&e.role==="host"&&C.broadcast("VIP_WHEEL_SPIN",g),Ye();let S=0;We=setInterval(()=>{m.wheelTick(),S+=1,S>=12&&(clearInterval(We),We=null)},240),Tt=setTimeout(()=>{if(Ye(),!l.state.showVipWheel||!l.state.isVip)return;const o={...g,spinning:!1};l.setState({vipWheelState:o}),l.state.playMode==="online"&&l.state.role==="host"&&C.broadcast("VIP_WHEEL_SPIN",o),m.match(),ie(30)},3450)}async function to(){if(l.state.connecting)return;Pt(),m.tap();const e=(l.state.myName||"").trim()||"صديق";l.setState({...Ue,playMode:"online",role:"guest",gameMode:"classic",myName:e,connecting:!0,errorMsg:""});try{const{code:t,peerId:s}=await C.joinRoom(Ae.trim());l.setState({screen:"lobby",myId:s,roomCode:t,connected:!0,connecting:!1})}catch(t){l.setState({role:"host",connecting:!1,errorMsg:t.message})}}function ra(e){const t=l.state;if(t.phase==="question"){if(m.lockIn(),t.playMode==="local"){const s=l.activePlayerId;l.recordAnswer(s,e),ca();return}if(t.answers[t.myId]===void 0){if(C.serverAuthority){if(!C.sendToServer("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){_("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}l.recordAnswer(t.myId,e);return}if(t.role==="guest"){if(!C.sendToHost("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){_("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}l.recordAnswer(t.myId,e)}else{const s=l.recordAnswer(t.myId,e);C.broadcast("ANSWER_COUNT",{roundIndex:t.currentIndex,answeredIds:Object.keys(s)}),l.allPlayersAnswered(s)&&Dt()}}}}function ca(){const e=l.state,t=l.getNextAliveLocalIndex(e.localTurnIndex+1);t>=0&&t<e.players.length?(ve(),l.setState({phase:"pass",localTurnIndex:t,fiftyEliminated:[]})):_t()}async function so(e,t){if(l.state.connecting)return;m.tap(),e&&(l.state.myName=e,localStorage.setItem(`${ye}name`,e)),l.setState({connecting:!0,vipGateError:""});let s;try{s=await ri(t)}catch(i){m.mismatch(),l.setState({connecting:!1,vipGateError:i.message});return}Ba(s.questions),la();const a=e||s.slot.label;if(localStorage.setItem(`${ye}name`,a),l.state.vipGateMode==="local"){Wt(s.hostToken),m.joined();const i=re("local-0",a,0,!0,s.slot),c=re("local-1",l.state.localNames[1]||"الشريك",1,!1);l.setState({...Ue,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:"",vipInviteKey:"",myName:a,playMode:"local",role:"host",myId:i.id,players:[i,c],connecting:!1,showVipGate:!1,vipGateError:""}),l.startMatch(),be();return}const n=re("host",a,0,!0,s.slot);l.setState({...Ue,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:s.hostToken,vipInviteKey:s.inviteKey,myName:a,playMode:"online",role:"host",myId:"host",players:[n],maxPlayers:8,connecting:!0,vipGateError:""});try{await C.createVipRoomWithKey(s.inviteKey,s.hostToken),oa(),l.setState({screen:"lobby",roomCode:"VIP",connected:!0,connecting:!1,showVipGate:!1}),_("غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!","gold")}catch(i){Wt(s.hostToken),Gs(),l.setState({isVip:!1,vipHostToken:"",vipInviteKey:"",connecting:!1,vipGateError:i.message})}}async function ao(e){if(l.state.connecting)return;m.tap();const t=e||"ضيف",s=l.state.pendingVipInvite;localStorage.setItem(`${ye}name`,t),l.setState({isVip:!0,vipInviteKey:s,myName:t,playMode:"online",role:"guest",connecting:!0,vipGateError:""});try{const a=await ci(s);It=(a==null?void 0:a.guestToken)||"",la();const n=await C.joinVipRoomByInvite(s);oa(),l.setState({screen:"lobby",myId:n.peerId,roomCode:"VIP",connected:!0,connecting:!1,pendingVipInvite:""})}catch(a){l.setState({isVip:!1,vipInviteKey:"",connecting:!1,vipGateError:a.message})}}function As(){ve(),ge(),Re(),Yt(),Ye(),It="";const e=l.state,t=e.playMode==="online"&&e.role==="host"&&!e.isVip&&e.players.length>1;e.isVip&&e.role==="host"&&e.vipHostToken&&Wt(e.vipHostToken),Gs(),C.destroy(!t,t),Ae="";try{window.history.replaceState({},"",window.location.pathname)}catch{}l.setState({screen:"home",roomCode:"",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,showDailyModal:!1,spyState:null,tabooState:null,fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",players:[],connected:!1,connecting:!1,errorMsg:"",showCustomModal:!1,showVipGate:!1,vipGateError:""})}window.addEventListener("beforeunload",()=>{C.destroy(!1)});async function vt(e,t){try{await navigator.clipboard.writeText(e),_(t,"gold")}catch{_("انسخ الكود يدوياً: "+e)}}Ae&&(l.state.roomCode=Ae);const _s=(ss.get("vipRoom")||"").trim();_s?l.state.pendingVipInvite=_s:ss.get("vip")==="1"&&(l.state.showVipGate=!0);Qe();const no=()=>{"requestIdleCallback"in window?window.requestIdleCallback(()=>ms(),{timeout:2500}):ms()};setTimeout(no,4400);
