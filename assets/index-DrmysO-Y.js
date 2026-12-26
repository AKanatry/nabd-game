import{S as ma,R as fa,a as ba,C as ga,O as va,B as $a,b as pe,W as ct,c as wa,d as ka,e as xa,f as cs,g as ds,h as Sa,i as Ma,j as ps,k as Ca,A as _s,l as Ds,T as Ta,M as Vs,s as Oe,K as Ps,E as Os,m as Ea,D as Ia,n as za,V as gt,o as La,p as Aa,q as _a,r as Rs,t as Da,u as Bs,v as us,w as Va,x as Ns,y as Pa,I as Oa,z as ht,F as Ra,G as Ba,H as Hs,J as ys}from"./game-decks-Da0BycR1.js";import{g as V}from"./vendor-gsap-DdEiTQuA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();const Gs=`${pe}daily_challenge_v1`;function It(){const e=new Date,t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function Na(){const e=new Date(Date.now()-864e5),t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function Ha(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function Ga(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function hs(e,t){const s=[...e];for(let a=s.length-1;a>0;a--){const n=Math.floor(t()*(a+1));[s[a],s[n]]=[s[n],s[a]]}return s}function Fa(e=It()){const t=[...$a.map(o=>({type:"trivia",...o})),...ma,...fa,...ba,...ga,...va].filter(o=>o.type==="trivia"&&Array.isArray(o.options)&&o.options.length===4&&o.answer),s=new Set,a=[];for(const o of t)s.has(o.id)||(s.add(o.id),a.push(o));const n=Ga(Ha(`shillatna-daily-${e}`));return hs(a,n).slice(0,10).map((o,p)=>({...o,id:`daily-${e}-${p}`,options:hs(o.options,n),wildcard:p===9?"double":null,isDaily:!0}))}function Ue(){try{const e=JSON.parse(localStorage.getItem(Gs)||"null");if(e&&typeof e=="object")return{currentStreak:Number(e.currentStreak||0),bestStreak:Number(e.bestStreak||0),lastCompleted:String(e.lastCompleted||""),results:e.results&&typeof e.results=="object"?e.results:{}}}catch{}return{currentStreak:0,bestStreak:0,lastCompleted:"",results:{}}}function Yt(){const e=Ue(),t=It();return e.results[t]||null}function ja(e,t){return Math.min(99,Math.max(8,Math.round(e/10*78+Math.min(20,t/85))))}function Ka({score:e,correctCount:t,total:s,pattern:a}){const n=Ue(),i=It(),o=Na();n.lastCompleted!==i&&(n.currentStreak=n.lastCompleted===o?n.currentStreak+1:1,n.bestStreak=Math.max(n.bestStreak,n.currentStreak),n.lastCompleted=i);const p=ja(t,e),d={dateKey:i,score:e,correctCount:t,total:s,pattern:a,percentile:p,completedAt:Date.now()};n.results[i]=d;const y=Object.keys(n.results).sort();if(y.length>30)for(const h of y.slice(0,y.length-30))delete n.results[h];try{localStorage.setItem(Gs,JSON.stringify(n))}catch{}return{state:n,entry:d}}function Wa(e,t=1){const s=(e.pattern||[]).map(a=>a?"🟩":"🟥").join("");return`🔥 تحدي اليوم في شلتنا (${e.dateKey})
${s}
النتيجة: ${e.correctCount}/${e.total} (${e.score} نقطة) — أعلى من ${e.percentile}% من اللاعبين!
سلسلة الأيام: ${t} 🔥
تحدّاني الآن: https://akanatry.github.io/nabd-game/`}const Ct=[{id:"obsidian",name:"أوبسيديان سوداوي",swatch:"#E11D48",bg:"#08080B",desc:"الطابع الليلي القرمزي الفاخر"},{id:"emerald",name:"الزمردي الملكي",swatch:"#10B981",bg:"#06110E",desc:"أخضر زمردي عميق مع لمسات ذهبية"},{id:"neon",name:"النيون الليلي",swatch:"#38BDF8",bg:"#070917",desc:"إضاءة سايبر سماوية وبنفسجية"},{id:"daylight",name:"النهاري الهادئ",swatch:"#D97706",bg:"#F6F4EF",desc:"وضع فاتح مريح للأطفال والنهار"}],Fs=`${pe}theme`;function js(){try{const e=localStorage.getItem(Fs);if(Ct.some(t=>t.id===e))return e}catch{}return"obsidian"}function Ks(e){const t=Ct.some(s=>s.id===e)?e:"obsidian";document.documentElement.dataset.theme=t;try{localStorage.setItem(Fs,t);const s=document.querySelector('meta[name="theme-color"]'),a=Ct.find(n=>n.id===t);s&&a&&s.setAttribute("content",a.bg)}catch{}return t}function Ua(){return Ks(js())}const Ws=`${pe}player_stats_v1`,He=[{id:"rookie",title:"مبتدئ الشلة",minXp:0,color:"#94A3B8"},{id:"rising",title:"نجم صاعد",minXp:250,color:"#38BDF8"},{id:"pro",title:"محترف التحدي",minXp:700,color:"#10B981"},{id:"expert",title:"خبير السهرات",minXp:1500,color:"#A855F7"},{id:"master",title:"عبقري الشلة",minXp:3e3,color:"#F59E0B"},{id:"legend",title:"أسطورة شلتنا",minXp:5500,color:"#F43F5E"}],jt=[{id:"first_win",title:"أول انتصار",desc:"حقق الفوز في أول جلسة لك",icon:"trophy"},{id:"sniper",title:"القنّاص",desc:"أجب بشكل صحيح 100% في جلسة",icon:"target"},{id:"streak_5",title:"سلسلة نارية",desc:"حقق 5 إجابات صحيحة متتالية",icon:"flame"},{id:"buzzer_ace",title:"أسرع جرس",desc:"اكسب جولة في طور الجرس السريع",icon:"bell"},{id:"survival_king",title:"الناجي الأخير",desc:"فُز في طور البقاء (3 قلوب)",icon:"heart"},{id:"daily_hero",title:"بطل اليوم",desc:"أكمل تحدي اليوم العالمي",icon:"calendar"},{id:"spy_hunter",title:"كاشف الجاسوس",desc:"العب جولة في لعبة الجاسوس",icon:"eye"},{id:"veteran",title:"عميد الشلة",desc:"العب 10 جلسات مكتملة",icon:"crown"}];function ms(){return{xp:0,matches:0,wins:0,totalCorrect:0,totalQuestions:0,bestStreak:0,bestScore:0,catCorrect:{},unlocked:[],lastUpdated:0}}function Us(){try{const e=JSON.parse(localStorage.getItem(Ws)||"null");if(e&&typeof e=="object")return{...ms(),...e}}catch{}return ms()}function Ya(e){try{localStorage.setItem(Ws,JSON.stringify({...e,lastUpdated:Date.now()}))}catch{}}function Qa(e=0){let t=He[0],s=He[1]||null;for(let n=0;n<He.length;n++)e>=He[n].minXp&&(t=He[n],s=He[n+1]||null);const a=s?Math.min(100,Math.round((e-t.minXp)/(s.minXp-t.minXp)*100)):100;return{current:t,next:s,progress:a}}function Xa(e={}){let t=null,s=0;for(const[a,n]of Object.entries(e))n>s&&(s=n,t=a);return t}function Qt({won:e=!1,score:t=0,correctCount:s=0,totalQuestions:a=0,bestStreak:n=0,gameMode:i="classic",isDaily:o=!1,isSpy:p=!1,history:d=[],myId:y=""}){var S,r;const h=Us();h.matches+=1,e&&(h.wins+=1),h.totalCorrect+=Math.max(0,s),h.totalQuestions+=Math.max(0,a),h.bestStreak=Math.max(h.bestStreak,n||0),h.bestScore=Math.max(h.bestScore,t||0);const v=(e?120:50)+s*20+(o?60:0);if(h.xp+=v,Array.isArray(d))for(const I of d)I!=null&&I.cat&&((r=(S=I==null?void 0:I.perPlayer)==null?void 0:S[y])!=null&&r.won)&&(h.catCorrect[I.cat]=(h.catCorrect[I.cat]||0)+1);const x=new Set(h.unlocked||[]),b=[],c=I=>{if(!x.has(I)){x.add(I);const D=jt.find(z=>z.id===I);D&&b.push(D)}};return e&&c("first_win"),a>=5&&s===a&&c("sniper"),h.bestStreak>=5&&c("streak_5"),i==="buzzer"&&s>=1&&c("buzzer_ace"),i==="survival"&&e&&c("survival_king"),o&&c("daily_hero"),p&&c("spy_hunter"),h.matches>=10&&c("veteran"),h.unlocked=[...x],Ya(h),{stats:h,earnedXp:v,newlyUnlocked:b}}const fs=["#F43F5E","#F59E0B","#10B981","#38BDF8","#A855F7","#FB7185","#FACC15","#2DD4BF","#818CF8","#FB923C"],qa={trivia:15,who:14,poll:15,open:35};function oe(e,t,s,a=!1,n=null){return{id:e,name:(t||(n==null?void 0:n.label)||`لاعب ${s+1}`).trim().slice(0,18),color:(n==null?void 0:n.color)||fs[s%fs.length],isHost:a,team:s%2===0?"red":"gold",hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},vipSlotId:(n==null?void 0:n.id)||null,vipLabel:(n==null?void 0:n.label)||null,score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0}}function Za(e){const t=["أحمد","سارة","خالد","نور","فهد","ريم","عمر","ليان"];try{const s=JSON.parse(localStorage.getItem(`${pe}local_names`)||"[]");if(Array.isArray(s)&&s.length)return Array.from({length:e},(a,n)=>s[n]||t[n]||`لاعب ${n+1}`)}catch{}return Array.from({length:e},(s,a)=>t[a]||`لاعب ${a+1}`)}function Ja(){return{screen:"home",playMode:"online",role:"host",myId:"host",roomCode:"",connected:!1,connecting:!1,errorMsg:"",myName:localStorage.getItem(`${pe}name`)||"",maxPlayers:6,localPlayerCount:3,localNames:Za(8),selectedCats:["all"],gameMode:"classic",difficulty:"all",customTimerSec:0,roundCount:10,isMostLikely:!1,mostLikelyCat:"ml_all",showMostLikelyGate:!1,mlGateMode:"local",isTaboo:!1,tabooCat:"tb_all",tabooDurationSec:60,tabooPlayerCount:4,showTabooGate:!1,tabooGateMode:"local",tabooState:null,isDaily:!1,dailyResult:null,showDailyModal:!1,isSpy:!1,spyCat:"spy_all",spyDurationSec:180,spyPlayerCount:4,showSpyGate:!1,spyGateMode:"local",spyState:null,isKids:!1,kidsCat:"kids_all",kidsPlayerCount:1,showKidsGate:!1,kidsGateMode:"local",isEnglish:!1,engCat:"en_all",showEnglishGate:!1,engGateMode:"local",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,vipWheelState:{spinning:!1,angle:0,targetPlayer:null,segment:null,prompt:"",usedKeys:[]},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",vipVibe:"vip_all",showVipGate:!1,vipGateError:"",vipGateMode:"online",isSpectator:!1,spectators:[],players:[],deck:[],currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:0,roundDurationSec:15,timeLeft:15,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,showCustomModal:!1,showSettingsModal:!1,settingsTab:"theme",showThemeModal:!1,showStatsModal:!1,activeTheme:js(),canInstallPwa:!1}}class en{constructor(){this.state=Ja(),this.listeners=new Set}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}setState(t){this.state={...this.state,...t};for(const s of this.listeners)s(this.state)}get currentQuestion(){return this.state.deck[this.state.currentIndex]||null}get activePlayerId(){var t;return this.state.playMode==="local"?((t=this.state.players[this.state.localTurnIndex])==null?void 0:t.id)||null:this.state.myId}getQuestionTime(t){var s;return t?this.state.customTimerSec>0?t.type==="open"?Math.max(this.state.customTimerSec,25):this.state.customTimerSec:this.state.gameMode==="buzzer"&&t.type==="trivia"?16:this.state.isKids||t.cat==="kids"?22:this.state.isEnglish||t.cat==="english"?18:t.wildcard&&((s=ct[t.wildcard])!=null&&s.timeOverride)?ct[t.wildcard].timeOverride:qa[t.type]||15:this.state.customTimerSec||15}getOptionsForQuestion(t){return t?t.type==="who"?this.state.players.map(s=>({id:s.id,label:s.name})):(t.options||[]).map(s=>({id:s,label:s})):[]}resolveLabel(t,s){if(s==null||s==="")return"لم يجب";if(t.type==="who"){const a=this.state.players.find(n=>n.id===s);return a?a.name:String(s)}return String(s)}getRankedPlayers(){const t=this.state.gameMode==="survival"&&!this.state.isVip;return[...this.state.players].sort((s,a)=>t&&!!s.eliminated!=!!a.eliminated?s.eliminated?1:-1:a.score-s.score||(t?(a.hearts||0)-(s.hearts||0):0)||a.bestStreak-s.bestStreak)}getTeamScores(){let t=0,s=0;for(const a of this.state.players)a.team==="gold"?s+=a.score||0:t+=a.score||0;return{red:t,gold:s}}togglePlayerTeam(t){const s=this.state.players.map(a=>a.id===t?{...a,team:a.team==="gold"?"red":"gold"}:a);return this.setState({players:s}),s}getNextAliveLocalIndex(t=0){var s;for(let a=t;a<this.state.players.length;a++)if(!((s=this.state.players[a])!=null&&s.eliminated))return a;return-1}useLifeline(t,s){const a=this.currentQuestion,n=this.state.players.find(o=>o.id===t);if(!a||!n||n.eliminated||this.state.phase!=="question"||!n.lifelines||!n.lifelines[s])return null;const i=()=>this.state.players.map(o=>o.id===t?{...o,lifelines:{...o.lifelines,[s]:!1}}:o);if(s==="fifty"){if(a.type!=="trivia"||!Array.isArray(a.options)||a.options.length<4||this.state.fiftyEliminated.length>0)return null;const d=[...a.options.filter(y=>y!==a.answer)].sort(()=>Math.random()-.5).slice(0,2);return this.setState({players:i(),fiftyEliminated:d}),{kind:"fifty",eliminated:d}}return s==="time"?(this.setState({players:i(),roundDurationSec:this.state.roundDurationSec+10,timeLeft:this.state.timeLeft+10}),{kind:"time",addedSec:10}):s==="double"?this.state.personalDoubles[t]?null:(this.setState({players:i(),personalDoubles:{...this.state.personalDoubles,[t]:!0}}),{kind:"double"}):null}buildDeckForCurrentSettings(){if(this.state.isDaily)return Fa();if(this.state.isMostLikely)return wa(this.state.mostLikelyCat,this.state.roundCount);if(this.state.isVip){let t=this.state.vipMode==="compat"?ka(this.state.roundCount):xa(this.state.vipVibe,this.state.roundCount,this.state.players.length);const s=Array.isArray(this.state.vipCustomQuestions)?this.state.vipCustomQuestions:[];if(s.length>0&&this.state.vipMode!=="compat"){const a=[...t];for(const n of s){const i=Math.floor(Math.random()*(a.length+1));a.splice(i,0,{...n,cat:"vip",art:n.art||"candle"})}t=a.slice(0,Math.max(this.state.roundCount,s.length))}return t}return this.state.isKids?cs(this.state.kidsCat,this.state.roundCount,this.state.difficulty):this.state.isEnglish?ds(this.state.engCat,this.state.roundCount,this.state.difficulty):this.state.gameMode==="buzzer"?Sa(this.state.roundCount,this.state.difficulty,Ma(),this.state.selectedCats):ps(this.state.selectedCats,this.state.roundCount,this.state.difficulty,this.state.players.length)}startMatch(t=null){const s=t||this.buildDeckForCurrentSettings(),a=this.state.players.map((o,p)=>({...o,team:o.team||(p%2===0?"red":"gold"),hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0})),n=s[0],i=this.getQuestionTime(n);return this.setState({screen:"play",players:a,deck:s,currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:Date.now(),roundDurationSec:i,timeLeft:i,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,errorMsg:""}),s}claimBuzzerLocal(t){const s=this.state;return s.phase!=="question"||s.gameMode!=="buzzer"||s.buzzerHolder||(s.buzzerLockedOut||[]).includes(t)||!s.players.find(n=>n.id===t&&!n.eliminated)?!1:(this.setState({buzzerHolder:t,buzzerDeadline:Date.now()+7e3}),!0)}submitBuzzerLocal(t,s){const a=this.state,n=this.currentQuestion;if(!n||a.phase!=="question"||a.buzzerHolder!==t)return{resolved:!1,correct:!1};const i=Math.max(250,Date.now()-(a.roundStartedAt||Date.now())),o={...a.answers,[t]:{value:s,timeMs:i}};if(s&&s===n.answer)return this.setState({answers:o,buzzerWinner:t,buzzerHolder:null,buzzerDeadline:0}),{resolved:!0,correct:!0};const p={...a.buzzerPenalties,[t]:(a.buzzerPenalties[t]||0)+50},d=[...new Set([...a.buzzerLockedOut||[],t])],h=a.players.filter(v=>!v.eliminated).map(v=>v.id).every(v=>d.includes(v));return this.setState({answers:o,buzzerPenalties:p,buzzerLockedOut:d,buzzerHolder:null,buzzerDeadline:0}),{resolved:h,correct:!1}}recordAnswer(t,s,{silent:a=!1}={}){if(this.state.answers[t]!==void 0)return this.state.answers;const n=Math.max(250,Date.now()-(this.state.roundStartedAt||Date.now())),i={...this.state.answers,[t]:{value:s,timeMs:n}};return a?this.state={...this.state,answers:i}:this.setState({answers:i}),i}allPlayersAnswered(t=this.state.answers){const s=this.state.players.filter(a=>!a.eliminated);return s.length>0&&s.every(a=>t[a.id]!==void 0)}evaluateRound(){var S;const t=this.currentQuestion;if(!t)return null;const s=this.state.answers,a=t.wildcard&&ct[t.wildcard]?ct[t.wildcard].multiplier:1,n=Math.max(5e3,(this.state.roundDurationSec||this.getQuestionTime(t))*1e3),i=this.state.gameMode==="survival"&&!this.state.isVip,o=this.state.gameMode==="buzzer"&&t.type==="trivia",p=!!(t.isCompat||this.state.isVip&&this.state.vipMode==="compat");let d=null,y="";const h={};let v=!1;if(t.type==="trivia")if(d=t.answer,o&&this.state.buzzerWinner){const r=this.state.players.find(I=>I.id===this.state.buzzerWinner);y=`🔔 ${(r==null?void 0:r.name)||"بطل الجرس"} خطف الإجابة: ${t.answer}`}else y=`الإجابة الصحيحة: ${t.answer}`;else if(t.type==="who"||t.type==="poll"){for(const z of this.state.players){if(z.eliminated)continue;const g=(S=s[z.id])==null?void 0:S.value;g&&(h[g]=(h[g]||0)+1)}const r=Object.values(h),I=r.length?Math.max(...r):0,D=Object.keys(h).filter(z=>h[z]===I&&I>0);if(d=D,p){const z=Object.values(s).map(g=>g==null?void 0:g.value).filter(Boolean);v=z.length>=2&&new Set(z).size===1,y=v?`✨ تطابقت إجابتكما بالكامل! (${z[0]})`:"اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!"}else D.length===1?y=t.type==="who"?`الأغلبية اختارت: ${this.resolveLabel(t,D[0])}`:`إجماع الشلة: ${D[0]}`:D.length>1?y="تعادل في تصويت الشلة!":y="لم يصوّت أحد في الوقت!"}else y="صراحة الشلة — صوّتوا لأقوى إجابة!";const x={},b=this.state.players.map(r=>{var le;if(r.eliminated)return x[r.id]={value:"",label:"مُقصى (مشاهد)",won:!1,earned:0,penalty:0,lostHeart:!1,eliminated:!0},r;const I=s[r.id],D=(I==null?void 0:I.value)??"";let z=!1,g=0,$=r.spotlightCount||0,w=!1;if(t.type==="trivia"){if(o){if(z=this.state.buzzerWinner===r.id,z){const ge=Math.max(0,1-((I==null?void 0:I.timeMs)||n)/n);g=Math.round((220+Math.round(ge*80))*a)}}else if(z=D===t.answer,z){const ge=Math.max(0,1-(I.timeMs||n)/n),G=Math.round(ge*50),Se=r.streak+1,Me=Se>=2?25*(Se-1):0;g=Math.round((100+G+Me)*a),n-(I.timeMs||0)<=2500&&(w=!0)}}else t.type==="who"||t.type==="poll"?p?(z=v&&!!D,z&&(g=120)):(z=Array.isArray(d)&&d.includes(D),z&&(g=Math.round(100*a)),t.type==="who"&&Array.isArray(d)&&d.includes(r.id)&&($+=1)):(z=!!D,z&&(g=50));const M=o&&((le=this.state.buzzerPenalties)==null?void 0:le[r.id])||0,L=this.state.personalDoubles[r.id]?2:1;g>0&&L>1&&(g*=L);let H=r.hearts??3,T=!1,B=!1;i&&t.type==="trivia"&&!z&&(H=Math.max(0,H-1),T=!0,H===0&&(B=!0));const ne=z?r.streak+1:0,ze=Math.max(0,(r.score||0)+g-M);return x[r.id]={value:D,label:this.resolveLabel(t,D),won:z,earned:g,penalty:M,doubled:L>1&&g>0,lostHeart:T,eliminated:B},{...r,hearts:H,eliminated:B,score:ze,streak:ne,bestStreak:Math.max(r.bestStreak||0,ne),correctCount:(r.correctCount||0)+(t.type==="trivia"&&z?1:0),clutchCount:(r.clutchCount||0)+(w?1:0),totalSpeedMs:(r.totalSpeedMs||0)+(z&&(I!=null&&I.timeMs)?I.timeMs:0),speedSamples:(r.speedSamples||0)+(z&&(I!=null&&I.timeMs)?1:0),spotlightCount:$}}),c={question:t.text,type:t.type,cat:t.cat,wildcard:t.wildcard,winningKey:d,tally:h,compatMatched:v,headline:y,perPlayer:x};return this.setState({phase:"reveal",players:b,buzzerHolder:null,buzzerDeadline:0,lastRoundResult:c,history:[...this.state.history,c]}),c}voteBestOpenAnswer(t,s){if(this.state.openVotes[t]||t===s)return!1;const a=this.state.players.map(n=>n.id===s?{...n,score:n.score+60,spotlightCount:n.spotlightCount+1}:n);return this.setState({openVotes:{...this.state.openVotes,[t]:s},players:a}),!0}injectCustomQuestion(t,s){const a=t.trim().slice(0,140);if(!a)return null;const n={id:`custom-${Date.now()}`,cat:"party",type:"open",text:a,placeholder:"اكتب ردك الصريح...",author:s||"",wildcard:null},i=[...this.state.deck],o=Math.min(this.state.currentIndex+1,i.length);return i.splice(o,0,n),this.setState({deck:i,showCustomModal:!1}),n}recordMatchCompletion(){var d,y;const t=this.state;if(t.statsRecorded||t.isSpectator)return null;const s=this.getRankedPlayers(),a=t.playMode==="local"?(d=t.players[0])==null?void 0:d.id:t.myId,n=t.players.find(h=>h.id===a)||s[0];if(!n)return null;let i=null;if(t.isDaily){const h=t.history.map(x=>{var b,c;return!!((c=(b=x==null?void 0:x.perPlayer)==null?void 0:b[a])!=null&&c.won)}),v=Ka({score:n.score||0,correctCount:n.correctCount||0,total:t.history.length||10,pattern:h});i={...v.entry,streak:v.state.currentStreak}}const o=((y=s[0])==null?void 0:y.id)===n.id,p=Qt({won:o,score:n.score||0,correctCount:n.correctCount||0,totalQuestions:t.history.length,bestStreak:n.bestStreak||0,gameMode:t.gameMode,isDaily:t.isDaily,isSpy:t.isSpy,history:t.history,myId:a});return this.state={...this.state,statsRecorded:!0,dailyResult:i||t.dailyResult,lastMatchRewards:p},p}needsTieBreaker(){if(this.state.isVip||this.state.isDaily||this.state.isMostLikely||this.state.players.length<2||this.state.tieBreakersUsed>=2)return!1;if(this.state.gameMode==="teams"){const{red:s,gold:a}=this.getTeamScores();return s===a}const t=this.getRankedPlayers();if(t.length<2)return!1;if(this.state.gameMode==="survival"){const s=t.filter(a=>!a.eliminated);return s.length<=1?!1:s[0].score===s[1].score&&s[0].hearts===s[1].hearts}return t[0].score===t[1].score}buildTieBreakerQuestion(){const s=(this.state.isKids?cs(this.state.kidsCat,1,this.state.difficulty):this.state.isEnglish?ds(this.state.engCat,1,this.state.difficulty):ps(this.state.selectedCats,1,this.state.difficulty,1))[0];return s?{...s,id:`tb-${Date.now()}-${s.id}`,wildcard:"lightning",isTieBreaker:!0}:null}nextRound(t=null){if(this.state.gameMode==="survival"&&!this.state.isVip&&this.state.players.length>=2&&this.state.players.filter(v=>!v.eliminated).length<=1)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};let a=this.state.deck,n=this.state.tieBreakersUsed,i=null;const o=this.state.currentIndex+1;if(t&&o>=a.length)a=[...a,t],n+=1,i=t;else if(o>=a.length&&this.needsTieBreaker()){const h=this.buildTieBreakerQuestion();h&&(a=[...a,h],n+=1,i=h)}if(o>=a.length)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};const p=a[o],d=this.getQuestionTime(p),y=this.getNextAliveLocalIndex(0);return this.setState({deck:a,tieBreakersUsed:n,currentIndex:o,phase:"question",localTurnIndex:y>=0?y:0,roundStartedAt:Date.now(),roundDurationSec:d,timeLeft:d,answers:{},openVotes:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},lastRoundResult:null}),{continued:!0,tieBreaker:i}}}const l=new en,tn=2e4,sn=1e4,an=8;function nn(){return String(Math.floor(1e3+Math.random()*9e3))}function mt(e){const t=typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(6))).map(s=>s.toString(16).padStart(2,"0")).join(""):Math.random().toString(36).slice(2,12);return`${e}-${t}`}function on(){return typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(8))).map(e=>e.toString(16).padStart(2,"0")).join(""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}class ln{constructor(){this.ws=null,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0,this.guests=new Set,this.handlers={onHostGuestJoin:()=>{},onHostGuestLeave:()=>{},onGuestConnected:()=>{},onGuestDisconnected:()=>{},onReconnecting:()=>{},onReconnected:()=>{},onMessage:()=>{},onError:()=>{}},this._pingTimer=null,this._reconnectTimer=null,this._reconnectAttempts=0,this._intentionalClose=!1,this._outbox=[],this._boundWakeup=()=>this._handleWakeup(),typeof document<"u"&&document.addEventListener("visibilitychange",this._boundWakeup),typeof window<"u"&&window.addEventListener("online",this._boundWakeup)}setHandlers(t){this.handlers={...this.handlers,...t}}_clearTimers(){clearInterval(this._pingTimer),clearTimeout(this._reconnectTimer),this._pingTimer=null,this._reconnectTimer=null}_startHeartbeat(){clearInterval(this._pingTimer),this._pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send("PING")}catch{}},tn)}_stampEnvelope(t){return t._sys==="CLOSE_ROOM"||t._sys==="LEAVE"||t._sys==="LEAVE_KEEP_ROOM"?JSON.stringify(t):(this._seq+=1,JSON.stringify({...t,_seq:this._seq,_nonce:on()}))}_flushOutbox(){if(!this.ws||this.ws.readyState!==WebSocket.OPEN||!this._outbox.length)return;const t=this._outbox.splice(0,this._outbox.length);for(const s of t)try{this.ws.send(this._stampEnvelope(s))}catch{this._outbox.unshift(s);break}}_handleWakeup(){if(!(typeof document<"u"&&document.visibilityState==="hidden")&&!(this._intentionalClose||!this.roomKey||!this.role)){if(this.ws&&this.ws.readyState===WebSocket.OPEN){try{this.ws.send("PING")}catch{}return}(!this.ws||this.ws.readyState===WebSocket.CLOSED)&&(clearTimeout(this._reconnectTimer),this._reconnectTimer=null,this._attemptReconnect())}}_buildUrl(t){const s=new URLSearchParams({roomKey:this.roomKey,role:this.role,peerId:this.myPeerId,create:t?"1":"0",isVip:this.isVip?"1":"0"});return this.isVip&&this.role==="host"&&this.vipHostToken&&s.set("hostToken",this.vipHostToken),!t&&this._sessionKey&&s.set("sessionKey",this._sessionKey),`${Ca}?${s.toString()}`}_openSocket(t){return new Promise((s,a)=>{let n=!1,i=null;const o=new WebSocket(this._buildUrl(t));this.ws=o,i=setTimeout(()=>{if(!n){n=!0;try{o.close(1e3,"TIMEOUT")}catch{}a(new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"))}},sn),o.addEventListener("open",()=>{this._seq=0,this._startHeartbeat()}),o.addEventListener("message",p=>{if(typeof p.data!="string"||p.data==="PONG")return;let d;try{d=JSON.parse(p.data)}catch{return}if(!(!d||typeof d!="object")){if(d._sys==="HOST_READY"){this.serverAuthority=!!d.serverAuthority,d.sessionKey&&(this._sessionKey=String(d.sessionKey)),n||(n=!0,clearTimeout(i),s({peerId:this.myPeerId})),Array.isArray(d.guestIds)&&(this.guests=new Set(d.guestIds)),this._flushOutbox();return}if(d._sys==="GUEST_READY"){this.serverAuthority=!!d.serverAuthority,d.sessionKey&&(this._sessionKey=String(d.sessionKey)),n||(n=!0,clearTimeout(i),s({peerId:this.myPeerId})),this._flushOutbox(),this.handlers.onGuestConnected(this.myPeerId);return}if(d._sys==="GUEST_JOIN"&&d.peerId){this.guests.add(d.peerId),this.handlers.onHostGuestJoin(d.peerId);return}if(d._sys==="GUEST_LEAVE"&&d.peerId){const y=d.intentional!==!1;y&&this.guests.delete(d.peerId),this.handlers.onHostGuestLeave(d.peerId,y);return}d.type&&this.handlers.onMessage({type:d.type,data:d.data},d.from||"host")}}),o.addEventListener("close",p=>{if(clearTimeout(i),this.ws===o&&(clearInterval(this._pingTimer),this._pingTimer=null),!n){if(n=!0,p.code===4009){const d=new Error("CODE_IN_USE");d.code=4009,a(d);return}if(p.code===4010){a(new Error("الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة"));return}if(p.code===4004){a(new Error(this.isVip?"رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة":"الغرفة غير موجودة أو أُغلقت — تأكد من الكود"));return}a(new Error("تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً"));return}if(!(this._intentionalClose||this.ws!==o)){if(p.code===4e3||p.code===4003||p.code===4004||p.code===4002){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&p.code!==4003?this.handlers.onGuestDisconnected("أُغلقت الغرفة من قِبل قائد الغرفة"):this.role==="host"&&this.handlers.onError(new Error(p.code===4002?"تم فتح الغرفة من جلسة أخرى":"انتهت جلسة الغرفة على الخادم"));return}this._scheduleReconnect()}}),o.addEventListener("error",()=>{})})}_scheduleReconnect(){if(this._intentionalClose||!this.roomKey||!this.role||this._reconnectTimer)return;if(this._reconnectAttempts>=an){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected("انقطع الاتصال بالغرفة — تحقق من الإنترنت"):this.handlers.onError(new Error("انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت"));return}const t=Math.min(5e3,600*Math.pow(1.6,this._reconnectAttempts));this._reconnectAttempts+=1,this._reconnectAttempts===1&&this.handlers.onReconnecting(),this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=null,this._attemptReconnect()},t)}async _attemptReconnect(){var t,s;if(!(this._intentionalClose||!this.roomKey||!this.role))try{await this._openSocket(!1),this._reconnectAttempts=0,this.handlers.onReconnected()}catch(a){if((t=a==null?void 0:a.message)!=null&&t.includes("غير موجودة")||(s=a==null?void 0:a.message)!=null&&s.includes("أغلق")){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&this.handlers.onGuestDisconnected(a.message);return}this._scheduleReconnect()}}destroy(t=!0,s=!1){if(this._intentionalClose=!0,this._clearTimers(),this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.role==="host"&&s&&!this.isVip?this.ws.send(JSON.stringify({_sys:"LEAVE_KEEP_ROOM"})):this.role==="host"&&t?this.ws.send(JSON.stringify({_sys:"CLOSE_ROOM"})):this.role==="guest"&&this.ws.send(JSON.stringify({_sys:"LEAVE"}))}catch{}if(this.ws){try{this.ws.close(1e3,"CLIENT_LEAVE")}catch{}this.ws=null}this.guests.clear(),this._outbox=[],this._reconnectAttempts=0,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0}async createRoom(t=5){this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!1,this.myPeerId=mt("host");for(let s=0;s<=t;s++){const a=nn();this.roomCode=a,this.roomKey=`pub-${a}`;try{return await this._openSocket(!0),{code:a,peerId:this.myPeerId}}catch(n){if((n==null?void 0:n.code)===4009&&s<t)continue;throw this.destroy(!1),n}}throw this.destroy(!1),new Error("تعذر إنشاء غرفة جديدة — حاول مجدداً")}async joinRoom(t){const a=String(t||"").replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[۰-۹]/g,n=>String(n.charCodeAt(0)-1776)).replace(/\D/g,"").slice(0,4);if(a.length!==4)throw new Error("أدخل كود الغرفة المكون من 4 أرقام");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!1,this.roomCode=a,this.roomKey=`pub-${a}`,this.myPeerId=mt("g");try{return await this._openSocket(!1),{code:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async createVipRoomWithKey(t,s=""){const a=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!a)throw new Error("مفتاح غرفة كبار الشخصيات غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!0,this.vipHostToken=String(s||""),this.roomCode="VIP",this.roomKey=`vip-${a}`,this.myPeerId=mt("vhost");try{return await this._openSocket(!0),{inviteKey:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async joinVipRoomByInvite(t){const s=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!s)throw new Error("رابط الدعوة غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!0,this.roomCode="VIP",this.roomKey=`vip-${s}`,this.myPeerId=mt("vg");try{return await this._openSocket(!1),{inviteKey:s,peerId:this.myPeerId}}catch(a){throw this.destroy(!1),a}}_sendRaw(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(this._stampEnvelope(t)),!0}catch{}return!this._intentionalClose&&this.roomKey&&this._outbox.length<30?(this._outbox.push(t),!0):!1}sendToServer(t,s={}){return this._sendRaw({type:t,data:s})}sendToHost(t,s={}){return this._sendRaw({type:t,data:s})}sendToGuest(t,s,a={}){return this._sendRaw({to:t,type:s,data:a})}broadcast(t,s={},a=null){const n=a?{exclude:a,type:t,data:s}:{type:t,data:s};return this._sendRaw(n)}kickGuest(t,s="الغرفة ممتلئة حالياً"){this.guests.delete(t),this._sendRaw({_sys:"KICK",to:t,reason:s})}}const C=new ln,bs=`${pe}muted`;function Z(e,t=.04){return e*(1+(Math.random()*2-1)*t)}class rn{constructor(){this.ctx=null,this.masterFilter=null,this.masterComp=null,this.masterGain=null,this.noiseBuf=null,this.muted=localStorage.getItem(bs)==="1",this._urgentStep=0,this._lastUrgentTs=0}ensureBus(t=!1){if(this.muted&&!t)return null;try{if(!this.ctx){const s=window.AudioContext||window.webkitAudioContext;if(!s)return null;const a=new s,n=a.createBiquadFilter();n.type="lowpass",n.frequency.value=2200,n.Q.value=.65;const i=a.createDynamicsCompressor();i.threshold.value=-18,i.knee.value=18,i.ratio.value=3.5,i.attack.value=.008,i.release.value=.16;const o=a.createGain();o.gain.value=this.muted?1e-4:1,n.connect(i),i.connect(o),o.connect(a.destination);const p=Math.floor(a.sampleRate*1),d=a.createBuffer(1,p,a.sampleRate),y=d.getChannelData(0);let h=0,v=0,x=0;for(let b=0;b<p;b++){const c=Math.random()*2-1;h=.997*h+c*.029,v=.985*v+c*.032,x=.95*x+c*.048,y[b]=Math.max(-1,Math.min(1,(h+v+x+c*.18)*1.8))}this.ctx=a,this.masterFilter=n,this.masterComp=i,this.masterGain=o,this.noiseBuf=d}return this.ctx.state==="closed"?null:(!this.muted&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx)}catch{return null}}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(bs,this.muted?"1":"0")}catch{}try{if(this.ctx&&this.masterGain&&this.ctx.state!=="closed"){const t=this.ctx.currentTime,s=this.masterGain.gain;s.cancelScheduledValues(t),s.setValueAtTime(Math.max(1e-4,s.value),t),s.linearRampToValueAtTime(this.muted?1e-4:1,t+.05)}}catch{}return this.muted||setTimeout(()=>this.tap(1),55),this.muted}_tone({freq:t=440,endFreq:s=null,duration:a=.12,type:n="sine",gain:i=.11,attack:o=.008,delay:p=0,cutoff:d=null}){try{const y=this.ensureBus();if(!y||!this.masterFilter)return;const h=y.currentTime+p,v=y.createOscillator(),x=y.createGain();if(v.type=n,v.frequency.setValueAtTime(Math.max(24,t),h),s!==null&&v.frequency.exponentialRampToValueAtTime(Math.max(24,s),h+a),x.gain.setValueAtTime(1e-4,h),x.gain.linearRampToValueAtTime(Math.max(2e-4,i),h+Math.min(o,a*.4)),x.gain.exponentialRampToValueAtTime(1e-4,h+a),d){const b=y.createBiquadFilter();b.type="lowpass",b.frequency.setValueAtTime(d,h),v.connect(b),b.connect(x)}else v.connect(x);x.connect(this.masterFilter),v.start(h),v.stop(h+a+.025)}catch{}}_noise({duration:t=.03,gain:s=.09,filterType:a="bandpass",freq:n=1200,endFreq:i=null,q:o=1.6,attack:p=.003,delay:d=0}){try{const y=this.ensureBus();if(!y||!this.masterFilter||!this.noiseBuf)return;const h=y.currentTime+d,v=y.createBufferSource();v.buffer=this.noiseBuf;const x=y.createBiquadFilter();x.type=a,x.frequency.setValueAtTime(Math.max(60,n),h),i!==null&&x.frequency.exponentialRampToValueAtTime(Math.max(60,i),h+t),x.Q.value=o;const b=y.createGain();b.gain.setValueAtTime(1e-4,h),b.gain.linearRampToValueAtTime(Math.max(2e-4,s),h+Math.min(p,t*.4)),b.gain.exponentialRampToValueAtTime(1e-4,h+t),v.connect(x),x.connect(b),b.connect(this.masterFilter);const c=Math.random()*Math.max(0,.92-t);v.start(h,c,t+.02)}catch{}}_marimbaNote(t,{gain:s=.22,duration:a=.34,delay:n=0}={}){this._tone({freq:t,duration:a,type:"sine",gain:s,attack:.007,delay:n}),this._tone({freq:t*2,duration:Math.min(.065,a*.25),type:"triangle",gain:s*.24,attack:.003,delay:n})}_whoosh({duration:t=.19,gain:s=.095,startFreq:a=280,endFreq:n=1400,delay:i=0}={}){this._noise({duration:t,gain:s,filterType:"bandpass",freq:a,endFreq:n,q:1.35,attack:t*.45,delay:i})}carouselTick(){this._noise({duration:.024,gain:.085,filterType:"bandpass",freq:Z(1180,.04),endFreq:Z(760,.04),q:1.9,attack:.002}),this._tone({freq:Z(165,.04),endFreq:Z(84,.04),duration:.027,type:"sine",gain:.105,attack:.002})}tap(t=0){if(t>0){this._tone({freq:Z(255,.04),endFreq:Z(335,.04),duration:.056,type:"sine",gain:.12,attack:.004}),this._noise({duration:.016,gain:.06,freq:Z(1050,.04),q:1.8});return}if(t<0){this._tone({freq:Z(250,.04),endFreq:Z(168,.04),duration:.058,type:"sine",gain:.105,attack:.004});return}this._tone({freq:Z(275,.04),endFreq:Z(145,.04),duration:.048,type:"sine",gain:.115,attack:.003}),this._noise({duration:.015,gain:.065,freq:Z(960,.04),q:1.7})}stamp(){this._noise({duration:.022,gain:.085,freq:920,endFreq:540,q:1.5}),this._tone({freq:185,endFreq:95,duration:.038,type:"sine",gain:.11,attack:.003}),this._marimbaNote(880,{gain:.11,duration:.19,delay:.02}),this._marimbaNote(1318.5,{gain:.075,duration:.22,delay:.045})}pop(){this._tone({freq:Z(310,.04),endFreq:Z(510,.04),duration:.068,type:"sine",gain:.11,attack:.005})}wheelTick(){this.carouselTick()}lockIn(){this._tone({freq:293.66,endFreq:392,duration:.07,type:"sine",gain:.14,attack:.005}),this._marimbaNote(523.25,{gain:.17,duration:.15,delay:.045})}tick(t=!1){if(t){this.heartbeat();return}this._noise({duration:.018,gain:.075,freq:Z(1420,.03),q:2.2}),this._tone({freq:Z(320,.03),endFreq:190,duration:.03,type:"sine",gain:.08,attack:.002})}heartbeat(){const t=Date.now();this._urgentStep=t-this._lastUrgentTs>2200?0:Math.min(4,this._urgentStep+1),this._lastUrgentTs=t;const s=1+this._urgentStep*.07;this._tone({freq:102*s,endFreq:60,duration:.12,type:"sine",gain:Math.min(.24,.17*s),attack:.008,cutoff:320}),this._noise({duration:.02,gain:Math.min(.12,.085*s),freq:1520,q:2.4,attack:.002}),this._tone({freq:460*s,endFreq:280,duration:.032,type:"triangle",gain:.08,attack:.003})}buzzer(){this._tone({freq:168,endFreq:96,duration:.09,type:"sine",gain:.24,attack:.004}),this._marimbaNote(587.33,{gain:.24,duration:.18,delay:.01}),this._marimbaNote(880,{gain:.22,duration:.26,delay:.06})}lifeline(){[523.25,587.33,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:.17,duration:.24,delay:a*.048})})}match(){[523.25,659.25,783.99,1046.5].forEach((s,a)=>{this._marimbaNote(s,{gain:a===0?.24:.2,duration:.34+a*.04,delay:a*.052})})}mismatch(){this._tone({freq:154,endFreq:92,duration:.15,type:"sine",gain:.25,attack:.008,cutoff:420}),this._tone({freq:118,endFreq:74,duration:.19,type:"sine",gain:.21,attack:.01,delay:.085,cutoff:340}),this._noise({duration:.035,gain:.07,filterType:"lowpass",freq:380,q:.8})}joined(){this._whoosh({duration:.17,gain:.09,startFreq:300,endFreq:1350}),this._marimbaNote(587.33,{gain:.21,duration:.28,delay:.065}),this._marimbaNote(880,{gain:.23,duration:.38,delay:.135})}fanfare(){this._whoosh({duration:.24,gain:.11,startFreq:240,endFreq:1650});const t=[523.25,659.25,783.99,987.77,1174.66];t.forEach((s,a)=>{this._marimbaNote(s,{gain:a===t.length-1?.24:.2,duration:.42+a*.06,delay:.09+a*.068})}),this._tone({freq:261.63,duration:.65,type:"sine",gain:.14,attack:.03,delay:.14})}}const m=new rn;/**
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
 */const kn=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sn=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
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
 */const Vn=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pn=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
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
 */const ai=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],ni={flame:Tn,sparkles:Wn,trophy:Qn,users:qn,smartphone:jn,landmark:zn,moon:An,globe:En,award:pn,film:Cn,cpu:wn,compass:vn,brain:hn,zap:ai,crown:kn,copy:$n,check:bn,share:Nn,volumeOn:Zn,volumeOff:Jn,arrowLeft:cn,clock:gn,replay:Pn,plus:Dn,send:Rn,wifi:ti,wifiOff:ei,lock:Ln,eye:Mn,skull:Fn,target:Un,smile:Kn,close:si,refresh:Vn,heart:In,shield:Hn,download:Sn,scissors:On,bell:yn,palette:_n,chart:fn,calendar:mn,wheel:xn,ban:un,skip:Gn,thumbsUp:Yn,userCheck:Xn,swap:dn,settings:Bn};function u(e,t=18,s=2.1,a=""){const n=ni[e];if(!n)return"";const i=n.map(([o,p])=>{const d=Object.entries(p).map(([y,h])=>`${y}="${h}"`).join(" ");return`<${o} ${d} />`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" class="${a}" aria-hidden="true">${i}</svg>`}const ut=[{id:"fire",label:"نار",icon:"flame",color:"#F43F5E"},{id:"laugh",label:"هههه",icon:"smile",color:"#38BDF8"},{id:"crown",label:"أسطورة",icon:"crown",color:"#FBBF24"},{id:"target",label:"بالصميم",icon:"target",color:"#10B981"},{id:"skull",label:"قوية",icon:"skull",color:"#A855F7"},{id:"clap",label:"كفو",icon:"thumbsUp",color:"#FB923C"}];let it=[],ft=null;function _(e,t="default"){const s=document.getElementById("toast-root");if(!s)return;const a=document.createElement("div");a.className=`toast ${t==="gold"?"is-gold":""} ${t==="error"?"is-error":""}`,a.innerHTML=`<span>${f(e)}</span>`,s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",a.style.transition="opacity 200ms, transform 200ms",setTimeout(()=>a.remove(),220)},2600)}function vt(e,t=""){const s=document.getElementById("reactions-layer"),a=ut.find(i=>i.id===e);if(!s||!a)return;const n=document.createElement("div");n.className="floating-reaction",n.style.left=`${16+Math.random()*68}%`,n.style.borderColor=a.color,n.innerHTML=`
    <span style="color:${a.color};display:grid;place-items:center">${u(a.icon,17,2.3)}</span>
    <span>${f(t?`${t}: ${a.label}`:a.label)}</span>
  `,s.appendChild(n),setTimeout(()=>n.remove(),1850)}function ae(e=44){if(document.documentElement.dataset.reducedMotion==="true")return;const t=document.getElementById("fx-canvas");if(!t)return;const s=t.getContext("2d"),a=Math.min(window.devicePixelRatio||1,2);t.width=window.innerWidth*a,t.height=window.innerHeight*a,s.setTransform(a,0,0,a,0,0);const n=["#F43F5E","#FBBF24","#10B981","#F4F4F7","#A855F7"],i=window.innerWidth/2,o=window.innerHeight*.34;for(let p=0;p<e;p++){const d=Math.PI*2*p/e+(Math.random()-.5)*.45,y=2.8+Math.random()*5.6;it.push({x:i,y:o,vx:Math.cos(d)*y,vy:Math.sin(d)*y-2.6,size:4+Math.random()*5,color:n[p%n.length],life:1,decay:.015+Math.random()*.012,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*.2})}if(!ft){const p=()=>{s.clearRect(0,0,window.innerWidth,window.innerHeight),it=it.filter(d=>d.life>.02);for(const d of it)d.x+=d.vx,d.y+=d.vy,d.vy+=.14,d.rot+=d.vrot,d.life-=d.decay,s.save(),s.globalAlpha=Math.max(0,d.life),s.translate(d.x,d.y),s.rotate(d.rot),s.fillStyle=d.color,s.fillRect(-d.size/2,-d.size/2,d.size,d.size*.6),s.restore();it.length>0?ft=requestAnimationFrame(p):(s.clearRect(0,0,window.innerWidth,window.innerHeight),ft=null)};ft=requestAnimationFrame(p)}}function f(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function xe(e,t="#F43F5E"){return/^#[0-9a-fA-F]{6}$/.test(String(e||""))?e:t}const ot=new Map,ii=/^#[0-9a-fA-F]{6}$/,Ys=new Set(["trivia","who","poll","open"]),oi=new Set(["candle","key","rain","silhouettes","flame","mask"]);function E(e,t){return String(e??"").replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,t)}function N(e,t=0,s=0,a=1e6){const n=Number(e);return Number.isFinite(n)?Math.max(s,Math.min(a,Math.round(n))):t}function Ie(e,t=[]){return Array.isArray(e)?e.slice(0,12).map((s,a)=>{var n,i,o;return{id:E((s==null?void 0:s.id)||`p-${a}`,48),name:E((s==null?void 0:s.name)||`لاعب ${a+1}`,18)||`لاعب ${a+1}`,color:ii.test(String((s==null?void 0:s.color)||""))?s.color:"#F43F5E",isHost:!!(s!=null&&s.isHost),team:(s==null?void 0:s.team)==="gold"?"gold":"red",hearts:N(s==null?void 0:s.hearts,3,0,5),eliminated:!!(s!=null&&s.eliminated),lifelines:{fifty:((n=s==null?void 0:s.lifelines)==null?void 0:n.fifty)!==!1,time:((i=s==null?void 0:s.lifelines)==null?void 0:i.time)!==!1,double:((o=s==null?void 0:s.lifelines)==null?void 0:o.double)!==!1},vipSlotId:s!=null&&s.vipSlotId?E(s.vipSlotId,24):null,vipLabel:s!=null&&s.vipLabel?E(s.vipLabel,28):null,score:N(s==null?void 0:s.score,0,0,1e6),streak:N(s==null?void 0:s.streak,0,0,200),bestStreak:N(s==null?void 0:s.bestStreak,0,0,200),correctCount:N(s==null?void 0:s.correctCount,0,0,200),clutchCount:N(s==null?void 0:s.clutchCount,0,0,200),totalSpeedMs:N(s==null?void 0:s.totalSpeedMs,0,0,1e7),speedSamples:N(s==null?void 0:s.speedSamples,0,0,200),spotlightCount:N(s==null?void 0:s.spotlightCount,0,0,200)}}):t}function Qs(e,t=0){return{id:E((e==null?void 0:e.id)||`q-${t}`,48),cat:E((e==null?void 0:e.cat)||"general",24),kidsCat:e!=null&&e.kidsCat?E(e.kidsCat,24):void 0,engCat:e!=null&&e.engCat?E(e.engCat,24):void 0,mlCat:e!=null&&e.mlCat?E(e.mlCat,24):void 0,vibe:e!=null&&e.vibe?E(e.vibe,24):void 0,diff:["easy","medium","hard"].includes(e==null?void 0:e.diff)?e.diff:void 0,type:Ys.has(e==null?void 0:e.type)?e.type:"trivia",text:E((e==null?void 0:e.text)||"",260),answer:(e==null?void 0:e.answer)!==void 0?E(e.answer,140):void 0,options:Array.isArray(e==null?void 0:e.options)?e.options.slice(0,8).map(s=>E(s,140)):void 0,placeholder:e!=null&&e.placeholder?E(e.placeholder,80):void 0,author:e!=null&&e.author?E(e.author,24):void 0,art:oi.has(e==null?void 0:e.art)?e.art:void 0,artDesc:e!=null&&e.artDesc?E(e.artDesc,160):void 0,wildcard:(e==null?void 0:e.wildcard)==="double"||(e==null?void 0:e.wildcard)==="lightning"?e.wildcard:null,isTieBreaker:!!(e!=null&&e.isTieBreaker),isCompat:!!(e!=null&&e.isCompat)}}function gs(e){return Array.isArray(e)?e.slice(0,32).map((t,s)=>Qs(t,s)):[]}function vs(e){if(!e||typeof e!="object")return null;const t={};if(e.perPlayer&&typeof e.perPlayer=="object")for(const[a,n]of Object.entries(e.perPlayer).slice(0,16))t[E(a,48)]={value:E((n==null?void 0:n.value)??"",140),label:E((n==null?void 0:n.label)??"لم يجب",140),won:!!(n!=null&&n.won),earned:N(n==null?void 0:n.earned,0,0,1e4),penalty:N(n==null?void 0:n.penalty,0,0,1e4),doubled:!!(n!=null&&n.doubled),lostHeart:!!(n!=null&&n.lostHeart),eliminated:!!(n!=null&&n.eliminated)};const s={};if(e.tally&&typeof e.tally=="object")for(const[a,n]of Object.entries(e.tally).slice(0,16))s[E(a,140)]=N(n,0,0,50);return{question:E(e.question||"",260),type:Ys.has(e.type)?e.type:"trivia",cat:E(e.cat||"",24),wildcard:e.wildcard==="double"||e.wildcard==="lightning"?e.wildcard:null,tally:s,compatMatched:!!e.compatMatched,headline:E(e.headline||"",180),perPlayer:t}}function K(){const e=l.state;C.broadcast("LOBBY_SYNC",{players:e.players,spectators:e.spectators||[],selectedCats:e.selectedCats,gameMode:e.gameMode,difficulty:e.difficulty,customTimerSec:e.customTimerSec,vipVibe:e.vipVibe,vipMode:e.vipMode,isVip:e.isVip,isKids:e.isKids,kidsCat:e.kidsCat,isEnglish:e.isEnglish,engCat:e.engCat,isMostLikely:e.isMostLikely,mostLikelyCat:e.mostLikelyCat,isTaboo:e.isTaboo,tabooCat:e.tabooCat,tabooDurationSec:e.tabooDurationSec,isSpy:e.isSpy,spyCat:e.spyCat,spyDurationSec:e.spyDurationSec,roundCount:e.roundCount,maxPlayers:e.maxPlayers})}function li({startTimer:e,stopTimer:t,triggerHostReveal:s,patchAnswerProgress:a,onHostSpyVote:n,onHostSpyGuess:i,onHostSpyLeave:o,onGuestSpyTimerStart:p,onSpyTimerStop:d,onHostTabooAction:y,onHostTabooSyncGuest:h,onGuestTabooTimerStart:v,onTabooTimerStop:x}){C.setHandlers({onHostGuestJoin(b){m.joined()},onHostGuestLeave(b,c=!0){const S=l.state;if((S.spectators||[]).some(z=>z.id===b)){const z=(S.spectators||[]).filter(g=>g.id!==b);l.setState({spectators:z}),S.screen==="lobby"&&K();return}const I=S.players.find(z=>z.id===b);if(S.screen!=="lobby"&&!c){I&&_(`انقطع اتصال ${I.name} مؤقتاً — بانتظار عودته تلقائياً...`,"gold");return}ot.delete(b);const D=S.players.filter(z=>z.id!==b);if(l.setState({players:D}),S.screen==="lobby"&&K(),I&&_(`خرج ${I.name} من الغرفة`,"error"),S.isSpy&&S.screen==="play"){typeof o=="function"&&o(b);return}S.screen==="play"&&S.phase==="question"&&D.length>0&&l.allPlayersAnswered()&&s()},onGuestConnected(b){m.joined();const c=l.state;l.setState({role:"guest",myId:b,connected:!0,connecting:!1,errorMsg:""}),C.sendToHost("JOIN_HELLO",{id:b,name:E(c.myName||"ضيف",18),inviteKey:c.isVip?c.vipInviteKey:""}),c.screen==="home"&&_(c.isVip?"تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!":"تم الاتصال بغرفة شلتنا!","gold")},onGuestDisconnected(b){t(),l.state.playMode==="online"&&l.state.screen!=="home"&&(l.setState({connected:!1}),_(b||"انقطع الاتصال بالغرفة","error"))},onReconnecting(){l.state.playMode==="online"&&l.state.screen!=="home"&&(l.setState({connected:!1}),_("انقطع الإنترنت لحظياً — جاري إعادة الاتصال تلقائياً...","gold"))},onReconnected(){const b=l.state;b.playMode==="online"&&b.screen!=="home"&&(l.setState({connected:!0}),b.role==="host"&&b.screen==="lobby"&&K(),_("تمت إعادة الاتصال بالغرفة بنجاح!","gold"))},onMessage({type:b,data:c},S){var I,D,z;if(!c||typeof c!="object")return;const r=l.state;if(r.role==="host"&&S!=="server"){if(b==="JOIN_HELLO"){const w=r.players.some(T=>T.id===S);if(r.screen!=="lobby"){if(w){if(r.isSpy&&r.spyState){const G=r.spyState,Se=(G.spyIds||[]).includes(S),Me=G.phase==="discuss"?Math.floor((Date.now()-(G.startedAt||Date.now()))/1e3):0,Ze=Math.max(0,(G.durationSec||180)-Me);C.sendToGuest(S,"SPY_ROLE",{isSpy:Se,word:Se?"":G.secretWord,categoryLabel:G.categoryLabel,starterQuestion:G.starterQuestion,durationSec:Ze,players:r.players}),G.phase!=="discuss"&&C.sendToGuest(S,"SPY_STATE",{phase:G.phase,votes:G.votes||{},spyIds:G.phase==="spy_guess"||G.phase==="result"?G.spyIds:[],guessOptions:G.phase==="spy_guess"?G.guessOptions:[],secretWord:G.phase==="result"?G.secretWord:"",winner:G.winner,resultHeadline:G.resultHeadline});return}if(r.isTaboo&&r.tabooState){typeof h=="function"&&h(S,!1);return}const le=Math.floor((Date.now()-(r.roundStartedAt||Date.now()))/1e3),ge=Math.max(0,(r.roundDurationSec||15)-le);C.sendToGuest(S,"REJOIN_SYNC",{screen:r.screen,phase:r.phase,gameMode:r.gameMode,isVip:r.isVip,vipMode:r.vipMode,isKids:r.isKids,kidsCat:r.kidsCat,isEnglish:r.isEnglish,engCat:r.engCat,isMostLikely:r.isMostLikely,mostLikelyCat:r.mostLikelyCat,isSpy:r.isSpy,spyCat:r.spyCat,difficulty:r.difficulty,customTimerSec:r.customTimerSec,players:r.players,deck:r.deck,currentIndex:r.currentIndex,answers:r.phase==="reveal"?r.answers:Object.fromEntries(Object.keys(r.answers).map(G=>[G,{value:G===S?r.answers[G].value:"__locked__",timeMs:0}])),openVotes:r.openVotes,buzzerHolder:r.buzzerHolder,buzzerLockedOut:r.buzzerLockedOut,buzzerDeadline:r.buzzerDeadline,buzzerPenalties:r.buzzerPenalties,lastRoundResult:r.lastRoundResult,remainingSec:ge,roundDurationSec:r.roundDurationSec});return}if(r.isVip&&!!!(r.vipInviteKey&&c.inviteKey===r.vipInviteKey)){C.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const T=E(c.name||"متفرّج",18)||"متفرّج",B=[...(r.spectators||[]).filter(le=>le.id!==S),{id:S,name:T}];if(l.setState({spectators:B}),r.isTaboo&&r.tabooState){typeof h=="function"&&h(S,!0),_(`انضم ${T} كمتفرّج في الجمهور 👁️`,"gold");return}const ne=Math.floor((Date.now()-(r.roundStartedAt||Date.now()))/1e3),ze=Math.max(0,(r.roundDurationSec||15)-ne);C.sendToGuest(S,"REJOIN_SYNC",{isSpectator:!0,spectators:B,screen:r.screen,phase:r.phase,gameMode:r.gameMode,isVip:r.isVip,vipMode:r.vipMode,isKids:r.isKids,kidsCat:r.kidsCat,isEnglish:r.isEnglish,engCat:r.engCat,isMostLikely:r.isMostLikely,mostLikelyCat:r.mostLikelyCat,isSpy:r.isSpy,spyCat:r.spyCat,difficulty:r.difficulty,customTimerSec:r.customTimerSec,players:r.players,deck:r.deck,currentIndex:r.currentIndex,answers:r.phase==="reveal"?r.answers:{},openVotes:r.openVotes,buzzerHolder:r.buzzerHolder,buzzerLockedOut:r.buzzerLockedOut,buzzerDeadline:r.buzzerDeadline,buzzerPenalties:r.buzzerPenalties,lastRoundResult:r.lastRoundResult,remainingSec:ze,roundDurationSec:r.roundDurationSec}),_(`انضم ${T} كمتفرّج في الجمهور 👁️`,"gold");return}if(r.isVip&&!!!(r.vipInviteKey&&c.inviteKey===r.vipInviteKey)){C.kickGuest(S,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const M=E(c.name||"ضيف",18)||"ضيف";if(!w&&r.players.length>=r.maxPlayers){const T=[...(r.spectators||[]).filter(B=>B.id!==S),{id:S,name:M}];l.setState({spectators:T}),C.sendToGuest(S,"SPECTATOR_MODE",{isSpectator:!0}),K(),_(`الغرفة ممتلئة — انضم ${M} كمتفرّج 👁️`,"gold");return}const L=r.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null,H=w?r.players.map(T=>T.id===S?{...T,name:M}:T):[...r.players,oe(S,M,r.players.length,!1,L)];l.setState({players:H,connected:H.length>1}),K(),w||_(`انضم ${M} (${H.length}/${r.maxPlayers})`,"gold");return}const g=(r.spectators||[]).find(w=>w.id===S);if(b==="REACTION"&&g){const w=Date.now();if(w-(ot.get(S)||0)<700)return;ot.set(S,w);const M=String(c.reactionId||"");m.pop(),vt(M,`${g.name} (جمهور)`),C.broadcast("REACTION",{reactionId:M,senderName:`${g.name} (جمهور)`},S);return}const $=r.players.find(w=>w.id===S);if(!$)return;if(b==="TABOO_ACTION"&&r.isTaboo&&r.screen==="play"&&r.tabooState){const w=E(c.kind||"",16),M=r.tabooState,L=S===M.describerId,H=$.team!==M.activeTeam;(w==="fault"&&(L||H)||(w==="correct"||w==="skip")&&L)&&typeof y=="function"&&y(w);return}if(b==="SUBMIT_ANSWER"&&r.screen==="play"&&r.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex||r.answers[S]!==void 0)return;const w=l.currentQuestion;if(!w)return;let M="";if(w.type==="open")M=E(c.value,90);else{const H=String(c.value??""),T=new Set(l.getOptionsForQuestion(w).map(B=>B.id));M=H===""?"":T.has(H)?H:""}const L=l.recordAnswer(S,M,{silent:!0});m.tap(),C.broadcast("ANSWER_COUNT",{roundIndex:r.currentIndex,answeredIds:Object.keys(L)}),l.allPlayersAnswered(L)?s():typeof a=="function"&&a();return}if(b==="OPEN_VOTE"&&r.screen==="play"&&r.phase==="reveal"){const w=String(c.targetId||"");if(!r.players.some(L=>L.id===w&&L.id!==S))return;l.voteBestOpenAnswer(S,w)&&(m.match(),C.broadcast("OPEN_VOTE_SYNC",{openVotes:l.state.openVotes,players:l.state.players}));return}if(b==="CUSTOM_Q"&&r.screen==="play"){const w=r.customCountByPlayer[S]||0;if(w>=3)return;const M=E(c.text,140);if(!M)return;l.setState({customCountByPlayer:{...r.customCountByPlayer,[S]:w+1}}),l.injectCustomQuestion(M,$.name),C.broadcast("CUSTOM_Q",{text:M,author:$.name},S),m.pop(),_(`${$.name} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}if(b==="USE_LIFELINE"&&r.screen==="play"&&r.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const w=c.kind;if(!["fifty","time","double"].includes(w)||$.eliminated||!((I=$.lifelines)!=null&&I[w]))return;const M=r.players.map(L=>L.id===S?{...L,lifelines:{...L.lifelines,[w]:!1}}:L);if(w==="double")l.state={...l.state,players:M,personalDoubles:{...r.personalDoubles,[S]:!0}},_(`${$.name} فعّل بطاقة التدبيل ×2!`,"gold");else if(w==="time"){const H=(r.roundDurationSec||15)+10,T=(r.timeLeft||0)+10;l.state={...l.state,players:M,roundDurationSec:H,timeLeft:T};const B=document.getElementById("hud-timer-value");B&&(B.textContent=`${T}ث`),C.broadcast("EXTEND_TIME",{roundIndex:r.currentIndex,addedSec:10,byName:$.name},S),_(`${$.name} مدّد وقت الجولة +10ث!`,"gold")}else l.state={...l.state,players:M};return}if(b==="SPY_VOTE"&&r.isSpy&&r.screen==="play"){typeof n=="function"&&n(S,E(c.targetId||"",48));return}if(b==="SPY_GUESS"&&r.isSpy&&r.screen==="play"){typeof i=="function"&&i(S,E(c.word||"",80));return}if(b==="REACTION"){const w=Date.now();if(w-(ot.get(S)||0)<700)return;ot.set(S,w);const M=String(c.reactionId||"");m.pop(),vt(M,$.name),C.broadcast("REACTION",{reactionId:M,senderName:$.name},S);return}return}if(b==="KICKED"){C.destroy(),l.setState({screen:"home",isVip:!1,vipInviteKey:"",connected:!1,connecting:!1,errorMsg:E(c.reason,120)||"تعذر الدخول للغرفة"});return}if(b==="SPECTATOR_MODE"){l.setState({isSpectator:!!c.isSpectator}),c.isSpectator&&_("انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)","gold");return}if(b==="HOST_MIGRATED"){const g=E(c.newHostId||"",48);if(!g)return;const $=g===r.myId||g===C.myPeerId;$?C.role="host":r.role==="host"&&(C.role="guest");const w=r.players.map(L=>({...L,isHost:L.id===g})),M=((D=w.find(L=>L.id===g))==null?void 0:D.name)||"قائد جديد";l.setState({role:$?"host":"guest",players:w}),m.joined(),_($?"أصبحت أنت قائد الغرفة الآن! 👑":`انتقلت قيادة الغرفة إلى ${M} 👑`,"gold");return}if(b==="BUZZ_LOCKED"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const g=E(c.holderId||"",48),$=E(c.holderName||"",18),w=Array.isArray(c.lockedOut)?c.lockedOut.map(M=>E(M,48)):r.buzzerLockedOut;m.buzzer(),l.setState({buzzerHolder:g,buzzerLockedOut:w,buzzerDeadline:Number(c.deadline)||Date.now()+7e3}),_(g===r.myId?"🔔 الجرس لك! أجب خلال 7 ثوانٍ!":`🔔 ${$} ضغط الجرس أولاً!`,"gold");return}if(b==="BUZZ_REOPEN"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const g=Array.isArray(c.lockedOut)?c.lockedOut.map($=>E($,48)):[];m.mismatch(),l.setState({buzzerHolder:null,buzzerDeadline:0,buzzerLockedOut:g,buzzerPenalties:c.penalties&&typeof c.penalties=="object"?c.penalties:r.buzzerPenalties}),_("إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔","error");return}if(b==="TABOO_SYNC"){const g=N(c.turnDurationSec,60,20,180),$=["ready","turn","turn_end","done"].includes(c.phase)?c.phase:"ready";$!=="turn"&&typeof x=="function"&&x(),l.setState({screen:"play",isTaboo:!0,isSpectator:typeof c.isSpectator=="boolean"?c.isSpectator:r.isSpectator,players:Ie(c.players,r.players),tabooState:{phase:$,roundNum:N(c.roundNum,1,1,20),totalRounds:N(c.totalRounds,4,1,20),activeTeam:c.activeTeam==="gold"?"gold":"red",describerId:E(c.describerId||"",48),describerName:E(c.describerName||"",18),redScore:N(c.redScore,0,0,500),goldScore:N(c.goldScore,0,0,500),turnHits:N(c.turnHits,0,0,100),turnFaults:N(c.turnFaults,0,0,100),turnSkips:N(c.turnSkips,0,0,100),turnDurationSec:g,turnStartedAt:Number(c.turnStartedAt)||Date.now(),timeLeft:N(c.timeLeft,g,0,g),cards:c.card?[c.card]:[],cardIndex:0,canSeeCard:!!c.canSeeCard,isDescriber:!!c.isDescriber}}),$==="turn"&&typeof v=="function"&&v(),$==="done"&&(m.fanfare(),ae(55));return}if(b==="VIP_WHEEL_SPIN"){m.wheelTick(),l.setState({showVipWheel:!0,vipWheelState:{...r.vipWheelState,spinning:!!c.spinning,angle:Number(c.angle)||0,targetPlayer:c.targetPlayer?E(c.targetPlayer,18):null,segment:c.segment||null,prompt:E(c.prompt||"",240)}});return}if(b==="LOBBY_SYNC"){typeof d=="function"&&d(),typeof x=="function"&&x(),t();const g=Ie(c.players,r.players),$=g.some(w=>w.id===r.myId);l.setState({screen:r.screen==="summary"||r.screen==="play"?"lobby":r.screen,players:g,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map(w=>({id:E((w==null?void 0:w.id)||"",48),name:E((w==null?void 0:w.name)||"متفرّج",18)})):r.spectators,isSpectator:$?!1:r.isSpectator,selectedCats:Array.isArray(c.selectedCats)?c.selectedCats.slice(0,15).map(w=>E(w,24)):r.selectedCats,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:r.difficulty,customTimerSec:N(c.customTimerSec,r.customTimerSec,0,60),vipVibe:E(c.vipVibe||r.vipVibe,24),vipMode:c.vipMode==="compat"?"compat":"classic",isVip:typeof c.isVip=="boolean"?c.isVip:r.isVip,isKids:typeof c.isKids=="boolean"?c.isKids:r.isKids,kidsCat:E(c.kidsCat||r.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:r.isEnglish,engCat:E(c.engCat||r.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:r.isMostLikely,mostLikelyCat:E(c.mostLikelyCat||r.mostLikelyCat,24),isTaboo:typeof c.isTaboo=="boolean"?c.isTaboo:r.isTaboo,tabooCat:E(c.tabooCat||r.tabooCat,24),tabooDurationSec:N(c.tabooDurationSec,r.tabooDurationSec,30,120),isSpy:typeof c.isSpy=="boolean"?c.isSpy:r.isSpy,spyCat:E(c.spyCat||r.spyCat,24),spyDurationSec:N(c.spyDurationSec,r.spyDurationSec,60,600),roundCount:N(c.roundCount,r.roundCount,5,25),maxPlayers:N(c.maxPlayers,r.maxPlayers,1,10),connected:!0});return}if(b==="REJOIN_SYNC"){const g=["lobby","play","summary"].includes(c.screen)?c.screen:"play",$=["question","reveal"].includes(c.phase)?c.phase:"question",w=N(c.roundDurationSec,15,5,60),M=N(c.remainingSec,w,0,w);l.setState({isSpectator:!!c.isSpectator,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map(L=>({id:E((L==null?void 0:L.id)||"",48),name:E((L==null?void 0:L.name)||"متفرّج",18)})):r.spectators,screen:g,phase:$,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,isVip:typeof c.isVip=="boolean"?c.isVip:r.isVip,vipMode:c.vipMode==="compat"?"compat":"classic",isKids:typeof c.isKids=="boolean"?c.isKids:r.isKids,kidsCat:E(c.kidsCat||r.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:r.isEnglish,engCat:E(c.engCat||r.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:r.isMostLikely,mostLikelyCat:E(c.mostLikelyCat||r.mostLikelyCat,24),isSpy:typeof c.isSpy=="boolean"?c.isSpy:r.isSpy,spyCat:E(c.spyCat||r.spyCat,24),difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:r.difficulty,customTimerSec:N(c.customTimerSec,r.customTimerSec,0,60),players:Ie(c.players,r.players),deck:Array.isArray(c.deck)?gs(c.deck):r.deck,currentIndex:N(c.currentIndex,r.currentIndex,0,32),answers:c.answers&&typeof c.answers=="object"?c.answers:{},openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:{},buzzerHolder:c.buzzerHolder?E(c.buzzerHolder,48):null,buzzerLockedOut:Array.isArray(c.buzzerLockedOut)?c.buzzerLockedOut.map(L=>E(L,48)):[],buzzerDeadline:Number(c.buzzerDeadline)||0,buzzerPenalties:c.buzzerPenalties&&typeof c.buzzerPenalties=="object"?c.buzzerPenalties:{},lastRoundResult:vs(c.lastRoundResult),roundStartedAt:Date.now()-(w-M)*1e3,roundDurationSec:w,timeLeft:M,connected:!0}),c.isSpectator&&_("انضممت في وضع الجمهور — مشاهدة وتفاعل حي 👁️","gold"),g==="play"&&$==="question"?e():t();return}if(b==="SPY_ROLE"){m.joined();const g=N(c.durationSec,180,5,600);l.setState({screen:"play",isSpy:!0,isSpectator:typeof c.isSpectator=="boolean"?c.isSpectator:r.isSpectator,players:Ie(c.players,r.players),spyState:{phase:"discuss",categoryLabel:E(c.categoryLabel||"",40),starterQuestion:E(c.starterQuestion||"",160),myIsSpy:!!c.isSpy,myWord:c.isSpy?"":E(c.word||"",60),cardVisible:!1,durationSec:g,startedAt:Date.now(),timeLeft:g,votes:{},spyIds:[],guessOptions:[],secretWord:"",winner:null,resultHeadline:""}}),typeof p=="function"&&p();return}if(b==="SPY_STATE"){const g=r.spyState||{},$=["discuss","vote","spy_guess","result"].includes(c.phase)?c.phase:g.phase;$!=="discuss"&&typeof d=="function"&&d();const w={};if(c.votes&&typeof c.votes=="object")for(const[M,L]of Object.entries(c.votes).slice(0,14))w[E(M,48)]=E(L,48);l.setState({spyState:{...g,phase:$,votes:w,spyIds:Array.isArray(c.spyIds)?c.spyIds.slice(0,4).map(M=>E(M,48)):g.spyIds||[],guessOptions:Array.isArray(c.guessOptions)?c.guessOptions.slice(0,8).map(M=>E(M,60)):g.guessOptions||[],secretWord:$==="result"?E(c.secretWord||"",60):"",winner:["crew","spy"].includes(c.winner)?c.winner:null,resultHeadline:E(c.resultHeadline||"",160)}}),$==="result"?(m.match(),ae(50)):($==="vote"||$==="spy_guess")&&m.pop();return}if(b==="START_MATCH"){m.joined();const g=Ie(c.players,r.players),$=!g.some(w=>w.id===r.myId);l.setState({players:g,isSpectator:$,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,customTimerSec:N(c.customTimerSec,r.customTimerSec,0,60)}),l.startMatch(gs(c.deck)),e();return}if(b==="LIFELINE_RESULT"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const g=String(c.kind||""),$=E(c.playerId||"",48),w=r.players.map(M=>M.id===$?{...M,lifelines:{...M.lifelines,[g]:!1}}:M);if(g==="fifty"&&$===r.myId&&Array.isArray(c.eliminated)){const M=c.eliminated.slice(0,2).map(L=>E(L,140));l.setState({players:w,fiftyEliminated:M}),m.pop(),_("50:50 — تم حذف إجابتين خاطئتين!","gold")}else if(g==="double"){const M={...r.personalDoubles,[$]:!0};if($===r.myId)l.setState({players:w,personalDoubles:M}),m.pop(),_("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold");else{l.state={...l.state,players:w,personalDoubles:M};const L=E(c.byName||"",18);L&&_(`${L} فعّل بطاقة التدبيل ×2!`,"gold")}}return}if(b==="EXTEND_TIME"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const g=N(c.addedSec,10,1,15),$=E(c.playerId||"",48),w=$?r.players.map(T=>T.id===$?{...T,lifelines:{...T.lifelines,time:!1}}:T):r.players,M=(r.roundDurationSec||15)+g,L=(r.timeLeft||0)+g;if($===r.myId)l.setState({players:w,roundDurationSec:M,timeLeft:L});else{l.state={...l.state,players:w,roundDurationSec:M,timeLeft:L};const T=document.getElementById("hud-timer-value");T&&(T.textContent=`${L}ث`)}m.pop();const H=E(c.byName||"",18);_(H?`${H} مدّد وقت الجولة +${g}ث!`:`تم تمديد وقت الجولة +${g}ث!`,"gold");return}if(b==="ANSWER_COUNT"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const g={...r.answers};for(const $ of Array.isArray(c.answeredIds)?c.answeredIds.slice(0,12):[]){const w=E($,48);w&&!g[w]&&(g[w]={value:"__locked__",timeMs:0})}l.state={...l.state,answers:g},typeof a=="function"&&a();return}if(b==="REVEAL_SYNC"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;t();const g=vs(c.result);l.setState({phase:"reveal",players:Ie(c.players,r.players),answers:c.answers&&typeof c.answers=="object"?c.answers:{},lastRoundResult:g,history:g?[...r.history,g]:r.history});const $=(z=g==null?void 0:g.perPlayer)==null?void 0:z[r.myId];$!=null&&$.won?(m.match(),ae(34)):m.mismatch();return}if(b==="OPEN_VOTE_SYNC"){m.pop(),l.setState({openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:r.openVotes,players:Ie(c.players,r.players)});return}if(b==="NEXT_ROUND"){if(c.finished){t(),c.players&&(l.state={...l.state,players:Ie(c.players,r.players)}),l.recordMatchCompletion(),l.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),m.fanfare(),ae(60);return}const g=c.tieBreakerQuestion?Qs(c.tieBreakerQuestion,r.deck.length):null,{continued:$}=l.nextRound(g);$?(m.tap(),g&&_("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),e()):(t(),m.match(),ae(60));return}if(b==="CUSTOM_Q"){l.injectCustomQuestion(c.text,c.author),m.pop(),_(`${c.author} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}b==="REACTION"&&(m.pop(),vt(c.reactionId,c.senderName))},onError(b){l.setState({connecting:!1,errorMsg:b.message}),_(b.message,"error")}})}async function Xt(e,t){const s=new AbortController,a=setTimeout(()=>s.abort(),12e3);try{const n=await fetch(`${_s}${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),signal:s.signal}),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.error||"تعذر التحقق من الخادم");return i}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"):n}finally{clearTimeout(a)}}async function ri(e){return Xt("/api/vip/auth",{passcode:e})}async function ci(e){return Xt("/api/vip/guest-verify",{inviteKey:e})}async function di(e){return Xt("/api/vip/rotate",{token:e})}function Kt(e){if(!e)return;const t=JSON.stringify({hostToken:e});fetch(`${_s}/api/vip/revoke`,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0,credentials:"omit"}).catch(()=>{})}const $s=new Map;function Ye({modeCode:e="MODE // 00",modeLabel:t="غرفة شلتنا",modeIcon:s="sparkles",pillClass:a="is-live",countText:n="",seenCount:i=0,isHost:o=!1,leaveAction:p="leave-room",leaveLabel:d="خروج"}={}){return`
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
        ${o&&i>0?`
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
  `}function Qe({code:e="",techLabel:t="LOBBY // ACCESS CODE",caption:s="أرسل الكود أو الرابط للشلة",isVip:a=!1,copyLinkAction:n="copy-link",copyLinkLabel:i="نسخ رابط الدعوة",copyCodeAction:o="copy-code",whatsappAction:p="share-whatsapp",whatsappLabel:d="إرسال واتساب"}={}){const y=String(e||"").slice(0,6).split("");return`
    <div class="bc-boarding-pass">
      <div class="bc-bp-header">
        <span class="bc-tech-label">${f(t)}</span>
        <span class="bc-bp-caption">${f(s)}</span>
      </div>

      ${!a&&y.length?`
        <div class="bc-code-tiles" data-code-tiles="1" aria-label="كود الغرفة ${f(e)}">
          ${y.map((h,v)=>`<span class="bc-code-tile tabular" style="--digit-i:${v}">${f(h)}</span>`).join("")}
        </div>
      `:""}

      <div class="bc-bp-tear" aria-hidden="true"></div>

      <div class="bc-invite-actions ${a?"is-two-col":""}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="${f(n)}">
          ${u("copy",14)}
          <span>${f(i)}</span>
        </button>
        ${a?"":`
          <button type="button" class="btn btn-ghost btn-sm" data-action="${f(o)}">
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
  `}function Xe({players:e=[],maxPlayers:t=6,myId:s="",isHost:a=!1,showCapacity:n=!0,capacityValues:i=[2,4,6,8,10],gameMode:o="classic",spectators:p=[],title:d="الشلة المتصلة",emptyText:y="بانتظار لاعب...",roleLabelFn:h=null,teamPillFn:v=null,allowTransferHost:x=!0}={}){const b=e.length,c=Math.max(b,Math.min(10,Number(t)||4)),S=Math.max(0,c-b);return`
    <div class="bc-roster-card">
      <div class="bc-roster-head">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="field-label" style="color:var(--text-primary)">${f(d)} (${b}/${t})</span>
          <span class="bc-tech-label" style="font-size:0.6rem">ROSTER</span>
        </div>
        ${a&&n?`
          <div class="bc-capacity-bar">
            <span class="bc-capacity-label">السعة:</span>
            <div class="bc-seg-track is-sand-thumb" data-seg-id="room-capacity" style="min-width:152px">
              <span class="bc-seg-thumb" aria-hidden="true"></span>
              ${i.map(r=>`
                <button
                  type="button"
                  class="bc-seg-opt tabular ${t===r?"is-active":""}"
                  style="min-height:28px;padding:2px 6px;font-size:0.72rem"
                  data-action="select-max-players"
                  data-count="${r}"
                  title="الحد الأقصى للأجهزة"
                >${r}</button>
              `).join("")}
            </div>
          </div>
        `:""}
      </div>

      <div class="roster-grid">
        ${e.map((r,I)=>{const D=typeof h=="function"?h(r):{text:r.isHost?"قائد الغرفة":r.id===s?"أنت — متصل":"متصل",color:r.isHost?"var(--accent-gold-bright)":"var(--status-success)"};return`
            <div class="roster-card ${r.isHost?"is-host":""}">
              <span class="player-dot" style="background:${xe(r.color)}">${I+1}</span>
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${f(r.name)}
                </div>
                <div style="font-size:0.71rem;color:${D.color}">
                  ${f(D.text)}
                </div>
              </div>
              ${typeof v=="function"?v(r):""}
              ${x&&a&&!r.isHost?`
                <button
                  type="button"
                  class="icon-btn"
                  style="width:28px;height:28px;border-radius:8px"
                  data-action="transfer-host"
                  data-player="${f(r.id)}"
                  title="نقل القيادة إلى ${f(r.name)}"
                  aria-label="نقل القيادة"
                >${u("crown",13)}</button>
              `:""}
            </div>
          `}).join("")}

        ${Array.from({length:S},(r,I)=>`
            <div class="roster-slot-empty" aria-hidden="true">
              <span class="roster-slot-idx">${String(b+I+1).padStart(2,"0")}</span>
              <span class="roster-slot-label">${f(y)}</span>
            </div>
          `).join("")}
      </div>

      ${p.length?`
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
          <span class="pill is-violet" style="padding:2px 8px;font-size:0.72rem">${u("eye",12)} <span>الجمهور (${p.length})</span></span>
          <span style="font-size:0.75rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${p.map(r=>f(r.name)).join(" • ")}
          </span>
        </div>
      `:""}
      ${o==="teams"&&a?'<span style="font-size:0.71rem;color:var(--text-muted)">اضغط شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>':""}
    </div>
  `}function J({id:e="seg",label:t="",options:s=[],activeValue:a,action:n="",dataAttr:i="value",editable:o=!0,sandThumb:p=!1}={}){return`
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
              data-${f(i)}="${f(d.value)}"
              ${o?"":"disabled"}
            >
              ${d.icon?u(d.icon,13):""}
              <span>${f(d.label)}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function q({ctaHtml:e="",helperText:t="",screenLevel:s=!1}={}){return`
    <div class="bc-sticky-footer ${s?"is-screen-level":""}">
      <div class="bc-sticky-cta-row">
        ${e}
      </div>
      ${t?`<p class="bc-sticky-helper">${f(t)}</p>`:""}
    </div>
  `}function Xs(e=document){const t=document.documentElement.dataset.reducedMotion==="true";e.querySelectorAll(".bc-seg-track").forEach(a=>{const n=a.querySelector(".bc-seg-thumb"),i=a.querySelector(".bc-seg-opt.is-active");if(!n||!i){n&&(n.style.opacity="0");return}const o=a.dataset.segId||"",p=i.offsetLeft,d=i.offsetWidth;if(!d)return;const y=o?$s.get(o):null;if(o&&$s.set(o,{x:p,w:d}),n.style.opacity="1",!y||t||Math.abs(y.x-p)<1&&Math.abs(y.w-d)<1){V.set(n,{x:p,width:d});return}V.killTweensOf(n),V.fromTo(n,{x:y.x,width:y.w},{x:p,width:d,duration:.38,ease:"back.out(1.45)",overwrite:"auto"})})}function ws(){const e=document.querySelector('[data-code-tiles="1"]');e&&(e.classList.remove("is-copied"),e.offsetWidth,e.classList.add("is-copied"))}if(typeof window<"u"){let e=null;window.addEventListener("resize",()=>{clearTimeout(e),e=setTimeout(()=>Xs(document),90)},{passive:!0})}function pi(e){const t=e.spyGateMode!=="online",s=Math.min(8,Math.max(3,e.spyPlayerCount||4));return`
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
            ${Ds.map(a=>{const n=e.spyCat===a.id;return`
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
            ${J({id:"spy-duration",label:"مدة النقاش",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
            ${J({id:"spy-player-count",label:"اللاعبون (3–8)",activeValue:s,action:"select-spy-count",dataAttr:"count",sandThumb:!0,options:[3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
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
          ${J({id:"spy-duration",label:"مدة النقاش والأسئلة",activeValue:e.spyDurationSec,action:"select-spy-duration",dataAttr:"seconds",options:[120,180,300].map(a=>({value:a,label:`${a/60} د`}))})}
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
        ${Ye({modeCode:"MODE // 04",modeLabel:"لعبة الجاسوس",modeIcon:"eye",pillClass:"is-crimson",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Qe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"يلزم 3 لاعبين على الأقل للبدء"})}

        ${Xe({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[4,6,8,10],title:"المتواجدون الآن",emptyText:"بانتظار محقق...",allowTransferHost:!1})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">مجال الكلمة السرية ${t?"":"— يتحكم به القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">SPY DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Ds.map(a=>{const n=e.spyCat===a.id;return`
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

        ${q(t?{ctaHtml:`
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
  `}function yi(e){var i;const t=e.spyState;if(!t)return"";const s=e.playMode==="local"||e.role==="host";if(t.phase==="reveal_roles"){const o=e.players[t.revealIdx],p=t.spyIds.includes(o==null?void 0:o.id);return t.cardVisible?`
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
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${xe(o==null?void 0:o.color)}">
              ${t.revealIdx+1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((o==null?void 0:o.name)||"")}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold" data-action="spy-show-card">
              ${u("eye",19)}
              <span>اكشف بطاقتي سراً</span>
            </button>
          </div>
        </section>
      `}if(t.phase==="discuss"){const o=Math.floor((t.timeLeft||0)/60),p=String((t.timeLeft||0)%60).padStart(2,"0"),d=e.playMode==="online"?t.myIsSpy:!1;return`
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
              <span id="spy-timer-val">${o}:${p}</span>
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
    `}if(t.phase==="vote"){const o=(i=t.votes)==null?void 0:i[e.myId],p=Object.keys(t.votes||{}).length,d=e.playMode==="local";return`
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
            ${d?"اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:":o?"تم تثبيت صوتك — بانتظار البقية...":"اختر اللاعب اللي تشك إنه الجاسوس:"}
          </p>

          <div class="options-grid">
            ${e.players.map(y=>{const h=!d&&(!!o||y.id===e.myId);return`
                <button
                  type="button"
                  class="option-btn ${o===y.id?"is-picked":""}"
                  data-action="spy-cast-vote"
                  data-target="${f(y.id)}"
                  ${h?"disabled":""}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${xe(y.color)}">?</span>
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
    `}if(t.phase==="spy_guess"){const o=e.players.filter(d=>t.spyIds.includes(d.id)).map(d=>d.name).join(" و "),p=e.playMode==="local"||t.myIsSpy;return`
      <section class="screen mode-spy" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel bc-console-panel stack-md">
          <span class="pill is-gold" style="margin:0 auto">
            ${u("crown",15)}
            <span>تم كشف الجاسوس: ${f(o)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${p?"إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!":`بانتظار ${f(o)} يخمن الكلمة السرية...`}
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
    `}const a=e.players.filter(o=>t.spyIds.includes(o.id)).map(o=>o.name).join(" و "),n=t.winner==="crew";return`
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

        ${q({ctaHtml:s?`<button type="button" class="btn btn-primary bc-sticky-cta" data-action="spy-rematch">${u("replay",18)} <span>جولة جديدة ←</span></button>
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
            ${J({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
            ${J({id:"taboo-count",label:"اللاعبون (فريقين)",activeValue:a,action:"select-taboo-count",dataAttr:"count",sandThumb:!0,options:[2,4,6,8].map(n=>({value:n,label:`${n}`}))})}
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
          ${J({id:"taboo-duration",label:"وقت كل دور",activeValue:e.tabooDurationSec,action:"select-taboo-duration",dataAttr:"seconds",options:[45,60,90].map(n=>({value:n,label:`${n}ث`}))})}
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
        ${Ye({modeCode:"MODE // 03",modeLabel:"الكلمة الممنوعة",modeIcon:"ban",pillClass:"is-gold",countText:`${s} / ${e.maxPlayers}`,isHost:t})}

        ${Qe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"فريقين — يلزم لاعبين على الأقل"})}

        ${Xe({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,capacityValues:[2,4,6,8],gameMode:"teams",title:"اللاعبون والفرق",emptyText:"بانتظار عضو فريق...",allowTransferHost:!1,teamPillFn:a=>t?`<button type="button" class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}" data-action="toggle-player-team" data-player="${f(a.id)}">${a.team==="gold"?"ذهبي":"قرمزي"}</button>`:`<span class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}">${a.team==="gold"?"ذهبي":"قرمزي"}</span>`})}

        ${q(t?{ctaHtml:`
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
  `}function fi(e){var d,y;const t=e.tabooState;if(!t)return"";const s=e.playMode==="local",a=e.role==="host",n=((d=t.cards)==null?void 0:d[t.cardIndex])||null,i=t.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي",o=s||a||t.isDescriber,p=s||(a?t.describerId===e.myId||((y=e.players.find(h=>h.id===e.myId))==null?void 0:y.team)!==t.activeTeam:t.canSeeCard);if(t.phase==="done"){const h=t.redScore>t.goldScore?"فوز الفريق القرمزي! 🏆":t.goldScore>t.redScore?"فوز الفريق الذهبي! 🏆":"تعادل مثير بين الفريقين!";return`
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
          ${q({ctaHtml:`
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
          ${p&&n?`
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
            ${o?`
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
  `}function bi(e){const t=Ue(),s=Yt(),a=It();return`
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
            ${J({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
            ${J({id:"ml-local-count",label:"عدد الشلة",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}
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
          ${J({id:"ml-rounds",label:"عدد الأسئلة",activeValue:e.roundCount,action:"select-rounds",dataAttr:"rounds",sandThumb:!0,options:[8,10,15,20].map(a=>({value:a,label:`${a}`}))})}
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
    `}];let $t=0,De=null,xs=!1;function dt(){const e=document.getElementById("app-splash");e&&(e.classList.add("is-hidden"),V.set(e,{clearProps:"all"}))}function vi(){dt(),De&&(De(),De=null)}function $i(){if(dt(),document.documentElement.dataset.reducedMotion==="true")return;const e=document.querySelector(".bc-topbar"),t=document.querySelector(".screen > .panel"),s=document.querySelector(".screen > .reaction-bar"),a=V.timeline();e&&a.fromTo(e,{opacity:0,y:-16,scale:.96},{opacity:1,y:0,scale:1,duration:.35,ease:"power3.out",clearProps:"transform,opacity"},0),t&&a.fromTo(t,{opacity:0,y:-32},{opacity:1,y:0,duration:.68,ease:"elastic.out(1, 0.65)",clearProps:"transform,opacity"},.14),s&&a.fromTo(s,{opacity:0,y:24,scale:.94},{opacity:1,y:0,scale:1,duration:.52,ease:"elastic.out(1, 0.62)",clearProps:"transform,opacity"},.28)}function wi(){const e=Ue(),t=!!Yt();return`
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
            class="kc-dot ${a===$t?"is-active":""}"
            data-kc-dot="${a}"
            aria-label="${f(s.title)}"
          ></button>
        `).join("")}
      </div>
    </section>
  `}function ki({onLaunchAction:e}={}){var ls;De&&(De(),De=null);const t=document.getElementById("kc-stage"),s=document.getElementById("kc-track");if(!t||!s){dt();return}const a=Array.from(s.querySelectorAll(".kc-card")),n=Array.from(document.querySelectorAll("#kc-dots .kc-dot")),i=document.querySelector('[data-kc-dir="prev"]'),o=document.querySelector('[data-kc-dir="next"]'),p=document.getElementById("kc-vortex-ring"),d=a.length,y=document.documentElement.dataset.reducedMotion==="true",h={pos:$t};let v=null,x=!1,b=$t;function c(k){return(Math.round(k)%d+d)%d}function S(k,A){let O=k-A;for(;O>d/2;)O-=d;for(;O<-d/2;)O+=d;return O}function r(k,A){const O=t.clientWidth||360,P=O<520,j=P?Math.min(182,O*.54):Math.min(264,O*.33),re=P?20:36,te=S(k,A),F=Math.abs(te),Y=F<.002;return{d:te,absD:F,x:Y?0:-te*j,y:Y?0:F*F*re,rotation:Y?0:-te*(P?6.5:9),rotationY:Y||P?0:te*12,scale:Y?1:Math.max(.74,1-F*.13),opacity:F>2.25?0:Math.max(.28,1-Math.max(0,F-.9)*.38),hidden:F>2.25,zIndex:30-Math.round(F*6),isCenter:F<.36}}let I=null;function D(){I||(I=requestAnimationFrame(()=>{I=null,z()}))}function z(){if(x)return;const k=c(h.pos);k!==b&&(b=k,m.carouselTick()),$t=k,a.forEach((A,O)=>{const P=r(O,h.pos);if(P.hidden){A.style.visibility="hidden",A.style.pointerEvents="none",A.classList.remove("is-centered"),A.classList.add("is-far");return}A.style.visibility="visible",V.set(A,{x:P.x,y:P.y,rotation:P.rotation,rotationY:P.rotationY,scale:P.scale,opacity:P.opacity,zIndex:P.zIndex,force3D:"auto"}),A.classList.toggle("is-centered",P.isCenter),A.classList.toggle("is-far",P.absD>1.35),A.style.pointerEvents=P.absD>2?"none":"auto"}),n.forEach((A,O)=>{A.classList.toggle("is-active",O===k)})}function g(k){v&&v.kill();const A=Math.round(k);if(y){h.pos=A,z();return}v=V.to(h,{pos:A,duration:.62,ease:"back.out(1.25)",onUpdate:z,onComplete:()=>{h.pos=c(h.pos),z()}})}function $(k){g(Math.round(h.pos)+k)}let w=!1,M="pending",L=null,H=0,T=0,B=0,ne=0,ze=0,le=0,ge=0;const G=k=>{if(!x&&!k.target.closest("button.kc-card-cta")&&(v&&v.kill(),da(),w=!0,M=k.pointerType==="mouse"?"x":"pending",L=null,H=0,T=k.clientX,B=k.clientY,ze=k.clientX,le=performance.now(),ne=h.pos,ge=0,M==="x")){t.classList.add("is-dragging");try{t.setPointerCapture(k.pointerId),L=k.pointerId}catch{}}},Se=k=>{if(!w)return;const A=k.clientX-T,O=k.clientY-B;if(M==="pending"){const F=Math.abs(A),Y=Math.abs(O);if(F<7&&Y<7)return;if(Y>F){w=!1,M="y";return}M="x",t.classList.add("is-dragging");try{t.setPointerCapture(k.pointerId),L=k.pointerId}catch{}}H=Math.max(H,Math.abs(A));const P=t.clientWidth||360,j=P<520?Math.min(188,P*.56):Math.min(266,P*.34),re=performance.now(),te=Math.max(8,re-le);ge=(k.clientX-ze)/te,ze=k.clientX,le=re,h.pos=ne+A/j,D()},Me=k=>{if(!w)return;if(w=!1,t.classList.remove("is-dragging"),L!==null){try{t.releasePointerCapture(L)}catch{}L=null}if(H<8){const O=k.target.closest(".kc-card");if(O){const P=Number(O.dataset.kcIndex),j=S(P,h.pos);Math.abs(j)>.35?g(h.pos+j):typeof e=="function"&&e(O.dataset.kcAction)}return}const A=Math.max(-2,Math.min(2,ge*1.45));g(h.pos+A)};let Ze=null;const ss=k=>{if(x)return;const A=Math.abs(k.deltaX),O=Math.abs(k.deltaY);if(A<4&&!k.shiftKey)return;k.preventDefault(),v&&v.kill();const P=A>=O?k.deltaX:k.deltaY;h.pos-=P/260,z(),clearTimeout(Ze),Ze=setTimeout(()=>g(h.pos),120)},as=k=>{if(k.key==="ArrowLeft")k.preventDefault(),$(1);else if(k.key==="ArrowRight")k.preventDefault(),$(-1);else if(k.key==="Enter"||k.key===" "){const A=a[c(h.pos)];A&&typeof e=="function"&&(k.preventDefault(),e(A.dataset.kcAction))}};let Je=null;const ns=()=>{x&&Je?Je():$(-1)},is=()=>{x&&Je?Je():$(1)},ca=n.map((k,A)=>{const O=()=>{const P=S(A,h.pos);g(h.pos+P)};return k.addEventListener("click",O),{dot:k,fn:O}}),os=()=>z(),Dt=[],da=()=>{Dt.forEach(({reset:k})=>k())};y||a.forEach(k=>{const A=k.querySelector(".kc-card-inner"),O=k.querySelector(".kc-back-pattern"),P=k.querySelector(".kc-icon-parallax"),j=k.querySelector(".kc-et-back");if(!A)return;const re=V.quickTo(A,"rotationX",{duration:.42,ease:"power3.out"}),te=V.quickTo(A,"rotationY",{duration:.42,ease:"power3.out"}),F=O?V.quickTo(O,"x",{duration:.46,ease:"power3.out"}):null,Y=O?V.quickTo(O,"y",{duration:.46,ease:"power3.out"}):null,ve=P?V.quickTo(P,"x",{duration:.36,ease:"power3.out"}):null,$e=P?V.quickTo(P,"y",{duration:.36,ease:"power3.out"}):null,Ot=j?V.quickTo(j,"x",{duration:.42,ease:"power3.out"}):null,U=j?V.quickTo(j,"y",{duration:.42,ease:"power3.out"}):null;let Ae=!1;const et=(ue=!1)=>{if(!(!Ae&&!ue)){if(Ae=!1,k.classList.remove("is-tilting"),V.killTweensOf([A,O,P,j].filter(Boolean)),ue){V.set(A,{rotationX:0,rotationY:0}),O&&V.set(O,{x:0,y:0}),P&&V.set(P,{x:0,y:0}),j&&V.set(j,{x:0,y:0});return}V.to(A,{rotationX:0,rotationY:0,duration:.72,ease:"elastic.out(1, 0.58)"}),O&&V.to(O,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),P&&V.to(P,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),j&&V.to(j,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"})}},tt=ue=>{if(ue.pointerType==="touch"||w||x)return;const we=k.getBoundingClientRect();if(!we.width||!we.height)return;const ye=Math.max(0,Math.min(1,(ue.clientX-we.left)/we.width)),Rt=Math.max(0,Math.min(1,(ue.clientY-we.top)/we.height)),_e=ye*2-1,Te=Rt*2-1;Ae||(Ae=!0,k.classList.add("is-tilting")),re(-Te*7.5),te(_e*7.5),A.style.setProperty("--mx",`${(ye*100).toFixed(1)}%`),A.style.setProperty("--my",`${(Rt*100).toFixed(1)}%`),F&&Y&&(F(-_e*13),Y(-Te*11)),ve&&$e&&(ve(_e*10),$e(Te*8)),Ot&&U&&(Ot(-_e*9),U(-Te*7))},ie=()=>et(!1);k.addEventListener("pointermove",tt),k.addEventListener("pointerleave",ie),k.addEventListener("pointercancel",ie),Dt.push({reset:et,destroy:()=>{k.removeEventListener("pointermove",tt),k.removeEventListener("pointerleave",ie),k.removeEventListener("pointercancel",ie),V.killTweensOf([A,O,P,j].filter(Boolean))}})}),t.addEventListener("pointerdown",G),t.addEventListener("pointermove",Se),t.addEventListener("pointerup",Me),t.addEventListener("pointercancel",Me),t.addEventListener("wheel",ss,{passive:!1}),t.addEventListener("keydown",as),i==null||i.addEventListener("click",ns),o==null||o.addEventListener("click",is),window.addEventListener("resize",os);let Q=null,X=null,Vt=null,Ne=!1,Le=null,Ce=null;const Pt=[];if(xs)dt(),z();else{xs=!0,x=!0,V.ticker.lagSmoothing(500,33);const k=document.getElementById("app-splash"),A=k==null?void 0:k.querySelector(".sh-splash-crest"),O=k==null?void 0:k.querySelector(".sh-splash-word"),P=k==null?void 0:k.querySelector(".sh-splash-sub"),j=k==null?void 0:k.querySelector(".sh-splash-bar span"),re=document.querySelector(".bc-topbar"),te=document.querySelector(".bc-hero"),F=document.querySelector(".bc-console-wrap"),Y=document.querySelector(".kc-header"),ve=document.querySelector(".kc-dots"),$e=t.querySelector(".kc-arc-track"),U=(t.clientWidth||360)<640,Ae=U?62:114,et=U?34:64,tt=U?42:62,ie={angle:0,alpha:0,scale:.34},ue=new Set,we=a.map((R,W)=>{const ce=r(W,h.pos);return{card:R,idx:W,target:ce}}),ye=we.filter(R=>!R.target.hidden).sort((R,W)=>Math.abs(R.target.d)-Math.abs(W.target.d));we.filter(R=>R.target.hidden).forEach(({card:R})=>{R.style.visibility="hidden",R.style.pointerEvents="none",R.classList.remove("is-centered"),R.classList.add("is-far")}),ye.forEach(({card:R,target:W},ce)=>{R.style.visibility="visible",R.style.zIndex=String(W.zIndex),R.style.pointerEvents="none",R.classList.remove("is-centered"),R.classList.toggle("is-far",W.absD>1.35),R._vortexSlot=ce});const _e=ye.length||1,Te=()=>{const R=ie.angle,W=ie.scale,ce=ie.alpha;for(let de=0;de<ye.length;de++){const{card:ke,idx:st}=ye[de];if(ue.has(st))continue;const Ee=R+de/_e*Math.PI*2,se=Math.cos(Ee)*Ae,at=tt+Math.sin(Ee)*et,he=Ee*180/Math.PI+90;ke.style.transform=`translate3d(${se.toFixed(1)}px, ${at.toFixed(1)}px, 0) rotate(${he.toFixed(1)}deg) scale(${W.toFixed(3)})`,ke.style.opacity=ce.toFixed(3)}};t.classList.add("is-intro-animating"),re&&V.set(re,{opacity:0,y:-14}),te&&V.set(te,{opacity:0,y:-14,scale:.94}),F&&(y?V.set(F,{opacity:0,y:-16,scale:.96}):U?V.set(F,{opacity:0,scale:.24,rotation:-540,y:-28,transformOrigin:"center center"}):V.set(F,{opacity:0,scale:.18,rotation:-720,y:-24,transformOrigin:"center center"})),Y&&V.set(Y,{opacity:0,y:12}),ve&&V.set(ve,{opacity:0,y:8}),$e&&V.set($e,{opacity:0}),p&&V.set(p,{opacity:0,scale:.4,rotation:0}),Te(),k&&(k.classList.remove("is-hidden"),A&&V.set(A,{opacity:0,scale:.42,rotation:y?0:-40}),O&&V.set(O,{opacity:0,scale:.7,y:18}),P&&V.set(P,{opacity:0,y:12}),j&&V.set(j,{scaleX:0}));let Bt=!1;const Nt=()=>{if(Ne||Bt)return;if(Bt=!0,Ce&&(Ce.disconnect(),Ce=null),X=V.timeline(),Y&&X.to(Y,{opacity:1,y:0,duration:.28,ease:"power2.out",clearProps:"transform,opacity"},0),y){$e&&X.to($e,{opacity:1,duration:.35,clearProps:"opacity"},.08),ye.forEach(({card:st,idx:Ee,target:se},at)=>{X.call(()=>{ue.add(Ee);const he=V.fromTo(st,{x:se.x,y:se.y+24,rotation:se.rotation,rotationY:se.rotationY,scale:se.scale*.9,opacity:0},{x:se.x,y:se.y,scale:se.scale,opacity:se.opacity,duration:.38,ease:"power2.out",force3D:!0});Pt.push(he)},null,.1+at*.06)}),ve&&X.to(ve,{opacity:1,y:0,duration:.25,clearProps:"transform,opacity"},.55),X.call(()=>{t.classList.remove("is-intro-animating"),x=!1,z()},null,.9);return}const R=U?.96:1.32,W=U?.44:.58,ce=U?.068:.085,de=U?.52:.62,ke=W+(ye.length-1)*ce+de+.06;p&&(X.to(p,{opacity:.85,scale:1,duration:.24,ease:"power2.out"},.02),X.to(p,{rotation:U?320:480,duration:R,ease:"power1.inOut"},.02)),X.to(ie,{alpha:1,scale:U?.48:.5,duration:.24,ease:"power2.out",onUpdate:Te},.02),X.to(ie,{angle:U?Math.PI*3:Math.PI*4.8,duration:R,ease:"power2.inOut",onUpdate:Te},.03),$e&&X.to($e,{opacity:1,duration:.36,ease:"power2.out",clearProps:"opacity"},W-.04),ye.forEach(({card:st,idx:Ee},se)=>{const at=W+se*ce;X.call(()=>{ue.add(Ee);const he=r(Ee,h.pos),Ht=ie.angle+se/_e*Math.PI*2,ua=Math.cos(Ht)*Ae,ya=tt+Math.sin(Ht)*et;let nt=(Ht*180/Math.PI+90)%360;nt>180&&(nt-=360),nt<-180&&(nt+=360);const ha=V.fromTo(st,{x:ua,y:ya,rotation:nt,rotationY:0,scale:ie.scale,opacity:ie.alpha,force3D:!0},{x:he.x,y:he.y,rotation:he.rotation,rotationY:he.rotationY,scale:he.scale,opacity:he.opacity,duration:de,ease:"power3.out",force3D:!0});Pt.push(ha)},null,at)}),p&&X.to(p,{opacity:0,scale:1.28,duration:.28,ease:"power2.in"},Math.max(.6,ke-.44)),ve&&X.to(ve,{opacity:1,y:0,duration:.26,ease:"power2.out",clearProps:"transform,opacity"},Math.max(.65,ke-.32)),X.call(()=>{t.classList.remove("is-intro-animating"),x=!1,z()},null,ke)},pa=()=>{if(Ne||Bt)return;const R=t.getBoundingClientRect(),W=Math.min(R.bottom,window.innerHeight)-Math.max(R.top,0);if((R.height>0?W/R.height:1)>=.45||!("IntersectionObserver"in window)){Nt();return}Y&&V.to(Y,{opacity:1,y:0,duration:.3,clearProps:"transform,opacity"}),Ce=new IntersectionObserver(de=>{de.some(ke=>ke.isIntersecting&&ke.intersectionRatio>=.42)&&Nt()},{threshold:[.42,.55]}),Ce.observe(t),Je=Nt},rs=()=>{Ne||Q||(Vt=requestAnimationFrame(()=>{if(Ne||Q)return;Q=V.timeline();const R=y?.72:1.05,W=y?.92:U?1.28:1.32,ce=y?.42:U?.86:.94,de=y?1.25:U?1.98:2.06;k&&(A&&Q.to(A,{opacity:1,scale:1,rotation:0,duration:.42,ease:"back.out(1.75)"},.04),O&&Q.to(O,{opacity:1,scale:1,y:0,duration:.48,ease:"back.out(1.45)"},.1),P&&Q.to(P,{opacity:1,y:0,duration:.34,ease:"power2.out"},.26),j&&Q.to(j,{scaleX:1,duration:.76,ease:"power2.inOut"},.16),Q.to(k,{opacity:0,scale:y?1:1.12,duration:.32,ease:"power3.in",onComplete:()=>dt()},R)),re&&Q.to(re,{opacity:1,y:0,duration:.32,ease:"power3.out",clearProps:"transform,opacity"},R+.12),te&&Q.to(te,{opacity:1,y:0,scale:1,duration:.38,ease:"power3.out",clearProps:"transform,opacity"},R+.16),F&&(U&&!y?(Q.to(F,{opacity:1,duration:.22,ease:"power1.out"},W),Q.to(F,{rotation:0,duration:.62,ease:"power3.out"},W),Q.to(F,{scale:1,y:0,duration:.82,ease:"back.out(1.22)",clearProps:"transform,opacity"},W+.08)):Q.to(F,{opacity:1,scale:1,rotation:0,y:0,duration:ce,ease:"power3.out",clearProps:"transform,opacity"},W)),Q.call(pa,null,de)}))};((ls=document.fonts)!=null&&ls.ready?Promise.race([document.fonts.ready,new Promise(R=>setTimeout(R,260))]):Promise.resolve()).then(()=>{Ne||(document.visibilityState==="hidden"?(Le=()=>{document.visibilityState==="visible"&&(document.removeEventListener("visibilitychange",Le),Le=null,rs())},document.addEventListener("visibilitychange",Le)):rs())})}De=()=>{t.classList.remove("is-intro-animating"),Ne=!0,x=!1,Le&&(document.removeEventListener("visibilitychange",Le),Le=null),Ce&&(Ce.disconnect(),Ce=null),Vt&&cancelAnimationFrame(Vt),I&&cancelAnimationFrame(I),Q&&Q.kill(),X&&X.kill(),Pt.forEach(k=>k.kill()),v&&v.kill(),clearTimeout(Ze),t.removeEventListener("pointerdown",G),t.removeEventListener("pointermove",Se),t.removeEventListener("pointerup",Me),t.removeEventListener("pointercancel",Me),t.removeEventListener("wheel",ss),t.removeEventListener("keydown",as),i==null||i.removeEventListener("click",ns),o==null||o.removeEventListener("click",is),window.removeEventListener("resize",os),ca.forEach(({dot:k,fn:A})=>k.removeEventListener("click",A)),Dt.forEach(({destroy:k})=>k())}}function zt(e="classic",t=!0){return J({id:"game-mode",label:"نظام اللعب",activeValue:e,action:"select-game-mode",dataAttr:"mode",editable:t,options:[{value:"classic",label:"فردي",icon:"trophy"},{value:"teams",label:"فرق",icon:"shield"},{value:"survival",label:"البقاء",icon:"heart"},{value:"buzzer",label:"الجرس",icon:"bell"}]})}function qe(e="all",t=!0){return J({id:"difficulty",label:"مستوى الأسئلة",activeValue:e,action:"select-difficulty",dataAttr:"difficulty",editable:t,options:Ia.map(s=>({value:s.id,label:s.title}))})}function Re(e=0,t=!0){return J({id:"timer",label:"وقت السؤال",activeValue:e,action:"select-timer",dataAttr:"seconds",editable:t,options:[{value:0,label:"تلقائي"},...za.map(s=>({value:s,label:`${s}ث`}))]})}function Be(e=10,t=!0,s=[8,10,15,20]){return J({id:"rounds",label:"عدد الأسئلة",activeValue:e,action:"select-rounds",dataAttr:"rounds",editable:t,sandThumb:!0,options:s.map(a=>({value:a,label:`${a}`}))})}function xi(e,t=""){const s=e.playMode==="online",a=Oe.getSeenCount();return`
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
      ${e.showEnglishGate?Si(e):""}
      ${e.pendingVipInvite?Ci(e):""}
      ${e.showVipGate?Ti(e):""}
    </section>
  `}function Si(e){const t=e.engGateMode!=="online",s=Math.min(6,Math.max(1,e.localPlayerCount||1));return`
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
            ${Os.map(a=>{const n=e.engCat===a.id;return`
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

        ${qe(e.difficulty,!0)}

        <div class="bc-settings-pair">
          ${Re(e.customTimerSec,!0)}
          ${Be(e.roundCount,!0,[8,10,15,20])}
        </div>

        ${t?`
          ${J({id:"eng-local-count",label:"عدد اللاعبين",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"Solo":`${a}`}))})}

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
            ${Ps.map(a=>{const n=e.kidsCat===a.id;return`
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

        ${qe(e.difficulty,!0)}

        <div class="bc-settings-pair">
          ${Re(e.customTimerSec,!0)}
          ${Be(e.roundCount,!0,[8,10,15])}
        </div>

        ${t?`
          ${J({id:"kids-local-count",label:"عدد الأطفال اللاعبين",activeValue:s,action:"select-kids-count",dataAttr:"count",sandThumb:!0,options:[1,2,3,4].map(a=>({value:a,label:a===1?"لاعب 1":`${a}`}))})}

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
  `}function Ei(e,t){const s=String(e.roomCode||t||"").replace(/\D/g,"").slice(0,4),a=[0,1,2,3].map(o=>s[o]||""),n=[{val:1,label:"1"},{val:2,label:"2"},{val:3,label:"3"},{val:4,label:"4"},{val:8,label:"5+"}],i=e.maxPlayers>=5?8:e.maxPlayers||4;return`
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
            ${n.map(o=>`
              <button
                type="button"
                class="bc-count-pill tabular ${i===o.val?"is-active":""}"
                data-action="select-max-players"
                data-count="${o.val}"
              >${o.label}</button>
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
            ${a.map((o,p)=>`
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${o?"is-filled":""}"
                placeholder="0"
                value="${f(o)}"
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
      ${J({id:"local-player-count",activeValue:s,action:"select-local-count",dataAttr:"count",sandThumb:!0,options:[2,3,4,5,6,8].map(a=>({value:a,label:`${a}`}))})}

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

      ${qs(e.selectedCats,!0)}
      ${zt(e.gameMode,!0)}
      ${qe(e.difficulty,!0)}

      <div class="bc-settings-pair">
        ${Re(e.customTimerSec,!0)}
        ${Be(e.roundCount,!0,[8,10,15,20])}
      </div>

      ${q({screenLevel:!0,ctaHtml:`
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-local">
            ${u("zap",18)}
            <span>ابدأ التحدي (${s} لاعبين) ←</span>
          </button>
        `})}
    </div>
  `}function qs(e,t=!0){const s=e.includes("all");return`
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
  `}function zi(e=0){const t=gt,s=360/t.length,a=120,n=120,i=112,o=t.map((p,d)=>{const y=d*s-90,h=y+s,v=y+s/2,x=g=>g*Math.PI/180,b=a+i*Math.cos(x(y)),c=n+i*Math.sin(x(y)),S=a+i*Math.cos(x(h)),r=n+i*Math.sin(x(h)),I=a+i*.61*Math.cos(x(v)),D=n+i*.61*Math.sin(x(v)),z=v>0&&v<180?v-90:v+90;return`
      <path d="M ${a} ${n} L ${b.toFixed(1)} ${c.toFixed(1)} A ${i} ${i} 0 0 1 ${S.toFixed(1)} ${r.toFixed(1)} Z"
        fill="${p.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${I.toFixed(1)}" y="${D.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${z.toFixed(1)} ${I.toFixed(1)} ${D.toFixed(1)})">
        ${f(p.short)}
      </text>
    `}).join("");return`
    <div class="wheel-stage">
      <div class="wheel-pointer" aria-hidden="true">▼</div>
      <div class="wheel-spinner" style="transform:rotate(${e}deg)">
        <svg viewBox="0 0 240 240" width="240" height="240" aria-label="عجلة الأحكام السوداوية">
          ${o}
          <circle cx="${a}" cy="${n}" r="22" fill="#0d0e13" stroke="#fbbf24" stroke-width="3" />
          <text x="${a}" y="${n+1}" fill="#fbbf24" font-size="11" font-weight="900" text-anchor="middle" dominant-baseline="middle">VIP</text>
        </svg>
      </div>
    </div>
  `}function qt(e){const t=e.vipWheelState||{},s=e.playMode==="local"||e.role==="host";return`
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
  `}function Zt(e,t){const s=e.team==="gold",a=s?"ذهبي":"قرمزي";return t?`
      <button
        type="button"
        class="team-badge ${s?"is-gold-team":"is-red-team"}"
        data-action="toggle-player-team"
        data-player="${f(e.id)}"
        title="اضغط لتبديل الفريق"
      >${a}</button>
    `:`<span class="team-badge ${s?"is-gold-team":"is-red-team"}">${a}</span>`}function Zs(e,t="إرسال تفاعل للشلة"){return e<2?"":`
    <div class="reaction-bar" aria-label="${f(t)}">
      ${ut.map(s=>`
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
  `}function Ai(e){if(e.isSpy)return ui(e);if(e.isTaboo)return mi(e);if(e.isVip)return Vi(e);if(e.isKids)return Di(e);if(e.isEnglish)return _i(e);const t=e.role==="host",s=e.players.length,a=Oe.getSeenCount(),n=!!e.isMostLikely;return`
    <section class="screen ${n?"mode-ml":"mode-main"}" aria-label="غرفة شلتنا">
      <div class="panel bc-console-panel stack-md">
        ${Ye({modeCode:n?"MODE // 02":"STATUS // LIVE",modeLabel:n?"مين فينا؟":"غرفة شلتنا",modeIcon:n?"users":"flame",pillClass:n?"is-violet":"is-crimson",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Qe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود أو رابط الدعوة مع الشلة"})}

        ${Xe({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,teamPillFn:e.gameMode==="teams"?o=>Zt(o,t):null})}

        ${n?`
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">تصنيف «مين فينا؟»</span>
              <span class="bc-tech-label" style="font-size:0.6rem">VOTE DECK</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${Vs.map(o=>{const p=e.mostLikelyCat===o.id;return`
                  <button type="button" class="cat-chip ${p?"is-selected":""}" data-action="select-ml-cat" data-cat="${o.id}" ${t?"":"disabled"}>
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${p?"#d8b4fe":"var(--text-muted)"}">${u(o.icon,15)}</span>
                    <span class="cat-title">${o.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `:`
          ${qs(e.selectedCats,t)}
          ${zt(e.gameMode,t)}
          ${qe(e.difficulty,t)}
        `}

        <div class="bc-settings-pair">
          ${Re(e.customTimerSec,t)}
          ${Be(e.roundCount,t,[8,10,15,20])}
        </div>

        ${q(t?{ctaHtml:`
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

      ${Zs(s,"إرسال تفاعل للشلة")}
      ${e.showVipWheel?qt(e):""}
    </section>
  `}function _i(e){const t=e.role==="host",s=e.players.length,a=Oe.getSeenCount();return`
    <section class="screen mode-eng" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel bc-console-panel is-eng stack-md">
        ${Ye({modeCode:"MODE // 06",modeLabel:"English Trivia",modeIcon:"globe",pillClass:"is-eng",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Qe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"Share code or invite link"})}

        ${Xe({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"اللاعبون المتصلون",emptyText:"Waiting for player...",roleLabelFn:n=>({text:n.isHost?"Host":n.id===e.myId?"You — Ready":"Ready",color:n.isHost?"#93c5fd":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Zt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">Categories — التصنيفات ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">GLOBAL BANK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Os.map(n=>{const i=e.engCat===n.id;return`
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

        ${zt(e.gameMode,t)}
        ${qe(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Re(e.customTimerSec,t)}
          ${Be(e.roundCount,t,[8,10,15,20])}
        </div>

        ${q(t?{ctaHtml:`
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
  `}function Di(e){const t=e.role==="host",s=e.players.length,a=Oe.getSeenCount();return`
    <section class="screen mode-kids" aria-label="غرفة الأطفال التعليمية">
      <div class="panel bc-console-panel is-kids stack-md">
        ${Ye({modeCode:"MODE // 05",modeLabel:"قسم الأطفال",modeIcon:"smile",pillClass:"is-kids",countText:`${s} / ${e.maxPlayers}`,seenCount:a,isHost:t})}

        ${Qe({code:e.roomCode,techLabel:"LOBBY // ACCESS CODE",caption:"شارك الكود مع الإخوة والأصدقاء"})}

        ${Xe({players:e.players,maxPlayers:e.maxPlayers,myId:e.myId,isHost:t,showCapacity:!0,gameMode:e.gameMode,spectators:e.spectators,title:"الأبطال المتصلون",emptyText:"بانتظار بطل...",roleLabelFn:n=>({text:n.isHost?"قائد المغامرة":n.id===e.myId?"أنت — جاهز":"جاهز",color:n.isHost?"#fde047":"var(--status-success)"}),teamPillFn:e.gameMode==="teams"?n=>Zt(n,t):null})}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">أقسام الأطفال التعليمية ${t?"":"— يتحكم بها القائد"}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">KIDS DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${Ps.map(n=>{const i=e.kidsCat===n.id;return`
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

        ${zt(e.gameMode,t)}
        ${qe(e.difficulty,t)}

        <div class="bc-settings-pair">
          ${Re(e.customTimerSec,t)}
          ${Be(e.roundCount,t,[8,10,15])}
        </div>

        ${q(t?{ctaHtml:`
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
  `}function Vi(e){const t=e.role==="host",s=e.players.length,a=Oe.getSeenCount();return`
    <section class="screen mode-vip" aria-label="غرفة VIP الخاصة">
      <div class="panel bc-console-panel is-vip stack-md">
        ${Ye({modeCode:"ACCESS // VIP",modeLabel:"غرفة كبار الشخصيات",modeIcon:"crown",pillClass:"is-gold",countText:`${s} / 8`,seenCount:a,isHost:t,leaveLabel:"مغادرة"})}

        ${t?Qe({isVip:!0,techLabel:"VIP // PRIVATE INVITE",caption:"يدخل ضيفك مباشرة بدون كلمة مرور VIP",copyLinkAction:"copy-vip-link",copyLinkLabel:"نسخ رابط دعوة الضيف",whatsappAction:"share-vip-whatsapp",whatsappLabel:"إرسال الدعوة واتساب"}):""}

        ${Xe({players:e.players,maxPlayers:8,myId:e.myId,isHost:t,showCapacity:!1,spectators:e.spectators,title:"أعضاء VIP المتواجدون",emptyText:"بانتظار ضيف VIP...",allowTransferHost:!1,roleLabelFn:n=>({text:n.vipLabel||"عضو VIP",color:"var(--accent-gold-bright)"})})}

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
          ${Re(e.customTimerSec,t)}
          ${Be(e.roundCount,t,[8,10,15,20])}
        </div>

        ${q(t?{ctaHtml:`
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

      ${Zs(s,"تفاعلات غرفة VIP")}
      ${e.showVipWheel?qt(e):""}
    </section>
  `}function lt(){return`
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${ut.map(e=>`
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
  `}function Pi(e=3){const t=Math.max(0,Math.min(3,e));return`<span class="hearts-strip" aria-label="${t} قلوب">${Array.from({length:3},(s,a)=>`<span class="heart-pip ${a<t?"is-full":"is-empty"}">${u("heart",12,2.4)}</span>`).join("")}</span>`}function Oi(e,t){if(e.isSpy)return yi(e);if(e.isTaboo)return fi(e);const s=t.currentQuestion;if(!s)return"";const a=e.deck.length,n=e.currentIndex+1,i=Math.round(n/Math.max(1,a)*100),o=e.players.filter(S=>!S.eliminated),p=Object.keys(e.answers).length,d=o.length||e.players.length,y=e.playMode==="local"&&e.phase==="reveal"?t.getRankedPlayers()[0]:e.players.find(S=>S.id===t.activePlayerId),h=s.wildcard?ct[s.wildcard]:null,v=e.gameMode==="teams"&&!e.isVip,x=e.gameMode==="survival"&&!e.isVip,b=v?t.getTeamScores():null;return`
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
          ${x&&y?Pi(y.hearts):""}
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

      ${v&&b?`
        <div class="team-scoreboard">
          <div class="team-score-pill is-red-team">
            <span>الفريق القرمزي</span>
            <strong class="tabular">${b.red}</strong>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:800">VS</span>
          <div class="team-score-pill is-gold-team">
            <span>الفريق الذهبي</span>
            <strong class="tabular">${b.gold}</strong>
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
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${xe(t==null?void 0:t.color)}">
        ${e.localTurnIndex+1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((t==null?void 0:t.name)||"")}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${e.localTurnIndex+1} من ${e.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${u("eye",19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `}function Bi(e,t,s){const a=e.phase==="reveal",n=s.cat==="english"||e.isEnglish,i=s.cat==="vip"?{title:"كبار الشخصيات",icon:"crown"}:s.cat==="kids"?Aa[s.kidsCat]||{title:"قسم الأطفال",icon:"smile"}:n?_a[s.engCat]||{title:"English Trivia",icon:"globe"}:Rs[s.cat]||{title:"عام",icon:"sparkles"},o=s.author?`سؤال من ${s.author}`:s.cat==="kids"?"قسم الأطفال":n?"English Trivia":Da[s.type]||"تحدي سريع",p=e.players.find(h=>h.id===t.activePlayerId),d=s.art?Bs[s.art]:null,y=s.artDesc||(d==null?void 0:d.mood)||"";return`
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
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${f(o)}</span>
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
              ${u(i.icon,13)}
              <span>${i.title}</span>
            </span>
            <span class="pill is-violet">${f(o)}</span>
            ${s.diff&&us[s.diff]?`
              <span class="pill is-diff-${s.diff}">${us[s.diff]}</span>
            `:""}
          </div>
          ${e.playMode==="local"&&!a&&e.gameMode!=="buzzer"&&p?`
            <span class="pill is-gold">دور: ${f(p.name)}</span>
          `:""}
        </div>
        <h2 class="question-text ${n?"is-ltr":""}" ${n?'dir="ltr"':""}>${f(s.text)}</h2>
      `}
    </article>

    ${a?Gi(e,t,s):Ni(e,t,s)}
  `}function Ni(e,t,s){var S;const a=t.activePlayerId,n=e.players.find(r=>r.id===a),i=e.playMode==="online"&&e.answers[a]!==void 0;if(e.isSpectator)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${u("eye",15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${lt()}
    `;if(n!=null&&n.eliminated)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${u("skull",15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${lt()}
    `;if(e.gameMode==="buzzer"&&s.type==="trivia"){const r=e.buzzerHolder,I=e.buzzerLockedOut||[],D=t.getOptionsForQuestion(s),z=s.cat==="english"||e.isEnglish,g=D.length>4||D.some(M=>String(M.label||"").length>36);if(!r){if(e.playMode==="local")return`
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${u("bell",15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${e.players.map(L=>{const H=I.includes(L.id);return`
                  <button
                    type="button"
                    class="buzzer-player-btn ${H?"is-locked":""}"
                    style="--buzz-color:${xe(L.color)}"
                    data-action="buzz-claim"
                    data-player="${f(L.id)}"
                    ${H?"disabled":""}
                  >
                    ${u("bell",18)}
                    <span>${f(L.name)}${H?" (مُقفل)":""}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;const M=I.includes(e.myId);return`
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
        ${lt()}
      `}const $=e.players.find(M=>M.id===r);return e.playMode==="local"||r===e.myId?`
      <div class="wildcard-strip" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${u("bell",17)}
        <span>الجرس لك يا ${f(($==null?void 0:$.name)||"")}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${g?"is-single-col":""}" ${z?'dir="ltr"':""}>
        ${D.map(M=>`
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
        ${lt()}
      `}if(i)return`
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${u("check",14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${e.players.map((r,I)=>{const D=e.answers[r.id]!==void 0;return`
              <div class="roster-card ${D?"is-answered":""}" data-wait-id="${f(r.id)}">
                <span class="player-dot" style="background:${xe(r.color)}">${I+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(r.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${D?"var(--status-success)":"var(--text-muted)"}">${D?"جاوب!":"يفكر..."}</div>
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
    `;const o=(n==null?void 0:n.lifelines)||{fifty:!1,time:!1,double:!1},p=o.fifty&&s.type==="trivia"&&Array.isArray(s.options)&&s.options.length>=4&&e.fiftyEliminated.length===0,d=o.time,y=!!((S=e.personalDoubles)!=null&&S[a]),h=o.double&&!y,v=e.isVip?"":`
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${p?"":"disabled"}>
        ${u("scissors",14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${d?"":"disabled"}>
        ${u("clock",14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${y?"is-armed":""}" data-action="use-lifeline" data-kind="double" ${h?"":"disabled"}>
        ${u("zap",14)}
        <span>${y?"×2 مُفعّل":"×2 نقاط"}</span>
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
          placeholder="${f(s.placeholder||"اكتب إجابتك هنا...")}"
        />
        <button type="submit" class="btn btn-primary">
          ${u("send",18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;const x=t.getOptionsForQuestion(s),b=x.length>4||x.some(r=>String(r.label||"").length>36),c=s.cat==="english"||e.isEnglish;return`
    ${v}
    <div class="options-grid ${b?"is-single-col":""}" ${c?'dir="ltr"':""}>
      ${x.map(r=>{const I=e.fiftyEliminated.includes(r.id);return`
          <button
            type="button"
            class="option-btn ${I?"is-eliminated":""}"
            data-action="pick-answer"
            data-value="${f(r.id)}"
            ${I?"disabled":""}
          >
            <span>${f(r.label)}</span>
          </button>
        `}).join("")}
    </div>
    ${e.playMode==="online"?lt():""}
  `}function Hi(e,t,s){if(e.type!=="who"&&e.type!=="poll"||!(t!=null&&t.tally))return"";const a=Object.entries(t.tally).sort((i,o)=>o[1]-i[1]),n=a.reduce((i,[,o])=>i+o,0);return n===0?"":`
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${n})</span>
      ${a.map(([i,o],p)=>{const d=Math.round(o/n*100),y=s.resolveLabel(e,i);return`
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${f(y)}</strong>
              <span class="tabular" style="color:${p===0?"var(--accent-gold-bright)":"var(--text-secondary)"}">${d}% (${o})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${p===0?"is-top":""}" style="width:${d}%"></div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function Gi(e,t,s){var y;const a=e.lastRoundResult;if(!a)return"";const n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),i=e.currentIndex>=e.deck.length-1,o=e.playMode==="local"?(y=e.players[0])==null?void 0:y.id:e.myId,p=e.openVotes[o],d=t.getRankedPlayers().slice(0,5);return`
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
        ${e.players.map(h=>{var b;const v=((b=a.perPlayer)==null?void 0:b[h.id])||{label:"لم يجب",won:!1,earned:0,penalty:0},x=!e.isSpectator&&s.type==="open"&&!p&&h.id!==o&&v.label!=="لم يجب";return`
            <div class="reveal-player-card ${v.won?"is-win":""}">
              <div class="row-between">
                <strong style="font-size:0.84rem;color:${xe(h.color)}">${f(h.name)}</strong>
                <div style="display:flex;align-items:center;gap:4px">
                  ${v.lostHeart?'<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>':""}
                  ${v.penalty>0?`<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${v.penalty}</span>`:""}
                  ${v.earned>0?`<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${v.earned}${v.doubled?" (×2)":""}</span>`:""}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${f(v.label)}</div>
              ${x?`
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${f(h.id)}">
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
        ${d.map((h,v)=>`
          <div class="leaderboard-row ${v===0?"is-first":""}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${xe(h.color)}">${v+1}</span>
              <strong style="font-size:0.9rem">${f(h.name)}</strong>
              ${h.streak>=2?`<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${h.streak}×</span>`:""}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)">${h.score}</strong>
          </div>
        `).join("")}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${ut.map(h=>`
          <button
            type="button"
            class="reaction-btn"
            data-action="send-reaction"
            data-reaction="${h.id}"
            aria-label="${h.label}"
            title="${h.label}"
            style="color:${h.color}"
          >${u(h.icon,19,2.2)}</button>
        `).join("")}
      </div>

      ${q({screenLevel:!0,ctaHtml:`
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
  `}function ji(e){return e>=85?{label:"توأم روح حقيقي 💘",desc:"تطابق استثنائي في الذوق والمشاعر والتفاصيل!"}:e>=65?{label:"كيمياء نارية 🔥",desc:"انسجام قوي جداً وتفاهم واضح بينكما!"}:e>=45?{label:"انسجام جميل ✨",desc:"نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!"}:{label:"عالم من المفاجآت 🌙",desc:"اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!"}}function Ki(e,t){var H;const s=t.getRankedPlayers(),a=s[0],n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),i=e.gameMode==="teams"&&!e.isVip,o=e.gameMode==="survival"&&!e.isVip,p=e.gameMode==="buzzer"&&!e.isVip,d=e.isVip&&e.vipMode==="compat",y=i?t.getTeamScores():null,h=i?y.red>y.gold?"الفريق القرمزي":y.gold>y.red?"الفريق الذهبي":"تعادل الفريقين!":"",v=Math.max(1,e.history.length),x=e.history.some(T=>(T==null?void 0:T.type)==="trivia"),b=d?e.history.filter(T=>T.compatMatched).length:0,c=d?Math.round(b/v*100):0,S=d?ji(c):null,r=d?"نتيجة مقياس التوافق (VIP)":e.isDaily?"تحدي اليوم العالمي":e.isMostLikely?"نتائج «مين فينا؟»":p?"بطل الجرس السريع":i?"بطل تحدي الفرق":o?"الناجي الأخير في طور البقاء":e.isKids?"بطل مغامرة الأطفال":e.isEnglish?"English Trivia Champion":"زعيم الشلة لهذه الجلسة",I=[...s].filter(T=>T.speedSamples>0).sort((T,B)=>T.totalSpeedMs/T.speedSamples-B.totalSpeedMs/B.speedSamples)[0],D=[...s].filter(T=>T.correctCount>0).sort((T,B)=>B.correctCount-T.correctCount)[0],z=[...s].sort((T,B)=>B.bestStreak-T.bestStreak)[0],g=[...s].sort((T,B)=>(B.clutchCount||0)-(T.clutchCount||0))[0],$=[...s].sort((T,B)=>(B.spotlightCount||0)-(T.spotlightCount||0))[0],w=[s[1]||null,s[0]||null,s[2]||null],M=e.lastMatchRewards;return`
    <section class="screen ${e.isVip?"mode-vip":e.isDaily?"mode-daily":e.isMostLikely?"mode-ml":e.isKids?"mode-kids":e.isEnglish?"mode-eng":"mode-main"}" aria-label="نتائج شلتنا">
      <div class="panel bc-console-panel stack-md">
        <div class="bc-ticket-card hero-header">
          <span class="bc-tech-label">SCOREBOARD // FINAL RESULTS</span>
          <span class="pill ${e.isDaily?"is-live":e.isKids?"is-kids":e.isEnglish?"is-eng":"is-gold"}">
            ${u(d?"heart":e.isDaily?"calendar":p?"bell":i?"shield":o?"heart":e.isKids?"smile":e.isEnglish?"globe":"crown",15)}
            <span>${r}</span>
          </span>
          <h1 class="hero-title">
            <span>${f(d?`${c}% توافق!`:i?h:(a==null?void 0:a.name)||"بطل الشلة")}</span>
          </h1>
          <p class="hero-sub tabular">
            ${d?`${S.label} — تطابقت إجابتكما في ${b} من أصل ${v} أسئلة!`:i?`القرمزي ${y.red} نقطة — الذهبي ${y.gold} نقطة`:`جمع ${(a==null?void 0:a.score)||0} نقطة في ${e.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${d?`
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${c}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${c}%</strong>
                <span>${b}/${v} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${S.desc}</p>
          </div>
        `:""}

        ${e.isDaily&&e.dailyResult?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(e.dailyResult.pattern||[]).map(T=>T?"🟩":"🟥").join("")}</div>
            <strong class="tabular">نتيجتك أعلى من ${e.dailyResult.percentile}% من لاعبي اليوم! 🔥 سلسلتك: ${e.dailyResult.streak||1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${u("copy",15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        `:""}

        ${M?`
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${u("sparkles",14)} <span>+${M.earnedXp} XP لملفك</span></span>
            ${(H=M.newlyUnlocked)!=null&&H.length?`
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${M.newlyUnlocked.map(T=>T.title).join("، ")} 🏆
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

        ${!d&&s.length>=2?`
          <div class="podium-grid">
            ${w.map((T,B)=>{const ne=B===1?1:B===0?2:3;return T?`
                <div class="podium-col rank-${ne}">
                  <span style="color:${ne===1?"var(--accent-gold-bright)":"var(--text-muted)"}">
                    ${u(ne===1?"crown":"award",ne===1?26:20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${f(T.name)}</strong>
                  <span class="pill ${ne===1?"is-gold":""} tabular">${T.score} نقطة</span>
                </div>
              `:"<div></div>"}).join("")}
          </div>
        `:""}

        ${d?"":`
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${u("zap",18)}</span>
              <span class="field-label" style="font-size:0.74rem">⚡ البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${f((I==null?void 0:I.name)||"—")}</strong>
              ${I?`<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(I.totalSpeedMs/I.speedSamples/1e3).toFixed(1)}ث</span>`:""}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${u("target",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🎯 القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${f((D==null?void 0:D.name)||(a==null?void 0:a.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${D?`${Math.round(D.correctCount/v*100)}% دقة`:`${(a==null?void 0:a.score)||0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${u("flame",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🔥 ملك السلسلة</span>
              <strong style="font-size:0.86rem">${f((z==null?void 0:z.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(z==null?void 0:z.bestStreak)||0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${u("sparkles",18)}</span>
              <span class="field-label" style="font-size:0.74rem">${g!=null&&g.clutchCount?"🍀 المحظوظ (آخر ثانية)":"😈 نجم الأضواء"}</span>
              <strong style="font-size:0.86rem">${f((g!=null&&g.clutchCount?g.name:$!=null&&$.spotlightCount?$.name:a==null?void 0:a.name)||"—")}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${g!=null&&g.clutchCount?`${g.clutchCount} حاسمة`:"الأكثر حضوراً"}</span>
            </div>
          </div>
        `}

        <div class="stack-xs">
          ${s.map((T,B)=>`
            <div class="leaderboard-row ${B===0?"is-first":""}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${xe(T.color)}">${B+1}</span>
                <strong>${f(T.name)}</strong>
                ${i?`<span class="team-badge ${T.team==="gold"?"is-gold-team":"is-red-team"}">${T.team==="gold"?"ذهبي":"قرمزي"}</span>`:""}
                ${o?`<span class="pill ${T.eliminated?"is-crimson":"is-live"}" style="padding:1px 6px;font-size:0.7rem">${T.eliminated?"مُقصى":`❤ ${T.hearts}`}</span>`:""}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${x?`<span class="pill tabular" style="font-size:0.74rem">صح: ${T.correctCount}</span>`:""}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${T.score}</strong>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="reaction-bar" aria-label="احتفال الشلة">
          ${ut.map(T=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${T.id}"
              aria-label="${T.label}"
              title="${T.label}"
              style="color:${T.color}"
            >${u(T.icon,19,2.2)}</button>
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

        ${q({ctaHtml:`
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
  `}function Wi(e){var v;const t=e.settingsTab==="stats"?"stats":"theme",s=e.activeTheme||"obsidian",a=Us(),n=Ue(),i=Qa(a.xp),o=a.totalQuestions>0?Math.round(a.totalCorrect/a.totalQuestions*100):0,p=Xa(a.catCorrect),d=p?((v=Rs[p])==null?void 0:v.title)||p:"لم تتحدد بعد",y=new Set(a.unlocked||[]),h=Oe.getSeenCount();return`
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
            ${Ct.map(x=>{const b=s===x.id;return`
                <button type="button" class="theme-card ${b?"is-selected":""}" data-action="select-theme" data-theme="${x.id}">
                  <span class="theme-swatch" style="background:${x.bg};border-color:${x.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${x.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${f(x.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${f(x.desc)}</span>
                  </div>
                  ${b?`<span class="pill is-live">${u("check",13)} <span>مُفعّل</span></span>`:""}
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
              <strong class="tabular" style="font-size:1.18rem;color:var(--status-success)">${o}%</strong>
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
            <span class="field-label">الأوسمة والإنجازات (${y.size} / ${jt.length})</span>
            <div class="grid-2">
              ${jt.map(x=>{const b=y.has(x.id);return`
                  <div class="badge-tile ${b?"is-unlocked":"is-locked"}">
                    <span style="color:${b?"var(--accent-gold-bright)":"var(--text-muted)"}">${u(x.icon,18)}</span>
                    <div style="min-width:0">
                      <strong style="display:block;font-size:0.82rem">${f(x.title)}</strong>
                      <span style="font-size:0.7rem;color:var(--text-muted);display:block">${f(x.desc)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>
        `}
      </div>
    </div>
  `}function Gt(e,t,s,a,n,i){e.beginPath(),e.moveTo(t+i,s),e.lineTo(t+a-i,s),e.quadraticCurveTo(t+a,s,t+a,s+i),e.lineTo(t+a,s+n-i),e.quadraticCurveTo(t+a,s+n,t+a-i,s+n),e.lineTo(t+i,s+n),e.quadraticCurveTo(t,s+n,t,s+n-i),e.lineTo(t,s+i),e.quadraticCurveTo(t,s,t+i,s),e.closePath()}async function Ui(e,t,s=null){var g;if(typeof document<"u"&&((g=document.fonts)!=null&&g.ready))try{await Promise.race([document.fonts.ready,new Promise($=>setTimeout($,1200))])}catch{}const a=document.createElement("canvas");a.width=1080,a.height=1350;const n=a.getContext("2d");if(!n)return!1;const i=n.createLinearGradient(0,0,1080,1350);i.addColorStop(0,"#09090F"),i.addColorStop(.5,"#13101B"),i.addColorStop(1,"#08080C"),n.fillStyle=i,n.fillRect(0,0,1080,1350);const o=n.createRadialGradient(220,220,10,220,220,420);o.addColorStop(0,"rgba(225, 29, 72, 0.28)"),o.addColorStop(1,"rgba(225, 29, 72, 0)"),n.fillStyle=o,n.fillRect(0,0,1080,1350);const p=n.createRadialGradient(860,1080,10,860,1080,460);p.addColorStop(0,"rgba(245, 158, 11, 0.24)"),p.addColorStop(1,"rgba(245, 158, 11, 0)"),n.fillStyle=p,n.fillRect(0,0,1080,1350),Gt(n,56,56,968,1238,42),n.fillStyle="rgba(18, 19, 28, 0.88)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(251, 191, 36, 0.45)",n.stroke(),n.textAlign="center",n.direction="rtl",Gt(n,370,112,340,62,31),n.fillStyle="rgba(225, 29, 72, 0.22)",n.fill(),n.strokeStyle="rgba(244, 63, 94, 0.55)",n.lineWidth=2,n.stroke(),n.fillStyle="#FDA4AF",n.font="800 30px Cairo, sans-serif",n.fillText("تحدي شلتنا أونلاين",540,153);const d=t[0];let y="زعيم الشلة لهذه الجلسة",h=(d==null?void 0:d.name)||"بطل الشلة",v=`${(d==null?void 0:d.score)||0} نقطة  •  ${e.history.length} جولات`;if(e.isVip&&e.vipMode==="compat"){const $=Math.max(1,e.history.length),w=e.history.filter(L=>L.compatMatched).length,M=Math.round(w/$*100);y="مقياس توافق الشريكين (VIP)",h=`${M}% توافق!`,v=`تطابق في ${w} من ${$} جولات`}else e.isDaily&&e.dailyResult?(y="تحدي اليوم العالمي — شلتنا",h=`${e.dailyResult.correctCount} / ${e.dailyResult.total} صح`,v=`${(d==null?void 0:d.score)||0} نقطة  •  أعلى من ${e.dailyResult.percentile}%`):e.gameMode==="teams"&&s?(y="بطل تحدي الفرق",s.red>s.gold?h="الفريق القرمزي":s.gold>s.red?h="الفريق الذهبي":h="تعادل تاريخي بين الفريقين!",v=`القرمزي ${s.red}  VS  الذهبي ${s.gold}`):e.gameMode==="buzzer"?y="بطل الجرس السريع":e.gameMode==="survival"?y="الناجي الأخير في طور البقاء":e.isMostLikely?y="بطل «مين فينا؟»":e.isKids?y="بطل مغامرة الأطفال":e.isEnglish&&(y="English Trivia Champion");n.fillStyle="#FBBF24",n.font="700 36px Cairo, sans-serif",n.fillText(y,540,260),n.fillStyle="#FFFFFF",n.font="900 78px Cairo, sans-serif",n.fillText(h.slice(0,22),540,368),n.fillStyle="#CBD5E1",n.font="700 34px Cairo, sans-serif",n.fillText(v,540,440);const x=t.slice(0,5);let b=520;x.forEach(($,w)=>{Gt(n,110,b,860,108,22),n.fillStyle=w===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.04)",n.fill(),n.strokeStyle=w===0?"rgba(251, 191, 36, 0.5)":"rgba(255, 255, 255, 0.1)",n.lineWidth=2,n.stroke(),n.fillStyle=w===0?"#FBBF24":"#94A3B8",n.font="900 36px Cairo, sans-serif",n.textAlign="right",n.fillText(`#${w+1}  ${$.name}`,925,b+66),n.fillStyle="#FBBF24",n.font="800 36px Cairo, sans-serif",n.textAlign="left",n.fillText(`${$.score} نقطة`,155,b+66),b+=126});const c=[...t].filter($=>$.speedSamples>0).sort(($,w)=>$.totalSpeedMs/$.speedSamples-w.totalSpeedMs/w.speedSamples)[0],S=[...t].sort(($,w)=>(w.bestStreak||0)-($.bestStreak||0))[0];if(c||S){n.textAlign="center",n.fillStyle="#94A3B8",n.font="700 28px Cairo, sans-serif";const $=[];c&&$.push(`⚡ البرق: ${c.name}`),S&&S.bestStreak>=2&&$.push(`🔥 السلسلة: ${S.name} (${S.bestStreak}×)`),$.length&&n.fillText($.join("   •   "),540,1175)}n.textAlign="center",n.fillStyle="#64748B",n.font="600 26px Cairo, sans-serif",n.fillText("akanatry.github.io/nabd-game",540,1230);const r=await new Promise($=>a.toBlob($,"image/png"));if(!r)return!1;const I=new File([r],"shillatna-winner.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[I]}))try{return await navigator.share({title:"نتيجة تحدي شلتنا",text:`${y}: ${h} (${v})`,files:[I]}),"shared"}catch{}const D=URL.createObjectURL(r),z=document.createElement("a");return z.href=D,z.download="shillatna-winner.png",document.body.appendChild(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(D),5e3),"downloaded"}let wt=null;function Ve(){wt&&(clearInterval(wt),wt=null)}function Js(){Ve(),wt=setInterval(()=>{const e=l.state,t=e.tabooState;if(!e.isTaboo||e.screen!=="play"||!t||t.phase!=="turn"){Ve();return}const s=Math.floor((Date.now()-(t.turnStartedAt||Date.now()))/1e3),a=Math.max(0,(t.turnDurationSec||60)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("taboo-timer-value"),i=document.getElementById("taboo-timer-pill");n&&(n.textContent=`${a}ث`),i&&i.classList.toggle("is-urgent",a<=8),a>0&&a<=5&&m.tick(!0),a===0&&(Ve(),(e.playMode==="local"||e.role==="host")&&Qi())},250)}function Wt(e,t=!1){const s=l.state;if(s.playMode!=="online"||s.role!=="host"||!s.tabooState)return;const a=s.tabooState,n=a.cards[a.cardIndex]||null,i=a.describerId,o=s.players.find(x=>x.id===e),p=!t&&e===i,d=o?o.team===a.activeTeam:!1,y=t?!1:p||!d,h=a.phase==="turn"?Math.floor((Date.now()-(a.turnStartedAt||Date.now()))/1e3):0,v=a.phase==="turn"?Math.max(0,(a.turnDurationSec||60)-h):a.timeLeft;C.sendToGuest(e,"TABOO_SYNC",{phase:a.phase,roundNum:a.roundNum,totalRounds:a.totalRounds,activeTeam:a.activeTeam,describerId:i,describerName:a.describerName,redScore:a.redScore,goldScore:a.goldScore,turnHits:a.turnHits,turnFaults:a.turnFaults,turnSkips:a.turnSkips,turnDurationSec:a.turnDurationSec,turnStartedAt:a.turnStartedAt,timeLeft:v,card:y?n:null,canSeeCard:y,isDescriber:p,isSpectator:t,players:s.players})}function yt(){const e=l.state;if(!(e.playMode!=="online"||e.role!=="host"||!e.tabooState)){for(const t of e.players)t.id!==e.myId&&Wt(t.id,!1);for(const t of e.spectators||[])Wt(t.id,!0)}}function Ss(){const e=l.state,t=Va(e.tabooCat||"tb_all",60),s=e.players.map((i,o)=>({...i,team:i.team||(o%2===0?"red":"gold"),score:0})),a=s.find(i=>i.team==="red")||s[0],n={phase:"ready",cards:t,cardIndex:0,roundNum:1,totalRounds:Math.max(4,Math.min(8,s.length*2)),activeTeam:(a==null?void 0:a.team)||"red",describerId:(a==null?void 0:a.id)||"",describerName:(a==null?void 0:a.name)||"لاعب 1",redIdx:0,goldIdx:0,redScore:0,goldScore:0,turnHits:0,turnFaults:0,turnSkips:0,turnDurationSec:e.tabooDurationSec||60,turnStartedAt:0,timeLeft:e.tabooDurationSec||60};l.setState({screen:"play",isTaboo:!0,players:s,tabooState:n,errorMsg:""}),m.joined(),yt()}function Yi(){const t=l.state.tabooState;if(!t||t.phase!=="ready")return;const s={...t,phase:"turn",turnHits:0,turnFaults:0,turnSkips:0,turnStartedAt:Date.now(),timeLeft:t.turnDurationSec};l.setState({tabooState:s}),m.buzzer(),Js(),yt()}function ea(e){const t=l.state,s=t.tabooState;if(!s||s.phase!=="turn")return;if(t.playMode==="online"&&t.role!=="host"){C.sendToHost("TABOO_ACTION",{kind:e});return}let{redScore:a,goldScore:n,turnHits:i,turnFaults:o,turnSkips:p,cardIndex:d}=s;e==="correct"?(s.activeTeam==="gold"?n+=1:a+=1,i+=1,m.match()):e==="fault"?(s.activeTeam==="gold"?n=Math.max(0,n-1):a=Math.max(0,a-1),o+=1,m.mismatch(),_("كلمة ممنوعة! (-1 نقطة)","error")):e==="skip"&&(p+=1,m.tap()),d=s.cards.length?(d+1)%s.cards.length:0,l.setState({tabooState:{...s,redScore:a,goldScore:n,turnHits:i,turnFaults:o,turnSkips:p,cardIndex:d}}),yt()}function Qi(){Ve();const t=l.state.tabooState;if(!t||t.phase!=="turn")return;const s=t.roundNum>=t.totalRounds,a={...t,phase:s?"done":"turn_end",timeLeft:0};l.setState({tabooState:a}),s?(m.fanfare(),ae(55)):m.pop(),yt()}function Xi(){const e=l.state,t=e.tabooState;if(!t||t.phase!=="turn_end")return;const s=t.activeTeam==="red"?"gold":"red",a=e.players.filter(y=>y.team!=="gold"),n=e.players.filter(y=>y.team==="gold");let i=t.redIdx,o=t.goldIdx,p;s==="gold"&&n.length?(p=n[o%n.length],o+=1):a.length?(p=a[i%a.length],i+=1):p=e.players[t.roundNum%e.players.length];const d={...t,phase:"ready",roundNum:t.roundNum+1,activeTeam:s,describerId:(p==null?void 0:p.id)||"",describerName:(p==null?void 0:p.name)||"لاعب",redIdx:i,goldIdx:o,cardIndex:t.cards.length?(t.cardIndex+1)%t.cards.length:0,timeLeft:t.turnDurationSec};l.setState({tabooState:d}),m.tap(),yt()}let kt=null;function fe(){kt&&(clearInterval(kt),kt=null)}function Jt(){fe(),kt=setInterval(()=>{const e=l.state,t=e.spyState;if(!e.isSpy||e.screen!=="play"||!t||t.phase!=="discuss"){fe();return}const s=Math.floor((Date.now()-(t.startedAt||Date.now()))/1e3),a=Math.max(0,(t.durationSec||180)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("spy-timer-val"),i=document.getElementById("spy-timer-pill");if(n){const o=Math.floor(a/60),p=String(a%60).padStart(2,"0");n.textContent=`${o}:${p}`}i&&i.classList.toggle("is-urgent",a<=20),a>0&&a<=5&&m.tick(!0),a===0&&(fe(),(e.playMode==="local"||e.role==="host")&&(_("انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!","gold"),ta()))},250)}function Ms(){fe();const e=l.state,t=e.players.length>=7?2:1,s=Ns(e.players,e.spyCat,t);l.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"reveal_roles",revealIdx:0,cardVisible:!1,durationSec:e.spyDurationSec||180,startedAt:0,timeLeft:e.spyDurationSec||180,votes:{},winner:null,resultHeadline:""}})}function Cs(){fe();const e=l.state;if(e.players.length<3){_("يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس","error");return}const t=e.players.length>=7?2:1,s=Ns(e.players,e.spyCat,t),a=e.spyDurationSec||180;for(const i of e.players){if(i.id===e.myId)continue;const o=s.spyIds.includes(i.id);C.sendToGuest(i.id,"SPY_ROLE",{isSpy:o,word:o?"":s.secretWord,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players})}for(const i of e.spectators||[])C.sendToGuest(i.id,"SPY_ROLE",{isSpy:!1,word:"",isSpectator:!0,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players});const n=s.spyIds.includes(e.myId);l.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"discuss",myIsSpy:n,myWord:n?"":s.secretWord,cardVisible:!1,durationSec:a,startedAt:Date.now(),timeLeft:a,votes:{},winner:null,resultHeadline:""}}),Jt()}function ta(){fe();const e=l.state,t=e.spyState;if(!t)return;const s={...t,phase:"vote",votes:{}};l.setState({spyState:s}),e.playMode==="online"&&e.role==="host"&&C.broadcast("SPY_STATE",{phase:"vote",votes:{}})}function sa(e){const t=l.state,s=t.spyState;if(!s)return;if(e&&s.spyIds.includes(e)){const p={...s,phase:"spy_guess"};l.setState({spyState:p}),m.pop(),t.playMode==="online"&&t.role==="host"&&C.broadcast("SPY_STATE",{phase:"spy_guess",spyIds:s.spyIds,guessOptions:s.guessOptions,votes:s.votes});return}const n=t.players.find(p=>p.id===e),i=n?`الشلة اتهمت ${n.name} وهو بريء! الجاسوس أفلت بالفوز!`:"تعادل في التصويت! الجاسوس أفلت بالفوز!",o={...s,phase:"result",winner:"spy",resultHeadline:i};l.setState({spyState:o}),Qt({won:!1,isSpy:!0}),m.match(),ae(50),t.playMode==="online"&&t.role==="host"&&C.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"spy",resultHeadline:i,votes:s.votes})}function aa(e,t){const s=l.state,a=s.spyState;if(!a||a.phase!=="vote"||!s.players.some(i=>i.id===t))return;if(s.playMode==="local"){m.lockIn(),sa(t);return}if(s.role==="guest"){if(a.votes[s.myId]||t===s.myId)return;m.lockIn(),C.sendToHost("SPY_VOTE",{targetId:t}),l.setState({spyState:{...a,votes:{...a.votes,[s.myId]:t}}});return}if(a.votes[e]||t===e)return;const n={...a.votes,[e]:t};l.setState({spyState:{...a,votes:n}}),m.tap(),C.broadcast("SPY_STATE",{phase:"vote",votes:n}),Object.keys(n).length>=s.players.length&&es()}function es(){const t=l.state.spyState;if(!t||t.phase!=="vote")return;const s={};for(const p of Object.values(t.votes||{}))s[p]=(s[p]||0)+1;const a=Object.entries(s),n=a.length?Math.max(...a.map(([,p])=>p)):0,i=a.filter(([,p])=>p===n&&n>0).map(([p])=>p),o=i.length===1?i[0]:null;sa(o)}function qi(e){const t=l.state,s=t.spyState;if(!t.isSpy||t.screen!=="play"||!s||s.phase==="result")return;const a=new Set(t.players.map(i=>i.id));if((s.spyIds||[]).filter(i=>a.has(i)).length===0){fe();const i="غادر الجاسوس الغرفة! فازت الشلة!";l.setState({spyState:{...s,phase:"result",winner:"crew",resultHeadline:i}}),m.fanfare(),ae(50),t.playMode==="online"&&t.role==="host"&&C.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"crew",resultHeadline:i,votes:s.votes||{}});return}if(s.phase==="vote"){const i={...s.votes||{}};delete i[e];for(const[o,p]of Object.entries(i))p===e&&delete i[o];l.setState({spyState:{...s,votes:i}}),t.playMode==="online"&&t.role==="host"&&(C.broadcast("SPY_STATE",{phase:"vote",votes:i}),t.players.length>0&&Object.keys(i).length>=t.players.length&&es())}}function na(e,t){const s=l.state,a=s.spyState;if(!a||a.phase!=="spy_guess")return;if(s.playMode==="online"&&s.role==="guest"){if(!a.myIsSpy)return;m.lockIn(),C.sendToHost("SPY_GUESS",{word:t});return}if(s.playMode==="online"&&!a.spyIds.includes(e))return;const n=t===a.secretWord,i=n?"spy":"crew",o=n?"كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!":`كفو يا شلة! الجاسوس خمّن «${t}» وطلعت غلط — فازت الشلة!`;l.setState({spyState:{...a,phase:"result",winner:i,resultHeadline:o}}),Qt({won:i==="crew",isSpy:!0}),m.fanfare(),ae(60),s.playMode==="online"&&s.role==="host"&&C.broadcast("SPY_STATE",{phase:"result",spyIds:a.spyIds,secretWord:a.secretWord,winner:i,resultHeadline:o,votes:a.votes})}Ua();const ee=document.getElementById("app"),ts=new URLSearchParams(window.location.search);let Pe=(ts.get("room")||"").replace(/\D/g,"").slice(0,4),xt=null,St=null,je=null,Mt=null,Tt="",Ts=0,Es=0,Ft=!1,Fe=null;const Ke={isVip:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],spyState:null,tabooState:null};function pt(){je&&(clearInterval(je),je=null),Mt&&(clearTimeout(Mt),Mt=null)}function Ut(){St&&(clearInterval(St),St=null)}function ia(){Ut(),St=setInterval(async()=>{const e=l.state;if(!e.isVip||e.playMode!=="online"){Ut();return}const t=e.role==="host"?e.vipHostToken:Tt;if(t)try{const s=await di(t);s!=null&&s.ok&&s.token&&(e.role==="host"?(l.state.vipHostToken=s.token,C.vipHostToken=s.token):Tt=s.token)}catch{}},720*1e3)}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>{e.update().catch(()=>{})}).catch(()=>{})});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Fe=e,l.state.canInstallPwa=!0,l.state.showSettingsModal&&We()});window.addEventListener("appinstalled",()=>{Fe=null,l.state.canInstallPwa=!1,l.state.showSettingsModal&&We(),_("تم تثبيت شلتنا كتطبيق على جهازك!","gold")});function be(){xt&&(clearInterval(xt),xt=null)}function me(){be(),xt=setInterval(()=>{const e=l.state;if(e.screen!=="play"||e.phase!=="question"){be();return}if(e.gameMode==="buzzer"&&e.buzzerHolder&&e.buzzerDeadline){Date.now()>=e.buzzerDeadline&&(e.playMode==="local"?l.submitBuzzerLocal(e.buzzerHolder,"").resolved?Lt():(m.mismatch(),_("انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔","error")):e.buzzerHolder===e.myId?C.sendToServer("BUZZ_ANSWER",{value:"",roundIndex:e.currentIndex}):e.role==="host"&&Date.now()>=e.buzzerDeadline+1200&&Es!==e.buzzerDeadline&&(Es=e.buzzerDeadline,C.sendToServer("BUZZ_TIMEOUT",{roundIndex:e.currentIndex})));return}const t=Math.floor((Date.now()-(e.roundStartedAt||Date.now()))/1e3),s=Math.max(0,(e.roundDurationSec||15)-t);if(s===e.timeLeft&&s>0)return;l.state.timeLeft=s;const a=document.getElementById("hud-timer-value"),n=document.getElementById("hud-timer");a&&(a.textContent=`${s}ث`),n&&n.classList.toggle("is-urgent",s<=4),s>0&&s<=5&&m.tick(!0),s===0&&(be(),Zi())},250)}function Zi(){var a;const e=l.state,t=(((a=document.getElementById("open-answer-input"))==null?void 0:a.value)||"").trim().slice(0,90);if(e.playMode==="local"){if(e.gameMode==="buzzer"){Lt();return}const n=l.activePlayerId;n&&e.answers[n]===void 0&&l.recordAnswer(n,t),ra();return}const s=e.players.find(n=>n.id===e.myId);s&&!s.eliminated&&e.answers[e.myId]===void 0&&(l.recordAnswer(e.myId,t),(C.serverAuthority||e.role==="guest")&&C.sendToServer("SUBMIT_ANSWER",{value:t,roundIndex:e.currentIndex})),e.role==="host"&&setTimeout(()=>{l.state.phase==="question"&&(C.serverAuthority?C.sendToServer("FORCE_REVEAL",{}):At())},450)}function Lt(){var s,a,n;be();const e=l.evaluateRound();if(!e)return;const t=l.state.playMode==="local"?(s=l.state.players[0])==null?void 0:s.id:l.state.myId;(n=(a=e.perPlayer)==null?void 0:a[t])!=null&&n.won?(m.match(),ae(34)):m.mismatch()}function At(){var s,a;if(l.state.phase!=="question")return;be();const e=l.state.currentIndex,t=l.evaluateRound();t&&(C.broadcast("REVEAL_SYNC",{roundIndex:e,players:l.state.players,answers:l.state.answers,result:t}),(a=(s=t.perPlayer)==null?void 0:s[l.state.myId])!=null&&a.won?(m.match(),ae(34)):m.mismatch())}function rt(e){const t=new URL(window.location.href);return t.searchParams.delete("vip"),t.searchParams.delete("vipRoom"),t.searchParams.set("room",e),t.toString()}function Is(e){const t=new URL(window.location.href);return t.searchParams.delete("room"),t.searchParams.delete("vip"),t.searchParams.set("vipRoom",e),t.toString()}function oa(){for(const e of Object.values(Bs)){const t=new Image;t.src=e.src}}function Ji(){const e=l.state,t=document.getElementById("hud-answered-count");if(t){const a=e.players.filter(n=>!n.eliminated).length||e.players.length;t.textContent=`${Object.keys(e.answers).length}/${a}`}const s=document.getElementById("waiting-roster");if(s)for(const a of e.players){const n=e.answers[a.id]!==void 0,i=s.querySelector(`[data-wait-id="${CSS.escape(a.id)}"]`);if(!i)continue;i.classList.toggle("is-answered",n);const o=i.querySelector(".wait-status");o&&(o.textContent=n?"جاوب!":"يفكر...",o.style.color=n?"var(--status-success)":"var(--text-muted)")}}li({startTimer:me,stopTimer:be,triggerHostReveal:At,patchAnswerProgress:Ji,onHostSpyVote:aa,onHostSpyGuess:na,onHostSpyLeave:qi,onGuestSpyTimerStart:Jt,onSpyTimerStop:fe,onHostTabooAction:ea,onHostTabooSyncGuest:Wt,onGuestTabooTimerStart:Js,onTabooTimerStop:Ve});let zs="";function We(){const e=document.getElementById("open-answer-input"),t=e?e.value:null,s=e&&document.activeElement===e,a=s?e.selectionStart:null,n=l.state,i=m.muted;ee.classList.toggle("is-home-shell",n.screen==="home");let o="";n.screen==="home"?o=xi(n,Pe):n.screen==="lobby"?o=Ai(n):n.screen==="play"?o=Oi(n,l):n.screen==="summary"&&(o=Ki(n,l));const p=n.showSettingsModal||n.showThemeModal||n.showStatsModal;if(ee.innerHTML=`
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${Oa?`
          <span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة">
            <span>${Pa}</span>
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
    ${o}
    ${p?Wi(n):""}
    ${n.showVipWheel&&n.screen==="play"?qt(n):""}
  `,n.screen==="home"?ki({onLaunchAction(d){if(!d)return;const y=ee.querySelector(`.kc-card-cta[data-action="${CSS.escape(d)}"]`);y&&y.click()}}):(vi(),n.screen==="lobby"&&zs!=="lobby"&&$i()),zs=n.screen,requestAnimationFrame(()=>Xs(ee)),t!==null){const d=document.getElementById("open-answer-input");if(d&&(d.value=t,s&&(d.focus(),typeof a=="number")))try{d.setSelectionRange(a,a)}catch{}}}l.subscribe(We);function Et(e){return String(e||"").replace(/[٠-٩]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[۰-۹]/g,t=>String(t.charCodeAt(0)-1776)).replace(/\D/g,"")}function _t(){const e=Array.from(ee.querySelectorAll(".bc-otp-box"));e.length&&(Pe=e.map(t=>Et(t.value).slice(0,1)).join("").slice(0,4),e.forEach(t=>t.classList.toggle("is-filled",!!t.value)))}ee.addEventListener("input",e=>{var s,a;if((s=e.target.classList)!=null&&s.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),i=Et(e.target.value),o=Array.from(ee.querySelectorAll(".bc-otp-box"));if(i.length>1){i.slice(0,4).split("").forEach((d,y)=>{o[y]&&(o[y].value=d)});const p=Math.min(3,i.length);(a=o[p])==null||a.focus()}else e.target.value=i.slice(0,1),e.target.value&&(m.tap(1),o[n+1]&&o[n+1].focus());_t();return}const t=e.target.dataset.input;if(t){if(t==="myName")l.state.myName=e.target.value,localStorage.setItem(`${pe}name`,e.target.value);else if(t==="joinCode"){const n=Et(e.target.value).slice(0,4);e.target.value=n,Pe=n}else if(t==="localName"){const n=Number(e.target.dataset.index),i=[...l.state.localNames];i[n]=e.target.value,l.state.localNames=i,localStorage.setItem(`${pe}local_names`,JSON.stringify(i))}}});ee.addEventListener("paste",e=>{var a,n,i;if(!((a=e.target.classList)!=null&&a.contains("bc-otp-box")))return;const t=Et(((n=e.clipboardData)==null?void 0:n.getData("text"))||"").slice(0,4);if(!t)return;e.preventDefault();const s=Array.from(ee.querySelectorAll(".bc-otp-box"));s.forEach((o,p)=>{o.value=t[p]||""}),_t(),(i=s[Math.min(3,t.length-1)])==null||i.focus()});ee.addEventListener("keydown",e=>{var t,s,a;if((t=e.target.classList)!=null&&t.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),i=Array.from(ee.querySelectorAll(".bc-otp-box"));e.key==="Backspace"&&!e.target.value&&i[n-1]?(m.tap(-1),i[n-1].value="",i[n-1].focus(),_t()):e.key==="ArrowLeft"&&i[n-1]?(e.preventDefault(),i[n-1].focus()):e.key==="ArrowRight"&&i[n+1]?(e.preventDefault(),i[n+1].focus()):e.key==="Enter"&&(e.preventDefault(),(s=ee.querySelector('[data-action="join-room"]'))==null||s.click());return}e.key==="Enter"&&e.target.dataset.input==="joinCode"&&(e.preventDefault(),(a=ee.querySelector('[data-action="join-room"]'))==null||a.click())});document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const t=l.state;if(t.showSettingsModal||t.showThemeModal||t.showStatsModal)l.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(t.showDailyModal)l.setState({showDailyModal:!1});else if(t.showMostLikelyGate)l.setState({showMostLikelyGate:!1});else if(t.showTabooGate)l.setState({showTabooGate:!1});else if(t.showVipWheel)l.setState({showVipWheel:!1});else if(t.showSpyGate)l.setState({showSpyGate:!1});else if(t.showKidsGate)l.setState({showKidsGate:!1});else if(t.showEnglishGate)l.setState({showEnglishGate:!1});else if(t.showVipGate)l.setState({showVipGate:!1,vipGateError:""});else if(t.pendingVipInvite){try{window.history.replaceState({},"",window.location.pathname)}catch{}l.setState({pendingVipInvite:"",vipGateError:""})}else t.showCustomModal&&l.setState({showCustomModal:!1})});ee.addEventListener("submit",e=>{var s,a,n,i;const t=e.target.closest("form");if(t){if(e.preventDefault(),t.dataset.form==="open-answer"){const o=t.querySelector("#open-answer-input"),p=((o==null?void 0:o.value)||"").trim();if(!p){_("اكتب إجابتك أولاً","error"),o==null||o.focus();return}la(p);return}if(t.dataset.form==="vip-enter"){const o=(((s=t.querySelector("#vip-name-input"))==null?void 0:s.value)||"").trim(),p=(((a=t.querySelector("#vip-pass-input"))==null?void 0:a.value)||"").trim();so(o,p);return}if(t.dataset.form==="vip-guest-join"){const o=(((n=t.querySelector("#vip-guest-name-input"))==null?void 0:n.value)||"").trim();ao(o);return}if(t.dataset.form==="vip-custom-q"){const o=t.querySelector("#vip-custom-q-input"),p=((o==null?void 0:o.value)||"").trim().slice(0,140);if(!p)return;const d=l.state.vipCustomQuestions||[];if(d.length>=10)return;const y=[...d,{id:`vip-cust-${Date.now()}`,type:"open",text:p,placeholder:"اكتب إجابتك بصراحة...",art:"candle"}];l.setState({vipCustomQuestions:y}),m.pop(),_(`تمت إضافة سؤالك الخاص للجلسة (${y.length}/10)`,"gold");return}if(t.dataset.form==="custom-question"){const o=(((i=t.querySelector("#custom-q-input"))==null?void 0:i.value)||"").trim();if(!o)return;const p=l.state,d=p.playMode==="online"?p.myId:"local-host",y=p.customCountByPlayer[d]||0;if(y>=3){_("وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)","error"),l.setState({showCustomModal:!1});return}const h=p.players.find(x=>x.id===p.myId),v=p.playMode==="online"?(h==null?void 0:h.name)||"عضو":"";if(l.setState({customCountByPlayer:{...p.customCountByPlayer,[d]:y+1},showCustomModal:!1}),p.playMode==="online"&&C.serverAuthority){C.sendToServer("CUSTOM_Q",{text:o,author:v});return}l.injectCustomQuestion(o,v),p.playMode==="online"&&(p.role==="host"?C.broadcast("CUSTOM_Q",{text:o,author:v}):C.sendToHost("CUSTOM_Q",{text:o,author:v})),m.pop(),_("تمت إضافة سؤالك للجولة الجاية!","gold")}}});ee.addEventListener("click",async e=>{var n;const t=e.target.closest("[data-action]");if(!t)return;const s=t.dataset.action,a=l.state;if(s==="toggle-mute")m.toggleMute(),We();else if(s==="open-settings-modal")m.tap(),l.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-settings-modal"||s==="close-settings-modal-bg"&&e.target===t)l.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(s==="set-settings-tab")m.tap(),l.setState({settingsTab:t.dataset.tab==="stats"?"stats":"theme"});else if(s==="open-theme-modal")m.tap(),l.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-theme-modal"||s==="close-theme-modal-bg"&&e.target===t)l.setState({showSettingsModal:!1,showThemeModal:!1});else if(s==="select-theme"){m.pop();const i=Ks(t.dataset.theme);l.setState({activeTheme:i}),_("تم تغيير مظهر شلتنا بنجاح","gold")}else if(s==="open-stats-modal")m.tap(),l.setState({showSettingsModal:!0,settingsTab:"stats"});else if(s==="close-stats-modal"||s==="close-stats-modal-bg"&&e.target===t)l.setState({showSettingsModal:!1,showStatsModal:!1});else if(s==="open-daily-modal")m.tap(),l.setState({showDailyModal:!0,errorMsg:""});else if(s==="close-daily-modal"||s==="close-daily-modal-bg"&&e.target===t)l.setState({showDailyModal:!1});else if(s==="start-daily-challenge"){m.joined();const i=oe("local-0",a.myName||"بطل اليوم",0,!0);l.setState({isDaily:!0,isMostLikely:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showDailyModal:!1,playMode:"local",role:"host",myId:i.id,players:[i]}),l.startMatch(),me()}else if(s==="share-daily-result"){m.stamp();const i=a.dailyResult||Yt();if(i){const o=Ue();await bt(Wa(i,o.currentStreak||1),"تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥")}}else if(s==="open-ml-gate")m.tap(),l.setState({showMostLikelyGate:!0,errorMsg:""});else if(s==="close-ml-gate"||s==="close-ml-gate-bg"&&e.target===t)l.setState({showMostLikelyGate:!1});else if(s==="set-ml-gate-mode")m.tap(),l.setState({mlGateMode:t.dataset.mode});else if(s==="select-ml-cat")m.tap(),l.setState({mostLikelyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="start-ml-local"){m.joined();const i=Math.max(2,a.localPlayerCount||3),o=Array.from({length:i},(p,d)=>oe(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));l.setState({isMostLikely:!0,isDaily:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showMostLikelyGate:!1,players:o,playMode:"local",role:"host",myId:o[0].id}),l.startMatch(),me()}else if(s==="create-ml-online")await Ge({isMostLikely:!0});else if(s==="open-taboo-gate")m.tap(),l.setState({showTabooGate:!0,errorMsg:""});else if(s==="close-taboo-gate"||s==="close-taboo-gate-bg"&&e.target===t)l.setState({showTabooGate:!1});else if(s==="set-taboo-gate-mode")m.tap(),l.setState({tabooGateMode:t.dataset.mode});else if(s==="select-taboo-cat")m.tap(),l.setState({tabooCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="select-taboo-duration")m.tap(),l.setState({tabooDurationSec:Number(t.dataset.seconds)||60}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="select-taboo-count"){m.tap();const i=Number(t.dataset.count)||4,o=[2,4,6,8].includes(i)?i:4;l.setState({tabooPlayerCount:o})}else if(s==="start-taboo-local"){const i=a.tabooPlayerCount||4,o=[2,4,6,8].includes(i)?i:4,p=Array.from({length:o},(d,y)=>oe(`local-${y}`,a.localNames[y]||`لاعب ${y+1}`,y,y===0));l.setState({isTaboo:!0,isMostLikely:!1,isDaily:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,showTabooGate:!1,players:p,playMode:"local",role:"host",myId:p[0].id}),Ss()}else if(s==="create-taboo-online")await Ge({isTaboo:!0});else if(s==="start-taboo-online"||s==="taboo-replay")Ss();else if(s==="taboo-begin-turn")Yi();else if(s==="taboo-act")ea(t.dataset.kind);else if(s==="taboo-next-turn")Xi();else if(s==="buzz-claim"){const i=t.dataset.player||a.myId;a.playMode==="online"?C.sendToServer("BUZZ_CLAIM",{roundIndex:a.currentIndex}):l.claimBuzzerLocal(i)&&m.buzzer()}else if(s==="buzz-answer"){const i=t.dataset.value;a.playMode==="online"?(m.lockIn(),C.sendToServer("BUZZ_ANSWER",{value:i,roundIndex:a.currentIndex})):(m.lockIn(),l.submitBuzzerLocal(a.buzzerHolder,i).resolved?Lt():(m.mismatch(),_("إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔","error")))}else if(s==="transfer-host"){if(a.role!=="host"||a.playMode!=="online")return;const i=t.dataset.player;if(!i)return;m.pop(),C.sendToServer("TRANSFER_HOST",{targetId:i})}else if(s==="select-vip-mode"){m.tap();const i=t.dataset.mode==="compat"?"compat":"classic";l.setState({vipMode:i}),a.screen==="lobby"&&a.role==="host"&&K()}else if(s==="remove-vip-custom-q"){const i=Number(t.dataset.index),o=(a.vipCustomQuestions||[]).filter((p,d)=>d!==i);l.setState({vipCustomQuestions:o}),m.tap()}else if(s==="open-vip-wheel")m.tap(),l.setState({showVipWheel:!0});else if(s==="close-vip-wheel"||s==="close-vip-wheel-bg"&&e.target===t)pt(),l.setState({showVipWheel:!1,vipWheelState:{...a.vipWheelState||{},spinning:!1}});else if(s==="spin-vip-wheel")eo();else if(s==="install-pwa"){if(Fe){Fe.prompt();try{await Fe.userChoice}catch{}Fe=null,l.setState({canInstallPwa:!1})}}else if(s==="brand-home"&&a.screen!=="home"){if(a.screen==="play"&&!window.confirm("هل تريد الخروج من الجولة الحالية؟"))return;Ls()}else if(s==="set-play-mode")m.tap(),l.setState({playMode:t.dataset.mode,errorMsg:""});else if(s==="select-max-players"){m.tap();const i=Number(t.dataset.count);l.setState({maxPlayers:i}),a.screen==="lobby"&&a.role==="host"&&K()}else if(s==="select-local-count")m.tap(),l.setState({localPlayerCount:Number(t.dataset.count)});else if(s==="toggle-cat"){const i=t.dataset.cat,o=a.selectedCats.includes(i);m.tap(i==="all"?1:o?-1:1);let p=[...a.selectedCats];i==="all"?p=["all"]:(p=p.filter(d=>d!=="all"),p.includes(i)?p=p.filter(d=>d!==i):p.push(i),p.length===0&&(p=["all"])),l.setState({selectedCats:p}),a.screen==="lobby"&&a.role==="host"&&K()}else if(s==="select-game-mode"){m.tap();const i=["classic","teams","survival","buzzer"].includes(t.dataset.mode)?t.dataset.mode:"classic";l.setState({gameMode:i}),a.screen==="lobby"&&a.role==="host"&&K()}else if(s==="toggle-player-team"){if(a.role!=="host")return;m.tap(),l.togglePlayerTeam(t.dataset.player),a.screen==="lobby"&&K()}else if(s==="use-lifeline"){const i=t.dataset.kind;if(a.playMode==="online"&&C.serverAuthority){m.tap(),C.sendToServer("USE_LIFELINE",{kind:i,roundIndex:a.currentIndex});return}const o=l.activePlayerId;if(!l.useLifeline(o,i))return;if(m.lifeline(),a.playMode==="online"){if(a.role==="guest")C.sendToHost("USE_LIFELINE",{kind:i,roundIndex:a.currentIndex});else if(i==="time"){const d=a.players.find(y=>y.id===a.myId);C.broadcast("EXTEND_TIME",{roundIndex:a.currentIndex,addedSec:10,byName:(d==null?void 0:d.name)||"القائد"})}}i==="fifty"?_("50:50 — تم حذف إجابتين خاطئتين!","gold"):i==="time"?_("+10 ثوانٍ إضافية للتفكير!","gold"):i==="double"&&_("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold")}else if(s==="share-winner-card"){m.pop();const i=l.getRankedPlayers(),o=a.gameMode==="teams"&&!a.isVip?l.getTeamScores():null,p=await Ui(a,i,o);p==="downloaded"?_("تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!","gold"):p==="shared"&&_("تمت مشاركة بطاقة الفوز بنجاح!","gold")}else if(s==="open-spy-gate")m.tap(),l.setState({showSpyGate:!0,errorMsg:""});else if(s==="close-spy-gate"||s==="close-spy-gate-bg"&&e.target===t)l.setState({showSpyGate:!1});else if(s==="set-spy-gate-mode")m.tap(),l.setState({spyGateMode:t.dataset.mode});else if(s==="select-spy-cat")m.tap(),l.setState({spyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="select-spy-duration")m.tap(),l.setState({spyDurationSec:Number(t.dataset.seconds)||180}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="select-spy-count")m.tap(),l.setState({spyPlayerCount:Number(t.dataset.count)||4});else if(s==="start-spy-local"){m.joined();const i=Math.min(8,Math.max(3,a.spyPlayerCount||4)),o=Array.from({length:i},(p,d)=>oe(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));l.setState({...Ke,isSpy:!0,gameMode:"classic",showSpyGate:!1,players:o,playMode:"local",role:"host",myId:o[0].id}),Ms()}else if(s==="create-spy-room")await Ge({isSpy:!0});else if(s==="start-spy-online")m.joined(),Cs();else if(s==="spy-show-card")m.tap(),a.spyState&&l.setState({spyState:{...a.spyState,cardVisible:!0}});else if(s==="spy-next-card"){m.tap();const i=a.spyState;if(!i)return;i.revealIdx+1<a.players.length?l.setState({spyState:{...i,revealIdx:i.revealIdx+1,cardVisible:!1}}):(l.setState({spyState:{...i,phase:"discuss",cardVisible:!1,startedAt:Date.now(),timeLeft:i.durationSec||180}}),Jt())}else if(s==="spy-toggle-my-card")m.tap(),a.spyState&&l.setState({spyState:{...a.spyState,cardVisible:!a.spyState.cardVisible}});else if(s==="spy-start-vote")m.pop(),ta();else if(s==="spy-cast-vote")aa(a.myId,t.dataset.target);else if(s==="spy-finish-vote")m.pop(),es();else if(s==="spy-guess-word")na(a.myId,t.dataset.word);else if(s==="spy-rematch")m.joined(),a.playMode==="local"?Ms():Cs();else if(s==="select-difficulty"){m.tap();const i=["all","easy","medium","hard"].includes(t.dataset.difficulty)?t.dataset.difficulty:"all";l.setState({difficulty:i}),a.screen==="lobby"&&a.role==="host"&&K()}else if(s==="select-timer"){m.tap();const i=Number(t.dataset.seconds),o=i===0||[10,15,20,30,45].includes(i)?i:0;l.setState({customTimerSec:o}),a.screen==="lobby"&&a.role==="host"&&K()}else if(s==="select-rounds")m.tap(),l.setState({roundCount:Number(t.dataset.rounds)}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="reset-memory")m.tap(),Oe.reset(),_("تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!","gold"),We();else if(s==="create-room")await Ge();else if(s==="join-room")await to();else if(s==="copy-link")m.stamp(),ws(),await bt(rt(a.roomCode),"تم نسخ رابط دعوة شلتنا!");else if(s==="copy-code")m.stamp(),ws(),await bt(a.roomCode,`تم نسخ الكود ${a.roomCode}`);else if(s==="share-whatsapp"){m.tap();const i=a.isSpy?`تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة: ${a.roomCode}
${rt(a.roomCode)}`:a.isKids?`تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة: ${a.roomCode}
${rt(a.roomCode)}`:a.isEnglish?`Join our English Trivia challenge on Shillatna! Room code: ${a.roomCode}
${rt(a.roomCode)}`:`تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة: ${a.roomCode}
${rt(a.roomCode)}`;window.open(`https://wa.me/?text=${encodeURIComponent(i)}`,"_blank","noopener")}else if(s==="start-local"){m.joined();const i=Math.max(2,a.localPlayerCount||2),o=Array.from({length:i},(p,d)=>oe(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));l.setState({isKids:!1,isEnglish:!1,isVip:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,localPlayerCount:i,players:o,playMode:"local",role:"host",myId:o[0].id}),l.startMatch(),me()}else if(s==="open-kids-gate")m.tap(),l.setState({showKidsGate:!0,difficulty:"all",customTimerSec:0,errorMsg:""});else if(s==="close-kids-gate"||s==="close-kids-gate-bg"&&e.target===t)l.setState({showKidsGate:!1});else if(s==="set-kids-gate-mode")m.tap(),l.setState({kidsGateMode:t.dataset.mode});else if(s==="select-kids-cat")m.tap(),l.setState({kidsCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="select-kids-count")m.tap(),l.setState({kidsPlayerCount:Math.min(4,Math.max(1,Number(t.dataset.count)||1))});else if(s==="start-kids-local"){m.joined();const i=Math.min(4,Math.max(1,a.kidsPlayerCount||1)),o=Array.from({length:i},(p,d)=>oe(`local-${d}`,a.localNames[d]||`بطل ${d+1}`,d,d===0));l.setState({...Ke,isKids:!0,gameMode:"classic",showKidsGate:!1,players:o,playMode:"local",role:"host",myId:o[0].id}),l.startMatch(),me()}else if(s==="create-kids-room")await Ge({isKids:!0});else if(s==="open-eng-gate")m.tap(),ht(),l.setState({showEnglishGate:!0,errorMsg:""});else if(s==="close-eng-gate"||s==="close-eng-gate-bg"&&e.target===t)l.setState({showEnglishGate:!1});else if(s==="set-eng-gate-mode")m.tap(),l.setState({engGateMode:t.dataset.mode});else if(s==="select-eng-cat")m.tap(),l.setState({engCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="start-eng-local"){m.joined(),await ht();const i=Math.min(4,Math.max(1,a.localPlayerCount||1)),o=Array.from({length:i},(p,d)=>oe(`local-${d}`,a.localNames[d]||`Player ${d+1}`,d,d===0));l.setState({...Ke,isEnglish:!0,gameMode:"classic",showEnglishGate:!1,players:o,playMode:"local",role:"host",myId:o[0].id}),l.startMatch(),me()}else if(s==="create-eng-room")ht(),await Ge({isEnglish:!0});else if(s==="start-online"||s==="rematch"){if(m.joined(),a.isEnglish&&await ht(),s==="rematch"&&a.playMode==="online"&&a.role==="host"&&(a.spectators||[]).length>0){const o=[...a.players],p=[];for(const d of a.spectators)if(o.length<a.maxPlayers&&!o.some(y=>y.id===d.id)){const y=a.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null;o.push(oe(d.id,d.name,o.length,!1,y))}else p.push(d);l.setState({players:o,spectators:p})}if(a.playMode==="online"&&C.serverAuthority){const o=l.buildDeckForCurrentSettings();C.sendToServer("START_MATCH",{deck:o,players:l.state.players,gameMode:a.gameMode,customTimerSec:a.customTimerSec,isVip:a.isVip,isCompat:a.isVip&&a.vipMode==="compat",isKids:a.isKids,isEnglish:a.isEnglish,isMostLikely:a.isMostLikely});return}const i=l.startMatch();a.playMode==="online"&&C.broadcast("START_MATCH",{deck:i,players:l.state.players}),me()}else if(s==="pick-answer")la(t.dataset.value);else if(s==="force-reveal")a.playMode==="online"&&a.role==="host"&&a.phase==="question"&&(m.tap(),C.serverAuthority?C.sendToServer("FORCE_REVEAL",{}):At());else if(s==="unlock-pass"){m.tap();const i=l.currentQuestion,o=l.getQuestionTime(i);l.setState({phase:"question",roundStartedAt:Date.now(),roundDurationSec:o,timeLeft:o}),me()}else if(s==="vote-open"){const i=t.dataset.target,o=a.playMode==="local"?(n=a.players[0])==null?void 0:n.id:a.myId;if(a.playMode==="online"&&C.serverAuthority){C.sendToServer("OPEN_VOTE",{targetId:i});return}a.playMode==="online"&&a.role==="guest"?C.sendToHost("OPEN_VOTE",{targetId:i}):l.voteBestOpenAnswer(o,i)&&(m.match(),ae(22),a.playMode==="online"&&C.broadcast("OPEN_VOTE_SYNC",{openVotes:l.state.openVotes,players:l.state.players}))}else if(s==="next-round"){if(a.phase!=="reveal"||Ft)return;if(Ft=!0,setTimeout(()=>{Ft=!1},350),m.tap(),a.playMode==="online"&&C.serverAuthority){const d=a.currentIndex+1>=a.deck.length&&l.needsTieBreaker()?l.buildTieBreakerQuestion():null;C.sendToServer("NEXT_ROUND",{tieBreakerQuestion:d});return}const{continued:i,tieBreaker:o}=l.nextRound();a.playMode==="online"&&C.broadcast("NEXT_ROUND",{tieBreakerQuestion:o||null}),i?(o&&_("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),me()):(be(),m.fanfare(),ae(60))}else if(s==="send-reaction"){const i=Date.now();if(i-Ts<650)return;Ts=i;const o=t.dataset.reaction,p=a.players.find(y=>y.id===a.myId),d=a.playMode==="online"&&(p==null?void 0:p.name)||"";m.pop(),vt(o,d),a.playMode==="online"&&(a.role==="host"?C.broadcast("REACTION",{reactionId:o,senderName:d}):C.sendToHost("REACTION",{reactionId:o,senderName:d}))}else if(s==="open-custom-modal")m.tap(),l.setState({showCustomModal:!0});else if(s==="close-custom-modal"||s==="close-custom-modal-bg"&&e.target===t)l.setState({showCustomModal:!1});else if(s==="open-vip-gate")m.tap(),l.setState({showVipGate:!0,vipGateError:""});else if(s==="close-vip-gate"||s==="close-vip-gate-bg"&&e.target===t)l.setState({showVipGate:!1,vipGateError:""});else if(s==="close-vip-invite"||s==="close-vip-invite-bg"&&e.target===t){try{window.history.replaceState({},"",window.location.pathname)}catch{}l.setState({pendingVipInvite:"",vipGateError:""})}else if(s==="set-vip-gate-mode")m.tap(),l.setState({vipGateMode:t.dataset.mode,vipGateError:""});else if(s==="select-vip-vibe")m.tap(),l.setState({vipVibe:t.dataset.vibe}),a.screen==="lobby"&&a.role==="host"&&K();else if(s==="copy-vip-link")m.stamp(),await bt(Is(a.vipInviteKey),"تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!");else if(s==="share-vip-whatsapp"){m.tap();const i=`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:
${Is(a.vipInviteKey)}`;window.open(`https://wa.me/?text=${encodeURIComponent(i)}`,"_blank","noopener")}else s==="back-lobby"?(be(),fe(),Ve(),pt(),l.setState({screen:"lobby",showVipWheel:!1}),K()):(s==="leave-room"||s==="back-home")&&Ls()});async function Ge({isKids:e=!1,isEnglish:t=!1,isSpy:s=!1,isMostLikely:a=!1,isTaboo:n=!1}={}){if(l.state.connecting)return;m.tap();const i=(l.state.myName||"").trim()||(e?"البطل":t?"Host":"القائد"),o=oe("host",i,0,!0);l.setState({playMode:"online",role:"host",myId:"host",myName:i,isKids:e,isEnglish:t,isSpy:s,isMostLikely:a,isTaboo:n,isDaily:!1,isVip:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,spyState:null,tabooState:null,players:[o],connecting:!0,errorMsg:""});try{const{code:p}=await C.createRoom();l.setState({screen:"lobby",roomCode:p,connected:!0,connecting:!1}),_(s?`غرفة الجاسوس مفتوحة بالكود #${p}`:n?`غرفة الكلمة الممنوعة مفتوحة بالكود #${p}`:a?`غرفة «مين فينا؟» مفتوحة بالكود #${p}`:e?`غرفة الأطفال مفتوحة بالكود #${p}`:t?`غرفة English Trivia مفتوحة بالكود #${p}`:`غرفة شلتنا مفتوحة بالكود #${p}`,"gold")}catch(p){l.setState({isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,connecting:!1,errorMsg:p.message})}}function eo(){const e=l.state,t=e.vipWheelState||{};if(t.spinning)return;const s=Math.floor(Math.random()*gt.length),a=gt[s],n=360/gt.length,i=360-(s*n+n/2),p=Math.ceil((t.angle||0)/360)*360+1440+i+(Math.random()*16-8),d=new Set(t.usedKeys||[]),y=Ra(a.id,d);d.add(y.key);const h=e.players.length?e.players:[{name:e.myName||"أنت"}],v=h[Math.floor(Math.random()*h.length)].name,x={spinning:!0,angle:p,targetPlayer:v,segment:a,prompt:y.text,usedKeys:[...d]};l.setState({vipWheelState:x}),e.playMode==="online"&&e.role==="host"&&C.broadcast("VIP_WHEEL_SPIN",x),pt();let b=0;je=setInterval(()=>{m.wheelTick(),b+=1,b>=12&&(clearInterval(je),je=null)},240),Mt=setTimeout(()=>{if(pt(),!l.state.showVipWheel||!l.state.isVip)return;const c={...x,spinning:!1};l.setState({vipWheelState:c}),l.state.playMode==="online"&&l.state.role==="host"&&C.broadcast("VIP_WHEEL_SPIN",c),m.match(),ae(30)},3450)}async function to(){if(l.state.connecting)return;_t(),m.tap();const e=(l.state.myName||"").trim()||"صديق";l.setState({...Ke,playMode:"online",role:"guest",gameMode:"classic",myName:e,connecting:!0,errorMsg:""});try{const{code:t,peerId:s}=await C.joinRoom(Pe.trim());l.setState({screen:"lobby",myId:s,roomCode:t,connected:!0,connecting:!1})}catch(t){l.setState({role:"host",connecting:!1,errorMsg:t.message})}}function la(e){const t=l.state;if(t.phase==="question"){if(m.lockIn(),t.playMode==="local"){const s=l.activePlayerId;l.recordAnswer(s,e),ra();return}if(t.answers[t.myId]===void 0){if(C.serverAuthority){if(!C.sendToServer("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){_("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}l.recordAnswer(t.myId,e);return}if(t.role==="guest"){if(!C.sendToHost("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){_("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}l.recordAnswer(t.myId,e)}else{const s=l.recordAnswer(t.myId,e);C.broadcast("ANSWER_COUNT",{roundIndex:t.currentIndex,answeredIds:Object.keys(s)}),l.allPlayersAnswered(s)&&At()}}}}function ra(){const e=l.state,t=l.getNextAliveLocalIndex(e.localTurnIndex+1);t>=0&&t<e.players.length?(be(),l.setState({phase:"pass",localTurnIndex:t,fiftyEliminated:[]})):Lt()}async function so(e,t){if(l.state.connecting)return;m.tap(),e&&(l.state.myName=e,localStorage.setItem(`${pe}name`,e)),l.setState({connecting:!0,vipGateError:""});let s;try{s=await ri(t)}catch(i){m.mismatch(),l.setState({connecting:!1,vipGateError:i.message});return}Ba(s.questions),oa();const a=e||s.slot.label;if(localStorage.setItem(`${pe}name`,a),l.state.vipGateMode==="local"){Kt(s.hostToken),m.joined();const i=oe("local-0",a,0,!0,s.slot),o=oe("local-1",l.state.localNames[1]||"الشريك",1,!1);l.setState({...Ke,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:"",vipInviteKey:"",myName:a,playMode:"local",role:"host",myId:i.id,players:[i,o],connecting:!1,showVipGate:!1,vipGateError:""}),l.startMatch(),me();return}const n=oe("host",a,0,!0,s.slot);l.setState({...Ke,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:s.hostToken,vipInviteKey:s.inviteKey,myName:a,playMode:"online",role:"host",myId:"host",players:[n],maxPlayers:8,connecting:!0,vipGateError:""});try{await C.createVipRoomWithKey(s.inviteKey,s.hostToken),ia(),l.setState({screen:"lobby",roomCode:"VIP",connected:!0,connecting:!1,showVipGate:!1}),_("غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!","gold")}catch(i){Kt(s.hostToken),Hs(),l.setState({isVip:!1,vipHostToken:"",vipInviteKey:"",connecting:!1,vipGateError:i.message})}}async function ao(e){if(l.state.connecting)return;m.tap();const t=e||"ضيف",s=l.state.pendingVipInvite;localStorage.setItem(`${pe}name`,t),l.setState({isVip:!0,vipInviteKey:s,myName:t,playMode:"online",role:"guest",connecting:!0,vipGateError:""});try{const a=await ci(s);Tt=(a==null?void 0:a.guestToken)||"",oa();const n=await C.joinVipRoomByInvite(s);ia(),l.setState({screen:"lobby",myId:n.peerId,roomCode:"VIP",connected:!0,connecting:!1,pendingVipInvite:""})}catch(a){l.setState({isVip:!1,vipInviteKey:"",connecting:!1,vipGateError:a.message})}}function Ls(){be(),fe(),Ve(),Ut(),pt(),Tt="";const e=l.state,t=e.playMode==="online"&&e.role==="host"&&!e.isVip&&e.players.length>1;e.isVip&&e.role==="host"&&e.vipHostToken&&Kt(e.vipHostToken),Hs(),C.destroy(!t,t),Pe="";try{window.history.replaceState({},"",window.location.pathname)}catch{}l.setState({screen:"home",roomCode:"",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,showDailyModal:!1,spyState:null,tabooState:null,fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",players:[],connected:!1,connecting:!1,errorMsg:"",showCustomModal:!1,showVipGate:!1,vipGateError:""})}window.addEventListener("beforeunload",()=>{C.destroy(!1)});async function bt(e,t){try{await navigator.clipboard.writeText(e),_(t,"gold")}catch{_("انسخ الكود يدوياً: "+e)}}Pe&&(l.state.roomCode=Pe);const As=(ts.get("vipRoom")||"").trim();As?l.state.pendingVipInvite=As:ts.get("vip")==="1"&&(l.state.showVipGate=!0);We();const no=()=>{"requestIdleCallback"in window?window.requestIdleCallback(()=>ys(),{timeout:2500}):ys()};setTimeout(no,4400);
