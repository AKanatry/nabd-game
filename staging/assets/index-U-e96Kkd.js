import{S as Es,R as zs,a as Ls,C as As,O as _s,B as Ds,b as te,W as Be,c as Vs,d as Ps,e as Rs,f as _t,g as Dt,h as Os,i as Ns,j as Vt,k as Bs,A as es,l as ts,T as js,M as ss,s as Se,K as as,E as ns,m as Hs,D as Gs,n as Fs,V as Je,o as Ks,p as Ws,q as Us,r as os,t as Ys,u as is,v as Pt,w as Qs,x as ls,y as Ue,z as Xs,F as Js,G as rs,H as Zs,I as qs,J as ea}from"./game-decks-DC47ZoQS.js";import{g as R}from"./vendor-gsap-DdEiTQuA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function s(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=s(n);fetch(n.href,o)}})();const cs=`${te}daily_challenge_v1`;function rt(){const e=new Date,t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function ta(){const e=new Date(Date.now()-864e5),t=e.getUTCFullYear(),s=String(e.getUTCMonth()+1).padStart(2,"0"),a=String(e.getUTCDate()).padStart(2,"0");return`${t}-${s}-${a}`}function sa(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function aa(e){let t=e>>>0;return function(){t=t+1831565813>>>0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}function Rt(e,t){const s=[...e];for(let a=s.length-1;a>0;a--){const n=Math.floor(t()*(a+1));[s[a],s[n]]=[s[n],s[a]]}return s}function na(e=rt()){const t=[...Ds.map(l=>({type:"trivia",...l})),...Es,...zs,...Ls,...As,..._s].filter(l=>l.type==="trivia"&&Array.isArray(l.options)&&l.options.length===4&&l.answer),s=new Set,a=[];for(const l of t)s.has(l.id)||(s.add(l.id),a.push(l));const n=aa(sa(`shillatna-daily-${e}`));return Rt(a,n).slice(0,10).map((l,u)=>({...l,id:`daily-${e}-${u}`,options:Rt(l.options,n),wildcard:u===9?"double":null,isDaily:!0}))}function Ae(){try{const e=JSON.parse(localStorage.getItem(cs)||"null");if(e&&typeof e=="object")return{currentStreak:Number(e.currentStreak||0),bestStreak:Number(e.bestStreak||0),lastCompleted:String(e.lastCompleted||""),results:e.results&&typeof e.results=="object"?e.results:{}}}catch{}return{currentStreak:0,bestStreak:0,lastCompleted:"",results:{}}}function St(){const e=Ae(),t=rt();return e.results[t]||null}function oa(e,t){return Math.min(99,Math.max(8,Math.round(e/10*78+Math.min(20,t/85))))}function ia({score:e,correctCount:t,total:s,pattern:a}){const n=Ae(),o=rt(),l=ta();n.lastCompleted!==o&&(n.currentStreak=n.lastCompleted===l?n.currentStreak+1:1,n.bestStreak=Math.max(n.bestStreak,n.currentStreak),n.lastCompleted=o);const u=oa(t,e),d={dateKey:o,score:e,correctCount:t,total:s,pattern:a,percentile:u,completedAt:Date.now()};n.results[o]=d;const h=Object.keys(n.results).sort();if(h.length>30)for(const b of h.slice(0,h.length-30))delete n.results[b];try{localStorage.setItem(cs,JSON.stringify(n))}catch{}return{state:n,entry:d}}function la(e,t=1){const s=(e.pattern||[]).map(a=>a?"🟩":"🟥").join("");return`🔥 تحدي اليوم في شلتنا (${e.dateKey})
${s}
النتيجة: ${e.correctCount}/${e.total} (${e.score} نقطة) — أعلى من ${e.percentile}% من اللاعبين!
سلسلة الأيام: ${t} 🔥
تحدّاني الآن: https://akanatry.github.io/nabd-game/`}const nt=[{id:"obsidian",name:"أوبسيديان سوداوي",swatch:"#E11D48",bg:"#08080B",desc:"الطابع الليلي القرمزي الفاخر"},{id:"emerald",name:"الزمردي الملكي",swatch:"#10B981",bg:"#06110E",desc:"أخضر زمردي عميق مع لمسات ذهبية"},{id:"neon",name:"النيون الليلي",swatch:"#38BDF8",bg:"#070917",desc:"إضاءة سايبر سماوية وبنفسجية"},{id:"daylight",name:"النهاري الهادئ",swatch:"#D97706",bg:"#F6F4EF",desc:"وضع فاتح مريح للأطفال والنهار"}],ds=`${te}theme`;function ps(){try{const e=localStorage.getItem(ds);if(nt.some(t=>t.id===e))return e}catch{}return"obsidian"}function us(e){const t=nt.some(s=>s.id===e)?e:"obsidian";document.documentElement.dataset.theme=t;try{localStorage.setItem(ds,t);const s=document.querySelector('meta[name="theme-color"]'),a=nt.find(n=>n.id===t);s&&a&&s.setAttribute("content",a.bg)}catch{}return t}function ra(){return us(ps())}const ys=`${te}player_stats_v1`,Te=[{id:"rookie",title:"مبتدئ الشلة",minXp:0,color:"#94A3B8"},{id:"rising",title:"نجم صاعد",minXp:250,color:"#38BDF8"},{id:"pro",title:"محترف التحدي",minXp:700,color:"#10B981"},{id:"expert",title:"خبير السهرات",minXp:1500,color:"#A855F7"},{id:"master",title:"عبقري الشلة",minXp:3e3,color:"#F59E0B"},{id:"legend",title:"أسطورة شلتنا",minXp:5500,color:"#F43F5E"}],gt=[{id:"first_win",title:"أول انتصار",desc:"حقق الفوز في أول جلسة لك",icon:"trophy"},{id:"sniper",title:"القنّاص",desc:"أجب بشكل صحيح 100% في جلسة",icon:"target"},{id:"streak_5",title:"سلسلة نارية",desc:"حقق 5 إجابات صحيحة متتالية",icon:"flame"},{id:"buzzer_ace",title:"أسرع جرس",desc:"اكسب جولة في طور الجرس السريع",icon:"bell"},{id:"survival_king",title:"الناجي الأخير",desc:"فُز في طور البقاء (3 قلوب)",icon:"heart"},{id:"daily_hero",title:"بطل اليوم",desc:"أكمل تحدي اليوم العالمي",icon:"calendar"},{id:"spy_hunter",title:"كاشف الجاسوس",desc:"العب جولة في لعبة الجاسوس",icon:"eye"},{id:"veteran",title:"عميد الشلة",desc:"العب 10 جلسات مكتملة",icon:"crown"}];function Ot(){return{xp:0,matches:0,wins:0,totalCorrect:0,totalQuestions:0,bestStreak:0,bestScore:0,catCorrect:{},unlocked:[],lastUpdated:0}}function hs(){try{const e=JSON.parse(localStorage.getItem(ys)||"null");if(e&&typeof e=="object")return{...Ot(),...e}}catch{}return Ot()}function ca(e){try{localStorage.setItem(ys,JSON.stringify({...e,lastUpdated:Date.now()}))}catch{}}function da(e=0){let t=Te[0],s=Te[1]||null;for(let n=0;n<Te.length;n++)e>=Te[n].minXp&&(t=Te[n],s=Te[n+1]||null);const a=s?Math.min(100,Math.round((e-t.minXp)/(s.minXp-t.minXp)*100)):100;return{current:t,next:s,progress:a}}function pa(e={}){let t=null,s=0;for(const[a,n]of Object.entries(e))n>s&&(s=n,t=a);return t}function kt({won:e=!1,score:t=0,correctCount:s=0,totalQuestions:a=0,bestStreak:n=0,gameMode:o="classic",isDaily:l=!1,isSpy:u=!1,history:d=[],myId:h=""}){var M,r;const b=hs();b.matches+=1,e&&(b.wins+=1),b.totalCorrect+=Math.max(0,s),b.totalQuestions+=Math.max(0,a),b.bestStreak=Math.max(b.bestStreak,n||0),b.bestScore=Math.max(b.bestScore,t||0);const w=(e?120:50)+s*20+(l?60:0);if(b.xp+=w,Array.isArray(d))for(const I of d)I!=null&&I.cat&&((r=(M=I==null?void 0:I.perPlayer)==null?void 0:M[h])!=null&&r.won)&&(b.catCorrect[I.cat]=(b.catCorrect[I.cat]||0)+1);const E=new Set(b.unlocked||[]),$=[],c=I=>{if(!E.has(I)){E.add(I);const D=gt.find(z=>z.id===I);D&&$.push(D)}};return e&&c("first_win"),a>=5&&s===a&&c("sniper"),b.bestStreak>=5&&c("streak_5"),o==="buzzer"&&s>=1&&c("buzzer_ace"),o==="survival"&&e&&c("survival_king"),l&&c("daily_hero"),u&&c("spy_hunter"),b.matches>=10&&c("veteran"),b.unlocked=[...E],ca(b),{stats:b,earnedXp:w,newlyUnlocked:$}}const Nt=["#F43F5E","#F59E0B","#10B981","#38BDF8","#A855F7","#FB7185","#FACC15","#2DD4BF","#818CF8","#FB923C"],ua={trivia:15,who:14,poll:15,open:35};function J(e,t,s,a=!1,n=null){return{id:e,name:(t||(n==null?void 0:n.label)||`لاعب ${s+1}`).trim().slice(0,18),color:(n==null?void 0:n.color)||Nt[s%Nt.length],isHost:a,team:s%2===0?"red":"gold",hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},vipSlotId:(n==null?void 0:n.id)||null,vipLabel:(n==null?void 0:n.label)||null,score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0}}function ya(e){const t=["أحمد","سارة","خالد","نور","فهد","ريم","عمر","ليان"];try{const s=JSON.parse(localStorage.getItem(`${te}local_names`)||"[]");if(Array.isArray(s)&&s.length)return Array.from({length:e},(a,n)=>s[n]||t[n]||`لاعب ${n+1}`)}catch{}return Array.from({length:e},(s,a)=>t[a]||`لاعب ${a+1}`)}function ha(){return{screen:"home",playMode:"online",role:"host",myId:"host",roomCode:"",connected:!1,connecting:!1,errorMsg:"",myName:localStorage.getItem(`${te}name`)||"",maxPlayers:6,localPlayerCount:3,localNames:ya(8),selectedCats:["all"],gameMode:"classic",difficulty:"all",customTimerSec:0,roundCount:10,isMostLikely:!1,mostLikelyCat:"ml_all",showMostLikelyGate:!1,mlGateMode:"local",isTaboo:!1,tabooCat:"tb_all",tabooDurationSec:60,tabooPlayerCount:4,showTabooGate:!1,tabooGateMode:"local",tabooState:null,isDaily:!1,dailyResult:null,showDailyModal:!1,isSpy:!1,spyCat:"spy_all",spyDurationSec:180,spyPlayerCount:4,showSpyGate:!1,spyGateMode:"local",spyState:null,isKids:!1,kidsCat:"kids_all",kidsPlayerCount:1,showKidsGate:!1,kidsGateMode:"local",isEnglish:!1,engCat:"en_all",showEnglishGate:!1,engGateMode:"local",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,vipWheelState:{spinning:!1,angle:0,targetPlayer:null,segment:null,prompt:"",usedKeys:[]},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",vipVibe:"vip_all",showVipGate:!1,vipGateError:"",vipGateMode:"online",isSpectator:!1,spectators:[],players:[],deck:[],currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:0,roundDurationSec:15,timeLeft:15,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,showCustomModal:!1,showSettingsModal:!1,settingsTab:"theme",showThemeModal:!1,showStatsModal:!1,activeTheme:ps(),canInstallPwa:!1}}class ba{constructor(){this.state=ha(),this.listeners=new Set}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}setState(t){this.state={...this.state,...t};for(const s of this.listeners)s(this.state)}get currentQuestion(){return this.state.deck[this.state.currentIndex]||null}get activePlayerId(){var t;return this.state.playMode==="local"?((t=this.state.players[this.state.localTurnIndex])==null?void 0:t.id)||null:this.state.myId}getQuestionTime(t){var s;return t?this.state.customTimerSec>0?t.type==="open"?Math.max(this.state.customTimerSec,25):this.state.customTimerSec:this.state.gameMode==="buzzer"&&t.type==="trivia"?16:this.state.isKids||t.cat==="kids"?22:this.state.isEnglish||t.cat==="english"?18:t.wildcard&&((s=Be[t.wildcard])!=null&&s.timeOverride)?Be[t.wildcard].timeOverride:ua[t.type]||15:this.state.customTimerSec||15}getOptionsForQuestion(t){return t?t.type==="who"?this.state.players.map(s=>({id:s.id,label:s.name})):(t.options||[]).map(s=>({id:s,label:s})):[]}resolveLabel(t,s){if(s==null||s==="")return"لم يجب";if(t.type==="who"){const a=this.state.players.find(n=>n.id===s);return a?a.name:String(s)}return String(s)}getRankedPlayers(){const t=this.state.gameMode==="survival"&&!this.state.isVip;return[...this.state.players].sort((s,a)=>t&&!!s.eliminated!=!!a.eliminated?s.eliminated?1:-1:a.score-s.score||(t?(a.hearts||0)-(s.hearts||0):0)||a.bestStreak-s.bestStreak)}getTeamScores(){let t=0,s=0;for(const a of this.state.players)a.team==="gold"?s+=a.score||0:t+=a.score||0;return{red:t,gold:s}}togglePlayerTeam(t){const s=this.state.players.map(a=>a.id===t?{...a,team:a.team==="gold"?"red":"gold"}:a);return this.setState({players:s}),s}getNextAliveLocalIndex(t=0){var s;for(let a=t;a<this.state.players.length;a++)if(!((s=this.state.players[a])!=null&&s.eliminated))return a;return-1}useLifeline(t,s){const a=this.currentQuestion,n=this.state.players.find(l=>l.id===t);if(!a||!n||n.eliminated||this.state.phase!=="question"||!n.lifelines||!n.lifelines[s])return null;const o=()=>this.state.players.map(l=>l.id===t?{...l,lifelines:{...l.lifelines,[s]:!1}}:l);if(s==="fifty"){if(a.type!=="trivia"||!Array.isArray(a.options)||a.options.length<4||this.state.fiftyEliminated.length>0)return null;const d=[...a.options.filter(h=>h!==a.answer)].sort(()=>Math.random()-.5).slice(0,2);return this.setState({players:o(),fiftyEliminated:d}),{kind:"fifty",eliminated:d}}return s==="time"?(this.setState({players:o(),roundDurationSec:this.state.roundDurationSec+10,timeLeft:this.state.timeLeft+10}),{kind:"time",addedSec:10}):s==="double"?this.state.personalDoubles[t]?null:(this.setState({players:o(),personalDoubles:{...this.state.personalDoubles,[t]:!0}}),{kind:"double"}):null}buildDeckForCurrentSettings(){if(this.state.isDaily)return na();if(this.state.isMostLikely)return Vs(this.state.mostLikelyCat,this.state.roundCount);if(this.state.isVip){let t=this.state.vipMode==="compat"?Ps(this.state.roundCount):Rs(this.state.vipVibe,this.state.roundCount,this.state.players.length);const s=Array.isArray(this.state.vipCustomQuestions)?this.state.vipCustomQuestions:[];if(s.length>0&&this.state.vipMode!=="compat"){const a=[...t];for(const n of s){const o=Math.floor(Math.random()*(a.length+1));a.splice(o,0,{...n,cat:"vip",art:n.art||"candle"})}t=a.slice(0,Math.max(this.state.roundCount,s.length))}return t}return this.state.isKids?_t(this.state.kidsCat,this.state.roundCount,this.state.difficulty):this.state.isEnglish?Dt(this.state.engCat,this.state.roundCount,this.state.difficulty):this.state.gameMode==="buzzer"?Os(this.state.roundCount,this.state.difficulty,Ns(),this.state.selectedCats):Vt(this.state.selectedCats,this.state.roundCount,this.state.difficulty,this.state.players.length)}startMatch(t=null){const s=t||this.buildDeckForCurrentSettings(),a=this.state.players.map((l,u)=>({...l,team:l.team||(u%2===0?"red":"gold"),hearts:3,eliminated:!1,lifelines:{fifty:!0,time:!0,double:!0},score:0,streak:0,bestStreak:0,correctCount:0,clutchCount:0,totalSpeedMs:0,speedSamples:0,spotlightCount:0})),n=s[0],o=this.getQuestionTime(n);return this.setState({screen:"play",players:a,deck:s,currentIndex:0,phase:"question",localTurnIndex:0,roundStartedAt:Date.now(),roundDurationSec:o,timeLeft:o,answers:{},openVotes:{},customCountByPlayer:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},tieBreakersUsed:0,lastRoundResult:null,history:[],statsRecorded:!1,lastMatchRewards:null,errorMsg:""}),s}claimBuzzerLocal(t){const s=this.state;return s.phase!=="question"||s.gameMode!=="buzzer"||s.buzzerHolder||(s.buzzerLockedOut||[]).includes(t)||!s.players.find(n=>n.id===t&&!n.eliminated)?!1:(this.setState({buzzerHolder:t,buzzerDeadline:Date.now()+7e3}),!0)}submitBuzzerLocal(t,s){const a=this.state,n=this.currentQuestion;if(!n||a.phase!=="question"||a.buzzerHolder!==t)return{resolved:!1,correct:!1};const o=Math.max(250,Date.now()-(a.roundStartedAt||Date.now())),l={...a.answers,[t]:{value:s,timeMs:o}};if(s&&s===n.answer)return this.setState({answers:l,buzzerWinner:t,buzzerHolder:null,buzzerDeadline:0}),{resolved:!0,correct:!0};const u={...a.buzzerPenalties,[t]:(a.buzzerPenalties[t]||0)+50},d=[...new Set([...a.buzzerLockedOut||[],t])],b=a.players.filter(w=>!w.eliminated).map(w=>w.id).every(w=>d.includes(w));return this.setState({answers:l,buzzerPenalties:u,buzzerLockedOut:d,buzzerHolder:null,buzzerDeadline:0}),{resolved:b,correct:!1}}recordAnswer(t,s,{silent:a=!1}={}){if(this.state.answers[t]!==void 0)return this.state.answers;const n=Math.max(250,Date.now()-(this.state.roundStartedAt||Date.now())),o={...this.state.answers,[t]:{value:s,timeMs:n}};return a?this.state={...this.state,answers:o}:this.setState({answers:o}),o}allPlayersAnswered(t=this.state.answers){const s=this.state.players.filter(a=>!a.eliminated);return s.length>0&&s.every(a=>t[a.id]!==void 0)}evaluateRound(){var M;const t=this.currentQuestion;if(!t)return null;const s=this.state.answers,a=t.wildcard&&Be[t.wildcard]?Be[t.wildcard].multiplier:1,n=Math.max(5e3,(this.state.roundDurationSec||this.getQuestionTime(t))*1e3),o=this.state.gameMode==="survival"&&!this.state.isVip,l=this.state.gameMode==="buzzer"&&t.type==="trivia",u=!!(t.isCompat||this.state.isVip&&this.state.vipMode==="compat");let d=null,h="";const b={};let w=!1;if(t.type==="trivia")if(d=t.answer,l&&this.state.buzzerWinner){const r=this.state.players.find(I=>I.id===this.state.buzzerWinner);h=`🔔 ${(r==null?void 0:r.name)||"بطل الجرس"} خطف الإجابة: ${t.answer}`}else h=`الإجابة الصحيحة: ${t.answer}`;else if(t.type==="who"||t.type==="poll"){for(const z of this.state.players){if(z.eliminated)continue;const m=(M=s[z.id])==null?void 0:M.value;m&&(b[m]=(b[m]||0)+1)}const r=Object.values(b),I=r.length?Math.max(...r):0,D=Object.keys(b).filter(z=>b[z]===I&&I>0);if(d=D,u){const z=Object.values(s).map(m=>m==null?void 0:m.value).filter(Boolean);w=z.length>=2&&new Set(z).size===1,h=w?`✨ تطابقت إجابتكما بالكامل! (${z[0]})`:"اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!"}else D.length===1?h=t.type==="who"?`الأغلبية اختارت: ${this.resolveLabel(t,D[0])}`:`إجماع الشلة: ${D[0]}`:D.length>1?h="تعادل في تصويت الشلة!":h="لم يصوّت أحد في الوقت!"}else h="صراحة الشلة — صوّتوا لأقوى إجابة!";const E={},$=this.state.players.map(r=>{var se;if(r.eliminated)return E[r.id]={value:"",label:"مُقصى (مشاهد)",won:!1,earned:0,penalty:0,lostHeart:!1,eliminated:!0},r;const I=s[r.id],D=(I==null?void 0:I.value)??"";let z=!1,m=0,g=r.spotlightCount||0,v=!1;if(t.type==="trivia"){if(l){if(z=this.state.buzzerWinner===r.id,z){const re=Math.max(0,1-((I==null?void 0:I.timeMs)||n)/n);m=Math.round((220+Math.round(re*80))*a)}}else if(z=D===t.answer,z){const re=Math.max(0,1-(I.timeMs||n)/n),B=Math.round(re*50),ce=r.streak+1,Ve=ce>=2?25*(ce-1):0;m=Math.round((100+B+Ve)*a),n-(I.timeMs||0)<=2500&&(v=!0)}}else t.type==="who"||t.type==="poll"?u?(z=w&&!!D,z&&(m=120)):(z=Array.isArray(d)&&d.includes(D),z&&(m=Math.round(100*a)),t.type==="who"&&Array.isArray(d)&&d.includes(r.id)&&(g+=1)):(z=!!D,z&&(m=50));const S=l&&((se=this.state.buzzerPenalties)==null?void 0:se[r.id])||0,L=this.state.personalDoubles[r.id]?2:1;m>0&&L>1&&(m*=L);let T=r.hearts??3,A=!1,H=!1;o&&t.type==="trivia"&&!z&&(T=Math.max(0,T-1),A=!0,T===0&&(H=!0));const le=z?r.streak+1:0,he=Math.max(0,(r.score||0)+m-S);return E[r.id]={value:D,label:this.resolveLabel(t,D),won:z,earned:m,penalty:S,doubled:L>1&&m>0,lostHeart:A,eliminated:H},{...r,hearts:T,eliminated:H,score:he,streak:le,bestStreak:Math.max(r.bestStreak||0,le),correctCount:(r.correctCount||0)+(t.type==="trivia"&&z?1:0),clutchCount:(r.clutchCount||0)+(v?1:0),totalSpeedMs:(r.totalSpeedMs||0)+(z&&(I!=null&&I.timeMs)?I.timeMs:0),speedSamples:(r.speedSamples||0)+(z&&(I!=null&&I.timeMs)?1:0),spotlightCount:g}}),c={question:t.text,type:t.type,cat:t.cat,wildcard:t.wildcard,winningKey:d,tally:b,compatMatched:w,headline:h,perPlayer:E};return this.setState({phase:"reveal",players:$,buzzerHolder:null,buzzerDeadline:0,lastRoundResult:c,history:[...this.state.history,c]}),c}voteBestOpenAnswer(t,s){if(this.state.openVotes[t]||t===s)return!1;const a=this.state.players.map(n=>n.id===s?{...n,score:n.score+60,spotlightCount:n.spotlightCount+1}:n);return this.setState({openVotes:{...this.state.openVotes,[t]:s},players:a}),!0}injectCustomQuestion(t,s){const a=t.trim().slice(0,140);if(!a)return null;const n={id:`custom-${Date.now()}`,cat:"party",type:"open",text:a,placeholder:"اكتب ردك الصريح...",author:s||"",wildcard:null},o=[...this.state.deck],l=Math.min(this.state.currentIndex+1,o.length);return o.splice(l,0,n),this.setState({deck:o,showCustomModal:!1}),n}recordMatchCompletion(){var d,h;const t=this.state;if(t.statsRecorded||t.isSpectator)return null;const s=this.getRankedPlayers(),a=t.playMode==="local"?(d=t.players[0])==null?void 0:d.id:t.myId,n=t.players.find(b=>b.id===a)||s[0];if(!n)return null;let o=null;if(t.isDaily){const b=t.history.map(E=>{var $,c;return!!((c=($=E==null?void 0:E.perPlayer)==null?void 0:$[a])!=null&&c.won)}),w=ia({score:n.score||0,correctCount:n.correctCount||0,total:t.history.length||10,pattern:b});o={...w.entry,streak:w.state.currentStreak}}const l=((h=s[0])==null?void 0:h.id)===n.id,u=kt({won:l,score:n.score||0,correctCount:n.correctCount||0,totalQuestions:t.history.length,bestStreak:n.bestStreak||0,gameMode:t.gameMode,isDaily:t.isDaily,isSpy:t.isSpy,history:t.history,myId:a});return this.state={...this.state,statsRecorded:!0,dailyResult:o||t.dailyResult,lastMatchRewards:u},u}needsTieBreaker(){if(this.state.isVip||this.state.isDaily||this.state.isMostLikely||this.state.players.length<2||this.state.tieBreakersUsed>=2)return!1;if(this.state.gameMode==="teams"){const{red:s,gold:a}=this.getTeamScores();return s===a}const t=this.getRankedPlayers();if(t.length<2)return!1;if(this.state.gameMode==="survival"){const s=t.filter(a=>!a.eliminated);return s.length<=1?!1:s[0].score===s[1].score&&s[0].hearts===s[1].hearts}return t[0].score===t[1].score}buildTieBreakerQuestion(){const s=(this.state.isKids?_t(this.state.kidsCat,1,this.state.difficulty):this.state.isEnglish?Dt(this.state.engCat,1,this.state.difficulty):Vt(this.state.selectedCats,1,this.state.difficulty,1))[0];return s?{...s,id:`tb-${Date.now()}-${s.id}`,wildcard:"lightning",isTieBreaker:!0}:null}nextRound(t=null){if(this.state.gameMode==="survival"&&!this.state.isVip&&this.state.players.length>=2&&this.state.players.filter(w=>!w.eliminated).length<=1)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};let a=this.state.deck,n=this.state.tieBreakersUsed,o=null;const l=this.state.currentIndex+1;if(t&&l>=a.length)a=[...a,t],n+=1,o=t;else if(l>=a.length&&this.needsTieBreaker()){const b=this.buildTieBreakerQuestion();b&&(a=[...a,b],n+=1,o=b)}if(l>=a.length)return this.recordMatchCompletion(),this.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),{continued:!1,tieBreaker:null};const u=a[l],d=this.getQuestionTime(u),h=this.getNextAliveLocalIndex(0);return this.setState({deck:a,tieBreakersUsed:n,currentIndex:l,phase:"question",localTurnIndex:h>=0?h:0,roundStartedAt:Date.now(),roundDurationSec:d,timeLeft:d,answers:{},openVotes:{},fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},lastRoundResult:null}),{continued:!0,tieBreaker:o}}}const i=new ba,fa=2e4,ma=1e4,ga=8;function va(){return String(Math.floor(1e3+Math.random()*9e3))}function Ye(e){const t=typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(6))).map(s=>s.toString(16).padStart(2,"0")).join(""):Math.random().toString(36).slice(2,12);return`${e}-${t}`}function $a(){return typeof crypto<"u"&&crypto.getRandomValues?Array.from(crypto.getRandomValues(new Uint8Array(8))).map(e=>e.toString(16).padStart(2,"0")).join(""):`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}class wa{constructor(){this.ws=null,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0,this.guests=new Set,this.handlers={onHostGuestJoin:()=>{},onHostGuestLeave:()=>{},onGuestConnected:()=>{},onGuestDisconnected:()=>{},onReconnecting:()=>{},onReconnected:()=>{},onMessage:()=>{},onError:()=>{}},this._pingTimer=null,this._reconnectTimer=null,this._reconnectAttempts=0,this._intentionalClose=!1,this._outbox=[],this._boundWakeup=()=>this._handleWakeup(),typeof document<"u"&&document.addEventListener("visibilitychange",this._boundWakeup),typeof window<"u"&&window.addEventListener("online",this._boundWakeup)}setHandlers(t){this.handlers={...this.handlers,...t}}_clearTimers(){clearInterval(this._pingTimer),clearTimeout(this._reconnectTimer),this._pingTimer=null,this._reconnectTimer=null}_startHeartbeat(){clearInterval(this._pingTimer),this._pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send("PING")}catch{}},fa)}_stampEnvelope(t){return t._sys==="CLOSE_ROOM"||t._sys==="LEAVE"||t._sys==="LEAVE_KEEP_ROOM"?JSON.stringify(t):(this._seq+=1,JSON.stringify({...t,_seq:this._seq,_nonce:$a()}))}_flushOutbox(){if(!this.ws||this.ws.readyState!==WebSocket.OPEN||!this._outbox.length)return;const t=this._outbox.splice(0,this._outbox.length);for(const s of t)try{this.ws.send(this._stampEnvelope(s))}catch{this._outbox.unshift(s);break}}_handleWakeup(){if(!(typeof document<"u"&&document.visibilityState==="hidden")&&!(this._intentionalClose||!this.roomKey||!this.role)){if(this.ws&&this.ws.readyState===WebSocket.OPEN){try{this.ws.send("PING")}catch{}return}(!this.ws||this.ws.readyState===WebSocket.CLOSED)&&(clearTimeout(this._reconnectTimer),this._reconnectTimer=null,this._attemptReconnect())}}_buildUrl(t){const s=new URLSearchParams({roomKey:this.roomKey,role:this.role,peerId:this.myPeerId,create:t?"1":"0",isVip:this.isVip?"1":"0"});return this.isVip&&this.role==="host"&&this.vipHostToken&&s.set("hostToken",this.vipHostToken),!t&&this._sessionKey&&s.set("sessionKey",this._sessionKey),`${Bs}?${s.toString()}`}_openSocket(t){return new Promise((s,a)=>{let n=!1,o=null;const l=new WebSocket(this._buildUrl(t));this.ws=l,o=setTimeout(()=>{if(!n){n=!0;try{l.close(1e3,"TIMEOUT")}catch{}a(new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"))}},ma),l.addEventListener("open",()=>{this._seq=0,this._startHeartbeat()}),l.addEventListener("message",u=>{if(typeof u.data!="string"||u.data==="PONG")return;let d;try{d=JSON.parse(u.data)}catch{return}if(!(!d||typeof d!="object")){if(d._sys==="HOST_READY"){this.serverAuthority=!!d.serverAuthority,d.sessionKey&&(this._sessionKey=String(d.sessionKey)),n||(n=!0,clearTimeout(o),s({peerId:this.myPeerId})),Array.isArray(d.guestIds)&&(this.guests=new Set(d.guestIds)),this._flushOutbox();return}if(d._sys==="GUEST_READY"){this.serverAuthority=!!d.serverAuthority,d.sessionKey&&(this._sessionKey=String(d.sessionKey)),n||(n=!0,clearTimeout(o),s({peerId:this.myPeerId})),this._flushOutbox(),this.handlers.onGuestConnected(this.myPeerId);return}if(d._sys==="GUEST_JOIN"&&d.peerId){this.guests.add(d.peerId),this.handlers.onHostGuestJoin(d.peerId);return}if(d._sys==="GUEST_LEAVE"&&d.peerId){const h=d.intentional!==!1;h&&this.guests.delete(d.peerId),this.handlers.onHostGuestLeave(d.peerId,h);return}d.type&&this.handlers.onMessage({type:d.type,data:d.data},d.from||"host")}}),l.addEventListener("close",u=>{if(clearTimeout(o),this.ws===l&&(clearInterval(this._pingTimer),this._pingTimer=null),!n){if(n=!0,u.code===4009){const d=new Error("CODE_IN_USE");d.code=4009,a(d);return}if(u.code===4010){a(new Error("الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة"));return}if(u.code===4004){a(new Error(this.isVip?"رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة":"الغرفة غير موجودة أو أُغلقت — تأكد من الكود"));return}a(new Error("تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً"));return}if(!(this._intentionalClose||this.ws!==l)){if(u.code===4e3||u.code===4003||u.code===4004||u.code===4002){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&u.code!==4003?this.handlers.onGuestDisconnected("أُغلقت الغرفة من قِبل قائد الغرفة"):this.role==="host"&&this.handlers.onError(new Error(u.code===4002?"تم فتح الغرفة من جلسة أخرى":"انتهت جلسة الغرفة على الخادم"));return}this._scheduleReconnect()}}),l.addEventListener("error",()=>{})})}_scheduleReconnect(){if(this._intentionalClose||!this.roomKey||!this.role||this._reconnectTimer)return;if(this._reconnectAttempts>=ga){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"?this.handlers.onGuestDisconnected("انقطع الاتصال بالغرفة — تحقق من الإنترنت"):this.handlers.onError(new Error("انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت"));return}const t=Math.min(5e3,600*Math.pow(1.6,this._reconnectAttempts));this._reconnectAttempts+=1,this._reconnectAttempts===1&&this.handlers.onReconnecting(),this._reconnectTimer=setTimeout(()=>{this._reconnectTimer=null,this._attemptReconnect()},t)}async _attemptReconnect(){var t,s;if(!(this._intentionalClose||!this.roomKey||!this.role))try{await this._openSocket(!1),this._reconnectAttempts=0,this.handlers.onReconnected()}catch(a){if((t=a==null?void 0:a.message)!=null&&t.includes("غير موجودة")||(s=a==null?void 0:a.message)!=null&&s.includes("أغلق")){this._intentionalClose=!0,this._clearTimers(),this.role==="guest"&&this.handlers.onGuestDisconnected(a.message);return}this._scheduleReconnect()}}destroy(t=!0,s=!1){if(this._intentionalClose=!0,this._clearTimers(),this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.role==="host"&&s&&!this.isVip?this.ws.send(JSON.stringify({_sys:"LEAVE_KEEP_ROOM"})):this.role==="host"&&t?this.ws.send(JSON.stringify({_sys:"CLOSE_ROOM"})):this.role==="guest"&&this.ws.send(JSON.stringify({_sys:"LEAVE"}))}catch{}if(this.ws){try{this.ws.close(1e3,"CLIENT_LEAVE")}catch{}this.ws=null}this.guests.clear(),this._outbox=[],this._reconnectAttempts=0,this.role=null,this.roomKey="",this.roomCode="",this.isVip=!1,this.vipHostToken="",this.myPeerId="",this._sessionKey="",this.serverAuthority=!1,this._seq=0}async createRoom(t=5){this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!1,this.myPeerId=Ye("host");for(let s=0;s<=t;s++){const a=va();this.roomCode=a,this.roomKey=`pub-${a}`;try{return await this._openSocket(!0),{code:a,peerId:this.myPeerId}}catch(n){if((n==null?void 0:n.code)===4009&&s<t)continue;throw this.destroy(!1),n}}throw this.destroy(!1),new Error("تعذر إنشاء غرفة جديدة — حاول مجدداً")}async joinRoom(t){const a=String(t||"").replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[۰-۹]/g,n=>String(n.charCodeAt(0)-1776)).replace(/\D/g,"").slice(0,4);if(a.length!==4)throw new Error("أدخل كود الغرفة المكون من 4 أرقام");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!1,this.roomCode=a,this.roomKey=`pub-${a}`,this.myPeerId=Ye("g");try{return await this._openSocket(!1),{code:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async createVipRoomWithKey(t,s=""){const a=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!a)throw new Error("مفتاح غرفة كبار الشخصيات غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="host",this.isVip=!0,this.vipHostToken=String(s||""),this.roomCode="VIP",this.roomKey=`vip-${a}`,this.myPeerId=Ye("vhost");try{return await this._openSocket(!0),{inviteKey:a,peerId:this.myPeerId}}catch(n){throw this.destroy(!1),n}}async joinVipRoomByInvite(t){const s=String(t||"").trim().replace(/[^a-zA-Z0-9-]/g,"");if(!s)throw new Error("رابط الدعوة غير صالح");this.destroy(!1),this._intentionalClose=!1,this.role="guest",this.isVip=!0,this.roomCode="VIP",this.roomKey=`vip-${s}`,this.myPeerId=Ye("vg");try{return await this._openSocket(!1),{inviteKey:s,peerId:this.myPeerId}}catch(a){throw this.destroy(!1),a}}_sendRaw(t){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(this._stampEnvelope(t)),!0}catch{}return!this._intentionalClose&&this.roomKey&&this._outbox.length<30?(this._outbox.push(t),!0):!1}sendToServer(t,s={}){return this._sendRaw({type:t,data:s})}sendToHost(t,s={}){return this._sendRaw({type:t,data:s})}sendToGuest(t,s,a={}){return this._sendRaw({to:t,type:s,data:a})}broadcast(t,s={},a=null){const n=a?{exclude:a,type:t,data:s}:{type:t,data:s};return this._sendRaw(n)}kickGuest(t,s="الغرفة ممتلئة حالياً"){this.guests.delete(t),this._sendRaw({_sys:"KICK",to:t,reason:s})}}const k=new wa,Bt=`${te}muted`;class xa{constructor(){this.ctx=null,this.muted=localStorage.getItem(Bt)==="1"}ensureCtx(){if(this.muted)return null;try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}catch{return null}}toggleMute(){this.muted=!this.muted;try{localStorage.setItem(Bt,this.muted?"1":"0")}catch{}return this.muted||this.tap(),this.muted}tone({freq:t=440,endFreq:s=null,duration:a=.12,type:n="sine",gain:o=.12,delay:l=0}){try{const u=this.ensureCtx();if(!u||u.state==="closed")return;const d=u.currentTime+l,h=u.createOscillator(),b=u.createGain();h.type=n,h.frequency.setValueAtTime(Math.max(20,t),d),s!==null&&h.frequency.exponentialRampToValueAtTime(Math.max(20,s),d+a),b.gain.setValueAtTime(1e-4,d),b.gain.linearRampToValueAtTime(o,d+.014),b.gain.exponentialRampToValueAtTime(1e-4,d+a),h.connect(b),b.connect(u.destination),h.start(d),h.stop(d+a+.02)}catch{}}tap(){this.tone({freq:520,endFreq:380,duration:.06,type:"triangle",gain:.08})}lockIn(){this.tone({freq:440,endFreq:587,duration:.09,type:"sine",gain:.1}),this.tone({freq:587,endFreq:660,duration:.11,type:"sine",gain:.09,delay:.06})}tick(t=!1){if(t){this.heartbeat();return}this.tone({freq:620,duration:.045,type:"sine",gain:.045})}heartbeat(){this.tone({freq:115,endFreq:58,duration:.09,type:"sine",gain:.16}),this.tone({freq:145,endFreq:65,duration:.11,type:"sine",gain:.12,delay:.12}),this.tone({freq:920,duration:.035,type:"triangle",gain:.05})}buzzer(){this.tone({freq:640,endFreq:960,duration:.12,type:"sawtooth",gain:.09}),this.tone({freq:960,endFreq:1280,duration:.16,type:"triangle",gain:.11,delay:.07})}lifeline(){[523.25,659.25,880,1174.66].forEach((t,s)=>{this.tone({freq:t,duration:.14,type:"sine",gain:.08,delay:s*.045})})}wheelTick(){this.tone({freq:760,endFreq:320,duration:.032,type:"triangle",gain:.075})}match(){[523.25,659.25,783.99,1046.5].forEach((s,a)=>{this.tone({freq:s,duration:.24,type:"triangle",gain:.11,delay:a*.065})})}mismatch(){this.tone({freq:370,endFreq:280,duration:.16,type:"sawtooth",gain:.07}),this.tone({freq:280,endFreq:210,duration:.22,type:"sine",gain:.09,delay:.11})}fanfare(){[523.25,659.25,783.99,1046.5,1318.5].forEach((s,a)=>{this.tone({freq:s,duration:.32,type:"triangle",gain:.1,delay:a*.08})}),this.tone({freq:1046.5,duration:.5,type:"sine",gain:.09,delay:.36})}pop(){this.tone({freq:480,endFreq:860,duration:.08,type:"sine",gain:.08})}joined(){this.tone({freq:587.33,duration:.12,type:"sine",gain:.1}),this.tone({freq:880,duration:.22,type:"triangle",gain:.11,delay:.09})}}const y=new xa;/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sa=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ka=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ma=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"}],["circle",{cx:"12",cy:"8",r:"6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ca=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ta=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ia=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ea=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const za=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const La=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aa=[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _a=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Da=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pa=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"}],["path",{d:"M5 21h14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ra=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oa=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Na=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ba=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ja=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ha=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fa=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ka=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wa=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ua=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ya=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xa=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ja=[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qa=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const en=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tn=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sn=[["polygon",{points:"5 4 15 12 5 20 5 4"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const an=[["path",{d:"m12.5 17-.5-1-.5 1h1z"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const on=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ln=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rn=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cn=[["path",{d:"M7 10v12"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dn=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pn=[["path",{d:"m16 11 2 2 4-4"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const un=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yn=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hn=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bn=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],vn={flame:ja,sparkles:ln,trophy:dn,users:un,smartphone:nn,landmark:Fa,moon:Wa,globe:Ha,award:Ma,film:Ba,cpu:Va,compass:_a,brain:Ia,zap:gn,crown:Pa,copy:Da,check:La,share:en,volumeOn:yn,volumeOff:hn,arrowLeft:Sa,clock:Aa,replay:Xa,plus:Ya,send:Za,wifi:fn,wifiOff:bn,lock:Ka,eye:Na,skull:an,target:rn,smile:on,close:mn,refresh:Qa,heart:Ga,shield:tn,download:Oa,scissors:Ja,bell:Ta,palette:Ua,chart:za,calendar:Ea,wheel:Ra,ban:Ca,skip:sn,thumbsUp:cn,userCheck:pn,swap:ka,settings:qa};function p(e,t=18,s=2.1,a=""){const n=vn[e];if(!n)return"";const o=n.map(([l,u])=>{const d=Object.entries(u).map(([h,b])=>`${h}="${b}"`).join(" ");return`<${l} ${d} />`}).join("");return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" class="${a}" aria-hidden="true">${o}</svg>`}const _e=[{id:"fire",label:"نار",icon:"flame",color:"#F43F5E"},{id:"laugh",label:"هههه",icon:"smile",color:"#38BDF8"},{id:"crown",label:"أسطورة",icon:"crown",color:"#FBBF24"},{id:"target",label:"بالصميم",icon:"target",color:"#10B981"},{id:"skull",label:"قوية",icon:"skull",color:"#A855F7"},{id:"clap",label:"كفو",icon:"thumbsUp",color:"#FB923C"}];let Pe=[],Qe=null;function _(e,t="default"){const s=document.getElementById("toast-root");if(!s)return;const a=document.createElement("div");a.className=`toast ${t==="gold"?"is-gold":""} ${t==="error"?"is-error":""}`,a.innerHTML=`<span>${f(e)}</span>`,s.appendChild(a),setTimeout(()=>{a.style.opacity="0",a.style.transform="translateY(8px)",a.style.transition="opacity 200ms, transform 200ms",setTimeout(()=>a.remove(),220)},2600)}function Ze(e,t=""){const s=document.getElementById("reactions-layer"),a=_e.find(o=>o.id===e);if(!s||!a)return;const n=document.createElement("div");n.className="floating-reaction",n.style.left=`${16+Math.random()*68}%`,n.style.borderColor=a.color,n.innerHTML=`
    <span style="color:${a.color};display:grid;place-items:center">${p(a.icon,17,2.3)}</span>
    <span>${f(t?`${t}: ${a.label}`:a.label)}</span>
  `,s.appendChild(n),setTimeout(()=>n.remove(),1850)}function U(e=44){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const t=document.getElementById("fx-canvas");if(!t)return;const s=t.getContext("2d"),a=Math.min(window.devicePixelRatio||1,2);t.width=window.innerWidth*a,t.height=window.innerHeight*a,s.setTransform(a,0,0,a,0,0);const n=["#F43F5E","#FBBF24","#10B981","#F4F4F7","#A855F7"],o=window.innerWidth/2,l=window.innerHeight*.34;for(let u=0;u<e;u++){const d=Math.PI*2*u/e+(Math.random()-.5)*.45,h=2.8+Math.random()*5.6;Pe.push({x:o,y:l,vx:Math.cos(d)*h,vy:Math.sin(d)*h-2.6,size:4+Math.random()*5,color:n[u%n.length],life:1,decay:.015+Math.random()*.012,rot:Math.random()*Math.PI,vrot:(Math.random()-.5)*.2})}if(!Qe){const u=()=>{s.clearRect(0,0,window.innerWidth,window.innerHeight),Pe=Pe.filter(d=>d.life>.02);for(const d of Pe)d.x+=d.vx,d.y+=d.vy,d.vy+=.14,d.rot+=d.vrot,d.life-=d.decay,s.save(),s.globalAlpha=Math.max(0,d.life),s.translate(d.x,d.y),s.rotate(d.rot),s.fillStyle=d.color,s.fillRect(-d.size/2,-d.size/2,d.size,d.size*.6),s.restore();Pe.length>0?Qe=requestAnimationFrame(u):(s.clearRect(0,0,window.innerWidth,window.innerHeight),Qe=null)};Qe=requestAnimationFrame(u)}}function f(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Q(e,t="#F43F5E"){return/^#[0-9a-fA-F]{6}$/.test(String(e||""))?e:t}const Re=new Map,$n=/^#[0-9a-fA-F]{6}$/,bs=new Set(["trivia","who","poll","open"]),wn=new Set(["candle","key","rain","silhouettes","flame","mask"]);function C(e,t){return String(e??"").replace(/[\u0000-\u001F\u007F]/g,"").trim().slice(0,t)}function N(e,t=0,s=0,a=1e6){const n=Number(e);return Number.isFinite(n)?Math.max(s,Math.min(a,Math.round(n))):t}function ye(e,t=[]){return Array.isArray(e)?e.slice(0,12).map((s,a)=>{var n,o,l;return{id:C((s==null?void 0:s.id)||`p-${a}`,48),name:C((s==null?void 0:s.name)||`لاعب ${a+1}`,18)||`لاعب ${a+1}`,color:$n.test(String((s==null?void 0:s.color)||""))?s.color:"#F43F5E",isHost:!!(s!=null&&s.isHost),team:(s==null?void 0:s.team)==="gold"?"gold":"red",hearts:N(s==null?void 0:s.hearts,3,0,5),eliminated:!!(s!=null&&s.eliminated),lifelines:{fifty:((n=s==null?void 0:s.lifelines)==null?void 0:n.fifty)!==!1,time:((o=s==null?void 0:s.lifelines)==null?void 0:o.time)!==!1,double:((l=s==null?void 0:s.lifelines)==null?void 0:l.double)!==!1},vipSlotId:s!=null&&s.vipSlotId?C(s.vipSlotId,24):null,vipLabel:s!=null&&s.vipLabel?C(s.vipLabel,28):null,score:N(s==null?void 0:s.score,0,0,1e6),streak:N(s==null?void 0:s.streak,0,0,200),bestStreak:N(s==null?void 0:s.bestStreak,0,0,200),correctCount:N(s==null?void 0:s.correctCount,0,0,200),clutchCount:N(s==null?void 0:s.clutchCount,0,0,200),totalSpeedMs:N(s==null?void 0:s.totalSpeedMs,0,0,1e7),speedSamples:N(s==null?void 0:s.speedSamples,0,0,200),spotlightCount:N(s==null?void 0:s.spotlightCount,0,0,200)}}):t}function fs(e,t=0){return{id:C((e==null?void 0:e.id)||`q-${t}`,48),cat:C((e==null?void 0:e.cat)||"general",24),kidsCat:e!=null&&e.kidsCat?C(e.kidsCat,24):void 0,engCat:e!=null&&e.engCat?C(e.engCat,24):void 0,mlCat:e!=null&&e.mlCat?C(e.mlCat,24):void 0,vibe:e!=null&&e.vibe?C(e.vibe,24):void 0,diff:["easy","medium","hard"].includes(e==null?void 0:e.diff)?e.diff:void 0,type:bs.has(e==null?void 0:e.type)?e.type:"trivia",text:C((e==null?void 0:e.text)||"",260),answer:(e==null?void 0:e.answer)!==void 0?C(e.answer,140):void 0,options:Array.isArray(e==null?void 0:e.options)?e.options.slice(0,8).map(s=>C(s,140)):void 0,placeholder:e!=null&&e.placeholder?C(e.placeholder,80):void 0,author:e!=null&&e.author?C(e.author,24):void 0,art:wn.has(e==null?void 0:e.art)?e.art:void 0,artDesc:e!=null&&e.artDesc?C(e.artDesc,160):void 0,wildcard:(e==null?void 0:e.wildcard)==="double"||(e==null?void 0:e.wildcard)==="lightning"?e.wildcard:null,isTieBreaker:!!(e!=null&&e.isTieBreaker),isCompat:!!(e!=null&&e.isCompat)}}function jt(e){return Array.isArray(e)?e.slice(0,32).map((t,s)=>fs(t,s)):[]}function Ht(e){if(!e||typeof e!="object")return null;const t={};if(e.perPlayer&&typeof e.perPlayer=="object")for(const[a,n]of Object.entries(e.perPlayer).slice(0,16))t[C(a,48)]={value:C((n==null?void 0:n.value)??"",140),label:C((n==null?void 0:n.label)??"لم يجب",140),won:!!(n!=null&&n.won),earned:N(n==null?void 0:n.earned,0,0,1e4),penalty:N(n==null?void 0:n.penalty,0,0,1e4),doubled:!!(n!=null&&n.doubled),lostHeart:!!(n!=null&&n.lostHeart),eliminated:!!(n!=null&&n.eliminated)};const s={};if(e.tally&&typeof e.tally=="object")for(const[a,n]of Object.entries(e.tally).slice(0,16))s[C(a,140)]=N(n,0,0,50);return{question:C(e.question||"",260),type:bs.has(e.type)?e.type:"trivia",cat:C(e.cat||"",24),wildcard:e.wildcard==="double"||e.wildcard==="lightning"?e.wildcard:null,tally:s,compatMatched:!!e.compatMatched,headline:C(e.headline||"",180),perPlayer:t}}function G(){const e=i.state;k.broadcast("LOBBY_SYNC",{players:e.players,spectators:e.spectators||[],selectedCats:e.selectedCats,gameMode:e.gameMode,difficulty:e.difficulty,customTimerSec:e.customTimerSec,vipVibe:e.vipVibe,vipMode:e.vipMode,isVip:e.isVip,isKids:e.isKids,kidsCat:e.kidsCat,isEnglish:e.isEnglish,engCat:e.engCat,isMostLikely:e.isMostLikely,mostLikelyCat:e.mostLikelyCat,isTaboo:e.isTaboo,tabooCat:e.tabooCat,tabooDurationSec:e.tabooDurationSec,isSpy:e.isSpy,spyCat:e.spyCat,spyDurationSec:e.spyDurationSec,roundCount:e.roundCount,maxPlayers:e.maxPlayers})}function xn({startTimer:e,stopTimer:t,triggerHostReveal:s,patchAnswerProgress:a,onHostSpyVote:n,onHostSpyGuess:o,onHostSpyLeave:l,onGuestSpyTimerStart:u,onSpyTimerStop:d,onHostTabooAction:h,onHostTabooSyncGuest:b,onGuestTabooTimerStart:w,onTabooTimerStop:E}){k.setHandlers({onHostGuestJoin($){y.joined()},onHostGuestLeave($,c=!0){const M=i.state;if((M.spectators||[]).some(z=>z.id===$)){const z=(M.spectators||[]).filter(m=>m.id!==$);i.setState({spectators:z}),M.screen==="lobby"&&G();return}const I=M.players.find(z=>z.id===$);if(M.screen!=="lobby"&&!c){I&&_(`انقطع اتصال ${I.name} مؤقتاً — بانتظار عودته تلقائياً...`,"gold");return}Re.delete($);const D=M.players.filter(z=>z.id!==$);if(i.setState({players:D}),M.screen==="lobby"&&G(),I&&_(`خرج ${I.name} من الغرفة`,"error"),M.isSpy&&M.screen==="play"){typeof l=="function"&&l($);return}M.screen==="play"&&M.phase==="question"&&D.length>0&&i.allPlayersAnswered()&&s()},onGuestConnected($){y.joined();const c=i.state;i.setState({role:"guest",myId:$,connected:!0,connecting:!1,errorMsg:""}),k.sendToHost("JOIN_HELLO",{id:$,name:C(c.myName||"ضيف",18),inviteKey:c.isVip?c.vipInviteKey:""}),c.screen==="home"&&_(c.isVip?"تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!":"تم الاتصال بغرفة شلتنا!","gold")},onGuestDisconnected($){t(),i.state.playMode==="online"&&i.state.screen!=="home"&&(i.setState({connected:!1}),_($||"انقطع الاتصال بالغرفة","error"))},onReconnecting(){i.state.playMode==="online"&&i.state.screen!=="home"&&(i.setState({connected:!1}),_("انقطع الإنترنت لحظياً — جاري إعادة الاتصال تلقائياً...","gold"))},onReconnected(){const $=i.state;$.playMode==="online"&&$.screen!=="home"&&(i.setState({connected:!0}),$.role==="host"&&$.screen==="lobby"&&G(),_("تمت إعادة الاتصال بالغرفة بنجاح!","gold"))},onMessage({type:$,data:c},M){var I,D,z;if(!c||typeof c!="object")return;const r=i.state;if(r.role==="host"&&M!=="server"){if($==="JOIN_HELLO"){const v=r.players.some(A=>A.id===M);if(r.screen!=="lobby"){if(v){if(r.isSpy&&r.spyState){const B=r.spyState,ce=(B.spyIds||[]).includes(M),Ve=B.phase==="discuss"?Math.floor((Date.now()-(B.startedAt||Date.now()))/1e3):0,Fe=Math.max(0,(B.durationSec||180)-Ve);k.sendToGuest(M,"SPY_ROLE",{isSpy:ce,word:ce?"":B.secretWord,categoryLabel:B.categoryLabel,starterQuestion:B.starterQuestion,durationSec:Fe,players:r.players}),B.phase!=="discuss"&&k.sendToGuest(M,"SPY_STATE",{phase:B.phase,votes:B.votes||{},spyIds:B.phase==="spy_guess"||B.phase==="result"?B.spyIds:[],guessOptions:B.phase==="spy_guess"?B.guessOptions:[],secretWord:B.phase==="result"?B.secretWord:"",winner:B.winner,resultHeadline:B.resultHeadline});return}if(r.isTaboo&&r.tabooState){typeof b=="function"&&b(M,!1);return}const se=Math.floor((Date.now()-(r.roundStartedAt||Date.now()))/1e3),re=Math.max(0,(r.roundDurationSec||15)-se);k.sendToGuest(M,"REJOIN_SYNC",{screen:r.screen,phase:r.phase,gameMode:r.gameMode,isVip:r.isVip,vipMode:r.vipMode,isKids:r.isKids,kidsCat:r.kidsCat,isEnglish:r.isEnglish,engCat:r.engCat,isMostLikely:r.isMostLikely,mostLikelyCat:r.mostLikelyCat,isSpy:r.isSpy,spyCat:r.spyCat,difficulty:r.difficulty,customTimerSec:r.customTimerSec,players:r.players,deck:r.deck,currentIndex:r.currentIndex,answers:r.phase==="reveal"?r.answers:Object.fromEntries(Object.keys(r.answers).map(B=>[B,{value:B===M?r.answers[B].value:"__locked__",timeMs:0}])),openVotes:r.openVotes,buzzerHolder:r.buzzerHolder,buzzerLockedOut:r.buzzerLockedOut,buzzerDeadline:r.buzzerDeadline,buzzerPenalties:r.buzzerPenalties,lastRoundResult:r.lastRoundResult,remainingSec:re,roundDurationSec:r.roundDurationSec});return}if(r.isVip&&!!!(r.vipInviteKey&&c.inviteKey===r.vipInviteKey)){k.kickGuest(M,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const A=C(c.name||"متفرّج",18)||"متفرّج",H=[...(r.spectators||[]).filter(se=>se.id!==M),{id:M,name:A}];if(i.setState({spectators:H}),r.isTaboo&&r.tabooState){typeof b=="function"&&b(M,!0),_(`انضم ${A} كمتفرّج في الجمهور 👁️`,"gold");return}const le=Math.floor((Date.now()-(r.roundStartedAt||Date.now()))/1e3),he=Math.max(0,(r.roundDurationSec||15)-le);k.sendToGuest(M,"REJOIN_SYNC",{isSpectator:!0,spectators:H,screen:r.screen,phase:r.phase,gameMode:r.gameMode,isVip:r.isVip,vipMode:r.vipMode,isKids:r.isKids,kidsCat:r.kidsCat,isEnglish:r.isEnglish,engCat:r.engCat,isMostLikely:r.isMostLikely,mostLikelyCat:r.mostLikelyCat,isSpy:r.isSpy,spyCat:r.spyCat,difficulty:r.difficulty,customTimerSec:r.customTimerSec,players:r.players,deck:r.deck,currentIndex:r.currentIndex,answers:r.phase==="reveal"?r.answers:{},openVotes:r.openVotes,buzzerHolder:r.buzzerHolder,buzzerLockedOut:r.buzzerLockedOut,buzzerDeadline:r.buzzerDeadline,buzzerPenalties:r.buzzerPenalties,lastRoundResult:r.lastRoundResult,remainingSec:he,roundDurationSec:r.roundDurationSec}),_(`انضم ${A} كمتفرّج في الجمهور 👁️`,"gold");return}if(r.isVip&&!!!(r.vipInviteKey&&c.inviteKey===r.vipInviteKey)){k.kickGuest(M,"دعوة غرفة كبار الشخصيات غير صالحة أو منتهية");return}const S=C(c.name||"ضيف",18)||"ضيف";if(!v&&r.players.length>=r.maxPlayers){const A=[...(r.spectators||[]).filter(H=>H.id!==M),{id:M,name:S}];i.setState({spectators:A}),k.sendToGuest(M,"SPECTATOR_MODE",{isSpectator:!0}),G(),_(`الغرفة ممتلئة — انضم ${S} كمتفرّج 👁️`,"gold");return}const L=r.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null,T=v?r.players.map(A=>A.id===M?{...A,name:S}:A):[...r.players,J(M,S,r.players.length,!1,L)];i.setState({players:T,connected:T.length>1}),G(),v||_(`انضم ${S} (${T.length}/${r.maxPlayers})`,"gold");return}const m=(r.spectators||[]).find(v=>v.id===M);if($==="REACTION"&&m){const v=Date.now();if(v-(Re.get(M)||0)<700)return;Re.set(M,v);const S=String(c.reactionId||"");y.pop(),Ze(S,`${m.name} (جمهور)`),k.broadcast("REACTION",{reactionId:S,senderName:`${m.name} (جمهور)`},M);return}const g=r.players.find(v=>v.id===M);if(!g)return;if($==="TABOO_ACTION"&&r.isTaboo&&r.screen==="play"&&r.tabooState){const v=C(c.kind||"",16),S=r.tabooState,L=M===S.describerId,T=g.team!==S.activeTeam;(v==="fault"&&(L||T)||(v==="correct"||v==="skip")&&L)&&typeof h=="function"&&h(v);return}if($==="SUBMIT_ANSWER"&&r.screen==="play"&&r.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex||r.answers[M]!==void 0)return;const v=i.currentQuestion;if(!v)return;let S="";if(v.type==="open")S=C(c.value,90);else{const T=String(c.value??""),A=new Set(i.getOptionsForQuestion(v).map(H=>H.id));S=T===""?"":A.has(T)?T:""}const L=i.recordAnswer(M,S,{silent:!0});y.tap(),k.broadcast("ANSWER_COUNT",{roundIndex:r.currentIndex,answeredIds:Object.keys(L)}),i.allPlayersAnswered(L)?s():typeof a=="function"&&a();return}if($==="OPEN_VOTE"&&r.screen==="play"&&r.phase==="reveal"){const v=String(c.targetId||"");if(!r.players.some(L=>L.id===v&&L.id!==M))return;i.voteBestOpenAnswer(M,v)&&(y.match(),k.broadcast("OPEN_VOTE_SYNC",{openVotes:i.state.openVotes,players:i.state.players}));return}if($==="CUSTOM_Q"&&r.screen==="play"){const v=r.customCountByPlayer[M]||0;if(v>=3)return;const S=C(c.text,140);if(!S)return;i.setState({customCountByPlayer:{...r.customCountByPlayer,[M]:v+1}}),i.injectCustomQuestion(S,g.name),k.broadcast("CUSTOM_Q",{text:S,author:g.name},M),y.pop(),_(`${g.name} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}if($==="USE_LIFELINE"&&r.screen==="play"&&r.phase==="question"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const v=c.kind;if(!["fifty","time","double"].includes(v)||g.eliminated||!((I=g.lifelines)!=null&&I[v]))return;const S=r.players.map(L=>L.id===M?{...L,lifelines:{...L.lifelines,[v]:!1}}:L);if(v==="double")i.state={...i.state,players:S,personalDoubles:{...r.personalDoubles,[M]:!0}},_(`${g.name} فعّل بطاقة التدبيل ×2!`,"gold");else if(v==="time"){const T=(r.roundDurationSec||15)+10,A=(r.timeLeft||0)+10;i.state={...i.state,players:S,roundDurationSec:T,timeLeft:A};const H=document.getElementById("hud-timer-value");H&&(H.textContent=`${A}ث`),k.broadcast("EXTEND_TIME",{roundIndex:r.currentIndex,addedSec:10,byName:g.name},M),_(`${g.name} مدّد وقت الجولة +10ث!`,"gold")}else i.state={...i.state,players:S};return}if($==="SPY_VOTE"&&r.isSpy&&r.screen==="play"){typeof n=="function"&&n(M,C(c.targetId||"",48));return}if($==="SPY_GUESS"&&r.isSpy&&r.screen==="play"){typeof o=="function"&&o(M,C(c.word||"",80));return}if($==="REACTION"){const v=Date.now();if(v-(Re.get(M)||0)<700)return;Re.set(M,v);const S=String(c.reactionId||"");y.pop(),Ze(S,g.name),k.broadcast("REACTION",{reactionId:S,senderName:g.name},M);return}return}if($==="KICKED"){k.destroy(),i.setState({screen:"home",isVip:!1,vipInviteKey:"",connected:!1,connecting:!1,errorMsg:C(c.reason,120)||"تعذر الدخول للغرفة"});return}if($==="SPECTATOR_MODE"){i.setState({isSpectator:!!c.isSpectator}),c.isSpectator&&_("انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)","gold");return}if($==="HOST_MIGRATED"){const m=C(c.newHostId||"",48);if(!m)return;const g=m===r.myId||m===k.myPeerId;g?k.role="host":r.role==="host"&&(k.role="guest");const v=r.players.map(L=>({...L,isHost:L.id===m})),S=((D=v.find(L=>L.id===m))==null?void 0:D.name)||"قائد جديد";i.setState({role:g?"host":"guest",players:v}),y.joined(),_(g?"أصبحت أنت قائد الغرفة الآن! 👑":`انتقلت قيادة الغرفة إلى ${S} 👑`,"gold");return}if($==="BUZZ_LOCKED"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const m=C(c.holderId||"",48),g=C(c.holderName||"",18),v=Array.isArray(c.lockedOut)?c.lockedOut.map(S=>C(S,48)):r.buzzerLockedOut;y.buzzer(),i.setState({buzzerHolder:m,buzzerLockedOut:v,buzzerDeadline:Number(c.deadline)||Date.now()+7e3}),_(m===r.myId?"🔔 الجرس لك! أجب خلال 7 ثوانٍ!":`🔔 ${g} ضغط الجرس أولاً!`,"gold");return}if($==="BUZZ_REOPEN"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const m=Array.isArray(c.lockedOut)?c.lockedOut.map(g=>C(g,48)):[];y.mismatch(),i.setState({buzzerHolder:null,buzzerDeadline:0,buzzerLockedOut:m,buzzerPenalties:c.penalties&&typeof c.penalties=="object"?c.penalties:r.buzzerPenalties}),_("إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔","error");return}if($==="TABOO_SYNC"){const m=N(c.turnDurationSec,60,20,180),g=["ready","turn","turn_end","done"].includes(c.phase)?c.phase:"ready";g!=="turn"&&typeof E=="function"&&E(),i.setState({screen:"play",isTaboo:!0,isSpectator:typeof c.isSpectator=="boolean"?c.isSpectator:r.isSpectator,players:ye(c.players,r.players),tabooState:{phase:g,roundNum:N(c.roundNum,1,1,20),totalRounds:N(c.totalRounds,4,1,20),activeTeam:c.activeTeam==="gold"?"gold":"red",describerId:C(c.describerId||"",48),describerName:C(c.describerName||"",18),redScore:N(c.redScore,0,0,500),goldScore:N(c.goldScore,0,0,500),turnHits:N(c.turnHits,0,0,100),turnFaults:N(c.turnFaults,0,0,100),turnSkips:N(c.turnSkips,0,0,100),turnDurationSec:m,turnStartedAt:Number(c.turnStartedAt)||Date.now(),timeLeft:N(c.timeLeft,m,0,m),cards:c.card?[c.card]:[],cardIndex:0,canSeeCard:!!c.canSeeCard,isDescriber:!!c.isDescriber}}),g==="turn"&&typeof w=="function"&&w(),g==="done"&&(y.fanfare(),U(55));return}if($==="VIP_WHEEL_SPIN"){y.wheelTick(),i.setState({showVipWheel:!0,vipWheelState:{...r.vipWheelState,spinning:!!c.spinning,angle:Number(c.angle)||0,targetPlayer:c.targetPlayer?C(c.targetPlayer,18):null,segment:c.segment||null,prompt:C(c.prompt||"",240)}});return}if($==="LOBBY_SYNC"){typeof d=="function"&&d(),typeof E=="function"&&E(),t();const m=ye(c.players,r.players),g=m.some(v=>v.id===r.myId);i.setState({screen:r.screen==="summary"||r.screen==="play"?"lobby":r.screen,players:m,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map(v=>({id:C((v==null?void 0:v.id)||"",48),name:C((v==null?void 0:v.name)||"متفرّج",18)})):r.spectators,isSpectator:g?!1:r.isSpectator,selectedCats:Array.isArray(c.selectedCats)?c.selectedCats.slice(0,15).map(v=>C(v,24)):r.selectedCats,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:r.difficulty,customTimerSec:N(c.customTimerSec,r.customTimerSec,0,60),vipVibe:C(c.vipVibe||r.vipVibe,24),vipMode:c.vipMode==="compat"?"compat":"classic",isVip:typeof c.isVip=="boolean"?c.isVip:r.isVip,isKids:typeof c.isKids=="boolean"?c.isKids:r.isKids,kidsCat:C(c.kidsCat||r.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:r.isEnglish,engCat:C(c.engCat||r.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:r.isMostLikely,mostLikelyCat:C(c.mostLikelyCat||r.mostLikelyCat,24),isTaboo:typeof c.isTaboo=="boolean"?c.isTaboo:r.isTaboo,tabooCat:C(c.tabooCat||r.tabooCat,24),tabooDurationSec:N(c.tabooDurationSec,r.tabooDurationSec,30,120),isSpy:typeof c.isSpy=="boolean"?c.isSpy:r.isSpy,spyCat:C(c.spyCat||r.spyCat,24),spyDurationSec:N(c.spyDurationSec,r.spyDurationSec,60,600),roundCount:N(c.roundCount,r.roundCount,5,25),maxPlayers:N(c.maxPlayers,r.maxPlayers,1,10),connected:!0});return}if($==="REJOIN_SYNC"){const m=["lobby","play","summary"].includes(c.screen)?c.screen:"play",g=["question","reveal"].includes(c.phase)?c.phase:"question",v=N(c.roundDurationSec,15,5,60),S=N(c.remainingSec,v,0,v);i.setState({isSpectator:!!c.isSpectator,spectators:Array.isArray(c.spectators)?c.spectators.slice(0,15).map(L=>({id:C((L==null?void 0:L.id)||"",48),name:C((L==null?void 0:L.name)||"متفرّج",18)})):r.spectators,screen:m,phase:g,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,isVip:typeof c.isVip=="boolean"?c.isVip:r.isVip,vipMode:c.vipMode==="compat"?"compat":"classic",isKids:typeof c.isKids=="boolean"?c.isKids:r.isKids,kidsCat:C(c.kidsCat||r.kidsCat,24),isEnglish:typeof c.isEnglish=="boolean"?c.isEnglish:r.isEnglish,engCat:C(c.engCat||r.engCat,24),isMostLikely:typeof c.isMostLikely=="boolean"?c.isMostLikely:r.isMostLikely,mostLikelyCat:C(c.mostLikelyCat||r.mostLikelyCat,24),isSpy:typeof c.isSpy=="boolean"?c.isSpy:r.isSpy,spyCat:C(c.spyCat||r.spyCat,24),difficulty:["all","easy","medium","hard"].includes(c.difficulty)?c.difficulty:r.difficulty,customTimerSec:N(c.customTimerSec,r.customTimerSec,0,60),players:ye(c.players,r.players),deck:Array.isArray(c.deck)?jt(c.deck):r.deck,currentIndex:N(c.currentIndex,r.currentIndex,0,32),answers:c.answers&&typeof c.answers=="object"?c.answers:{},openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:{},buzzerHolder:c.buzzerHolder?C(c.buzzerHolder,48):null,buzzerLockedOut:Array.isArray(c.buzzerLockedOut)?c.buzzerLockedOut.map(L=>C(L,48)):[],buzzerDeadline:Number(c.buzzerDeadline)||0,buzzerPenalties:c.buzzerPenalties&&typeof c.buzzerPenalties=="object"?c.buzzerPenalties:{},lastRoundResult:Ht(c.lastRoundResult),roundStartedAt:Date.now()-(v-S)*1e3,roundDurationSec:v,timeLeft:S,connected:!0}),c.isSpectator&&_("انضممت في وضع الجمهور — مشاهدة وتفاعل حي 👁️","gold"),m==="play"&&g==="question"?e():t();return}if($==="SPY_ROLE"){y.joined();const m=N(c.durationSec,180,5,600);i.setState({screen:"play",isSpy:!0,isSpectator:typeof c.isSpectator=="boolean"?c.isSpectator:r.isSpectator,players:ye(c.players,r.players),spyState:{phase:"discuss",categoryLabel:C(c.categoryLabel||"",40),starterQuestion:C(c.starterQuestion||"",160),myIsSpy:!!c.isSpy,myWord:c.isSpy?"":C(c.word||"",60),cardVisible:!1,durationSec:m,startedAt:Date.now(),timeLeft:m,votes:{},spyIds:[],guessOptions:[],secretWord:"",winner:null,resultHeadline:""}}),typeof u=="function"&&u();return}if($==="SPY_STATE"){const m=r.spyState||{},g=["discuss","vote","spy_guess","result"].includes(c.phase)?c.phase:m.phase;g!=="discuss"&&typeof d=="function"&&d();const v={};if(c.votes&&typeof c.votes=="object")for(const[S,L]of Object.entries(c.votes).slice(0,14))v[C(S,48)]=C(L,48);i.setState({spyState:{...m,phase:g,votes:v,spyIds:Array.isArray(c.spyIds)?c.spyIds.slice(0,4).map(S=>C(S,48)):m.spyIds||[],guessOptions:Array.isArray(c.guessOptions)?c.guessOptions.slice(0,8).map(S=>C(S,60)):m.guessOptions||[],secretWord:g==="result"?C(c.secretWord||"",60):"",winner:["crew","spy"].includes(c.winner)?c.winner:null,resultHeadline:C(c.resultHeadline||"",160)}}),g==="result"?(y.match(),U(50)):(g==="vote"||g==="spy_guess")&&y.pop();return}if($==="START_MATCH"){y.joined();const m=ye(c.players,r.players),g=!m.some(v=>v.id===r.myId);i.setState({players:m,isSpectator:g,gameMode:["classic","teams","survival","buzzer"].includes(c.gameMode)?c.gameMode:r.gameMode,customTimerSec:N(c.customTimerSec,r.customTimerSec,0,60)}),i.startMatch(jt(c.deck)),e();return}if($==="LIFELINE_RESULT"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const m=String(c.kind||""),g=C(c.playerId||"",48),v=r.players.map(S=>S.id===g?{...S,lifelines:{...S.lifelines,[m]:!1}}:S);if(m==="fifty"&&g===r.myId&&Array.isArray(c.eliminated)){const S=c.eliminated.slice(0,2).map(L=>C(L,140));i.setState({players:v,fiftyEliminated:S}),y.pop(),_("50:50 — تم حذف إجابتين خاطئتين!","gold")}else if(m==="double"){const S={...r.personalDoubles,[g]:!0};if(g===r.myId)i.setState({players:v,personalDoubles:S}),y.pop(),_("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold");else{i.state={...i.state,players:v,personalDoubles:S};const L=C(c.byName||"",18);L&&_(`${L} فعّل بطاقة التدبيل ×2!`,"gold")}}return}if($==="EXTEND_TIME"){if(r.screen!=="play"||r.phase!=="question"||typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const m=N(c.addedSec,10,1,15),g=C(c.playerId||"",48),v=g?r.players.map(A=>A.id===g?{...A,lifelines:{...A.lifelines,time:!1}}:A):r.players,S=(r.roundDurationSec||15)+m,L=(r.timeLeft||0)+m;if(g===r.myId)i.setState({players:v,roundDurationSec:S,timeLeft:L});else{i.state={...i.state,players:v,roundDurationSec:S,timeLeft:L};const A=document.getElementById("hud-timer-value");A&&(A.textContent=`${L}ث`)}y.pop();const T=C(c.byName||"",18);_(T?`${T} مدّد وقت الجولة +${m}ث!`:`تم تمديد وقت الجولة +${m}ث!`,"gold");return}if($==="ANSWER_COUNT"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;const m={...r.answers};for(const g of Array.isArray(c.answeredIds)?c.answeredIds.slice(0,12):[]){const v=C(g,48);v&&!m[v]&&(m[v]={value:"__locked__",timeMs:0})}i.state={...i.state,answers:m},typeof a=="function"&&a();return}if($==="REVEAL_SYNC"){if(typeof c.roundIndex=="number"&&c.roundIndex!==r.currentIndex)return;t();const m=Ht(c.result);i.setState({phase:"reveal",players:ye(c.players,r.players),answers:c.answers&&typeof c.answers=="object"?c.answers:{},lastRoundResult:m,history:m?[...r.history,m]:r.history});const g=(z=m==null?void 0:m.perPlayer)==null?void 0:z[r.myId];g!=null&&g.won?(y.match(),U(34)):y.mismatch();return}if($==="OPEN_VOTE_SYNC"){y.pop(),i.setState({openVotes:c.openVotes&&typeof c.openVotes=="object"?c.openVotes:r.openVotes,players:ye(c.players,r.players)});return}if($==="NEXT_ROUND"){if(c.finished){t(),c.players&&(i.state={...i.state,players:ye(c.players,r.players)}),i.recordMatchCompletion(),i.setState({screen:"summary",fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[]}),y.fanfare(),U(60);return}const m=c.tieBreakerQuestion?fs(c.tieBreakerQuestion,r.deck.length):null,{continued:g}=i.nextRound(m);g?(y.tap(),m&&_("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),e()):(t(),y.match(),U(60));return}if($==="CUSTOM_Q"){i.injectCustomQuestion(c.text,c.author),y.pop(),_(`${c.author} أضاف سؤالاً خاصاً للجولة الجاية!`,"gold");return}$==="REACTION"&&(y.pop(),Ze(c.reactionId,c.senderName))},onError($){i.setState({connecting:!1,errorMsg:$.message}),_($.message,"error")}})}async function Mt(e,t){const s=new AbortController,a=setTimeout(()=>s.abort(),12e3);try{const n=await fetch(`${es}${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),signal:s.signal}),o=await n.json().catch(()=>({}));if(!n.ok)throw new Error(o.error||"تعذر التحقق من الخادم");return o}catch(n){throw(n==null?void 0:n.name)==="AbortError"?new Error("انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً"):n}finally{clearTimeout(a)}}async function Sn(e){return Mt("/api/vip/auth",{passcode:e})}async function kn(e){return Mt("/api/vip/guest-verify",{inviteKey:e})}async function Mn(e){return Mt("/api/vip/rotate",{token:e})}function vt(e){if(!e)return;const t=JSON.stringify({hostToken:e});fetch(`${es}/api/vip/revoke`,{method:"POST",headers:{"Content-Type":"application/json"},body:t,keepalive:!0,credentials:"omit"}).catch(()=>{})}function Cn(e){const t=e.spyGateMode!=="online",s=Math.min(8,Math.max(3,e.spyPlayerCount||4));return`
    <div class="modal-backdrop" data-action="close-spy-gate-bg">
      <div class="modal-card" style="border-color:rgba(244, 63, 94, 0.5)" role="dialog" aria-modal="true" aria-labelledby="spy-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="spy-badge-box" style="width:40px;height:40px;border-radius:12px">${p("eye",20,2.2)}</span>
            <div>
              <h3 id="spy-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#fda4af">
                لعبة الجاسوس — الدخيل بالشلة
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">الكل يعرف الكلمة السرية إلا الجاسوس — اكشفوه قبل ما يكشفها!</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-spy-gate" aria-label="إغلاق">
            ${p("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-spy-gate-mode"
            data-mode="local"
          >
            ${p("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-spy-gate-mode"
            data-mode="online"
          >
            ${p("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الكلمة السرية</span>
          <div class="grid-2">
            ${ts.map(a=>{const n=e.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                >
                  <span style="color:${n?"#fda4af":"var(--text-muted)"}">${p(a.icon,16)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        <div class="row-between">
          <span class="field-label">مدة النقاش والأسئلة</span>
          <div class="count-pills">
            ${[120,180,300].map(a=>`
              <button
                type="button"
                class="btn btn-sm ${e.spyDurationSec===a?"btn-primary":"btn-ghost"} tabular"
                data-action="select-spy-duration"
                data-seconds="${a}"
              >${a/60} د</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          <div class="row-between">
            <span class="field-label">عدد اللاعبين (3 إلى 8)</span>
            <div class="count-pills">
              ${[3,4,5,6,8].map(a=>`
                <button
                  type="button"
                  class="btn btn-sm ${s===a?"btn-primary":"btn-ghost"} tabular"
                  data-action="select-spy-count"
                  data-count="${a}"
                >${a}</button>
              `).join("")}
            </div>
          </div>

          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="spy-p-${n}">لاعب ${n+1}</label>
                <input
                  id="spy-p-${n}"
                  class="input"
                  type="text"
                  maxlength="16"
                  value="${f(e.localNames[n]||`لاعب ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-primary" data-action="start-spy-local">
            ${p("eye",19)}
            <span>وزّع البطاقات السرية الآن (${s} لاعبين)</span>
          </button>
        `:`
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
          <button type="button" class="btn btn-primary" data-action="create-spy-room" ${e.connecting?"disabled":""}>
            ${p("wifi",18)}
            <span>${e.connecting?"جاري فتح غرفة الجاسوس...":"افتح غرفة الجاسوس أونلاين"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Tn(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen" aria-label="غرفة لعبة الجاسوس">
      <div class="panel stack-md" style="border-color:var(--accent-crimson-border)">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-crimson">
              ${p("eye",14)}
              <span>لعبة الجاسوس</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${s} / ${e.maxPlayers}</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${p("arrowLeft",15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box">
          <span class="field-label">كود غرفة الجاسوس — يلزم 3 لاعبين على الأقل</span>
          <div class="room-code-digits tabular">${f(e.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${p("copy",15)}
              <span>نسخ الرابط</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${p("check",15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-gold btn-sm" data-action="share-whatsapp">
              ${p("share",15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">المتواجدون الآن (${s})</span>
          <div class="roster-grid">
            ${e.players.map((a,n)=>`
              <div class="roster-card ${a.isHost?"is-host":""}">
                <span class="player-dot" style="background:${Q(a.color)}">${n+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f(a.name)}</div>
                  <div style="font-size:0.72rem;color:${a.isHost?"var(--accent-gold-bright)":"var(--status-success)"}">${a.isHost?"قائد الغرفة":"متصل"}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="field">
          <span class="field-label">مجال الكلمة السرية ${t?"":"— يتحكم به القائد"}</span>
          <div class="grid-2">
            ${ts.map(a=>{const n=e.spyCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected":""}"
                  data-action="select-spy-cat"
                  data-cat="${a.id}"
                  ${t?"":"disabled"}
                >
                  <span style="color:${n?"#fda4af":"var(--text-muted)"}">${p(a.icon,16)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${t?`
          <button type="button" class="btn btn-primary" data-action="start-spy-online" ${s<3?"disabled":""}>
            ${p("eye",19)}
            <span>${s>=3?`توزيع البطاقات السرية (${s} لاعبين)`:`بانتظار ${3-s} لاعبين إضافيين (الحد الأدنى 3)`}</span>
          </button>
        `:`
          <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
            ${p("eye",16)}
            <span>بانتظار قائد الغرفة يوزّع البطاقات السرية...</span>
          </div>
        `}
      </div>
    </section>
  `}function In(e){var o;const t=e.spyState;if(!t)return"";const s=e.playMode==="local"||e.role==="host";if(t.phase==="reveal_roles"){const l=e.players[t.revealIdx],u=t.spyIds.includes(l==null?void 0:l.id);return t.cardVisible?`
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md" style="text-align:center;border-color:${u?"var(--accent-crimson-border)":"var(--status-success-border)"}">
          <span class="pill ${u?"is-crimson":"is-live"}" style="margin:0 auto">
            ${p(u?"skull":"check",15)}
            <span>${u?"أنت الجاسوس الدخيل!":"أنت من الشلة"}</span>
          </span>
          <div class="field-label">التصنيف: ${f(t.categoryLabel)}</div>
          ${u?`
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
              ${p("arrowLeft",13)} <span>خروج</span>
            </button>
            <span class="pill is-crimson tabular">${t.revealIdx+1} / ${e.players.length}</span>
          </div>
          <div class="privacy-shield">
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${Q(l==null?void 0:l.color)}">
              ${t.revealIdx+1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((l==null?void 0:l.name)||"")}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold" data-action="spy-show-card">
              ${p("eye",19)}
              <span>اكشف بطاقتي سراً</span>
            </button>
          </div>
        </section>
      `}if(t.phase==="discuss"){const l=Math.floor((t.timeLeft||0)/60),u=String((t.timeLeft||0)%60).padStart(2,"0"),d=e.playMode==="online"?t.myIsSpy:!1;return`
      <section class="screen" aria-label="مرحلة النقاش">
        <div class="panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${p("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${p("eye",14)} <span>التصنيف: ${f(t.categoryLabel)}</span></span>
            </div>
            <span id="spy-timer-pill" class="pill timer-pill tabular ${t.timeLeft<=20?"is-urgent":""}">
              ${p("clock",14)}
              <span id="spy-timer-val">${l}:${u}</span>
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
                  ${p("eye",15)}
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
              ${p("target",19)}
              <span>ابدأ التصويت لكشف الجاسوس</span>
            </button>
          `:`
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ التصويت...</span>
            </div>
          `}
        </div>
      </section>
    `}if(t.phase==="vote"){const l=(o=t.votes)==null?void 0:o[e.myId],u=Object.keys(t.votes||{}).length,d=e.playMode==="local";return`
      <section class="screen" aria-label="التصويت لكشف الجاسوس">
        <div class="panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${p("arrowLeft",13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${p("target",14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${d?"":`<span class="pill tabular">${u}/${e.players.length}</span>`}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${d?"اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:":l?"تم تثبيت صوتك — بانتظار البقية...":"اختر اللاعب اللي تشك إنه الجاسوس:"}
          </p>

          <div class="options-grid">
            ${e.players.map(h=>{const b=!d&&(!!l||h.id===e.myId);return`
                <button
                  type="button"
                  class="option-btn ${l===h.id?"is-picked":""}"
                  data-action="spy-cast-vote"
                  data-target="${f(h.id)}"
                  ${b?"disabled":""}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${Q(h.color)}">?</span>
                  <span>${f(h.name)}</span>
                </button>
              `}).join("")}
          </div>

          ${!d&&e.role==="host"?`
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-finish-vote">
              ${p("eye",15)}
              <span>إعلان نتيجة التصويت الآن</span>
            </button>
          `:""}
        </div>
      </section>
    `}if(t.phase==="spy_guess"){const l=e.players.filter(d=>t.spyIds.includes(d.id)).map(d=>d.name).join(" و "),u=e.playMode==="local"||t.myIsSpy;return`
      <section class="screen" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel stack-md" style="border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">
            ${p("crown",15)}
            <span>تم كشف الجاسوس: ${f(l)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${u?"إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!":`بانتظار ${f(l)} يخمن الكلمة السرية...`}
          </p>
          <div class="options-grid">
            ${(t.guessOptions||[]).map(d=>`
              <button
                type="button"
                class="option-btn"
                data-action="spy-guess-word"
                data-word="${f(d)}"
                ${u?"":"disabled"}
              >
                <span>${f(d)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </section>
    `}const a=e.players.filter(l=>t.spyIds.includes(l.id)).map(l=>l.name).join(" و "),n=t.winner==="crew";return`
    <section class="screen" aria-label="نتيجة لعبة الجاسوس">
      <div class="panel stack-md" style="text-align:center;border-color:${n?"var(--status-success-border)":"var(--accent-crimson-border)"}">
        <span class="pill ${n?"is-live":"is-crimson"}" style="margin:0 auto">
          ${p(n?"trophy":"skull",16)}
          <span>${n?"فازت الشلة!":"انتصر الجاسوس!"}</span>
        </span>
        <h2 class="hero-title" style="font-size:1.6rem">${f(t.resultHeadline||"")}</h2>
        <div class="room-code-box">
          <span class="field-label">الكلمة السرية كانت</span>
          <strong style="font-size:1.65rem;color:#6ee7b7">${f(t.secretWord)}</strong>
          <span style="font-size:0.86rem;color:var(--accent-gold-bright)">الجاسوس: ${f(a)}</span>
        </div>

        <div class="stack-sm">
          ${s?`
            <button type="button" class="btn btn-primary" data-action="spy-rematch">
              ${p("replay",18)}
              <span>جولة جاسوس جديدة بكلمة جديدة</span>
            </button>
          `:`
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ جولة جديدة...</span>
            </div>
          `}
          <button type="button" class="btn btn-ghost" data-action="leave-room">
            <span>العودة للرئيسية</span>
          </button>
        </div>
      </div>
    </section>
  `}function En(e){const t=e.tabooGateMode!=="online",s=e.tabooPlayerCount||4,a=[2,4,6,8].includes(s)?s:4;return`
    <div class="modal-backdrop" data-action="close-taboo-gate-bg">
      <div class="modal-card" style="border-color:rgba(245,158,11,0.45)" role="dialog" aria-modal="true" aria-labelledby="taboo-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="taboo-badge-box" style="width:40px;height:40px;border-radius:12px">${p("ban",20,2.2)}</span>
            <div>
              <h3 id="taboo-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:var(--accent-gold-bright)">
                الكلمة الممنوعة (بدون كلام)
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">اشرح الكلمة لفريقك بدون نطق الكلمات الممنوعة الأربعة!</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-taboo-gate" aria-label="إغلاق">
            ${p("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t?"is-active":""}" data-action="set-taboo-gate-mode" data-mode="local">
            ${p("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${t?"":"is-active"}" data-action="set-taboo-gate-mode" data-mode="online">
            ${p("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر تصنيف البطاقات (100 بطاقة عربية)</span>
          <div class="grid-2">
            ${js.map(n=>{const o=e.tabooCat===n.id;return`
                <button type="button" class="cat-chip ${o?"is-selected":""}" data-action="select-taboo-cat" data-cat="${n.id}">
                  <span style="color:${o?"var(--accent-gold-bright)":"var(--text-muted)"}">${p(n.icon,16)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        <div class="row-between">
          <span class="field-label">وقت كل دور</span>
          <div class="count-pills">
            ${[45,60,90].map(n=>`
              <button type="button" class="btn btn-sm ${e.tabooDurationSec===n?"btn-gold":"btn-ghost"} tabular" data-action="select-taboo-duration" data-seconds="${n}">${n}ث</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          <div class="row-between">
            <span class="field-label">عدد اللاعبين (فريقين)</span>
            <div class="count-pills">
              ${[2,4,6,8].map(n=>`
                <button type="button" class="btn btn-sm ${a===n?"btn-gold":"btn-ghost"} tabular" data-action="select-taboo-count" data-count="${n}">${n}</button>
              `).join("")}
            </div>
          </div>
          <div class="grid-2">
            ${Array.from({length:a},(n,o)=>`
              <div class="field">
                <label class="field-label" for="tb-p-${o}">${o%2===0?"قرمزي":"ذهبي"} — لاعب ${o+1}</label>
                <input id="tb-p-${o}" class="input" type="text" maxlength="16" value="${f(e.localNames[o]||`لاعب ${o+1}`)}" data-input="localName" data-index="${o}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-gold" data-action="start-taboo-local">
            ${p("ban",18)}
            <span>ابدأ تحدي الكلمة الممنوعة</span>
          </button>
        `:`
          <div class="field">
            <label class="field-label" for="tb-host-name">اسمك داخل الغرفة</label>
            <input id="tb-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: خالد" value="${f(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-gold" data-action="create-taboo-online" ${e.connecting?"disabled":""}>
            ${p("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"إنشاء غرفة الكلمة الممنوعة"}</span>
          </button>
        `}
      </div>
    </div>
  `}function zn(e){const t=e.role==="host",s=e.players.length;return`
    <section class="screen" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel stack-md" style="border-color:var(--accent-gold-border)">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-gold">${p("ban",14)} <span>الكلمة الممنوعة</span></span>
            <span class="pill is-live tabular"><span class="live-dot"></span><span>${s} / ${e.maxPlayers}</span></span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">${p("arrowLeft",15)} <span>خروج</span></button>
        </div>

        <div class="room-code-box" style="border-color:var(--accent-gold-border)">
          <span class="field-label">كود غرفة الكلمة الممنوعة</span>
          <div class="room-code-digits tabular">${f(e.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">${p("copy",15)} <span>نسخ الرابط</span></button>
            <button type="button" class="btn btn-gold btn-sm" data-action="share-whatsapp">${p("share",15)} <span>واتساب</span></button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">اللاعبون والفرق (اضغط شارة الفريق للتبديل)</span>
          <div class="roster-grid">
            ${e.players.map((a,n)=>`
              <div class="roster-card ${a.isHost?"is-host":""}">
                <span class="player-dot" style="background:${Q(a.color)}">${n+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f(a.name)}</div>
                </div>
                ${t?`
                  <button type="button" class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}" data-action="toggle-player-team" data-player="${f(a.id)}">
                    ${a.team==="gold"?"ذهبي":"قرمزي"}
                  </button>
                `:`<span class="team-badge ${a.team==="gold"?"is-gold-team":"is-red-team"}">${a.team==="gold"?"ذهبي":"قرمزي"}</span>`}
              </div>
            `).join("")}
          </div>
        </div>

        ${t?`
          <button type="button" class="btn btn-gold" data-action="start-taboo-online" ${s<2?"disabled":""}>
            ${p("flame",19)}
            <span>${s>=2?`ابدأ اللعب الآن (${s} لاعبين)`:"بانتظار لاعب آخر على الأقل (الحد الأدنى 2)"}</span>
          </button>
        `:`
          <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
            <span>جاهز! بانتظار قائد الغرفة يضغط ابدأ...</span>
          </div>
        `}
      </div>
    </section>
  `}function Ln(e){var d,h;const t=e.tabooState;if(!t)return"";const s=e.playMode==="local",a=e.role==="host",n=((d=t.cards)==null?void 0:d[t.cardIndex])||null,o=t.activeTeam==="gold"?"الفريق الذهبي":"الفريق القرمزي",l=s||a||t.isDescriber,u=s||(a?t.describerId===e.myId||((h=e.players.find(b=>b.id===e.myId))==null?void 0:h.team)!==t.activeTeam:t.canSeeCard);if(t.phase==="done"){const b=t.redScore>t.goldScore?"فوز الفريق القرمزي! 🏆":t.goldScore>t.redScore?"فوز الفريق الذهبي! 🏆":"تعادل مثير بين الفريقين!";return`
      <section class="screen" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-gold" style="margin:0 auto">${p("crown",15)} <span>نهاية تحدي الكلمة الممنوعة</span></span>
          <h1 class="hero-title"><span>${b}</span></h1>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${t.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">VS</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${t.goldScore}</strong></div>
          </div>
          <div class="stack-sm">
            ${s||a?`<button type="button" class="btn btn-gold" data-action="taboo-replay">${p("replay",18)} <span>جولة جديدة ببطاقات جديدة</span></button>`:""}
            <button type="button" class="btn btn-ghost" data-action="back-home"><span>العودة للرئيسية</span></button>
          </div>
        </div>
      </section>
    `}return`
    <section class="screen" aria-label="ساحة الكلمة الممنوعة">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من الجولة">
            ${p("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-gold tabular">الدور ${t.roundNum} / ${t.totalRounds}</span>
        </div>
        <span class="pill ${t.activeTeam==="gold"?"is-gold":"is-crimson"}">${o}</span>
        <div id="taboo-timer-pill" class="pill timer-pill tabular ${t.phase==="turn"&&t.timeLeft<=8?"is-urgent":""}">
          ${p("clock",14)}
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
          <span class="pill is-gold">${p("ban",15)} <span>استعد للشرح!</span></span>
          <h2 class="hero-title" style="font-size:1.55rem">دور <span>${f(t.describerName)}</span></h2>
          <p class="hero-sub">اشرح الكلمة لفريقك (${o}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
          ${s||a?`
            <button type="button" class="btn btn-gold" data-action="taboo-begin-turn">
              ${p("flame",19)}
              <span>جاهز — ابدأ العدّ التنازلي (${t.turnDurationSec}ث)</span>
            </button>
          `:'<span class="pill is-violet">بانتظار بدء الدور...</span>'}
        </div>
      `:t.phase==="turn_end"?`
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-crimson" style="margin:0 auto">${p("clock",15)} <span>انتهى الوقت!</span></span>
          <h2 style="margin:0;font-family:var(--font-display)">ملخص دور ${f(t.describerName)}</h2>
          <div class="grid-3">
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">صحيحة</span><strong style="color:var(--status-success);font-size:1.3rem">+${t.turnHits}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">ممنوعة</span><strong style="color:var(--status-error);font-size:1.3rem">-${t.turnFaults}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">تخطي</span><strong style="font-size:1.3rem">${t.turnSkips}</strong></div>
          </div>
          ${s||a?`
            <button type="button" class="btn btn-primary" data-action="taboo-next-turn">
              <span>الدور التالي</span>
              ${p("arrowLeft",18)}
            </button>
          `:'<span class="pill is-gold" style="margin:0 auto">بانتظار الدور التالي...</span>'}
        </div>
      `:`
        <div class="panel stack-md">
          ${u&&n?`
            <div class="taboo-card">
              <span class="field-label" style="color:var(--accent-gold-bright)">الكلمة المطلوب شرحها</span>
              <div class="taboo-target-word">${f(n.word)}</div>
              <div class="taboo-forbidden-box">
                <span class="field-label" style="color:#fda4af;display:flex;align-items:center;justify-content:center;gap:5px">
                  ${p("ban",14)} <span>كلمات ممنوع نطقها!</span>
                </span>
                <div class="taboo-forbidden-list">
                  ${n.forbidden.map(b=>`<span class="taboo-forbidden-chip">${f(b)}</span>`).join("")}
                </div>
              </div>
            </div>
          `:`
            <div class="privacy-shield" style="min-height:220px">
              <span class="pill is-live">${p("users",15)} <span>فريقك يشرح الآن!</span></span>
              <h2 style="margin:0;font-family:var(--font-display)">استمع إلى ${f(t.describerName)} وخمّن الكلمة بسرعة!</h2>
            </div>
          `}

          <div class="taboo-actions-grid">
            ${l?`
              <button type="button" class="btn btn-kids" data-action="taboo-act" data-kind="correct">
                ${p("check",18)} <span>عرفوها! (+1)</span>
              </button>
              <button type="button" class="btn btn-ghost" data-action="taboo-act" data-kind="skip">
                ${p("skip",18)} <span>تخطي</span>
              </button>
            `:""}
            ${u?`
              <button type="button" class="btn btn-primary" style="grid-column:1 / -1" data-action="taboo-act" data-kind="fault">
                ${p("ban",18)} <span>نطق كلمة ممنوعة! (-1)</span>
              </button>
            `:""}
          </div>
        </div>
      `}
    </section>
  `}function An(e){const t=Ae(),s=St(),a=rt();return`
    <div class="modal-backdrop" data-action="close-daily-modal-bg">
      <div class="modal-card" style="border-color:rgba(16,185,129,0.45)" role="dialog" aria-modal="true" aria-labelledby="daily-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="daily-badge-box" style="width:40px;height:40px;border-radius:12px">${p("calendar",20,2.2)}</span>
            <div>
              <h3 id="daily-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#34d399">
                تحدي اليوم العالمي
              </h3>
              <span class="tabular" style="font-size:0.75rem;color:var(--text-muted)">${a} • 10 أسئلة موحّدة لكل اللاعبين</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-daily-modal" aria-label="إغلاق">${p("close",18)}</button>
        </div>

        <div class="grid-2">
          <div class="reveal-player-card" style="align-items:center;text-align:center">
            <span class="field-label" style="font-size:0.72rem">سلسلتك اليومية</span>
            <strong class="tabular" style="font-size:1.3rem;color:var(--accent-gold-bright)">🔥 ${t.currentStreak} يوم</strong>
          </div>
          <div class="reveal-player-card" style="align-items:center;text-align:center">
            <span class="field-label" style="font-size:0.72rem">أطول سلسلة</span>
            <strong class="tabular" style="font-size:1.3rem;color:#34d399">🏆 ${t.bestStreak} يوم</strong>
          </div>
        </div>

        ${s?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <span class="pill is-live" style="margin:0 auto">${p("check",14)} <span>أنهيت تحدي اليوم!</span></span>
            <div style="font-size:1.4rem;letter-spacing:2px">${(s.pattern||[]).map(n=>n?"🟩":"🟥").join("")}</div>
            <strong class="tabular" style="font-size:1.05rem">${s.correctCount} / ${s.total} صح • ${s.score} نقطة</strong>
            <span style="font-size:0.8rem;color:#a7f3d0">أداؤك أعلى من ${s.percentile}% من لاعبي اليوم!</span>
            <div class="row-between" style="gap:8px;margin-top:4px">
              <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-daily-result">
                ${p("copy",15)} <span>نسخ النتيجة للمشاركة</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="start-daily-challenge">
                ${p("replay",15)} <span>إعادة للتدريب</span>
              </button>
            </div>
          </div>
        `:`
          <p class="hero-sub" style="margin:0;text-align:center">
            نفس الـ 10 أسئلة لكل اللاعبين اليوم! أجب بسرعة ودقة لترفع سلسلتك اليومية وتقارن نتيجتك ببقية الشلل.
          </p>
          <button type="button" class="btn btn-kids" data-action="start-daily-challenge">
            ${p("flame",19)}
            <span>ابدأ تحدي اليوم الآن (10 أسئلة)</span>
          </button>
        `}
      </div>
    </div>
  `}function _n(e){const t=e.mlGateMode!=="online",s=Math.min(8,Math.max(2,e.localPlayerCount||3));return`
    <div class="modal-backdrop" data-action="close-ml-gate-bg">
      <div class="modal-card" style="border-color:rgba(168,85,247,0.45)" role="dialog" aria-modal="true" aria-labelledby="ml-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="ml-badge-box" style="width:40px;height:40px;border-radius:12px">${p("users",20,2.2)}</span>
            <div>
              <h3 id="ml-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#d8b4fe">
                مين فينا؟ — التصويت الجماعي
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">100 سؤال شلة ناري — صوّتوا على الشخص الأنسب لكل موقف!</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-ml-gate" aria-label="إغلاق">${p("close",18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t?"is-active":""}" data-action="set-ml-gate-mode" data-mode="local">
            ${p("smartphone",15)} <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${t?"":"is-active"}" data-action="set-ml-gate-mode" data-mode="online">
            ${p("wifi",15)} <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر جو الأسئلة</span>
          <div class="grid-2">
            ${ss.map(a=>{const n=e.mostLikelyCat===a.id;return`
                <button type="button" class="cat-chip ${n?"is-selected":""}" data-action="select-ml-cat" data-cat="${a.id}">
                  <span style="color:${n?"#d8b4fe":"var(--text-muted)"}">${p(a.icon,16)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8,10,15,20].map(a=>`
              <button type="button" class="btn btn-sm ${e.roundCount===a?"btn-primary":"btn-ghost"} tabular" data-action="select-rounds" data-rounds="${a}">${a}</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          <div class="row-between">
            <span class="field-label">عدد الشلة</span>
            <div class="count-pills">
              ${[2,3,4,5,6,8].map(a=>`
                <button type="button" class="btn btn-sm ${s===a?"btn-primary":"btn-ghost"} tabular" data-action="select-local-count" data-count="${a}">${a}</button>
              `).join("")}
            </div>
          </div>
          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="ml-p-${n}">لاعب ${n+1}</label>
                <input id="ml-p-${n}" class="input" type="text" maxlength="16" value="${f(e.localNames[n]||`لاعب ${n+1}`)}" data-input="localName" data-index="${n}" />
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-primary" data-action="start-ml-local">
            ${p("users",18)} <span>ابدأ «مين فينا؟» الآن</span>
          </button>
        `:`
          <div class="field">
            <label class="field-label" for="ml-host-name">اسمك داخل الغرفة</label>
            <input id="ml-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: أحمد" value="${f(e.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-primary" data-action="create-ml-online" ${e.connecting?"disabled":""}>
            ${p("wifi",18)} <span>${e.connecting?"جاري فتح الغرفة...":"إنشاء غرفة «مين فينا؟» أونلاين"}</span>
          </button>
        `}
      </div>
    </div>
  `}const Gt=[{id:"daily",indexLabel:"01",statusBadge:"01 // LIVE",metaStrip:"10 أسئلة يومية • 1+ لاعب",title:"تحدي اليوم العالمي",subtitle:"10 أسئلة يومية موحّدة لكل اللاعبين",cta:"ابدأ تحدي اليوم",action:"open-daily-modal",themeClass:"kc-emerald",tag:"يومي",patternSvg:`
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
    `}];let $t=0,$e=null,Ft=!1;function je(){const e=document.getElementById("app-splash");e&&(e.classList.add("is-hidden"),R.set(e,{clearProps:"all"}))}function Dn(){je(),$e&&($e(),$e=null)}function Vn(){if(je(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelector(".bc-topbar"),t=document.querySelector(".screen > .panel"),s=document.querySelector(".screen > .reaction-bar"),a=R.timeline();e&&a.fromTo(e,{opacity:0,y:-16,scale:.96},{opacity:1,y:0,scale:1,duration:.35,ease:"power3.out",clearProps:"transform,opacity"},0),t&&a.fromTo(t,{opacity:0,y:-32},{opacity:1,y:0,duration:.68,ease:"elastic.out(1, 0.65)",clearProps:"transform,opacity"},.14),s&&a.fromTo(s,{opacity:0,y:24,scale:.94},{opacity:1,y:0,scale:1,duration:.52,ease:"elastic.out(1, 0.62)",clearProps:"transform,opacity"},.28)}function Pn(){const e=Ae(),t=!!St();return`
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
          ${Gt.map((s,a)=>{const n=s.id==="daily"&&t?`مكتمل اليوم — سلسلتك ${e.currentStreak} يوم`:s.subtitle,o=s.id==="daily"||s.id==="spy"||s.id==="vip"?"is-icon-spin":"is-icon-slide";return`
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
        ${Gt.map((s,a)=>`
          <button
            type="button"
            class="kc-dot ${a===$t?"is-active":""}"
            data-kc-dot="${a}"
            aria-label="${f(s.title)}"
          ></button>
        `).join("")}
      </div>
    </section>
  `}function Rn({onLaunchAction:e}={}){$e&&($e(),$e=null);const t=document.getElementById("kc-stage"),s=document.getElementById("kc-track");if(!t||!s){je();return}const a=Array.from(s.querySelectorAll(".kc-card")),n=Array.from(document.querySelectorAll("#kc-dots .kc-dot")),o=document.querySelector('[data-kc-dir="prev"]'),l=document.querySelector('[data-kc-dir="next"]'),u=document.getElementById("kc-vortex-ring"),d=a.length,h=window.matchMedia("(prefers-reduced-motion: reduce)").matches,b={pos:$t};let w=null,E=!1;function $(x){return(Math.round(x)%d+d)%d}function c(x,P){let V=x-P;for(;V>d/2;)V-=d;for(;V<-d/2;)V+=d;return V}function M(x,P){const V=t.clientWidth||360,O=V<520?Math.min(218,V*.62):Math.min(258,V*.32),j=V<520?28:38,W=c(x,P),K=Math.abs(W);return{d:W,absD:K,x:-W*O,y:K*K*j,rotation:-W*9.5,rotationY:W*15,scale:Math.max(.74,1.04-K*.11),opacity:K>2.35?0:Math.max(.24,1-Math.max(0,K-.9)*.38),zIndex:30-Math.round(K*6),isCenter:K<.36}}function r(){if(E)return;const x=$(b.pos);$t=x,a.forEach((P,V)=>{const O=M(V,b.pos);R.set(P,{x:O.x,y:O.y,rotation:O.rotation,rotationY:O.rotationY,scale:O.scale,opacity:O.opacity,zIndex:O.zIndex,force3D:!0}),P.classList.toggle("is-centered",O.isCenter),P.style.pointerEvents=O.absD>2.1?"none":"auto"}),n.forEach((P,V)=>{P.classList.toggle("is-active",V===x)})}function I(x){w&&w.kill();const P=Math.round(x);if(h){b.pos=P,r();return}w=R.to(b,{pos:P,duration:.62,ease:"back.out(1.25)",onUpdate:r,onComplete:()=>{b.pos=$(b.pos),r()}})}function D(x){I(Math.round(b.pos)+x)}let z=!1,m=0,g=0,v=0,S=0,L=0,T=0;const A=x=>{if(!E&&!x.target.closest("button.kc-card-cta")){w&&w.kill(),Is(),z=!0,m=0,g=x.clientX,S=x.clientX,L=performance.now(),v=b.pos,T=0,t.classList.add("is-dragging");try{t.setPointerCapture(x.pointerId)}catch{}}},H=x=>{if(!z)return;const P=x.clientX-g;m=Math.max(m,Math.abs(P));const V=t.clientWidth||360,O=V<520?Math.min(224,V*.64):Math.min(266,V*.34),j=performance.now(),W=Math.max(8,j-L);T=(x.clientX-S)/W,S=x.clientX,L=j,b.pos=v+P/O,r()},le=x=>{if(!z)return;z=!1,t.classList.remove("is-dragging");try{t.releasePointerCapture(x.pointerId)}catch{}if(m<8){const V=x.target.closest(".kc-card");if(V){const O=Number(V.dataset.kcIndex),j=c(O,b.pos);Math.abs(j)>.35?I(b.pos+j):typeof e=="function"&&e(V.dataset.kcAction)}return}const P=Math.max(-2,Math.min(2,T*1.45));I(b.pos+P)};let he=null;const se=x=>{if(E)return;const P=Math.abs(x.deltaX),V=Math.abs(x.deltaY);if(P<4&&!x.shiftKey)return;x.preventDefault(),w&&w.kill();const O=P>=V?x.deltaX:x.deltaY;b.pos-=O/260,r(),clearTimeout(he),he=setTimeout(()=>I(b.pos),120)},re=x=>{if(x.key==="ArrowLeft")x.preventDefault(),D(1);else if(x.key==="ArrowRight")x.preventDefault(),D(-1);else if(x.key==="Enter"||x.key===" "){const P=a[$(b.pos)];P&&typeof e=="function"&&(x.preventDefault(),e(P.dataset.kcAction))}},B=()=>D(-1),ce=()=>D(1),Ve=n.map((x,P)=>{const V=()=>{const O=c(P,b.pos);I(b.pos+O)};return x.addEventListener("click",V),{dot:x,fn:V}}),Fe=()=>r(),yt=[],Is=()=>{yt.forEach(({reset:x})=>x())};h||a.forEach(x=>{const P=x.querySelector(".kc-card-inner"),V=x.querySelector(".kc-back-pattern"),O=x.querySelector(".kc-icon-parallax"),j=x.querySelector(".kc-et-back");if(!P)return;const W=R.quickTo(P,"rotationX",{duration:.42,ease:"power3.out"}),K=R.quickTo(P,"rotationY",{duration:.42,ease:"power3.out"}),be=V?R.quickTo(V,"x",{duration:.46,ease:"power3.out"}):null,fe=V?R.quickTo(V,"y",{duration:.46,ease:"power3.out"}):null,me=O?R.quickTo(O,"x",{duration:.36,ease:"power3.out"}):null,ge=O?R.quickTo(O,"y",{duration:.36,ease:"power3.out"}):null,Me=j?R.quickTo(j,"x",{duration:.42,ease:"power3.out"}):null,Ke=j?R.quickTo(j,"y",{duration:.42,ease:"power3.out"}):null;let Ce=!1;const We=(pe=!1)=>{if(!(!Ce&&!pe)){if(Ce=!1,x.classList.remove("is-tilting"),R.killTweensOf([P,V,O,j].filter(Boolean)),pe){R.set(P,{rotationX:0,rotationY:0}),V&&R.set(V,{x:0,y:0}),O&&R.set(O,{x:0,y:0}),j&&R.set(j,{x:0,y:0});return}R.to(P,{rotationX:0,rotationY:0,duration:.72,ease:"elastic.out(1, 0.58)"}),V&&R.to(V,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),O&&R.to(O,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"}),j&&R.to(j,{x:0,y:0,duration:.72,ease:"elastic.out(1, 0.58)"})}},de=pe=>{if(pe.pointerType==="touch"||z||E)return;const ae=x.getBoundingClientRect();if(!ae.width||!ae.height)return;const Z=Math.max(0,Math.min(1,(pe.clientX-ae.left)/ae.width)),X=Math.max(0,Math.min(1,(pe.clientY-ae.top)/ae.height)),q=Z*2-1,ue=X*2-1;Ce||(Ce=!0,x.classList.add("is-tilting")),W(-ue*7.5),K(q*7.5),P.style.setProperty("--mx",`${(Z*100).toFixed(1)}%`),P.style.setProperty("--my",`${(X*100).toFixed(1)}%`),be&&fe&&(be(-q*13),fe(-ue*11)),me&&ge&&(me(q*10),ge(ue*8)),Me&&Ke&&(Me(-q*9),Ke(-ue*7))},ve=()=>We(!1);x.addEventListener("pointermove",de),x.addEventListener("pointerleave",ve),x.addEventListener("pointercancel",ve),yt.push({reset:We,destroy:()=>{x.removeEventListener("pointermove",de),x.removeEventListener("pointerleave",ve),x.removeEventListener("pointercancel",ve),R.killTweensOf([P,V,O,j].filter(Boolean))}})}),t.addEventListener("pointerdown",A),t.addEventListener("pointermove",H),t.addEventListener("pointerup",le),t.addEventListener("pointercancel",le),t.addEventListener("wheel",se,{passive:!1}),t.addEventListener("keydown",re),o==null||o.addEventListener("click",B),l==null||l.addEventListener("click",ce),window.addEventListener("resize",Fe);let F=null,ht=null;const At=[];if(!Ft&&!h){Ft=!0,E=!0;const x=document.getElementById("app-splash"),P=x==null?void 0:x.querySelector(".sh-splash-crest"),V=x==null?void 0:x.querySelector(".sh-splash-word"),O=x==null?void 0:x.querySelector(".sh-splash-sub"),j=x==null?void 0:x.querySelector(".sh-splash-bar span"),W=document.querySelector(".bc-topbar"),K=document.querySelector(".bc-hero"),be=document.querySelector(".bc-console-wrap"),fe=document.querySelector(".kc-header"),me=document.querySelector(".kc-dots"),ge=t.querySelector(".kc-arc-track"),Me=t.clientWidth||360,Ke=Me<520?84:118,Ce=Me<520?52:70,We=Me<520?58:66,de={angle:0,alpha:0,scale:.25},ve=new Set,pe=a.map((Z,X)=>({card:Z,idx:X,d:c(X,b.pos)})).sort((Z,X)=>Math.abs(Z.d)-Math.abs(X.d)),ae=()=>{a.forEach((Z,X)=>{if(ve.has(X))return;const q=de.angle+X/d*Math.PI*2,ue=Math.cos(q)*Ke,ee=We+Math.sin(q)*Ce,bt=q*180/Math.PI+90;R.set(Z,{x:ue,y:ee,rotation:bt,rotationY:0,scale:de.scale,opacity:de.alpha,zIndex:25+Math.round(Math.sin(q)*6),force3D:!0})})};W&&R.set(W,{opacity:0,y:-16}),K&&R.set(K,{opacity:0,y:-18,scale:.94}),be&&R.set(be,{opacity:0,scale:.18,rotation:-720,y:-24,transformOrigin:"center center"}),fe&&R.set(fe,{opacity:0,y:14}),me&&R.set(me,{opacity:0,y:10}),ge&&R.set(ge,{opacity:0}),u&&R.set(u,{opacity:0,scale:.4,rotation:0}),ae(),x&&(x.classList.remove("is-hidden"),P&&R.set(P,{opacity:0,scale:.4,rotation:-45}),V&&R.set(V,{opacity:0,scale:.68,y:20}),O&&R.set(O,{opacity:0,y:14}),j&&R.set(j,{scaleX:0})),ht=requestAnimationFrame(()=>{F=R.timeline(),x&&(P&&F.to(P,{opacity:1,scale:1,rotation:0,duration:.45,ease:"back.out(1.8)"},.04),V&&F.to(V,{opacity:1,scale:1,y:0,duration:.52,ease:"back.out(1.45)"},.1),O&&F.to(O,{opacity:1,y:0,duration:.36,ease:"power2.out"},.28),j&&F.to(j,{scaleX:1,duration:.78,ease:"power2.inOut"},.18),F.to(x,{opacity:0,scale:1.14,duration:.34,ease:"power3.in",onComplete:()=>je()},1)),W&&F.to(W,{opacity:1,y:0,duration:.34,ease:"power3.out",clearProps:"transform,opacity"},1.16),K&&F.to(K,{opacity:1,y:0,scale:1,duration:.42,ease:"power3.out",clearProps:"transform,opacity"},1.2),be&&F.to(be,{opacity:1,scale:1,rotation:0,y:0,duration:.94,ease:"power3.out",clearProps:"transform,opacity"},1.32),fe&&F.to(fe,{opacity:1,y:0,duration:.32,ease:"power2.out",clearProps:"transform,opacity"},2.04),u&&(F.to(u,{opacity:.85,scale:1,duration:.35,ease:"power2.out"},2.08),F.to(u,{rotation:540,duration:1.65,ease:"none"},2.08)),F.to(de,{alpha:1,scale:.48,duration:.32,ease:"back.out(1.6)",onUpdate:ae},2.08),F.to(de,{angle:Math.PI*6.4,duration:1.68,ease:"power1.inOut",onUpdate:ae},2.1),ge&&F.to(ge,{opacity:1,duration:.45,ease:"power2.out",clearProps:"opacity"},2.78),pe.forEach(({card:Z,idx:X},q)=>{const ue=2.8+q*.105;F.call(()=>{ve.add(X);const ee=M(X,b.pos);Z.classList.toggle("is-centered",ee.isCenter),Z.style.pointerEvents=ee.absD>2.1?"none":"auto";const bt=R.to(Z,{x:ee.x,y:ee.y,rotation:ee.rotation,rotationY:ee.rotationY,scale:ee.scale,opacity:ee.opacity,zIndex:ee.zIndex,duration:.64,ease:"back.out(1.38)",force3D:!0});At.push(bt)},null,ue)}),u&&F.to(u,{opacity:0,scale:1.35,duration:.35,ease:"power2.in"},3.5),me&&F.to(me,{opacity:1,y:0,duration:.32,ease:"power2.out",clearProps:"transform,opacity"},3.58),F.call(()=>{E=!1,r()},null,4.12)})}else je(),r();$e=()=>{E=!1,ht&&cancelAnimationFrame(ht),F&&F.kill(),At.forEach(x=>x.kill()),w&&w.kill(),clearTimeout(he),t.removeEventListener("pointerdown",A),t.removeEventListener("pointermove",H),t.removeEventListener("pointerup",le),t.removeEventListener("pointercancel",le),t.removeEventListener("wheel",se),t.removeEventListener("keydown",re),o==null||o.removeEventListener("click",B),l==null||l.removeEventListener("click",ce),window.removeEventListener("resize",Fe),Ve.forEach(({dot:x,fn:P})=>x.removeEventListener("click",P)),yt.forEach(({destroy:x})=>x())}}function ct(e="classic",t=!0,s="btn-primary"){return`
    <div class="row-between" style="flex-wrap:wrap;gap:8px">
      <span class="field-label">نظام اللعب</span>
      <div class="count-pills">
        ${[{id:"classic",label:"فردي",ic:"trophy"},{id:"teams",label:"فرق",ic:"shield"},{id:"survival",label:"البقاء (3 قلوب)",ic:"heart"},{id:"buzzer",label:"الجرس السريع",ic:"bell"}].map(n=>`
          <button
            type="button"
            class="btn btn-sm ${e===n.id?s:"btn-ghost"}"
            data-action="select-game-mode"
            data-mode="${n.id}"
            ${t?"":"disabled"}
          >
            ${p(n.ic,14)}
            <span>${n.label}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `}function De(e="all",t=!0,s="btn-primary"){return`
    <div class="row-between" style="flex-wrap:wrap;gap:8px">
      <span class="field-label">مستوى الأسئلة</span>
      <div class="count-pills">
        ${Gs.map(a=>`
          <button
            type="button"
            class="btn btn-sm ${e===a.id?s:"btn-ghost"}"
            data-action="select-difficulty"
            data-difficulty="${a.id}"
            ${t?"":"disabled"}
          >${a.title}</button>
        `).join("")}
      </div>
    </div>
  `}function ke(e=0,t=!0,s="btn-primary"){return`
    <div class="row-between" style="flex-wrap:wrap;gap:8px">
      <span class="field-label">وقت السؤال</span>
      <div class="count-pills">
        <button
          type="button"
          class="btn btn-sm ${e===0?s:"btn-ghost"}"
          data-action="select-timer"
          data-seconds="0"
          ${t?"":"disabled"}
        >تلقائي</button>
        ${Fs.map(a=>`
          <button
            type="button"
            class="btn btn-sm ${e===a?s:"btn-ghost"} tabular"
            data-action="select-timer"
            data-seconds="${a}"
            ${t?"":"disabled"}
          >${a}ث</button>
        `).join("")}
      </div>
    </div>
  `}function On(e,t=""){const s=e.playMode==="online",a=Se.getSeenCount();return`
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

          ${s?Gn(e,t):`<div style="padding:18px 20px">${Fn(e,a)}</div>`}
        </div>
      </div>

      <div class="bc-stagger">
        ${Pn()}
      </div>

      ${e.showDailyModal?An():""}
      ${e.showMostLikelyGate?_n(e):""}
      ${e.showTabooGate?En(e):""}
      ${e.showSpyGate?Cn(e):""}
      ${e.showKidsGate?Bn(e):""}
      ${e.showEnglishGate?Nn(e):""}
      ${e.pendingVipInvite?jn(e):""}
      ${e.showVipGate?Hn(e):""}
    </section>
  `}function Nn(e){const t=e.engGateMode!=="online",s=Math.min(6,Math.max(1,e.localPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-eng-gate-bg">
      <div class="modal-card" style="border-color:rgba(129, 140, 248, 0.45)" role="dialog" aria-modal="true" aria-labelledby="eng-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="eng-badge-box" style="width:40px;height:40px;border-radius:12px">${p("globe",20,2.2)}</span>
            <div>
              <h3 id="eng-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#a5b4fc">
                English Trivia — قسم الأسئلة الأجنبية
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">أسئلة عالمية باللغة الإنجليزية — 10 مجالات بدون تكرار</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-eng-gate" aria-label="إغلاق">
            ${p("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-eng-gate-mode"
            data-mode="local"
          >
            ${p("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-eng-gate-mode"
            data-mode="online"
          >
            ${p("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر التصنيف — Choose Category</span>
          <div class="cat-grid" style="grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:6px">
            ${ns.map(a=>{const n=e.engCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-eng-chip":""}"
                  style="padding:7px 9px;min-height:38px"
                  data-action="select-eng-cat"
                  data-cat="${a.id}"
                >
                  <span style="color:${n?"#a5b4fc":"var(--text-muted)"};flex-shrink:0">${p(a.icon,15)}</span>
                  <span class="cat-title" style="font-size:0.78rem">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${De(e.difficulty,!0,"btn-eng")}
        ${ke(e.customTimerSec,!0,"btn-eng")}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8,10,15,20].map(a=>`
              <button
                type="button"
                class="btn btn-sm ${e.roundCount===a?"btn-eng":"btn-ghost"} tabular"
                data-action="select-rounds"
                data-rounds="${a}"
              >${a}</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          <div class="row-between">
            <span class="field-label">عدد اللاعبين</span>
            <div class="count-pills">
              ${[1,2,3,4].map(a=>`
                <button
                  type="button"
                  class="btn btn-sm ${s===a?"btn-eng":"btn-ghost"} tabular"
                  data-action="select-local-count"
                  data-count="${a}"
                >${a===1?"Solo":a}</button>
              `).join("")}
            </div>
          </div>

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

          <button type="button" class="btn btn-eng" data-action="start-eng-local">
            ${p("zap",19)}
            <span>ابدأ تحدي English Trivia</span>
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
          <button type="button" class="btn btn-eng" data-action="create-eng-room" ${e.connecting?"disabled":""}>
            ${p("wifi",18)}
            <span>${e.connecting?"جاري فتح الغرفة...":"Create English Room — افتح غرفة أونلاين"}</span>
          </button>
        `}
      </div>
    </div>
  `}function Bn(e){const t=e.kidsGateMode!=="online",s=Math.min(4,Math.max(1,e.kidsPlayerCount||1));return`
    <div class="modal-backdrop" data-action="close-kids-gate-bg">
      <div class="modal-card" style="border-color:rgba(45, 212, 191, 0.45)" role="dialog" aria-modal="true" aria-labelledby="kids-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="kids-badge-box" style="width:40px;height:40px;border-radius:12px">${p("smile",20,2.2)}</span>
            <div>
              <h3 id="kids-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#5eead4">
                قسم الأطفال — تعلم والعب!
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">ألغاز ممتعة، حيوانات، فضاء، حساب، وقصص الأنبياء</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-kids-gate" aria-label="إغلاق">
            ${p("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-kids-gate-mode"
            data-mode="local"
          >
            ${p("smartphone",15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-kids-gate-mode"
            data-mode="online"
          >
            ${p("wifi",15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الأسئلة للأطفال</span>
          <div class="grid-2">
            ${as.map(a=>{const n=e.kidsCat===a.id;return`
                <button
                  type="button"
                  class="cat-chip ${n?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${a.id}"
                >
                  <span style="color:${n?"#5eead4":"var(--text-muted)"};flex-shrink:0">${p(a.icon,17)}</span>
                  <span class="cat-title">${a.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${De(e.difficulty,!0,"btn-kids")}
        ${ke(e.customTimerSec,!0,"btn-kids")}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8,10,15].map(a=>`
              <button
                type="button"
                class="btn btn-sm ${e.roundCount===a?"btn-kids":"btn-ghost"} tabular"
                data-action="select-rounds"
                data-rounds="${a}"
              >${a}</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          <div class="row-between">
            <span class="field-label">عدد الأطفال اللاعبين</span>
            <div class="count-pills">
              ${[1,2,3,4].map(a=>`
                <button
                  type="button"
                  class="btn btn-sm ${s===a?"btn-kids":"btn-ghost"} tabular"
                  data-action="select-kids-count"
                  data-count="${a}"
                >${a===1?"لاعب 1":a}</button>
              `).join("")}
            </div>
          </div>

          <div class="grid-2">
            ${Array.from({length:s},(a,n)=>`
              <div class="field">
                <label class="field-label" for="kids-p-${n}">بطل ${n+1}</label>
                <input
                  id="kids-p-${n}"
                  class="input"
                  type="text"
                  maxlength="16"
                  value="${f(e.localNames[n]||`بطل ${n+1}`)}"
                  data-input="localName"
                  data-index="${n}"
                />
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-kids" data-action="start-kids-local">
            ${p("sparkles",19)}
            <span>ابدأ مغامرة الأطفال الآن</span>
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
          <button type="button" class="btn btn-kids" data-action="create-kids-room" ${e.connecting?"disabled":""}>
            ${p("wifi",18)}
            <span>${e.connecting?"جاري فتح غرفة الأطفال...":"أنشئ غرفة الأطفال أونلاين"}</span>
          </button>
        `}
      </div>
    </div>
  `}function jn(e){return`
    <div class="modal-backdrop" data-action="close-vip-invite-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-invite-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${p("crown",19)}</span>
            <div>
              <h3 id="vip-invite-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                دعوة خاصة إلى غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--status-success)">تمت دعوتك — لا تحتاج كلمة مرور</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-invite" aria-label="إغلاق">
            ${p("close",18)}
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
            ${p("wifi",18)}
            <span>${e.connecting?"جاري الدخول لغرفة VIP...":"دخول غرفة VIP بالدعوة الآن"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Hn(e){const t=e.vipGateMode==="online";return`
    <div class="modal-backdrop" data-action="close-vip-gate-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${p("crown",19)}</span>
            <div>
              <h3 id="vip-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">أدخل كلمة المرور الخاصة بك لفتح غرفتك</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-gate" aria-label="إغلاق">
            ${p("close",18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${t?"is-active":""}"
            data-action="set-vip-gate-mode"
            data-mode="online"
          >
            ${p("wifi",15)}
            <span>افتح غرفتك أونلاين</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${t?"":"is-active"}"
            data-action="set-vip-gate-mode"
            data-mode="local"
          >
            ${p("smartphone",15)}
            <span>VIP على نفس الجهاز</span>
          </button>
        </div>

        ${t?"":`
          <div class="segmented" role="tablist">
            <button type="button" class="segmented-btn ${e.vipMode!=="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="classic">
              ${p("flame",15)} <span>أسئلة VIP</span>
            </button>
            <button type="button" class="segmented-btn ${e.vipMode==="compat"?"is-active":""}" data-action="select-vip-mode" data-mode="compat">
              ${p("heart",15)} <span>مقياس التوافق %</span>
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
            ${p("lock",17)}
            <span>${e.connecting?"جاري التحقق وفتح غرفتك...":t?"افتح غرفة VIP الخاصة بك":"فتح جلسة VIP على الجهاز"}</span>
          </button>
        </form>
      </div>
    </div>
  `}function Gn(e,t){const s=String(e.roomCode||t||"").replace(/\D/g,"").slice(0,4),a=[0,1,2,3].map(l=>s[l]||""),n=[{val:1,label:"1"},{val:2,label:"2"},{val:3,label:"3"},{val:4,label:"4"},{val:8,label:"5+"}],o=e.maxPlayers>=5?8:e.maxPlayers||4;return`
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
            ${a.map((l,u)=>`
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${l?"is-filled":""}"
                placeholder="0"
                value="${f(l)}"
                data-otp-idx="${u}"
                aria-label="الرقم ${u+1} من كود الغرفة"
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
  `}function Fn(e,t){const s=Math.max(2,e.localPlayerCount||2);return`
    <div class="stack-md">
      <div class="row-between">
        <span class="field-label">عدد الأشخاص على الجهاز</span>
        <div class="count-pills">
          ${[2,3,4,5,6,8].map(a=>`
            <button
              type="button"
              class="btn btn-sm ${s===a?"btn-primary":"btn-ghost"} tabular"
              data-action="select-local-count"
              data-count="${a}"
            >${a}</button>
          `).join("")}
        </div>
      </div>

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
              type="text"
              maxlength="16"
              value="${f(e.localNames[n]||`لاعب ${n+1}`)}"
              data-input="localName"
              data-index="${n}"
            />
          </div>
        `).join("")}
      </div>

      ${ms(e.selectedCats,!0)}
      ${ct(e.gameMode,!0,"btn-primary")}
      ${De(e.difficulty,!0,"btn-primary")}
      ${ke(e.customTimerSec,!0,"btn-primary")}

      <div class="row-between">
        <span class="field-label">عدد الأسئلة بالجلسة</span>
        <div class="count-pills">
          ${[8,10,15,20].map(a=>`
            <button
              type="button"
              class="btn btn-sm ${e.roundCount===a?"btn-primary":"btn-ghost"} tabular"
              data-action="select-rounds"
              data-rounds="${a}"
            >${a}</button>
          `).join("")}
        </div>
      </div>

      ${t>0?`
        <div style="display:flex;justify-content:flex-end">
          <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
            ${p("refresh",13)}
            <span>تصفير سجل الأسئلة</span>
          </button>
        </div>
      `:""}

      <button type="button" class="btn btn-primary" data-action="start-local">
        ${p("zap",19)}
        <span>ابدأ التحدي الآن (${s} لاعبين)</span>
      </button>
    </div>
  `}function ms(e,t=!0){const s=e.includes("all");return`
    <div class="field">
      <div class="row-between">
        <span class="field-label">التصنيفات (اختر قائمة أو أكثر) ${t?"":"— يتحكم بها المضيف"}</span>
        <span class="pill tabular" style="font-size:0.72rem">${s?"كل المجالات":`${e.length} مختارة`}</span>
      </div>
      <div class="cat-grid">
        ${Hs.map(a=>{const n=e.includes(a.id);return`
            <button
              type="button"
              class="cat-chip ${n?"is-selected":""}"
              data-action="toggle-cat"
              data-cat="${a.id}"
              ${t?"":"disabled"}
            >
              <span style="color:${n?"var(--accent-crimson-hover)":"var(--text-muted)"};flex-shrink:0">
                ${p(a.icon,17)}
              </span>
              <span class="cat-title">${a.title}</span>
            </button>
          `}).join("")}
      </div>
    </div>
  `}function Kn(e=0){const t=Je,s=360/t.length,a=120,n=120,o=112,l=t.map((u,d)=>{const h=d*s-90,b=h+s,w=h+s/2,E=m=>m*Math.PI/180,$=a+o*Math.cos(E(h)),c=n+o*Math.sin(E(h)),M=a+o*Math.cos(E(b)),r=n+o*Math.sin(E(b)),I=a+o*.61*Math.cos(E(w)),D=n+o*.61*Math.sin(E(w)),z=w>0&&w<180?w-90:w+90;return`
      <path d="M ${a} ${n} L ${$.toFixed(1)} ${c.toFixed(1)} A ${o} ${o} 0 0 1 ${M.toFixed(1)} ${r.toFixed(1)} Z"
        fill="${u.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${I.toFixed(1)}" y="${D.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${z.toFixed(1)} ${I.toFixed(1)} ${D.toFixed(1)})">
        ${f(u.short)}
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
  `}function Ct(e){const t=e.vipWheelState||{},s=e.playMode==="local"||e.role==="host";return`
    <div class="modal-backdrop" data-action="close-vip-wheel-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-wheel-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:12px">${p("wheel",20,2.2)}</span>
            <div>
              <h3 id="vip-wheel-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                عجلة الجرأة والأحكام (VIP)
              </h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">تختار لاعباً عشوائياً مع حكم أو سؤال صراحة فوري</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-wheel" aria-label="إغلاق">
            ${p("close",18)}
          </button>
        </div>

        ${Kn(t.angle||0)}

        ${t.prompt&&!t.spinning?`
          <div class="wheel-result-card">
            <div class="row-between">
              <span class="pill is-gold">${p("crown",13)} <span>الدور على: ${f(t.targetPlayer||"اللاعب")}</span></span>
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
            ${p("wheel",18)}
            <span>${t.spinning?"تدور الآن...":"دوّر عجلة الأحكام!"}</span>
          </button>
        `:`
          <span class="pill is-gold" style="justify-content:center;padding:10px">قائد الغرفة يدير عجلة الأحكام مباشرة...</span>
        `}
      </div>
    </div>
  `}function Wn(e){const t=e.vipCustomQuestions||[];return`
    <div class="panel stack-sm" style="padding:14px;border-color:rgba(251,191,36,0.28);background:rgba(245,158,11,0.04)">
      <div class="row-between">
        <span class="field-label" style="color:var(--accent-gold-bright)">أسئلة خاصة بجلستك (${t.length}/10)</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">تختلط سراً داخل الجلسة</span>
      </div>
      <form style="display:flex;gap:8px" data-form="vip-custom-q">
        <input id="vip-custom-q-input" class="input" style="flex:1;min-height:42px;padding:8px 12px" type="text" maxlength="140" placeholder="أضف سؤالاً خاصاً للشريك أو الجلسة..." ${t.length>=10?"disabled":""} />
        <button type="submit" class="btn btn-gold btn-sm" style="min-height:42px" ${t.length>=10?"disabled":""}>
          ${p("plus",16)}
          <span>إضافة</span>
        </button>
      </form>
      ${t.length>0?`
        <div class="stack-xs" style="max-height:140px;overflow-y:auto">
          ${t.map((s,a)=>`
            <div class="row-between" style="padding:6px 10px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
              <span style="font-size:0.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${f(s.text)}</span>
              <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="remove-vip-custom-q" data-index="${a}" aria-label="حذف">
                ${p("close",14)}
              </button>
            </div>
          `).join("")}
        </div>
      `:""}
    </div>
  `}function Tt(e=[]){return e.length?`
    <div class="row-between" style="padding:8px 12px;border-radius:12px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
      <span class="pill is-violet">${p("eye",13)} <span>الجمهور (${e.length})</span></span>
      <span style="font-size:0.78rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
        ${e.map(t=>f(t.name)).join(" • ")}
      </span>
    </div>
  `:""}function It(e,t){const s=e.team==="gold",a=s?"ذهبي":"قرمزي";return t?`
      <button
        type="button"
        class="team-badge ${s?"is-gold-team":"is-red-team"}"
        data-action="toggle-player-team"
        data-player="${f(e.id)}"
        title="اضغط لتبديل الفريق"
      >${a}</button>
    `:`<span class="team-badge ${s?"is-gold-team":"is-red-team"}">${a}</span>`}function Un(e){if(e.isSpy)return Tn(e);if(e.isTaboo)return zn(e);if(e.isVip)return Xn(e);if(e.isKids)return Qn(e);if(e.isEnglish)return Yn(e);const t=e.role==="host",s=e.players.length,a=Se.getSeenCount();return`
    <section class="screen" aria-label="غرفة شلتنا">
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill ${s>=2?"is-live":"is-gold"} tabular">
            <span class="live-dot"></span>
            <span>الأجهزة المتصلة: ${s} / ${e.maxPlayers}</span>
          </span>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${p("arrowLeft",15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box">
          <span class="field-label">كود غرفة شلتنا — أرسله لكل أصحابك</span>
          <div class="room-code-digits tabular" aria-label="كود الغرفة ${e.roomCode}">${f(e.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${p("copy",15)}
              <span>نسخ رابط الدعوة</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${p("check",15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-gold btn-sm" data-action="share-whatsapp">
              ${p("share",15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="field">
          <div class="row-between">
            <span class="field-label">الشلة الموجودة الآن (${s})</span>
            ${t?`
              <div class="count-pills">
                ${[2,4,6,8,10].map(n=>`
                  <button
                    type="button"
                    class="btn btn-sm ${e.maxPlayers===n?"btn-secondary":"btn-ghost"} tabular"
                    style="min-height:32px;padding:4px 9px;font-size:0.76rem"
                    data-action="select-max-players"
                    data-count="${n}"
                    title="الحد الأقصى للأجهزة"
                  >${n}</button>
                `).join("")}
              </div>
            `:""}
          </div>

          <div class="roster-grid">
            ${e.players.map((n,o)=>`
              <div class="roster-card ${n.isHost?"is-host":""}">
                <span class="player-dot" style="background:${Q(n.color)}">${o+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${f(n.name)}
                  </div>
                  <div style="font-size:0.72rem;color:${n.isHost?"var(--accent-gold-bright)":"var(--status-success)"}">
                    ${n.isHost?"قائد الغرفة":n.id===e.myId?"أنت — متصل":"متصل"}
                  </div>
                </div>
                ${e.gameMode==="teams"?It(n,t):""}
                ${t&&!n.isHost?`
                  <button
                    type="button"
                    class="icon-btn"
                    style="width:30px;height:30px"
                    data-action="transfer-host"
                    data-player="${f(n.id)}"
                    title="نقل القيادة إلى ${f(n.name)}"
                    aria-label="نقل القيادة"
                  >${p("crown",14)}</button>
                `:""}
              </div>
            `).join("")}
          </div>
          ${Tt(e.spectators)}
          ${e.gameMode==="teams"&&t?'<span style="font-size:0.72rem;color:var(--text-muted)">اضغط على شارة الفريق بجانب أي لاعب لنقله بين الفريق القرمزي والذهبي.</span>':""}
        </div>

        ${e.isMostLikely?`
          <div class="field">
            <span class="field-label">تصنيف «مين فينا؟»</span>
            <div class="grid-2">
              ${ss.map(n=>{const o=e.mostLikelyCat===n.id;return`
                  <button type="button" class="cat-chip ${o?"is-selected":""}" data-action="select-ml-cat" data-cat="${n.id}" ${t?"":"disabled"}>
                    <span style="color:${o?"#d8b4fe":"var(--text-muted)"}">${p(n.icon,16)}</span>
                    <span class="cat-title">${n.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `:`
          ${ms(e.selectedCats,t)}
          ${ct(e.gameMode,t,"btn-primary")}
          ${De(e.difficulty,t,"btn-primary")}
        `}
        ${ke(e.customTimerSec,t,"btn-primary")}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8,10,15,20].map(n=>`
              <button
                type="button"
                class="btn btn-sm ${e.roundCount===n?"btn-primary":"btn-ghost"} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${t?"":"disabled"}
              >${n}</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          ${a>0?`
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${p("refresh",13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          `:""}
          <button type="button" class="btn btn-primary" data-action="start-online">
            ${p("flame",19)}
            <span>${s>=2?`ابدأ التحدي الآن (${s} أجهزة)`:"ابدأ وحدك للتجربة (أو انتظر الشلة)"}</span>
          </button>
        `:`
          <div class="pill ${e.isSpectator?"is-violet":"is-gold"}" style="justify-content:center;padding:13px;border-radius:14px">
            ${p(e.isSpectator?"eye":"sparkles",16)}
            <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
          </div>
        `}
      </div>

      ${s>=2?`
        <div class="reaction-bar" aria-label="إرسال تفاعل للشلة">
          ${_e.map(n=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${n.id}"
              aria-label="${n.label}"
              title="${n.label}"
              style="color:${n.color}"
            >${p(n.icon,19,2.2)}</button>
          `).join("")}
        </div>
      `:""}
      ${e.showVipWheel?Ct(e):""}
    </section>
  `}function Yn(e){const t=e.role==="host",s=e.players.length,a=Se.getSeenCount();return`
    <section class="screen" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel is-eng stack-md">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-eng">
              ${p("globe",14)}
              <span>English Trivia</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${s} / ${e.maxPlayers}</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${p("arrowLeft",15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box" style="border-color:rgba(129, 140, 248, 0.35)">
          <span class="field-label">Room Code — كود غرفة English Trivia</span>
          <div class="room-code-digits tabular" style="color:#a5b4fc" aria-label="كود الغرفة ${e.roomCode}">${f(e.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${p("copy",15)}
              <span>نسخ الرابط</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${p("check",15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-eng btn-sm" data-action="share-whatsapp">
              ${p("share",15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">اللاعبون المتصلون (${s})</span>
          <div class="roster-grid">
            ${e.players.map((n,o)=>`
              <div class="roster-card ${n.isHost?"is-host":""}">
                <span class="player-dot" style="background:${Q(n.color)}">${o+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${f(n.name)}
                  </div>
                  <div style="font-size:0.72rem;color:${n.isHost?"#a5b4fc":"var(--status-success)"}">
                    ${n.isHost?"Host":n.id===e.myId?"You — Ready":"Ready"}
                  </div>
                </div>
                ${e.gameMode==="teams"?It(n,t):""}
                ${t&&!n.isHost?`
                  <button type="button" class="icon-btn" style="width:30px;height:30px" data-action="transfer-host" data-player="${f(n.id)}" title="نقل القيادة إلى ${f(n.name)}" aria-label="نقل القيادة">${p("crown",14)}</button>
                `:""}
              </div>
            `).join("")}
          </div>
          ${Tt(e.spectators)}
          ${e.gameMode==="teams"&&t?'<span style="font-size:0.72rem;color:var(--text-muted)">اضغط على شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>':""}
        </div>

        <div class="field">
          <span class="field-label">Categories — التصنيفات ${t?"":"— يتحكم بها القائد"}</span>
          <div class="grid-2">
            ${ns.map(n=>{const o=e.engCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${o?"is-selected is-eng-chip":""}"
                  data-action="select-eng-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span style="color:${o?"#a5b4fc":"var(--text-muted)"}">${p(n.icon,16)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${ct(e.gameMode,t,"btn-eng")}
        ${De(e.difficulty,t,"btn-eng")}
        ${ke(e.customTimerSec,t,"btn-eng")}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8,10,15,20].map(n=>`
              <button
                type="button"
                class="btn btn-sm ${e.roundCount===n?"btn-eng":"btn-ghost"} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${t?"":"disabled"}
              >${n}</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          ${a>0?`
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${p("refresh",13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          `:""}
          <button type="button" class="btn btn-eng" data-action="start-online">
            ${p("zap",19)}
            <span>${s>=2?`Start Match (${s} devices)`:"Start English Trivia"}</span>
          </button>
        `:`
          <div class="pill ${e.isSpectator?"is-violet":"is-eng"}" style="justify-content:center;padding:13px;border-radius:14px">
            ${p(e.isSpectator?"eye":"globe",16)}
            <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"جاهز! بانتظار قائد الغرفة يضغط ابدأ"}</span>
          </div>
        `}
      </div>
    </section>
  `}function Qn(e){const t=e.role==="host",s=e.players.length,a=Se.getSeenCount();return`
    <section class="screen" aria-label="غرفة الأطفال التعليمية">
      <div class="panel is-kids stack-md">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-kids">
              ${p("smile",14)}
              <span>قسم الأطفال</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${s} / ${e.maxPlayers} أبطال</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${p("arrowLeft",15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box" style="border-color:rgba(45, 212, 191, 0.35)">
          <span class="field-label">كود غرفة الأطفال — شاركه مع الإخوة والأصدقاء</span>
          <div class="room-code-digits tabular" style="color:#5eead4" aria-label="كود الغرفة ${e.roomCode}">${f(e.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${p("copy",15)}
              <span>نسخ الرابط</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${p("check",15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-kids btn-sm" data-action="share-whatsapp">
              ${p("share",15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">الأبطال المتواجدون الآن (${s})</span>
          <div class="roster-grid">
            ${e.players.map((n,o)=>`
              <div class="roster-card ${n.isHost?"is-host":""}">
                <span class="player-dot" style="background:${Q(n.color)}">${o+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${f(n.name)}
                  </div>
                  <div style="font-size:0.72rem;color:${n.isHost?"#5eead4":"var(--status-success)"}">
                    ${n.isHost?"قائد المغامرة":n.id===e.myId?"أنت — جاهز":"جاهز"}
                  </div>
                </div>
                ${e.gameMode==="teams"?It(n,t):""}
                ${t&&!n.isHost?`
                  <button type="button" class="icon-btn" style="width:30px;height:30px" data-action="transfer-host" data-player="${f(n.id)}" title="نقل القيادة إلى ${f(n.name)}" aria-label="نقل القيادة">${p("crown",14)}</button>
                `:""}
              </div>
            `).join("")}
          </div>
          ${Tt(e.spectators)}
          ${e.gameMode==="teams"&&t?'<span style="font-size:0.72rem;color:var(--text-muted)">اضغط على شارة الفريق بجانب أي بطل لتبديل فريقه.</span>':""}
        </div>

        <div class="field">
          <span class="field-label">أقسام الأطفال التعليمية والألغاز ${t?"":"— يتحكم بها القائد"}</span>
          <div class="grid-2">
            ${as.map(n=>{const o=e.kidsCat===n.id;return`
                <button
                  type="button"
                  class="cat-chip ${o?"is-selected is-kids-chip":""}"
                  data-action="select-kids-cat"
                  data-cat="${n.id}"
                  ${t?"":"disabled"}
                >
                  <span style="color:${o?"#5eead4":"var(--text-muted)"}">${p(n.icon,17)}</span>
                  <span class="cat-title">${n.title}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        ${ct(e.gameMode,t,"btn-kids")}
        ${De(e.difficulty,t,"btn-kids")}
        ${ke(e.customTimerSec,t,"btn-kids")}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8,10,15].map(n=>`
              <button
                type="button"
                class="btn btn-sm ${e.roundCount===n?"btn-kids":"btn-ghost"} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${t?"":"disabled"}
              >${n}</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          ${a>0?`
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${p("refresh",13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          `:""}
          <button type="button" class="btn btn-kids" data-action="start-online">
            ${p("sparkles",19)}
            <span>${s>=2?`ابدأ تحدي الأطفال الآن (${s} أجهزة)`:"ابدأ المغامرة الآن"}</span>
          </button>
        `:`
          <div class="pill ${e.isSpectator?"is-violet":"is-kids"}" style="justify-content:center;padding:13px;border-radius:14px">
            ${p(e.isSpectator?"eye":"sparkles",16)}
            <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت جاهز! بانتظار قائد المغامرة يضغط ابدأ"}</span>
          </div>
        `}
      </div>
    </section>
  `}function Xn(e){const t=e.role==="host",s=e.players.length,a=Se.getSeenCount();return`
    <section class="screen" aria-label="غرفة VIP الخاصة">
      <div class="panel is-vip stack-md">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-gold">
              ${p("crown",14)}
              <span>غرفة كبار الشخصيات</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${s} / 8 داخل الغرفة</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${p("arrowLeft",15)}
            <span>مغادرة</span>
          </button>
        </div>

        ${t?`
          <div class="room-code-box" style="border-color:var(--accent-crimson-border)">
            <span class="field-label">ادعُ أي شخص لغرفتك (يدخل مباشرة بدون الحاجة لكلمة مرور VIP)</span>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
              <button type="button" class="btn btn-secondary btn-sm" data-action="copy-vip-link">
                ${p("copy",15)}
                <span>نسخ رابط دعوة الضيف</span>
              </button>
              <button type="button" class="btn btn-gold btn-sm" data-action="share-vip-whatsapp">
                ${p("share",15)}
                <span>إرسال الدعوة واتساب</span>
              </button>
            </div>
          </div>
        `:""}

        <div class="field">
          <span class="field-label">أعضاء VIP المتواجدون الآن (${s})</span>
          <div class="roster-grid">
            ${e.players.map((n,o)=>`
              <div class="roster-card ${n.isHost?"is-host":""}">
                <span class="player-dot" style="background:${Q(n.color)}">${o+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${f(n.name)}
                  </div>
                  <div style="font-size:0.72rem;color:var(--accent-gold-bright)">
                    ${f(n.vipLabel||"عضو VIP")}
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="segmented" role="tablist" aria-label="نمط جلسة VIP">
          <button
            type="button"
            class="segmented-btn ${e.vipMode!=="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="classic"
            ${t?"":"disabled"}
          >
            ${p("flame",15)}
            <span>أسئلة كبار الشخصيات</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${e.vipMode==="compat"?"is-active":""}"
            data-action="select-vip-mode"
            data-mode="compat"
            ${t?"":"disabled"}
          >
            ${p("heart",15)}
            <span>مقياس توافق الشريكين %</span>
          </button>
        </div>

        ${e.vipMode!=="compat"?`
          <div class="field">
            <span class="field-label">أقسام غرفة كبار الشخصيات</span>
            <div class="grid-2">
              ${Ks.map(n=>{const o=e.vipVibe===n.id;return`
                  <button
                    type="button"
                    class="cat-chip ${o?"is-selected":""}"
                    data-action="select-vip-vibe"
                    data-vibe="${n.id}"
                    ${t?"":"disabled"}
                  >
                    <span style="color:${o?"var(--accent-gold-bright)":"var(--text-muted)"}">${p(n.icon,18)}</span>
                    <span class="cat-title">${n.title}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
          ${t?Wn(e):""}
        `:`
          <div class="panel" style="padding:12px;border-color:var(--accent-crimson-border);background:var(--accent-crimson-soft);text-align:center">
            <strong style="color:var(--accent-gold-bright);font-size:0.92rem">مقياس توافق الشريكين 💘</strong>
            <p style="margin:4px 0 0;font-size:0.78rem;color:var(--text-secondary)">يجيب كل شريك بسرّية عن نفس الأسئلة وتنكشف نسبة التوافق الحقيقية بينكما في النهاية!</p>
          </div>
        `}

        <button type="button" class="btn btn-secondary" data-action="open-vip-wheel">
          ${p("wheel",18)}
          <span>عجلة الجرأة والأحكام السوداوية (VIP)</span>
        </button>

        ${ke(e.customTimerSec,t,"btn-gold")}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8,10,15,20].map(n=>`
              <button
                type="button"
                class="btn btn-sm ${e.roundCount===n?"btn-gold":"btn-ghost"} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${t?"":"disabled"}
              >${n}</button>
            `).join("")}
          </div>
        </div>

        ${t?`
          ${a>0?`
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${p("refresh",13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          `:""}
          <button type="button" class="btn btn-gold" data-action="start-online">
            ${p("flame",19)}
            <span>${s>=2?`ابدأ جلسة VIP الآن (${s} أعضاء)`:"ابدأ وحدك للتجربة (أو انتظر دخول VIP آخر)"}</span>
          </button>
        `:`
          <div class="pill ${e.isSpectator?"is-violet":"is-gold"}" style="justify-content:center;padding:13px;border-radius:14px">
            ${p(e.isSpectator?"eye":"crown",16)}
            <span>${e.isSpectator?"أنت في وضع الجمهور (مشاهدة وتفاعل حي)":"أنت داخل غرفة VIP — بانتظار بدء الجلسة"}</span>
          </div>
        `}
      </div>

      ${s>=2?`
        <div class="reaction-bar" aria-label="تفاعلات غرفة VIP">
          ${_e.map(n=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${n.id}"
              aria-label="${n.label}"
              title="${n.label}"
              style="color:${n.color}"
            >${p(n.icon,19,2.2)}</button>
          `).join("")}
        </div>
      `:""}
      ${e.showVipWheel?Ct(e):""}
    </section>
  `}function Oe(){return`
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${_e.map(e=>`
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${e.id}"
          aria-label="${e.label}"
          title="${e.label}"
          style="color:${e.color}"
        >${p(e.icon,17,2.2)}</button>
      `).join("")}
    </div>
  `}function Jn(e=3){const t=Math.max(0,Math.min(3,e));return`<span class="hearts-strip" aria-label="${t} قلوب">${Array.from({length:3},(s,a)=>`<span class="heart-pip ${a<t?"is-full":"is-empty"}">${p("heart",12,2.4)}</span>`).join("")}</span>`}function Zn(e,t){if(e.isSpy)return In(e);if(e.isTaboo)return Ln(e);const s=t.currentQuestion;if(!s)return"";const a=e.deck.length,n=e.currentIndex+1,o=Math.round(n/Math.max(1,a)*100),l=e.players.filter(c=>!c.eliminated),u=Object.keys(e.answers).length,d=l.length||e.players.length,h=e.playMode==="local"&&e.phase==="reveal"?t.getRankedPlayers()[0]:e.players.find(c=>c.id===t.activePlayerId),b=s.wildcard?Be[s.wildcard]:null,w=e.gameMode==="teams"&&!e.isVip,E=e.gameMode==="survival"&&!e.isVip,$=w?t.getTeamScores():null;return`
    <section class="screen" aria-label="ساحة التحدي">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من الجولة">
            ${p("arrowLeft",13)}
            <span>خروج</span>
          </button>
          <span class="pill is-crimson tabular">${n} / ${a}</span>
          <span class="pill tabular">
            ${p("users",13)}
            <span id="hud-answered-count">${u}/${d}</span>
          </span>
        </div>

        <div style="display:flex;align-items:center;gap:6px">
          ${E&&h?Jn(h.hearts):""}
          ${h&&h.streak>=2?`
            <span class="pill is-gold tabular">${p("flame",13)} ${h.streak}×</span>
          `:""}
          ${h?`
            <span class="pill tabular">${p("trophy",13)} ${h.score}</span>
          `:""}
        </div>

        <div
          id="hud-timer"
          class="pill timer-pill tabular ${e.phase==="question"&&e.timeLeft<=4?"is-urgent":""}"
        >
          ${p("clock",14)}
          <span id="hud-timer-value">${e.phase==="reveal"?"كشف":`${e.timeLeft}ث`}</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${o}%"></div>
      </div>

      ${w&&$?`
        <div class="team-scoreboard">
          <div class="team-score-pill is-red-team">
            <span>الفريق القرمزي</span>
            <strong class="tabular">${$.red}</strong>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:800">VS</span>
          <div class="team-score-pill is-gold-team">
            <span>الفريق الذهبي</span>
            <strong class="tabular">${$.gold}</strong>
          </div>
        </div>
      `:""}

      ${s.isTieBreaker?`
        <div class="wildcard-strip" style="background:linear-gradient(90deg,rgba(225,29,72,0.28),rgba(245,158,11,0.28));border-color:var(--accent-gold-bright)">
          ${p("crown",17)}
          <span>جولة فاصلة لحسم الصدارة — أسرع إجابة صحيحة تحسم اللقب!</span>
        </div>
      `:b?`
        <div class="wildcard-strip">
          ${p(b.id==="double"?"crown":"zap",17)}
          <span>${b.label}</span>
        </div>
      `:""}

      ${e.phase==="pass"?qn(e):eo(e,t,s)}

      ${e.showCustomModal?no():""}
    </section>
  `}function qn(e){const t=e.players[e.localTurnIndex];return`
    <div class="privacy-shield">
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${Q(t==null?void 0:t.color)}">
        ${e.localTurnIndex+1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${f((t==null?void 0:t.name)||"")}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${e.localTurnIndex+1} من ${e.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${p("eye",19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `}function eo(e,t,s){const a=e.phase==="reveal",n=s.cat==="english"||e.isEnglish,o=s.cat==="vip"?{title:"كبار الشخصيات",icon:"crown"}:s.cat==="kids"?Ws[s.kidsCat]||{title:"قسم الأطفال",icon:"smile"}:n?Us[s.engCat]||{title:"English Trivia",icon:"globe"}:os[s.cat]||{title:"عام",icon:"sparkles"},l=s.author?`سؤال من ${s.author}`:s.cat==="kids"?"قسم الأطفال":n?"English Trivia":Ys[s.type]||"تحدي سريع",u=e.players.find(b=>b.id===t.activePlayerId),d=s.art?is[s.art]:null,h=s.artDesc||(d==null?void 0:d.mood)||"";return`
    <article class="question-card ${e.isVip?"is-vip":e.isKids||s.cat==="kids"?"is-kids":n?"is-eng":""}">
      ${d?`
        <div class="vip-art-wrap">
          <img class="vip-art-img" src="${d.src}" alt="${f(h)}" loading="eager" />
          <div class="vip-art-scrim"></div>
          <div class="vip-art-overlay-top">
            <span class="pill is-gold" style="background:rgba(12,10,14,0.82)">
              ${p("crown",13)}
              <span>كبار الشخصيات • ${f(d.mood)}</span>
            </span>
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${f(l)}</span>
          </div>
          ${s.artDesc?`<div class="vip-art-caption">${f(s.artDesc)}</div>`:""}
        </div>
        <div class="vip-question-body">
          ${e.playMode==="local"&&!a&&u?`
            <div style="display:flex"><span class="pill is-gold">دور: ${f(u.name)}</span></div>
          `:""}
          <h2 class="question-text">${f(s.text)}</h2>
        </div>
      `:`
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="pill ${s.cat==="kids"?"is-kids":n?"is-eng":"is-crimson"}">
              ${p(o.icon,13)}
              <span>${o.title}</span>
            </span>
            <span class="pill is-violet">${f(l)}</span>
            ${s.diff&&Pt[s.diff]?`
              <span class="pill is-diff-${s.diff}">${Pt[s.diff]}</span>
            `:""}
          </div>
          ${e.playMode==="local"&&!a&&e.gameMode!=="buzzer"&&u?`
            <span class="pill is-gold">دور: ${f(u.name)}</span>
          `:""}
        </div>
        <h2 class="question-text ${n?"is-ltr":""}" ${n?'dir="ltr"':""}>${f(s.text)}</h2>
      `}
    </article>

    ${a?ao(e,t,s):to(e,t,s)}
  `}function to(e,t,s){var M;const a=t.activePlayerId,n=e.players.find(r=>r.id===a),o=e.playMode==="online"&&e.answers[a]!==void 0;if(e.isSpectator)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${p("eye",15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${Oe()}
    `;if(n!=null&&n.eliminated)return`
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${p("skull",15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${Oe()}
    `;if(e.gameMode==="buzzer"&&s.type==="trivia"){const r=e.buzzerHolder,I=e.buzzerLockedOut||[],D=t.getOptionsForQuestion(s),z=s.cat==="english"||e.isEnglish,m=D.length>4||D.some(S=>String(S.label||"").length>36);if(!r){if(e.playMode==="local")return`
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${p("bell",15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${e.players.map(L=>{const T=I.includes(L.id);return`
                  <button
                    type="button"
                    class="buzzer-player-btn ${T?"is-locked":""}"
                    style="--buzz-color:${Q(L.color)}"
                    data-action="buzz-claim"
                    data-player="${f(L.id)}"
                    ${T?"disabled":""}
                  >
                    ${p("bell",18)}
                    <span>${f(L.name)}${T?" (مُقفل)":""}</span>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;const S=I.includes(e.myId);return`
        <div class="panel stack-sm" style="text-align:center">
          <button
            type="button"
            class="buzzer-slam-btn ${S?"is-locked":""}"
            data-action="buzz-claim"
            data-player="${f(e.myId)}"
            ${S?"disabled":""}
          >
            ${p("bell",30,2.4)}
            <span>${S?"أخطأت (-50) — بانتظار البقية":"اضغط الجرس الآن!"}</span>
            <small>${S?"لا يمكنك الضغط مجدداً هذه الجولة":"أسرع ضغطة تخطف نقاط ×2 — الخطأ بخصم -50"}</small>
          </button>
        </div>
        ${Oe()}
      `}const g=e.players.find(S=>S.id===r);return e.playMode==="local"||r===e.myId?`
      <div class="wildcard-strip" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${p("bell",17)}
        <span>الجرس لك يا ${f((g==null?void 0:g.name)||"")}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${m?"is-single-col":""}" ${z?'dir="ltr"':""}>
        ${D.map(S=>`
          <button type="button" class="option-btn" data-action="buzz-answer" data-value="${f(S.id)}">
            <span>${f(S.label)}</span>
          </button>
        `).join("")}
      </div>
    `:`
        <div class="panel stack-sm" style="text-align:center;border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">${p("bell",15)} <span>${f((g==null?void 0:g.name)||"لاعب")} خطف الجرس!</span></span>
          <p class="hero-sub" style="margin:0">بانتظار إجابته خلال ثوانٍ — لو أخطأ سيُفتح الجرس لك فوراً!</p>
        </div>
        ${Oe()}
      `}if(o)return`
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${p("check",14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${e.players.map((r,I)=>{const D=e.answers[r.id]!==void 0;return`
              <div class="roster-card ${D?"is-answered":""}" data-wait-id="${f(r.id)}">
                <span class="player-dot" style="background:${Q(r.color)}">${I+1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(r.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${D?"var(--status-success)":"var(--text-muted)"}">${D?"جاوب!":"يفكر..."}</div>
                </div>
              </div>
            `}).join("")}
        </div>
        ${e.role==="host"&&e.players.length>1?`
          <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="force-reveal">
            ${p("eye",15)}
            <span>كشف الإجابات الآن</span>
          </button>
        `:""}
      </div>
    `;const l=(n==null?void 0:n.lifelines)||{fifty:!1,time:!1,double:!1},u=l.fifty&&s.type==="trivia"&&Array.isArray(s.options)&&s.options.length>=4&&e.fiftyEliminated.length===0,d=l.time,h=!!((M=e.personalDoubles)!=null&&M[a]),b=l.double&&!h,w=e.isVip?"":`
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${u?"":"disabled"}>
        ${p("scissors",14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${d?"":"disabled"}>
        ${p("clock",14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${h?"is-armed":""}" data-action="use-lifeline" data-kind="double" ${b?"":"disabled"}>
        ${p("zap",14)}
        <span>${h?"×2 مُفعّل":"×2 نقاط"}</span>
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
          ${p("send",18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;const E=t.getOptionsForQuestion(s),$=E.length>4||E.some(r=>String(r.label||"").length>36),c=s.cat==="english"||e.isEnglish;return`
    ${w}
    <div class="options-grid ${$?"is-single-col":""}" ${c?'dir="ltr"':""}>
      ${E.map(r=>{const I=e.fiftyEliminated.includes(r.id);return`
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
    ${e.playMode==="online"?Oe():""}
  `}function so(e,t,s){if(e.type!=="who"&&e.type!=="poll"||!(t!=null&&t.tally))return"";const a=Object.entries(t.tally).sort((o,l)=>l[1]-o[1]),n=a.reduce((o,[,l])=>o+l,0);return n===0?"":`
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${n})</span>
      ${a.map(([o,l],u)=>{const d=Math.round(l/n*100),h=s.resolveLabel(e,o);return`
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${f(h)}</strong>
              <span class="tabular" style="color:${u===0?"var(--accent-gold-bright)":"var(--text-secondary)"}">${d}% (${l})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${u===0?"is-top":""}" style="width:${d}%"></div>
            </div>
          </div>
        `}).join("")}
    </div>
  `}function ao(e,t,s){var h;const a=e.lastRoundResult;if(!a)return"";const n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),o=e.currentIndex>=e.deck.length-1,l=e.playMode==="local"?(h=e.players[0])==null?void 0:h.id:e.myId,u=e.openVotes[l],d=t.getRankedPlayers().slice(0,5);return`
    <div class="stack-md">
      <div class="wildcard-strip" style="background:var(--status-success-soft);border-color:var(--status-success-border);color:#6ee7b7">
        ${p(s.type==="trivia"?"target":"sparkles",18)}
        <span>${f(a.headline)}</span>
      </div>

      ${so(s,a,t)}

      <div class="answer-pill-grid">
        ${e.players.map(b=>{var $;const w=(($=a.perPlayer)==null?void 0:$[b.id])||{label:"لم يجب",won:!1,earned:0,penalty:0},E=!e.isSpectator&&s.type==="open"&&!u&&b.id!==l&&w.label!=="لم يجب";return`
            <div class="reveal-player-card ${w.won?"is-win":""}">
              <div class="row-between">
                <strong style="font-size:0.84rem;color:${Q(b.color)}">${f(b.name)}</strong>
                <div style="display:flex;align-items:center;gap:4px">
                  ${w.lostHeart?'<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>':""}
                  ${w.penalty>0?`<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${w.penalty}</span>`:""}
                  ${w.earned>0?`<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${w.earned}${w.doubled?" (×2)":""}</span>`:""}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${f(w.label)}</div>
              ${E?`
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${f(b.id)}">
                  ${p("crown",14)}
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
        ${d.map((b,w)=>`
          <div class="leaderboard-row ${w===0?"is-first":""}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${Q(b.color)}">${w+1}</span>
              <strong style="font-size:0.9rem">${f(b.name)}</strong>
              ${b.streak>=2?`<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${b.streak}×</span>`:""}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)">${b.score}</strong>
          </div>
        `).join("")}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${_e.map(b=>`
          <button
            type="button"
            class="reaction-btn"
            data-action="send-reaction"
            data-reaction="${b.id}"
            aria-label="${b.label}"
            title="${b.label}"
            style="color:${b.color}"
          >${p(b.icon,19,2.2)}</button>
        `).join("")}
      </div>

      <div class="row-between" style="gap:10px;flex-wrap:wrap">
        ${!e.isSpectator&&!e.isKids&&!e.isEnglish&&!e.isDaily?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="open-custom-modal">
            ${p("plus",15)}
            <span>سؤال من عندي</span>
          </button>
        `:""}
        ${e.isVip?`
          <button type="button" class="btn btn-secondary btn-sm" data-action="open-vip-wheel">
            ${p("wheel",15)}
            <span>عجلة الأحكام</span>
          </button>
        `:""}

        ${n?`
          <button type="button" class="btn btn-primary" style="flex:1" data-action="next-round">
            <span>${o?"إعلان زعيم الشلة والنتائج":"السؤال التالي"}</span>
            ${p("arrowLeft",18)}
          </button>
        `:`
          <div class="pill is-gold" style="flex:1;justify-content:center;min-height:48px;border-radius:14px">
            <span>بانتظار قائد الغرفة ينتقل للتالي...</span>
          </div>
        `}
      </div>
    </div>
  `}function no(){return`
    <div class="modal-backdrop" data-action="close-custom-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="custom-q-title">
        <div class="row-between">
          <h3 id="custom-q-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem">
            أضف سؤالاً من عندك للجولة القادمة
          </h3>
          <button type="button" class="icon-btn" data-action="close-custom-modal" aria-label="إغلاق">
            ${p("close",18)}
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
            ${p("sparkles",18)}
            <span>أضفه للسؤال الجاي</span>
          </button>
        </form>
      </div>
    </div>
  `}function oo(e){return e>=85?{label:"توأم روح حقيقي 💘",desc:"تطابق استثنائي في الذوق والمشاعر والتفاصيل!"}:e>=65?{label:"كيمياء نارية 🔥",desc:"انسجام قوي جداً وتفاهم واضح بينكما!"}:e>=45?{label:"انسجام جميل ✨",desc:"نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!"}:{label:"عالم من المفاجآت 🌙",desc:"اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!"}}function io(e,t){var L;const s=t.getRankedPlayers(),a=s[0],n=!e.isSpectator&&(e.playMode==="local"||e.role==="host"),o=e.gameMode==="teams"&&!e.isVip,l=e.gameMode==="survival"&&!e.isVip,u=e.gameMode==="buzzer"&&!e.isVip,d=e.isVip&&e.vipMode==="compat",h=o?t.getTeamScores():null,b=o?h.red>h.gold?"الفريق القرمزي":h.gold>h.red?"الفريق الذهبي":"تعادل الفريقين!":"",w=Math.max(1,e.history.length),E=e.history.some(T=>(T==null?void 0:T.type)==="trivia"),$=d?e.history.filter(T=>T.compatMatched).length:0,c=d?Math.round($/w*100):0,M=d?oo(c):null,r=d?"نتيجة مقياس التوافق (VIP)":e.isDaily?"تحدي اليوم العالمي":e.isMostLikely?"نتائج «مين فينا؟»":u?"بطل الجرس السريع":o?"بطل تحدي الفرق":l?"الناجي الأخير في طور البقاء":e.isKids?"بطل مغامرة الأطفال":e.isEnglish?"English Trivia Champion":"زعيم الشلة لهذه الجلسة",I=[...s].filter(T=>T.speedSamples>0).sort((T,A)=>T.totalSpeedMs/T.speedSamples-A.totalSpeedMs/A.speedSamples)[0],D=[...s].filter(T=>T.correctCount>0).sort((T,A)=>A.correctCount-T.correctCount)[0],z=[...s].sort((T,A)=>A.bestStreak-T.bestStreak)[0],m=[...s].sort((T,A)=>(A.clutchCount||0)-(T.clutchCount||0))[0],g=[...s].sort((T,A)=>(A.spotlightCount||0)-(T.spotlightCount||0))[0],v=[s[1]||null,s[0]||null,s[2]||null],S=e.lastMatchRewards;return`
    <section class="screen" aria-label="نتائج شلتنا">
      <div class="panel stack-md">
        <div class="hero-header">
          <span class="pill ${e.isDaily?"is-live":e.isKids?"is-kids":e.isEnglish?"is-eng":"is-gold"}">
            ${p(d?"heart":e.isDaily?"calendar":u?"bell":o?"shield":l?"heart":e.isKids?"smile":e.isEnglish?"globe":"crown",15)}
            <span>${r}</span>
          </span>
          <h1 class="hero-title">
            <span>${f(d?`${c}% توافق!`:o?b:(a==null?void 0:a.name)||"بطل الشلة")}</span>
          </h1>
          <p class="hero-sub tabular">
            ${d?`${M.label} — تطابقت إجابتكما في ${$} من أصل ${w} أسئلة!`:o?`القرمزي ${h.red} نقطة — الذهبي ${h.gold} نقطة`:`جمع ${(a==null?void 0:a.score)||0} نقطة في ${e.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${d?`
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${c}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${c}%</strong>
                <span>${$}/${w} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${M.desc}</p>
          </div>
        `:""}

        ${e.isDaily&&e.dailyResult?`
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(e.dailyResult.pattern||[]).map(T=>T?"🟩":"🟥").join("")}</div>
            <strong class="tabular">نتيجتك أعلى من ${e.dailyResult.percentile}% من لاعبي اليوم! 🔥 سلسلتك: ${e.dailyResult.streak||1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${p("copy",15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        `:""}

        ${S?`
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${p("sparkles",14)} <span>+${S.earnedXp} XP لملفك</span></span>
            ${(L=S.newlyUnlocked)!=null&&L.length?`
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${S.newlyUnlocked.map(T=>T.title).join("، ")} 🏆
              </span>
            `:`
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:4px 10px" data-action="open-stats-modal">
                <span>عرض ملفك ورتبتك</span>
              </button>
            `}
          </div>
        `:""}

        ${o&&h?`
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>الفريق القرمزي</span><strong class="tabular">${h.red}</strong></div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">VS</span>
            <div class="team-score-pill is-gold-team"><span>الفريق الذهبي</span><strong class="tabular">${h.gold}</strong></div>
          </div>
        `:""}

        ${!d&&s.length>=2?`
          <div class="podium-grid">
            ${v.map((T,A)=>{const H=A===1?1:A===0?2:3;return T?`
                <div class="podium-col rank-${H}">
                  <span style="color:${H===1?"var(--accent-gold-bright)":"var(--text-muted)"}">
                    ${p(H===1?"crown":"award",H===1?26:20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${f(T.name)}</strong>
                  <span class="pill ${H===1?"is-gold":""} tabular">${T.score} نقطة</span>
                </div>
              `:"<div></div>"}).join("")}
          </div>
        `:""}

        ${d?"":`
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${p("zap",18)}</span>
              <span class="field-label" style="font-size:0.74rem">⚡ البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${f((I==null?void 0:I.name)||"—")}</strong>
              ${I?`<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(I.totalSpeedMs/I.speedSamples/1e3).toFixed(1)}ث</span>`:""}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${p("target",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🎯 القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${f((D==null?void 0:D.name)||(a==null?void 0:a.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${D?`${Math.round(D.correctCount/w*100)}% دقة`:`${(a==null?void 0:a.score)||0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${p("flame",18)}</span>
              <span class="field-label" style="font-size:0.74rem">🔥 ملك السلسلة</span>
              <strong style="font-size:0.86rem">${f((z==null?void 0:z.name)||"—")}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(z==null?void 0:z.bestStreak)||0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${p("sparkles",18)}</span>
              <span class="field-label" style="font-size:0.74rem">${m!=null&&m.clutchCount?"🍀 المحظوظ (آخر ثانية)":"😈 نجم الأضواء"}</span>
              <strong style="font-size:0.86rem">${f((m!=null&&m.clutchCount?m.name:g!=null&&g.spotlightCount?g.name:a==null?void 0:a.name)||"—")}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${m!=null&&m.clutchCount?`${m.clutchCount} حاسمة`:"الأكثر حضوراً"}</span>
            </div>
          </div>
        `}

        <div class="stack-xs">
          ${s.map((T,A)=>`
            <div class="leaderboard-row ${A===0?"is-first":""}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${Q(T.color)}">${A+1}</span>
                <strong>${f(T.name)}</strong>
                ${o?`<span class="team-badge ${T.team==="gold"?"is-gold-team":"is-red-team"}">${T.team==="gold"?"ذهبي":"قرمزي"}</span>`:""}
                ${l?`<span class="pill ${T.eliminated?"is-crimson":"is-live"}" style="padding:1px 6px;font-size:0.7rem">${T.eliminated?"مُقصى":`❤ ${T.hearts}`}</span>`:""}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${E?`<span class="pill tabular" style="font-size:0.74rem">صح: ${T.correctCount}</span>`:""}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${T.score}</strong>
              </div>
            </div>
          `).join("")}
        </div>

        <div class="reaction-bar" aria-label="احتفال الشلة">
          ${_e.map(T=>`
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${T.id}"
              aria-label="${T.label}"
              title="${T.label}"
              style="color:${T.color}"
            >${p(T.icon,19,2.2)}</button>
          `).join("")}
        </div>

        <div class="stack-sm">
          <button type="button" class="btn btn-gold" data-action="share-winner-card">
            ${p("download",18)}
            <span>مشاركة / حفظ بطاقة الفوز (صورة)</span>
          </button>
          ${n&&!e.isDaily?`
            <button type="button" class="btn btn-primary" data-action="rematch">
              ${p("replay",18)}
              <span>تحدي الثأر الفوري (بأسئلة جديدة كلياً)</span>
            </button>
          `:e.isDaily?"":`
            <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ جولة الثأر...</span>
            </div>
          `}
          ${e.playMode==="online"&&e.role==="host"?`
            <button type="button" class="btn btn-secondary" data-action="back-lobby">
              <span>تغيير التصنيفات بالغرفة</span>
            </button>
          `:""}
          <button type="button" class="btn btn-ghost" data-action="back-home">
            <span>العودة للرئيسية</span>
          </button>
        </div>
      </div>
    </section>
  `}function lo(e){var w;const t=e.settingsTab==="stats"?"stats":"theme",s=e.activeTheme||"obsidian",a=hs(),n=Ae(),o=da(a.xp),l=a.totalQuestions>0?Math.round(a.totalCorrect/a.totalQuestions*100):0,u=pa(a.catCorrect),d=u?((w=os[u])==null?void 0:w.title)||u:"لم تتحدد بعد",h=new Set(a.unlocked||[]),b=Se.getSeenCount();return`
    <div class="modal-backdrop" data-action="close-settings-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="bc-icon-btn" style="pointer-events:none">${p("settings",18)}</span>
            <div>
              <h3 id="settings-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem">الإعدادات والملف</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">${f(e.myName||"لاعب شلتنا")}</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-settings-modal" aria-label="إغلاق">${p("close",18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${t==="theme"?"is-active":""}" data-action="set-settings-tab" data-tab="theme">
            ${p("palette",15)} <span>المظهر والثيم</span>
          </button>
          <button type="button" class="segmented-btn ${t==="stats"?"is-active":""}" data-action="set-settings-tab" data-tab="stats">
            ${p("chart",15)} <span>إحصائياتك ورتبتك</span>
          </button>
        </div>

        ${t==="theme"?`
          <div class="stack-sm">
            ${nt.map(E=>{const $=s===E.id;return`
                <button type="button" class="theme-card ${$?"is-selected":""}" data-action="select-theme" data-theme="${E.id}">
                  <span class="theme-swatch" style="background:${E.bg};border-color:${E.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${E.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${f(E.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${f(E.desc)}</span>
                  </div>
                  ${$?`<span class="pill is-live">${p("check",13)} <span>مُفعّل</span></span>`:""}
                </button>
              `}).join("")}
          </div>

          <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border-subtle)">
            ${b>0?`
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${p("refresh",14)} <span>تصفير سجل الأسئلة (${b})</span>
              </button>
            `:'<span style="font-size:0.76rem;color:var(--text-muted)">سجل منع التكرار جاهز</span>'}
            ${e.canInstallPwa?`
              <button type="button" class="btn btn-gold btn-sm" data-action="install-pwa">
                ${p("download",14)} <span>تثبيت التطبيق</span>
              </button>
            `:""}
          </div>
        `:`
          <div class="rank-banner">
            <div class="row-between">
              <span class="pill is-gold" style="border-color:${o.current.color};color:${o.current.color}">
                ${p("crown",14)} <span>${o.current.title}</span>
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
            <strong style="font-size:0.88rem;color:var(--accent-gold-bright)">${f(d)}</strong>
          </div>

          <div class="field">
            <span class="field-label">الأوسمة والإنجازات (${h.size} / ${gt.length})</span>
            <div class="grid-2">
              ${gt.map(E=>{const $=h.has(E.id);return`
                  <div class="badge-tile ${$?"is-unlocked":"is-locked"}">
                    <span style="color:${$?"var(--accent-gold-bright)":"var(--text-muted)"}">${p(E.icon,18)}</span>
                    <div style="min-width:0">
                      <strong style="display:block;font-size:0.82rem">${f(E.title)}</strong>
                      <span style="font-size:0.7rem;color:var(--text-muted);display:block">${f(E.desc)}</span>
                    </div>
                  </div>
                `}).join("")}
            </div>
          </div>
        `}
      </div>
    </div>
  `}function ft(e,t,s,a,n,o){e.beginPath(),e.moveTo(t+o,s),e.lineTo(t+a-o,s),e.quadraticCurveTo(t+a,s,t+a,s+o),e.lineTo(t+a,s+n-o),e.quadraticCurveTo(t+a,s+n,t+a-o,s+n),e.lineTo(t+o,s+n),e.quadraticCurveTo(t,s+n,t,s+n-o),e.lineTo(t,s+o),e.quadraticCurveTo(t,s,t+o,s),e.closePath()}async function ro(e,t,s=null){var m;if(typeof document<"u"&&((m=document.fonts)!=null&&m.ready))try{await Promise.race([document.fonts.ready,new Promise(g=>setTimeout(g,1200))])}catch{}const a=document.createElement("canvas");a.width=1080,a.height=1350;const n=a.getContext("2d");if(!n)return!1;const o=n.createLinearGradient(0,0,1080,1350);o.addColorStop(0,"#09090F"),o.addColorStop(.5,"#13101B"),o.addColorStop(1,"#08080C"),n.fillStyle=o,n.fillRect(0,0,1080,1350);const l=n.createRadialGradient(220,220,10,220,220,420);l.addColorStop(0,"rgba(225, 29, 72, 0.28)"),l.addColorStop(1,"rgba(225, 29, 72, 0)"),n.fillStyle=l,n.fillRect(0,0,1080,1350);const u=n.createRadialGradient(860,1080,10,860,1080,460);u.addColorStop(0,"rgba(245, 158, 11, 0.24)"),u.addColorStop(1,"rgba(245, 158, 11, 0)"),n.fillStyle=u,n.fillRect(0,0,1080,1350),ft(n,56,56,968,1238,42),n.fillStyle="rgba(18, 19, 28, 0.88)",n.fill(),n.lineWidth=3,n.strokeStyle="rgba(251, 191, 36, 0.45)",n.stroke(),n.textAlign="center",n.direction="rtl",ft(n,370,112,340,62,31),n.fillStyle="rgba(225, 29, 72, 0.22)",n.fill(),n.strokeStyle="rgba(244, 63, 94, 0.55)",n.lineWidth=2,n.stroke(),n.fillStyle="#FDA4AF",n.font="800 30px Cairo, sans-serif",n.fillText("تحدي شلتنا أونلاين",540,153);const d=t[0];let h="زعيم الشلة لهذه الجلسة",b=(d==null?void 0:d.name)||"بطل الشلة",w=`${(d==null?void 0:d.score)||0} نقطة  •  ${e.history.length} جولات`;if(e.isVip&&e.vipMode==="compat"){const g=Math.max(1,e.history.length),v=e.history.filter(L=>L.compatMatched).length,S=Math.round(v/g*100);h="مقياس توافق الشريكين (VIP)",b=`${S}% توافق!`,w=`تطابق في ${v} من ${g} جولات`}else e.isDaily&&e.dailyResult?(h="تحدي اليوم العالمي — شلتنا",b=`${e.dailyResult.correctCount} / ${e.dailyResult.total} صح`,w=`${(d==null?void 0:d.score)||0} نقطة  •  أعلى من ${e.dailyResult.percentile}%`):e.gameMode==="teams"&&s?(h="بطل تحدي الفرق",s.red>s.gold?b="الفريق القرمزي":s.gold>s.red?b="الفريق الذهبي":b="تعادل تاريخي بين الفريقين!",w=`القرمزي ${s.red}  VS  الذهبي ${s.gold}`):e.gameMode==="buzzer"?h="بطل الجرس السريع":e.gameMode==="survival"?h="الناجي الأخير في طور البقاء":e.isMostLikely?h="بطل «مين فينا؟»":e.isKids?h="بطل مغامرة الأطفال":e.isEnglish&&(h="English Trivia Champion");n.fillStyle="#FBBF24",n.font="700 36px Cairo, sans-serif",n.fillText(h,540,260),n.fillStyle="#FFFFFF",n.font="900 78px Cairo, sans-serif",n.fillText(b.slice(0,22),540,368),n.fillStyle="#CBD5E1",n.font="700 34px Cairo, sans-serif",n.fillText(w,540,440);const E=t.slice(0,5);let $=520;E.forEach((g,v)=>{ft(n,110,$,860,108,22),n.fillStyle=v===0?"rgba(245, 158, 11, 0.16)":"rgba(255, 255, 255, 0.04)",n.fill(),n.strokeStyle=v===0?"rgba(251, 191, 36, 0.5)":"rgba(255, 255, 255, 0.1)",n.lineWidth=2,n.stroke(),n.fillStyle=v===0?"#FBBF24":"#94A3B8",n.font="900 36px Cairo, sans-serif",n.textAlign="right",n.fillText(`#${v+1}  ${g.name}`,925,$+66),n.fillStyle="#FBBF24",n.font="800 36px Cairo, sans-serif",n.textAlign="left",n.fillText(`${g.score} نقطة`,155,$+66),$+=126});const c=[...t].filter(g=>g.speedSamples>0).sort((g,v)=>g.totalSpeedMs/g.speedSamples-v.totalSpeedMs/v.speedSamples)[0],M=[...t].sort((g,v)=>(v.bestStreak||0)-(g.bestStreak||0))[0];if(c||M){n.textAlign="center",n.fillStyle="#94A3B8",n.font="700 28px Cairo, sans-serif";const g=[];c&&g.push(`⚡ البرق: ${c.name}`),M&&M.bestStreak>=2&&g.push(`🔥 السلسلة: ${M.name} (${M.bestStreak}×)`),g.length&&n.fillText(g.join("   •   "),540,1175)}n.textAlign="center",n.fillStyle="#64748B",n.font="600 26px Cairo, sans-serif",n.fillText("akanatry.github.io/nabd-game",540,1230);const r=await new Promise(g=>a.toBlob(g,"image/png"));if(!r)return!1;const I=new File([r],"shillatna-winner.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[I]}))try{return await navigator.share({title:"نتيجة تحدي شلتنا",text:`${h}: ${b} (${w})`,files:[I]}),"shared"}catch{}const D=URL.createObjectURL(r),z=document.createElement("a");return z.href=D,z.download="shillatna-winner.png",document.body.appendChild(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(D),5e3),"downloaded"}let qe=null;function we(){qe&&(clearInterval(qe),qe=null)}function gs(){we(),qe=setInterval(()=>{const e=i.state,t=e.tabooState;if(!e.isTaboo||e.screen!=="play"||!t||t.phase!=="turn"){we();return}const s=Math.floor((Date.now()-(t.turnStartedAt||Date.now()))/1e3),a=Math.max(0,(t.turnDurationSec||60)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("taboo-timer-value"),o=document.getElementById("taboo-timer-pill");n&&(n.textContent=`${a}ث`),o&&o.classList.toggle("is-urgent",a<=8),a>0&&a<=5&&y.tick(!0),a===0&&(we(),(e.playMode==="local"||e.role==="host")&&po())},250)}function wt(e,t=!1){const s=i.state;if(s.playMode!=="online"||s.role!=="host"||!s.tabooState)return;const a=s.tabooState,n=a.cards[a.cardIndex]||null,o=a.describerId,l=s.players.find(E=>E.id===e),u=!t&&e===o,d=l?l.team===a.activeTeam:!1,h=t?!1:u||!d,b=a.phase==="turn"?Math.floor((Date.now()-(a.turnStartedAt||Date.now()))/1e3):0,w=a.phase==="turn"?Math.max(0,(a.turnDurationSec||60)-b):a.timeLeft;k.sendToGuest(e,"TABOO_SYNC",{phase:a.phase,roundNum:a.roundNum,totalRounds:a.totalRounds,activeTeam:a.activeTeam,describerId:o,describerName:a.describerName,redScore:a.redScore,goldScore:a.goldScore,turnHits:a.turnHits,turnFaults:a.turnFaults,turnSkips:a.turnSkips,turnDurationSec:a.turnDurationSec,turnStartedAt:a.turnStartedAt,timeLeft:w,card:h?n:null,canSeeCard:h,isDescriber:u,isSpectator:t,players:s.players})}function Ge(){const e=i.state;if(!(e.playMode!=="online"||e.role!=="host"||!e.tabooState)){for(const t of e.players)t.id!==e.myId&&wt(t.id,!1);for(const t of e.spectators||[])wt(t.id,!0)}}function Kt(){const e=i.state,t=Qs(e.tabooCat||"tb_all",60),s=e.players.map((o,l)=>({...o,team:o.team||(l%2===0?"red":"gold"),score:0})),a=s.find(o=>o.team==="red")||s[0],n={phase:"ready",cards:t,cardIndex:0,roundNum:1,totalRounds:Math.max(4,Math.min(8,s.length*2)),activeTeam:(a==null?void 0:a.team)||"red",describerId:(a==null?void 0:a.id)||"",describerName:(a==null?void 0:a.name)||"لاعب 1",redIdx:0,goldIdx:0,redScore:0,goldScore:0,turnHits:0,turnFaults:0,turnSkips:0,turnDurationSec:e.tabooDurationSec||60,turnStartedAt:0,timeLeft:e.tabooDurationSec||60};i.setState({screen:"play",isTaboo:!0,players:s,tabooState:n,errorMsg:""}),y.joined(),Ge()}function co(){const t=i.state.tabooState;if(!t||t.phase!=="ready")return;const s={...t,phase:"turn",turnHits:0,turnFaults:0,turnSkips:0,turnStartedAt:Date.now(),timeLeft:t.turnDurationSec};i.setState({tabooState:s}),y.buzzer(),gs(),Ge()}function vs(e){const t=i.state,s=t.tabooState;if(!s||s.phase!=="turn")return;if(t.playMode==="online"&&t.role!=="host"){k.sendToHost("TABOO_ACTION",{kind:e});return}let{redScore:a,goldScore:n,turnHits:o,turnFaults:l,turnSkips:u,cardIndex:d}=s;e==="correct"?(s.activeTeam==="gold"?n+=1:a+=1,o+=1,y.match()):e==="fault"?(s.activeTeam==="gold"?n=Math.max(0,n-1):a=Math.max(0,a-1),l+=1,y.mismatch(),_("كلمة ممنوعة! (-1 نقطة)","error")):e==="skip"&&(u+=1,y.tap()),d=s.cards.length?(d+1)%s.cards.length:0,i.setState({tabooState:{...s,redScore:a,goldScore:n,turnHits:o,turnFaults:l,turnSkips:u,cardIndex:d}}),Ge()}function po(){we();const t=i.state.tabooState;if(!t||t.phase!=="turn")return;const s=t.roundNum>=t.totalRounds,a={...t,phase:s?"done":"turn_end",timeLeft:0};i.setState({tabooState:a}),s?(y.fanfare(),U(55)):y.pop(),Ge()}function uo(){const e=i.state,t=e.tabooState;if(!t||t.phase!=="turn_end")return;const s=t.activeTeam==="red"?"gold":"red",a=e.players.filter(h=>h.team!=="gold"),n=e.players.filter(h=>h.team==="gold");let o=t.redIdx,l=t.goldIdx,u;s==="gold"&&n.length?(u=n[l%n.length],l+=1):a.length?(u=a[o%a.length],o+=1):u=e.players[t.roundNum%e.players.length];const d={...t,phase:"ready",roundNum:t.roundNum+1,activeTeam:s,describerId:(u==null?void 0:u.id)||"",describerName:(u==null?void 0:u.name)||"لاعب",redIdx:o,goldIdx:l,cardIndex:t.cards.length?(t.cardIndex+1)%t.cards.length:0,timeLeft:t.turnDurationSec};i.setState({tabooState:d}),y.tap(),Ge()}let et=null;function oe(){et&&(clearInterval(et),et=null)}function Et(){oe(),et=setInterval(()=>{const e=i.state,t=e.spyState;if(!e.isSpy||e.screen!=="play"||!t||t.phase!=="discuss"){oe();return}const s=Math.floor((Date.now()-(t.startedAt||Date.now()))/1e3),a=Math.max(0,(t.durationSec||180)-s);if(a===t.timeLeft&&a>0)return;t.timeLeft=a;const n=document.getElementById("spy-timer-val"),o=document.getElementById("spy-timer-pill");if(n){const l=Math.floor(a/60),u=String(a%60).padStart(2,"0");n.textContent=`${l}:${u}`}o&&o.classList.toggle("is-urgent",a<=20),a>0&&a<=5&&y.tick(!0),a===0&&(oe(),(e.playMode==="local"||e.role==="host")&&(_("انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!","gold"),$s()))},250)}function Wt(){oe();const e=i.state,t=e.players.length>=7?2:1,s=ls(e.players,e.spyCat,t);i.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"reveal_roles",revealIdx:0,cardVisible:!1,durationSec:e.spyDurationSec||180,startedAt:0,timeLeft:e.spyDurationSec||180,votes:{},winner:null,resultHeadline:""}})}function Ut(){oe();const e=i.state;if(e.players.length<3){_("يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس","error");return}const t=e.players.length>=7?2:1,s=ls(e.players,e.spyCat,t),a=e.spyDurationSec||180;for(const o of e.players){if(o.id===e.myId)continue;const l=s.spyIds.includes(o.id);k.sendToGuest(o.id,"SPY_ROLE",{isSpy:l,word:l?"":s.secretWord,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players})}for(const o of e.spectators||[])k.sendToGuest(o.id,"SPY_ROLE",{isSpy:!1,word:"",isSpectator:!0,categoryLabel:s.categoryLabel,starterQuestion:s.starterQuestion,durationSec:a,players:e.players});const n=s.spyIds.includes(e.myId);i.setState({screen:"play",isSpy:!0,spyState:{...s,phase:"discuss",myIsSpy:n,myWord:n?"":s.secretWord,cardVisible:!1,durationSec:a,startedAt:Date.now(),timeLeft:a,votes:{},winner:null,resultHeadline:""}}),Et()}function $s(){oe();const e=i.state,t=e.spyState;if(!t)return;const s={...t,phase:"vote",votes:{}};i.setState({spyState:s}),e.playMode==="online"&&e.role==="host"&&k.broadcast("SPY_STATE",{phase:"vote",votes:{}})}function ws(e){const t=i.state,s=t.spyState;if(!s)return;if(e&&s.spyIds.includes(e)){const u={...s,phase:"spy_guess"};i.setState({spyState:u}),y.pop(),t.playMode==="online"&&t.role==="host"&&k.broadcast("SPY_STATE",{phase:"spy_guess",spyIds:s.spyIds,guessOptions:s.guessOptions,votes:s.votes});return}const n=t.players.find(u=>u.id===e),o=n?`الشلة اتهمت ${n.name} وهو بريء! الجاسوس أفلت بالفوز!`:"تعادل في التصويت! الجاسوس أفلت بالفوز!",l={...s,phase:"result",winner:"spy",resultHeadline:o};i.setState({spyState:l}),kt({won:!1,isSpy:!0}),y.match(),U(50),t.playMode==="online"&&t.role==="host"&&k.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"spy",resultHeadline:o,votes:s.votes})}function xs(e,t){const s=i.state,a=s.spyState;if(!a||a.phase!=="vote"||!s.players.some(o=>o.id===t))return;if(s.playMode==="local"){y.lockIn(),ws(t);return}if(s.role==="guest"){if(a.votes[s.myId]||t===s.myId)return;y.lockIn(),k.sendToHost("SPY_VOTE",{targetId:t}),i.setState({spyState:{...a,votes:{...a.votes,[s.myId]:t}}});return}if(a.votes[e]||t===e)return;const n={...a.votes,[e]:t};i.setState({spyState:{...a,votes:n}}),y.tap(),k.broadcast("SPY_STATE",{phase:"vote",votes:n}),Object.keys(n).length>=s.players.length&&zt()}function zt(){const t=i.state.spyState;if(!t||t.phase!=="vote")return;const s={};for(const u of Object.values(t.votes||{}))s[u]=(s[u]||0)+1;const a=Object.entries(s),n=a.length?Math.max(...a.map(([,u])=>u)):0,o=a.filter(([,u])=>u===n&&n>0).map(([u])=>u),l=o.length===1?o[0]:null;ws(l)}function yo(e){const t=i.state,s=t.spyState;if(!t.isSpy||t.screen!=="play"||!s||s.phase==="result")return;const a=new Set(t.players.map(o=>o.id));if((s.spyIds||[]).filter(o=>a.has(o)).length===0){oe();const o="غادر الجاسوس الغرفة! فازت الشلة!";i.setState({spyState:{...s,phase:"result",winner:"crew",resultHeadline:o}}),y.match(),U(50),t.playMode==="online"&&t.role==="host"&&k.broadcast("SPY_STATE",{phase:"result",spyIds:s.spyIds,secretWord:s.secretWord,winner:"crew",resultHeadline:o,votes:s.votes||{}});return}if(s.phase==="vote"){const o={...s.votes||{}};delete o[e];for(const[l,u]of Object.entries(o))u===e&&delete o[l];i.setState({spyState:{...s,votes:o}}),t.playMode==="online"&&t.role==="host"&&(k.broadcast("SPY_STATE",{phase:"vote",votes:o}),t.players.length>0&&Object.keys(o).length>=t.players.length&&zt())}}function Ss(e,t){const s=i.state,a=s.spyState;if(!a||a.phase!=="spy_guess")return;if(s.playMode==="online"&&s.role==="guest"){if(!a.myIsSpy)return;y.lockIn(),k.sendToHost("SPY_GUESS",{word:t});return}if(s.playMode==="online"&&!a.spyIds.includes(e))return;const n=t===a.secretWord,o=n?"spy":"crew",l=n?"كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!":`كفو يا شلة! الجاسوس خمّن «${t}» وطلعت غلط — فازت الشلة!`;i.setState({spyState:{...a,phase:"result",winner:o,resultHeadline:l}}),kt({won:o==="crew",isSpy:!0}),y.match(),U(60),s.playMode==="online"&&s.role==="host"&&k.broadcast("SPY_STATE",{phase:"result",spyIds:a.spyIds,secretWord:a.secretWord,winner:o,resultHeadline:l,votes:a.votes})}ra();const Y=document.getElementById("app"),Lt=new URLSearchParams(window.location.search);let xe=(Lt.get("room")||"").replace(/\D/g,"").slice(0,4),tt=null,st=null,ze=null,at=null,ot="",Yt=0,Qt=0,mt=!1,Ee=null;const Le={isVip:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],spyState:null,tabooState:null};function He(){ze&&(clearInterval(ze),ze=null),at&&(clearTimeout(at),at=null)}function xt(){st&&(clearInterval(st),st=null)}function ks(){xt(),st=setInterval(async()=>{const e=i.state;if(!e.isVip||e.playMode!=="online"){xt();return}const t=e.role==="host"?e.vipHostToken:ot;if(t)try{const s=await Mn(t);s!=null&&s.ok&&s.token&&(e.role==="host"?(i.state.vipHostToken=s.token,k.vipHostToken=s.token):ot=s.token)}catch{}},720*1e3)}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Ee=e,i.setState({canInstallPwa:!0})});window.addEventListener("appinstalled",()=>{Ee=null,i.setState({canInstallPwa:!1}),_("تم تثبيت شلتنا كتطبيق على جهازك!","gold")});function ie(){tt&&(clearInterval(tt),tt=null)}function ne(){ie(),tt=setInterval(()=>{const e=i.state;if(e.screen!=="play"||e.phase!=="question"){ie();return}if(e.gameMode==="buzzer"&&e.buzzerHolder&&e.buzzerDeadline){Date.now()>=e.buzzerDeadline&&(e.playMode==="local"?i.submitBuzzerLocal(e.buzzerHolder,"").resolved?dt():(y.mismatch(),_("انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔","error")):e.buzzerHolder===e.myId?k.sendToServer("BUZZ_ANSWER",{value:"",roundIndex:e.currentIndex}):e.role==="host"&&Date.now()>=e.buzzerDeadline+1200&&Qt!==e.buzzerDeadline&&(Qt=e.buzzerDeadline,k.sendToServer("BUZZ_TIMEOUT",{roundIndex:e.currentIndex})));return}const t=Math.floor((Date.now()-(e.roundStartedAt||Date.now()))/1e3),s=Math.max(0,(e.roundDurationSec||15)-t);if(s===e.timeLeft&&s>0)return;i.state.timeLeft=s;const a=document.getElementById("hud-timer-value"),n=document.getElementById("hud-timer");a&&(a.textContent=`${s}ث`),n&&n.classList.toggle("is-urgent",s<=4),s>0&&s<=5&&y.tick(!0),s===0&&(ie(),ho())},250)}function ho(){var a;const e=i.state,t=(((a=document.getElementById("open-answer-input"))==null?void 0:a.value)||"").trim().slice(0,90);if(e.playMode==="local"){if(e.gameMode==="buzzer"){dt();return}const n=i.activePlayerId;n&&e.answers[n]===void 0&&i.recordAnswer(n,t),Ts();return}const s=e.players.find(n=>n.id===e.myId);s&&!s.eliminated&&e.answers[e.myId]===void 0&&(i.recordAnswer(e.myId,t),(k.serverAuthority||e.role==="guest")&&k.sendToServer("SUBMIT_ANSWER",{value:t,roundIndex:e.currentIndex})),e.role==="host"&&setTimeout(()=>{i.state.phase==="question"&&(k.serverAuthority?k.sendToServer("FORCE_REVEAL",{}):pt())},450)}function dt(){var s,a,n;ie();const e=i.evaluateRound();if(!e)return;const t=i.state.playMode==="local"?(s=i.state.players[0])==null?void 0:s.id:i.state.myId;(n=(a=e.perPlayer)==null?void 0:a[t])!=null&&n.won?(y.match(),U(34)):y.mismatch()}function pt(){var s,a;if(i.state.phase!=="question")return;ie();const e=i.state.currentIndex,t=i.evaluateRound();t&&(k.broadcast("REVEAL_SYNC",{roundIndex:e,players:i.state.players,answers:i.state.answers,result:t}),(a=(s=t.perPlayer)==null?void 0:s[i.state.myId])!=null&&a.won?(y.match(),U(34)):y.mismatch())}function Ne(e){const t=new URL(window.location.href);return t.searchParams.delete("vip"),t.searchParams.delete("vipRoom"),t.searchParams.set("room",e),t.toString()}function Xt(e){const t=new URL(window.location.href);return t.searchParams.delete("room"),t.searchParams.delete("vip"),t.searchParams.set("vipRoom",e),t.toString()}function Ms(){for(const e of Object.values(is)){const t=new Image;t.src=e.src}}function bo(){const e=i.state,t=document.getElementById("hud-answered-count");if(t){const a=e.players.filter(n=>!n.eliminated).length||e.players.length;t.textContent=`${Object.keys(e.answers).length}/${a}`}const s=document.getElementById("waiting-roster");if(s)for(const a of e.players){const n=e.answers[a.id]!==void 0,o=s.querySelector(`[data-wait-id="${CSS.escape(a.id)}"]`);if(!o)continue;o.classList.toggle("is-answered",n);const l=o.querySelector(".wait-status");l&&(l.textContent=n?"جاوب!":"يفكر...",l.style.color=n?"var(--status-success)":"var(--text-muted)")}}xn({startTimer:ne,stopTimer:ie,triggerHostReveal:pt,patchAnswerProgress:bo,onHostSpyVote:xs,onHostSpyGuess:Ss,onHostSpyLeave:yo,onGuestSpyTimerStart:Et,onSpyTimerStop:oe,onHostTabooAction:vs,onHostTabooSyncGuest:wt,onGuestTabooTimerStart:gs,onTabooTimerStop:we});let Jt="";function it(){const e=document.getElementById("open-answer-input"),t=e?e.value:null,s=e&&document.activeElement===e,a=s?e.selectionStart:null,n=i.state,o=y.muted;Y.classList.toggle("is-home-shell",n.screen==="home");let l="";n.screen==="home"?l=On(n,xe):n.screen==="lobby"?l=Un(n):n.screen==="play"?l=Zn(n,i):n.screen==="summary"&&(l=io(n,i));const u=n.showSettingsModal||n.showThemeModal||n.showStatsModal;if(Y.innerHTML=`
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${ea?`
          <span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة">
            <span>${qs}</span>
          </span>
        `:""}
        ${n.isSpy&&n.screen!=="home"?`
          <span class="pill is-crimson tabular">
            ${p("eye",13)}
            <span>${n.playMode==="online"&&n.roomCode?`الجاسوس #${n.roomCode}`:"لعبة الجاسوس"}</span>
          </span>
        `:n.isVip&&n.screen!=="home"?`
          <span class="pill is-gold tabular">
            ${p("crown",13)}
            <span>VIP • ${n.players.length}/8</span>
          </span>
        `:n.isKids&&n.screen!=="home"?`
          <span class="pill is-kids tabular">
            ${p("smile",13)}
            <span>${n.playMode==="online"&&n.roomCode?`أطفال #${n.roomCode}`:"قسم الأطفال"}</span>
          </span>
        `:n.isEnglish&&n.screen!=="home"?`
          <span class="pill is-eng tabular">
            ${p("globe",13)}
            <span>${n.playMode==="online"&&n.roomCode?`EN #${n.roomCode}`:"English Trivia"}</span>
          </span>
        `:n.playMode==="online"&&n.roomCode&&n.screen!=="home"?`
          <span class="pill ${n.connected?"is-live":""} tabular">
            ${p(n.connected?"wifi":"wifiOff",13)}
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
        >${p("settings",19)}</button>
      </div>
    </header>
    ${l}
    ${u?lo(n):""}
    ${n.showVipWheel&&n.screen==="play"?Ct(n):""}
  `,n.screen==="home"?Rn({onLaunchAction(d){if(!d)return;const h=Y.querySelector(`.kc-card-cta[data-action="${CSS.escape(d)}"]`);h&&h.click()}}):(Dn(),n.screen==="lobby"&&Jt!=="lobby"&&Vn()),Jt=n.screen,t!==null){const d=document.getElementById("open-answer-input");if(d&&(d.value=t,s&&(d.focus(),typeof a=="number")))try{d.setSelectionRange(a,a)}catch{}}}i.subscribe(it);function lt(e){return String(e||"").replace(/[٠-٩]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[۰-۹]/g,t=>String(t.charCodeAt(0)-1776)).replace(/\D/g,"")}function ut(){const e=Array.from(Y.querySelectorAll(".bc-otp-box"));e.length&&(xe=e.map(t=>lt(t.value).slice(0,1)).join("").slice(0,4),e.forEach(t=>t.classList.toggle("is-filled",!!t.value)))}Y.addEventListener("input",e=>{var s,a;if((s=e.target.classList)!=null&&s.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=lt(e.target.value),l=Array.from(Y.querySelectorAll(".bc-otp-box"));if(o.length>1){o.slice(0,4).split("").forEach((d,h)=>{l[h]&&(l[h].value=d)});const u=Math.min(3,o.length);(a=l[u])==null||a.focus()}else e.target.value=o.slice(0,1),e.target.value&&l[n+1]&&l[n+1].focus();ut();return}const t=e.target.dataset.input;if(t){if(t==="myName")i.state.myName=e.target.value,localStorage.setItem(`${te}name`,e.target.value);else if(t==="joinCode"){const n=lt(e.target.value).slice(0,4);e.target.value=n,xe=n}else if(t==="localName"){const n=Number(e.target.dataset.index),o=[...i.state.localNames];o[n]=e.target.value,i.state.localNames=o,localStorage.setItem(`${te}local_names`,JSON.stringify(o))}}});Y.addEventListener("paste",e=>{var a,n,o;if(!((a=e.target.classList)!=null&&a.contains("bc-otp-box")))return;const t=lt(((n=e.clipboardData)==null?void 0:n.getData("text"))||"").slice(0,4);if(!t)return;e.preventDefault();const s=Array.from(Y.querySelectorAll(".bc-otp-box"));s.forEach((l,u)=>{l.value=t[u]||""}),ut(),(o=s[Math.min(3,t.length-1)])==null||o.focus()});Y.addEventListener("keydown",e=>{var t,s,a;if((t=e.target.classList)!=null&&t.contains("bc-otp-box")){const n=Number(e.target.dataset.otpIdx),o=Array.from(Y.querySelectorAll(".bc-otp-box"));e.key==="Backspace"&&!e.target.value&&o[n-1]?(o[n-1].value="",o[n-1].focus(),ut()):e.key==="ArrowLeft"&&o[n-1]?(e.preventDefault(),o[n-1].focus()):e.key==="ArrowRight"&&o[n+1]?(e.preventDefault(),o[n+1].focus()):e.key==="Enter"&&(e.preventDefault(),(s=Y.querySelector('[data-action="join-room"]'))==null||s.click());return}e.key==="Enter"&&e.target.dataset.input==="joinCode"&&(e.preventDefault(),(a=Y.querySelector('[data-action="join-room"]'))==null||a.click())});document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const t=i.state;if(t.showSettingsModal||t.showThemeModal||t.showStatsModal)i.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(t.showDailyModal)i.setState({showDailyModal:!1});else if(t.showMostLikelyGate)i.setState({showMostLikelyGate:!1});else if(t.showTabooGate)i.setState({showTabooGate:!1});else if(t.showVipWheel)i.setState({showVipWheel:!1});else if(t.showSpyGate)i.setState({showSpyGate:!1});else if(t.showKidsGate)i.setState({showKidsGate:!1});else if(t.showEnglishGate)i.setState({showEnglishGate:!1});else if(t.showVipGate)i.setState({showVipGate:!1,vipGateError:""});else if(t.pendingVipInvite){try{window.history.replaceState({},"",window.location.pathname)}catch{}i.setState({pendingVipInvite:"",vipGateError:""})}else t.showCustomModal&&i.setState({showCustomModal:!1})});Y.addEventListener("submit",e=>{var s,a,n,o;const t=e.target.closest("form");if(t){if(e.preventDefault(),t.dataset.form==="open-answer"){const l=t.querySelector("#open-answer-input"),u=((l==null?void 0:l.value)||"").trim();if(!u){_("اكتب إجابتك أولاً","error"),l==null||l.focus();return}Cs(u);return}if(t.dataset.form==="vip-enter"){const l=(((s=t.querySelector("#vip-name-input"))==null?void 0:s.value)||"").trim(),u=(((a=t.querySelector("#vip-pass-input"))==null?void 0:a.value)||"").trim();go(l,u);return}if(t.dataset.form==="vip-guest-join"){const l=(((n=t.querySelector("#vip-guest-name-input"))==null?void 0:n.value)||"").trim();vo(l);return}if(t.dataset.form==="vip-custom-q"){const l=t.querySelector("#vip-custom-q-input"),u=((l==null?void 0:l.value)||"").trim().slice(0,140);if(!u)return;const d=i.state.vipCustomQuestions||[];if(d.length>=10)return;const h=[...d,{id:`vip-cust-${Date.now()}`,type:"open",text:u,placeholder:"اكتب إجابتك بصراحة...",art:"candle"}];i.setState({vipCustomQuestions:h}),y.pop(),_(`تمت إضافة سؤالك الخاص للجلسة (${h.length}/10)`,"gold");return}if(t.dataset.form==="custom-question"){const l=(((o=t.querySelector("#custom-q-input"))==null?void 0:o.value)||"").trim();if(!l)return;const u=i.state,d=u.playMode==="online"?u.myId:"local-host",h=u.customCountByPlayer[d]||0;if(h>=3){_("وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)","error"),i.setState({showCustomModal:!1});return}const b=u.players.find(E=>E.id===u.myId),w=u.playMode==="online"?(b==null?void 0:b.name)||"عضو":"";if(i.setState({customCountByPlayer:{...u.customCountByPlayer,[d]:h+1},showCustomModal:!1}),u.playMode==="online"&&k.serverAuthority){k.sendToServer("CUSTOM_Q",{text:l,author:w});return}i.injectCustomQuestion(l,w),u.playMode==="online"&&(u.role==="host"?k.broadcast("CUSTOM_Q",{text:l,author:w}):k.sendToHost("CUSTOM_Q",{text:l,author:w})),y.pop(),_("تمت إضافة سؤالك للجولة الجاية!","gold")}}});Y.addEventListener("click",async e=>{var n;const t=e.target.closest("[data-action]");if(!t)return;const s=t.dataset.action,a=i.state;if(s==="toggle-mute")y.toggleMute(),it();else if(s==="open-settings-modal")y.tap(),i.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-settings-modal"||s==="close-settings-modal-bg"&&e.target===t)i.setState({showSettingsModal:!1,showThemeModal:!1,showStatsModal:!1});else if(s==="set-settings-tab")y.tap(),i.setState({settingsTab:t.dataset.tab==="stats"?"stats":"theme"});else if(s==="open-theme-modal")y.tap(),i.setState({showSettingsModal:!0,settingsTab:"theme"});else if(s==="close-theme-modal"||s==="close-theme-modal-bg"&&e.target===t)i.setState({showSettingsModal:!1,showThemeModal:!1});else if(s==="select-theme"){y.pop();const o=us(t.dataset.theme);i.setState({activeTheme:o}),_("تم تغيير مظهر شلتنا بنجاح","gold")}else if(s==="open-stats-modal")y.tap(),i.setState({showSettingsModal:!0,settingsTab:"stats"});else if(s==="close-stats-modal"||s==="close-stats-modal-bg"&&e.target===t)i.setState({showSettingsModal:!1,showStatsModal:!1});else if(s==="open-daily-modal")y.tap(),i.setState({showDailyModal:!0,errorMsg:""});else if(s==="close-daily-modal"||s==="close-daily-modal-bg"&&e.target===t)i.setState({showDailyModal:!1});else if(s==="start-daily-challenge"){y.joined();const o=J("local-0",a.myName||"بطل اليوم",0,!0);i.setState({isDaily:!0,isMostLikely:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showDailyModal:!1,playMode:"local",role:"host",myId:o.id,players:[o]}),i.startMatch(),ne()}else if(s==="share-daily-result"){y.pop();const o=a.dailyResult||St();if(o){const l=Ae();await Xe(la(o,l.currentStreak||1),"تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥")}}else if(s==="open-ml-gate")y.tap(),i.setState({showMostLikelyGate:!0,errorMsg:""});else if(s==="close-ml-gate"||s==="close-ml-gate-bg"&&e.target===t)i.setState({showMostLikelyGate:!1});else if(s==="set-ml-gate-mode")y.tap(),i.setState({mlGateMode:t.dataset.mode});else if(s==="select-ml-cat")y.tap(),i.setState({mostLikelyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="start-ml-local"){y.joined();const o=Math.max(2,a.localPlayerCount||3),l=Array.from({length:o},(u,d)=>J(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));i.setState({isMostLikely:!0,isDaily:!1,isTaboo:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,gameMode:"classic",showMostLikelyGate:!1,players:l,playMode:"local",role:"host",myId:l[0].id}),i.startMatch(),ne()}else if(s==="create-ml-online")await Ie({isMostLikely:!0});else if(s==="open-taboo-gate")y.tap(),i.setState({showTabooGate:!0,errorMsg:""});else if(s==="close-taboo-gate"||s==="close-taboo-gate-bg"&&e.target===t)i.setState({showTabooGate:!1});else if(s==="set-taboo-gate-mode")y.tap(),i.setState({tabooGateMode:t.dataset.mode});else if(s==="select-taboo-cat")y.tap(),i.setState({tabooCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="select-taboo-duration")y.tap(),i.setState({tabooDurationSec:Number(t.dataset.seconds)||60}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="select-taboo-count"){y.tap();const o=Number(t.dataset.count)||4,l=[2,4,6,8].includes(o)?o:4;i.setState({tabooPlayerCount:l})}else if(s==="start-taboo-local"){const o=a.tabooPlayerCount||4,l=[2,4,6,8].includes(o)?o:4,u=Array.from({length:l},(d,h)=>J(`local-${h}`,a.localNames[h]||`لاعب ${h+1}`,h,h===0));i.setState({isTaboo:!0,isMostLikely:!1,isDaily:!1,isSpy:!1,isKids:!1,isEnglish:!1,isVip:!1,showTabooGate:!1,players:u,playMode:"local",role:"host",myId:u[0].id}),Kt()}else if(s==="create-taboo-online")await Ie({isTaboo:!0});else if(s==="start-taboo-online"||s==="taboo-replay")Kt();else if(s==="taboo-begin-turn")co();else if(s==="taboo-act")vs(t.dataset.kind);else if(s==="taboo-next-turn")uo();else if(s==="buzz-claim"){const o=t.dataset.player||a.myId;a.playMode==="online"?k.sendToServer("BUZZ_CLAIM",{roundIndex:a.currentIndex}):i.claimBuzzerLocal(o)&&y.buzzer()}else if(s==="buzz-answer"){const o=t.dataset.value;a.playMode==="online"?(y.lockIn(),k.sendToServer("BUZZ_ANSWER",{value:o,roundIndex:a.currentIndex})):(y.lockIn(),i.submitBuzzerLocal(a.buzzerHolder,o).resolved?dt():(y.mismatch(),_("إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔","error")))}else if(s==="transfer-host"){if(a.role!=="host"||a.playMode!=="online")return;const o=t.dataset.player;if(!o)return;y.pop(),k.sendToServer("TRANSFER_HOST",{targetId:o})}else if(s==="select-vip-mode"){y.tap();const o=t.dataset.mode==="compat"?"compat":"classic";i.setState({vipMode:o}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="remove-vip-custom-q"){const o=Number(t.dataset.index),l=(a.vipCustomQuestions||[]).filter((u,d)=>d!==o);i.setState({vipCustomQuestions:l}),y.tap()}else if(s==="open-vip-wheel")y.tap(),i.setState({showVipWheel:!0});else if(s==="close-vip-wheel"||s==="close-vip-wheel-bg"&&e.target===t)He(),i.setState({showVipWheel:!1,vipWheelState:{...a.vipWheelState||{},spinning:!1}});else if(s==="spin-vip-wheel")fo();else if(s==="install-pwa"){if(Ee){Ee.prompt();try{await Ee.userChoice}catch{}Ee=null,i.setState({canInstallPwa:!1})}}else if(s==="brand-home"&&a.screen!=="home"){if(a.screen==="play"&&!window.confirm("هل تريد الخروج من الجولة الحالية؟"))return;Zt()}else if(s==="set-play-mode")y.tap(),i.setState({playMode:t.dataset.mode,errorMsg:""});else if(s==="select-max-players"){y.tap();const o=Number(t.dataset.count);i.setState({maxPlayers:o}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-local-count")y.tap(),i.setState({localPlayerCount:Number(t.dataset.count)});else if(s==="toggle-cat"){y.tap();const o=t.dataset.cat;let l=[...a.selectedCats];o==="all"?l=["all"]:(l=l.filter(u=>u!=="all"),l.includes(o)?l=l.filter(u=>u!==o):l.push(o),l.length===0&&(l=["all"])),i.setState({selectedCats:l}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-game-mode"){y.tap();const o=["classic","teams","survival","buzzer"].includes(t.dataset.mode)?t.dataset.mode:"classic";i.setState({gameMode:o}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="toggle-player-team"){if(a.role!=="host")return;y.tap(),i.togglePlayerTeam(t.dataset.player),a.screen==="lobby"&&G()}else if(s==="use-lifeline"){const o=t.dataset.kind;if(a.playMode==="online"&&k.serverAuthority){y.tap(),k.sendToServer("USE_LIFELINE",{kind:o,roundIndex:a.currentIndex});return}const l=i.activePlayerId;if(!i.useLifeline(l,o))return;if(y.lifeline(),a.playMode==="online"){if(a.role==="guest")k.sendToHost("USE_LIFELINE",{kind:o,roundIndex:a.currentIndex});else if(o==="time"){const d=a.players.find(h=>h.id===a.myId);k.broadcast("EXTEND_TIME",{roundIndex:a.currentIndex,addedSec:10,byName:(d==null?void 0:d.name)||"القائد"})}}o==="fifty"?_("50:50 — تم حذف إجابتين خاطئتين!","gold"):o==="time"?_("+10 ثوانٍ إضافية للتفكير!","gold"):o==="double"&&_("بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!","gold")}else if(s==="share-winner-card"){y.pop();const o=i.getRankedPlayers(),l=a.gameMode==="teams"&&!a.isVip?i.getTeamScores():null,u=await ro(a,o,l);u==="downloaded"?_("تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!","gold"):u==="shared"&&_("تمت مشاركة بطاقة الفوز بنجاح!","gold")}else if(s==="open-spy-gate")y.tap(),i.setState({showSpyGate:!0,errorMsg:""});else if(s==="close-spy-gate"||s==="close-spy-gate-bg"&&e.target===t)i.setState({showSpyGate:!1});else if(s==="set-spy-gate-mode")y.tap(),i.setState({spyGateMode:t.dataset.mode});else if(s==="select-spy-cat")y.tap(),i.setState({spyCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="select-spy-duration")y.tap(),i.setState({spyDurationSec:Number(t.dataset.seconds)||180}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="select-spy-count")y.tap(),i.setState({spyPlayerCount:Number(t.dataset.count)||4});else if(s==="start-spy-local"){y.joined();const o=Math.min(8,Math.max(3,a.spyPlayerCount||4)),l=Array.from({length:o},(u,d)=>J(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));i.setState({...Le,isSpy:!0,gameMode:"classic",showSpyGate:!1,players:l,playMode:"local",role:"host",myId:l[0].id}),Wt()}else if(s==="create-spy-room")await Ie({isSpy:!0});else if(s==="start-spy-online")y.joined(),Ut();else if(s==="spy-show-card")y.tap(),a.spyState&&i.setState({spyState:{...a.spyState,cardVisible:!0}});else if(s==="spy-next-card"){y.tap();const o=a.spyState;if(!o)return;o.revealIdx+1<a.players.length?i.setState({spyState:{...o,revealIdx:o.revealIdx+1,cardVisible:!1}}):(i.setState({spyState:{...o,phase:"discuss",cardVisible:!1,startedAt:Date.now(),timeLeft:o.durationSec||180}}),Et())}else if(s==="spy-toggle-my-card")y.tap(),a.spyState&&i.setState({spyState:{...a.spyState,cardVisible:!a.spyState.cardVisible}});else if(s==="spy-start-vote")y.pop(),$s();else if(s==="spy-cast-vote")xs(a.myId,t.dataset.target);else if(s==="spy-finish-vote")y.pop(),zt();else if(s==="spy-guess-word")Ss(a.myId,t.dataset.word);else if(s==="spy-rematch")y.joined(),a.playMode==="local"?Wt():Ut();else if(s==="select-difficulty"){y.tap();const o=["all","easy","medium","hard"].includes(t.dataset.difficulty)?t.dataset.difficulty:"all";i.setState({difficulty:o}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-timer"){y.tap();const o=Number(t.dataset.seconds),l=o===0||[10,15,20,30,45].includes(o)?o:0;i.setState({customTimerSec:l}),a.screen==="lobby"&&a.role==="host"&&G()}else if(s==="select-rounds")y.tap(),i.setState({roundCount:Number(t.dataset.rounds)}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="reset-memory")y.tap(),Se.reset(),_("تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!","gold"),it();else if(s==="create-room")await Ie();else if(s==="join-room")await mo();else if(s==="copy-link")y.tap(),await Xe(Ne(a.roomCode),"تم نسخ رابط دعوة شلتنا!");else if(s==="copy-code")y.tap(),await Xe(a.roomCode,`تم نسخ الكود ${a.roomCode}`);else if(s==="share-whatsapp"){y.tap();const o=a.isSpy?`تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة: ${a.roomCode}
${Ne(a.roomCode)}`:a.isKids?`تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة: ${a.roomCode}
${Ne(a.roomCode)}`:a.isEnglish?`Join our English Trivia challenge on Shillatna! Room code: ${a.roomCode}
${Ne(a.roomCode)}`:`تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة: ${a.roomCode}
${Ne(a.roomCode)}`;window.open(`https://wa.me/?text=${encodeURIComponent(o)}`,"_blank","noopener")}else if(s==="start-local"){y.joined();const o=Math.max(2,a.localPlayerCount||2),l=Array.from({length:o},(u,d)=>J(`local-${d}`,a.localNames[d]||`لاعب ${d+1}`,d,d===0));i.setState({isKids:!1,isEnglish:!1,isVip:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,localPlayerCount:o,players:l,playMode:"local",role:"host",myId:l[0].id}),i.startMatch(),ne()}else if(s==="open-kids-gate")y.tap(),i.setState({showKidsGate:!0,difficulty:"all",customTimerSec:0,errorMsg:""});else if(s==="close-kids-gate"||s==="close-kids-gate-bg"&&e.target===t)i.setState({showKidsGate:!1});else if(s==="set-kids-gate-mode")y.tap(),i.setState({kidsGateMode:t.dataset.mode});else if(s==="select-kids-cat")y.tap(),i.setState({kidsCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="select-kids-count")y.tap(),i.setState({kidsPlayerCount:Math.min(4,Math.max(1,Number(t.dataset.count)||1))});else if(s==="start-kids-local"){y.joined();const o=Math.min(4,Math.max(1,a.kidsPlayerCount||1)),l=Array.from({length:o},(u,d)=>J(`local-${d}`,a.localNames[d]||`بطل ${d+1}`,d,d===0));i.setState({...Le,isKids:!0,gameMode:"classic",showKidsGate:!1,players:l,playMode:"local",role:"host",myId:l[0].id}),i.startMatch(),ne()}else if(s==="create-kids-room")await Ie({isKids:!0});else if(s==="open-eng-gate")y.tap(),Ue(),i.setState({showEnglishGate:!0,errorMsg:""});else if(s==="close-eng-gate"||s==="close-eng-gate-bg"&&e.target===t)i.setState({showEnglishGate:!1});else if(s==="set-eng-gate-mode")y.tap(),i.setState({engGateMode:t.dataset.mode});else if(s==="select-eng-cat")y.tap(),i.setState({engCat:t.dataset.cat}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="start-eng-local"){y.joined(),await Ue();const o=Math.min(4,Math.max(1,a.localPlayerCount||1)),l=Array.from({length:o},(u,d)=>J(`local-${d}`,a.localNames[d]||`Player ${d+1}`,d,d===0));i.setState({...Le,isEnglish:!0,gameMode:"classic",showEnglishGate:!1,players:l,playMode:"local",role:"host",myId:l[0].id}),i.startMatch(),ne()}else if(s==="create-eng-room")Ue(),await Ie({isEnglish:!0});else if(s==="start-online"||s==="rematch"){if(y.joined(),a.isEnglish&&await Ue(),s==="rematch"&&a.playMode==="online"&&a.role==="host"&&(a.spectators||[]).length>0){const l=[...a.players],u=[];for(const d of a.spectators)if(l.length<a.maxPlayers&&!l.some(h=>h.id===d.id)){const h=a.isVip?{id:null,label:"ضيف بدعوة خاصة",color:null}:null;l.push(J(d.id,d.name,l.length,!1,h))}else u.push(d);i.setState({players:l,spectators:u})}if(a.playMode==="online"&&k.serverAuthority){const l=i.buildDeckForCurrentSettings();k.sendToServer("START_MATCH",{deck:l,players:i.state.players,gameMode:a.gameMode,customTimerSec:a.customTimerSec,isVip:a.isVip,isCompat:a.isVip&&a.vipMode==="compat",isKids:a.isKids,isEnglish:a.isEnglish,isMostLikely:a.isMostLikely});return}const o=i.startMatch();a.playMode==="online"&&k.broadcast("START_MATCH",{deck:o,players:i.state.players}),ne()}else if(s==="pick-answer")Cs(t.dataset.value);else if(s==="force-reveal")a.playMode==="online"&&a.role==="host"&&a.phase==="question"&&(y.tap(),k.serverAuthority?k.sendToServer("FORCE_REVEAL",{}):pt());else if(s==="unlock-pass"){y.tap();const o=i.currentQuestion,l=i.getQuestionTime(o);i.setState({phase:"question",roundStartedAt:Date.now(),roundDurationSec:l,timeLeft:l}),ne()}else if(s==="vote-open"){const o=t.dataset.target,l=a.playMode==="local"?(n=a.players[0])==null?void 0:n.id:a.myId;if(a.playMode==="online"&&k.serverAuthority){k.sendToServer("OPEN_VOTE",{targetId:o});return}a.playMode==="online"&&a.role==="guest"?k.sendToHost("OPEN_VOTE",{targetId:o}):i.voteBestOpenAnswer(l,o)&&(y.match(),U(22),a.playMode==="online"&&k.broadcast("OPEN_VOTE_SYNC",{openVotes:i.state.openVotes,players:i.state.players}))}else if(s==="next-round"){if(a.phase!=="reveal"||mt)return;if(mt=!0,setTimeout(()=>{mt=!1},350),y.tap(),a.playMode==="online"&&k.serverAuthority){const d=a.currentIndex+1>=a.deck.length&&i.needsTieBreaker()?i.buildTieBreakerQuestion():null;k.sendToServer("NEXT_ROUND",{tieBreakerQuestion:d});return}const{continued:o,tieBreaker:l}=i.nextRound();a.playMode==="online"&&k.broadcast("NEXT_ROUND",{tieBreakerQuestion:l||null}),o?(l&&_("تعادل مثير! جولة فاصلة لحسم الصدارة!","gold"),ne()):(ie(),y.fanfare(),U(60))}else if(s==="send-reaction"){const o=Date.now();if(o-Yt<650)return;Yt=o;const l=t.dataset.reaction,u=a.players.find(h=>h.id===a.myId),d=a.playMode==="online"&&(u==null?void 0:u.name)||"";y.pop(),Ze(l,d),a.playMode==="online"&&(a.role==="host"?k.broadcast("REACTION",{reactionId:l,senderName:d}):k.sendToHost("REACTION",{reactionId:l,senderName:d}))}else if(s==="open-custom-modal")y.tap(),i.setState({showCustomModal:!0});else if(s==="close-custom-modal"||s==="close-custom-modal-bg"&&e.target===t)i.setState({showCustomModal:!1});else if(s==="open-vip-gate")y.tap(),i.setState({showVipGate:!0,vipGateError:""});else if(s==="close-vip-gate"||s==="close-vip-gate-bg"&&e.target===t)i.setState({showVipGate:!1,vipGateError:""});else if(s==="close-vip-invite"||s==="close-vip-invite-bg"&&e.target===t){try{window.history.replaceState({},"",window.location.pathname)}catch{}i.setState({pendingVipInvite:"",vipGateError:""})}else if(s==="set-vip-gate-mode")y.tap(),i.setState({vipGateMode:t.dataset.mode,vipGateError:""});else if(s==="select-vip-vibe")y.tap(),i.setState({vipVibe:t.dataset.vibe}),a.screen==="lobby"&&a.role==="host"&&G();else if(s==="copy-vip-link")y.tap(),await Xe(Xt(a.vipInviteKey),"تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!");else if(s==="share-vip-whatsapp"){y.tap();const o=`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:
${Xt(a.vipInviteKey)}`;window.open(`https://wa.me/?text=${encodeURIComponent(o)}`,"_blank","noopener")}else s==="back-lobby"?(ie(),oe(),we(),He(),i.setState({screen:"lobby",showVipWheel:!1}),G()):(s==="leave-room"||s==="back-home")&&Zt()});async function Ie({isKids:e=!1,isEnglish:t=!1,isSpy:s=!1,isMostLikely:a=!1,isTaboo:n=!1}={}){if(i.state.connecting)return;y.tap();const o=(i.state.myName||"").trim()||(e?"البطل":t?"Host":"القائد"),l=J("host",o,0,!0);i.setState({playMode:"online",role:"host",myId:"host",myName:o,isKids:e,isEnglish:t,isSpy:s,isMostLikely:a,isTaboo:n,isDaily:!1,isVip:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,spyState:null,tabooState:null,players:[l],connecting:!0,errorMsg:""});try{const{code:u}=await k.createRoom();i.setState({screen:"lobby",roomCode:u,connected:!0,connecting:!1}),_(s?`غرفة الجاسوس مفتوحة بالكود #${u}`:n?`غرفة الكلمة الممنوعة مفتوحة بالكود #${u}`:a?`غرفة «مين فينا؟» مفتوحة بالكود #${u}`:e?`غرفة الأطفال مفتوحة بالكود #${u}`:t?`غرفة English Trivia مفتوحة بالكود #${u}`:`غرفة شلتنا مفتوحة بالكود #${u}`,"gold")}catch(u){i.setState({isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,connecting:!1,errorMsg:u.message})}}function fo(){const e=i.state,t=e.vipWheelState||{};if(t.spinning)return;const s=Math.floor(Math.random()*Je.length),a=Je[s],n=360/Je.length,o=360-(s*n+n/2),u=Math.ceil((t.angle||0)/360)*360+1440+o+(Math.random()*16-8),d=new Set(t.usedKeys||[]),h=Xs(a.id,d);d.add(h.key);const b=e.players.length?e.players:[{name:e.myName||"أنت"}],w=b[Math.floor(Math.random()*b.length)].name,E={spinning:!0,angle:u,targetPlayer:w,segment:a,prompt:h.text,usedKeys:[...d]};i.setState({vipWheelState:E}),e.playMode==="online"&&e.role==="host"&&k.broadcast("VIP_WHEEL_SPIN",E),He();let $=0;ze=setInterval(()=>{y.wheelTick(),$+=1,$>=12&&(clearInterval(ze),ze=null)},240),at=setTimeout(()=>{if(He(),!i.state.showVipWheel||!i.state.isVip)return;const c={...E,spinning:!1};i.setState({vipWheelState:c}),i.state.playMode==="online"&&i.state.role==="host"&&k.broadcast("VIP_WHEEL_SPIN",c),y.match(),U(30)},3450)}async function mo(){if(i.state.connecting)return;ut(),y.tap();const e=(i.state.myName||"").trim()||"صديق";i.setState({...Le,playMode:"online",role:"guest",gameMode:"classic",myName:e,connecting:!0,errorMsg:""});try{const{code:t,peerId:s}=await k.joinRoom(xe.trim());i.setState({screen:"lobby",myId:s,roomCode:t,connected:!0,connecting:!1})}catch(t){i.setState({role:"host",connecting:!1,errorMsg:t.message})}}function Cs(e){const t=i.state;if(t.phase==="question"){if(y.lockIn(),t.playMode==="local"){const s=i.activePlayerId;i.recordAnswer(s,e),Ts();return}if(t.answers[t.myId]===void 0){if(k.serverAuthority){if(!k.sendToServer("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){_("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}i.recordAnswer(t.myId,e);return}if(t.role==="guest"){if(!k.sendToHost("SUBMIT_ANSWER",{value:e,roundIndex:t.currentIndex})){_("تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً","error");return}i.recordAnswer(t.myId,e)}else{const s=i.recordAnswer(t.myId,e);k.broadcast("ANSWER_COUNT",{roundIndex:t.currentIndex,answeredIds:Object.keys(s)}),i.allPlayersAnswered(s)&&pt()}}}}function Ts(){const e=i.state,t=i.getNextAliveLocalIndex(e.localTurnIndex+1);t>=0&&t<e.players.length?(ie(),i.setState({phase:"pass",localTurnIndex:t,fiftyEliminated:[]})):dt()}async function go(e,t){if(i.state.connecting)return;y.tap(),e&&(i.state.myName=e,localStorage.setItem(`${te}name`,e)),i.setState({connecting:!0,vipGateError:""});let s;try{s=await Sn(t)}catch(o){y.mismatch(),i.setState({connecting:!1,vipGateError:o.message});return}Js(s.questions),Ms();const a=e||s.slot.label;if(localStorage.setItem(`${te}name`,a),i.state.vipGateMode==="local"){vt(s.hostToken),y.joined();const o=J("local-0",a,0,!0,s.slot),l=J("local-1",i.state.localNames[1]||"الشريك",1,!1);i.setState({...Le,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:"",vipInviteKey:"",myName:a,playMode:"local",role:"host",myId:o.id,players:[o,l],connecting:!1,showVipGate:!1,vipGateError:""}),i.startMatch(),ne();return}const n=J("host",a,0,!0,s.slot);i.setState({...Le,isVip:!0,gameMode:"classic",vipSlot:s.slot,vipHostToken:s.hostToken,vipInviteKey:s.inviteKey,myName:a,playMode:"online",role:"host",myId:"host",players:[n],maxPlayers:8,connecting:!0,vipGateError:""});try{await k.createVipRoomWithKey(s.inviteKey,s.hostToken),ks(),i.setState({screen:"lobby",roomCode:"VIP",connected:!0,connecting:!1,showVipGate:!1}),_("غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!","gold")}catch(o){vt(s.hostToken),rs(),i.setState({isVip:!1,vipHostToken:"",vipInviteKey:"",connecting:!1,vipGateError:o.message})}}async function vo(e){if(i.state.connecting)return;y.tap();const t=e||"ضيف",s=i.state.pendingVipInvite;localStorage.setItem(`${te}name`,t),i.setState({isVip:!0,vipInviteKey:s,myName:t,playMode:"online",role:"guest",connecting:!0,vipGateError:""});try{const a=await kn(s);ot=(a==null?void 0:a.guestToken)||"",Ms();const n=await k.joinVipRoomByInvite(s);ks(),i.setState({screen:"lobby",myId:n.peerId,roomCode:"VIP",connected:!0,connecting:!1,pendingVipInvite:""})}catch(a){i.setState({isVip:!1,vipInviteKey:"",connecting:!1,vipGateError:a.message})}}function Zt(){ie(),oe(),we(),xt(),He(),ot="";const e=i.state,t=e.playMode==="online"&&e.role==="host"&&!e.isVip&&e.players.length>1;e.isVip&&e.role==="host"&&e.vipHostToken&&vt(e.vipHostToken),rs(),k.destroy(!t,t),xe="";try{window.history.replaceState({},"",window.location.pathname)}catch{}i.setState({screen:"home",roomCode:"",isVip:!1,vipMode:"classic",vipCustomQuestions:[],showVipWheel:!1,isKids:!1,isEnglish:!1,isSpy:!1,isMostLikely:!1,isTaboo:!1,isDaily:!1,isSpectator:!1,spectators:[],showKidsGate:!1,showEnglishGate:!1,showSpyGate:!1,showMostLikelyGate:!1,showTabooGate:!1,showDailyModal:!1,spyState:null,tabooState:null,fiftyEliminated:[],personalDoubles:{},buzzerHolder:null,buzzerLockedOut:[],buzzerDeadline:0,buzzerWinner:null,buzzerPenalties:{},vipSlot:null,vipHostToken:"",vipInviteKey:"",pendingVipInvite:"",players:[],connected:!1,connecting:!1,errorMsg:"",showCustomModal:!1,showVipGate:!1,vipGateError:""})}window.addEventListener("beforeunload",()=>{k.destroy(!1)});async function Xe(e,t){try{await navigator.clipboard.writeText(e),_(t,"gold")}catch{_("انسخ الكود يدوياً: "+e)}}xe&&(i.state.roomCode=xe);const qt=(Lt.get("vipRoom")||"").trim();qt?i.state.pendingVipInvite=qt:Lt.get("vip")==="1"&&(i.state.showVipGate=!0);it();Zs();
